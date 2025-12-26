
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMotivationalQuote = async (name: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Gere uma frase motivacional curta, alegre e profunda baseada em Psicologia Positiva ou Logoterapia para o site do psicólogo ${name}. A frase deve acolher o visitante e inspirar bem-estar. Em Português.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      },
    });
    return response.text || "Bem-vindo ao seu espaço de crescimento e significado.";
  } catch (error) {
    console.error("Erro ao buscar frase motivacional:", error);
    return "Encontre o sentido na jornada e floresça onde a vida te plantar.";
  }
};
