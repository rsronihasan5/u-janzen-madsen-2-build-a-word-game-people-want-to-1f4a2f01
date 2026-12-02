// shop.js — the coin shop.
// One job: the three shop items, their prices, and what buying one does.
// Words earn coins; coins buy tools. Prices are shown on screen.

import { spawnTile } from './lanes.js';
import { drawLetter } from './letters.js';

export const SHOP_ITEMS = [
  {
    id: 'wild',
    name: 'Wild Tile ★',
    price: 12,
    blurb: 'A ★ tile joins your tray. It counts as any letter.',
  },
  {
    id: 'freeze',
    name: 'Freeze Drift ❄',
    price: 8,
    blurb: 'Tiles stop drifting for 8 seconds. Grab at leisure.',
  },
  {
    id: 'shuffle',
    name: 'Shuffle Lanes ⟳',
    price: 6,
    blurb: 'Every loose tile gets a fresh letter and a new spot.',
  },
];

export function canAfford(state, item) {
  return state.coins >= item.price;
}

/** Buy an item. Returns {ok, message} — the message goes to the log. */
export function buyItem(state, itemId) {
  const item = SHOP_ITEMS.find((i) => i.id === itemId);
  if (!item) return { ok: false, message: 'No such item.' };
  if (!canAfford(state, item)) {
    return { ok: false, message: 'Not enough coins for ' + item.name + ' (' + item.price + 'c).' };
  }
  state.coins -= item.price;
  if (itemId === 'wild') {
    if (state.tray.length >= 8) {
      state.coins += item.price;
      return { ok: false, message: 'Tray is full — no room for the ★.' };
    }
    const tile = spawnTile(state, 2, 360);
    tile.wild = true;
    tile.letter = '★';
    tile.picked = true;
    state.tray.push(tile.id);
    state.wildsOwned += 1;
    return { ok: true, message: 'Wild ★ bought — it is in your tray.' };
  }
  if (itemId === 'freeze') {
    state.freezeUntil = state.elapsed + 8000;
    return { ok: true, message: 'Drift frozen for 8 seconds.' };
  }
  if (itemId === 'shuffle') {
    for (const tile of state.tiles) {
      if (!tile.picked && !tile.wild) {
        tile.letter = drawLetter(state.rng);
        tile.x = 20 + state.rng() * 500;
      }
    }
    state.shuffleCount += 1;
    return { ok: true, message: 'Lanes shuffled — fresh letters everywhere.' };
  }
  return { ok: false, message: 'Unknown item.' };
}
