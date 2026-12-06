// src/lib/api/client.js
// ═══════════════════════════════════════════════════════════════════════════════
// Base API client — every API call goes through here.
// Change NEXT_PUBLIC_API_URL in .env.local to point at your backend.
// ═══════════════════════════════════════════════════════════════════════════════

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

/**
 * Wrapper around fetch() that:
 *  - Prepends the base URL
 *  - Sets JSON headers
 *  - Attaches the auth token from localStorage
 *  - Throws a readable error on non-2xx responses
 *
 * Usage:
 *   const products = await apiFetch('/products/search?q=oats');
 *   const user     = await apiFetch('/auth/login', {
 *     method: 'POST',
 *     body: JSON.stringify({ email, password }),
 *   });
 */
export async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;

  const config = {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  };

  // Attach JWT token if the user is logged in
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("cartiq_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(url, config);

  // Handle non-OK responses
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const message =
      errorBody.message || errorBody.error || `API Error: ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  // Some endpoints return 204 No Content
  if (response.status === 204) return null;

  return response.json();
}

/**
 * Convenience helpers — same as apiFetch but pre-set the HTTP method.
 */
export function apiGet(endpoint) {
  return apiFetch(endpoint);
}

export function apiPost(endpoint, body) {
  return apiFetch(endpoint, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function apiPut(endpoint, body) {
  return apiFetch(endpoint, {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export function apiDelete(endpoint) {
  return apiFetch(endpoint, { method: "DELETE" });
}
