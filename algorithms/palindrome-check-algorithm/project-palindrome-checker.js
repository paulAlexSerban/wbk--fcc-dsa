// --- Original Project Example (Palindrome Checker) ---
// This is kept for context from the initial project analysis.

function isPalindromeProject(str) {
  const cleaned = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  return cleaned === cleaned.split("").reverse().join("");
}

// Example usage:
// console.log("Project - Is 'Racecar' a palindrome?", isPalindromeProject("Racecar")); // true
// console.log("Project - Is 'Hello World' a palindrome?", isPalindromeProject("Hello World")); // false

// For demonstration purposes, you might want to export this:
// export { isPalindromeProject };
