// src/lib/hooks/useInView.js
// ═══════════════════════════════════════════════════════════════════════════════
// IntersectionObserver hook — detects when an element scrolls into view.
// Used for scroll-triggered entrance animations throughout the site.
//
// Usage:
//   const [ref, inView] = useInView();
//   <div ref={ref} style={{ opacity: inView ? 1 : 0 }}>...</div>
// ═══════════════════════════════════════════════════════════════════════════════

"use client";
import { useState, useEffect, useRef } from "react";

/**
 * @param {Object} [options] - IntersectionObserver options
 * @param {number} [options.threshold=0.15] - How much of the element must be visible
 * @param {string} [options.rootMargin] - Margin around the root
 * @returns {[React.RefObject, boolean]} [ref to attach, whether element is in view]
 */
export function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // Only trigger once
        }
      },
      { threshold: 0.15, ...options }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return [ref, inView];
}
