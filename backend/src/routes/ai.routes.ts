import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  handleGenerateSummary,
  handleGenerateEducation,
  handleGenerateExperience,
} from "../controllers/ai.controller.js";

const router = Router();

router.post("/summary", requireAuth, handleGenerateSummary);
router.post("/education", requireAuth, handleGenerateEducation);
router.post("/experience", requireAuth, handleGenerateExperience);

export default router;
