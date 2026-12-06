// src/stores/useWishlistStore.js
// ═══════════════════════════════════════════════════════════════════════════════
// Global wishlist state. Syncs with the API but also works offline.
//
// Usage:
//   const { items } = useWishlistStore();
//   const { addItem, removeItem, isWishlisted } = useWishlistStore();
// ═══════════════════════════════════════════════════════════════════════════════

import { create } from "zustand";

export const useWishlistStore = create((set, get) => ({
  // ── State ──────────────────────────────────────────────────────────────────
  items: [], // Array of wishlisted product objects
  isLoaded: false, // false until initial fetch from API completes

  // ── Actions ────────────────────────────────────────────────────────────────

  /**
   * Replace the entire wishlist (called after API fetch).
   */
  setItems: (items) => set({ items, isLoaded: true }),

  /**
   * Add a product to the wishlist (optimistic — updates UI immediately).
   */
  addItem: (product) =>
    set((state) => ({
      items: [
        ...state.items,
        {
          ...product,
          addedDate: new Date().toISOString(),
          priceAlert: false,
        },
      ],
    })),

  /**
   * Remove a product from the wishlist.
   */
  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== productId),
    })),

  /**
   * Toggle price alert for an item.
   */
  toggleAlert: (productId) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === productId ? { ...i, priceAlert: !i.priceAlert } : i
      ),
    })),

  /**
   * Check if a product is in the wishlist.
   * Usage: useWishlistStore.getState().isWishlisted('some-id')
   */
  isWishlisted: (productId) => get().items.some((i) => i.id === productId),
}));
