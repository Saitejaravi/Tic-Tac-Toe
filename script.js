// Tic-Tac-Toe game logic
// Author: ChatGPT - responsive implementation

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const resetAllBtn = document.getElementById('resetAll');
const scoreXEl = document.getElementById('score-x');
const scoreOEl = document.getElementById('score-o');
const scoreTieEl = document.getElementById('score-tie');

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameActive = true;
const scores = { X: 0, O: 0, tie: 0 };

// Winning combinations
const winConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function initialize(){
  // attach cell listeners
  document.querySelectorAll('.cell').forEach(cell => {
    cell.addEventListener('click', handleCellClick);
    cell.addEventListener('touchstart', handleCellClick, {passive:true});
    cell.textContent = '';
    cell.classList.remove('x','o');
    cell.disabled = false;
  });
  board.fill('');
  currentPlayer = 'X';
  gameActive = true;
  updateStatus(`Player ${currentPlayer}'s turn`);
}

function handleCellClick(e){
  // If triggered by touch, the event target might be the element already.
  const target = e.currentTarget || e.target;
  const index = Number(target.dataset.index);
  if (!gameActive || board[index] !== '') return;

  board[index] = currentPlayer;
  target.textContent = currentPlayer;
  target.classList.add(currentPlayer.toLowerCase());
  target.disabled = true;

  checkResult();
}

function checkResult(){
  let roundWon = false;
  for (let i=0;i<winConditions.length;i++){
    const [a,b,c] = winConditions[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]){
      roundWon = true;
      highlightWin([a,b,c]);
      break;
    }
  }

  if (roundWon){
    updateStatus(`Player ${currentPlayer} wins!`);
    scores[currentPlayer]++;
    updateScores();
    gameActive = false;
    disableBoard();
    return;
  }

  if (!board.includes('')){
    updateStatus(`It's a tie!`);
    scores.tie++;
    updateScores();
    gameActive = false;
    return;
  }

  // switch player
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus(`Player ${currentPlayer}'s turn`);
}

function highlightWin(indices){
  indices.forEach(i => {
    const cell = document.querySelector(`.cell[data-index="${i}"]`);
    if (cell) {
      cell.animate([{ transform: 'scale(1.06)'}, { transform:'scale(1)'}], { duration: 300, iterations: 3 });
      // keep them visually emphasized
      cell.style.boxShadow = '0 6px 22px rgba(0,0,0,0.6)';
    }
  });
}

function disableBoard(){
  document.querySelectorAll('.cell').forEach(c => c.disabled = true);
}

function updateStatus(text){
  statusEl.textContent = text;
}

function updateScores(){
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreTieEl.textContent = scores.tie;
}

// Reset just the round
restartBtn.addEventListener('click', () => {
  initialize();
});

// Reset everything including scores
resetAllBtn.addEventListener('click', () => {
  scores.X = 0; scores.O = 0; scores.tie = 0;
  updateScores();
  initialize();
});

// Start game initially
initialize();
