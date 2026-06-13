import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { getDashboardController } from "../controllers/analytics.controller.js";

const router = Router();

router.get("/dashboard", requireAuth, getDashboardController);

export default router;
