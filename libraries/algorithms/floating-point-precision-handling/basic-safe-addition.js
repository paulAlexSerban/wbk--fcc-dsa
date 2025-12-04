// --- Basic Example: Safe Addition ---
// Concept: Directly addresses floating-point inaccuracies when adding decimals.

function addBasic(a, b) {
    // Multiply by a factor (e.g., 100 for two decimal places), add, then divide.
    return (Math.round(a * 100) + Math.round(b * 100)) / 100;
}
// Example usage:
// console.log("Basic - 0.1 + 0.2 =", addBasic(0.1, 0.2)); // Expected: 0.3
// console.log("Basic - 0.05 + 0.01 =", addBasic(0.05, 0.01)); // Expected: 0.06

// For demonstration purposes, you might want to export this:
// export { addBasic };
