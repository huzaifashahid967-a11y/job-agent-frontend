import styles from "./ScoreRing.module.css";

/**
 * The signature visual of this app: a radial gauge showing ATS score,
 * color-coded by tier. This is deliberately the one "designed" element —
 * everything else stays quiet so this reads as the important number it is.
 */
function tierColor(score) {
  if (score >= 80) return "var(--tier-strong)";
  if (score >= 60) return "var(--tier-mid)";
  return "var(--tier-weak)";
}

export default function ScoreRing({ score, size = 64 }) {
  const strokeWidth = size * 0.09;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = tierColor(score);

  return (
    <div
      className={styles.wrapper}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`ATS score ${score} out of 100`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
        />
        <circle
          className={styles.progress}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className={styles.value} style={{ color }}>
        {score}
      </span>
    </div>
  );
}
