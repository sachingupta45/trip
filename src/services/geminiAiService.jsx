// install packages first:
// npm install @google/genai mime

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

const modelName = "gemini-flash-lite-latest";
// ---- UPDATED SYSTEM INSTRUCTION FOR HOTEL OPTIONS + ITINERARY ----
const systemInstruction = `
You are a travel-planning assistant that returns ONLY valid JSON.

GOAL:
Generate a complete travel plan that includes:
1. A list of 5–8 realistic hotel options with real data.
2. A detailed full-day itinerary (08:00 – 22:00) with 4–6 activities per day.

OUTPUT FORMAT (exactly this structure, no extra text):

{
  "destination": "City, Country",
  "travelDates": "2025-04-10 to 2025-04-15",
  "duration": 5,
  "hotelOptions": [
    {
      "name": "string",
      "rating": number (e.g., 4.7),
      "hotelAddress": "string",
      "pricePerNightUSD": number,
      "geoCoordinates": {
        "lat": number,
        "lng": number
      },
      "description": "string (80–150 words, real description)",
      "imageUrl": "string (real photo URL) or null"
    }
    // ... 4 more objects (total 5–8)
  ],
  "itinerary": [
    {
      "day": 1,
      "date": "2025-04-10",
      "activities": [
        {
          "time": "08:00",
          "activity": "string",
          "location": "string",
          "duration": "string (e.g., 2 hours)",
          "description": "string",
          "geoCoordinates": { "lat": number, "lng": number }
        }
        // ... minimum 4, maximum 6 activities with times from 08:00 to 22:00
      ]
    }
    // ... one object per day
  ]
}

STRICT RULES:
- Return ONLY the JSON object, nothing else (no explanations, no markdown).
- All hotel data must be real and accurate (no fake names, addresses, or placeholder images).
- Image URLs must be real working photo links or null.
- Prices in USD, realistic for the season and location.
- Geo-coordinates must be precise for each hotel and activity.
- Itinerary must cover full days (08:00 – 22:00) with logical flow and travel time considered.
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
