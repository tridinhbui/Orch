
import { GoogleGenAI } from "@google/genai";
import { OrchardStats } from "./types";

export const getAIInsights = async (stats: OrchardStats): Promise<string> => {
  if (!process.env.API_KEY) return "AI insights currently unavailable.";

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Analyze these community orchard engagement stats and provide a 2-sentence encouraging summary for the community leaders:
        - Total Visits: ${stats.totalVisits}
        - Total Check-ins: ${stats.totalCheckIns}
        - Volunteers: ${stats.volunteerCount}
        - Donors: ${stats.donorCount}
        - Total Community Points: ${stats.totalPoints}
        
        Tone: Inspirational and concise.
      `,
    });
    return response.text || "Keep up the great work at the orchard!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The community spirit is growing! Keep checking in to see our impact.";
  }
};
