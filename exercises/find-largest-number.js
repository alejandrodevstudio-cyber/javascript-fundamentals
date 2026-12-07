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

function findLargestNumber(numbers) {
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

// Example usage
console.log(findLargestNumber([10, 25, 8, 42, 17]));
console.log(findLargestNumber([-10, -5, -20]));
console.log(findLargestNumber([100]));
console.log(findLargestNumber([]));
