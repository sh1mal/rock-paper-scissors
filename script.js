const buttonRock = document.createElement("button");
const buttonPaper = document.createElement("button");
const buttonScissors = document.createElement("button");

buttonRock.textContent = "ROCK";
buttonPaper.textContent = "PAPER";
buttonScissors.textContent = "SCISSORS";
buttonRock.addEventListener("click", () => {
  playRound("rock", getComputerChoice());
});

buttonPaper.addEventListener("click", () => {
  playRound("paper", getComputerChoice());
});
buttonScissors.addEventListener("click", () => {
  playRound("scissors", getComputerChoice());
});

buttonRock.style.margin = "10px";
buttonPaper.style.margin = "10px";
buttonScissors.style.margin = "10px";

const results = document.createElement("div");
results.style.padding = "20px";
results.style.color = "white";
results.style.backgroundColor = "red";
results.style.fontSize = "30px";
results.style.width = "500px";
results.textContent = "The game hasn't started yet";

const currentRound = document.createElement("div");
currentRound.style.padding = "20px";
currentRound.style.backgroundColor = "green";
currentRound.style.color = "white";
currentRound.style.width = "500px";
currentRound.textContent = "Choose an option";

const scoreCounter = document.createElement("h1");
scoreCounter.style.padding = "20px";
scoreCounter.textContent = "Score: You 0 - Computer 0";

document.body.append(buttonRock, buttonPaper, buttonScissors);
document.body.append(currentRound);
document.body.append(results);
document.body.append(scoreCounter);
//LOGIC - PART
function getComputerChoice() {
  let randomNumber = Math.random();

  if (randomNumber <= 0.33) {
    return "rock";
  } else if (randomNumber <= 0.66) {
    return "paper";
  } else {
    return "scissors";
  }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    currentRound.textContent = "Draw!";
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    currentRound.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
    humanScore++;
  } else {
    currentRound.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
    computerScore++;
  }
  if (humanScore > computerScore) {
    results.textContent = "You are winning the game!";
  } else if (computerScore > humanScore) {
    results.textContent = "Computer is winning the game!";
  } else {
    results.textContent = "This game is currently a draw.";
  }

  scoreCounter.textContent = `Score: You ${humanScore} - Computer ${computerScore}`;
}
