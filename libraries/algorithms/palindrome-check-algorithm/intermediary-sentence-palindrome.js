// --- Intermediary Example: Palindrome with Punctuation/Spaces ---
// Concept: Checking if a sentence is a palindrome, ignoring capitalization, punctuation, and spaces.

function isPalindromeIntermediary(str) {
    const cleaned = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    const reversedCleaned = cleaned.split("").reverse().join("");
    return cleaned === reversedCleaned;
}
// Example usage:
// console.log("Intermediary - Is 'Madam, I'm Adam' a palindrome?", isPalindromeIntermediary("Madam, I'm Adam")); // true
// console.log("Intermediary - Is 'A man, a plan, a canal. Panama' a palindrome?", isPalindromeIntermediary("A man, a plan, a canal. Panama")); // true

// For demonstration purposes, you might want to export this:
// export { isPalindromeIntermediary };
