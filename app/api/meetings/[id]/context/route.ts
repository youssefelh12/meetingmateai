import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { uploadMeetingFiles } from "@/lib/storage";
import { ingestFiles } from "@/lib/embeddings";

const paramsSchema = z.object({ id: z.string().uuid() });

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const parseParams = paramsSchema.safeParse(params);
  if (!parseParams.success) {
    return NextResponse.json({ errors: parseParams.error.flatten() }, { status: 400 });
  }

  const meeting = await prisma.meeting.findUnique({
    where: { id: parseParams.data.id },
    include: { workspace: true }
  });

  if (!meeting) {
    return new NextResponse("Not found", { status: 404 });
  }

  const { files, totalSize } = await uploadMeetingFiles({ request, meeting });
  await ingestFiles({ files, totalSize });

  return NextResponse.json({ uploaded: files.length });
}
