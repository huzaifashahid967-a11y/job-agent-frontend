import { useState, useEffect, useCallback } from "react";
import { getApplications } from "../api/applications";
import { API_BASE_URL } from "../api/client";

/**
 * Owns the applications list: fetching, loading, error state, and refetch.
 * This is the entire "state management strategy" for the app — plain hooks,
 * no external store, because the data flow here is one list consumed by
 * a handful of components. Adding Redux for this would be the "unnecessary
 * complexity" the brief explicitly said to avoid.
 */
export function useApplications() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchApplications = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getApplications();
      setApplications(data);
    } catch (err) {
      setError(
        err.code === "ERR_NETWORK"
          ? `Can't reach the backend. Is it running at ${API_BASE_URL}?`
          : "Couldn't load applications. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  return { applications, isLoading, error, refetch: fetchApplications };
}
