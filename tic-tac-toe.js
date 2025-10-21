// tic-tac-toe.js
// Clean, accessible Tic-Tac-Toe. Initializes board after DOM ready.

document.addEventListener("DOMContentLoaded", () => {
  const boardElement = document.getElementById("game-board");
  const statusEl = document.getElementById("status");
  const restartBtn = document.getElementById("restart-btn");

  let currentPlayer = "X";
  let board = Array(9).fill("");
  let gameActive = true;
  let winningLine = [];

  // Winning patterns (indices)
  const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  // Create 9 cells
  function createBoard() {
    boardElement.innerHTML = "";
    for (let i = 0; i < 9; i++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.tabIndex = 0; // make focusable
      cell.setAttribute("role", "button");
      cell.setAttribute("aria-label", `Cell ${i+1}`);
      cell.dataset.index = String(i);

      // click and keyboard events
      cell.addEventListener("click", () => handleMove(i));
      cell.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleMove(i);
        }
      });

      boardElement.appendChild(cell);
    }
  }

  function handleMove(index) {
    if (!gameActive) return;
    if (board[index] !== "") return;

    board[index] = currentPlayer;
    updateBoardUI();
    const winner = checkWinner();
    if (winner) {
      gameActive = false;
      winningLine = winner;
      statusEl.textContent = `🎉 Player ${currentPlayer} wins!`;
      highlightWinningCells(winner);
    } else if (!board.includes("")) {
      gameActive = false;
      statusEl.textContent = "😐 It's a draw!";
    } else {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      statusEl.textContent = `Player ${currentPlayer}'s turn`;
    }
  }

  function updateBoardUI() {
    const cells = boardElement.querySelectorAll(".cell");
    cells.forEach(cell => {
      const idx = Number(cell.dataset.index);
      cell.textContent = board[idx];
      // aria pressed for screen readers
      cell.setAttribute("aria-pressed", board[idx] !== "");
    });
  }

  function checkWinner() {
    for (const pattern of winPatterns) {
      const [a,b,c] = pattern;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return pattern;
      }
    }
    return null;
  }

  function highlightWinningCells(pattern) {
    const cells = boardElement.querySelectorAll(".cell");
    pattern.forEach(i => {
      cells[i].classList.add("win");
    });
  }

  function resetGame() {
    currentPlayer = "X";
    board = Array(9).fill("");
    gameActive = true;
    winningLine = [];
    statusEl.textContent = `Player ${currentPlayer}'s turn`;
    createBoard();
  }

  // Restart button
  restartBtn.addEventListener("click", resetGame);

  // initialize
  createBoard();
});



