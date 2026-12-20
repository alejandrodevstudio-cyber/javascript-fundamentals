/** Compare Unicode letters and numbers, ignoring case and punctuation. */
export function isPalindrome(text) {
    if (typeof text !== "string") throw new TypeError("Expected a string");
    const normalised = text.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}]/gu, "");
    const characters = Array.from(normalised);
    return normalised === characters.reverse().join("");
}
