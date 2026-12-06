// src/lib/utils/getScoreColor.js
// Map an AI health score (0-10) to a CSS color variable.

/**
 * @param {number} score - Score from 0 to 10
 * @returns {string} CSS custom property
 */
export function getScoreColor(score) {
  if (score >= 8) return "var(--score-high)";
  if (score >= 6) return "var(--score-mid)";
  return "var(--score-low)";
}

/**
 * Get a human-readable label for a score.
 * @param {number} score
 * @returns {string}
 */
export function getScoreLabel(score) {
  if (score >= 9) return "Excellent";
  if (score >= 8) return "Great";
  if (score >= 7) return "Good";
  if (score >= 6) return "Fair";
  if (score >= 4) return "Below Average";
  return "Poor";
}
