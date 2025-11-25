# Regular Expressions (Regex) - Exercises

This section provides various examples and exercises to understand Regular Expressions, ranging from basic to advanced.

---

### Basic Exercise: Simple Word Search

**Concept:** The fundamental use of regular expressions to check for the presence of a simple pattern or word within a string.

**Exercise Example:**
Write a function `containsWord(text, word)` that takes a `text` string and a `word` string. Use a regular expression to check if the `text` contains the exact `word` (case-sensitive) and return `true` or `false`.

---

### Intermediary Exercise: Password Validation

**Concept:** Using more complex regular expression patterns to validate input formats that adhere to specific rules, such as password strength requirements.

**Exercise Example:**
Write a JavaScript function `validatePassword(password)` that uses a regular expression to validate a password. The password must meet the following criteria:
*   At least 8 characters long.
*   Contains at least one uppercase letter.
*   Contains at least one lowercase letter.
*   Contains at least one number.
*   Contains at least one special character (e.g., `!@#$%^&*`).

---

### Advanced Exercise: URL Extraction from Text

**Concept:** Employing regular expressions with capturing groups to extract specific pieces of structured information (like URLs) from unstructured or semi-structured text.

**Exercise Example:**
Write a function `extractURLs(text)` that takes a string of text. Use a regular expression to find and extract all valid URLs (e.g., `http://example.com`, `https://www.google.com/path/to/page?query=123`) present in the text, returning them as an array of strings.

---

### Original Project Example:

This example provides context from the Free Code Camp project where Regular Expressions were applied.

#### Project Example (Telephone Number Validator):

**Concept:** Utilizing a comprehensive regular expression to validate various formats of US telephone numbers, demonstrating the power of regex for complex pattern matching in input validation.

**Code Reference:** See the `isValidPhoneNumberProject` function in `index.js`.

**Original Exercise Example:**
Write a JavaScript function that validates if a given string is a valid email address using a regular expression. A valid email address should typically follow the pattern `local-part@domain`.