const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let operator = "";
let previousInput = "";

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const value = btn.textContent;

    if (btn.classList.contains("number")) {
      currentInput += value;
      display.value = currentInput;
    }

    if (btn.classList.contains("operator")) {
      if (currentInput === "") return;
      operator = value;
      previousInput = currentInput;
      currentInput = "";
    }

    if (btn.classList.contains("equal")) {
      if (currentInput === "" || previousInput === "") return;

      let result;
      const prev = parseFloat(previousInput);
      const current = parseFloat(currentInput);

      if (operator === "+") result = prev + current;
      if (operator === "-") result = prev - current;
      if (operator === "*") result = prev * current;
      if (operator === "/") result = prev / current;

      display.value = result;
      currentInput = result.toString();
      previousInput = "";
      operator = "";
    }

    if (btn.classList.contains("clear")) {
      currentInput = "";
      previousInput = "";
      operator = "";
      display.value = "";
    }
  });
});
