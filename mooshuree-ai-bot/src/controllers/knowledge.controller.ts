import type { Request, Response } from "express";
import { notImplemented } from "../utils/http";

// POST /api/departments/:id/knowledge
export async function createKnowledgeDocument(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// POST /api/departments/:id/knowledge/upload
export async function uploadKnowledgeDocument(_req: Request, res: Response) {
  // TODO: implement (needs multipart middleware, e.g. multer, on the route)
  notImplemented(res);
}

// GET /api/departments/:id/knowledge
export async function listDepartmentKnowledge(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// GET /api/knowledge/:id
export async function getKnowledgeDocument(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// PUT /api/knowledge/:id
export async function updateKnowledgeDocument(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// DELETE /api/knowledge/:id
export async function deleteKnowledgeDocument(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}
