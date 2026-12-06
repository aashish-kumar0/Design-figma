// src/stores/useCompareStore.js
// ═══════════════════════════════════════════════════════════════════════════════
// Compare state — products selected for side-by-side comparison.
//
// Usage:
//   const { products, addProduct, removeProduct } = useCompareStore();
// ═══════════════════════════════════════════════════════════════════════════════

import { create } from "zustand";

const MAX_COMPARE = 4; // Max products in one comparison

export const useCompareStore = create((set, get) => ({
  // ── State ──────────────────────────────────────────────────────────────────
  products: [], // Array of product objects being compared
  maxReached: false,

  // ── Actions ────────────────────────────────────────────────────────────────

  /**
   * Add a product to the comparison list.
   * Returns false if the list is full or product already added.
   */
  addProduct: (product) => {
    const state = get();
    if (state.products.length >= MAX_COMPARE) return false;
    if (state.products.some((p) => p.id === product.id)) return false;

    set((s) => ({
      products: [...s.products, product],
      maxReached: s.products.length + 1 >= MAX_COMPARE,
    }));
    return true;
  },

  /**
   * Remove a product from the comparison list.
   */
  removeProduct: (productId) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== productId),
      maxReached: false,
    })),

  /**
   * Clear all products from the comparison.
   */
  clearAll: () => set({ products: [], maxReached: false }),

  /**
   * Check if a product is already in the comparison list.
   */
  isInCompare: (productId) => get().products.some((p) => p.id === productId),
}));
