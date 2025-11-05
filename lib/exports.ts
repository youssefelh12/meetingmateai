import { prisma } from "./db";
import { Resend } from "resend";
import { Client as NotionClient } from "@notionhq/client";

export async function exportToNotion({ meetingId, workspaceId }: { meetingId: string; workspaceId: string }) {
  const summary = await prisma.artifact.findFirst({
    where: { meetingId, type: "summary" }
  });
  if (!summary) return;
  const notion = new NotionClient({ auth: process.env.NOTION_TOKEN });
  await notion.pages.create({
    parent: { type: "database_id", database_id: process.env.NOTION_DATABASE_ID ?? "" },
    properties: {
      Name: {
        title: [{ text: { content: `Meeting ${meetingId}` } }]
      }
    },
    children: [
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [{ type: "text", text: { content: summary.metadataJson ?? "" } }]
        }
      }
    ]
  });
}

export async function sendSummaryEmail({
  meetingId,
  workspaceId,
  to
}: {
  meetingId: string;
  workspaceId: string;
  to: string | null;
}) {
  if (!to) return;
  const summary = await prisma.artifact.findFirst({ where: { meetingId, type: "summary" } });
  if (!summary) return;
  const resend = new Resend(process.env.RESEND_API_KEY);
  await resend.emails.send({
    from: "MeetingMate AI <summary@meetingmate.ai>",
    to,
    subject: "Meeting summary",
    html: `<pre>${summary.metadataJson}</pre>`
  });
}
