import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// JWT token interceptor
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const signupUser = (data) => API.post("/auth/signup", data);
export const loginUser = (data) => API.post("/auth/login", data);
export const generateSummary = (data) => API.post("/summaries/generate", data); // ✅ no double /api
export const getHistory = (userId) => API.get(`/summaries/history/${userId}`);
