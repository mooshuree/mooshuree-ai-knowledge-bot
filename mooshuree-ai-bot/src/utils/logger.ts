import pino from "pino";
import { env } from "../config/env";

// App-wide logger. In development it pretty-prints; in production it writes
// one JSON object per line (ready for any log shipper / aggregator).
export const logger = pino({
  level: env.logLevel,
  base: { env: env.nodeEnv },
  redact: {
    paths: ["req.headers.authorization", "req.headers.cookie", "*.password", "*.token"],
    censor: "[REDACTED]",
  },
  transport: env.isProduction
    ? undefined
    : {
        target: "pino-pretty",
        options: { colorize: true, translateTime: "SYS:HH:MM:ss.l", ignore: "pid,hostname,env" },
      },
});

// Scoped logger for a module, e.g. createLogger("redis") -> every line tagged { module: "redis" }.
export function createLogger(module: string) {
  return logger.child({ module });
}
