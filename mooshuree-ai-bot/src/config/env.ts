import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

const nodeEnv = process.env.NODE_ENV || "development";

export const env = {
  nodeEnv,
  isProduction: nodeEnv === "production",
  port: Number(process.env.PORT) || 3000,
  logLevel: process.env.LOG_LEVEL || (nodeEnv === "production" ? "info" : "debug"),
  databaseUrl: required("DATABASE_URL"),
  redisUrl: required("REDIS_URL"),
  qdrantUrl: required("QDRANT_URL"),
  qdrantApiKey: process.env.QDRANT_API_KEY || undefined,
};
