// src/lib/api/products.js
// ═══════════════════════════════════════════════════════════════════════════════
// Product-related API calls.
// These functions are the ONLY place product endpoints are defined.
// ═══════════════════════════════════════════════════════════════════════════════

import { apiFetch, apiPost } from "./client";

/**
 * Search products with optional filters.
 *
 * @param {Object} params
 * @param {string} params.query       - Search term (e.g. "oats", "sunscreen")
 * @param {string} [params.category]  - "food" | "electronics" | "skincare" | "all"
 * @param {string} [params.sort]      - "relevance" | "price_asc" | "price_desc" | "score"
 * @param {number} [params.page]      - Pagination (1-indexed)
 * @param {number} [params.minPrice]  - Minimum price filter
 * @param {number} [params.maxPrice]  - Maximum price filter
 * @param {number} [params.minScore]  - Minimum AI score (0-10)
 * @returns {Promise<{ products: Array, total: number, page: number, pages: number }>}
 */
export async function searchProducts({
  query,
  category,
  sort,
  page = 1,
  minPrice,
  maxPrice,
  minScore,
} = {}) {
  const params = new URLSearchParams();

  if (query) params.set("q", query);
  if (category && category !== "all") params.set("category", category);
  if (sort) params.set("sort", sort);
  if (minPrice) params.set("minPrice", String(minPrice));
  if (maxPrice) params.set("maxPrice", String(maxPrice));
  if (minScore) params.set("minScore", String(minScore));
  params.set("page", String(page));

  return apiFetch(`/products/search?${params.toString()}`);
}

/**
 * Get full product details by slug.
 *
 * @param {string} slug - Product slug (e.g. "saffola-oats")
 * @returns {Promise<Object>} Full product object with nutrition, ingredients, prices, etc.
 */
export async function getProduct(slug) {
  return apiFetch(`/products/${slug}`);
}

/**
 * Get AI-generated verdict for a product, personalized to the current user.
 *
 * @param {string} productId - Product ID or slug
 * @returns {Promise<{ verdict: string, action: string, alternative: Object|null }>}
 */
export async function getAIVerdict(productId) {
  return apiPost(`/products/${productId}/verdict`);
}

/**
 * Get 6-month price history for a product.
 *
 * @param {string} productId
 * @returns {Promise<Array<{ month: string, amazon: number, flipkart: number, ... }>>}
 */
export async function getPriceHistory(productId) {
  return apiFetch(`/products/${productId}/price-history`);
}

/**
 * Get alternative / similar products.
 *
 * @param {string} productId
 * @param {number} [limit=3]
 * @returns {Promise<Array>}
 */
export async function getAlternatives(productId, limit = 3) {
  return apiFetch(`/products/${productId}/alternatives?limit=${limit}`);
}
