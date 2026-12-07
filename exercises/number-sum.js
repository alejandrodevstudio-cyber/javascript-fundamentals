/**
 * Exercise 03: Number Sum
 *
 * Objective: Calculate the sum of numbers in an array.
 *
 * Concepts:
 * - Array iteration
 * - Accumulator variables
 * - The reduce() method
 */

function sumNumbers(numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

// Example usage
console.log(sumNumbers([1, 2, 3, 4, 5]));
console.log(sumNumbers([10, 20, 30]));
console.log(sumNumbers([-5, 10, 15]));
console.log(sumNumbers([]));
