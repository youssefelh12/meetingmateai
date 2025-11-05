import { AccessToken } from "livekit-server-sdk";
import { Meeting } from "@prisma/client";
import { SessionUser } from "./auth";

export function createLiveKitToken({
  meeting,
  user
}: {
  meeting: Meeting;
  user: SessionUser;
}): Promise<string> {
  const token = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, {
    identity: user.id,
    ttl: "1h"
  });
  token.addGrant({ roomJoin: true, room: meeting.id, canPublish: true, canSubscribe: true });
  return Promise.resolve(token.toJwt());
}
