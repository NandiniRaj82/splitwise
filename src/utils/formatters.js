/**
 * formatCurrency
 * Formats a numeric value as a USD currency string.
 * @param {number} value - The number to format
 * @param {string} locale - BCP 47 language tag (default: 'en-US')
 * @param {string} currency - ISO 4217 currency code (default: 'USD')
 * @returns {string} Formatted currency string, e.g. "$12.50"
 */
export function formatCurrency(value, locale = 'en-US', currency = 'USD') {
  if (value === null || value === undefined || isNaN(value)) return '—'
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

/**
 * formatPercent
 * Formats a number as a percentage string.
 * @param {number} value - The number (e.g. 15)
 * @returns {string} e.g. "15%"
 */
export function formatPercent(value) {
  if (value === null || value === undefined || isNaN(value)) return '0%'
  return `${value}%`
}
