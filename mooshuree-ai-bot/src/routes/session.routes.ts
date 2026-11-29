import { Router } from "express";
import { getSession, listSessions } from "../controllers/session.controller";
import { listSessionMessages } from "../controllers/message.controller";

const router = Router();

router.get("/", listSessions);
router.get("/:id", getSession);
router.get("/:id/messages", listSessionMessages);

export default router;
