/**
 * Scroll to top of window smoothly or instantly.
 * @param {boolean} smooth
 */
export const scrollToTop = (smooth = true) => {
  if (typeof window !== 'undefined') {
    window.scrollTo({
      top: 0,
      behavior: smooth ? 'smooth' : 'instant'
    });
  }
};

/**
 * Format currency in USD.
 * @param {number} amount
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
};
