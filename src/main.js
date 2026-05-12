import { AI_DIFFICULTIES, chooseAiMove, GAME_MODES } from "./ai.js";
import { applyMove, createInitialState, getStatusMessage } from "./game.js";
import "./styles.css";

const boardElement = document.querySelector("#board");
const statusElement = document.querySelector("#status");
const newRoundButton = document.querySelector("#new-round");
const resetScoreButton = document.querySelector("#reset-score");
const gameModeSelect = document.querySelector("#game-mode");
const aiDifficultySelect = document.querySelector("#ai-difficulty");
const scoreElements = {
  X: document.querySelector("#score-x"),
  O: document.querySelector("#score-o"),
  draws: document.querySelector("#score-draws")
};

let gameState = createInitialState();
let score = {
  X: 0,
  O: 0,
  draws: 0
};
let gameMode = GAME_MODES.HUMAN;
let aiDifficulty = AI_DIFFICULTIES.HARD;
let aiMoveTimer = null;

function isAiTurn() {
  return gameMode === GAME_MODES.AI && gameState.currentPlayer === "O" && !gameState.winner && !gameState.isDraw;
}

function renderBoard() {
  boardElement.innerHTML = "";

  gameState.board.forEach((cell, index) => {
    const button = document.createElement("button");
    const isWinningCell = gameState.winningLine.includes(index);

    button.type = "button";
    button.className = "cell";
    button.dataset.index = String(index);
    button.textContent = cell;
    button.setAttribute("role", "gridcell");
    button.setAttribute("aria-label", cell ? `Cell ${index + 1}, ${cell}` : `Cell ${index + 1}, empty`);
    button.disabled = Boolean(cell || gameState.winner || gameState.isDraw || isAiTurn());

    if (cell) {
      button.classList.add(`is-${cell.toLowerCase()}`);
    }

    if (isWinningCell) {
      button.classList.add("is-winning");
    }

    boardElement.append(button);
  });
}

function renderStatus() {
  statusElement.textContent = isAiTurn() ? "AI is thinking" : getStatusMessage(gameState);
  statusElement.dataset.state = gameState.winner ? "win" : gameState.isDraw ? "draw" : "playing";
}

function renderScore() {
  scoreElements.X.textContent = score.X;
  scoreElements.O.textContent = score.O;
  scoreElements.draws.textContent = score.draws;
}

function render() {
  renderBoard();
  renderStatus();
  renderScore();
}

function recordRoundResult(previousState, nextState) {
  if (previousState.winner || previousState.isDraw) {
    return;
  }

  if (nextState.winner) {
    score[nextState.winner] += 1;
  }

  if (nextState.isDraw) {
    score.draws += 1;
  }
}

function handleCellClick(event) {
  if (isAiTurn()) {
    return;
  }

  const cell = event.target.closest(".cell");

  if (!cell) {
    return;
  }

  const previousState = gameState;
  gameState = applyMove(gameState, Number(cell.dataset.index));
  recordRoundResult(previousState, gameState);
  render();
  scheduleAiMove();
}

function startNewRound() {
  cancelAiMove();
  gameState = createInitialState();
  render();
  scheduleAiMove();
}

function resetScore() {
  score = {
    X: 0,
    O: 0,
    draws: 0
  };
  startNewRound();
}

function scheduleAiMove() {
  cancelAiMove();

  if (!isAiTurn()) {
    return;
  }

  aiMoveTimer = window.setTimeout(() => {
    const move = chooseAiMove(gameState, aiDifficulty);

    if (move === null) {
      return;
    }

    const previousState = gameState;
    gameState = applyMove(gameState, move);
    recordRoundResult(previousState, gameState);
    render();
  }, 450);
}

function cancelAiMove() {
  if (aiMoveTimer !== null) {
    window.clearTimeout(aiMoveTimer);
    aiMoveTimer = null;
  }
}

function handleModeChange(event) {
  gameMode = event.target.value;
  aiDifficultySelect.disabled = gameMode !== GAME_MODES.AI;
  startNewRound();
}

function handleDifficultyChange(event) {
  aiDifficulty = event.target.value;
  startNewRound();
}

boardElement.addEventListener("click", handleCellClick);
newRoundButton.addEventListener("click", startNewRound);
resetScoreButton.addEventListener("click", resetScore);
gameModeSelect.addEventListener("change", handleModeChange);
aiDifficultySelect.addEventListener("change", handleDifficultyChange);

aiDifficultySelect.disabled = gameMode !== GAME_MODES.AI;

render();
