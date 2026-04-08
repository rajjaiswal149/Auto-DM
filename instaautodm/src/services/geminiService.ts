import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateAutoReply(message: string, context: string = "") {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an Instagram automation assistant. 
      Generate a friendly, engaging, and professional auto-reply for the following message.
      Context: ${context}
      User Message: ${message}
      Reply:`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating auto reply:", error);
    return "Thanks for reaching out! We'll get back to you soon.";
  }
}

export async function analyzeSentiment(message: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the sentiment of this Instagram DM: "${message}". 
      Return only one word: POSITIVE, NEGATIVE, or NEUTRAL.`,
    });
    return response.text.trim().toUpperCase();
  } catch (error) {
    console.error("Error analyzing sentiment:", error);
    return "NEUTRAL";
  }
}
