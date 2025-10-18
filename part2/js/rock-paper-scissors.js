/* eslint-env browser */

function computerChoice() {
  const n = Math.floor(Math.random() * 3); // 0,1,2
  return ["rock", "paper", "scissors"][n];
}

function decideWinner(user, comp) {
  if (user === comp) return "tie";
  const wins = { rock: "scissors", scissors: "paper", paper: "rock" };
  return wins[user] === comp ? "user" : "computer";
}

function playRPS() {
  const raw = prompt("Choose rock, paper, or scissors:");
  if (raw === null) return; // cancel
  const user = String(raw).trim().toLowerCase();

  if (!["rock", "paper", "scissors"].includes(user)) {
    alert("Invalid choice. Please enter 'rock', 'paper', or 'scissors'.");
    return;
  }

  const comp = computerChoice();
  const result = decideWinner(user, comp);

  if (result === "tie") {
    alert(`Tie! You both chose ${user}.`);
  } else if (result === "user") {
    alert(`You win! ${user} beats ${comp}.`);
  } else {
    alert(`Computer wins! ${comp} beats ${user}.`);
  }
  console.log({ user, comp, result });
}

document.getElementById("play").addEventListener("click", playRPS);
