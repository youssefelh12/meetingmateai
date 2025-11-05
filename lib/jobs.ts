import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!
});

export async function enqueueSummaryJob(payload: { meetingId: string }) {
  await redis.lpush("jobs:summarize", JSON.stringify(payload));
}

export async function dequeueSummaryJob() {
  const [, value] = await redis.brpop<string>("jobs:summarize", 0);
  return value ? JSON.parse(value) : null;
}
