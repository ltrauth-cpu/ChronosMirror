/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function transformImage(base64Image: string, mimeType: string, eraPrompt: string, gender: 'male' | 'female'): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType,
          },
        },
        {
          text: `Please transform the person in this image into a ${gender} historical figure from this era: ${eraPrompt}. 
          
          CRITICAL INSTRUCTIONS:
          1. The output MUST be a ${gender} version of the person.
          2. Use authentic historical references (classic oil paintings for Renaissance, marble statues for Rome, daguerreotypes/daguerreian for Victorian) to ensure period-accurate textures, lighting, and costume details.
          3. Keep the person's core facial features and expression recognizable but integrate them seamlessly into the historical ${gender}-style hair, jewelry, and clothing of that specific decade or century.
          4. Ensure the background represents a high-fidelity historical setting (e.g., a Roman Forum, a 1920s jazz lounge, a Tudor court).
          5. The final image MUST be highly realistic, cinematic, and professional, mimicking the best historical photography or artwork of the period.`,
        },
      ],
    },
  });

  if (!response.candidates?.[0]?.content?.parts) {
    throw new Error('No transformation response received');
  }

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }

  throw new Error('No image returned from Gemini');
}

export function fileToBase64(file: File): Promise<{ base64: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      resolve({ base64, mimeType: file.type });
    };
    reader.onerror = (error) => reject(error);
  });
}
