import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { AI_DIFFICULTIES, chooseAiMove } from "../src/ai.js";

describe("AI move selection", () => {
  it("takes an immediate winning move on medium", () => {
    const state = {
      board: ["X", "X", "", "O", "O", "", "", "", ""],
      currentPlayer: "O",
      winner: null,
      winningLine: [],
      isDraw: false
    };

    assert.equal(chooseAiMove(state, AI_DIFFICULTIES.MEDIUM), 5);
  });

  it("blocks an immediate human win on medium", () => {
    const state = {
      board: ["X", "X", "", "O", "", "", "", "", "O"],
      currentPlayer: "O",
      winner: null,
      winningLine: [],
      isDraw: false
    };

    assert.equal(chooseAiMove(state, AI_DIFFICULTIES.MEDIUM), 2);
  });

  it("chooses a drawing response with hard minimax", () => {
    const state = {
      board: ["X", "", "", "", "", "", "", "", ""],
      currentPlayer: "O",
      winner: null,
      winningLine: [],
      isDraw: false
    };

    assert.equal(chooseAiMove(state, AI_DIFFICULTIES.HARD), 4);
  });
});
