const display = document.getElementById('display');

function appendValue(value) {
  display.value += value;
}

function appendOperator(op) {
  const lastChar = display.value.slice(-1);
  if (['+', '-', '*', '/', '%'].includes(lastChar)) {
    display.value = display.value.slice(0, -1) + op;
  } else {
    display.value += op;
  }
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function toggleSign() {
  if (display.value) {
    if (display.value.startsWith('-')) {
      display.value = display.value.slice(1);
    } else {
      display.value = '-' + display.value;
    }
  }
}

function calculateResult() {
  try {
    let expression = display.value;

    // Replace special characters with JavaScript equivalents
    expression = expression.replace(/÷/g, '/').replace(/×/g, '*');

    // Handle percentage (e.g., 50% = 0.5)
    expression = expression.replace(/(\d+)%/g, (match, num) => String(Number(num) / 100));

    const result = eval(expression);

    display.value = result;
  } catch (error) {
    display.value = 'Error';
  }
}
