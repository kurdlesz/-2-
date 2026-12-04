// Лабораторна робота №9
// Ініціалізації змінних. Робота з JavaScript в консолі браузера

// Завдання 1. Hoisting
console.log("Завдання 1");

console.log(a); // undefined — var піднімається, але не ініціалізується
var a = 10;

try {
  console.log(b); // ReferenceError: Cannot access 'b' before initialization
} catch (error) {
  console.log(error.message);
}
let b = 20;

try {
  console.log(c); // ReferenceError: Cannot access 'c' before initialization
} catch (error) {
  console.log(error.message);
}
const c = 30;

// Завдання 2. Область видимості змінних
console.log("Завдання 2");

function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }

  console.log(x); // 5 — var має функціональну область видимості

  try {
    console.log(y); // ReferenceError: y is not defined — let має блокову область видимості
  } catch (error) {
    console.log(error.message);
  }

  try {
    console.log(z); // ReferenceError: z is not defined — const має блокову область видимості
  } catch (error) {
    console.log(error.message);
  }
}

testScope();

// Завдання 3. Приведення типів
console.log("Завдання 3");

console.log(5 + "5"); // "55"
console.log("5" - 2); // 3
console.log(true + false); // 1
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == false); // true
console.log(0 === false); // false

// Завдання 4. Object.freeze()
console.log("Завдання 4");

const person = {
  name: "John",
  age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }

Object.freeze(person);

person.age = 32;
person.city = "Lviv";
console.log(person); // { name: "John", age: 31, city: "New York" } — зміни не застосувалися

try {
  person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable
} catch (error) {
  console.log(error.message);
}

// Завдання 5. checkType()
console.log("Завдання 5");

function checkType(value) {
  return typeof value;
}

console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"
