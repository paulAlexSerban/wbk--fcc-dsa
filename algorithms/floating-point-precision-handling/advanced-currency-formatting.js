// --- Advanced Example: Currency Formatting with Intl.NumberFormat ---
// Concept: Using built-in internationalization APIs for robust and locale-aware number formatting.

function formatCurrency(amount, locale = 'en-US', currency = 'USD') {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
}
// Example usage:
// console.log("Advanced - Format 1234.5678 USD:", formatCurrency(1234.5678)); // Expected: "$1,234.57"
// console.log("Advanced - Format 99.999 EUR (de-DE):", formatCurrency(99.999, 'de-DE', 'EUR')); // Expected: "99,99 €"

// For demonstration purposes, you might want to export this:
// export { formatCurrency };
