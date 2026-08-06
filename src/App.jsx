import { useEffect, useState } from "react";
import { getMe } from "./api/auth";
import { setAuthToken } from "./api/client";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import "./styles/tokens.css";

export default function App() {
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem("applicant-agent-token");
    const user = localStorage.getItem("applicant-agent-user");
    if (!token || !user) return null;
    setAuthToken(token);
    return { token, user: JSON.parse(user) };
  });
  const [isCheckingSession, setIsCheckingSession] = useState(Boolean(auth?.token));
  const token = auth?.token;

  useEffect(() => {
    if (!token) {
      setIsCheckingSession(false);
      return;
    }

    getMe(token)
      .then((user) => {
        setAuth((current) => ({ ...current, user }));
        localStorage.setItem("applicant-agent-user", JSON.stringify(user));
      })
      .catch(() => {
        localStorage.removeItem("applicant-agent-token");
        localStorage.removeItem("applicant-agent-user");
        setAuthToken(null);
        setAuth(null);
      })
      .finally(() => setIsCheckingSession(false));
  }, [token]);

  function handleAuthenticated(result) {
    localStorage.setItem("applicant-agent-token", result.token);
    localStorage.setItem("applicant-agent-user", JSON.stringify(result.user));
    setAuth(result);
  }

  function handleLogout() {
    localStorage.removeItem("applicant-agent-token");
    localStorage.removeItem("applicant-agent-user");
    setAuthToken(null);
    setAuth(null);
  }

  if (isCheckingSession) return null;

  if (!auth) {
    return <AuthPage onAuthenticated={handleAuthenticated} />;
  }

  return <DashboardPage user={auth.user} onLogout={handleLogout} />;
}
