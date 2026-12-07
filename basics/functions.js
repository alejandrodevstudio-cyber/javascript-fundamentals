/**
 * JavaScript Fundamentals
 * Module 04: Functions
 *
 * Purpose: Understand reusable functions,
 * parameters and return values.
 */

// Function declaration
function addNumbers(firstNumber, secondNumber) {
    return firstNumber + secondNumber;
}

// Arrow function
const multiplyNumbers = (firstNumber, secondNumber) => {
    return firstNumber * secondNumber;
};

// Function with a default parameter
function greetDeveloper(name = "Developer") {
    return `Hello, ${name}!`;
}

// Function returning a boolean
function isEven(number) {
    return number % 2 === 0;
}

// Function calls
console.log(addNumbers(10, 5));
console.log(multiplyNumbers(4, 3));
console.log(greetDeveloper("Alejandro"));
console.log(greetDeveloper());
console.log(isEven(8));
console.log(isEven(7));
