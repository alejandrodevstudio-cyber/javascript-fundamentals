/**
 * JavaScript Fundamentals
 * Module 06: Objects
 *
 * Purpose: Understand object properties,
 * methods and destructuring.
 */

const developer = {
    name: "Alejandro",
    role: "Junior Software Developer",
    location: "Spain",
    technologies: ["JavaScript", "Git", "GitHub"],
    isLearning: true,

    introduce() {
        return `Hi, I'm ${this.name}, a ${this.role}.`;
    }
};

// Accessing properties
console.log(developer.name);
console.log(developer["role"]);

// Adding a property
developer.availableForRemoteWork = true;

// Object destructuring
const { name, role, location } = developer;

console.log(name);
console.log(role);
console.log(location);

// Calling an object method
console.log(developer.introduce());

// Displaying object keys
console.log(Object.keys(developer));
