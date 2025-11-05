// Feel free to use this space if you want!
const {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
} = require('./from-scratch');

// const idMaker1 = makeIdFunc();
// const idMaker2 = makeIdFunc();

// console.log(idMaker1()); // 1
// console.log(idMaker1()); // 2
// console.log(idMaker1()); // 3

// console.log(idMaker2()); // 1
// console.log(idMaker2()); // 2
// console.log(idMaker2()); // 3

const studentGrades = makeGradeTracker();

console.log(studentGrades.addGrade(90)); // true
console.log(studentGrades.addGrade(85)); // true
console.log(studentGrades.addGrade(80)); // true

console.log(studentGrades.getAverage()); // 85

console.log(studentGrades.addGrade(150)); // false
console.log(studentGrades.getAverage()); // 85 (still the same)

console.log(studentGrades.grades);