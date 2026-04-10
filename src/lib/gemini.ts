import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export const geminiModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function analyzeCarImage(imageBuffer: Buffer, mimeType: string) {
  const prompt = "Analyze this car image for a booking system. Identify: 1. Car model/color 2. Any visible damage 3. License plate if visible 4. Odometer reading if visible. Return result in JSON format.";

  const result = await geminiModel.generateContent([
    prompt,
    {
      inlineData: {
        data: imageBuffer.toString("base64"),
        mimeType,
      },
    },
  ]);

  const response = await result.response;
  return response.text();
}
