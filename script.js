const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let currentValue = "0";
let previousValue = null;
let operator = null;
let resetNext = false;

const MAX_DIGITS = 12;

function updateDisplay() {
  display.textContent = currentValue;
}

function inputNumber(num) {
  if (currentValue === "Error" || resetNext) {
    currentValue = num;
    resetNext = false;
  } else if (currentValue === "0") {
    currentValue = num;
  } else if (currentValue.replace(/[-.]/g, "").length < MAX_DIGITS) {
    currentValue += num;
  }
}

function inputDecimal() {
  if (currentValue === "Error" || resetNext) {
    currentValue = "0.";
    resetNext = false;
  } else if (!currentValue.includes(".")) {
    currentValue += ".";
  }
}

function clearAll() {
  currentValue = "0";
  previousValue = null;
  operator = null;
  resetNext = false;
}

function backspace() {
  if (currentValue === "Error" || resetNext) return;
  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
  if (currentValue === "-") currentValue = "0";
}

function calculate(a, b, op) {
  let result;

  if (op === "+") {
    result = a + b;
  } else if (op === "−") {
    result = a - b;
  } else if (op === "×") {
    result = a * b;
  } else if (op === "÷") {
    if (b === 0) {
      return "Error";
    }
    result = a / b;
  }

  return parseFloat(result.toFixed(10)).toString();
}

function chooseOperator(op) {
  if (currentValue === "Error") return;

  if (operator !== null && !resetNext) {
    const result = calculate(previousValue, parseFloat(currentValue), operator);
    currentValue = result;
    if (result === "Error") {
      operator = null;
      previousValue = null;
      resetNext = true;
      return;
    }
  }

  previousValue = parseFloat(currentValue);
  operator = op;
  resetNext = true;
}

function equals() {
  if (operator === null || currentValue === "Error") return;

  currentValue = calculate(previousValue, parseFloat(currentValue), operator);
  previousValue = null;
  operator = null;
  resetNext = true;
}

function handleInput(label) {
  if (label >= "0" && label <= "9" && label.length === 1) {
    inputNumber(label);
  } else if (label === ".") {
    inputDecimal();
  } else if (label === "C") {
    clearAll();
  } else if (label === "=") {
    equals();
  } else if (label === "⌫") {
    backspace();
  } else {
    chooseOperator(label);
  }
  updateDisplay();
}

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    handleInput(button.textContent.trim());
  });
});

document.addEventListener("keydown", function (event) {
  const key = event.key;
  let label = null;

  if (key >= "0" && key <= "9" && key.length === 1) label = key;
  else if (key === ".") label = ".";
  else if (key === "+") label = "+";
  else if (key === "-") label = "−";
  else if (key === "*" || key === "x" || key === "X") label = "×";
  else if (key === "/") label = "÷";
  else if (key === "Enter" || key === "=") label = "=";
  else if (key === "Escape" || key === "c" || key === "C") label = "C";
  else if (key === "Backspace") label = "⌫";

  if (label !== null) {
    event.preventDefault();
    handleInput(label);
  }
});

updateDisplay();
