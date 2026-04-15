// Первая программа
console.log("Hello, Git!");
console.log("Learning version control in VS Code");

// Функция сложения
function add(a, b) {
    return a + b;
}
console.log("2 + 3 =", add(2, 3));

// Функция вычитания
function subtract(a, b) {
    return a - b;
}

// Функция умножения
function multiply(a, b) {
    return a * b;
}
console.log("10 - 4 =", subtract(10, 4));
console.log("3 * 7 =", multiply(3, 7));

// Деление с проверкой на ноль
function divide(a, b) {
    if (b === 0) {
        return "Ошибка: деление на ноль!";
    }
    return a / b;
}
console.log("15 / 3 =", divide(15, 3));
console.log("10 / 0 =", divide(10, 0));