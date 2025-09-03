"use strict";

let secretNumber = Math.trunc(Math.random() * 20) + 1;

let scoreNumber = 20;
let highscoreNumber = 0;

const displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
};

document.querySelector(".check").addEventListener("click", function () {
  const guess = +document.querySelector(".guess").value;

  //when no input
  if (!guess) {
    document.querySelector(".message").textContent = "⛔️ No number";

    //when wrong
  } else if (guess !== secretNumber) {
    // document.querySelector(".message").textContent = "🔥 Too high";
    displayMessage(guess > secretNumber ? "🔥 Too high" : "🧊 Too low");
    scoreNumber--;
    document.querySelector(".score").textContent = scoreNumber;

    /*     //when too low
  } else if (guess < secretNumber) {
    // document.querySelector(".message").textContent = "🧊 Too low";
    displayMessage("🧊 Too low");
    scoreNumber--;
    document.querySelector(".score").textContent = scoreNumber;
 */
    //when wins
  } else if (guess === secretNumber) {
    // document.querySelector(".message").textContent = "🎉 Correct number";
    displayMessage("🎉 Correct number");
    document.querySelector(".number").textContent = secretNumber;
    document.querySelector("body").style.backgroundColor = "#60b347";
    document.querySelector(".number").style.width = "30rem";
    document.querySelector(".number").style.color = "#60b347";

    if (scoreNumber > highscoreNumber) {
      highscoreNumber = scoreNumber;
      document.querySelector(".highscore").textContent = highscoreNumber;
    }
  }
  if (scoreNumber < 1) {
    // document.querySelector(".message").textContent = "💀 Game over";
    displayMessage("💀 Game over");
    document.querySelector(".message").style.color = "red";
  }
});

//when again
document.querySelector(".again").addEventListener("click", function () {
  scoreNumber = 20;
  document.querySelector(".score").textContent = scoreNumber;
  //   document.querySelector(".message").textContent = "Start guessing...";
  displayMessage("Start guessing...");
  document.querySelector(".guess").value = "";
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".number").style.width = "15rem";
  document.querySelector(".number").style.color = "#333";
  document.querySelector(".number").textContent = "?";
  secretNumber = Math.trunc(Math.random() * 20) + 1;
});

console.log(secretNumber);
console.log(document.querySelector(".score").textContent);
