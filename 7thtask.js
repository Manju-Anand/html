let students = ["Anu", "Rohan", "Hima", "Manju", "Priya"];

students.forEach(function (name) {
    console.log(name);
});
// =================================

let numbers = [10, 20, 30, 40, 50];

numbers.forEach(function (number, index) {
    console.log("Index: " + index + " : " + number);
});
// ===================================
let marks = [85, 90, 75, 80, 95];

let total = 0;

marks.forEach(function (mark) {
    total += mark;
});

console.log("Total Marks: " + total);
// ========================================
let nos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

nos.forEach(function (number) {
    if (number % 2 === 0) {
        console.log(number);
    }
});
// ==============================
const products = ["Laptop", "Phone", "Tablet", "Headphones", "Keyboard"];

products.forEach((product, index) => {
    console.log((index + 1) + ". " + product);
});
// ==================================
let numbers1 = [2, 4, 6, 8, 10];

let doubled = numbers1.map(function(number) {
    return number * 2;
});

console.log(doubled);
// ==========================
let squares = numbers1.map(function(number) {
    return number * number;
});
console.log(squares);
// ================================

let names = ["Alice", "Bob", "Charlie", "David"];

let nameUpper = names.map(function(name) {
    return name.toUpperCase();
});
console.log(nameUpper);
// =========================================
let prices = [100, 200, 300, 400, 500];
let tprice=0;
let taxPrices = prices.map(function(price) {
    tprice = price * 10/100; 
    return price + tprice;
});
console.log(taxPrices);
// =================================
let celsius = [0, 10, 20, 30, 40];

let fahrenheit = celsius.map(function(temp) {
    return (temp * 9/5) + 32;
});

console.log(fahrenheit);
// ===============================
let numbers3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 
               11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

let evenNumbers = numbers3.filter(function(num) {
    return num % 2 === 0;
});

console.log(evenNumbers);
// =======================================
let numbers4 = [25, 75, 40, 95, 15, 60, 85];

let result = numbers4.filter(function(num) {
    return num > 50;
});

console.log(result);
// ==================================

let marks1 = [55, 30, 85, 20, 65, 95];

let passingMarks = marks1.filter(function(mark) {
    return mark >= 40;
});

console.log(passingMarks);
// ======================================
let names5 = ["Anu", "Manju", "Rohan", "Priyanka", "Ammukutty", "Riya"];

let longNames = names5.filter(function(name) {
    return name.length > 5;
});

console.log(longNames);
