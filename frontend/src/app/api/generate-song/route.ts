import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { lyrics } = await request.json();

    const apiKey = process.env.SONAUTO_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Sonauto API key missing. Check SONAUTO_API_KEY in .env.local.' },
        { status: 500 }
      );
    }

    const payload = {
      prompt: lyrics,
    };

    console.log("📤 Sending request to Sonauto...");
    console.log("Payload:", payload);

    const response = await fetch('https://api.sonauto.ai/v1/generations/v3', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    // 🔥 LOG RAW RESPONSE STATUS
    console.log("🔄 Sonauto response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Sonauto API Error:", errorText);

      return NextResponse.json(
        { error: `Sonauto API error: ${errorText}` },
        { status: response.status }
      );
    }

    // 🔥 LOG FULL RESPONSE BODY
    const data = await response.json();
    console.log("✅ Sonauto FULL RESPONSE:", data);

    // 🔥 SAFER EXTRACTION
    const taskId = data?.task_id || data?.id || data?.generation_id;

    console.log("🎯 Extracted TASK ID:", taskId);

    if (!taskId) {
      console.error('❌ No task ID found in response:', data);
      return NextResponse.json(
        { error: 'No generation ID returned from Sonauto.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ task_id: taskId });

  } catch (error: any) {
    console.error('💥 Generate Song Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to start music generation' },
      { status: 500 }
    );
  }
}