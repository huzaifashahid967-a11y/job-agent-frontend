import ScoreRing from "../shared/ScoreRing";
import StatusBadge from "../shared/StatusBadge";
import styles from "./ApplicationCard.module.css";

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function ApplicationCard({ application, onOpen }) {
  return (
    <button className={styles.card} onClick={() => onOpen(application)}>
      <ScoreRing score={application.ats_score} />

      <div className={styles.body}>
        <div className={styles.topRow}>
          <span className={styles.company}>{application.company}</span>
          <StatusBadge status={application.status} />
        </div>
        <div className={styles.title}>{application.job_title}</div>
        <div className={styles.meta}>{formatDate(application.created_at)}</div>
      </div>

      <span className={styles.chevron} aria-hidden="true">
        →
      </span>
    </button>
  );
}
