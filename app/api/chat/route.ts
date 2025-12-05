// FILE: app/api/chat/route.ts

// IMPORTANT: Install the Google AI SDK package first:
// npm install @ai-sdk/google

import { streamText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

// Optional: Set the edge runtime, this can make responses faster
export const runtime = 'edge';
// Optional: Set the max duration
export const maxDuration = 60; // 60 seconds

// IMPORTANT: Set the GOOGLE_API_KEY environment variable with your Google API key.
// You can get one here: https://makersuite.google.com/app/apikey
const google = createGoogleGenerativeAI();

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = await streamText({
      // Use the model from the environment variable, with a fallback
      model: google(process.env.GEMINI_MODEL ?? 'gemini-1.5-flash-latest'),
      messages,
    });

    // Respond with the stream
    return result.toTextStreamResponse();

  } catch (error) {
    console.error('[Chat API Error]', error);
    return new Response('Error processing chat message', { status: 500 });
  }
}
