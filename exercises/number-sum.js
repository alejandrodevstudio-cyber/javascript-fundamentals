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

export function sumNumbers(numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}


