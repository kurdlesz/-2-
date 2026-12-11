
function findMax(a, b) {
    return a > b ? a : b;
}
console.log("Завдання 1 (Максимум з 12 та 25):", findMax(12, 25));

const subtract = function(a, b) {
    return a - b;
};
console.log("Завдання 2 (Різниця 30 - 14):", subtract(30, 14));

const sqrt = (n) => Math.sqrt(n);
console.log("Завдання 3 (Квадратний корінь з 81):", sqrt(81));

function geometricProgression(n, a, r) {
    if (n <= 0) return 0;
    if (n === 1) return a;
    return a * Math.pow(r, n - 1) + geometricProgression(n - 1, a, r);
}
console.log("Завдання 4 (Сума 4 членів прогресії, a=2, r=3):", geometricProgression(4, 2, 3)); // 2 + 6 + 18 + 54 = 80

function createDivider(divisor) {
    return function(number) {
        if (divisor === 0) {
            return "Помилка: ділення на нуль";
        }
        return number / divisor;
    };
}
const divideByTwo = createDivider(2);
const divideByFive = createDivider(5);
console.log("Завдання 5 (20 / 2):", divideByTwo(20));
console.log("Завдання 5 (50 / 5):", divideByFive(50));

function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

const mySet = new Set([10, 20, 30, 40]);
console.log("Завдання 6* (Обробка Set):");
processSet(mySet, (item) => {
    console.log(`Елемент множини * 2 = ${item * 2}`);
});
