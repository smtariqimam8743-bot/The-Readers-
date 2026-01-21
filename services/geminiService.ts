
// Use the GoogleGenAI class from the official SDK
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Always use the process.env.API_KEY directly in the named parameter
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async getStudyHelp(query: string, context: string = "General Student Assistance") {
    try {
      // Use ai.models.generateContent with the model name and prompt
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are the AI Assistant for 'The Readers' school. Help the user with: ${query}. 
                  Context: ${context}. Keep your answer educational, friendly, and suitable for a school environment.`,
        config: {
          temperature: 0.7,
          topP: 0.95,
          // Removed maxOutputTokens to avoid potential thinking token blockages as per guidelines
        }
      });
      // Access the generated text using the .text property
      return response.text || "I'm sorry, I couldn't process that right now.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "There was an error connecting to the AI assistant. Please try again later.";
    }
  }
}

export const geminiService = new GeminiService();
