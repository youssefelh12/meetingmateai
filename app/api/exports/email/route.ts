import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { sendSummaryEmail } from "@/lib/exports";

const bodySchema = z.object({
  meetingId: z.string().uuid(),
  to: z.string().email().optional()
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const body = bodySchema.safeParse(await request.json());
  if (!body.success) {
    return NextResponse.json({ errors: body.error.flatten() }, { status: 400 });
  }

  await sendSummaryEmail({
    meetingId: body.data.meetingId,
    workspaceId: user.defaultWorkspaceId,
    to: body.data.to ?? user.email
  });

  return new NextResponse(null, { status: 202 });
}
