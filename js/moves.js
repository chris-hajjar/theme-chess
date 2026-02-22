// Click-to-select / click-to-move interaction

import * as board from './board.js';
import { promptPromotion } from './ui.js';
import { appState } from './state.js';

let chess = null;
let selectedSquare = null;
let validMoves = [];
let inputEnabled = true;
let onMoveExecuted = null;
let lastMoveRef = null;

export function initMoves(chessInstance, moveCallback) {
  chess = chessInstance;
  onMoveExecuted = moveCallback;
  selectedSquare = null;
  validMoves = [];
  inputEnabled = true;
  lastMoveRef = null;
}

export function setInputEnabled(enabled) {
  inputEnabled = enabled;
  if (!enabled) {
    deselect();
  }
}

export function setLastMove(from, to) {
  lastMoveRef = { from, to };
}

export function handleSquareClick(squareName) {
  if (!inputEnabled) return;

  const piece = chess.get(squareName);
  const turn = chess.turn();

  // If a piece is selected
  if (selectedSquare) {
    // Check if clicking a valid move target
    const move = validMoves.find(m => m.to === squareName);
    if (move) {
      executeMove(move);
      return;
    }

    // Clicking another friendly piece -> reselect
    if (piece && piece.color === turn) {
      selectSquare(squareName);
      return;
    }

    // Click elsewhere -> deselect
    deselect();
    return;
  }

  // No selection yet - select a friendly piece
  // In bot mode, only allow selecting player's own color
  if (piece && piece.color === turn) {
    if (appState.isBotMode() && turn !== appState.playerColor) return;
    selectSquare(squareName);
  }
}

function refreshHighlights() {
  board.clearHighlights();
  if (lastMoveRef) {
    board.highlightLastMove(lastMoveRef.from, lastMoveRef.to);
  }
  board.highlightCheck(chess);
}

function selectSquare(squareName) {
  refreshHighlights();

  selectedSquare = squareName;
  validMoves = chess.moves({ square: squareName, verbose: true });

  board.highlightSelected(squareName);
  board.highlightValidMoves(validMoves, chess);
}

function deselect() {
  refreshHighlights();
  selectedSquare = null;
  validMoves = [];
}

async function executeMove(move) {
  // Check for promotion
  if (move.flags.includes('p')) {
    inputEnabled = false;
    const promotion = await promptPromotion(chess.turn());
    inputEnabled = true;
    move.promotion = promotion;
  }

  const result = chess.move({
    from: move.from,
    to: move.to,
    promotion: move.promotion || undefined,
  });

  selectedSquare = null;
  validMoves = [];

  if (result && onMoveExecuted) {
    onMoveExecuted(result);
  }
}
