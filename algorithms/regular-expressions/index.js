// --- Basic Example: Simple Pattern Matching (Contains 'cat') ---
// Concept: Demonstrates basic string matching using `test()` method.

function containsCatBasic(text) {
    const regex = /cat/;
    return regex.test(text);
}
// Example usage:
// console.log("Basic - 'The cat sat.' contains 'cat'?", containsCatBasic('The cat sat.')); // true
// console.log("Basic - 'The dog barked.' contains 'cat'?", containsCatBasic('The dog barked.')); // false


// --- Intermediary Example: Email Validation ---
// Concept: A common use case for regex is validating email formats. This involves more complex patterns to match various parts of an email address.

function isValidEmailIntermediary(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
// Example usage:
// console.log("Intermediary - 'test@example.com' is valid email?", isValidEmailIntermediary('test@example.com')); // true
// console.log("Intermediary - 'invalid-email' is valid email?", isValidEmailIntermediary('invalid-email')); // false


// --- Advanced Example: Parsing Log Lines (Extracting structured data) ---
// Concept: Using regex with capturing groups to extract specific pieces of information from structured text, like log files.

function parseLogLineAdvanced(logLine) {
    // Example log format: [TIMESTAMP] [LEVEL] MESSAGE (KEY=VALUE, ...)
    const logRegex = /\[(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\] \[(INFO|WARN|ERROR)\] (.+?)(?: \((.*)\))?/;
    const match = logLine.match(logRegex);

    if (match) {
        const [_, timestamp, level, message, detailsStr] = match;
        let details = {};
        if (detailsStr) {
            detailsStr.split(', ').forEach(pair => {
                const [key, value] = pair.split('=');
                details[key] = value;
            });
        }
        return { timestamp, level, message, details };
    }
    return null;
}
// Example log line:
// const line1 = "[2023-10-26 10:30:00] [INFO] User login successful (user=admin, ip=192.168.1.1)";
// const line2 = "[2023-10-26 10:31:05] [ERROR] Database connection failed";
// console.log("Advanced - Parse Log 1:", parseLogLineAdvanced(line1));
// console.log("Advanced - Parse Log 2:", parseLogLineAdvanced(line2));


// --- Original Project Example (Telephone Number Validator) ---
// This is kept for context from the initial project analysis.

const phoneRegexProject = /^(1\s?)?(\(\d{3}\)|\d{3})[\s\-]?\d{3}[\s\-]?\d{4}$/;

function isValidPhoneNumberProject(num) {
  return phoneRegexProject.test(num);
}

// Example usage:
// console.log("Project - Is '555-555-5555' a valid phone number?", isValidPhoneNumberProject("555-555-5555")); // true