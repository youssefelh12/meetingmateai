import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { createLiveKitToken } from "@/lib/livekit";
import { createRealtimeSession } from "@/lib/realtime";
import { getControlChannelUrl } from "@/lib/ws";

const paramsSchema = z.object({ id: z.string().uuid() });

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const parseParams = paramsSchema.safeParse(params);
  if (!parseParams.success) {
    return NextResponse.json({ errors: parseParams.error.flatten() }, { status: 400 });
  }

  const meeting = await prisma.meeting.findUnique({
    where: { id: parseParams.data.id }
  });

  if (!meeting || meeting.workspaceId !== user.defaultWorkspaceId) {
    return new NextResponse("Not found", { status: 404 });
  }

  const [liveKitToken, realtimeSession] = await Promise.all([
    createLiveKitToken({ meeting, user }),
    createRealtimeSession({ meeting })
  ]);

  return NextResponse.json({
    liveKit: liveKitToken,
    realtime: realtimeSession,
    controlChannel: getControlChannelUrl({ meetingId: meeting.id })
  });
}
