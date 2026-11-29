import { Router } from "express";
import { getMessage, listMessages, searchMessages } from "../controllers/message.controller";

const router = Router();

router.get("/", listMessages);
router.post("/search", searchMessages);
router.get("/:id", getMessage);

export default router;
