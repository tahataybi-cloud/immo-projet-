import { Router } from "express";
import {
  createPropertyController,
  deletePropertyController,
  getPropertyController,
  listMyPropertiesController,
  listPropertiesController,
  updatePropertyController,
} from "../controllers/property.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.get("/", listPropertiesController);
router.get("/mine", requireAuth, listMyPropertiesController);
router.get("/:id", getPropertyController);

router.post("/", requireAuth, upload.array("images", 10), createPropertyController);
router.put("/:id", requireAuth, upload.array("images", 10), updatePropertyController);
router.delete("/:id", requireAuth, deletePropertyController);

export default router;
