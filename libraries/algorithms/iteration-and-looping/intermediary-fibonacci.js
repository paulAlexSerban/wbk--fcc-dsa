// --- Intermediary Example: Fibonacci Sequence (iterative) ---
// Concept: Using a loop to generate the Fibonacci sequence up to a certain number of terms.

function fibonacciIterative(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}
// Example usage:
// console.log("Intermediary - Fibonacci sequence up to 10 terms:", fibonacciIterative(10));
// Expected: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

// For demonstration purposes, you might want to export this:
// export { fibonacciIterative };
