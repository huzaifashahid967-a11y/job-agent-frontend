import { useState } from "react";
import { login, signup } from "../api/auth";
import styles from "./AuthPage.module.css";

export default function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const result =
        mode === "login"
          ? await login(email, password)
          : await signup(email, password);
      onAuthenticated(result);
    } catch (err) {
      setError(err.response?.data?.detail || "Could not sign you in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Private application workspace</p>
        <h1 className={styles.title}>Your job pipeline, tailored and protected.</h1>
        <p className={styles.copy}>
          Sign in to generate resumes, cover letters, and ATS analysis in a dashboard only you can access.
        </p>
      </section>

      <form className={styles.card} onSubmit={handleSubmit}>
        <div className={styles.toggle} aria-label="Authentication mode">
          <button
            type="button"
            className={mode === "login" ? styles.active : ""}
            onClick={() => setMode("login")}
          >
            Sign in
          </button>
          <button
            type="button"
            className={mode === "signup" ? styles.active : ""}
            onClick={() => setMode("signup")}
          >
            Create account
          </button>
        </div>

        <label className={styles.field}>
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
          />
        </label>

        <label className={styles.field}>
          <span>Password</span>
          <input
            type="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            placeholder="At least 8 characters"
          />
        </label>

        {error && <p className={styles.error}>{error}</p>}

        <button className={styles.submit} type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Please wait" : mode === "login" ? "Sign in" : "Create account"}
        </button>
      </form>
    </main>
  );
}
