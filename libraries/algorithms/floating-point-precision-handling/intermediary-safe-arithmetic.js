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

// For demonstration purposes, you might want to export this:
// export { operateSafely };
