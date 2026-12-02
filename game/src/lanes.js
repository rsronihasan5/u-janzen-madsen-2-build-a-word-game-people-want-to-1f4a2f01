// lanes.js — the five lanes and the tiles drifting along them.
// One job: spawn tiles, drift them left to right, and retire tiles that
// roll off the right edge. Pure model: no DOM here.

import { BOARD_W, TILE_W, daySpeed } from './state.js';
import { drawLetter } from './letters.js';

let nextTileId = 1;

export function spawnTile(state, lane, x = null) {
  const tile = {
    id: nextTileId++,
    letter: drawLetter(state.rng),
    lane,
    x: x === null ? -TILE_W : x,
    picked: false,
    lexTarget: false,
    wild: false,
  };
  state.tiles.push(tile);
  return tile;
}

/** Fill the board with a staggered spread of tiles so day 1 is playable at once. */
export function seedBoard(state, count = 10) {
  for (let i = 0; i < count; i++) {
    const lane = i % 5;
    const x = 30 + Math.floor(i / 5) * 260 + Math.floor(state.rng() * 90);
    spawnTile(state, lane, Math.min(x, BOARD_W - TILE_W - 8));
  }
}

/** Spawn one tile on a random lane that has room at its left edge. */
export function spawnTick(state) {
  const lane = Math.floor(state.rng() * 5);
  const crowded = state.tiles.some(
    (t) => t.lane === lane && !t.picked && t.x < TILE_W + 14,
  );
  if (!crowded) spawnTile(state, lane);
}

/** Move unpicked tiles right; drop ones that rolled off the board. */
export function driftTiles(state, dtMs) {
  if (state.freezeUntil > state.elapsed) return;
  const speed = daySpeed(state.day); // px per second
  const step = (speed * dtMs) / 1000;
  for (const tile of state.tiles) {
    if (!tile.picked) tile.x += step;
  }
  const before = state.tiles.length;
  state.tiles = state.tiles.filter((t) => t.picked || t.x < BOARD_W + 4);
}

export function tileAt(state, id) {
  return state.tiles.find((t) => t.id === id);
}
