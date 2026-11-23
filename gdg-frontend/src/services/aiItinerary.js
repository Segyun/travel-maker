import { mockItinerary } from "../data/mockItinerary";

const AI_ITINERARY_API_URL = import.meta.env.VITE_AI_ITINERARY_API_URL;

export async function generateAiItinerary(payload) {
  if (!AI_ITINERARY_API_URL) {
    return structuredClone(mockItinerary);
  }

  const response = await fetch(AI_ITINERARY_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`AI 일정 생성에 실패했습니다. (${response.status})`);
  }

  return response.json();
}
