//Question 1
function validateInput(text) {
  if (text.length === 0) {
    console.log("Empty");
  } else if ((text.length = 2)) {
    console.log("short");
  } else console.log("Valid");
}

validateInput("Joseph");

//Question 2
function demonstrateErrors(text) {
  try {
    if (typeof text !== "string") {
      throw "Must be text";
    } else if (text.length === 0) {
      throw "Empty ";
    } else if (text.length <= 2) {
      throw "short";
    } else {
      console.log("Looks_good");
    }
  } catch (error) {
    console.log(error);
  }
}
demonstrateErrors("Joseph");

//Question 3 String Helper Functions
function makeUpperCase(text) {
  return text.toUpperCase();
}
console.log(makeUpperCase("Joseph"));

function makeLowerCase(text) {
  return text.toLowerCase();
}
console.log(makeLowerCase("Joseph"));

function count(text) {
  return text.length;
}

console.log(count("Joseph"));

//Question 4 Array Helper Function
let num = [1, 2, 3, 4, 5];
function firstNumber(num) {
  return num[0];
}

console.log(firstNumber(num));

function lastNumber(num) {
  return num.length;
}
console.log(lastNumber(num));
