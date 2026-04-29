import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateTaskBreakdown(taskTitle: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a step-by-step breakdown for the life admin task: "${taskTitle}". 
      Return the steps in a clear JSON array of strings. 
      Focus on being practical and helpful.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error (Breakdown):", error);
    return [];
  }
}

export async function generateInsights(tasks: any[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze these life tasks and provide 3-4 smart insights or recommendations to reduce mental load or save money. 
      Tasks: ${JSON.stringify(tasks)}.
      Return a JSON array of objects with fields: title, content, type (saving, risk, summary, suggestion).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              content: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['saving', 'risk', 'summary', 'suggestion'] }
            },
            required: ['title', 'content', 'type']
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error (Insights):", error);
    return [];
  }
}
