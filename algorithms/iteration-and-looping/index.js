// --- Basic Example: Sum of Array Elements ---
// Concept: Simple `for` loop to iterate through an array and sum its elements.

function sumArrayBasic(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
// Example usage:
// console.log("Basic - Sum of [1, 2, 3, 4, 5]:", sumArrayBasic([1, 2, 3, 4, 5]));
// Expected: 15


// --- Intermediary Example: Fibonacci Sequence (iterative) ---
// Concept: Using a loop to generate the Fibonacci sequence up to a certain number of terms.

function fibonacciIterative(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}
// Example usage:
// console.log("Intermediary - Fibonacci sequence up to 10 terms:", fibonacciIterative(10));
// Expected: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]


// --- Advanced Example: Depth-First Search (DFS) on a Graph (iterative) ---
// Concept: Iterative implementation of DFS using a stack. Demonstrates looping over neighbors and stack manipulation.

function dfsIterative(graph, startNode) {
    let visited = new Set();
    let stack = [startNode];
    let result = [];

    while (stack.length > 0) {
        let node = stack.pop();

        if (!visited.has(node)) {
            visited.add(node);
            result.push(node);

            // Add neighbors to the stack (order might vary based on desired output)
            // For consistent output, reverse neighbors if pushing to end and popping from end
            if (graph[node]) {
                for (let i = graph[node].length - 1; i >= 0; i--) {
                    if (!visited.has(graph[node][i])) {
                        stack.push(graph[node][i]);
                    }
                }
            }
        }
    }
    return result;
}
// Example graph:
// const graph = {
//     A: ['B', 'C'],
//     B: ['D', 'E'],
//     C: ['F'],
//     D: [],
//     E: ['F'],
//     F: []
// };
// console.log("Advanced - DFS starting from A:", dfsIterative(graph, 'A')); // Expected: [ 'A', 'C', 'F', 'B', 'E', 'D' ] or similar depending on neighbor order


// --- Original Project Example (Cash Register) ---
// This is kept for context from the initial project analysis.

let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100],
];

const currencyUnits = {
  PENNY: 0.01,
  NICKEL: 0.05,
  DIME: 0.1,
  QUARTER: 0.25,
  ONE: 1,
  FIVE: 5,
  TEN: 10,
  TWENTY: 20,
  "ONE HUNDRED": 100,
};

function calculateChangeIterationProject(changeDue, cidCopy) {
  const changeArray = [];
  // cidCopy is typically reversed for greedy approach, demonstrating iteration
  for (let [unit, available] of cidCopy.reverse()) {
    const unitValue = currencyUnits[unit];
    let amountFromUnit = 0;

    // While loop for continuous dispensing of units
    while (changeDue >= unitValue && available >= unitValue) {
      changeDue = Math.round((changeDue - unitValue) * 100) / 100;
      available = Math.round((available - unitValue) * 100) / 100;
      amountFromUnit = Math.round((amountFromUnit + unitValue) * 100) / 100;
    }

    if (amountFromUnit > 0) {
      changeArray.push([unit, amountFromUnit]);
    }
  }
  return changeArray;
}

// Example usage (simplified from original project):
// let customerCash = 100;
// let itemPrice = 50.75;
// let changeDueAmount = customerCash - itemPrice; // 49.25
// console.log("Project (Cash Register) - Change:", calculateChangeIterationProject(changeDueAmount, [...cid]));