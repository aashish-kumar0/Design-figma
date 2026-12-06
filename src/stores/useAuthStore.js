// src/stores/useAuthStore.js
// ═══════════════════════════════════════════════════════════════════════════════
// Global auth state. Use this anywhere you need to know:
//   - Is the user logged in?
//   - What's their name, email, plan?
//
// Usage in any component:
//   const { user, isLoggedIn } = useAuthStore();
//   const logout = useAuthStore((s) => s.logout);
// ═══════════════════════════════════════════════════════════════════════════════

import { create } from "zustand";

export const useAuthStore = create((set) => ({
  // ── State ──────────────────────────────────────────────────────────────────
  user: null, // { id, name, email, plan, avatar, healthProfile }
  isLoggedIn: false,
  isLoading: true, // true until we check if there's a saved session

  // ── Actions ────────────────────────────────────────────────────────────────

  /**
   * Called after a successful login or session check.
   * @param {Object} user - User object from the API
   */
  setUser: (user) =>
    set({
      user,
      isLoggedIn: !!user,
      isLoading: false,
    }),

  /**
   * Called when the user logs out or the token is invalid.
   */
  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("cartiq_token");
    }
    set({ user: null, isLoggedIn: false, isLoading: false });
  },

  /**
   * Mark loading as complete (e.g. when session check finishes
   * but no user was found).
   */
  setLoaded: () => set({ isLoading: false }),
}));
