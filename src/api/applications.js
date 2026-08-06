import apiClient from "./client";

/**
 * GET /applications/ — fetch all generated applications.
 */
export async function getApplications() {
  const response = await apiClient.get("/applications/");
  return response.data;
}

/**
 * POST /applications/generate — generate a new application from a job URL.
 */
export async function generateApplication(jobUrl, resumeFile) {
  if (resumeFile) {
    const formData = new FormData();
    formData.append("job_url", jobUrl);
    formData.append("resume", resumeFile);

    const response = await apiClient.post("/applications/generate", formData, {
      timeout: 180000,
    });
    return response.data;
  }

  const response = await apiClient.post(
    "/applications/generate",
    { job_url: jobUrl },
    { timeout: 180000 }
  );
  return response.data;
}
