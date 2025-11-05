import { Message } from "@prisma/client";

export function redactTranscript(messages: Message[]) {
  return messages.map((message) => ({
    ...message,
    content: message.content.replace(/\b\d{3}-\d{2}-\d{4}\b/g, "[REDACTED]")
  }));
}
