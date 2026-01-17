
let display = document.querySelector(".display");
let firstNumber = ""; 
let secondNumber = "";
let operator = "";

function addValue(value) {
  display.value += value;

  if (operator === "") {
    // If no operator is set, we are still inputting the first number 
    firstNumber += value;
  } else {
    // If an operator is set, we are inputting the second number
    secondNumber += value;
  }
}

function setOperator(op) {
  operator = op;
  // Append operator to display it is working as concatenation  display.value is working as stirng not noumber
  display.value += op;
}

function clearDisplay() {
  /* This function clears the display and resets all variables.
After a calculation, some values may still be stored in memory, so this function ensures that both the display and all stored values are completely cleared */
  display.value = "";
  firstNumber = "";
  secondNumber = "";
  operator = "";
}

function calculate() {
  let num1 = parseFloat(firstNumber);
  let num2 = parseFloat(secondNumber);
  let result = 0;

  if (operator === "+") {
    result = num1 + num2;
  } else if (operator === "-") {
    result = num1 - num2;
  } else if (operator === "*") {
    result = num1 * num2;
  } else if (operator === "/") {
    result = num1 / num2;
  }

  display.value = result;

  // reset for next calculation
  firstNumber = result.toString();
  secondNumber = "";
  operator = "";
}