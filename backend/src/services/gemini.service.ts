import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};

async function askGemini(prompt: string) {
  const chatSession = model.startChat({ generationConfig, history: [] });
  const result = await chatSession.sendMessage(prompt);
  return result.response.text();
}

export async function generateSummary(jobTitle: string) {
  const prompt = jobTitle
    ? `Given the job title '${jobTitle}', provide a summary for three experience levels: Senior, Mid Level, and Fresher. Each summary should be 3-4 lines long and include the experience level and the corresponding summary in JSON format. The output should be an array of objects, each containing 'experience_level' and 'summary' fields.`
    : `Create a 3-4 line summary about myself for my resume. The output should be an array of JSON objects, each containing 'experience_level' and 'summary' fields representing Active, Average, and Lazy personality traits.`;
  return JSON.parse(await askGemini(prompt));
}

export async function generateEducationDescription(educationInfo: string) {
  const prompt = `Based on my education at ${educationInfo}, provide personal descriptions for three levels of curriculum activities: High Activity, Medium Activity, and Low Activity. Each description should be 3-4 lines long. The output should be an array of JSON objects, each containing 'activity_level' and 'description' fields.`;
  return JSON.parse(await askGemini(prompt));
}

export async function generateExperienceDescription(experienceInfo: string) {
  const prompt = `Given that I have experience working as ${experienceInfo}, provide a summary of three levels of activities I performed: High Activity, Medium Activity, and Low Activity. Each summary should be 3-4 lines long. The output should be an array of JSON objects, each containing 'activity_level' and 'description' fields.`;
  return JSON.parse(await askGemini(prompt));
}
