import { Router } from "express";
import { syncBiginEmployees } from "../controllers/integration.controller";

const router = Router();

router.post("/bigin/sync", syncBiginEmployees);

export default router;
