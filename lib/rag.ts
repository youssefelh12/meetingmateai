import { prisma } from "./db";

export interface SemanticSearchInput {
  workspaceId: string;
  query: string;
}

export async function semanticSearch({ workspaceId, query }: SemanticSearchInput) {
  // Placeholder: return static response until pgvector is wired.
  return [
    {
      meetingId: "demo",
      title: "Investor Sync",
      snippet: `Match for ${query}`,
      score: 0.42
    }
  ];
}

export async function retrieveContextChunks(meetingId: string, query: string) {
  return prisma.fileChunk.findMany({
    where: { file: { meetingId } },
    take: 20
  });
}
