import { describe, expect, it } from "vitest";
import { chunkText } from "@/lib/embeddings";

describe("chunkText", () => {
  it("splits long text into manageable chunks", () => {
    const input = Array.from({ length: 50 }, (_, i) => `Sentence ${i}.`).join(" ");
    const chunks = chunkText(input);
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks[0].text.length).toBeGreaterThan(0);
  });
});
