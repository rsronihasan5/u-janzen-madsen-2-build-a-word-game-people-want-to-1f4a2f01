// rival.js — Lex, the telegraphed rival.
// One job: Lex's visible intent and Lex's scoring.
// Every few seconds Lex aims at one tile, showing a red marker for
// 2.5 s before taking it. If the player grabs that tile first, Lex is
// denied. Lex banks a word every 4 stolen letters.

import { letterValue } from './letters.js';
import { tileAt } from './lanes.js';

const AIM_MS = 2500;
const BETWEEN_MS = 7000;
const BANK_EVERY = 4;

export function lexTick(state, dtMs) {
  if (state.screen !== 'play') return null;
  state.lexTimer -= dtMs;
  if (state.lexAimMs > 0) {
    state.lexAimMs -= dtMs;
    if (state.lexAimMs <= 0) {
      return lexTake(state);
    }
    return null;
  }
  if (state.lexTimer <= 0) {
    return lexAim(state);
  }
  return null;
}

function lexAim(state) {
  const free = state.tiles.filter((t) => !t.picked && !t.wild);
  if (free.length === 0) {
    state.lexTimer = 1500;
    return null;
  }
  const tile = free[Math.floor(state.rng() * free.length)];
  tile.lexTarget = true;
  state.lexTargetId = tile.id;
  state.lexAimMs = AIM_MS;
  return { type: 'aim', tile };
}

function lexTake(state) {
  const tile = tileAt(state, state.lexTargetId);
  state.lexTargetId = null;
  state.lexTimer = BETWEEN_MS;
  if (!tile || tile.picked) {
    // Player took it first (or it rolled off): Lex is denied.
    return { type: 'denied' };
  }
  tile.lexTarget = false;
  const value = letterValue(tile.letter);
  state.lexScore += value;
  state.lexLetters.push(tile.letter);
  state.tiles = state.tiles.filter((t) => t.id !== tile.id);
  let banked = 0;
  if (state.lexLetters.length >= BANK_EVERY) {
    const word = state.lexLetters.slice(0, BANK_EVERY).join('');
    banked = BANK_EVERY * BANK_EVERY;
    state.lexScore += banked;
    state.lexLetters = state.lexLetters.slice(BANK_EVERY);
    return { type: 'bank', tile, value, word, banked };
  }
  return { type: 'take', tile, value };
}

/** The player grabbed Lex's aimed tile first: deny Lex, pay the player. */
export function lexDenied(state) {
  state.lexAimMs = 0;
  state.lexTargetId = null;
  state.lexTimer = BETWEEN_MS;
  state.score += 5;
  state.scoreEarnedToday += 5;
  state.coins += 2;
}
