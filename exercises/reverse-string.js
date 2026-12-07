/**
 * Exercise 01: Reverse String
 *
 * Objective: Reverse the characters of a string.
 *
 * Concepts:
 * - String manipulation
 * - Array methods
 * - Function return values
 */

function reverseString(text) {
    return text.split("").reverse().join("");
}

// Example usage
console.log(reverseString("Hello"));
console.log(reverseString("JavaScript"));
console.log(reverseString("Aledev"));
