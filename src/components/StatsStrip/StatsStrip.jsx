import styles from "./StatsStrip.module.css";

function computeStats(applications) {
  const total = applications.length;
  const avgScore = total
    ? Math.round(applications.reduce((sum, a) => sum + a.ats_score, 0) / total)
    : 0;
  const strong = applications.filter((a) => a.ats_score >= 80).length;

  return [
    { label: "Applications", value: total, hint: "generated" },
    { label: "Avg ATS score", value: total ? avgScore : "—", hint: "across saved roles" },
    { label: "Strong matches", value: strong, hint: "score ≥ 80" },
  ];
}

export default function StatsStrip({ applications }) {
  const stats = computeStats(applications);

  return (
    <div className={styles.strip}>
      {stats.map((stat) => (
        <div className={styles.card} key={stat.label}>
          <div className={styles.value}>{stat.value}</div>
          <div className={styles.label}>{stat.label}</div>
          <div className={styles.hint}>{stat.hint}</div>
        </div>
      ))}
    </div>
  );
}
