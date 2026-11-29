import type { Request, Response } from "express";
import { getServicesHealth } from "../db";

export async function getHealth(_req: Request, res: Response) {
  const services = await getServicesHealth();
  const healthy = Object.values(services).every((s) => s === "up");
  res.status(healthy ? 200 : 503).json({ status: healthy ? "ok" : "degraded", services });
}
