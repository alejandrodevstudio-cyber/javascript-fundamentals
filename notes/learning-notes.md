# Technical Learning Notes

**ALEDEV / Developer Studio**

## 01 / Project Overview

This repository is part of my practical learning journey in JavaScript and software engineering.

The project combines programming fundamentals, practical exercises, automated testing, version control and continuous integration.

## 02 / Programming Fundamentals

The core modules explore:

- Variables and primitive data types.
- Conditional statements and Boolean logic.
- Loops and iteration.
- Functions, parameters and return values.
- Arrays and common array methods.
- Objects, properties and methods.

## 03 / Practical Problem-Solving

Five independent programming exercises were implemented:

| Exercise | Main concepts |
|---|---|
| Reverse String | Strings and array manipulation |
| Vowel Counter | Iteration and conditional logic |
| Number Sum | Arrays and accumulators |
| Find Largest Number | Comparisons and algorithmic thinking |
| Palindrome Checker | String normalisation and regular expressions |

## 04 / Software Engineering Concepts

### Separation of Concerns

The exercise functions were separated from their demonstration code to allow independent importing and automated testing.

### ES Modules

The project uses modern JavaScript import and export syntax to organise reusable functions.

### Automated Testing

The built-in Node.js Test Runner validates the behaviour of the five programming exercises.

The test suite includes:

- 20 unit tests.
- 5 test suites.
- Standard input scenarios.
- Empty input scenarios.
- Negative numbers.
- Case normalisation.
- Punctuation and whitespace handling.

### Continuous Integration

GitHub Actions automatically executes the test suite across Node.js versions 22, 24 and 26.

The workflow runs when changes are pushed to the main branch or submitted through pull requests targeting main.

## 05 / Technical Challenges and Solutions

### PowerShell Execution Policy

**Problem:** PowerShell blocked the npm.ps1 script.

**Solution:** Used npm.cmd as an alternative without requiring changes to the system-wide execution policy.

**Learning outcome:** Distinguishing installation problems from shell security restrictions.

### GitHub Authentication

**Problem:** Git attempted to authenticate using a different GitHub account, resulting in an HTTP 403 error.

**Solution:** Configured repository-specific Git identity and authentication settings, using Git Credential Manager.

**Learning outcome:** Understanding the difference between commit authorship and authentication.

### Git Merge Conflict

**Problem:** Local and remote branches contained different README modifications.

**Solution:** Created a backup branch, integrated remote changes, resolved the README conflict and executed the test suite again before pushing.

**Learning outcome:** Understanding branch divergence, merge conflicts and safe repository synchronisation.

## 06 / Verified Results

| Metric | Result |
|---|---|
| Core modules | 6 |
| Practical exercises | 5 |
| Unit tests | 20 |
| Local test failures | 0 |
| CI environments | 3 |
| First CI workflow | Successful |
| External dependencies | 0 |

## 07 / Next Learning Objectives

- Stronger input validation.
- Algorithmic complexity.
- Additional edge cases.
- More advanced data structures.
- Software architecture.
- API integration.
- Independent problem-solving.

## 08 / Reflection

The main objective of this project is not simply to produce working code, but to develop a stronger understanding of implementation, testing, debugging and software maintenance.

AI assistance supports the learning process, while practical execution and verification provide evidence of software behaviour.