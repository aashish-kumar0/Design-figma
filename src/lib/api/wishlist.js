// src/lib/api/wishlist.js
// ═══════════════════════════════════════════════════════════════════════════════
// Wishlist API calls.
// ═══════════════════════════════════════════════════════════════════════════════

import { apiFetch, apiPost, apiDelete } from "./client";

/**
 * Get all wishlist items for the current user.
 * @returns {Promise<Array>}
 */
export async function getWishlist() {
  return apiFetch("/wishlist");
}

/**
 * Add a product to the wishlist.
 * @param {string} productId
 * @param {Object} [options]
 * @param {boolean} [options.priceAlert] - Enable price alerts
 * @param {number} [options.alertPrice]  - Target price for alert
 * @returns {Promise<Object>}
 */
export async function addToWishlist(productId, options = {}) {
  return apiPost("/wishlist", { productId, ...options });
}

/**
 * Remove a product from the wishlist.
 * @param {string} productId
 * @returns {Promise<null>}
 */
export async function removeFromWishlist(productId) {
  return apiDelete(`/wishlist/${productId}`);
}

/**
 * Toggle price alert for a wishlisted product.
 * @param {string} productId
 * @param {boolean} enabled
 * @param {number} [targetPrice]
 * @returns {Promise<Object>}
 */
export async function togglePriceAlert(productId, enabled, targetPrice) {
  return apiFetch(`/wishlist/${productId}/alert`, {
    method: "PUT",
    body: JSON.stringify({ enabled, targetPrice }),
  });
}
