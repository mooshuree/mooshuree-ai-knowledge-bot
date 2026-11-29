import { Redis } from "ioredis";
import { env } from "../config/env";
import { createLogger } from "../utils/logger";

const log = createLogger("redis");

// maxRetriesPerRequest: null is required for connections used by BullMQ workers.
export const redis = new Redis(env.redisUrl, {
  maxRetriesPerRequest: null,
  lazyConnect: true,
});

redis.on("error", (err) => log.error({ err }, "Redis error"));

// Hand this to BullMQ Queue/Worker: `new Queue("name", { connection: createRedisConnection() })`
export function createRedisConnection(): Redis {
  return redis.duplicate();
}

export async function connectRedis(): Promise<void> {
  if (redis.status === "wait") await redis.connect();
  await redis.ping();
}

export async function checkRedis(): Promise<void> {
  await redis.ping();
}

export async function closeRedis(): Promise<void> {
  await redis.quit();
}
