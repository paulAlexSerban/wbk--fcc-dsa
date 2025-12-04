// --- Intermediary Example: Email Validation ---
// Concept: A common use case for regex is validating email formats. This involves more complex patterns to match various parts of an email address.

function isValidEmailIntermediary(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
// Example usage:
// console.log("Intermediary - 'test@example.com' is valid email?", isValidEmailIntermediary('test@example.com')); // true
// console.log("Intermediary - 'invalid-email' is valid email?", isValidEmailIntermediary('invalid-email')); // false

// For demonstration purposes, you might want to export this:
// export { isValidEmailIntermediary };
