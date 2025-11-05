const makeIdFunc = () => {
  let count = 0;
  const counter = () => {
    count++;
    return count;
  };
  return counter;
};

const makePasswordChecker = (correctPassword) => {
  let attempts = 0;
  const checker = (guess) => {
    attempts++;
    if(attempts > 3){
      return 'Account locked';
    }
    return correctPassword === guess;
  }
  return checker;
  
};

const makeMultiplier = (multiplier) => {

  const multiply = (numbers) => {
    return numbers.map((number) => number * multiplier);
  }
  return multiply;
};

const makeFilterByLength = (length) => {
  const strgs = (strings) => {
    return strings.filter((string) => string.length <= length);
  };
  return strgs;
};

const makeGradeTracker = () => {
  const grades = [];
  return {
    addGrade(grade) {
      if(grade >= 0 && grade <= 100){
        grades.push(grade);
        return true;
      }
      return false;
    },
    getAverage(){
      if(grades.length === 0) return 0;
      const gradesSum = grades.reduce((sum, currVal) =>  sum + currVal, 0);
      return Math.round(gradesSum / grades.length);
    }
  };
};

const makeShoppingList = () => {
  const items = [];
  return {
    getItems() {
      return [...items];
    },
    addItem(item) {
      items.push(item);
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`);
      return items.length;
    },
    removeItem(item) {
      const index = items.indexOf(item);
      if(index === -1){
        console.log(`${item} not found.`);
        return false;
      }
      items.splice(index, 1);
      console.log(`${item} successfully removed. You now have ${items.length} item(s).`);
      return true;
    }
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
