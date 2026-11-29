import { Router } from "express";
import { getEmployee, listEmployees } from "../controllers/employee.controller";
import { listEmployeeSessions } from "../controllers/session.controller";
import { listEmployeeMessages } from "../controllers/message.controller";

const router = Router();

router.get("/", listEmployees);
router.get("/:id", getEmployee);
router.get("/:id/sessions", listEmployeeSessions);
router.get("/:id/messages", listEmployeeMessages);

export default router;
