import { Router } from "express";
import {
  approveEscalation,
  getEscalation,
  listEscalations,
  rejectEscalation,
} from "../controllers/escalation.controller";

const router = Router();

router.get("/", listEscalations);
router.get("/:id", getEscalation);
router.post("/:id/approve", approveEscalation);
router.post("/:id/reject", rejectEscalation);

export default router;
