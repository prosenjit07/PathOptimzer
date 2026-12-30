import { Response } from "express";
import { AuthRequest } from "../middleware/auth.js";
import { Resume, Experience, Education, Skill } from "../models/resume.model.js";
import { ATSPdfResume } from "../models/ats-resume.model.js";
import { connectToDB } from "../config/db.js";

export async function createResume(req: AuthRequest, res: Response) {
  try {
    await connectToDB();
    const { resumeId, title } = req.body;
    const newResume = await Resume.create({ resumeId, userId: req.userId, title });
    res.json({ success: true, data: newResume });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getResume(req: AuthRequest, res: Response) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId: req.params.id })
      .populate({ path: "experience", model: Experience })
      .populate({ path: "education", model: Education })
      .populate({ path: "skills", model: Skill });
    if (!resume) return res.status(404).json({ error: "Resume not found" });
    res.json(resume);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function listResumes(req: AuthRequest, res: Response) {
  try {
    await connectToDB();
    const resumes = await Resume.find({ userId: req.userId });
    res.json(resumes);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function updateResume(req: AuthRequest, res: Response) {
  try {
    await connectToDB();
    const resume = await Resume.findOneAndUpdate(
      { resumeId: req.params.id, userId: req.userId },
      { ...req.body, updatedAt: new Date() },
      { new: true }
    );
    if (!resume) return res.status(404).json({ error: "Resume not found" });
    res.json({ success: true, data: resume });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function deleteResume(req: AuthRequest, res: Response) {
  try {
    await connectToDB();
    await Resume.findOneAndDelete({ resumeId: req.params.id, userId: req.userId });
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
}

// ATS Resume endpoints
export async function createATSResume(req: AuthRequest, res: Response) {
  try {
    await connectToDB();
    const { atsResumeId, title } = req.body;
    const newResume = await ATSPdfResume.create({ atsResumeId, userId: req.userId, title });
    res.json({ success: true, data: newResume });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getATSResume(req: AuthRequest, res: Response) {
  try {
    await connectToDB();
    const resume = await ATSPdfResume.findOne({ atsResumeId: req.params.id });
    if (!resume) return res.status(404).json({ error: "ATS Resume not found" });
    res.json(resume);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function listATSResumes(req: AuthRequest, res: Response) {
  try {
    await connectToDB();
    const resumes = await ATSPdfResume.find({ userId: req.userId });
    res.json(resumes);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function updateATSResume(req: AuthRequest, res: Response) {
  try {
    await connectToDB();
    const resume = await ATSPdfResume.findOneAndUpdate(
      { atsResumeId: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!resume) return res.status(404).json({ error: "ATS Resume not found" });
    res.json({ success: true, data: resume });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
}
