// Project Example (Telephone Number Validator):
// The `telephone-number-validator` project uses a regular expression (`phoneRegex`)
// to validate whether an input string is a valid US phone number
// according to a set of predefined rules.

const phoneRegex = /^(1\s?)?(\(\d{3}\)|\d{3})[\s\-]?\d{3}[\s\-]?\d{4}$/;

function isValidPhoneNumber(num) {
  return phoneRegex.test(num);
}

// Example usage:
// console.log("Is '555-555-5555' a valid phone number?", isValidPhoneNumber("555-555-5555")); // true
// console.log("Is '(555) 555-5555' a valid phone number?", isValidPhoneNumber("(555) 555-5555")); // true
// console.log("Is '1 555 555 5555' a valid phone number?", isValidPhoneNumber("1 555 555 5555")); // true
// console.log("Is '5555555555' a valid phone number?", isValidPhoneNumber("5555555555")); // true
// console.log("Is '123' a valid phone number?", isValidPhoneNumber("123")); // false
