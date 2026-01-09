import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessInsight = async (query: string): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    const response = await ai.models.generateContent({
      model: model,
      contents: `You are "Nexus BI", an advanced business intelligence AI for a large enterprise. 
      Answer the following business question concisely and professionally, providing data-driven reasoning where possible. 
      Keep the tone executive and analytical.
      
      User Query: ${query}`,
    });
    return response.text || "I could not generate an insight at this time.";
  } catch (error) {
    console.error("Error fetching insight:", error);
    return "Unable to retrieve insights. Please check your API connection.";
  }
};

export const getTrendAnalysis = async (industry: string): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    const response = await ai.models.generateContent({
      model: model,
      contents: `You are "Horizon Scan", a strategic foresight AI.
      Identify 3 emerging market trends for the "${industry}" industry.
      Format the output as a JSON array of objects with keys: "trend", "impact", "probability" (Low/Medium/High).
      Return ONLY the JSON string.`,
      config: {
          responseMimeType: "application/json"
      }
    });
    return response.text || "[]";
  } catch (error) {
    console.error("Error fetching trends:", error);
    return "[]";
  }
};

export const explainForecast = async (dataSummary: string): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    const response = await ai.models.generateContent({
        model: model,
        contents: `You are "Predictive Flow", an ML forecasting engine explanation tool.
        Here is a summary of the recent sales data and forecast: ${dataSummary}.
        Provide a short, 2-sentence explanation of what is driving this forecast.`
    });
    return response.text || "Forecast explanation unavailable.";
  } catch (error) {
      console.error("Error explaining forecast:", error);
      return "Could not generate explanation.";
  }
};