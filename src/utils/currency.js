/**
 * Format price in LKR currency
 * @param {number} amount - The amount to format
 * @returns {string} Formatted price string (e.g., "LKR 12,500")
 */
export const formatPrice = (amount) => {
  if (typeof amount !== 'number') {
    amount = parseFloat(amount) || 0;
  }
  
  return `LKR ${amount.toLocaleString('en-LK', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
};

/**
 * Parse LKR string to number
 * @param {string} priceString - Price string (e.g., "LKR 12,500")
 * @returns {number} Numeric value
 */
export const parsePrice = (priceString) => {
  if (typeof priceString === 'number') return priceString;
  return parseFloat(priceString.replace(/[^0-9.-]+/g, '')) || 0;
};
