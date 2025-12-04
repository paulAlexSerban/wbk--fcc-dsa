const userInput = document.getElementById("user-input");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const resultsDiv = document.getElementById("results-div");

// Regex pattern for validating US phone numbers
const phoneRegex = /^(1\s?)?(\(\d{3}\)|\d{3})[\s\-]?\d{3}[\s\-]?\d{4}$/;

function isValidPhoneNumber(num) {
  return phoneRegex.test(num);
}

function checkPhoneNumber() {
  const input = userInput.value.trim();

  // Validation: empty input
  if (input === "") {
    alert("Please provide a phone number");
    return;
  }

  const isValid = isValidPhoneNumber(input);
  const status = isValid ? "Valid" : "Invalid";
  const message = `${status} US number: ${input}`;

  resultsDiv.textContent = message;
  resultsDiv.classList.add("show");
  resultsDiv.classList.remove(isValid ? "invalid" : "valid");
  resultsDiv.classList.add(isValid ? "valid" : "invalid");
}

function clearForm() {
  userInput.value = "";
  resultsDiv.textContent = "";
  resultsDiv.classList.remove("show", "valid", "invalid");
  userInput.focus();
}

checkBtn.addEventListener("click", checkPhoneNumber);
clearBtn.addEventListener("click", clearForm);

// Allow pressing Enter to check
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    checkPhoneNumber();
  }
});
