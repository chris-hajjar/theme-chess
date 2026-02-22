// Stockfish Web Worker wrapper with UCI protocol

let worker = null;
let resolveMove = null;
let isReady = false;
let readyResolve = null;

export function initEngine() {
  return new Promise((resolve, reject) => {
    try {
      worker = new Worker('lib/stockfish-18-lite-single.js');
    } catch (e) {
      reject(new Error('Failed to load Stockfish worker: ' + e.message));
      return;
    }

    readyResolve = resolve;

    worker.onmessage = (e) => {
      const line = typeof e.data === 'string' ? e.data : '';
      handleMessage(line);
    };

    worker.onerror = (e) => {
      reject(new Error('Stockfish worker error: ' + e.message));
    };

    // Start UCI initialization
    send('uci');
  });
}

function send(cmd) {
  if (worker) worker.postMessage(cmd);
}

function handleMessage(line) {
  if (line === 'uciok') {
    send('isready');
  } else if (line === 'readyok') {
    isReady = true;
    if (readyResolve) {
      readyResolve();
      readyResolve = null;
    }
  } else if (line.startsWith('bestmove')) {
    const parts = line.split(' ');
    const move = parts[1];
    if (resolveMove) {
      resolveMove(move);
      resolveMove = null;
    }
  }
}

export function configureSkill(elo) {
  // Map ELO (400-2800) to Skill Level (0-20)
  const skillLevel = Math.round(((elo - 400) / 2400) * 20);
  send('setoption name Skill Level value ' + skillLevel);
}

function getMoveTime(elo) {
  // Exponential curve: 50ms at ELO 400, ~2000ms at ELO 2800
  return Math.round(50 * Math.pow(40, (elo - 400) / 2400));
}

export function getBestMove(fen, elo) {
  return new Promise((resolve) => {
    resolveMove = resolve;
    const moveTime = getMoveTime(elo);
    send('position fen ' + fen);
    send('go movetime ' + moveTime);
  });
}

export function stopEngine() {
  if (worker) {
    send('stop');
    send('quit');
    worker.terminate();
    worker = null;
    isReady = false;
  }
}

export function newGame() {
  send('ucinewgame');
  send('isready');
}
