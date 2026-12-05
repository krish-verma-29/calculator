const display = document.querySelector("#display");
const expression = document.querySelector("#expression");
const keys = document.querySelector(".keys");

let displayValue = "0";
let firstOperand = null;
let operator = null;
let waitingForOperand = false;
let lastOperator = null;
let lastOperand = null;
let hasError = false;

function render() {
  display.textContent = displayValue;
}

function formatNumber(number) {
  if (!Number.isFinite(number)) {
    return null;
  }

  return String(Number(number.toPrecision(12)));
}

function calculate(left, right, operation) {
  switch (operation) {
    case "+":
      return left + right;
    case "−":
      return left - right;
    case "×":
      return left * right;
    case "÷":
      return right === 0 ? null : left / right;
    default:
      return right;
  }
}

function showError() {
  displayValue = "Error";
  expression.textContent = "Cannot divide by zero";
  hasError = true;
  operator = null;
  firstOperand = null;
  waitingForOperand = true;
  lastOperator = null;
  lastOperand = null;
  render();
}

function inputDigit(digit) {
  if (hasError) {
    clearCalculator();
  }

  if (waitingForOperand) {
    displayValue = digit;
    waitingForOperand = false;
  } else {
    displayValue = displayValue === "0" ? digit : displayValue + digit;
  }

  render();
}

function inputDecimal() {
  if (hasError) {
    clearCalculator();
  }

  if (waitingForOperand) {
    displayValue = "0.";
    waitingForOperand = false;
  } else if (!displayValue.includes(".")) {
    displayValue += ".";
  }

  render();
}

function chooseOperator(nextOperator) {
  if (hasError) {
    clearCalculator();
  }

  const inputValue = Number(displayValue);

  if (operator && !waitingForOperand) {
    const result = calculate(firstOperand, inputValue, operator);
    const formatted = formatNumber(result);
    if (formatted === null) {
      showError();
      return;
    }

    displayValue = formatted;
    firstOperand = result;
  } else if (firstOperand === null) {
    firstOperand = inputValue;
  }

  operator = nextOperator;
  waitingForOperand = true;
  lastOperator = null;
  lastOperand = null;
  expression.textContent = `${displayValue} ${operator}`;
  render();
}

function calculateResult() {
  if (hasError) {
    clearCalculator();
    return;
  }

  if (operator === null) {
    if (lastOperator === null) {
      return;
    }
    operator = lastOperator;
    firstOperand = Number(displayValue);
    displayValue = String(lastOperand);
  }

  const currentOperator = operator;
  const secondOperand = Number(displayValue);
  const leftOperand = firstOperand;
  const result = calculate(leftOperand, secondOperand, currentOperator);
  const formatted = formatNumber(result);

  if (formatted === null) {
    showError();
    return;
  }

  expression.textContent = `${formatNumber(leftOperand)} ${currentOperator} ${formatNumber(secondOperand)} =`;
  displayValue = formatted;
  firstOperand = result;
  lastOperator = currentOperator;
  lastOperand = secondOperand;
  operator = null;
  waitingForOperand = true;
  render();
}

function deleteDigit() {
  if (hasError) {
    clearCalculator();
    return;
  }

  if (waitingForOperand) {
    return;
  }

  displayValue = displayValue.length > 1 ? displayValue.slice(0, -1) : "0";
  if (displayValue === "-") {
    displayValue = "0";
  }
  render();
}

function clearCalculator() {
  displayValue = "0";
  firstOperand = null;
  operator = null;
  waitingForOperand = false;
  lastOperator = null;
  lastOperand = null;
  hasError = false;
  expression.textContent = "";
  render();
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  if (button.dataset.digit !== undefined) {
    inputDigit(button.dataset.digit);
  } else if (button.dataset.operator) {
    chooseOperator(button.dataset.operator);
  } else {
    switch (button.dataset.action) {
      case "clear":
        clearCalculator();
        break;
      case "delete":
        deleteDigit();
        break;
      case "decimal":
        inputDecimal();
        break;
      case "equals":
        calculateResult();
        break;
    }
  }
});

document.addEventListener("keydown", (event) => {
  if (/^\d$/.test(event.key)) {
    inputDigit(event.key);
  } else if (event.key === ".") {
    inputDecimal();
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    calculateResult();
  } else if (event.key === "Backspace") {
    deleteDigit();
  } else if (event.key === "Escape") {
    clearCalculator();
  } else if (["+", "-", "*", "/"].includes(event.key)) {
    event.preventDefault();
    const operators = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    chooseOperator(operators[event.key]);
  }
});

render();
