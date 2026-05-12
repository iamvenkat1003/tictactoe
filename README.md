# Tic-Tac-Toe

A polished two-player Tic-Tac-Toe game built with vanilla JavaScript and Vite.

## Features

- Local two-player gameplay
- Human vs AI mode
- Easy, medium, and hard AI difficulty
- Turn indicator
- Win and draw detection
- Winning-cell highlight
- Score tracking for X, O, and draws
- Responsive layout for desktop and mobile

## Architecture

```text
index.html
src/
  game.js      Pure game state and rules
  ai.js        AI move selection, including minimax
  main.js      DOM rendering and event handling
  styles.css   Responsive visual design
```

The game rules live in `src/game.js`, separate from the DOM code. This keeps the core logic predictable and easy to test or reuse.
The hard AI uses a from-scratch minimax search, so it is unbeatable with perfect play.

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.
