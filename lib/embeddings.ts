import { z } from "zod";
import { File } from "@prisma/client";
import { openai } from "./openai";
import { prisma } from "./db";

const chunkSchema = z.object({
  chunks: z.array(
    z.object({
      index: z.number(),
      text: z.string(),
      tokens: z.number()
    })
  )
});

export interface IngestFilesInput {
  files: File[];
  totalSize: number;
}

export async function ingestFiles({ files }: IngestFilesInput) {
  for (const file of files) {
    const extracted = await extractText(file);
    const chunks = chunkText(extracted);
    const payload = chunkSchema.parse({ chunks });

    for (const chunk of payload.chunks) {
      const embedding = await openai.embeddings.create({
        input: chunk.text,
        model: "text-embedding-3-small"
      });
      await prisma.fileChunk.create({
        data: {
          fileId: file.id,
          chunkIndex: chunk.index,
          text: chunk.text,
          embedding: embedding.data[0]?.embedding ?? []
        }
      });
    }
  }
}

export function chunkText(text: string) {
  const words = text.split(/\s+/).filter(Boolean);
  const chunks: { index: number; text: string; tokens: number }[] = [];
  const targetTokens = 1000;
  const overlapTokens = 200;
  let index = 0;
  let start = 0;

  while (start < words.length) {
    const end = Math.min(words.length, start + targetTokens);
    const chunkWords = words.slice(start, end);
    const chunkTextValue = chunkWords.join(" ");
    const tokens = estimateTokens(chunkTextValue);
    chunks.push({ index, text: chunkTextValue, tokens });
    if (end === words.length) {
      break;
    }
    start = Math.max(start + targetTokens - overlapTokens, start + 1);
    index += 1;
  }

  return chunks;
}

function estimateTokens(text: string) {
  return Math.ceil(text.split(/\s+/).filter(Boolean).length * 1.3);
}

async function extractText(file: File): Promise<string> {
  // Placeholder for PDF, DOCX, CSV extraction logic.
  return file.name;
}
