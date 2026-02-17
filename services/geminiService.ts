
import { GoogleGenAI, Type } from "@google/genai";
import { DRAMAS } from "../constants";

export const getGeminiRecommendation = async (mood: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // Provide the model with current database context for better "grounding"
  const databaseSummary = DRAMAS.map(d => ({
    title: d.title,
    genres: d.genres,
    description: d.description
  }));

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `The user is looking for a K-Drama recommendation. 
    User's mood/request: "${mood}"
    
    Here is our current catalog: ${JSON.stringify(databaseSummary)}
    
    Recommend 3 dramas. They don't have to be from the catalog if you know better ones, but prioritize catalog matches if they fit well.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                reason: { type: Type.STRING },
                matchingGenres: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["title", "reason", "matchingGenres"]
            }
          }
        },
        required: ["recommendations"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text || "{}");
    return data;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    return { recommendations: [] };
  }
};
