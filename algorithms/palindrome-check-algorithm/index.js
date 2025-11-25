// --- Basic Example: Simple String Palindrome (Case-Insensitive) ---
// Concept: Checking if a word is a palindrome, ignoring case.

function isPalindromeBasic(str) {
    const reversedStr = str.toLowerCase().split('').reverse().join('');
    return str.toLowerCase() === reversedStr;
}
// Example usage:
// console.log("Basic - Is 'level' a palindrome?", isPalindromeBasic('level')); // true
// console.log("Basic - Is 'world' a palindrome?", isPalindromeBasic('world')); // false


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


// --- Advanced Example: Palindromic Linked List ---
// Concept: Determining if a singly linked list of characters forms a palindrome.

class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function isPalindromeLinkedList(head) {
    let current = head;
    let values = [];
    while (current) {
        values.push(current.val);
        current = current.next;
    }
    // Convert array to cleaned string, then use string palindrome check logic
    const str = values.join('').toLowerCase().replace(/[^a-z0-9]/g, '');
    const reversedStr = str.split('').reverse().join('');
    return str === reversedStr;
}
// Example usage:
// const list1 = new ListNode('R', new ListNode('a', new ListNode('c', new ListNode('e', new ListNode('c', new ListNode('a', new ListNode('r')))))));
// console.log("Advanced - Is 'Racecar' linked list a palindrome?", isPalindromeLinkedList(list1)); // true
// const list2 = new ListNode('h', new ListNode('e', new ListNode('l', new ListNode('l', new ListNode('o')))));
// console.log("Advanced - Is 'hello' linked list a palindrome?", isPalindromeLinkedList(list2)); // false


// --- Original Project Example (Palindrome Checker) ---
// This is kept for context from the initial project analysis.

function isPalindromeProject(str) {
  const cleaned = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  return cleaned === cleaned.split("").reverse().join("");
}

// Example usage:
// console.log("Project - Is 'Racecar' a palindrome?", isPalindromeProject("Racecar")); // true
// console.log("Project - Is 'Hello World' a palindrome?", isPalindromeProject("Hello World")); // false