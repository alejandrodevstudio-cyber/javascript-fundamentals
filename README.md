<div align="center">

![ALEDEV JavaScript Fundamentals](javascript-header.svg)

[![Continuous Integration](https://github.com/alejandrodevstudio-cyber/javascript-fundamentals/actions/workflows/ci.yml/badge.svg)](https://github.com/alejandrodevstudio-cyber/javascript-fundamentals/actions/workflows/ci.yml)

</div>

---

## 01 / Overview

This repository documents my practical learning journey in JavaScript and software engineering, combining programming fundamentals, problem-solving, automated testing and continuous integration.

**Learn. Build. Understand. Improve.**

## 02 / Project Metrics

| Metric | Result |
| --- | --- |
| Core JavaScript modules | 6 |
| Practical exercises | 5 |
| Automated unit tests | 40 (20 original + 20 edge cases) |
| CI environments | Node.js 22, 24 and 26 |
| External dependencies | 0 |
| First verified CI run | Successful |

## 03 / JavaScript Fundamentals

| Module | Topics |
| --- | --- |
| [Variables](basics/variables.js) | Data types and declarations |
| [Conditionals](basics/conditionals.js) | Decision-making and Boolean logic |
| [Loops](basics/loops.js) | Iteration and accumulators |
| [Functions](basics/functions.js) | Reusability and return values |
| [Arrays](basics/arrays.js) | Array manipulation and methods |
| [Objects](basics/objects.js) | Properties, methods and destructuring |

## 04 / Practical Exercises

| Exercise | Focus |
| --- | --- |
| [Reverse String](exercises/reverse-string.js) | String manipulation |
| [Vowel Counter](exercises/vowel-counter.js) | Iteration and conditions |
| [Number Sum](exercises/number-sum.js) | Array reduction |
| [Find Largest Number](exercises/find-largest-number.js) | Algorithmic thinking |
| [Palindrome Checker](exercises/palindrome-checker.js) | String normalisation |

## 05 / Getting Started

### Requirements

- Node.js 22 or later
- Git
- A terminal or development environment

### Clone the repository

```bash
git clone https://github.com/alejandrodevstudio-cyber/javascript-fundamentals.git
cd javascript-fundamentals
```

### Run a fundamentals module

```bash
node basics/variables.js
```

### Reproducible installation

```bash
npm ci
```

### Run automated tests

```bash
npm test
```

For Windows PowerShell environments where npm.ps1 is restricted:

```powershell
npm.cmd test
```

No external dependencies are required.

## 06 / Software Quality

The project uses the built-in Node.js Test Runner and strict assertions to verify the exercise functions.

- 40 automated unit tests.
- 5 original test suites and 20 additional edge-case tests.
- Standard scenarios and selected edge cases.
- ES Modules.
- Automated continuous integration.

[Test suite](tests/exercises.test.js) |
[CI configuration](.github/workflows/ci.yml) |
[Workflow results](https://github.com/alejandrodevstudio-cyber/javascript-fundamentals/actions)

## 07 / Repository Structure

```text
javascript-fundamentals/
├── .github/
│   └── workflows/
│       └── ci.yml
├── basics/
├── exercises/
├── tests/
│   └── exercises.test.js
├── notes/
│   ├── learning-notes.md
│   └── ai-development-workflow.md
├── .gitignore
├── javascript-header.svg
├── package.json
└── README.md
```

## 08 / Development Toolkit

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![AI](https://img.shields.io/badge/AI_Assisted_Development-8B5CF6?style=flat-square)

## 09 / Technical Documentation

- [Technical Learning Notes](notes/learning-notes.md)
- [AI-Assisted Development Workflow](notes/ai-development-workflow.md)

These documents describe the development process, technical challenges, verification methods and learning objectives.

- [Function contracts and complexity](notes/function-contracts.md)
- [Changelog](CHANGELOG.md)

## 10 / Project Roadmap

- [x] Variables and data types
- [x] Conditional statements
- [x] Loops
- [x] Functions
- [x] Arrays
- [x] Objects
- [x] Practical exercises
- [x] Automated testing
- [x] Continuous integration
- [x] Technical documentation
- [x] Extended input validation
- [ ] Additional programming challenges

Completed milestones represent implemented and verified project activities, not mastery of every subject.

---

<div align="center">

**ALEDEV / DEVELOPER STUDIO**

*Creativity × Technology × Intelligence*

[Developer Profile](https://github.com/alejandrodevstudio-cyber)

</div>