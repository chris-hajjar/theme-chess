// Theme definitions and application logic

const THEMES = {
  classic: {
    id: 'classic',
    name: 'Classic',
    font: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    monoFont: "'Courier New', monospace",
    pieceSet: { path: 'assets/pieces/classic', ext: 'svg' },
    cssVars: {
      '--bg-primary': '#1a1a2e',
      '--bg-secondary': '#16213e',
      '--bg-tertiary': '#0f3460',
      '--text-primary': '#e0e0e0',
      '--text-secondary': '#a0a0a0',
      '--accent': '#e94560',
      '--accent-hover': '#ff6b81',
      '--square-light': '#b7c0d8',
      '--square-dark': '#5a6a8a',
      '--highlight-selected': 'rgba(255, 255, 0, 0.4)',
      '--highlight-move': 'rgba(0, 0, 0, 0.25)',
      '--highlight-capture': 'rgba(233, 69, 96, 0.5)',
      '--highlight-lastmove': 'rgba(155, 199, 0, 0.3)',
      '--highlight-check': 'rgba(255, 0, 0, 0.6)',
      '--overlay-bg': 'rgba(0, 0, 0, 0.75)',
    },
    titleGradient: 'linear-gradient(135deg, #e94560, #ff9a9e)',
    borderRadius: '8px',
    boardBorder: '3px solid #0f3460',
  },

  pirate: {
    id: 'pirate',
    name: 'Pirate',
    font: "'Pirata One', cursive",
    monoFont: "'Share Tech Mono', monospace",
    pieceSet: { path: 'assets/pieces/pirate', ext: 'png' },
    cssVars: {
      '--bg-primary': '#1a0f0a',
      '--bg-secondary': '#2a1a10',
      '--bg-tertiary': '#4a3020',
      '--text-primary': '#d4a96a',
      '--text-secondary': '#8a6a3a',
      '--accent': '#c8922a',
      '--accent-hover': '#e8b24a',
      '--square-light': '#c4a46c',
      '--square-dark': '#6b4226',
      '--highlight-selected': 'rgba(200, 146, 42, 0.5)',
      '--highlight-move': 'rgba(0, 0, 0, 0.3)',
      '--highlight-capture': 'rgba(200, 50, 50, 0.5)',
      '--highlight-lastmove': 'rgba(200, 146, 42, 0.25)',
      '--highlight-check': 'rgba(255, 0, 0, 0.6)',
      '--overlay-bg': 'rgba(10, 5, 0, 0.8)',
    },
    titleGradient: 'linear-gradient(135deg, #c8922a, #f0d080)',
    borderRadius: '8px',
    boardBorder: '3px solid #8a6a3a',
  },

  pixel: {
    id: 'pixel',
    name: 'Pixel',
    font: "'Press Start 2P', cursive",
    monoFont: "'Press Start 2P', monospace",
    pieceSet: { path: 'assets/pieces/pixel', ext: 'png' },
    cssVars: {
      '--bg-primary': '#0a0a1a',
      '--bg-secondary': '#14142a',
      '--bg-tertiary': '#1e1e3a',
      '--text-primary': '#33ff33',
      '--text-secondary': '#22aa22',
      '--accent': '#ff3388',
      '--accent-hover': '#ff66aa',
      '--square-light': '#55cc55',
      '--square-dark': '#227722',
      '--highlight-selected': 'rgba(255, 255, 0, 0.5)',
      '--highlight-move': 'rgba(0, 0, 0, 0.35)',
      '--highlight-capture': 'rgba(255, 51, 136, 0.5)',
      '--highlight-lastmove': 'rgba(51, 255, 51, 0.3)',
      '--highlight-check': 'rgba(255, 0, 0, 0.7)',
      '--overlay-bg': 'rgba(5, 5, 15, 0.85)',
    },
    titleGradient: 'linear-gradient(135deg, #ff3388, #33ff33)',
    borderRadius: '0px',
    boardBorder: '4px solid #33ff33',
  },

  medieval: {
    id: 'medieval',
    name: 'Medieval',
    font: "'MedievalSharp', cursive",
    monoFont: "'Courier New', monospace",
    pieceSet: { path: 'assets/pieces/medieval', ext: 'png' },
    cssVars: {
      '--bg-primary': '#2c1810',
      '--bg-secondary': '#3d2517',
      '--bg-tertiary': '#5a3a28',
      '--text-primary': '#e8d5b5',
      '--text-secondary': '#b89a6a',
      '--accent': '#8b1a1a',
      '--accent-hover': '#b33030',
      '--square-light': '#c8b896',
      '--square-dark': '#6a5a42',
      '--highlight-selected': 'rgba(139, 26, 26, 0.45)',
      '--highlight-move': 'rgba(0, 0, 0, 0.25)',
      '--highlight-capture': 'rgba(139, 26, 26, 0.5)',
      '--highlight-lastmove': 'rgba(200, 184, 150, 0.3)',
      '--highlight-check': 'rgba(255, 0, 0, 0.6)',
      '--overlay-bg': 'rgba(20, 10, 5, 0.8)',
    },
    titleGradient: 'linear-gradient(135deg, #8b1a1a, #e8d5b5)',
    borderRadius: '6px',
    boardBorder: '3px solid #5a3a28',
  },

  marble: {
    id: 'marble',
    name: 'Marble',
    font: "'Playfair Display', serif",
    monoFont: "'Courier New', monospace",
    pieceSet: { path: 'assets/pieces/marble', ext: 'png' },
    cssVars: {
      '--bg-primary': '#f0ece4',
      '--bg-secondary': '#e4ddd3',
      '--bg-tertiary': '#d4ccc0',
      '--text-primary': '#2a2a2a',
      '--text-secondary': '#6a6a6a',
      '--accent': '#b8860b',
      '--accent-hover': '#d4a017',
      '--square-light': '#f5f0e8',
      '--square-dark': '#8a8278',
      '--highlight-selected': 'rgba(184, 134, 11, 0.4)',
      '--highlight-move': 'rgba(0, 0, 0, 0.15)',
      '--highlight-capture': 'rgba(184, 134, 11, 0.5)',
      '--highlight-lastmove': 'rgba(184, 134, 11, 0.2)',
      '--highlight-check': 'rgba(200, 0, 0, 0.5)',
      '--overlay-bg': 'rgba(240, 236, 228, 0.85)',
    },
    titleGradient: 'linear-gradient(135deg, #b8860b, #2a2a2a)',
    borderRadius: '16px',
    boardBorder: '2px solid #d4ccc0',
  },
};

