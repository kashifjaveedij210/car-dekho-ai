import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const createAiService = () => {
  const getRecommendation = async (userInput) => {
    try {
      const schema = {
        description: "List of car recommendations",
        type: SchemaType.ARRAY,
        items: {
          type: SchemaType.OBJECT,
          properties: {
            carName: { type: SchemaType.STRING },
            price: { type: SchemaType.STRING },
            reason: { type: SchemaType.STRING },
            pros: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            cons: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
          },
          required: ["carName", "price", "reason", "pros", "cons"],
        },
      };

      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: schema,
        },
      });

      const prompt = `
        Based on the following user preferences for a car:
        brand: ${userInput.brand || 'Any'}
        Budget: ${userInput.budget || 'Not specified'}
        Fuel Type: ${userInput.fuelType || 'Any'}
        Safety Rating: ${userInput.safetyRating || 'Any'}
        
        Please provide the top 3 car recommendations.
      `;

      const result = await model.generateContent(prompt);
      return JSON.parse(result.response.text());
    } catch (error) {
      console.error("Error calling Gemini AI:", error);
      return [];
    }
  };

  return { getRecommendation };
};