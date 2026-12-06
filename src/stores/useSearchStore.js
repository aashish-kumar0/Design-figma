// src/stores/useSearchStore.js
// ═══════════════════════════════════════════════════════════════════════════════
// Search state — query, filters, sort, and results.
// Persists the current search context across navigation.
//
// Usage:
//   const { query, filters, setQuery } = useSearchStore();
// ═══════════════════════════════════════════════════════════════════════════════

import { create } from "zustand";

export const useSearchStore = create((set) => ({
  // ── State ──────────────────────────────────────────────────────────────────
  query: "",
  category: "all",
  sort: "relevance", // "relevance" | "price_asc" | "price_desc" | "score"
  filters: {
    minPrice: 0,
    maxPrice: 50000,
    minScore: 0,
    platforms: [], // ["Amazon", "Flipkart", ...]
    badges: [], // ["Vegan", "High Protein", ...]
  },
  viewMode: "grid", // "grid" | "list"

  // ── Actions ────────────────────────────────────────────────────────────────

  setQuery: (query) => set({ query }),

  setCategory: (category) => set({ category }),

  setSort: (sort) => set({ sort }),

  setViewMode: (viewMode) => set({ viewMode }),

  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),

  resetFilters: () =>
    set({
      category: "all",
      sort: "relevance",
      filters: {
        minPrice: 0,
        maxPrice: 50000,
        minScore: 0,
        platforms: [],
        badges: [],
      },
    }),
}));
