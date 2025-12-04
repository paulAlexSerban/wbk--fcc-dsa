// --- Basic Example: Simple String Palindrome (Case-Insensitive) ---
// Concept: Checking if a word is a palindrome, ignoring case.

function isPalindromeBasic(str) {
    const reversedStr = str.toLowerCase().split('').reverse().join('');
    return str.toLowerCase() === reversedStr;
}
// Example usage:
// console.log("Basic - Is 'level' a palindrome?", isPalindromeBasic('level')); // true
// console.log("Basic - Is 'world' a palindrome?", isPalindromeBasic('world')); // false

// For demonstration purposes, you might want to export this:
// export { isPalindromeBasic };
