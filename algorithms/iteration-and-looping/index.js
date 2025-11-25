// Project Example (Cash Register):
// Both `for...of` and `while` loops are used extensively.
// The `for...of` loop iterates through the `cidCopy` array to process each currency unit,
// while the nested `while` loop continuously dispenses individual units until
// the current currency is exhausted or the change due is satisfied.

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

function calculateChangeIterationExample(changeDue, cidCopy) {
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
// console.log("Change to dispense (Iteration Example):", calculateChangeIterationExample(changeDueAmount, [...cid]));
