// Board rendering: 8x8 CSS grid with image pieces

import { getPieceImageUrl } from './ui.js';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

let boardEl;
let squares = {};
let onSquareClick = null;
let flipped = false;

export function initBoard(clickHandler, flip) {
  boardEl = document.getElementById('board');
  onSquareClick = clickHandler;
  flipped = !!flip;
  buildGrid();
}

function buildGrid() {
  boardEl.innerHTML = '';
  squares = {};

  const fileOrder = flipped ? [...FILES].reverse() : FILES;
  const rankOrder = flipped ? [...RANKS].reverse() : RANKS;

  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const sq = document.createElement('div');
      const name = fileOrder[f] + rankOrder[r];
      const isLight = (r + f) % 2 === 0;

      sq.className = `square ${isLight ? 'light' : 'dark'}`;
      sq.dataset.square = name;

      // Add coordinate labels
      if (r === 7) {
        const fileLabel = document.createElement('span');
        fileLabel.className = 'coord-file';
        fileLabel.textContent = fileOrder[f];
        sq.appendChild(fileLabel);
      }
      if (f === 0) {
        const rankLabel = document.createElement('span');
        rankLabel.className = 'coord-rank';
        rankLabel.textContent = rankOrder[r];
        sq.appendChild(rankLabel);
      }

      sq.addEventListener('click', () => {
        if (onSquareClick) onSquareClick(name);
      });

      boardEl.appendChild(sq);
      squares[name] = sq;
    }
  }
}

export function renderPosition(chess) {
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const name = FILES[f] + RANKS[r];
      const sq = squares[name];
      const piece = board[r][f];

      // Remove old piece image (keep coord labels)
      const oldPiece = sq.querySelector('.piece');
      if (oldPiece) oldPiece.remove();

      if (piece) {
        const img = document.createElement('img');
        img.className = 'piece';
        img.src = getPieceImageUrl(piece);
        img.draggable = false;
        sq.appendChild(img);
      }
    }
  }
}

export function clearHighlights() {
  Object.values(squares).forEach(sq => {
    sq.classList.remove('selected', 'valid-move', 'valid-capture', 'last-move', 'check');
  });
}

export function highlightSelected(squareName) {
  if (squares[squareName]) {
    squares[squareName].classList.add('selected');
  }
}

export function highlightValidMoves(moves, chess) {
  moves.forEach(move => {
    const sq = squares[move.to];
    if (!sq) return;
    // Check if move is a capture
    const target = chess.get(move.to);
    if (target || move.flags.includes('e')) {
      sq.classList.add('valid-capture');
    } else {
      sq.classList.add('valid-move');
    }
  });
}

export function highlightLastMove(from, to) {
  if (squares[from]) squares[from].classList.add('last-move');
  if (squares[to]) squares[to].classList.add('last-move');
}

export function highlightCheck(chess) {
  if (!chess.in_check()) return;
  const turn = chess.turn();
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const piece = board[r][f];
      if (piece && piece.type === 'k' && piece.color === turn) {
        const name = FILES[f] + RANKS[r];
        squares[name].classList.add('check');
        return;
      }
    }
  }
}
