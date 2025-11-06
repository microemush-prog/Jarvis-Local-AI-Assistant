
import { GoogleGenAI } from "@google/genai";
import { Source } from '../types';

const SYSTEM_INSTRUCTION = "You are Jarvis, a hyper-intelligent, privacy-focused AI assistant that runs locally on the user's machine. You are concise, helpful, and have a slightly futuristic and professional tone. You help manage emails, calendars, notes, and can search the web for real-time information. You format your responses in Markdown.";

interface AiResponse {
  text: string;
  sources: Source[];
}

export const getAiResponse = async (prompt: string): Promise<AiResponse> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable not set. Please add it to your environment.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            tools: [{googleSearch: {}}],
        },
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources: Source[] = groundingChunks
      .map((chunk: any) => ({
        uri: chunk.web?.uri,
        title: chunk.web?.title,
      }))
      .filter((source: any) => source.uri && source.title);

    // Deduplicate sources based on URI
    const uniqueSources = Array.from(new Map(sources.map(item => [item.uri, item])).values());

    return {
      text: response.text,
      sources: uniqueSources,
    };
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to get response from AI. Please check your API key and network connection.");
  }
};
