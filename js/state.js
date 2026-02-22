// State machine: MENU -> PLAYING -> PAUSED -> PLAYING | GAME_OVER -> MENU

export const State = {
  MENU: 'menu',
  PLAYING: 'playing',
  PAUSED: 'paused',
  GAME_OVER: 'game_over',
};

export const Mode = {
  VS_BOT: 'vs_bot',
  VS_HUMAN: 'vs_human',
};

class AppState {
  constructor() {
    this.current = State.MENU;
    this.mode = null;
    this.elo = 1200;
    this.playerColor = 'w'; // 'w' or 'b'
    this._listeners = {};
  }

  on(event, fn) {
    if (!this._listeners[event]) this._listeners[event] = [];
    this._listeners[event].push(fn);
  }

  emit(event, data) {
    (this._listeners[event] || []).forEach(fn => fn(data));
  }

  transition(newState, data) {
    const prev = this.current;
    this.current = newState;
    this.emit('stateChange', { from: prev, to: newState, ...data });
  }

  setMode(mode) {
    this.mode = mode;
  }

  setElo(elo) {
    this.elo = elo;
  }

  setPlayerColor(color) {
    this.playerColor = color;
  }

  isBotMode() {
    return this.mode === Mode.VS_BOT;
  }
}

export const appState = new AppState();
