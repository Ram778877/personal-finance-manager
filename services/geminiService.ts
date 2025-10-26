
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction, Category } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// Utility to convert file to base64
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
  });
};


export const analyzeReceipt = async (base64Image: string, mimeType: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: mimeType,
            data: base64Image,
          },
        },
        {
          text: `Analyze this receipt image. Extract the merchant name, the total amount, and the transaction date. If you can't find a value, use "N/A".`,
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          merchant: { type: Type.STRING },
          totalAmount: { type: Type.NUMBER },
          date: { type: Type.STRING, description: "Transaction date in YYYY-MM-DD format" },
        }
      }
    }
  });

  const jsonResponse = JSON.parse(response.text.trim());
  return jsonResponse;
};

export const categorizeExpense = async (description: string) => {
  const categories = Object.values(Category).join(", ");
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Based on the transaction description "${description}", categorize it into one of the following: ${categories}. Also extract the merchant name.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
            category: { type: Type.STRING, enum: Object.values(Category) },
            merchant: { type: Type.STRING, description: "The merchant or vendor name." }
        }
      }
    }
  });

  const jsonResponse = JSON.parse(response.text.trim());
  return jsonResponse as { category: Category, merchant: string };
};


export const getFinancialInsights = async (transactions: Transaction[]) => {
  const prompt = `
    Act as a friendly financial advisor. Analyze the following list of transactions and provide:
    1. A brief summary of spending habits.
    2. Identify the top 2 spending categories.
    3. Offer one specific, actionable saving suggestion based on the data.
    Keep the entire response under 150 words.

    Transactions:
    ${JSON.stringify(transactions, null, 2)}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
};
