import { checkPostgres, closePostgres } from "./postgres";
import { checkRedis, closeRedis, connectRedis } from "./redis";
import { checkQdrant } from "./qdrant";
import { logger } from "../utils/logger";

export { db, pool } from "./postgres";
export { redis, createRedisConnection } from "./redis";
export { qdrant } from "./qdrant";

export async function connectAll(): Promise<void> {
  await Promise.all([
    checkPostgres().then(() => logger.info("Connected to postgres")),
    connectRedis().then(() => logger.info("Connected to redis")),
    checkQdrant().then(() => logger.info("Connected to qdrant")),
  ]);
}

export async function closeAll(): Promise<void> {
  await Promise.allSettled([closePostgres(), closeRedis()]);
}

type ServiceStatus = "up" | "down";

export async function getServicesHealth(): Promise<Record<string, ServiceStatus>> {
  const probe = (fn: () => Promise<void>) =>
    fn().then(
      () => "up" as const,
      () => "down" as const,
    );
  const [postgres, redis, qdrant] = await Promise.all([
    probe(checkPostgres),
    probe(checkRedis),
    probe(checkQdrant),
  ]);
  return { postgres, redis, qdrant };
}
