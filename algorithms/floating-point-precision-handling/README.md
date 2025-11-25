# Floating Point Precision Handling - Exercises

This section provides various examples and exercises to understand Floating Point Precision Handling, ranging from basic to advanced.

---

### Basic Exercise: Safe Addition

**Concept:** Demonstrate how to correctly add two floating-point numbers to avoid common precision errors (e.g., `0.1 + 0.2` not equaling `0.3`). This often involves multiplying by a power of 10, performing integer arithmetic, and then dividing back.

**Exercise Example:**
Write a function `safeAdd(a, b)` that takes two numbers `a` and `b` and returns their sum, ensuring that the result is accurate to two decimal places, correctly handling floating-point inaccuracies.

---

### Intermediary Exercise: Safe Arithmetic Operations

**Concept:** Extend the precision handling to other arithmetic operations (subtraction, multiplication) to ensure accuracy, especially crucial in financial or scientific calculations.

**Exercise Example:**
Create functions `safeSubtract(a, b)`, `safeMultiply(a, b)`, and `safeDivide(a, b)` that perform their respective operations on two decimal numbers. These functions should ensure results are accurate to two decimal places, suitable for financial calculations.

---

### Advanced Exercise: Currency Display with Internationalization

**Concept:** While not directly "handling" calculation errors, this exercise focuses on the standard and robust way to display financial numbers with correct precision and locale-specific formatting, which often masks or elegantly presents values that might otherwise show precision issues.

**Exercise Example:**
Write a function `displayPrice(amount, locale, currency)` that takes a numerical `amount`, a `locale` string (e.g., 'en-GB'), and a `currency` code (e.g., 'GBP'). The function should return the amount formatted as currency using `Intl.NumberFormat`, ensuring two decimal places and correct currency symbol placement.

---

### Original Project Example:

This example provides context from the Free Code Camp project where Floating Point Precision Handling was applied.

#### Project Example (Cash Register - Precision Handling):

**Concept:** Adjusting decimal values (`changeDue`, `available`, `amountFromUnit`) using `Math.round((value * 100)) / 100` to prevent floating-point inaccuracies during monetary transactions.

**Code Reference:** See the `handleFloatingPointPrecisionProject` function in `index.js`.

**Original Exercise Example:**
Write a function that safely adds two decimal numbers, `a` and `b`, ensuring that the result is rounded to two decimal places to avoid floating-point errors. For example, `add(0.1, 0.2)` should return `0.30`, not `0.30000000000000004`.