// --- Basic Example: Simple Pattern Matching (Contains 'cat') ---
// Concept: Demonstrates basic string matching using `test()` method.

function containsCatBasic(text) {
    const regex = /cat/;
    return regex.test(text);
}
// Example usage:
// console.log("Basic - 'The cat sat.' contains 'cat'?", containsCatBasic('The cat sat.')); // true
// console.log("Basic - 'The dog barked.' contains 'cat'?", containsCatBasic('The dog barked.')); // false

// For demonstration purposes, you might want to export this:
// export { containsCatBasic };
