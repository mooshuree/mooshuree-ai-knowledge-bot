import { Router } from "express";
import {
  deleteKnowledgeDocument,
  getKnowledgeDocument,
  updateKnowledgeDocument,
} from "../controllers/knowledge.controller";

const router = Router();

router.get("/:id", getKnowledgeDocument);
router.put("/:id", updateKnowledgeDocument);
router.delete("/:id", deleteKnowledgeDocument);

export default router;
