import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { computeRetentionUntil } from "@/lib/plans";

const bodySchema = z.object({
  title: z.string().min(3),
  personaId: z.string().optional(),
  preset: z.string().optional(),
  goalTemplateId: z.string().optional()
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const json = await request.json();
  const result = bodySchema.safeParse(json);
  if (!result.success) {
    return NextResponse.json({ errors: result.error.flatten() }, { status: 400 });
  }

  const { title, personaId, preset, goalTemplateId } = result.data;
  const workspaceId = user.defaultWorkspaceId;

  const persona = personaId
    ? await prisma.persona.findUnique({ where: { id: personaId } })
    : preset
    ? await prisma.persona.findFirst({
        where: { workspaceId, name: { equals: preset, mode: "insensitive" } }
      })
    : null;

  if (!persona || (persona.workspaceId && persona.workspaceId !== workspaceId)) {
    return new NextResponse("Persona not found", { status: 404 });
  }

  const retentionUntil = await computeRetentionUntil(workspaceId);

  const meeting = await prisma.meeting.create({
    data: {
      title,
      workspaceId,
      personaId: persona.id,
      agendaJson: goalTemplateId ? { templateId: goalTemplateId } : { items: [] },
      retentionUntil
    }
  });

  return NextResponse.json({
    id: meeting.id,
    joinUrl: `/meetings/${meeting.id}`
  });
}
