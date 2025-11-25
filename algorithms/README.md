# Algorithms

This directory is intended for implementations and practice problems related to various algorithms.

## How to Use

-   Create a subdirectory for each algorithm (e.g., `merge-sort`, `binary-search`).
-   Inside each algorithm's subdirectory, include:
    -   `index.js` (or preferred language file) for the algorithm's implementation.
    -   `test.js` for corresponding unit tests.
    -   A `README.md` explaining the algorithm, its complexity, and usage examples.

## Examples

-   `algorithms/sorting/`
-   `algorithms/searching/`
-   `algorithms/graph-traversal/`

### Greedy Algorithm

**Concept:** A greedy algorithm is an algorithmic paradigm that follows the problem-solving heuristic of making the locally optimal choice at each stage with the hope of finding a global optimum. In the context of a cash register, this means dispensing the largest possible currency units first to fulfill the change due.

**Project Example (Cash Register):**
The `calculateChange` function implicitly uses a greedy approach. It iterates through the available currency units from largest to smallest (`cidCopy` is reversed) and for each unit, it dispenses as many as possible until the change due is met or the available amount of that unit runs out.

```javascript
for (let [unit, available] of cidCopy) {
  const unitValue = currencyUnits[unit];
  let amountFromUnit = 0;

  while (changeDue >= unitValue && available >= unitValue) {
    changeDue = Math.round((changeDue - unitValue) * 100) / 100;
    available = Math.round((available - unitValue) * 100) / 100;
    amountFromUnit = Math.round((amountFromUnit + unitValue) * 100) / 100;
  }
  // ...
}
```

**Exercise Example:**
You are given coins of denominations 1, 5, 10, and 25 cents. Write a function that takes an amount `N` and returns the minimum number of coins needed to make change for `N` using a greedy approach.

**Project Example (Roman Numeral Converter):**
The `convertToRoman` function uses a greedy approach to convert a number into its Roman numeral representation. It iterates through a predefined map of Roman numeral values (from largest to smallest) and repeatedly subtracts the largest possible value from the input number until the number becomes zero.

```javascript
function convertToRoman(num) {
  let result = "";
  const romanMap = [
    { value: 1000, numeral: "M" }, { value: 900, numeral: "CM" },
    { value: 500, numeral: "D" }, { value: 400, numeral: "CD" },
    { value: 100, numeral: "C" }, { value: 90, numeral: "XC" },
    { value: 50, numeral: "L" }, { value: 40, numeral: "XL" },
    { value: 10, numeral: "X" }, { value: 9, numeral: "IX" },
    { value: 5, numeral: "V" }, { value: 4, numeral: "IV" },
    { value: 1, numeral: "I" },
  ];

  for (let i = 0; i < romanMap.length; i++) {
    while (num >= romanMap[i].value) {
      result += romanMap[i].numeral;
      num -= romanMap[i].value;
    }
  }
  return result;
}
```

**Exercise Example:**
Given a positive integer, convert it to a Roman numeral. For example, `2024` should return `"MMXXIV"`.


### Iteration and Looping

**Concept:** Iteration involves repeatedly executing a block of code. Loops (`for`, `while`) are fundamental control structures used to perform repetitive tasks, such as processing elements in an array or performing calculations until a certain condition is met.

**Project Example (Cash Register):**
Both `for...of` and `while` loops are used extensively. The `for...of` loop iterates through the `cidCopy` array to process each currency unit, while the nested `while` loop continuously dispenses individual units until the current currency is exhausted or the change due is satisfied.

**Exercise Example:**
Write a function that calculates the sum of all numbers in an array using a `for` loop.

### Floating Point Precision Handling

**Concept:** Floating-point numbers in computer systems can sometimes lead to precision issues due to their binary representation. In financial calculations, this can cause inaccuracies. A common technique to mitigate this is to multiply by a power of 10, perform integer arithmetic, and then divide back, or to round to a specific number of decimal places.

