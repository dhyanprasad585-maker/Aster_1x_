
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ChocolateDesign, ChocolateResult } from "../types";

export const generateChocolateDetails = async (design: ChocolateDesign): Promise<ChocolateResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  const prompt = `Create a gourmet chocolate bar concept based on the following selection:
  Base: ${design.base}
  Ingredients: ${design.ingredients.map(i => i.name).join(', ')}
  Texture: ${design.texture}
  
  Provide a sophisticated name, a mouth-watering description, four distinct tasting notes (e.g. "Notes of earthy cocoa with a bright citrus finish"), and a professional pastry chef level recipe for making this bar at home including tempering instructions.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            tastingNotes: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            recipe: { type: Type.STRING }
          },
          required: ["name", "description", "tastingNotes", "recipe"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return data as ChocolateResult;
  } catch (error) {
    console.error("Error generating chocolate details:", error);
    throw error;
  }
};

export const generateChocolateImage = async (design: ChocolateDesign, barName: string): Promise<string | undefined> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  const prompt = `A high-end professional studio product photograph of a gourmet artisanal chocolate bar named "${barName}". 
  The bar is made of ${design.base} chocolate. 
  It features ${design.ingredients.map(i => i.name).join(' and ')} visible on its surface or as chunks. 
  The texture is ${design.texture}. 
  The lighting is dramatic and moody, with warm highlights reflecting off the glossy chocolate surface. 
  Dark wooden background, cinematic composition, 8k resolution, extreme detail.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error generating chocolate image:", error);
  }
  return undefined;
};
