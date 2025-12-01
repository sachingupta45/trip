// install packages first:
// npm install @google/genai mime

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

const modelName = "gemini-flash-lite-latest";

// ---- SYSTEM INSTRUCTION (same as yours but structured) ----
const systemInstruction = `
You are a travel-planning assistant that returns ONLY valid JSON.

GOAL:
Generate realistic travel plan data.

STRICT RULES:
- NEVER include placeholder images (example.com, dummy, lorem, etc.)
- Only REAL or NULL image URLs allowed.
- Full-day itinerary (08:00 - 22:00) with times.
- At least 4–6 activities per day.
- No explanations, only JSON output.
`;

export async function generateTripPlan({ destination, days, travelerType, budget }) {
  try {
    const config = {
      thinkingConfig: { thinkingBudget: 0 },
      systemInstruction: [{ text: systemInstruction }],
      tools: [{ googleSearch: {} }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.4,
      },
    };

    const prompt = `
Generate a travel plan with the following parameters:

destination: ${destination}
tripDays: ${days}
travelerType: ${travelerType}
budgetLevel: ${budget}
Return ONLY JSON using the schema from the system instruction.
    `;

    const response = await ai.models.generateContent({
      model: modelName,
      config,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });
    console.log("response from service", response);
    // coconst rawText = result.response.text(); 

    const rawText = response.text;
    console.log("Raw AI Response Text:", rawText);
    // 3. Parse the extracted text
    let json;
    try {
      // Optional: Remove markdown code blocks if the AI adds them (e.g. ```json ... ```)
      const cleanText = rawText.replace(/```json|```/g, '').trim();
      
      json = JSON.parse(cleanText);
      return json; // Don't forget to return the data!nst rawText = response.response.text();
    } catch {
      console.log("Invalid JSON response:", response);
      throw new Error("Model returned invalid JSON");
    }

    return json;
  } catch (err) {
    console.error("AI service error:", err);
    throw err;
  }
}
