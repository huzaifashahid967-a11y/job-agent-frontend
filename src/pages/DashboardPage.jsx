import { useState } from "react";
import { useApplications } from "../hooks/useApplications";
import Sidebar from "../components/shared/Sidebar";
import StatsStrip from "../components/StatsStrip/StatsStrip";
import GenerateForm from "../components/GenerateForm/GenerateForm";
import ApplicationsList from "../components/ApplicationsList/ApplicationsList";
import ApplicationDetailModal from "../components/ApplicationDetailModal/ApplicationDetailModal";
import Loader from "../components/shared/Loader";
import styles from "./DashboardPage.module.css";

export default function DashboardPage({ user, onLogout }) {
  const { applications, isLoading, error, refetch } = useApplications();
  const [selected, setSelected] = useState(null);

  function handleGenerated() {
    // Backend has the new record now; refetch so the list (and its id,
    // created_at, etc.) reflects the server as the source of truth.
    refetch();
  }

  return (
    <div className={styles.shell}>
      <Sidebar user={user} onLogout={onLogout} />

      <main className={styles.main}>
        <div className={styles.container}>
          <header className={styles.pageHeader}>
            <div>
              <p className={styles.eyebrow}>AI application workspace</p>
              <h1 className={styles.pageTitle}>Turn job posts into tailored applications.</h1>
              <p className={styles.pageSubtitle}>
                Generate focused resumes, cover letters, and ATS insights from one polished command center.
              </p>
            </div>
            <div className={styles.heroPanel} aria-hidden="true">
              <span className={styles.heroMetric}>ATS</span>
              <span className={styles.heroScore}>86</span>
              <span className={styles.heroLabel}>strong match</span>
            </div>
          </header>

          <StatsStrip applications={applications} />

          <GenerateForm onGenerated={handleGenerated} />

          {isLoading && <Loader label="Loading applications" />}

          {error && !isLoading && (
            <div className={styles.errorBanner}>{error}</div>
          )}

          {!isLoading && !error && (
            <ApplicationsList applications={applications} onOpen={setSelected} />
          )}
        </div>
      </main>

      <ApplicationDetailModal
        application={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
