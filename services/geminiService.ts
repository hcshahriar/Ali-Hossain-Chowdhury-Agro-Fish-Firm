
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a 2-sentence marketing description for a product named "${productName}" in the "${category}" category for an agro-fish business based in Habiganj, Bangladesh. Make it sound reliable and professional.`,
    });
    return response.text || "No description generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "High quality product from Habiganj's finest agro firm.";
  }
};

export const generateSalesReportSummary = async (totalSales: number, orderCount: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a short, encouraging 1-sentence summary for a business owner whose firm has made ${totalSales} BDT in sales from ${orderCount} orders today.`,
    });
    return response.text || "Sales data is looking good today!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Great job on today's business operations!";
  }
};

export const getSmartLocationInfo = async (query: string, lat?: number, lng?: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite-latest",
      contents: query,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: lat && lng ? { latitude: lat, longitude: lng } : undefined
          }
        }
      },
    });

    return {
      text: response.text,
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Maps Grounding Error:", error);
    return {
      text: "I'm having trouble accessing real-time map data right now. Please visit us at Sadar Road, Habiganj.",
      links: []
    };
  }
};
