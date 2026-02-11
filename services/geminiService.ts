
import { GoogleGenAI, Type } from "@google/genai";
import { Review, GlobalAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeReviews = async (reviews: Review[]): Promise<GlobalAnalysis> => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `
    Analyze the following product reviews for authenticity, bias, and manipulation patterns.
    Look for:
    1. Repetitive phrasing across different accounts.
    2. Overly enthusiastic but generic praise (lacks specific details).
    3. Sudden bursts of reviews in a short timeframe.
    4. Biased language indicating paid promotion.
    
    Reviews Data:
    ${JSON.stringify(reviews)}
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallTrustScore: { type: Type.NUMBER, description: "Total trust percentage (0-100)" },
          summary: { type: Type.STRING, description: "Executive summary of findings" },
          anomalies: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "High-level suspicious patterns detected across the dataset"
          },
          reviews: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                authenticityScore: { type: Type.NUMBER },
                biasScore: { type: Type.NUMBER },
                patterns: { type: Type.ARRAY, items: { type: Type.STRING } },
                explanation: { type: Type.STRING },
                sentiment: { type: Type.STRING }
              },
              required: ["id", "authenticityScore", "biasScore", "patterns", "explanation", "sentiment"]
            }
          },
          burstTimeline: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                date: { type: Type.STRING },
                count: { type: Type.NUMBER }
              },
              required: ["date", "count"]
            }
          }
        },
        required: ["overallTrustScore", "summary", "anomalies", "reviews", "burstTimeline"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (err) {
    console.error("Failed to parse Gemini response", err);
    throw new Error("Invalid analysis format received from AI.");
  }
};
