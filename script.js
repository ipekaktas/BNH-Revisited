const CHOICES = ["bear", "ninja", "hunter"];
let playerWins = 0, computerWins = 0, ties = 0;

const box = document.getElementById("resultBox");
const choicesText = document.getElementById("roundChoices");
const outcomeText = document.getElementById("roundOutcome");
const counters = document.getElementById("counters");
const pw = document.getElementById("playerWins");
const cw = document.getElementById("computerWins");
const tiesEl = document.getElementById("ties");
const actions = document.getElementById("actions");

function cap(s){ return s[0].toUpperCase() + s.slice(1); }

function play(player){
  const comp = CHOICES[Math.floor(Math.random()*CHOICES.length)];
  let outcome;

  if (player === comp) {
    outcome = "It's a tie.";
    ties++;
  } else if (
    (player === "bear"   && comp === "ninja") ||
    (player === "ninja"  && comp === "hunter") ||
    (player === "hunter" && comp === "bear")
  ) {
    outcome = "You win!";
    playerWins++;
  } else {
    outcome = "The computer wins!";
    computerWins++;
  }

  choicesText.innerHTML =
  `<p>You chose ${cap(player)}.</p>
   <p>The computer chose ${cap(comp)}.</p>`;
  outcomeText.textContent = outcome;

  pw.textContent = playerWins;
  cw.textContent = computerWins;
  tiesEl.textContent = ties;

  box.hidden = false;
  counters.hidden = false;
  actions.hidden = false;
}

document.querySelectorAll("#choices .choice")
  .forEach(btn => btn.onclick = () => play(btn.dataset.choice));

document.getElementById("playAgainBtn").onclick = () => {
  box.hidden = true;
  counters.hidden = true;
  actions.hidden = true;
};