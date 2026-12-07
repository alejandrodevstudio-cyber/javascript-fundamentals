/**
 * JavaScript Fundamentals
 * Module 03: Loops and Iteration
 *
 * Purpose: Understand repetitive operations
 * using different types of loops.
 */

// For loop
for (let index = 1; index <= 5; index++) {
    console.log("Iteration:", index);
}

// While loop
let countdown = 5;

while (countdown > 0) {
    console.log("Countdown:", countdown);
    countdown--;
}

// For...of loop
const technologies = [
    "JavaScript",
    "Git",
    "GitHub",
    "Visual Studio Code"
];

for (const technology of technologies) {
    console.log("Technology:", technology);
}

// Calculate the sum of numbers from 1 to 5
let total = 0;

for (let number = 1; number <= 5; number++) {
    total += number;
}

console.log("Total:", total);
