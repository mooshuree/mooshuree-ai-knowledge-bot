import { Router } from "express";
import { receiveWhatsappWebhook, verifyWhatsappWebhook } from "../controllers/webhook.controller";

const router = Router();

router.get("/whatsapp", verifyWhatsappWebhook);
router.post("/whatsapp", receiveWhatsappWebhook);

export default router;
