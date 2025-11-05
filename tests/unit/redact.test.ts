import { describe, expect, it } from "vitest";
import { redactTranscript } from "@/lib/redact";

describe("redactTranscript", () => {
  it("masks sensitive patterns", () => {
    const messages = [
      { id: "1", meetingId: "m", role: "user", content: "SSN 123-45-6789", timestamp: new Date() }
    ];
    const redacted = redactTranscript(messages as any);
    expect(redacted[0].content).toContain("[REDACTED]");
  });
});
