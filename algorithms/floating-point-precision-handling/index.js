// --- Basic Example: Safe Addition ---
// Concept: Directly addresses floating-point inaccuracies when adding decimals.

function addBasic(a, b) {
    // Multiply by a factor (e.g., 100 for two decimal places), add, then divide.
    return (Math.round(a * 100) + Math.round(b * 100)) / 100;
}
// Example usage:
// console.log("Basic - 0.1 + 0.2 =", addBasic(0.1, 0.2)); // Expected: 0.3
// console.log("Basic - 0.05 + 0.01 =", addBasic(0.05, 0.01)); // Expected: 0.06


// --- Intermediary Example: Safe Arithmetic for Financial Calculations ---
// Concept: Performing multiple arithmetic operations (add, subtract, multiply) while maintaining precision.

function operateSafely(a, b, operation, precision = 2) {
    const factor = Math.pow(10, precision);
    const round = num => Math.round(num * factor);

    switch (operation) {
        case '+': return (round(a) + round(b)) / factor;
        case '-': return (round(a) - round(b)) / factor;
        case '*': return (round(a) * round(b)) / (factor * factor); // Multiply factors for accurate result
        case '/':
            if (b === 0) throw new Error("Cannot divide by zero");
            return round(a / b * factor) / factor; // Round intermediate result for division
        default: throw new Error("Invalid operation");
    }
}
// Example usage:
// console.log("Intermediary - 10.30 - 0.45 =", operateSafely(10.30, 0.45, '-')); // Expected: 9.85
// console.log("Intermediary - 0.1 * 0.2 =", operateSafely(0.1, 0.2, '*')); // Expected: 0.02
// console.log("Intermediary - 1.05 / 0.03 =", operateSafely(1.05, 0.03, '/')); // Expected: 35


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


// --- Original Project Example (Cash Register) ---
// This is kept for context from the initial project analysis.

// The cash register project explicitly handles floating-point precision
// by multiplying and dividing by 100 and using `Math.round()` to ensure
// accurate monetary calculations.

function handleFloatingPointPrecisionProject(value1, value2) {
  let changeDue = value1;
  let unitValue = value2;
  let available = 100; // Placeholder for available amount
  let amountFromUnit = 0;

  // Example of operations that require precision handling
  changeDue = Math.round((changeDue - unitValue) * 100) / 100;
  available = Math.round((available - unitValue) * 100) / 100;
  amountFromUnit = Math.round((amountFromUnit + unitValue) * 100) / 100;

  return { changeDue, available, amountFromUnit };
}

// Example usage:
// let result = handleFloatingPointPrecisionProject(0.3, 0.1);
// console.log("Project (Cash Register) - Precision Handling:", result);
// Expected: { changeDue: 0.2, available: 99.9, amountFromUnit: 0.1 }