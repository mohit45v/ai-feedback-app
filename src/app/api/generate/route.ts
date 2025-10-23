import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Initialize the Gemini API with the correct configuration
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not configured');
    }

    const { formData } = await req.json();
    
    // Create a context string from the form data
    const context = Object.entries(formData)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n');

    // Get the generative model
    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    });

    // Generate content
    const prompt = `Given the following profile information, provide a short, professional summary in 2-3 sentences:\n${context}`;
    
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      console.log('Generated text:', text); // Add logging
      return NextResponse.json({ summary: text });
    } catch (modelError: any) {
      console.error('Gemini API Error:', modelError.message);
      console.error('Full error:', modelError);
      return NextResponse.json(
        { error: `Gemini API Error: ${modelError.message}` },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error('Request Error:', error.message);
    return NextResponse.json(
      { error: `Failed to generate summary: ${error.message}` },
      { status: 500 }
    );
  }
}