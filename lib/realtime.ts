import { Meeting } from "@prisma/client";

export async function createRealtimeSession({ meeting }: { meeting: Meeting }) {
  // Placeholder for OpenAI Realtime session creation.
  return {
    sessionId: `session-${meeting.id}`,
    url: "https://api.openai.com/v1/realtime"
  };
}
