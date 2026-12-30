const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function apiClient<T>(
  endpoint: string,
  options: RequestInit & { token?: string } = {}
): Promise<T> {
  const { token, ...fetchOptions } = options;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(error.error || "API request failed");
  }

  return res.json();
}

// Resume API
export const resumeApi = {
  create: (token: string, data: { resumeId: string; title: string }) =>
    apiClient("/api/resumes", { method: "POST", body: JSON.stringify(data), token }),

  list: (token: string) => apiClient("/api/resumes", { token }),

  get: (token: string, id: string) => apiClient(`/api/resumes/${id}`, { token }),

  update: (token: string, id: string, data: any) =>
    apiClient(`/api/resumes/${id}`, { method: "PUT", body: JSON.stringify(data), token }),

  delete: (token: string, id: string) =>
    apiClient(`/api/resumes/${id}`, { method: "DELETE", token }),
};

// ATS Resume API
export const atsResumeApi = {
  create: (token: string, data: { atsResumeId: string; title: string }) =>
    apiClient("/api/resumes/ats", { method: "POST", body: JSON.stringify(data), token }),

  list: (token: string) => apiClient("/api/resumes/ats", { token }),

  get: (token: string, id: string) => apiClient(`/api/resumes/ats/${id}`, { token }),

  update: (token: string, id: string, data: any) =>
    apiClient(`/api/resumes/ats/${id}`, { method: "PUT", body: JSON.stringify(data), token }),
};

// AI API
export const aiApi = {
  generateSummary: (token: string, jobTitle: string) =>
    apiClient("/api/ai/summary", { method: "POST", body: JSON.stringify({ jobTitle }), token }),

  generateEducation: (token: string, educationInfo: string) =>
    apiClient("/api/ai/education", { method: "POST", body: JSON.stringify({ educationInfo }), token }),

  generateExperience: (token: string, experienceInfo: string) =>
    apiClient("/api/ai/experience", { method: "POST", body: JSON.stringify({ experienceInfo }), token }),
};

// Email API
export const emailApi = {
  send: (token: string, data: { from: string; to: string; subject: string; html: string }) =>
    apiClient("/api/email/send", { method: "POST", body: JSON.stringify(data), token }),

  batchSend: (token: string, data: { from: string; subject: string; htmlTemplate: string; range?: string }) =>
    apiClient("/api/email/batch", { method: "POST", body: JSON.stringify(data), token }),

  getContacts: (token: string, range?: string) =>
    apiClient(`/api/email/contacts${range ? `?range=${encodeURIComponent(range)}` : ""}`, { token }),
};
