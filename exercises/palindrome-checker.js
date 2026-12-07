/**
 * Exercise 05: Palindrome Checker
 *
 * Objective: Determine whether a string reads
 * the same forwards and backwards.
 *
 * Concepts:
 * - String normalisation
 * - Regular expressions
 * - Boolean comparisons
 */

function isPalindrome(text) {
    const normalisedText = text
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

    const reversedText = normalisedText
        .split("")
        .reverse()
        .join("");

    return normalisedText === reversedText;
}

// Example usage
console.log(isPalindrome("Radar"));
console.log(isPalindrome("Level"));
console.log(isPalindrome("JavaScript"));
console.log(isPalindrome("Never odd or even"));
