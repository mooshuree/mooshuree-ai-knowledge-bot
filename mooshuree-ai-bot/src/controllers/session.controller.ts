import type { Request, Response } from "express";
import { notImplemented } from "../utils/http";

// GET /api/sessions
export async function listSessions(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// GET /api/sessions/:id
export async function getSession(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// GET /api/employees/:id/sessions
export async function listEmployeeSessions(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}
