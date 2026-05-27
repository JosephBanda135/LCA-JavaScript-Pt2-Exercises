//Qustion 1
function sum(num) {
  if (typeof num !== "number" || num % 1 !== 0) {
    return "The value passed is not a number";
  }

  let total = 0;

  for (let i = 0; i <= num; i++) {
    total += i;
  }

  return total;
}

console.log(sum(5));
console.log(sum(10));
console.log(sum("hello"));
console.log(sum(4.5));

//Questtion2
function factorial(num) {
  let total = num;

  for (let i = num - 1; i > 0; i--) {
    total = total * i;
  }

  return total;
}

console.log(factorial(5));

//Question 3
function funkyMath(a, b, c, d) {
  if (arguments.length === 2) {
    return b - a;
  }

  if (arguments.length === 3) {
    return a + b + c;
  }

  if (arguments.length === 4) {
    return (a + b) / (c + d);
  }
}

console.log(funkyMath(10, 4));

//Question 4
let numbers = [1, 2, 33, 45, 6, 44];

let oddNumbers = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
  }
}

console.log(oddNumbers);

//Question 5
let me = {
  firstName: "Joseph",
  lastName: "Banda",
  age: 20,
  favouriteColor: "Green",
  dreamCar: "BMWi8",
};

//Question 6
me.favouriteFood = "pizza";

console.log(me);

//Question 7
delete me.age;

console.log(me);
