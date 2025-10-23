/*
  DEBUGGING ACTIVITY: Score Tracker

  You've been hired by a small game company to help debug their score-tracking system.

  The code SHOULD:
  1. Keep track of several players and their scores
  2. Increase or decrease a player's score
  3. Reset all scores to zero
  4. Return the name of the current top scorer

  However, some functionality isn't working correctly.

  YOUR TASKS:
  1. Run this file and observe what happens
  2. Identify 3 bugs in the code
  3. Fix all 3 bugs
  4. Record a 2-4 minute video explaining:
  - What you expected to happen
  - The bugs you found (what's wrong and why)
  - The fixes you implemented

  ADD YOUR LOOM LINK HERE: https://www.loom.com/share/23a2434eb7df4eb2b1c708458498ed2f?sid=211168b7-956f-4d4c-ba1f-4c83744775bf
  // Im aware this is WAY over the limit and I apologize, I'd rather play it safe and get the
  // content and wording as close to right as i can rather than condensing
  // everything down + ran out of time, i understand ill get a point off for this
*/

const players = [
  { name: 'Taylor', score: 0 },
  { name: 'Jordan', score: 0 },
  { name: 'Alex', score: 0 },
  { name: 'Morgan', score: 0 },
];

const increaseScore = (name) => {
  for (let i = 0; i < players.length; i++) {
    if (players[i].name === name) { // typeError
      // original: if (players[i].name = name) and (let i = 0; i <= players.length; i++)
      // fix: if (players[i].name === name) and (let i = 0; i < players.length; i++)
      players[i].score += 1;
    }
  }
}

const decreaseScore = (name) => {
  for (let i = 0; i < players.length; i++) {
    if (players[i].name === name) {
      players[i].score -= 1;
    }
  }
}

const resetSingleScore = (player) => {
  for (let i = 0; i < players.length; i++) {
    if (players[i].name === player) {
      players[i].score = 0;
    }
  }
}

const resetAllScores = () => { // not resetting scores
  for (let i = 0; i < players.length; i++) {
    const player = players[i].name; // added .name on line 61 to set the
    // variable as the current players name so
    // resetSingleScore can check it
    resetSingleScore(player);
  }
}

// doesnt refer to score key in object
// original: score = 0;
// fix: loop through each player and if name matches name player argument set their score to zero
const getTopScorer = () => {
  let maxScore = -Infinity;
  let topPlayer;

  for (let i = 0; i < players.length; i++) {
    if (players[i].score > maxScore) {
      maxScore = players[i].score;
      topPlayer = players[i].name;
    }
  }

  return topPlayer;
}

// ============================================
// Testing the functions
// ============================================

increaseScore('Alex'); // increase alexs score to 1
increaseScore('Alex'); // increase alexs score to 2
decreaseScore('Jordan'); // decrease jordans score to -1
console.log(players); // prints all players names and scores
console.log(getTopScorer()); // prints the player with the highest score

resetAllScores(); // sets all scores to zero
console.log(players); // prints all players names and scores (should all be zero)
console.log(getTopScorer()); // prints top scorer as first person in loop

// ============================================
// Exports
// ============================================

module.exports = {
  players,
  increaseScore,
  decreaseScore,
  resetAllScores,
  getTopScorer,
};
