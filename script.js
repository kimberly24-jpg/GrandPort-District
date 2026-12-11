function toggleMenu() {
  const menu = document.getElementById("menuItems");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

const calculateScreen = document.querySelector('.calculate');
const resultScreen = document.querySelector('.result');

let calculateValue = '';
const operators = ['%', '/', '*', '-', '+'];

function updateScreen() {
  calculateScreen.textContent = calculateValue;
}

function tapNum(numValue) {
  if (calculateValue === '' && numValue === '.') return;
  if (calculateValue.at(-1) === '.' && numValue === '.') return;

  calculateValue += numValue;
  updateScreen();
}

function tapOperator(operatorValue) {
  if (calculateValue === '') return;
  if (operators.includes(calculateValue.at(-1))) return;

  calculateValue += operatorValue;
  updateScreen();
}

function tapResult() {
  try {
    resultScreen.textContent = eval(calculateValue);
  } catch {
    resultScreen.textContent = 'Error';
  }
}

function tapClear() {
  calculateValue = '';
  calculateScreen.textContent = '';
  resultScreen.textContent = '';
}

function tapDel() {
  calculateValue = calculateValue.slice(0, -1);
  updateScreen();
}


