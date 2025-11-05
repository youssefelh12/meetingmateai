import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { exportToNotion } from "@/lib/exports";

const bodySchema = z.object({ meetingId: z.string().uuid() });

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const body = bodySchema.safeParse(await request.json());
  if (!body.success) {
    return NextResponse.json({ errors: body.error.flatten() }, { status: 400 });
  }

  await exportToNotion({ meetingId: body.data.meetingId, workspaceId: user.defaultWorkspaceId });

  return new NextResponse(null, { status: 202 });
}
