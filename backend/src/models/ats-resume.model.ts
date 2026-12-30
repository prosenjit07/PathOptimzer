import mongoose from "mongoose";

const themeColors = ["#26428b"];

const socialSchema = new mongoose.Schema(
  { id: String, text: { type: String, default: "" }, link: { type: String, default: "" }, selected: { type: Boolean, default: true } },
  { _id: false }
);

const responsibilitySchema = new mongoose.Schema(
  { id: String, text: { type: String, default: "" }, selected: { type: Boolean, default: true } },
  { _id: false }
);

const educationEntrySchema = new mongoose.Schema(
  {
    id: String, institution: { type: String, default: "" }, location: { type: String, default: "" },
    degree: { type: String, default: "" }, result: { type: String, default: "" },
    startDate: { type: String, default: "" }, endDate: { type: String, default: "" },
    isCurrent: { type: Boolean, default: false }, responsibilities: [responsibilitySchema], selected: { type: Boolean, default: true },
  },
  { _id: false }
);

const experienceEntrySchema = new mongoose.Schema(
  {
    id: String, company: { type: String, default: "" }, position: { type: String, default: "" },
    location: { type: String, default: "" }, startDate: { type: String, default: "" }, endDate: { type: String, default: "" },
    isCurrent: { type: Boolean, default: false }, responsibilities: [responsibilitySchema], selected: { type: Boolean, default: true },
  },
  { _id: false }
);

const projectEntrySchema = new mongoose.Schema(
  {
    id: String, name: { type: String, default: "" }, link: { type: String, default: "" }, stack: { type: String, default: "" },
    startDate: { type: String, default: "" }, endDate: { type: String, default: "" },
    isCurrent: { type: Boolean, default: false }, responsibilities: [responsibilitySchema], selected: { type: Boolean, default: true },
  },
  { _id: false }
);

const achievementEntrySchema = new mongoose.Schema(
  {
    id: String, competition: { type: String, default: "" }, position: { type: String, default: "" },
    location: { type: String, default: "" }, date: { type: String, default: "" },
    responsibilities: [responsibilitySchema], selected: { type: Boolean, default: true },
  },
  { _id: false }
);

const skillItemSchema = new mongoose.Schema({ id: String, name: { type: String, default: "" }, selected: { type: Boolean, default: true } }, { _id: false });
const skillCategorySchema = new mongoose.Schema({ id: String, title: { type: String, default: "" }, skills: [skillItemSchema], selected: { type: Boolean, default: true } }, { _id: false });

const profileSchema = new mongoose.Schema(
  { name: { type: String, default: "" }, phone: { type: String, default: "" }, location: { type: String, default: "" }, email: { type: String, default: "" }, socials: [socialSchema] },
  { _id: false }
);

const atsResumeSchema = new mongoose.Schema(
  {
    atsResumeId: { type: String, required: true, unique: true },
    userId: { type: String, required: true, index: true },
    title: { type: String, default: "Untitled ATS Resume" },
    firstName: { type: String, default: "" },
    lastName: { type: String, default: "" },
    jobTitle: { type: String, default: "" },
    themeColor: { type: String, default: themeColors[0] },
    profile: { type: profileSchema, default: () => ({}) },
    education: [educationEntrySchema],
    experience: [experienceEntrySchema],
    project: [projectEntrySchema],
    achievement: [achievementEntrySchema],
    skill: [skillCategorySchema],
  },
  { timestamps: true }
);

export const ATSPdfResume = mongoose.models.ATSPdfResume || mongoose.model("ATSPdfResume", atsResumeSchema);
