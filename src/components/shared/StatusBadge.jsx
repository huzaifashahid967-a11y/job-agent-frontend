import styles from "./StatusBadge.module.css";

const STATUS_MAP = {
  Generated: { label: "Generated", tone: "success" },
  Pending: { label: "Pending", tone: "pending" },
  Failed: { label: "Failed", tone: "danger" },
};

export default function StatusBadge({ status }) {
  const config = STATUS_MAP[status] || { label: status, tone: "neutral" };
  return (
    <span className={`${styles.badge} ${styles[config.tone]}`}>
      <span className={styles.dot} />
      {config.label}
    </span>
  );
}
