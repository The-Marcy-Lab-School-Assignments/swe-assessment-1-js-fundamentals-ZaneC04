/*
  Write your functions here!

  Each function should:
  - Be exported so tests can use it
  - Follow the exact specifications
  - Pass all test cases
  - Use descriptive variable names
  - Have no linting errors
*/

// ============================================
// Question 1: petJudger
// ============================================

const petJudger = (petBreed, petName) => {
  if (petBreed === undefined || petName === undefined) {
    console.log('Missing information. Please provide a valid pet.')
  } else if (petBreed === 'dog') {
    console.log(`I love dogs! ${petName} is so cute!`)
  } else if (petBreed === 'cat') {
    console.log(`I love cats! ${petName} is so cute!`)
  } else if (petBreed === 'turtle') {
    console.log(`Who doesn't love a good turtle? ${petName} is the tops.`)
  } else if (petBreed === 'snake') {
    console.log(`Not a fan, please take ${petName} and leave.`)
  } else {
    console.log('What an...interesting pet.')
  }
};

// ============================================
// Question 2: loopFromOneUpToAnother
// ============================================

const loopFromOneUpToAnother = (firstNum, secondNum) => {
  for (let i = firstNum; i < secondNum; i++) {
    console.log(i)
  }
};

// ============================================
// Question 3: shoutEveryLetterForLoop
// ============================================

const shoutEveryLetterForLoop = (str) => {
  const upperCaseStr = str.toUpperCase();
  const shoutedStr = upperCaseStr.split('')
  if (str === undefined) {
    return
  }
  for (let i = 0; i < shoutedStr.length; i++) {
    console.log(`${shoutedStr[i]}!`)
  }
};

// ============================================
// Question 4: letterCaseCounts
// ============================================

const letterCaseCounts = (str) => {
  const lowercase = str.toLowerCase();
  const uppercase = str.toUpperCase();
  const counter = {
    lowercase: 0,
    uppercase: 0,
    neither: 0,
  }
  for (let i = 0; i < str.length; i++) {
    if (str[i] === lowercase[i] && str[i] === uppercase[i]) {
      counter.neither++;
    } else if (str[i] === uppercase[i]) {
      counter.uppercase++;
    } else {
      counter.lowercase++;
    }
  }
  return counter
};
// ^ easily the hardest question for me, im so proud i figured this out
// ============================================
// Question 5: getNamesOfGreedyGnomes
// ============================================

const getNamesOfGreedyGnomes = (gnomes) => {
  const greedyGnomesNames = [];
  if (!gnomes) {
    return greedyGnomesNames
  }
  for (let i = 0; i < gnomes.length; i++) {
    if (gnomes[i].stolenDecorations.length > 1) {
      greedyGnomesNames.push(gnomes[i].name)
    }
  }
  return greedyGnomesNames
};

// ============================================
// Exports
// ============================================

module.exports = {
  petJudger,
  loopFromOneUpToAnother,
  shoutEveryLetterForLoop,
  letterCaseCounts,
  getNamesOfGreedyGnomes,
};
