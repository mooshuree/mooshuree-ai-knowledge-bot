import type { Response } from "express";

// Placeholder response for endpoints that are declared but not yet implemented.
export function notImplemented(res: Response) {
  res.status(501).json({ error: "Not Implemented" });
}
