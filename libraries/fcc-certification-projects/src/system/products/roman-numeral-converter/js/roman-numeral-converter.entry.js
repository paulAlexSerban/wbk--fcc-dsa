const numberInput = document.getElementById("number");
const convertBtn = document.getElementById("convert-btn");
const output = document.getElementById("output");

// Roman numeral mappings in descending order
const romanMap = [
  { value: 1000, numeral: "M" },
  { value: 900, numeral: "CM" },
  { value: 500, numeral: "D" },
  { value: 400, numeral: "CD" },
  { value: 100, numeral: "C" },
  { value: 90, numeral: "XC" },
  { value: 50, numeral: "L" },
  { value: 40, numeral: "XL" },
  { value: 10, numeral: "X" },
  { value: 9, numeral: "IX" },
  { value: 5, numeral: "V" },
  { value: 4, numeral: "IV" },
  { value: 1, numeral: "I" },
];

function convertToRoman(num) {
  let result = "";

  for (let i = 0; i < romanMap.length; i++) {
    while (num >= romanMap[i].value) {
      result += romanMap[i].numeral;
      num -= romanMap[i].value;
    }
  }

  return result;
}

function displayResult(message, isSuccess) {
  output.textContent = message;
  output.classList.add("show");
  output.classList.remove(isSuccess ? "error" : "success");
  output.classList.add(isSuccess ? "success" : "error");
}

function convertNumber() {
  const input = numberInput.value.trim();

  // Validation: empty input
  if (input === "") {
    displayResult("Please enter a valid number", false);
    return;
  }

  const num = parseInt(input, 10);

  // Validation: not a valid number
  if (isNaN(num)) {
    displayResult("Please enter a valid number", false);
    return;
  }

  // Validation: number less than 1
  if (num < 1) {
    displayResult("Please enter a number greater than or equal to 1", false);
    return;
  }

  // Validation: number greater than or equal to 4000
  if (num >= 4000) {
    displayResult("Please enter a number less than or equal to 3999", false);
    return;
  }

  // Convert to Roman numeral
  const roman = convertToRoman(num);
  displayResult(roman, true);
}

function clearForm() {
  numberInput.value = "";
  output.classList.remove("show");
  numberInput.focus();
}

convertBtn.addEventListener("click", convertNumber);

// Allow pressing Enter to convert
numberInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    convertNumber();
  }
});
