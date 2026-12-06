// src/lib/utils/formatPrice.js
// Format a number as Indian Rupees: 1999 → "₹1,999"

export function formatPrice(n) {
  return "₹" + n.toLocaleString("en-IN");
}

/**
 * Format price with discount percentage.
 * @param {number} price - Current price
 * @param {number} originalPrice - MRP / original price
 * @returns {{ formatted: string, discount: number }}
 */
export function formatPriceWithDiscount(price, originalPrice) {
  const discount = Math.round(((originalPrice - price) / originalPrice) * 100);
  return {
    formatted: formatPrice(price),
    discount,
  };
}
