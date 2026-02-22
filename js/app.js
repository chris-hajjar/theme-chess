// Entry point: wires all modules together

import { appState, State } from './state.js';
import { initMenu, resetMenu } from './menu.js';
import * as game from './game.js';
import * as stockfish from './stockfish.js';
import { showScreen, showOverlay, hideOverlay } from './ui.js';
import { setOnThemeChange } from './themes.js';

let engineLoaded = false;

function init() {
  // Menu setup
  initMenu(handleStartGame);

  // Pause controls
  document.getElementById('btn-pause').addEventListener('click', () => {
    game.pauseGame();
  });

  document.getElementById('btn-resume').addEventListener('click', () => {
    game.resumeGame();
  });

  document.getElementById('btn-quit-to-menu').addEventListener('click', () => {
    game.quitToMenu();
    goToMenu();
  });

  // Game over controls
  document.getElementById('btn-new-game').addEventListener('click', () => {
    hideOverlay('gameover-overlay');
    game.startGame();
    appState.transition(State.PLAYING);
  });

  document.getElementById('btn-gameover-menu').addEventListener('click', () => {
    game.quitToMenu();
    goToMenu();
  });

  // Re-render board when theme changes mid-game
  setOnThemeChange(() => {
    game.refreshBoard();
  });

  // State change listener
  appState.on('stateChange', ({ from, to }) => {
    if (to === State.MENU) {
      showScreen('menu-screen');
    } else if (to === State.PLAYING) {
      showScreen('game-screen');
    }
  });
}

async function handleStartGame() {
  // Load Stockfish if needed for bot mode
  if (appState.isBotMode() && !engineLoaded) {
    showOverlay('loading-overlay');
    try {
      await stockfish.initEngine();
      engineLoaded = true;
    } catch (err) {
      console.error('Failed to load engine:', err);
      hideOverlay('loading-overlay');
      alert('Failed to load chess engine. Bot mode unavailable.');
      return;
    }
    hideOverlay('loading-overlay');
  }

  appState.transition(State.PLAYING);
  showScreen('game-screen');
  game.startGame();
}

function goToMenu() {
  resetMenu();
  appState.transition(State.MENU);
  showScreen('menu-screen');
}

// Start the app
init();
