import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

// Single axios instance. If the backend URL, timeout, or auth headers ever
// need to change, this is the only place that needs editing.
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 180000,
});

export function setAuthToken(token) {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common.Authorization;
  }
}

export default apiClient;
