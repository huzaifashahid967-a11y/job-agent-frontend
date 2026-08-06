import { useState } from "react";
import { generateApplication } from "../../api/applications";
import { API_BASE_URL } from "../../api/client";
import styles from "./GenerateForm.module.css";

export default function GenerateForm({ onGenerated }) {
  const [jobUrl, setJobUrl] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!jobUrl.trim()) return;

    setIsSubmitting(true);
    setError(null);
    try {
      const result = await generateApplication(jobUrl.trim(), resumeFile);
      setJobUrl("");
      setResumeFile(null);
      e.currentTarget.reset();
      onGenerated(result);
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(
        err.code === "ERR_NETWORK"
          ? `Can't reach the backend. Is it running at ${API_BASE_URL}?`
          : err.code === "ECONNABORTED"
            ? "Generation timed out. The AI provider may be slow right now; try again in a moment."
            : detail || "Generation failed. Check the job URL and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className={styles.form} id="generate" onSubmit={handleSubmit}>
      <div className={styles.header}>
        <h2 className={styles.title}>Generate application</h2>
        <p className={styles.subtitle}>
          Paste a job posting URL. The agent scans it and drafts a tailored
          resume and cover letter.
        </p>
      </div>

      <div className={styles.inputRow}>
        <input
          type="url"
          required
          placeholder="https://company.com/careers/job-id"
          value={jobUrl}
          onChange={(e) => setJobUrl(e.target.value)}
          className={styles.input}
          disabled={isSubmitting}
          aria-label="Job posting URL"
        />
        <button type="submit" className={styles.button} disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              Scanning
            </>
          ) : (
            "Generate"
          )}
        </button>
      </div>

      <label className={styles.uploadBox}>
        <span className={styles.uploadIcon} aria-hidden="true">+</span>
        <span>
          <span className={styles.uploadTitle}>
            {resumeFile ? resumeFile.name : "Use a different resume"}
          </span>
          <span className={styles.uploadHint}>
            Optional PDF, TXT, or MD for this generation only
          </span>
        </span>
        <input
          type="file"
          accept=".pdf,.txt,.md,application/pdf,text/plain,text/markdown"
          disabled={isSubmitting}
          onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
        />
      </label>

      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}
