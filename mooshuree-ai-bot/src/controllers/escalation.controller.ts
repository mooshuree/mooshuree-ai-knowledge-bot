import type { Request, Response } from "express";
import { notImplemented } from "../utils/http";

// GET /api/escalations
export async function listEscalations(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// GET /api/escalations/:id
export async function getEscalation(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// POST /api/escalations/:id/approve
export async function approveEscalation(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// POST /api/escalations/:id/reject
export async function rejectEscalation(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}
