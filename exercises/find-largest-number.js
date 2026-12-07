/**
 * Exercise 04: Find Largest Number
 *
 * Objective: Identify the largest number in an array.
 *
 * Concepts:
 * - Comparison operators
 * - Iteration
 * - Input validation
 */

export function findLargestNumber(numbers) {
    if (numbers.length === 0) {
        return null;
    }

    let largest = numbers[0];

    for (const number of numbers) {
        if (number > largest) {
            largest = number;
        }
    }

    return largest;
}


