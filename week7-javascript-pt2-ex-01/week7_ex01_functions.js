// Question 1
let y = 4;
let x = 3;
let w = 2;

function multiply(a, b, c) {
  console.log(a * b * c);
}
multiply(y, x, w);

// Question 2

let z = 5;

function convertToSeconds(minutes) {
  return minutes * 60;
}

console.log(convertToSeconds(z));

// Question 3
let f = 212;

function fahrenheitToCelsius(temperature) {
  return ((temperature - 32) * 5) / 9;
}
console.log(fahrenheitToCelsius(f));

//Question 4
function reverseString(text) {
  return text.split("").reverse().join("");
}

console.log(reverseString("Hello"));

//Question 5
function countVowels(text) {
  return text
    .toLowerCase()
    .split("")
    .filter((letter) => "aeiou".includes(letter)).length;
}
console.log(countVowels("hello"));

//Question6
function isPrime(num) {
  if (num <= 1) {
    return false;
  }

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

console.log(isPrime(2));
console.log(isPrime(3));
console.log(isPrime(4));
console.log(isPrime(5));
