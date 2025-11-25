// --- Original Project Example (Telephone Number Validator) ---
// This is kept for context from the initial project analysis.

const phoneRegexProject = /^(1\s?)?(\(\d{3}\)|\d{3})[\s\-]?\d{3}[\s\-]?\d{4}$/;

function isValidPhoneNumberProject(num) {
  return phoneRegexProject.test(num);
}

// Example usage:
// console.log("Project - Is '555-555-5555' a valid phone number?", isValidPhoneNumberProject("555-555-5555")); // true

// For demonstration purposes, you might want to export this:
// export { isValidPhoneNumberProject };
