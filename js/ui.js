// Shared UI utilities: piece images, promotion popup, overlay helpers

import { getCurrentPieceSet } from './themes.js';

export const PIECE_UNICODE = {
  wK: '\u2654', wQ: '\u2655', wR: '\u2656', wB: '\u2657', wN: '\u2658', wP: '\u2659',
  bK: '\u265A', bQ: '\u265B', bR: '\u265C', bB: '\u265D', bN: '\u265E', bP: '\u265F',
};

// Piece values for sorting captured pieces
export const PIECE_VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9 };

export function getPieceUnicode(piece) {
  if (!piece) return '';
  const key = (piece.color === 'w' ? 'w' : 'b') + piece.type.toUpperCase();
  return PIECE_UNICODE[key] || '';
}

export function getPieceImageUrl(piece) {
  if (!piece) return '';
  const key = (piece.color === 'w' ? 'w' : 'b') + piece.type.toUpperCase();
  const ps = getCurrentPieceSet();
  return `${ps.path}/${key}.${ps.ext}`;
}

export function pieceKeyToImageUrl(key) {
  const ps = getCurrentPieceSet();
  return `${ps.path}/${key}.${ps.ext}`;
}

export function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

export function showOverlay(id) {
  document.getElementById(id).classList.remove('hidden');
}

export function hideOverlay(id) {
  document.getElementById(id).classList.add('hidden');
}

export function showElement(id) {
  document.getElementById(id).classList.remove('hidden');
}

export function hideElement(id) {
  document.getElementById(id).classList.add('hidden');
}

// Show promotion picker and return a promise that resolves to the chosen piece
export function promptPromotion(color) {
  return new Promise(resolve => {
    const overlay = document.getElementById('promotion-overlay');
    const choices = document.getElementById('promotion-choices');
    choices.innerHTML = '';

    const pieces = ['q', 'r', 'b', 'n'];
    const prefix = color === 'w' ? 'w' : 'b';

    pieces.forEach(p => {
      const btn = document.createElement('div');
      btn.className = 'promotion-piece';
      const img = document.createElement('img');
      img.className = 'promotion-piece-img';
      img.src = pieceKeyToImageUrl(prefix + p.toUpperCase());
      img.draggable = false;
      btn.appendChild(img);
      btn.addEventListener('click', () => {
        hideOverlay('promotion-overlay');
        resolve(p);
      });
      choices.appendChild(btn);
    });

    showOverlay('promotion-overlay');
  });
}

// Update captured pieces display
export function updateCaptured(capturedByWhite, capturedByBlack) {
  const sortByValue = (a, b) => (PIECE_VALUE[b] || 0) - (PIECE_VALUE[a] || 0);

  // White's captures (black pieces captured by white) shown on left
  const whiteList = document.getElementById('captured-white-list');
  const wPieces = capturedByWhite.slice().sort(sortByValue);
  whiteList.innerHTML = '';
  wPieces.forEach(p => {
    const img = document.createElement('img');
    img.className = 'captured-piece-img';
    img.src = pieceKeyToImageUrl('b' + p.toUpperCase());
    img.draggable = false;
    whiteList.appendChild(img);
  });

  // Black's captures (white pieces captured by black) shown on right
  const blackList = document.getElementById('captured-black-list');
  const bPieces = capturedByBlack.slice().sort(sortByValue);
  blackList.innerHTML = '';
  bPieces.forEach(p => {
    const img = document.createElement('img');
    img.className = 'captured-piece-img';
    img.src = pieceKeyToImageUrl('w' + p.toUpperCase());
    img.draggable = false;
    blackList.appendChild(img);
  });
}

// Update move history display
export function updateMoveHistory(moves) {
  const list = document.getElementById('move-list');
  list.innerHTML = '';

  for (let i = 0; i < moves.length; i += 2) {
    const moveNum = Math.floor(i / 2) + 1;
    const row = document.createElement('div');
    row.className = 'move-row';

    const num = document.createElement('span');
    num.className = 'move-number';
    num.textContent = moveNum + '.';

    const white = document.createElement('span');
    white.className = 'move-white';
    white.textContent = moves[i] || '';

    const black = document.createElement('span');
    black.className = 'move-black';
    black.textContent = moves[i + 1] || '';

    row.appendChild(num);
    row.appendChild(white);
    row.appendChild(black);
    list.appendChild(row);
  }

  list.scrollTop = list.scrollHeight;
}
