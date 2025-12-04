let price = 19.5;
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

const cashInput = document.getElementById("cash");
const changeDueElement = document.getElementById("change-due");
const purchaseBtn = document.getElementById("purchase-btn");
const priceDisplay = document.getElementById("price-display");
const cidTotalDisplay = document.getElementById("cid-total");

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

function updateDisplay() {
  priceDisplay.textContent = `$${price.toFixed(2)}`;
  const total = cid.reduce((sum, [_, amount]) => sum + amount, 0);
  cidTotalDisplay.textContent = `$${total.toFixed(2)}`;
}

function calculateChange() {
  const cash = parseFloat(cashInput.value);

  if (isNaN(cash)) {
    alert("Please enter a valid amount");
    return;
  }

  if (cash < price) {
    alert("Customer does not have enough money to purchase the item");
    return;
  }

  if (cash === price) {
    changeDueElement.textContent =
      "No change due - customer paid with exact cash";
    return;
  }

  let changeDue = cash - price;
  const totalCid = cid.reduce((sum, [_, amount]) => sum + amount, 0);

  if (totalCid < changeDue) {
    changeDueElement.textContent = "Status: INSUFFICIENT_FUNDS";
    return;
  }

  const changeArray = [];
  const cidCopy = [...cid].reverse();

  for (let [unit, available] of cidCopy) {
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

  if (changeDue > 0) {
    changeDueElement.textContent = "Status: INSUFFICIENT_FUNDS";
    return;
  }

  if (Math.abs(totalCid - (cash - price)) < 0.01) {
    const changeStr = changeArray
      .map(([unit, amount]) => `${unit}: $${amount.toFixed(2)}`)
      .join(" ");
    changeDueElement.textContent = `Status: CLOSED ${changeStr}`;
  } else {
    const changeStr = changeArray
      .map(([unit, amount]) => `${unit}: $${amount.toFixed(2)}`)
      .join(" ");
    changeDueElement.textContent = `Status: OPEN ${changeStr}`;
  }
}

purchaseBtn.addEventListener("click", calculateChange);
cashInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    calculateChange();
  }
});

updateDisplay();
