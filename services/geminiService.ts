
import { GoogleGenAI } from "@google/genai";

export const improveScript = async (script: string, tone: string = "professional") => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Improve the following teleprompter script. Make it ${tone}, concise, and easy to read aloud. Ensure it flows naturally with good pacing for a speaker. Return only the improved text without any extra commentary.\n\nScript:\n${script}`,
    });
    return response.text || script;
  } catch (error) {
    console.error("Gemini Error:", error);
    return script;
  }
};
