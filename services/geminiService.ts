
import { GoogleGenAI, Type } from "@google/genai";
import type { GuestWish } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateSampleWishes = async (groomName: string, brideName: string): Promise<GuestWish[]> => {
  try {
    const prompt = `Buatkan 3 ucapan pernikahan yang singkat, tulus, dan bervariasi untuk pasangan ${groomName} dan ${brideName}. Berikan nama pengirim yang umum di Indonesia.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            wishes: {
              type: Type.ARRAY,
              description: "Array of wedding wishes.",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: {
                    type: Type.STRING,
                    description: "Nama pengirim ucapan.",
                  },
                  message: {
                    type: Type.STRING,
                    description: "Isi ucapan pernikahan.",
                  },
                },
              },
            },
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);

    if (parsedJson.wishes && Array.isArray(parsedJson.wishes)) {
       return parsedJson.wishes.map((wish: { name: string; message: string; }) => ({
        ...wish,
        timestamp: new Date(),
       }));
    }
    return [];

  } catch (error) {
    console.error("Error generating sample wishes with Gemini:", error);
    // Return some fallback wishes in case of API error
    return [
      { name: "Budi & Keluarga", message: "Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.", timestamp: new Date() },
      { name: "Rina Sahabatmu", message: `Happy wedding ${brideName} & ${groomName}! Lancar-lancar ya, bahagia selalu untuk kalian berdua.`, timestamp: new Date() },
    ];
  }
};
