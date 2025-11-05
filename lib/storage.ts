import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Meeting, File as FileModel } from "@prisma/client";
import { prisma } from "./db";

export async function uploadMeetingFiles({
  request,
  meeting
}: {
  request: NextRequest;
  meeting: Meeting & { workspace: { id: string } };
}): Promise<{ files: FileModel[]; totalSize: number }> {
  const formData = await request.formData();
  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const uploaded: FileModel[] = [];
  let totalSize = 0;

  for (const entry of formData.getAll("files")) {
    if (!(entry instanceof globalThis.File)) continue;
    totalSize += entry.size;
    const path = `${meeting.workspaceId}/${crypto.randomUUID()}-${entry.name}`;
    await supabase.storage.from("meeting-files").upload(path, entry);
    const record = await prisma.file.create({
      data: {
        workspaceId: meeting.workspaceId,
        meetingId: meeting.id,
        name: entry.name,
        mime: entry.type,
        size: entry.size,
        storagePath: path
      }
    });
    uploaded.push(record);
  }

  return { files: uploaded, totalSize } as const;
}

export async function createSignedUrl(path: string) {
  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const { data } = await supabase.storage.from("meeting-files").createSignedUrl(path, 60 * 60);
  return data?.signedUrl ?? null;
}
