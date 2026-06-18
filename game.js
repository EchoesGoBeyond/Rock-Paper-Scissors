const Choices = ["Rock", "Paper", "Scissor"];

const PlayerDisplay = document.getElementById("PlayerDisplay");
const ComputerDisplay = document.getElementById("ComputerDisplay");
const ResultsDisplay = document.getElementById("results");
const playerScoreDisplay = document.getElementById("displayPlayerScore");
const computerScoreDisplay = document.getElementById("displayComputerScore");
let playerScore = 0;
let computerScore = 0;


function playgame(PlayerChoice) {
  let ComputerChoice = Choices[Math.floor(Math.random() * 3)]
  let results = ""
  if (ComputerChoice === PlayerChoice) {
    results = "TIE"
  }
  else {
    switch (PlayerChoice) {
      case 'Rock':
        if (ComputerChoice === "Paper") {
          results = "Defeat"
        }
        else if (ComputerChoice === "Scissor") {
          results = "Victory"
        }
        break;

      case 'Paper':
        if (ComputerChoice === "Rock") {
          results = "Victory"
        }
        else if (ComputerChoice === "Scissor") {
          results = "Defeat"
        }
        break;

      case 'Scissor':
        if (ComputerChoice === "Paper") {
          results = "Victory"
        }
        else if (ComputerChoice === "Rock") {
          results = "Defeat"
        }
        break;
    }
  }
  PlayerDisplay.textContent = `PlayerChoice: ${PlayerChoice}`;
  ComputerDisplay.textContent = `ComputerChoice: ${ComputerChoice}`;
  ResultsDisplay.textContent = results;

  ResultsDisplay.classList.remove("greenText", "redText");


  switch (results) {
    case "Victory":
      ResultsDisplay.classList.add("greenText");
      playerScore++;
      playerScoreDisplay.textContent = playerScore;

      break;
    case "Defeat":
      ResultsDisplay.classList.add("redText");
      computerScore++;
      computerScoreDisplay.textContent = computerScore;

      break;
  }


}


