import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env";
import { HttpError } from "../utils/errors";

// Unknown routes -> 404 JSON instead of Express's default HTML page.
export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({ error: "Not Found", path: req.originalUrl });
}

function resolveStatus(err: unknown): number {
  if (err instanceof HttpError) return err.statusCode;
  // Errors from body-parser and other http-errors-style libs carry a status.
  const status = (err as { status?: number; statusCode?: number })?.status
    ?? (err as { statusCode?: number })?.statusCode;
  return typeof status === "number" && status >= 400 && status < 600 ? status : 500;
}

// Single place every endpoint's errors end up. Express 5 forwards both thrown
// errors and rejected promises from async handlers here automatically.
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
  const error = err instanceof Error ? err : new Error(String(err));
  const statusCode = resolveStatus(err);

  // Log with full request context. This is the hook for persisting/forwarding
  // endpoint errors later (DB table, Sentry, alerts, ...).
  const context = {
    err: error,
    statusCode,
    route: req.route?.path,
    query: req.query,
  };
  if (statusCode >= 500) req.log.error(context, `Unhandled error on ${req.method} ${req.originalUrl}`);
  else req.log.warn(context, `Request error on ${req.method} ${req.originalUrl}: ${error.message}`);

  if (res.headersSent) return;

  const exposeMessage = statusCode < 500 || !env.isProduction;
  res.status(statusCode).json({
    error: exposeMessage ? error.message : "Internal Server Error",
    ...(err instanceof HttpError && err.details !== undefined ? { details: err.details } : {}),
    requestId: req.id,
  });
}
