//Question 1
let message = `
I am Joseph 
Student at LCA
Falling in love with Coding  
`;
console.log(message);

//Question 2
function htmlGeneration(name) {
  return `
  <h1>${name}</h1>
  <p>Coding Student</p>
  `;
}

console.log(htmlGeneration("Joseph"));

//Question 3
const makingUpperCase = (text) => {
  return text.toUpperCase();
};

console.log(makingUpperCase("Banda"));

//Question 4
let numbers = [1, 2, 3, 4, 5];

let evenNumbers = numbers.filter((num) => {
  return num % 2 === 0;
});

console.log(evenNumbers);
