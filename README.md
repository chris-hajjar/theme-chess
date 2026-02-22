# Theme Chess

A browser-based chess game with 5 visual themes, each featuring unique piece artwork.

## Themes

- **Classic** - Cburnett SVG pieces on a clean blue board
- **Pirate** - Orange & red pieces with warm brown tones
- **Pixel** - 16x32 pixel art pieces with retro green styling
- **Medieval** - Gray stone-style pieces on earthy tones
- **Marble** - Black & white outlined pieces on an elegant light board

## Features

- Play vs human (local) or vs Stockfish bot (adjustable 400-2800 ELO)
- Choose to play as white or black
- Switch themes mid-game with instant re-rendering
- Move highlights, check indicators, and captured piece tracking
- Promotion picker and full move history

## Tech Stack

- Vanilla HTML/CSS/JS (ES modules)
- [chess.js](https://github.com/jhlywa/chess.js) v0.10.3 for move validation
- [Stockfish](https://stockfishchess.org/) 18 lite (single-threaded WASM) for the bot

## Running Locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000
