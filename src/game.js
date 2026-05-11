export const PLAYERS = {
  X: "X",
  O: "O"
};

export const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

export function createInitialState() {
  return {
    board: Array(9).fill(""),
    currentPlayer: PLAYERS.X,
    winner: null,
    winningLine: [],
    isDraw: false
  };
}

export function applyMove(state, cellIndex) {
  if (!Number.isInteger(cellIndex) || cellIndex < 0 || cellIndex > 8) {
    return state;
  }

  if (state.board[cellIndex] || state.winner || state.isDraw) {
    return state;
  }

  const board = [...state.board];
  board[cellIndex] = state.currentPlayer;

  const winningLine = findWinningLine(board);
  const winner = winningLine.length > 0 ? state.currentPlayer : null;
  const isDraw = !winner && board.every(Boolean);

  return {
    board,
    currentPlayer: winner || isDraw ? state.currentPlayer : nextPlayer(state.currentPlayer),
    winner,
    winningLine,
    isDraw
  };
}

export function nextPlayer(player) {
  return player === PLAYERS.X ? PLAYERS.O : PLAYERS.X;
}

export function findWinningLine(board) {
  return (
    WINNING_LINES.find(([a, b, c]) => {
      return board[a] && board[a] === board[b] && board[a] === board[c];
    }) ?? []
  );
}

export function getStatusMessage(state) {
  if (state.winner) {
    return `Player ${state.winner} wins`;
  }

  if (state.isDraw) {
    return "Round ends in a draw";
  }

  return `Player ${state.currentPlayer}'s turn`;
}
