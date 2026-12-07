/**
 * Exercise 02: Vowel Counter
 *
 * Objective: Count the vowels in a string.
 *
 * Concepts:
 * - Loops
 * - Conditional statements
 * - Case normalisation
 */

function countVowels(text) {
    const vowels = "aeiou";
    let count = 0;

    for (const character of text.toLowerCase()) {
        if (vowels.includes(character)) {
            count++;
        }
    }

    return count;
}

// Example usage
console.log(countVowels("Hello"));
console.log(countVowels("JavaScript"));
console.log(countVowels("Artificial Intelligence"));
