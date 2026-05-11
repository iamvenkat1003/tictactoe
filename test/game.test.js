import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyMove, createInitialState } from "../src/game.js";

function playMoves(moves) {
  return moves.reduce((state, move) => applyMove(state, move), createInitialState());
}

describe("game rules", () => {
  it("detects a winning line", () => {
    const state = playMoves([0, 3, 1, 4, 2]);

    assert.equal(state.winner, "X");
    assert.deepEqual(state.winningLine, [0, 1, 2]);
    assert.equal(state.isDraw, false);
  });

  it("detects a draw", () => {
    const state = playMoves([0, 1, 2, 4, 3, 5, 7, 6, 8]);

    assert.equal(state.winner, null);
    assert.deepEqual(state.winningLine, []);
    assert.equal(state.isDraw, true);
  });

  it("ignores invalid and occupied cells", () => {
    const firstMove = applyMove(createInitialState(), 0);
    const repeatedMove = applyMove(firstMove, 0);
    const invalidMove = applyMove(firstMove, 12);

    assert.equal(firstMove.board[0], "X");
    assert.deepEqual(repeatedMove, firstMove);
    assert.deepEqual(invalidMove, firstMove);
  });
});
