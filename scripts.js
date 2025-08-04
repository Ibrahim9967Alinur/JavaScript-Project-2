// ===========================================
// 📦 CodeCrateJS
// A collection of basic JavaScript utility functions for:
// - String manipulation
// - Array operations
// - Mathematical algorithms
//
// 💡 Created for practice and learning basic algorithmic thinking in JavaScript.
// ===========================================


// -------------------------------
// 1️⃣ STRING MANIPULATION FUNCTIONS
// -------------------------------

// 🔁 Reverse a String
// Takes a string input and returns the reversed version.
function reverseString(str) {
  return str.split('').reverse().join('');
}
// Example: reverseString("hello") ➜ "olleh"


// 🔢 Count Characters
// Returns the total number of characters in the given string.
function countCharacters(str) {
  return str.length;
}
// Example: countCharacters("hello") ➜ 5


// 🔠 Capitalize Words
// Capitalizes the first letter of each word in a sentence.
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
// Example: capitalizeWords("hello world") ➜ "Hello World"


// -------------------------------
// 2️⃣ ARRAY FUNCTIONS
// -------------------------------

// 🔍 Find Maximum Value
// Uses Math.max with spread operator to get the highest number in the array.
function findMax(arr) {
  return Math.max(...arr);
}
// Example: findMax([3, 5, 1]) ➜ 5


// 🔎 Find Minimum Value
// Uses Math.min with spread operator to get the lowest number in the array.
function findMin(arr) {
  return Math.min(...arr);
}
// Example: findMin([3, 5, 1]) ➜ 1


// ➕ Sum of Array Elements
// Adds up all the numbers in an array using reduce().
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
// Example: sumArray([1, 2, 3]) ➜ 6


// 🧹 Filter Array
// Filters elements in the array based on a provided condition function.
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}
// Example: filterArray([1, 2, 3, 4], num => num > 2) ➜ [3, 4]


// -------------------------------
// 3️⃣ MATHEMATICAL FUNCTIONS
// -------------------------------

// ⚙️ Factorial Function
// Returns the factorial of a number (n!), which is the product of all positive integers ≤ n.
function factorial(n) {
  if (n < 0) return "Factorial not defined for negative numbers";
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
// Example: factorial(5) ➜ 120


// 🧪 Prime Number Check
// Checks if a number is prime (only divisible by 1 and itself).
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
// Example: isPrime(7) ➜ true


// 🐑 Fibonacci Sequence Generator
// Generates the first 'n' numbers in the Fibonacci sequence.
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  
  let sequence = [0, 1];
  while (sequence.length < n) {
    let next = sequence[sequence.length - 1] + sequence[sequence.length - 2];
    sequence.push(next);
  }
  return sequence;
}
// Example: fibonacci(5) ➜ [0, 1, 1, 2, 3]



console.log(reverseString("javascript"));
console.log(countCharacters("CodeCrateJS"));
console.log(capitalizeWords("welcome to code crate js"));

let nums = [10, 3, 7, 1, 9];
console.log(findMax(nums));
 console.log(findMin(nums));
 console.log(sumArray(nums));
 console.log(filterArray(nums, n => n > 5));

 console.log(factorial(5));
 console.log(isPrime(11));
 console.log(fibonacci(7));
