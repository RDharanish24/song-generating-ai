import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const taskId = searchParams.get('task_id');

    const apiKey = process.env.SONAUTO_API_KEY;

    if (!taskId) {
      return NextResponse.json({ error: 'Missing task_id' }, { status: 400 });
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Sonauto API key missing. Check SONAUTO_API_KEY in .env.local.' },
        { status: 500 }
      );
    }

    // ─── Step 1: Check generation status ────────────────────────────────
    // Sonauto returns the status as a raw string (e.g. "SUCCESS", "PENDING", "FAILURE")
    const statusResponse = await fetch(
      `https://api.sonauto.ai/v1/generations/status/${taskId}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    );

    if (!statusResponse.ok) {
      let errorBody: string;
      try {
        const errJson = await statusResponse.json();
        errorBody = errJson.message || errJson.error || JSON.stringify(errJson);
      } catch {
        errorBody = await statusResponse.text();
      }
      console.error(`Sonauto Status API Error [${statusResponse.status}]:`, errorBody);
      return NextResponse.json(
        { error: `Sonauto status check failed: ${errorBody}` },
        { status: statusResponse.status }
      );
    }

    const rawStatus = (await statusResponse.text()).trim().toUpperCase();

    // ─── Handle FAILURE / ERROR ─────────────────────────────────────────
    if (rawStatus === 'FAILURE' || rawStatus === 'FAILED' || rawStatus === 'ERROR') {
      return NextResponse.json({ status: 'failed' });
    }

    // ─── Handle SUCCESS ─────────────────────────────────────────────────
    if (rawStatus === 'SUCCESS' || rawStatus === 'COMPLETED' || rawStatus === 'COMPLETE') {
      // Step 2: Fetch the full generation object to get the audio URL
      const generationResponse = await fetch(
        `https://api.sonauto.ai/v1/generations/${taskId}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
          },
        }
      );

      if (!generationResponse.ok) {
        let errorBody: string;
        try {
          const errJson = await generationResponse.json();
          errorBody = errJson.message || errJson.error || JSON.stringify(errJson);
        } catch {
          errorBody = await generationResponse.text();
        }
        console.error(`Sonauto Generation Fetch Error [${generationResponse.status}]:`, errorBody);
        return NextResponse.json(
          { error: `Failed to fetch completed generation: ${errorBody}` },
          { status: generationResponse.status }
        );
      }

      const data = await generationResponse.json();

      // Extract audio URL — could be at data.audio_url, data.song.audio_url, or data.song_paths[0]
      const audioUrl = data.audio_url || data.song?.audio_url || data.song_paths?.[0];

      if (!audioUrl) {
        console.error('Sonauto generation data missing audio URL:', data);
        return NextResponse.json(
          { error: 'Generation completed but no audio URL was found in the response.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        status: 'completed',
        audio_url: audioUrl,
      });
    }

    // ─── Anything else (PENDING, PROCESSING, QUEUED, etc.) ──────────────
    return NextResponse.json({ status: 'pending' });

  } catch (error: any) {
    console.error('Song Status Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to check song status' },
      { status: 500 }
    );
  }
}