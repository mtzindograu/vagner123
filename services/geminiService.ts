import { GoogleGenAI } from "@google/genai";

const getClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.warn("API Key not found. AI features will be disabled.");
        return null;
    }
    return new GoogleGenAI({ apiKey });
};

export const getProductRecommendation = async (userQuery: string): Promise<string> => {
  const client = getClient();
  if (!client) return "Desculpe, nosso concierge virtual está indisponível no momento. Por favor, configure a chave de API.";

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        Você é o "Stanley AI Concierge". Sua missão é recomendar o produto Stanley perfeito baseado no estilo de vida do usuário.
        
        Produtos disponíveis:
        1. Garrafa Térmica Classic (Outdoor/Raiz) - Para quem ama acampar.
        2. Copo Quencher 2.0 (Wellness/Lifestyle) - Para hidratação diária e estética.
        3. Mug Neverleak (Corporativo/Café) - Para o escritório, não vaza.
        4. Copo Térmico de Cerveja (Social/Churrasco) - Para festas e amigos.

        Entrada do usuário: "${userQuery}"

        Responda em português, de forma curta (máximo 50 palavras), com tom "Rugged Luxury" (robusto mas sofisticado). Recomende apenas 1 produto e explique o porquê.
      `,
    });
    
    return response.text || "Não conseguimos encontrar uma recomendação perfeita agora. Tente novamente!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Desculpe, ocorreu um erro ao consultar nosso concierge. Tente novamente mais tarde.";
  }
};