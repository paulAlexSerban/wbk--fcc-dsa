# Palindrome Check Algorithm - Exercises

This section provides various examples and exercises to understand the Palindrome Check Algorithm, ranging from basic to advanced.

---

### Basic Exercise: Simple Word Palindrome

**Concept:** The most fundamental form of palindrome checking, focusing solely on a single word and typically ignoring case.

**Exercise Example:**
Write a function `checkWordPalindrome(word)` that takes a single word (string) and returns `true` if it's a palindrome (reads the same forwards and backwards), ignoring case, and `false` otherwise.

---

### Intermediary Exercise: Sentence Palindrome

**Concept:** Expanding the palindrome check to sentences, requiring preprocessing to ignore non-alphanumeric characters and case. This aligns with many common palindrome challenges.

**Exercise Example:**
Implement a function `checkSentencePalindrome(sentence)` that determines if a given sentence (string) is a palindrome. The function should ignore capitalization, punctuation, and spaces when performing the check.

---

### Advanced Exercise: Palindromic Linked List

**Concept:** Applying the palindrome concept to a different data structure, such as a singly linked list. This typically involves converting the list to a linear sequence (e.g., array or string) or using more complex in-place algorithms like reversing part of the list to compare.

**Exercise Example:**
Given the head of a singly linked list, determine if it is a palindrome. Your solution can use extra space (e.g., by copying values to an array) or aim for a more efficient, in-place approach (e.g., by reversing the second half of the list).

---

### Original Project Example:

This example provides context from the Free Code Camp project where the Palindrome Check Algorithm was applied.

#### Project Example (Palindrome Checker):

**Concept:** Cleans an input string by removing non-alphanumeric characters and converting it to lowercase, then compares it to its reversed counterpart to determine if it's a palindrome.

**Code Reference:** See the `isPalindromeProject` function in `index.js`.

**Original Exercise Example:**
Implement a function `isAnagram(str1, str2)` that checks if two strings are anagrams of each other. Anagrams are words or phrases formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once. Consider cleaning the strings (removing spaces, punctuation, and converting to lowercase) before comparison.