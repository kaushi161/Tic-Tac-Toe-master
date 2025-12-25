// Select DOM elements
const cells = document.querySelectorAll(".cell");
const gameStatus = document.querySelector(".game-status");
const playerScoreEl = document.getElementById("player-score");
const tieScoreEl = document.getElementById("tieScore");
const resetBtn = document.getElementById("resetBtn");
const soundToggle = document.getElementById("soundToggle");
const musicToggle = document.getElementById("musicToggle");

// Game variables
let board = Array(9).fill(null);
let currentPlayer = "X";
let playerScore = 0;
let tieScore = 0;
let gameActive = true;
let soundOn = true;
let musicOn = true;

// Sounds
const moveSound = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_7a74eaeeb8.mp3?filename=click-124467.mp3");
const winSound = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_c4a8a7b9de.mp3?filename=success-1-6297.mp3");
const tieSound = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_2dc2e3ee15.mp3?filename=interface-124464.mp3");
const bgMusic = new Audio("https://cdn.pixabay.com/download/audio/2022/10/09/audio_395b61c879.mp3?filename=happy-day-143042.mp3");
bgMusic.loop = true;

// Winning combinations
const winningPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// First user interaction to allow music play
document.body.addEventListener("click", () => {
  if (musicOn && bgMusic.paused) {
    bgMusic.play().catch(()=>console.log("User interaction required for music"));
  }
}, { once: true });

// Handle cell click
cells.forEach(cell => {
  cell.addEventListener("click", () => handleCellClick(cell));
});

function handleCellClick(cell) {
  const index = cell.getAttribute("data-index");
  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  cell.innerHTML = currentPlayer === "X" ? '<i class="fas fa-times"></i>' : '<i class="far fa-circle"></i>';
  if (soundOn) moveSound.play();

  if (checkWinner()) {
    endGame(currentPlayer === "X" ? "You Win!" : "Computer Wins!");
    if (currentPlayer === "X") playerScore++;
    updateScores();
  } else if (board.every(cell => cell !== null)) {
    endGame("It's a Tie!");
    tieScore++;
    updateScores();
    if (soundOn) tieSound.play();
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    gameStatus.textContent = currentPlayer === "X" ? "Your Turn (X)" : "Computer Turn (O)";
    if (currentPlayer === "O") setTimeout(aiMove, 700);
  }
}

// AI move (random empty cell)
function aiMove() {
  const emptyCells = board.map((v,i)=>v===null?i:null).filter(v=>v!==null);
  if(emptyCells.length===0) return;
  const randomIndex = emptyCells[Math.floor(Math.random()*emptyCells.length)];
  const aiCell = document.querySelector(`.cell[data-index='${randomIndex}']`);
  
  board[randomIndex] = "O";
  aiCell.innerHTML = '<i class="far fa-circle"></i>';
  if (soundOn) moveSound.play();

  if (checkWinner()) {
    endGame("Computer Wins!");
  } else if (board.every(cell=>cell!==null)) {
    endGame("It's a Tie!");
    tieScore++;
    updateScores();
    if (soundOn) tieSound.play();
  } else {
    currentPlayer = "X";
    gameStatus.textContent = "Your Turn (X)";
  }
}

// Check winner
function checkWinner() {
  return winningPatterns.some(pattern => {
    const [a,b,c] = pattern;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

// End game
function endGame(message) {
  gameStatus.textContent = message;
  gameActive = false;
  if (soundOn) winSound.play();

  // Show message for 2 seconds then reset
  setTimeout(resetGame, 2000);
}

// Update scores
function updateScores() {
  playerScoreEl.textContent = playerScore;
  tieScoreEl.textContent = tieScore;
}

// Reset game
resetBtn.addEventListener("click", resetGame);
function resetGame() {
  board.fill(null);
  cells.forEach(cell => cell.innerHTML = "");
  currentPlayer = "X";
  gameActive = true;
  gameStatus.textContent = "Your Turn (X)";
}

// Sound toggle
soundToggle.addEventListener("click", () => {
  soundOn = !soundOn;
  soundToggle.innerHTML = soundOn ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
});

// Music toggle
musicToggle.addEventListener("click", () => {
  musicOn = !musicOn;
  if (musicOn) {
    bgMusic.play();
    musicToggle.innerHTML = '<i class="fas fa-music"></i>';
  } else {
    bgMusic.pause();
    musicToggle.innerHTML = '<i class="fas fa-music-slash"></i>';
  }
  
});
