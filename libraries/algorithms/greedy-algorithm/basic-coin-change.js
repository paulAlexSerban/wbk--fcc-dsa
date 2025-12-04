// --- Basic Example: Coin Change (Simplified) ---
// Concept: Find the minimum number of coins for a given amount using a greedy approach.

function getChange(amount, denominations) {
    let change = [];
    for (let i = denominations.length - 1; i >= 0; i--) {
        while (amount >= denominations[i]) {
            change.push(denominations[i]);
            amount -= denominations[i];
        }
    }
    return change;
}

// Example usage:
// console.log("Basic - Change for 47 cents (denominations 1, 5, 10, 25):", getChange(47, [1, 5, 10, 25]));
// Expected: [25, 10, 10, 1, 1]

// For demonstration purposes, you might want to export this:
// export { getChange };
