// --- Original Project Example (Cash Register) ---
// This is kept for context from the initial project analysis.

// Requires `cid` from data-structures/arrays-2d/cash-register-cid.js
// Requires `currencyUnits` from data-structures/objects-hash-map/cash-register-currency-units.js

// For independent testing, you might need to define them here or import:
/*
let cid = [
  ["PENNY", 1.01], ["NICKEL", 2.05], ["DIME", 3.1], ["QUARTER", 4.25],
  ["ONE", 90], ["FIVE", 55], ["TEN", 10], ["TWENTY", 20], ["ONE HUNDRED", 100],
];

const currencyUnits = {
  PENNY: 0.01, NICKEL: 0.05, DIME: 0.1, QUARTER: 0.25,
  ONE: 1, FIVE: 5, TEN: 10, TWENTY: 20, "ONE HUNDRED": 100,
};
*/

function calculateChangeGreedyProject(changeDue, cidCopy, currencyUnits) {
  const changeArray = [];
  // Ensure cidCopy is reversed for greedy dispensing from largest to smallest
  const reversedCid = [...cidCopy].reverse(); // Create a new array for reversing
  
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
// import { cid } from '../../data-structures/arrays-2d/cash-register-cid.js';
// import { currencyUnits } from '../../data-structures/objects-hash-map/cash-register-currency-units.js';
// let customerCash = 100;
// let itemPrice = 50.75;
// let changeDueAmount = customerCash - itemPrice; // 49.25
// console.log("Project (Cash Register) - Change:", calculateChangeGreedyProject(changeDueAmount, cid, currencyUnits));

// For demonstration purposes, you might want to export this:
// export { calculateChangeGreedyProject };
