// --- Basic Example: Sum of Array Elements ---
// Concept: Simple `for` loop to iterate through an array and sum its elements.

function sumArrayBasic(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
// Example usage:
// console.log("Basic - Sum of [1, 2, 3, 4, 5]:", sumArrayBasic([1, 2, 3, 4, 5]));
// Expected: 15

// For demonstration purposes, you might want to export this:
// export { sumArrayBasic };
