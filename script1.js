'use strict';

// Visible Number
const secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
document.querySelector('.number').textContent = secretNumber;

//  Message
const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

// Check button

const guess = document.querySelector('.guess').value;

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess, typeof guess);

  if (!guess) {
    displayMessage('⛔ No number');
  } else if (guess === secretNumber) {
    displayMessage('🎉Correct Number');
  } else if (guess > secretNumber) {
    displayMessage('Too high');
    score--;
  } else if (guess < secretNumber) {
    if (score > 1) {
      displayMessage('Too Low');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('You lost the game');
      document.querySelector('.score').textContent = 0;
    }
  }
});
