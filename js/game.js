// Game controller: turn loop, chess.js integration, game-over detection

import * as board from './board.js';
import * as moves from './moves.js';
import * as stockfish from './stockfish.js';
import { appState, State } from './state.js';
import { updateCaptured, updateMoveHistory, showOverlay, hideOverlay, showElement, hideElement } from './ui.js';

let chess = null;
let moveHistory = [];
let capturedByWhite = [];
let capturedByBlack = [];
let botThinking = false;

export function startGame() {
  chess = new Chess();
  moveHistory = [];
  capturedByWhite = [];
  capturedByBlack = [];
  botThinking = false;

  const flipBoard = appState.playerColor === 'b';
  board.initBoard((sq) => moves.handleSquareClick(sq), flipBoard);
  moves.initMoves(chess, onMoveExecuted);

  board.renderPosition(chess);
  board.clearHighlights();
  updateTurnIndicator();
  updateCaptured(capturedByWhite, capturedByBlack);
  updateMoveHistory(moveHistory);
  hideElement('engine-status');

  if (appState.isBotMode()) {
    stockfish.configureSkill(appState.elo);
    stockfish.newGame();
    // If player chose black, bot plays white first
    if (appState.playerColor === 'b') {
      doBotMove();
    }
  }
}

function onMoveExecuted(result) {
  // Track captured piece
  if (result.captured) {
    if (result.color === 'w') {
      capturedByWhite.push(result.captured);
    } else {
      capturedByBlack.push(result.captured);
    }
  }

  moveHistory.push(result.san);

  // Update display
  board.renderPosition(chess);
  board.clearHighlights();
  board.highlightLastMove(result.from, result.to);
  board.highlightCheck(chess);
  moves.setLastMove(result.from, result.to);
  updateTurnIndicator();
  updateCaptured(capturedByWhite, capturedByBlack);
  updateMoveHistory(moveHistory);

  // Check game over
  if (chess.game_over()) {
    handleGameOver();
    return;
  }

  // Bot's turn (bot plays the opposite of playerColor)
  const botColor = appState.playerColor === 'w' ? 'b' : 'w';
  if (appState.isBotMode() && chess.turn() === botColor) {
    doBotMove();
  }
}

async function doBotMove() {
  if (appState.current !== State.PLAYING) return;

  botThinking = true;
  moves.setInputEnabled(false);
  showElement('engine-status');

  try {
    const fen = chess.fen();
    const bestMove = await stockfish.getBestMove(fen, appState.elo);

    // Check if game is still active (user might have paused or quit)
    if (appState.current !== State.PLAYING || !chess) {
      botThinking = false;
      hideElement('engine-status');
      return;
    }

    if (bestMove && bestMove !== '(none)') {
      const from = bestMove.substring(0, 2);
      const to = bestMove.substring(2, 4);
      const promotion = bestMove.length > 4 ? bestMove[4] : undefined;

      const result = chess.move({ from, to, promotion });

      if (result) {
        if (result.captured) {
          if (result.color === 'w') {
            capturedByWhite.push(result.captured);
          } else {
            capturedByBlack.push(result.captured);
          }
        }

        moveHistory.push(result.san);

        board.renderPosition(chess);
        board.clearHighlights();
        board.highlightLastMove(result.from, result.to);
        board.highlightCheck(chess);
        moves.setLastMove(result.from, result.to);
        updateTurnIndicator();
        updateCaptured(capturedByWhite, capturedByBlack);
        updateMoveHistory(moveHistory);

        if (chess.game_over()) {
          handleGameOver();
          botThinking = false;
          hideElement('engine-status');
          return;
        }
      }
    }
  } catch (err) {
    console.error('Bot move error:', err);
  }

  botThinking = false;
  hideElement('engine-status');
  moves.setInputEnabled(true);
}

function handleGameOver() {
  moves.setInputEnabled(false);

  let title = 'Game Over';
  let message = '';

  if (chess.in_checkmate()) {
    const winner = chess.turn() === 'w' ? 'Black' : 'White';
    title = 'Checkmate!';
    message = winner + ' wins!';
  } else if (chess.in_stalemate()) {
    title = 'Stalemate';
    message = 'The game is a draw.';
  } else if (chess.in_threefold_repetition()) {
    title = 'Draw';
    message = 'Threefold repetition.';
  } else if (chess.insufficient_material()) {
    title = 'Draw';
    message = 'Insufficient material.';
  } else if (chess.in_draw()) {
    title = 'Draw';
    message = '50-move rule.';
  }

  document.getElementById('gameover-title').textContent = title;
  document.getElementById('gameover-message').textContent = message;

  appState.transition(State.GAME_OVER);
  showOverlay('gameover-overlay');
}

function updateTurnIndicator() {
  const indicator = document.getElementById('turn-indicator');
  if (chess.turn() === 'w') {
    indicator.textContent = 'White to move';
  } else {
    indicator.textContent = 'Black to move';
  }
}

export function pauseGame() {
  if (appState.current !== State.PLAYING) return;
  appState.transition(State.PAUSED);
  moves.setInputEnabled(false);
  showOverlay('pause-overlay');
}

export function resumeGame() {
  if (appState.current !== State.PAUSED) return;
  appState.transition(State.PLAYING);
  hideOverlay('pause-overlay');

  // Re-enable input only if it's not the bot's turn
  const botC = appState.playerColor === 'w' ? 'b' : 'w';
  if (!(appState.isBotMode() && chess.turn() === botC)) {
    moves.setInputEnabled(true);
  }
}

export function quitToMenu() {
  hideOverlay('pause-overlay');
  hideOverlay('gameover-overlay');
  moves.setInputEnabled(false);
  chess = null;
}

export function refreshBoard() {
  if (!chess) return;
  board.renderPosition(chess);
  updateCaptured(capturedByWhite, capturedByBlack);
}

export function isBotThinking() {
  return botThinking;
}
