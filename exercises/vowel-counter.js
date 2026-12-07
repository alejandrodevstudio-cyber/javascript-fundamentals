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

export function countVowels(text) {
    const vowels = "aeiou";
    let count = 0;

    for (const character of text.toLowerCase()) {
        if (vowels.includes(character)) {
            count++;
        }
    }

    return count;
}


