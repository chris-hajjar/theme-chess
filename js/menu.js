// Main menu UI: mode selection, ELO slider, theme picker

import { appState, Mode } from './state.js';
import { applyTheme, loadSavedTheme } from './themes.js';

let onStartGame = null;

export function initMenu(startGameCallback) {
  onStartGame = startGameCallback;

  const btnVsBot = document.getElementById('btn-vs-bot');
  const btnVsHuman = document.getElementById('btn-vs-human');
  const botOptions = document.getElementById('bot-options');
  const btnStartBot = document.getElementById('btn-start-bot');
  const eloSlider = document.getElementById('elo-slider');
  const eloValue = document.getElementById('elo-value');

  // Play vs Bot - show ELO options
  btnVsBot.addEventListener('click', () => {
    botOptions.classList.toggle('hidden');
  });

  // Play vs Human - start immediately
  btnVsHuman.addEventListener('click', () => {
    botOptions.classList.add('hidden');
    appState.setMode(Mode.VS_HUMAN);
    onStartGame();
  });

  // ELO slider
  eloSlider.addEventListener('input', () => {
    const val = eloSlider.value;
    eloValue.textContent = val + ' ELO';
    appState.setElo(parseInt(val));
  });

  // Start bot game
  btnStartBot.addEventListener('click', () => {
    appState.setMode(Mode.VS_BOT);
    appState.setElo(parseInt(eloSlider.value));
    onStartGame();
  });

  // Color selector
  const colorBtns = document.querySelectorAll('.color-btn');
  colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      colorBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      appState.setPlayerColor(btn.dataset.color);
    });
  });

  // Theme picker
  const savedTheme = loadSavedTheme();
  const themeBtns = document.querySelectorAll('.theme-btn');

  // Set initial active button from saved theme
  themeBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === savedTheme);
    btn.addEventListener('click', () => {
      themeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyTheme(btn.dataset.theme);
    });
  });
}

export function resetMenu() {
  const botOptions = document.getElementById('bot-options');
  botOptions.classList.add('hidden');
  // Reset color selector to white
  const colorBtns = document.querySelectorAll('.color-btn');
  colorBtns.forEach(b => b.classList.toggle('active', b.dataset.color === 'w'));
  appState.setPlayerColor('w');
}
