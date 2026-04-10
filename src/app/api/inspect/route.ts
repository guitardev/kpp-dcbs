import { NextRequest, NextResponse } from 'next/server';
import { analyzeCarImage } from '@/lib/gemini';
import { supabase } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get('image') as File;
    const bookingId = formData.get('bookingId') as string;
    const type = formData.get('type') as string;

    if (!image || !bookingId) {
      return NextResponse.json({ error: 'Missing image or booking ID' }, { status: 400 });
    }

    // Convert file to buffer
    const buffer = Buffer.from(await image.arrayBuffer());
    
    // Analyze with Gemini
    const analysisText = await analyzeCarImage(buffer, image.type);
    
    let analysisResult;
    try {
      // Try to parse JSON from Gemini's response
      const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
      analysisResult = jsonMatch ? JSON.parse(jsonMatch[0]) : { text: analysisText };
    } catch (e) {
      analysisResult = { text: analysisText };
    }

    // Save to database (Optional: Here we just return it to the client for now)
    // In a real app, you'd also save the image to Supabase Storage and the record to ai_inspections table.

    return NextResponse.json({ result: analysisResult });
  } catch (error: any) {
    console.error('AI Inspection error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
