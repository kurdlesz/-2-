
const nMatrix = Number(prompt("Завдання 1. Введіть розмір матриці n (наприклад, 5):"));

if (Number.isInteger(nMatrix) && nMatrix > 0) {
  let matrixStr = "";

  for (let row = 0; row < nMatrix; row++) {
    let line = "";
    for (let col = 0; col < nMatrix; col++) {
      line += ((row + col) % 2 === 0 ? "1" : "0") + (col < nMatrix - 1 ? " " : "");
    }
    matrixStr += line + "\n";
  }

  console.log(`Завдання 1 (Матриця ${nMatrix}x${nMatrix}):\n` + matrixStr);
} else {
  console.log("Завдання 1: некоректне значення n.");
}

const a = Number(prompt("Завдання 2. Введіть перший елемент a:"));
const r = Number(prompt("Завдання 2. Введіть співвідношення r:"));
const nGeom = Number(prompt("Завдання 2. Введіть кількість членів n:"));

if (!Number.isNaN(a) && !Number.isNaN(r) && Number.isInteger(nGeom) && nGeom >= 1) {
  let geomSeriesStr = "";
  let geomSum = 0;

  for (let i = 0; i < nGeom; i++) {
    const term = a * Math.pow(r, i);
    geomSum += term;
    geomSeriesStr += term;
    if (i < nGeom - 1) {
      geomSeriesStr += " + ";
    }
  }

  console.log(`Завдання 2: S = ${geomSeriesStr}`);
  console.log(`Сума ряду S = ${geomSum}`);
} else {
  console.log("Завдання 2: некоректні вхідні дані.");
  
}
while (true) {
  const operation = prompt('Завдання 3. Введіть операцію (+, -, *, /, %) або "end" для виходу:');

  if (operation === null || operation.trim().toLowerCase() === "end") {
    console.log('Завдання 3: роботу завершено (введено "end").');
    break;
  }

  const num1 = Number(prompt("Введіть перше число:"));
  const num2 = Number(prompt("Введіть друге число:"));

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    alert("Помилка: введено не число!");
    continue;
  }

  let result;
  let isValid = true;

  switch (operation.trim()) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        alert("Помилка: ділення на нуль!");
        isValid = false;
      } else {
        result = num1 / num2;
      }
      break;
    case "%":
      if (num2 === 0) {
        alert("Помилка: остача від ділення на нуль!");
        isValid = false;
      } else {
        result = num1 % num2;
      }
      break;
    default:
      alert('Невідома операція! Доступні: +, -, *, /, % або "end".');
      isValid = false;
  }

  if (isValid) {
    const message = `${num1} ${operation.trim()} ${num2} = ${result}`;
    console.log("Завдання 3:", message);
    alert(message);
  }
}