const cells = Array.from(document.querySelectorAll(".cell"));
const statusText = document.getElementById("status-text");
const resetBtn = document.getElementById("reset-btn");

const WINNING_COMBOS = [
  [0, 1, 2], // row
  [3, 4, 5], // row
  [6, 7, 8], // row
  [0, 3, 6], // column
  [1, 4, 7], // column
  [2, 5, 8], // column
  [0, 4, 8], // diagonal
  [2, 4, 6], // diagonal
];

const tiles = Array(9).fill(null);
let gameOver = false;
let currentPlayer = "X";

function checkWinnings(tiles) {
  for (const [a, b, c] of WINNING_COMBOS) {
    if (tiles[a] && tiles[a] === tiles[b] && tiles[b] === tiles[c]) {
      gameOver = true;
      cells.forEach(cell => (cell.disabled = true));
      return [tiles[a], a, b, c];
    }
  };

  if (tiles.every(tile => tile !== null)) {
    gameOver = true;
    return "draw";
  }
}

function updateTiles(index, player, cell, tiles) {
  cell.textContent = player;
  cell.classList.add(player.toLowerCase());
  cell.disabled = true;
  tiles[index] = player;
}

cells.forEach(cell => {
  cell.addEventListener("click", () => {
    const position = parseInt(cell.dataset.index, 10);

    let winningIndices = [];
    let winner = "";

    updateTiles(position, currentPlayer, cell, tiles);
    const winOrDraw = checkWinnings(tiles);

    if (Array.isArray(winOrDraw) && winOrDraw.length === 4) {
      [winner, ...winningIndices] = winOrDraw;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    if (winOrDraw === "draw") {
      statusText.textContent = "It's a draw!";
    } else if (winningIndices.length) {
      statusText.textContent =
        winner === "X" ? "Player 1 (X) wins! 🎉" : "Player 2 (O) wins! 🎉";
    } else {
      statusText.textContent = `Player ${currentPlayer === "X" ? 1 : 2} (${currentPlayer}) turn`;
    }

    winningIndices.forEach(i => {
      cells[i].classList.add("win");
    });
  });
});

resetBtn.addEventListener("click", () => {
  cells.forEach(cell => {
    cell.classList.remove("win", "x", "o");
    cell.textContent = "";
    cell.disabled = false;
  });

  tiles.fill(null);
  gameOver = false;
  currentPlayer = "X";
  statusText.textContent = "Player 1 (X) turn";
});
