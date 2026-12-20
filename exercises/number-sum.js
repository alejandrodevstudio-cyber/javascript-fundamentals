/** Sum finite numbers in a dense array; empty arrays return zero. */
export function sumNumbers(numbers) {
    if (!Array.isArray(numbers)) throw new TypeError("Expected an array");
    let total = 0;
    for (const number of numbers) {
        if (!Number.isFinite(number)) throw new TypeError("Expected finite numbers");
        total += number;
    }
    if (!Number.isFinite(total)) throw new RangeError("Sum exceeds finite range");
    return total;
}
