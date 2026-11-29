import type { Request, Response } from "express";
import { notImplemented } from "../utils/http";

// GET /api/webhooks/whatsapp — Meta webhook verification (hub.challenge handshake)
export async function verifyWhatsappWebhook(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}

// POST /api/webhooks/whatsapp — incoming WhatsApp events
export async function receiveWhatsappWebhook(_req: Request, res: Response) {
  // TODO: implement
  notImplemented(res);
}
