import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, Language } from '../types';

// Initialize Gemini Client
// IMPORTANT: The API key is injected via the environment. 
// The app must not ask for it manually if it's pre-configured.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Converts a File object to a Base64 string for the API.
 */
const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Analyzes a crop image using Gemini 2.5 Flash.
 */
export const analyzeCropImage = async (file: File, language: Language = 'en'): Promise<AnalysisResult> => {
  const base64Data = await fileToGenerativePart(file);

  const languageInstruction = language === 'hi' 
    ? "IMPORTANT: Provide all text content (cropName, description, symptoms, solutions) in HINDI (Devanagari script). Keep the JSON keys in English." 
    : "Provide all text content in English.";

  const prompt = `
    You are an expert agricultural botanist and plant pathologist named KrishiBuddy.
    Analyze the provided image of a crop or leaf.
    
    1. Identify the crop name.
    2. Determine if the plant is HEALTHY, DISEASED, or if the image is NOT_PLANT (return UNKNOWN for non-plants).
    3. If diseased, identify the specific disease name with high precision.
    4. Provide a confidence score (0-100).
    5. List visual symptoms you observe.
    6. Provide detailed solutions:
       - Organic treatments (home remedies, biological controls).
       - Chemical treatments (fungicides, pesticides, if necessary).
       - Preventive measures for future protection.
    
    If the image is unclear or not a plant, set status to UNKNOWN and explain why in the description.

    ${languageInstruction}
  `;

  const model = "gemini-2.5-flash";

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            cropName: { type: Type.STRING },
            status: { type: Type.STRING, enum: ["HEALTHY", "DISEASED", "UNKNOWN"] },
            diseaseName: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            description: { type: Type.STRING },
            symptoms: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            solutions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, enum: ["Organic", "Chemical", "Preventive"] },
                  description: { type: Type.STRING }
                }
              }
            }
          },
          required: ["cropName", "status", "confidence", "description", "solutions"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const result = JSON.parse(text) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
};