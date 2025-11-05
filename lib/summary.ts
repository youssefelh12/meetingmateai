import { prisma } from "./db";
import { redactTranscript } from "./redact";
import { openai } from "./openai";

export async function summarizeMeeting(meetingId: string) {
  const transcript = await prisma.message.findMany({
    where: { meetingId },
    orderBy: { timestamp: "asc" }
  });

  const redacted = redactTranscript(transcript);

  const prompt = `Summarize the following meeting transcript. Return JSON with decisions, risks, next_steps, questions, references.\n${JSON.stringify(redacted)}`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "system", content: "You are a meeting summarizer." }, { role: "user", content: prompt }]
  });

  const content = completion.choices[0]?.message?.content ?? "{}";

  await prisma.artifact.create({
    data: {
      meetingId,
      type: "summary",
      url: "",
      metadataJson: content
    }
  });

  return content;
}
