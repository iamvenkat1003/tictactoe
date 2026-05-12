import { findWinningLine, nextPlayer, PLAYERS } from "./game.js";

export const GAME_MODES = {
  HUMAN: "human",
  AI: "ai"
};

export const AI_DIFFICULTIES = {
  EASY: "easy",
  MEDIUM: "medium",
  HARD: "hard"
};

const MOVE_ORDER = [4, 0, 2, 6, 8, 1, 3, 5, 7];

export function chooseAiMove(state, difficulty = AI_DIFFICULTIES.HARD) {
  const aiPlayer = PLAYERS.O;
  const humanPlayer = PLAYERS.X;
  const availableMoves = getAvailableMoves(state.board);

  if (availableMoves.length === 0 || state.winner || state.isDraw) {
    return null;
  }

  if (difficulty === AI_DIFFICULTIES.EASY) {
    return randomMove(availableMoves);
  }

  if (difficulty === AI_DIFFICULTIES.MEDIUM) {
    return chooseMediumMove(state.board, aiPlayer, humanPlayer);
  }

  return chooseHardMove(state.board, aiPlayer, humanPlayer);
}

export function getAvailableMoves(board) {
  return MOVE_ORDER.filter((index) => !board[index]);
}

function chooseMediumMove(board, aiPlayer, humanPlayer) {
  return (
    findImmediateMove(board, aiPlayer) ??
    findImmediateMove(board, humanPlayer) ??
    randomMove(getAvailableMoves(board))
  );
}

function chooseHardMove(board, aiPlayer, humanPlayer) {
  let bestScore = -Infinity;
  let bestMove = null;

  for (const move of getAvailableMoves(board)) {
    const nextBoard = placeMove(board, move, aiPlayer);
    const score = minimax(nextBoard, humanPlayer, aiPlayer, humanPlayer, 1);

    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
}

function minimax(board, currentPlayer, aiPlayer, humanPlayer, depth) {
  const winner = getWinner(board);

  if (winner === aiPlayer) {
    return 10 - depth;
  }

  if (winner === humanPlayer) {
    return depth - 10;
  }

  if (getAvailableMoves(board).length === 0) {
    return 0;
  }

  const scores = getAvailableMoves(board).map((move) => {
    const nextBoard = placeMove(board, move, currentPlayer);
    return minimax(nextBoard, nextPlayer(currentPlayer), aiPlayer, humanPlayer, depth + 1);
  });

  return currentPlayer === aiPlayer ? Math.max(...scores) : Math.min(...scores);
}

function findImmediateMove(board, player) {
  return (
    getAvailableMoves(board).find((move) => {
      const nextBoard = placeMove(board, move, player);
      return getWinner(nextBoard) === player;
    }) ?? null
  );
}

function getWinner(board) {
  const winningLine = findWinningLine(board);
  return winningLine.length > 0 ? board[winningLine[0]] : null;
}

function placeMove(board, move, player) {
  const nextBoard = [...board];
  nextBoard[move] = player;
  return nextBoard;
}

function randomMove(moves) {
  return moves[Math.floor(Math.random() * moves.length)] ?? null;
}
