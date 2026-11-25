// Track game state, scores, and round results
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];

// Start the game after checking that the player entered a name
function startGame() {
  const nameInput = document.getElementById("playerName").value.trim();

  if (nameInput === "") {
    alert("Please enter your name.");
    return;
  }

  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + nameInput + "!";
  document.getElementById("startTime").innerHTML = "Started: " + new Date();
}

// Randomly pick rock, paper, or scissors for the computer
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// Play a single round when the user clicks Rock, Paper, or Scissors
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();

  // Update both choice images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  const resultEl = document.getElementById("result");
  let roundResult = "";

  // Decide the winner using if...else
  if (playerChoice === computerChoice) {
    roundResult = "Draw";
    draws++;
    resultEl.innerHTML = "It's a Draw!";
    resultEl.style.color = "grey";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    roundResult = "Win";
    wins++;
    resultEl.innerHTML = "You Win!";
    resultEl.style.color = "green";
  } else {
    roundResult = "Lose";
    losses++;
    resultEl.innerHTML = "You Lose!";
    resultEl.style.color = "red";
  }

  // Update scoreboard numbers
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store result and append a new row to the history table
  results.push(roundResult);
  const roundNumber = results.length;
  const historyBody = document.getElementById("historyBody");

  historyBody.innerHTML +=
    "<tr>" +
    "<td>" + roundNumber + "</td>" +
    "<td>" + playerChoice + "</td>" +
    "<td>" + computerChoice + "</td>" +
    "<td>" + roundResult + "</td>" +
    "</tr>";
}

// Count total wins with a for loop and display rounded win percentage
function showSummary() {
  const totalRounds = results.length;

  if (totalRounds === 0) {
    document.getElementById("summaryText").innerHTML = "You played 0 rounds and won 0%.";
    return;
  }

  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const winPercent = Math.round((winCount / totalRounds) * 100);
  document.getElementById("summaryText").innerHTML =
    "You played " + totalRounds + " rounds and won " + winPercent + "%";
}

// Reset all scores, history rows, and messages back to initial state
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  results = [];

  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("summaryText").innerHTML = "";
}