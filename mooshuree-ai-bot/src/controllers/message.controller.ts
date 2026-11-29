import type { Request, Response } from "express";
import { notImplemented } from "../utils/http";

// GET /api/messages
export async function listMessages(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// GET /api/messages/:id
export async function getMessage(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// GET /api/sessions/:id/messages
export async function listSessionMessages(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// GET /api/employees/:id/messages
export async function listEmployeeMessages(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// POST /api/messages/search
export async function searchMessages(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}
