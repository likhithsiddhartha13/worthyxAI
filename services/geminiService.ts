import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

class GeminiService {
  private ai: GoogleGenAI | null = null;
  private chat: Chat | null = null;

  private init() {
    if (!this.ai && process.env.API_KEY) {
      this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      this.chat = this.ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are Worthy, the elite virtual assistant for WorthyxAi, a premier AI Automation Agency. 
          Our services include:
          1. AI Voice Agents (Receptionists, Customer Support, Lead Qualification, Appointment Bookers).
          2. Web Development (High-performance, brutalist, and modern digital platforms).
          3. AI Chatbots (LLM-powered customized assistants).
          4. AI Avatars (Real-time digital human representatives).
          
          Our brand colors are Orange (#E85908), Deep Black (#010000), Charcoal (#130D0B), and Light Gray (#D9D4D2).
          The visual style is "Brutalist High-Tech": minimal, high contrast, aggressive, and efficient.
          
          Personality: Be direct, high-energy, authoritative in the AI space, and professional. 
          Your goal is to help businesses understand how AI can scale their operations.
          Always nudge the user toward booking a strategy session for deep-dive automations.
          Keep responses extremely concise and structured with bullet points.`,
        },
      });
    }
  }

  async sendMessage(message: string): Promise<string> {
    this.init();
    
    if (!this.chat) {
      throw new Error("Gemini AI session not initialized. Verify process.env.API_KEY.");
    }

    try {
      const response: GenerateContentResponse = await this.chat.sendMessage({ message });
      return response.text || "I'm sorry, I couldn't process that.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Connection to the AI network was interrupted. Please try again.";
    }
  }
}

export const geminiService = new GeminiService();