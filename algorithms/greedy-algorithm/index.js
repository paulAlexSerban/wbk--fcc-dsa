// --- Basic Example: Coin Change (Simplified) ---
// Concept: Find the minimum number of coins for a given amount using a greedy approach.
// This is a simplified version of the Cash Register project example.

function getChange(amount, denominations) {
    let change = [];
    for (let i = denominations.length - 1; i >= 0; i--) { // Iterate from largest denomination
        while (amount >= denominations[i]) {
            change.push(denominations[i]);
            amount -= denominations[i];
        }
    }
    return change;
}
// Example usage:
// console.log("Basic - Change for 47 cents (denominations 1, 5, 10, 25):", getChange(47, [1, 5, 10, 25]));
// Expected: [25, 10, 10, 1, 1]


// --- Intermediary Example: Activity Selection Problem ---
// Concept: Given a set of activities with start and finish times, select the maximum number of non-overlapping activities.

function activitySelection(activities) {
    // Sort activities by finish time
    activities.sort((a, b) => a.finish - b.finish);

    let selectedActivities = [];
    if (activities.length > 0) {
        selectedActivities.push(activities[0]);
        let lastFinishTime = activities[0].finish;

        for (let i = 1; i < activities.length; i++) {
            if (activities[i].start >= lastFinishTime) {
                selectedActivities.push(activities[i]);
                lastFinishTime = activities[i].finish;
            }
        }
    }
    return selectedActivities;
}
// Example activities: [{start: 1, finish: 2}, {start: 3, finish: 4}, {start: 0, finish: 6}, {start: 5, finish: 7}, {start: 8, finish: 9}, {start: 5, finish: 9}]
// let activities = [{start: 1, finish: 2}, {start: 3, finish: 4}, {start: 0, finish: 6}, {start: 5, finish: 7}, {start: 8, finish: 9}, {start: 5, finish: 9}];
// console.log("Intermediary - Selected activities:", activitySelection(activities));
// Expected: [{start: 1, finish: 2}, {start: 3, finish: 4}, {start: 5, finish: 7}, {start: 8, finish: 9}]


// --- Advanced Example: Fractional Knapsack Problem ---
// Concept: Maximize value within a weight capacity by taking fractions of items if necessary.

function fractionalKnapsack(capacity, items) {
    // Calculate value-to-weight ratio and sort items by this ratio in descending order
    items.forEach(item => item.ratio = item.value / item.weight);
    items.sort((a, b) => b.ratio - a.ratio);

    let totalValue = 0;
    let currentWeight = 0;
    let knapsack = [];

    for (let item of items) {
        if (currentWeight + item.weight <= capacity) {
            currentWeight += item.weight;
            totalValue += item.value;
            knapsack.push({ item: item.name, quantity: 1 });
        } else {
            let remainingCapacity = capacity - currentWeight;
            let fraction = remainingCapacity / item.weight;
            currentWeight += remainingCapacity;
            totalValue += item.value * fraction;
            knapsack.push({ item: item.name, quantity: fraction });
            break; // Knapsack is full
        }
    }
    return { totalValue: parseFloat(totalValue.toFixed(2)), knapsack }; // Ensure totalValue is a number and formatted
}
// Example items: [{name: "A", weight: 10, value: 60}, {name: "B", weight: 20, value: 100}, {name: "C", weight: 30, value: 120}]
// let items = [{name: "A", weight: 10, value: 60}, {name: "B", weight: 20, value: 100}, {name: "C", weight: 30, value: 120}];
// let capacity = 50;
// console.log("Advanced - Fractional Knapsack (capacity 50):", fractionalKnapsack(capacity, items));
// Expected: { totalValue: 240, knapsack: [ { item: "A", quantity: 1 }, { item: "B", quantity: 1 }, { item: "C", quantity: 0.6666666666666666 } ] }


// --- Original Project Examples (Cash Register and Roman Numeral Converter) ---
// These are kept for context from the initial project analysis.

let cid = [
  ["PENNY", 1.01], ["NICKEL", 2.05], ["DIME", 3.1], ["QUARTER", 4.25],
  ["ONE", 90], ["FIVE", 55], ["TEN", 20], ["TWENTY", 60], ["ONE HUNDRED", 100],
];

const currencyUnits = {
  PENNY: 0.01, NICKEL: 0.05, DIME: 0.1, QUARTER: 0.25,
  ONE: 1, FIVE: 5, TEN: 10, TWENTY: 20, "ONE HUNDRED": 100,
};

function calculateChangeGreedyProject(changeDue, cidCopy) {
  const changeArray = [];
  // Ensure cidCopy is reversed for greedy dispensing from largest to smallest
  const reversedCid = [...cidCopy].reverse();
  for (let [unit, available] of reversedCid) {
    const unitValue = currencyUnits[unit];
    let amountFromUnit = 0;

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
// Example usage:
// let customerCash = 100;
// let itemPrice = 50.75;
// let changeDueAmount = customerCash - itemPrice; // 49.25
// console.log("Project (Cash Register) - Change:", calculateChangeGreedyProject(changeDueAmount, cid));


function convertToRomanGreedyProject(num) {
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
// Example usage:
// console.log("Project (Roman Numeral) - 2024:", convertToRomanGreedyProject(2024));