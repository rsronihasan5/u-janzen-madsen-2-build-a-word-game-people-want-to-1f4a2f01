// tiles.js — tile elements on the board.
// One job: build a tile's DOM node and keep its look in sync with the
// model (position, picked state, Lex intent marker, hint glow).

import { LANE_COLORS, LANE_H, TILE_W, TILE_H } from './state.js';

/** Top offset of a tile inside its own lane track (tracks are per-lane). */
const TRACK_TOP = (LANE_H - TILE_H) / 2;

export function createTileEl(tile, onPick) {
  const el = document.createElement('button');
  el.className = 'tile';
  el.type = 'button';
  el.dataset.tileId = String(tile.id);
  el.style.setProperty('--lane', LANE_COLORS[tile.lane]);
  el.addEventListener('click', () => onPick(tile.id));
  updateTileEl(el, tile);
  return el;
}

export function updateTileEl(el, tile) {
  el.style.left = tile.x + 'px';
  el.style.top = TRACK_TOP + 'px';
  el.style.width = TILE_W + 'px';
  el.style.height = TILE_H + 'px';
  const letter = tile.wild ? '★' : tile.letter;
  const bonus = tile.lane === 0 ? '×2' : tile.lane === 1 ? '+1' : '';
  el.innerHTML =
    '<span class="tile-letter">' + letter + '</span>' +
    (bonus ? '<span class="tile-bonus">' + bonus + '</span>' : '') +
    (tile.lexTarget ? '<span class="tile-lex">LEX ▶</span>' : '');
  el.classList.toggle('picked', !!tile.picked);
  el.classList.toggle('lex-target', !!tile.lexTarget);
  el.classList.toggle('wild', !!tile.wild);
  el.setAttribute(
    'aria-label',
    (tile.wild ? 'Wild tile' : 'Letter ' + tile.letter) +
      ', lane ' + (tile.lane + 1) +
      (tile.lexTarget ? ', Lex is aiming at this tile' : ''),
  );
}

/** Mark a set of tiles as the Hint glow. */
export function setHintGlow(state, tileIds) {
  state.hintTiles = tileIds;
  for (const id of state.tiles.map((t) => t.id)) {
    const el = document.querySelector('[data-tile-id="' + id + '"]');
    if (el) el.classList.toggle('hint', tileIds.includes(id));
  }
}
