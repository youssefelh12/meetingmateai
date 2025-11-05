import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { semanticSearch } from "@/lib/rag";

const querySchema = z.object({ q: z.string().min(2) });

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const query = querySchema.safeParse({ q: searchParams.get("q") ?? "" });
  if (!query.success) {
    return NextResponse.json({ errors: query.error.flatten() }, { status: 400 });
  }

  const results = await semanticSearch({ workspaceId: user.defaultWorkspaceId, query: query.data.q });

  return NextResponse.json({ results });
}
