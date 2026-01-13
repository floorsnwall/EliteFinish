
import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse } from "../types";

export const getAIConsultation = async (
  projectType: string,
  dimensions: string,
  condition: string,
  vision: string
): Promise<AIResponse> => {
  // Fix: Always use the named parameter object for initialization and obtain API key directly from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    You are an expert Luxury Finish and Handyman consultant. A client is asking for a consultation.
    Project Type: ${projectType}
    Approximate Area/Dimensions: ${dimensions}
    Current Condition: ${condition}
    Style Vision: ${vision}

    Provide a professional advice summary focusing on high-end painting techniques, artisan surface preparation, and precision handyman repair needs. Do NOT suggest flooring work. Include a ballpark estimate (min and max USD), a likely timeline, and 3 key recommendations.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            advice: { type: Type.STRING, description: 'General professional advice for the project.' },
            estimate: {
              type: Type.OBJECT,
              properties: {
                min: { type: Type.NUMBER, description: 'Minimum estimate in USD' },
                max: { type: Type.NUMBER, description: 'Maximum estimate in USD' },
                timeline: { type: Type.STRING, description: 'Estimated time to complete' }
              },
              required: ['min', 'max', 'timeline']
            },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of 3 specific recommendations.'
            }
          },
          required: ['advice', 'estimate', 'recommendations']
        }
      }
    });

    // Fix: Access .text as a property and handle potential undefined values.
    const text = response.text;
    if (!text) {
      throw new Error("No response content from Gemini.");
    }
    return JSON.parse(text.trim()) as AIResponse;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Failed to get consultation. Please try again later.");
  }
};
