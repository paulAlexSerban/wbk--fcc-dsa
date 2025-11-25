# Data Structures

This directory is intended for implementations and practice problems related to various data structures.

## How to Use

-   Create a subdirectory for each data structure (e.g., `linked-list`, `binary-tree`, `hash-table`).
-   Inside each data structure's subdirectory, include:
    -   `index.js` (or preferred language file) for the data structure's implementation.
    -   `test.js` for corresponding unit tests.
    -   A `README.md` explaining the data structure, its properties, and usage examples.

## Examples

-   `data-structures/queue/`
-   `data-structures/stack/`
-   `data-structures/graph/`

### Arrays (2D Arrays)

**Concept:** An array is a collection of elements, and a 2D array (or array of arrays) is used to represent a table-like structure. In the cash register project, a 2D array `cid` (Cash In Drawer) is used to store currency denominations and their respective available amounts.

**Project Example (Cash Register):**
The `cid` array is structured as:
```javascript
let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  // ... and so on
];
```
Each inner array represents a currency unit, with the first element being the name and the second being the total amount available for that unit. This allows for organized storage and easy iteration over different currency types and their values.

**Exercise Example:**
Given a 2D array representing a grocery list `[["Apples", 2], ["Milk", 1], ["Bread", 1]]`, write a function that calculates the total number of items on the list.

### Objects (Hash Map / Dictionary)

**Concept:** An object in JavaScript can be used as a hash map (or dictionary) to store key-value pairs. This allows for efficient lookups of values based on their associated keys. In the cash register project, an object `currencyUnits` maps currency names to their numerical values, enabling quick access to a currency's worth.

**Project Example (Cash Register):**
The `currencyUnits` object is structured as:
```javascript
const currencyUnits = {
  PENNY: 0.01,
  NICKEL: 0.05,
  // ... and so on
};
```
This object is crucial for converting currency unit names (strings) into their corresponding monetary values (numbers) during the change calculation process.

**Exercise Example:**
Create an object that stores the prices of different fruits (e.g., `{"apple": 1.50, "banana": 0.75, "orange": 1.20}`). Write a function that takes a fruit name as input and returns its price.

### Array of Objects

**Concept:** An array of objects is a common data structure used to store collections of related data, where each item in the collection has multiple properties. This structure is very flexible and allows for storing complex datasets in an organized manner.

**Project Example (Roman Numeral Converter):**
In the Roman Numeral Converter, the `romanMap` is an array of objects. Each object represents a Roman numeral and its corresponding integer value. This allows the algorithm to easily iterate through the Roman numeral values in a predefined order.

```javascript
const romanMap = [
  { value: 1000, numeral: "M" },
  { value: 900, numeral: "CM" },
  { value: 500, numeral: "D" },
  // ... and so on
];
```

**Exercise Example:**
Given an array of objects representing books, e.g., `[{ title: "The Hobbit", author: "J.R.R. Tolkien" }, { title: "The Lord of the Rings", author: "J.R.R. Tolkien" }]`, write a function that takes an author's name and returns an array of all books by that author.

### JSON (JavaScript Object Notation)

**Concept:** JSON is a lightweight data-interchange format. It is human-readable and easy for machines to parse and generate. JSON is often used when data is sent from a server to a web page, and it's built upon two basic structures: a collection of name/value pairs (object) and an ordered list of values (array).

**Project Example (RPG Creature Search App):**
The `rpg-creature-search-app-project` heavily relies on JSON for data exchange with the external API. When a user searches for a creature, the API returns a JSON object containing all the creature's details (name, ID, stats, types, special abilities, etc.). This JSON data is then parsed and used to dynamically update the web page.

```json
{
  "id": 1,
  "name": "pyrolynnx",
  "weight": 100,
  "height": 10,
  "types": [ { "name": "fire" }, { "name": "cat" } ],
  "stats": [
    { "name": "hp", "base_stat": 80 },
    { "name": "attack", "base_stat": 100 }
    // ... other stats
  ],
  "special": {
    "name": "Blaze",
    "description": "Boosts Fire-type moves when HP is low."
  }
}
```

**Exercise Example:**
Given a JSON string representing a list of users, parse the JSON and display the name and email of each user on a webpage.
```json
[
  { "id": 1, "name": "Alice", "email": "alice@example.com" },
  { "id": 2, "name": "Bob", "email": "bob@example.com" }
]
```