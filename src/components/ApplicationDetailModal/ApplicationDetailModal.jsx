import { useEffect } from "react";
import ScoreRing from "../shared/ScoreRing";
import StatusBadge from "../shared/StatusBadge";
import { parseAtsAnalysis } from "../../utils/parseAtsAnalysis";
import styles from "./ApplicationDetailModal.module.css";

export default function ApplicationDetailModal({ application, onClose }) {
  // Close on Escape — expected keyboard behavior for any modal
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!application) return null;

  const ats = parseAtsAnalysis(application.ats_analysis || "");

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${application.job_title} at ${application.company}`}
      >
        <button className={styles.close} onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className={styles.header}>
          <ScoreRing score={application.ats_score} size={56} />
          <div>
            <div className={styles.company}>{application.company}</div>
            <h2 className={styles.title}>{application.job_title}</h2>
            <div className={styles.metaRow}>
              <StatusBadge status={application.status} />
              {application.job_url && (
                <a
                  href={application.job_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.jobLink}
                >
                  View posting ↗
                </a>
              )}
            </div>
          </div>
        </div>

        {application.ats_analysis && (
          <section className={styles.section}>
            <div className={styles.analysisHeader}>
              <h3 className={styles.sectionLabel}>ATS analysis</h3>
              <span className={styles.analysisScore}>
                {application.ats_score}/100 match
              </span>
            </div>

            {ats.hasStructure ? (
              <div className={styles.analysisGrid}>
                {ats.sections.map((section) => (
                  <article
                    className={`${styles.analysisCard} ${styles[section.tone]}`}
                    key={section.key}
                  >
                    <div className={styles.analysisCardTitle}>
                      <span aria-hidden="true">{section.icon}</span>
                      {section.label}
                    </div>
                    <ul className={styles.analysisList}>
                      {section.items.map((item, index) => (
                        <li key={`${section.key}-${index}`}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            ) : (
              <p className={styles.analysisText}>{application.ats_analysis}</p>
            )}
          </section>
        )}

        {application.cover_letter && (
          <section className={styles.section}>
            <h3 className={styles.sectionLabel}>Cover letter</h3>
            <div className={styles.textBlock}>{application.cover_letter}</div>
          </section>
        )}

        {application.resume && (
          <section className={styles.section}>
            <h3 className={styles.sectionLabel}>Resume</h3>
            <div className={styles.textBlock}>{application.resume}</div>
          </section>
        )}

        {application.output_file && (
          <div className={styles.footer}>
            Saved to <code>{application.output_file}</code>
          </div>
        )}
      </div>
    </div>
  );
}
