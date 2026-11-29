import { randomUUID } from "node:crypto";
import type { IncomingMessage } from "node:http";
import { pinoHttp } from "pino-http";
import { logger } from "../utils/logger";

// Logs one line per request when the response finishes, and attaches a
// request-scoped logger as `req.log` (every line it writes carries the reqId).
export const requestLogger = pinoHttp({
  logger,
  genReqId: (req, res) => {
    const id = (req.headers["x-request-id"] as string) || randomUUID();
    res.setHeader("X-Request-Id", id);
    return id;
  },
  customLogLevel: (_req, res, err) => {
    if (err || res.statusCode >= 500) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  },
  customSuccessMessage: (req, res, responseTime) =>
    `${req.method} ${urlOf(req)} ${res.statusCode} ${Math.round(responseTime)}ms`,
  customErrorMessage: (req, res) => `${req.method} ${urlOf(req)} ${res.statusCode}`,
  // The error itself (with stack + context) is logged once by errorHandler;
  // keep this summary line free of pino-http's synthetic "failed with status code" error.
  customErrorObject: (_req, _res, _err, val) => {
    const { err: _omit, ...rest } = val as Record<string, unknown>;
    return rest;
  },
  serializers: {
    req: (req) => ({ id: req.id, method: req.method, url: req.originalUrl ?? req.url }),
    res: (res) => ({ statusCode: res.statusCode }),
  },
});

// Express rewrites req.url inside routers; originalUrl keeps the full path.
function urlOf(req: IncomingMessage): string {
  return (req as IncomingMessage & { originalUrl?: string }).originalUrl ?? req.url ?? "";
}