let currentThemeId = 'classic';
let themeChangeCallback = null;

export function getThemes() {
  return Object.values(THEMES);
}

export function getCurrentThemeId() {
  return currentThemeId;
}

export function applyTheme(themeId) {
  const theme = THEMES[themeId];
  if (!theme) return;

  currentThemeId = themeId;
  const root = document.documentElement;

  // Set all CSS variables
  for (const [key, value] of Object.entries(theme.cssVars)) {
    root.style.setProperty(key, value);
  }

  // Set font variables
  root.style.setProperty('--font-primary', theme.font);
  root.style.setProperty('--font-mono', theme.monoFont);

  // Set title gradient
  root.style.setProperty('--title-gradient', theme.titleGradient);

  // Set border radius and board border
  root.style.setProperty('--border-radius', theme.borderRadius);
  root.style.setProperty('--board-border', theme.boardBorder);

  // Set data-theme on body for CSS selectors
  document.body.setAttribute('data-theme', themeId);

  // Save to localStorage
  localStorage.setItem('chess-theme', themeId);

  // Notify listener
  if (themeChangeCallback) themeChangeCallback();
}

export function getCurrentPieceSet() {
  return THEMES[currentThemeId].pieceSet;
}

export function setOnThemeChange(cb) {
  themeChangeCallback = cb;
}

export function loadSavedTheme() {
  const saved = localStorage.getItem('chess-theme') || 'classic';
  applyTheme(saved);
  return saved;
}
