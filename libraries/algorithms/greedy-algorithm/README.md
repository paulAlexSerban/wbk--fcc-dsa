# Greedy Algorithm - Exercises

This section provides various examples and exercises to understand the Greedy Algorithm, ranging from basic to advanced.

---

### Basic Exercise: Coin Change Problem (Minimum Coins)

**Concept:** Given a target amount and a set of coin denominations, the greedy approach aims to find the minimum number of coins needed by always choosing the largest possible coin that does not exceed the remaining amount.

**Exercise Example:**
Given a target amount `N` (e.g., 47 cents) and a list of coin denominations (e.g., `[1, 5, 10, 25]` representing pennies, nickels, dimes, quarters), write a function `minCoins(N, denominations)` that returns an array of coins used to make up that amount, or the count of coins. Assume an infinite supply of each coin.

---

### Intermediary Exercise: Activity Selection Problem

**Concept:** The Activity Selection Problem is a classic optimization problem where you're given a set of activities, each with a start and finish time, and you need to select the maximum number of non-overlapping activities. The greedy strategy involves sorting activities by their finish times and then iteratively selecting the next activity that starts after the previously selected activity finishes.

**Exercise Example:**
Implement a function `selectActivities(activities)` that takes an array of activity objects (e.g., `[{start: 1, finish: 2}, {start: 3, finish: 4}, {start: 0, finish: 6}]`) and returns an array of the selected non-overlapping activities.

---

### Advanced Exercise: Fractional Knapsack Problem

**Concept:** In the Fractional Knapsack Problem, you're given a set of items, each with a weight and a value, and a knapsack with a maximum weight capacity. The goal is to maximize the total value of items that can be placed into the knapsack, with the allowance to take fractions of items. The greedy strategy here is to prioritize items with the highest value-to-weight ratio.

**Exercise Example:**
Implement a function `solveFractionalKnapsack(capacity, items)` that takes the knapsack's `capacity` and an array of `items` (each with `weight` and `value` properties). The function should return the maximum total value that can be obtained.

---

### Original Project Examples:

These examples provide context from the Free Code Camp projects where the Greedy Algorithm was applied.

#### Project Example (Cash Register - Change Calculation):

**Concept:** Dispensing change using the largest available currency units first.

**Code Reference:** See the `calculateChangeGreedyProject` function in `index.js`.

**Original Exercise Example:**
You are given coins of denominations 1, 5, 10, and 25 cents. Write a function that takes an amount `N` and returns the minimum number of coins needed to make change for `N` using a greedy approach.

#### Project Example (Roman Numeral Converter):

**Concept:** Converting an integer to its Roman numeral representation by repeatedly subtracting the largest possible Roman numeral value.

**Code Reference:** See the `convertToRomanGreedyProject` function in `index.js`.

**Original Exercise Example:**
Given a positive integer, convert it to a Roman numeral. For example, `2024` should return `"MMXXIV"`.