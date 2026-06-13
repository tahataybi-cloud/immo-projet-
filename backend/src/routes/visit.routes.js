import { Router } from "express";
import { createVisitController, listVisitsController, updateVisitController } from "../controllers/visit.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", createVisitController);
router.get("/", requireAuth, listVisitsController);
router.patch("/:id", requireAuth, updateVisitController);

export default router;
