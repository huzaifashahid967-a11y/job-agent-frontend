import ApplicationCard from "../ApplicationCard/ApplicationCard";
import styles from "./ApplicationsList.module.css";

export default function ApplicationsList({ applications, onOpen }) {
  if (applications.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyTitle}>No applications yet</div>
        <p className={styles.emptyText}>
          Paste a job posting URL above to generate your first tailored
          resume and cover letter.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {applications.map((app) => (
        <ApplicationCard key={app.id} application={app} onOpen={onOpen} />
      ))}
    </div>
  );
}
