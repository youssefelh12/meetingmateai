import { Server } from "ws";

let server: Server | null = null;

export function initWebSocketServer(serverInstance: any) {
  if (server) return server;
  server = new Server({ server: serverInstance });
  server.on("connection", (socket) => {
    socket.send(JSON.stringify({ type: "welcome", message: "Connected to MeetingMate AI" }));
  });
  return server;
}

export function getControlChannelUrl({ meetingId }: { meetingId: string }) {
  const base = process.env.NEXTAUTH_URL ?? "";
  const wsBase = base.startsWith("https") ? base.replace("https", "wss") : base.replace("http", "ws");
  return `${wsBase}/ws?meetingId=${meetingId}`;
}
