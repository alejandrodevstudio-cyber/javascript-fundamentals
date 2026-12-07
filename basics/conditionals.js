/**
 * JavaScript Fundamentals
 * Module 02: Conditional Statements
 *
 * Purpose: Understand decision-making
 * using conditional logic.
 */

const score = 78;
let result;

if (score >= 90) {
    result = "Excellent";
} else if (score >= 70) {
    result = "Good";
} else if (score >= 50) {
    result = "Passed";
} else {
    result = "Needs improvement";
}

console.log("Score:", score);
console.log("Result:", result);

// Boolean conditions
const hasCompletedTask = true;
const hasPassedReview = true;

if (hasCompletedTask && hasPassedReview) {
    console.log("Task successfully completed.");
} else {
    console.log("Task requires further work.");
}

// Ternary operator
const status = score >= 50 ? "Pass" : "Fail";

console.log("Final status:", status);
