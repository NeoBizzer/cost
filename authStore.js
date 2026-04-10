// ============================================================
// store/authStore.js — Global auth state with Zustand
// ============================================================
import { create } from "zustand";
import { authAPI } from "../lib/api";

const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  isLoading: true,
  isAuthenticated: false,

  // ── Initialize from localStorage ──────────────────────────
  init: () => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("biolink_token");
    const userStr = localStorage.getItem("biolink_user");
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        set({ user, token, isAuthenticated: true, isLoading: false });
      } catch {
        set({ isLoading: false });
      }
    } else {
      set({ isLoading: false });
    }
  },

  // ── Login ─────────────────────────────────────────────────
  login: async (email, password) => {
    const { data } = await authAPI.login({ email, password });
    localStorage.setItem("biolink_token", data.token);
    localStorage.setItem("biolink_user", JSON.stringify(data.user));
    set({ user: data.user, token: data.token, isAuthenticated: true });
    return data;
  },

  // ── Register ──────────────────────────────────────────────
  register: async (email, password, username) => {
    const { data } = await authAPI.register({ email, password, username });
    localStorage.setItem("biolink_token", data.token);
    localStorage.setItem("biolink_user", JSON.stringify(data.user));
    set({ user: data.user, token: data.token, isAuthenticated: true });
    return data;
  },

  // ── Logout ────────────────────────────────────────────────
  logout: () => {
    localStorage.removeItem("biolink_token");
    localStorage.removeItem("biolink_user");
    set({ user: null, token: null, isAuthenticated: false });
  },

  // ── Update user in store ──────────────────────────────────
  updateUser: (userData) => {
    const updated = { ...get().user, ...userData };
    localStorage.setItem("biolink_user", JSON.stringify(updated));
    set({ user: updated });
  },
}));

export default useAuthStore;
