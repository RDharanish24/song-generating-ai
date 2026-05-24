import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

// Initialize the Gemini client using your environment variable
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: Request) {
  try {
    const { recipientName, occasion, genre, details } = await request.json();

    // Guard rail: Check if key exists
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is missing from environment variables." },
        { status: 500 }
      );
    }

    const prompt = `
      Act as a professional songwriter. Write a structured song based on the following details:
      - Recipient Name: ${recipientName}
      - Occasion: ${occasion}
      - Music Genre/Style: ${genre}
      - Key Memories/Inside Jokes: ${details}

      Structure the song with clear Suno metatags like [Verse 1], [Chorus], [Verse 2], [Bridge], and [Outro] on their own lines.
      Make sure the lyrics directly match the energy of the requested genre (${genre}).
      Output ONLY the lyrics text. Do not include any intro conversation, conversational text, or markdown blocks (like \`\`\`text).
    `;

    // Call the Gemini 2.5 Flash model
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const lyrics = response.text;

    if (!lyrics) {
      throw new Error("Gemini returned an empty response.");
    }

    return NextResponse.json({ lyrics });

  } catch (error: any) {
    // Detect Gemini quota/exhausted errors
    const isQuotaError = error?.code === 'RESOURCE_EXHAUSTED' || /quota/i.test(error?.message || '');
    if (isQuotaError) {
      console.error('Gemini quota exceeded:', error);
      return NextResponse.json({ error: 'Gemini API quota exceeded. Please try again later or upgrade your plan.' }, { status: 429 });
    }
    console.error('Gemini Generation Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate lyrics' }, { status: 500 });
  }

}