/** Count English vowels (a, e, i, o, u), ignoring case. */
export function countVowels(text) {
    if (typeof text !== "string") throw new TypeError("Expected a string");
    let count = 0;
    for (const character of text.toLowerCase()) {
        if ("aeiou".includes(character)) count++;
    }
    return count;
}
