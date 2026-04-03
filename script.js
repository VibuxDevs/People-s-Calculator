const display = document.getElementById("display");

const state = {
  current: "0",
  previous: null,
  operator: null,
  resetCurrent: false,
};

function render() {
  display.value = state.current;
}

function formatNumber(num) {
  if (!Number.isFinite(num)) {
    return "Error";
  }
  const value = Number(num.toFixed(10));
  return String(value);
}

function compute(a, b, operator) {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? NaN : a / b;
    default:
      return b;
  }
}

function inputNumber(value) {
  if (state.resetCurrent) {
    state.current = "0";
    state.resetCurrent = false;
  }

  if (state.current === "0") {
    state.current = value;
  } else {
    state.current += value;
  }
}

function inputDecimal() {
  if (state.resetCurrent) {
    state.current = "0";
    state.resetCurrent = false;
  }
  if (!state.current.includes(".")) {
    state.current += ".";
  }
}

function inputOperator(nextOp) {
  const currentValue = Number(state.current);

  if (state.operator && !state.resetCurrent) {
    const result = compute(state.previous, currentValue, state.operator);
    state.current = formatNumber(result);
    state.previous = Number(state.current);
  } else {
    state.previous = currentValue;
  }

  state.operator = nextOp;
  state.resetCurrent = true;
}

function handleEquals() {
  if (!state.operator || state.previous === null) {
    return;
  }

  const result = compute(state.previous, Number(state.current), state.operator);
  state.current = formatNumber(result);
  state.previous = null;
  state.operator = null;
  state.resetCurrent = true;
}

function handleSignToggle() {
  if (state.current === "0") {
    return;
  }
  state.current = state.current.startsWith("-")
    ? state.current.slice(1)
    : `-${state.current}`;
}

function handlePercent() {
  state.current = formatNumber(Number(state.current) / 100);
}

function clearAll() {
  state.current = "0";
  state.previous = null;
  state.operator = null;
  state.resetCurrent = false;
}

document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const { num, op, action } = button.dataset;

  if (num) {
    inputNumber(num);
  } else if (op) {
    inputOperator(op);
  } else {
    switch (action) {
      case "decimal":
        inputDecimal();
        break;
      case "clear":
        clearAll();
        break;
      case "equals":
        handleEquals();
        break;
      case "sign":
        handleSignToggle();
        break;
      case "percent":
        handlePercent();
        break;
      default:
        return;
    }
  }

  render();
});

render();

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey) {
    return;
  }

  const key = event.key;

  if (key >= "0" && key <= "9") {
    event.preventDefault();
    inputNumber(key);
    render();
    return;
  }

  if (key === ".") {
    event.preventDefault();
    inputDecimal();
    render();
    return;
  }

  if (key === "+" || key === "-" || key === "*" || key === "/") {
    event.preventDefault();
    inputOperator(key);
    render();
    return;
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleEquals();
    render();
    return;
  }

  if (key === "Escape") {
    event.preventDefault();
    clearAll();
    render();
    return;
  }

  if (key === "Backspace") {
    event.preventDefault();
    if (state.current.length <= 1) {
      state.current = "0";
    } else {
      state.current = state.current.slice(0, -1);
    }
    render();
  }
});
