import type { Request, Response } from "express";
import { notImplemented } from "../utils/http";

// GET /api/employees
export async function listEmployees(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// GET /api/employees/:id
export async function getEmployee(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}