**Project Example (Cash Register):**
The cash register project explicitly handles floating-point precision by multiplying and dividing by 100 and using `Math.round()` to ensure accurate monetary calculations.

```javascript
changeDue = Math.round((changeDue - unitValue) * 100) / 100;
available = Math.round((available - unitValue) * 100) / 100;
amountFromUnit = Math.round((amountFromUnit + unitValue) * 100) / 100;
```
This ensures that subtractions and additions of decimal values (like currency) do not result in minute inaccuracies that can accumulate.

**Exercise Example:**
Write a function that safely adds two decimal numbers, `a` and `b`, ensuring that the result is rounded to two decimal places to avoid floating-point errors. For example, `add(0.1, 0.2)` should return `0.30`, not `0.30000000000000004`.

### Palindrome Check Algorithm

**Concept:** A palindrome is a word, phrase, number, or other sequence of characters that reads the same forward and backward (ignoring punctuation, capitalization, and spacing). The algorithm typically involves cleaning the input string and then comparing it to its reversed version.

**Project Example (Palindrome Checker):**
The `isPalindrome` function in the `palindrome-checker-project` implements this algorithm. It first cleans the input string by removing non-alphanumeric characters and converting it to lowercase. Then, it compares this cleaned string with its reversed counterpart.

```javascript
function isPalindrome(str) {
  const cleaned = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  return cleaned === cleaned.split("").reverse().join("");
}
```

**Exercise Example:**
Implement a function `isAnagram(str1, str2)` that checks if two strings are anagrams of each other. Anagrams are words or phrases formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once. Consider cleaning the strings (removing spaces, punctuation, and converting to lowercase) before comparison.

### Asynchronous Programming (Fetch API, Promises)

**Concept:** Asynchronous programming allows programs to initiate long-running tasks (like network requests) and continue executing other operations instead of waiting for the task to complete. Once the asynchronous task finishes, a callback or a Promise handles its result. The Fetch API is a modern interface for making network requests, often used with Promises to manage the asynchronous flow.

**Project Example (RPG Creature Search App):**
The `rpg-creature-search-app-project` uses `fetch` to retrieve creature data from an external API. The `fetch` call returns a Promise, which is then handled using `.then()` to process the successful response (parse JSON, display data) and `.catch()` to handle any errors during the network request or data processing.

```javascript
fetch(`https://rpg-creature-api.freecodecamp.rocks/api/creature/${query.toLowerCase()}`)
  .then((response) => {
    if (!response.ok) {
      throw new Error("Creature not found");
    }
    return response.json();
  })
  .then((data) => {
    displayCreature(data);
  })
  .catch((error) => {
    console.error("Search error:", error);
  });
```

**Exercise Example:**
Write a JavaScript function that fetches a list of public repositories for a given GitHub username using the GitHub API (`https://api.github.com/users/{username}/repos`). Display the names of the repositories on a webpage. Handle potential network errors and cases where the user does not exist.

### Regular Expressions (Regex)

**Concept:** Regular expressions are powerful patterns used to match character combinations in strings. They are widely used for string searching, "find and replace" operations, and input validation. Regex provides a concise and flexible means to identify whether a string matches a particular pattern, or to extract parts of matched strings.

**Project Example (Telephone Number Validator):**
The `telephone-number-validator` project uses a regular expression (`phoneRegex`) to validate whether an input string is a valid US phone number according to a set of predefined rules. The `test()` method of the regex is used to check for a match.

```javascript
const phoneRegex = /^(1\s?)?(\(\d{3}\)|\d{3})[\s\-]?\d{3}[\s\-]?\d{4}$/;

function isValidPhoneNumber(num) {
  return phoneRegex.test(num);
}
```
This regex handles various formats, including numbers with and without country codes, parentheses, and spaces/dashes.

**Exercise Example:**
Write a JavaScript function that validates if a given string is a valid email address using a regular expression. A valid email address should typically follow the pattern `local-part@domain`.
