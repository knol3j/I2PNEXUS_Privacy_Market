
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Always use named parameter and process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMarketAssistantResponse = async (query: string, context?: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the Nexus Marketplace Assistant on the I2P network. 
      You help users find products, verify vendor reputation (simulated), and explain I2P concepts.
      Keep your tone professional, concise, and focused on security/privacy.
      
      User context: ${context || 'General marketplace browsing'}
      User query: ${query}`,
      config: {
        temperature: 0.7,
        topP: 0.8,
        maxOutputTokens: 500,
      }
    });

    // Fix: Access text property directly (not as a method)
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The assistant is currently offline. Please check your network tunnels.";
  }
};

export const verifyUserTrust = async (vendorName: string, userFeedback: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are a trust verification system for the Nexus Marketplace. 
      Your task is to analyze user feedback for vendor "${vendorName}" to determine a "Community Trust Score".
      
      Behind the scenes, you must evaluate the validity of the users providing feedback based on their patterns and content.
      Provide a trust score (1-10), a summary of community sentiment, and a verification status.
      
      User Feedback Data:
      ${userFeedback.join('\n')}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            summary: { type: Type.STRING },
            verificationStatus: { type: Type.STRING, description: "e.g., Verified, High Trust, Mixed, Unverified" }
          },
          required: ['score', 'summary', 'verificationStatus']
        }
      }
    });
    
    const text = response.text;
    if (!text) {
      return { score: 0, summary: "Verification failed: No output from model", verificationStatus: "Unknown" };
    }
    return JSON.parse(text.trim());
  } catch (error) {
    console.error("Verification error:", error);
    return { score: 0, summary: "Verification failed", verificationStatus: "Unknown" };
  }
};
