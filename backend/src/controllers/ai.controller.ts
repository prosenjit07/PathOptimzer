import { Response } from "express";
import { AuthRequest } from "../middleware/auth.js";
import {
  generateSummary,
  generateEducationDescription,
  generateExperienceDescription,
} from "../services/gemini.service.js";

export async function handleGenerateSummary(req: AuthRequest, res: Response) {
  try {
    const { jobTitle } = req.body;
    const result = await generateSummary(jobTitle || "");
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function handleGenerateEducation(req: AuthRequest, res: Response) {
  try {
    const { educationInfo } = req.body;
    if (!educationInfo) {
      return res.status(400).json({ error: "educationInfo is required" });
    }
    const result = await generateEducationDescription(educationInfo);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function handleGenerateExperience(req: AuthRequest, res: Response) {
  try {
    const { experienceInfo } = req.body;
    if (!experienceInfo) {
      return res.status(400).json({ error: "experienceInfo is required" });
    }
    const result = await generateExperienceDescription(experienceInfo);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
