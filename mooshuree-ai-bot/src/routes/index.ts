import { Router } from "express";
import healthRoutes from "./health.routes";
import departmentRoutes from "./department.routes";
import knowledgeRoutes from "./knowledge.routes";
import employeeRoutes from "./employee.routes";
import integrationRoutes from "./integration.routes";
import webhookRoutes from "./webhook.routes";
import sessionRoutes from "./session.routes";
import messageRoutes from "./message.routes";
import escalationRoutes from "./escalation.routes";
import jobRoutes from "./job.routes";

// Mounted under /api in app.ts
const router = Router();

router.use("/health", healthRoutes);
router.use("/departments", departmentRoutes);
router.use("/knowledge", knowledgeRoutes);
router.use("/employees", employeeRoutes);
router.use("/integrations", integrationRoutes);
router.use("/webhooks", webhookRoutes);
router.use("/sessions", sessionRoutes);
router.use("/messages", messageRoutes);
router.use("/escalations", escalationRoutes);
router.use("/jobs", jobRoutes);

export default router;
