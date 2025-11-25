// Project Example (Cash Register):
// The `calculateChange` function implicitly uses a greedy approach.
// It iterates through the available currency units from largest to smallest
// and for each unit, it dispenses as many as possible.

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

function calculateChangeGreedy(changeDue, cidCopy) {
  const changeArray = [];
  for (let [unit, available] of cidCopy.reverse()) { // Reverse to go from largest to smallest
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

// Example usage (simplified from original project):
// let customerCash = 100;
// let itemPrice = 50.75;
// let changeDueAmount = customerCash - itemPrice; // 49.25
// console.log("Change to dispense (Cash Register):", calculateChangeGreedy(changeDueAmount, [...cid]));


// Project Example (Roman Numeral Converter):
// The `convertToRoman` function uses a greedy approach.

function convertToRomanGreedy(num) {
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
// console.log("Roman numeral for 2024:", convertToRomanGreedy(2024)); // MMXXIV
// console.log("Roman numeral for 3999:", convertToRomanGreedy(3999)); // MMMCMXCIX
