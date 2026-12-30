import mongoose from "mongoose";

const themeColors = [
  "#26428b", "#1e3a5f", "#2d4a22", "#4a2c2a", "#3d3d3d",
  "#1a1a2e", "#16213e", "#0f3460", "#533483", "#e94560",
];

const resumeSchema = new mongoose.Schema({
  resumeId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  title: { type: String, required: true },
  updatedAt: { type: Date, default: Date.now },
  firstName: { type: String },
  lastName: { type: String },
  jobTitle: { type: String },
  address: { type: String },
  phone: { type: String },
  email: { type: String },
  summary: { type: String },
  experience: [{ type: mongoose.Schema.Types.ObjectId, ref: "Experience" }],
  education: [{ type: mongoose.Schema.Types.ObjectId, ref: "Education" }],
  skills: [{ type: mongoose.Schema.Types.ObjectId, ref: "Skill" }],
  themeColor: { type: String, default: themeColors[0] },
});

export const Resume = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

const experienceSchema = new mongoose.Schema({
  title: { type: String },
  company: { type: String },
  location: { type: String },
  startDate: { type: String },
  endDate: { type: String },
  description: { type: String },
});

export const Experience = mongoose.models.Experience || mongoose.model("Experience", experienceSchema);

const educationSchema = new mongoose.Schema({
  school: { type: String },
  degree: { type: String },
  field: { type: String },
  startDate: { type: String },
  endDate: { type: String },
  description: { type: String },
});

export const Education = mongoose.models.Education || mongoose.model("Education", educationSchema);

const skillSchema = new mongoose.Schema({
  name: { type: String },
  rating: { type: Number },
});

export const Skill = mongoose.models.Skill || mongoose.model("Skill", skillSchema);
