/**
 * ALEDEV / JavaScript Fundamentals
 *
 * Automated Unit Tests
 *
 * Purpose: Validate the behaviour of the
 * programming exercises using Node.js Test Runner.
 */

import { test, describe } from "node:test";
import assert from "node:assert/strict";

import { reverseString } from "../exercises/reverse-string.js";
import { countVowels } from "../exercises/vowel-counter.js";
import { sumNumbers } from "../exercises/number-sum.js";
import { findLargestNumber } from "../exercises/find-largest-number.js";
import { isPalindrome } from "../exercises/palindrome-checker.js";

// 01 — Reverse String

describe("Reverse String", () => {
    test("Reverses a standard string", () => {
        assert.equal(reverseString("Hello"), "olleH");
    });

    test("Handles an empty string", () => {
        assert.equal(reverseString(""), "");
    });

    test("Handles a single character", () => {
        assert.equal(reverseString("A"), "A");
    });

    test("Preserves spaces", () => {
        assert.equal(reverseString("Hello World"), "dlroW olleH");
    });
});

// 02 — Vowel Counter

describe("Vowel Counter", () => {
    test("Counts vowels in a standard word", () => {
        assert.equal(countVowels("Hello"), 2);
    });

    test("Handles uppercase letters", () => {
        assert.equal(countVowels("AEIOU"), 5);
    });

    test("Returns zero when no vowels exist", () => {
        assert.equal(countVowels("rhythm"), 0);
    });

    test("Handles an empty string", () => {
        assert.equal(countVowels(""), 0);
    });
});

// 03 — Number Sum

describe("Number Sum", () => {
    test("Adds positive numbers", () => {
        assert.equal(sumNumbers([1, 2, 3, 4, 5]), 15);
    });

    test("Handles negative numbers", () => {
        assert.equal(sumNumbers([-5, 10, 15]), 20);
    });

    test("Returns zero for an empty array", () => {
        assert.equal(sumNumbers([]), 0);
    });

    test("Handles decimal numbers", () => {
        assert.equal(sumNumbers([1.5, 2.5]), 4);
    });
});

// 04 — Find Largest Number

describe("Find Largest Number", () => {
    test("Finds the largest positive number", () => {
        assert.equal(
            findLargestNumber([10, 25, 8, 42, 17]),
            42
        );
    });

    test("Handles negative numbers", () => {
        assert.equal(findLargestNumber([-10, -5, -20]), -5);
    });

    test("Handles a single number", () => {
        assert.equal(findLargestNumber([100]), 100);
    });

    test("Returns null for an empty array", () => {
        assert.equal(findLargestNumber([]), null);
    });
});

// 05 — Palindrome Checker

describe("Palindrome Checker", () => {
    test("Recognises a palindrome", () => {
        assert.equal(isPalindrome("Radar"), true);
    });

    test("Rejects a non-palindrome", () => {
        assert.equal(isPalindrome("JavaScript"), false);
    });

    test("Ignores spaces and capitalisation", () => {
        assert.equal(isPalindrome("Never odd or even"), true);
    });

    test("Ignores punctuation", () => {
        assert.equal(isPalindrome("Was it a car or a cat I saw?"), true);
    });
});