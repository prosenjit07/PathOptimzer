import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  createResume,
  getResume,
  listResumes,
  updateResume,
  deleteResume,
  createATSResume,
  getATSResume,
  listATSResumes,
  updateATSResume,
} from "../controllers/resume.controller.js";

const router = Router();

// Legacy resumes
router.post("/", requireAuth, createResume);
router.get("/", requireAuth, listResumes);
router.get("/:id", requireAuth, getResume);
router.put("/:id", requireAuth, updateResume);
router.delete("/:id", requireAuth, deleteResume);

// ATS resumes
router.post("/ats", requireAuth, createATSResume);
router.get("/ats", requireAuth, listATSResumes);
router.get("/ats/:id", requireAuth, getATSResume);
router.put("/ats/:id", requireAuth, updateATSResume);

export default router;
