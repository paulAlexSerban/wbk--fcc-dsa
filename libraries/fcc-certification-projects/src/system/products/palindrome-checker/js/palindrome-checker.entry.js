const textInput = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const result = document.getElementById("result");

function isPalindrome(str) {
  // Remove all non-alphanumeric characters and convert to lowercase
  const cleaned = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

  // Check if the cleaned string reads the same forwards and backwards
  return cleaned === cleaned.split("").reverse().join("");
}

function checkPalindrome() {
  const input = textInput.value.trim();

  // User Story 4: Alert if input is empty
  if (!input) {
    alert("Please input a value");
    return;
  }

  // Check if it's a palindrome
  const check = isPalindrome(input);
  const status = check ? "is a palindrome" : "is not a palindrome";
  const message = `${input} ${status}`;

  // Update result element
  result.textContent = message;
  result.classList.add("show");
  result.classList.remove(check ? "not-palindrome" : "palindrome");
  result.classList.add(check ? "palindrome" : "not-palindrome");
}

checkBtn.addEventListener("click", checkPalindrome);

// Allow pressing Enter to check
textInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    checkPalindrome();
  }
});
