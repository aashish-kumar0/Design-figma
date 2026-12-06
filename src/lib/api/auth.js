// src/lib/api/auth.js
// ═══════════════════════════════════════════════════════════════════════════════
// Authentication API calls.
// ═══════════════════════════════════════════════════════════════════════════════

import { apiFetch, apiPost } from "./client";

/**
 * Log in with email and password.
 *
 * @param {Object} credentials
 * @param {string} credentials.email
 * @param {string} credentials.password
 * @returns {Promise<{ token: string, user: Object }>}
 */
export async function loginUser({ email, password }) {
  return apiPost("/auth/login", { email, password });
}

/**
 * Register a new account.
 *
 * @param {Object} data
 * @param {string} data.name
 * @param {string} data.email
 * @param {string} data.password
 * @returns {Promise<{ token: string, user: Object }>}
 */
export async function signupUser({ name, email, password }) {
  return apiPost("/auth/register", { name, email, password });
}

/**
 * Get the currently logged-in user's profile.
 * Requires a valid token in localStorage.
 *
 * @returns {Promise<Object>} User object
 */
export async function getCurrentUser() {
  return apiFetch("/auth/me");
}

/**
 * Update the user's profile (name, phone, location, etc.).
 *
 * @param {Object} updates - Partial user fields to update
 * @returns {Promise<Object>} Updated user object
 */
export async function updateProfile(updates) {
  return apiFetch("/auth/profile", {
    method: "PUT",
    body: JSON.stringify(updates),
  });
}

/**
 * Update the user's health profile (goals, dietary, skinType, budget).
 *
 * @param {Object} healthData
 * @returns {Promise<Object>}
 */
export async function updateHealthProfile(healthData) {
  return apiFetch("/auth/health-profile", {
    method: "PUT",
    body: JSON.stringify(healthData),
  });
}

/**
 * Change the user's password.
 *
 * @param {Object} data
 * @param {string} data.currentPassword
 * @param {string} data.newPassword
 * @returns {Promise<{ message: string }>}
 */
export async function changePassword({ currentPassword, newPassword }) {
  return apiPost("/auth/change-password", { currentPassword, newPassword });
}
