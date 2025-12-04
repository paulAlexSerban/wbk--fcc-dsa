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

// For demonstration purposes, you might want to export this:
// export { ListNode, isPalindromeLinkedList };
