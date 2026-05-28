//Global variable
let globalCount;

//local scope
function localScope() {
  let me = "Joseph";
}

//Both variables modified
function modifyBothVariables() {
  globalCount = 5;
  me = "Joseph";
}

//constuctor function
function Student(firstName, lastName, course) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.course = course;
}

let student1 = new Student("Rodney", "Banda", "Business");
let student2 = new Student("William", "Nyirenda", "IT");
let student3 = new Student("Siziphiwe", "Manjongo", "Nursing");

console.log(student1);

//object literal with nested properties
let student = {
  name: "Joseph",
  surname: "Banda",
  course: "Coding",
};

console.log(student);
