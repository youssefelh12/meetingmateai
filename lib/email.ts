import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendMagicLink({ email, url }: { email: string; url: string }) {
  if (!process.env.RESEND_API_KEY) return;
  await resend.emails.send({
    from: "MeetingMate AI <login@meetingmate.ai>",
    to: email,
    subject: "Your MeetingMate AI sign-in link",
    html: `<p>Click to sign in: <a href="${url}">${url}</a></p>`
  });
}
