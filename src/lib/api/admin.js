// src/lib/api/admin.js
// ═══════════════════════════════════════════════════════════════════════════════
// Admin dashboard API calls.
// ═══════════════════════════════════════════════════════════════════════════════

import { apiFetch } from "./client";

/**
 * Get admin dashboard overview stats.
 * @returns {Promise<{ totalUsers: number, totalProducts: number, ... }>}
 */
export async function getAdminStats() {
  return apiFetch("/admin/stats");
}

/**
 * Get user list with pagination.
 * @param {Object} [params]
 * @param {number} [params.page]
 * @param {number} [params.limit]
 * @returns {Promise<{ users: Array, total: number }>}
 */
export async function getUsers({ page = 1, limit = 20 } = {}) {
  return apiFetch(`/admin/users?page=${page}&limit=${limit}`);
}

/**
 * Get analytics data (charts).
 * @param {string} [period] - "7d" | "30d" | "90d"
 * @returns {Promise<Object>}
 */
export async function getAnalytics(period = "30d") {
  return apiFetch(`/admin/analytics?period=${period}`);
}
