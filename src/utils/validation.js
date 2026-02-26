/**
 * Sri Lanka specific validation utilities
 */

/**
 * Validate Sri Lankan phone number
 * Accepts: 07XXXXXXXX or +947XXXXXXXX
 */
export const validatePhone = (phone) => {
  const cleaned = phone.replace(/\s/g, '');
  const localPattern = /^07\d{8}$/;
  const internationalPattern = /^\+947\d{8}$/;
  
  return localPattern.test(cleaned) || internationalPattern.test(cleaned);
};

/**
 * Validate Sri Lankan postal code (5 digits)
 */
export const validatePostalCode = (code) => {
  return /^\d{5}$/.test(code);
};

/**
 * Format phone number for display
 */
export const formatPhone = (phone) => {
  const cleaned = phone.replace(/\s/g, '');
  
  if (cleaned.startsWith('+947')) {
    return `+94 ${cleaned.slice(3, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }
  
  if (cleaned.startsWith('07')) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
  }
  
  return phone;
};

/**
 * Get locale for date formatting
 */
export const getLocale = () => 'en-LK';
