/** Reverse a string by Unicode code point (not grapheme cluster). */
export function reverseString(text) {
    if (typeof text !== "string") throw new TypeError("Expected a string");
    return Array.from(text).reverse().join("");
}
