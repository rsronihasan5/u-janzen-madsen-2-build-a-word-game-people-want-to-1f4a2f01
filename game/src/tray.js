// tray.js — the word tray under the board.
// One job: pick tiles into the tray, undo the last pick, read the word
// the tray spells, and clear the tray after a submit.

import { TRAY_MAX } from './state.js';
import { tileAt } from './lanes.js';
import { isWord, findWordFromLetters } from './words.js';

/** Pick a tile into the tray. Returns 'ok' | 'full' | 'gone'. */
export function pickTile(state, tileId) {
  const tile = tileAt(state, tileId);
  if (!tile || tile.picked) return 'gone';
  if (state.tray.length >= TRAY_MAX) return 'full';
  tile.picked = true;
  state.tray.push(tile.id);
  return 'ok';
}

/** Undo the last pick: the tile goes back to its lane. */
export function undoPick(state) {
  const id = state.tray.pop();
  if (id === undefined) return null;
  const tile = tileAt(state, id);
  if (tile) tile.picked = false;
  return tile;
}

/** The letters currently in the tray, in pick order. */
export function trayLetters(state) {
  return state.tray.map((id) => {
    const t = tileAt(state, id);
    return t ? (t.wild ? '★' : t.letter) : '?';
  });
}

export function trayWord(state) {
  return trayLetters(state).join('');
}

/** Clear the tray after a submit; picked tiles leave the board. */
export function clearTray(state, keepTiles = false) {
  const used = state.tray.slice();
  state.tray = [];
  if (!keepTiles) {
    state.tiles = state.tiles.filter((t) => !used.includes(t.id));
  } else {
    for (const id of used) {
      const t = tileAt(state, id);
      if (t) t.picked = false;
    }
  }
  return used;
}

/**
 * Validate the tray as a word. A wild ★ may stand for any letter:
 * try every substitution and take the first real word found.
 * Returns { word } on success, or { error } on failure.
 */
export function validateTray(state) {
  const letters = trayLetters(state);
  if (letters.length < 3) return { error: 'Too short — words need 3+ letters.' };
  const wildCount = letters.filter((l) => l === '★').length;
  if (wildCount === 0) {
    const word = letters.join('');
    return isWord(word)
      ? { word }
      : { error: '"' + word + '" is not in the word list.' };
  }
  // With a wild tile, find any letter that completes a real word.
  const plain = letters.map((l) => (l === '★' ? '' : l));
  for (let code = 65; code <= 90; code++) {
    const ch = String.fromCharCode(code);
    const candidate = plain.map((l) => l || ch).join('');
    if (isWord(candidate)) return { word: candidate, wildAs: ch };
  }
  return { error: 'No word fits with the ★ wild tile.' };
}

/** Find a playable word among the unpicked board tiles (for Hint). */
export function hintWord(state) {
  const free = state.tiles.filter((t) => !t.picked);
  const letters = free.map((t) => t.letter);
  const wilds = free.filter((t) => t.wild).length;
  return findWordFromLetters(letters, wilds);
}
