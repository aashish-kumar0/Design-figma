// src/lib/hooks/useDebounce.js
// ═══════════════════════════════════════════════════════════════════════════════
// Debounce hook — delays a value update until the user stops typing.
// Prevents firing an API search on every single keystroke.
//
// Usage:
//   const [query, setQuery] = useState('');
//   const debouncedQuery = useDebounce(query, 300);
//
//   useEffect(() => {
//     if (debouncedQuery) searchProducts(debouncedQuery);
//   }, [debouncedQuery]);
// ═══════════════════════════════════════════════════════════════════════════════

"use client";
import { useState, useEffect } from "react";

/**
 * @param {any} value - The value to debounce
 * @param {number} [delay=300] - Delay in milliseconds
 * @returns {any} The debounced value
 */
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
