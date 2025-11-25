// Project Example (Palindrome Checker):
// The `isPalindrome` function in the `palindrome-checker-project` implements this algorithm.
// It first cleans the input string by removing non-alphanumeric characters and converting it to lowercase.
// Then, it compares this cleaned string with its reversed counterpart.

function isPalindrome(str) {
  const cleaned = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  return cleaned === cleaned.split("").reverse().join("");
}

// Example usage:
// console.log("Is 'Racecar' a palindrome?", isPalindrome("Racecar")); // true
// console.log("Is 'Hello World' a palindrome?", isPalindrome("Hello World")); // false
// console.log("Is 'Madam, I'm Adam' a palindrome?", isPalindrome("Madam, I'm Adam")); // true
