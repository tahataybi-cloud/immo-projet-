import { Router } from "express";
import { createLeadController, listLeadsController } from "../controllers/lead.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", createLeadController);
router.get("/", requireAuth, listLeadsController);

export default router;
