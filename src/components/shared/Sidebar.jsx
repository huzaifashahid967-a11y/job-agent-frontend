import { API_BASE_URL } from "../../api/client";
import styles from "./Sidebar.module.css";

export default function Sidebar({ user, onLogout }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.brandMark} aria-hidden="true" />
        <div>
          <div className={styles.brandName}>Applicant Agent</div>
          <div className={styles.brandSub}>console</div>
        </div>
      </div>

      <nav className={styles.nav}>
        <a className={`${styles.navItem} ${styles.active}`} href="#dashboard">
          Dashboard
        </a>
        <a className={styles.navItem} href="#generate">
          Generate
        </a>
      </nav>

      <div className={styles.account}>
        <div className={styles.accountLabel}>Signed in as</div>
        <div className={styles.accountEmail}>{user?.email}</div>
        <button className={styles.logout} type="button" onClick={onLogout}>
          Sign out
        </button>
      </div>

      <div className={styles.footer}>
        <span className={styles.statusDot} aria-hidden="true" />
        Backend: {API_BASE_URL.replace(/^https?:\/\//, "")}
      </div>
    </aside>
  );
}
