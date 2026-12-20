/** Find the maximum finite number; empty arrays return null. */
export function findLargestNumber(numbers) {
    if (!Array.isArray(numbers)) throw new TypeError("Expected an array");
    let largest = null;
    for (const number of numbers) {
        if (!Number.isFinite(number)) throw new TypeError("Expected finite numbers");
        if (largest === null || number > largest) largest = number;
    }
    return largest;
}
