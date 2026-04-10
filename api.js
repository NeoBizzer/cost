// ============================================================
// lib/api.js — Axios API client with auth interceptors
// ============================================================
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// ─── Request interceptor: attach JWT ─────────────────────────
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("biolink_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response interceptor: handle 401 ────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("biolink_token");
        localStorage.removeItem("biolink_user");
        // Redirect to login if on a protected page
        if (window.location.pathname.startsWith("/dashboard")) {
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

// ─── Auth API ─────────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  me: () => api.get("/auth/me"),
  checkUsername: (username) => api.post("/auth/check-username", { username }),
};

// ─── Profile API ──────────────────────────────────────────────
export const profileAPI = {
  getOwn: () => api.get("/profile"),
  getByUsername: (username) => api.get(`/profile/${username}`),
  update: (data) => api.put("/profile", data),
  updateUsername: (username) => api.put("/profile/settings/username", { username }),
  delete: () => api.delete("/profile"),
};

// ─── Upload API ───────────────────────────────────────────────
export const uploadAPI = {
  avatar: (file) => {
    const fd = new FormData();
    fd.append("image", file);
    return api.post("/upload/avatar", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  banner: (file) => {
    const fd = new FormData();
    fd.append("image", file);
    return api.post("/upload/banner", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  background: (file) => {
    const fd = new FormData();
    fd.append("image", file);
    return api.post("/upload/background", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export default api;
