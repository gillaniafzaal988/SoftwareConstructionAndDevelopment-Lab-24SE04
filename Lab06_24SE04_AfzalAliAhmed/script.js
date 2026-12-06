// ---------- State ----------
let current = "0";       // number being typed
let previous = null;     // stored number
let operator = null;     // pending operator
let startNew = true;     // next digit starts a new number
let expression = "";     // small line above the result, e.g. "3 * 5 ="

const calculatorEl = document.querySelector(".calculator");
const valueEl = document.getElementById("value");
const expressionEl = document.getElementById("expression");

// ---------- Helpers ----------
// Keeps the small top line in step with what the user is typing: "5 / 6"
function liveExpression() {
  if (operator !== null) {
    expression = previous + " " + operator + (startNew ? "" : " " + current);
  } else {
    expression = "";
  }
}

function updateDisplay() {
  // While an operator is pending, the top line shows the whole sum
  // and the lower line stays empty until "=" is pressed.
  valueEl.textContent = operator !== null ? "" : current;
  // Shrink long answers so they always fit in the display
  valueEl.style.fontSize = current.length > 14 ? "1.4rem" : current.length > 10 ? "1.8rem" : "";
  expressionEl.textContent = expression;
}

function compute(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? null : a / b;   // null means divide by zero
  }
}

function format(number) {
  // Rounds to avoid results like 0.1 + 0.2 = 0.30000000000000004
  return String(parseFloat(number.toPrecision(12)));
}

// ---------- Actions ----------
function inputDigit(digit) {
  if (startNew || current === "Error") {
    current = digit;
    startNew = false;
  } else {
    current = current === "0" ? digit : current + digit;
  }
}

function inputDecimal() {
  if (startNew || current === "Error") {
    current = "0.";
    startNew = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
}

function calculate() {
  if (operator === null || startNew) return true;

  const result = compute(parseFloat(previous), parseFloat(current), operator);
  if (result === null) {
    current = "Error";
    previous = null;
    operator = null;
    startNew = true;
    return false;
  }
  current = format(result);
  return true;
}

function chooseOperator(op) {
  if (current === "Error") return;
  if (!calculate()) { expression = ""; return; }
  previous = current;
  operator = op;
  startNew = true;
  expression = previous + " " + op;
}

function equals() {
  if (current === "Error") return;
  const shown = operator !== null && !startNew
    ? previous + " " + operator + " " + current + " ="
    : expression;
  if (!calculate()) { expression = ""; return; }
  expression = shown;
  previous = null;
  operator = null;
  startNew = true;
}

function clearEntry() {      // CE
  current = "0";
  startNew = true;
}

function clearAll() {        // C
  current = "0";
  previous = null;
  operator = null;
  startNew = true;
  expression = "";
}

function handleKey(key) {
  if (key >= "0" && key <= "9") { inputDigit(key); liveExpression(); }
  else if (key === ".") { inputDecimal(); liveExpression(); }
  else if ("+-*/".includes(key)) chooseOperator(key);
  else if (key === "=") equals();
  else if (key === "CE") { clearEntry(); liveExpression(); }
  else if (key === "C") clearAll();
  // ---------- Window buttons (minimize / maximize / close) ----------
const reopenBtn = document.getElementById("reopen");

document.getElementById("btn-min").addEventListener("click", () => {
  calculatorEl.classList.remove("maximized");
  calculatorEl.classList.toggle("minimized");
});

document.getElementById("btn-max").addEventListener("click", () => {
  calculatorEl.classList.remove("minimized");
  calculatorEl.classList.toggle("maximized");
});

document.getElementById("btn-close").addEventListener("click", () => {
  calculatorEl.hidden = true;
  reopenBtn.hidden = false;
  reopenBtn.focus();
});

reopenBtn.addEventListener("click", () => {
  calculatorEl.classList.remove("minimized", "maximized");
  calculatorEl.hidden = false;
  reopenBtn.hidden = true;
});

updateDisplay();
}

// ---------- Events ----------
document.querySelectorAll(".key").forEach((button) => {
  button.addEventListener("click", () => handleKey(button.dataset.key));
});

// Keyboard support
document.addEventListener("keydown", (event) => {
  if (calculatorEl.hidden || calculatorEl.classList.contains("minimized")) return;
  const k = event.key;
  if ((k >= "0" && k <= "9") || "+-*/.".includes(k)) handleKey(k);
  else if (k === "Enter" || k === "=") { event.preventDefault(); handleKey("="); }
  else if (k === "Backspace") handleKey("CE");
  else if (k === "Escape") handleKey("C");
});

// ---------- Window buttons (minimize / maximize / close) ----------
const reopenBtn = document.getElementById("reopen");

document.getElementById("btn-min").addEventListener("click", () => {
  calculatorEl.classList.remove("maximized");
  calculatorEl.classList.toggle("minimized");
});

document.getElementById("btn-max").addEventListener("click", () => {
  calculatorEl.classList.remove("minimized");
  calculatorEl.classList.toggle("maximized");
});

document.getElementById("btn-close").addEventListener("click", () => {
  calculatorEl.hidden = true;
  reopenBtn.hidden = false;
  reopenBtn.focus();
});

reopenBtn.addEventListener("click", () => {
  calculatorEl.classList.remove("minimized", "maximized");
  calculatorEl.hidden = false;
  reopenBtn.hidden = true;
});

updateDisplay();
