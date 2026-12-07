/**
 * JavaScript Fundamentals
 * Module 05: Arrays
 *
 * Purpose: Understand arrays and
 * common array manipulation methods.
 */

const technologies = ["JavaScript", "Git", "GitHub"];

// Accessing elements
console.log("First technology:", technologies[0]);

// Adding an element
technologies.push("Visual Studio Code");

// Number of elements
console.log("Total technologies:", technologies.length);

// Iterating through an array
technologies.forEach((technology) => {
    console.log(technology);
});

// Transforming values with map()
const numbers = [1, 2, 3, 4, 5, 6];

const doubledNumbers = numbers.map((number) => number * 2);

// Filtering values
const evenNumbers = numbers.filter((number) => number % 2 === 0);

// Reducing an array to a single value
const total = numbers.reduce((sum, number) => sum + number, 0);

// Finding a value
const firstLargeNumber = numbers.find((number) => number > 3);

console.log("Doubled numbers:", doubledNumbers);
console.log("Even numbers:", evenNumbers);
console.log("Total:", total);
console.log("First number greater than 3:", firstLargeNumber);
