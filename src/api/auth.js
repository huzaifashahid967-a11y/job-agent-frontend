import apiClient, { setAuthToken } from "./client";

export async function signup(email, password) {
  const response = await apiClient.post("/auth/signup", { email, password });
  setAuthToken(response.data.token);
  return response.data;
}

export async function login(email, password) {
  const response = await apiClient.post("/auth/login", { email, password });
  setAuthToken(response.data.token);
  return response.data;
}

export async function getMe(token) {
  setAuthToken(token);
  const response = await apiClient.get("/auth/me");
  return response.data.user;
}
