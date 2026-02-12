// DATA TYPES
// TASK-1 PRIMITIVE DATA TYPES 

let name = "Hari";
let age = 25;
let js = true;
let assign;
let empty = null;
console.log("Name:", name);
console.log("Age:", age);
console.log("JS:", js);
console.log("Undefined variable:", assign);
console.log("Null variable:", empty);
// Print types
console.log("Type of Name:", typeof name);
console.log("Type of Age:", typeof age);
console.log("Type of JS:", typeof js);
console.log("Type of Undefined:", typeof assign);
console.log("Type of Null:", typeof empty);

// TASK-2 ARRAY
let colors = ["red", "green", "blue", "yellow", "black"];
// First element
console.log(colors[0]);
// Last element using length
console.log(colors[colors.length - 1]);
// Third element
console.log(colors[2]);
// Total elements
console.log(colors.length);

// TASK-3 OBJECT
let student = {
  name: "HARI",
  skills: ["HTML", "CSS", "JS"],
  experience: "Fresher",
  location: "India"
};
// Print name
console.log(student.name);
// Print first skill
console.log(student.skills[0]);
// Add new property
student.role = "Frontend Developer";
// Print full object
console.log(student);

// TASK-4 BASIC CALCULATOR
let a = 10;
let b = 3;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);
console.log("Exponentiation:", a ** b);

// TASK-5 INCREMENT AND DECREMENT
let a = 5;
// Post increment
let post = a++;
console.log(post); 
console.log(a);
// Pre increment
let pre = ++a;
console.log(pre);
console.log(a);
// a++ → first use value, then increase
// ++a → first increase, then use value

let b = 2;
b = b++;
console.log(b);

// b++ returns old value 2
// Then it increases to 3
// But assignment b = 2 happens again
// So final value becomes 2

// TASK-6 ASSIGNMENT OPERATORS/POWER ASSIGNMENT
let num = 3;
num **= 4;
console.log(num);

// num **= 4 means
// num = num ** 4
// So → 3 ** 4 = 81

// TASK-7 COMPARISON OPERATORS / EQUALITY TESTING
console.log(5 == "5");      // true
console.log(5 === "5");     // false
console.log(0 == false);    // true
console.log(0 === false);   // false

// == → checks value only (type conversion happens)
// === → checks value AND type (strict comparison)

// TASK-8 LOGICAL OPERTORS / LOGIN SYSTEM LOGIC
let username = "admin";
let password = "1234";
if (username === "admin" && password === "1234") {
  console.log("Login Success");
} else {
  console.log("Login Failed");
}

// TASK-9 OR CONDITION
let role = "admin";
if (role === "admin" || role === "manager") {
  console.log("Access Granted");
}

// TASK-10 NOT OPERATOR
let lognIn = false;
if (!logIn) {
  console.log("User is not logged in");
}

// TASK-11 TERNARY OPERATOR
let age = 17;
let result = age >= 18 ? "Eligible" : "Not Eligible";
console.log(result);

// TASK-12 MINI PROFILE SYSTEM
let user = {
  name: "Arun",
  age: 22,
  isLoggedIn: true,
  skills: ["JS", "React"]
};
// Print name and first skill
console.log("Name:", user.name);
console.log("First Skill:", user.skills[0]);
// Check age
if (user.age >= 18) {
  console.log("Age is 18 or above");
}
// Login + Age check
if (user.isLoggedIn && user.age >= 18) {
  console.log("Access Allowed");
}
// Ternary for login status
let loginStatus = user.isLoggedIn ? "User is Logged In" : "User is Logged Out";
console.log(loginStatus);
// Increase age
user.age++;
console.log("Updated Age:", user.age);
// Add new skill dynamically
user.skills.push("NodeJS");
console.log("Updated User:", user);


