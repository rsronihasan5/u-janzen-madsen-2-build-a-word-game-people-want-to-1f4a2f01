// render.js — everything the player sees.
// One job: build the board once, then keep the HUD, tiles, tray, shop,
// Lex panel and overlays in sync with state. No game rules here.

import { LANE_NAMES, LANE_COLORS, ROUND_SECONDS } from './state.js';
import { createTileEl, updateTileEl } from './tiles.js';
import { SHOP_ITEMS, canAfford } from './shop.js';
import { renderLogInto } from './log.js';
import { formatTime } from './rounds.js';

const $ = (id) => document.getElementById(id);
const tileEls = new Map(); // tile id -> element

export function buildBoard(onPick) {
  const board = $('board');
  board.innerHTML = '';
  for (let lane = 0; lane < 5; lane++) {
    const row = document.createElement('div');
    row.className = 'lane';
    const label = document.createElement('div');
    label.className = 'lane-label';
    label.style.background = LANE_COLORS[lane];
    const mult = lane === 0 ? '×2' : lane === 1 ? '+1' : '×1';
    label.innerHTML = '<span>' + LANE_NAMES[lane] + '</span><span class="mult">' + mult + '</span>';
    const track = document.createElement('div');
    track.className = 'lane-track';
    track.id = 'lane-' + lane;
    row.appendChild(label);
    row.appendChild(track);
    board.appendChild(row);
  }
  tileEls.clear();
  // Keep the pick callback for tiles created later.
  buildBoard.onPick = onPick;
}

export function buildShop(onBuy) {
  const wrap = $('shop-items');
  wrap.innerHTML = '';
  for (const item of SHOP_ITEMS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'shop-item';
    b.dataset.itemId = item.id;
    b.innerHTML =
      '<span class="si-price">' + item.price + 'c</span>' +
      '<span class="si-name">' + item.name + '</span>' +
      '<span class="si-blurb">' + item.blurb + '</span>';
    b.addEventListener('click', () => onBuy(item.id));
    wrap.appendChild(b);
  }
}

/** Sync tile elements with the model: create, move, remove. */
export function syncBoard(state) {
  const live = new Set();
  for (const tile of state.tiles) {
    live.add(tile.id);
    let el = tileEls.get(tile.id);
    if (!el) {
      el = createTileEl(tile, buildBoard.onPick);
      tileEls.set(tile.id, el);
      const track = $('lane-' + tile.lane);
      if (track) track.appendChild(el);
    }
    updateTileEl(el, tile);
    // A tile that changed lane (shuffle keeps lanes; wild spawns lane 2)
    // stays in its track; position is set by updateTileEl.
  }
  for (const [id, el] of [...tileEls]) {
    if (!live.has(id)) {
      el.remove();
      tileEls.delete(id);
    }
  }
}

export function syncTray(state) {
  const tray = $('tray');
  tray.innerHTML = '';
  if (state.tray.length === 0) {
    const span = document.createElement('span');
    span.className = 'tray-empty';
    span.textContent = 'Click tiles on the lanes — or type their letters.';
    tray.appendChild(span);
    return;
  }
  for (const id of state.tray) {
    const tile = state.tiles.find((t) => t.id === id);
    if (!tile) continue;
    const chip = document.createElement('span');
    chip.className = 'tray-chip' + (tile.wild ? ' wild' : '');
    chip.style.setProperty('--lane', LANE_COLORS[tile.lane]);
    chip.textContent = tile.wild ? '★' : tile.letter;
    tray.appendChild(chip);
  }
}

export function syncHud(state) {
  $('hud-day').textContent = String(state.day);
  $('hud-score').textContent = String(state.score);
  $('hud-coins').textContent = String(state.coins);
  $('hud-lex').textContent = String(state.lexScore);
  $('hud-time').textContent = formatTime(state.timeLeft);
  const fill = $('timer-fill');
  const frac = Math.max(0, state.timeLeft / ROUND_SECONDS);
  fill.style.width = Math.round(frac * 100) + '%';
  fill.classList.toggle('low', frac < 0.25);
  const fb = $('feedback');
  fb.textContent = state.feedback;
  fb.className = state.feedbackKind || '';
  const badge = $('chain-badge');
  if (state.chain > 0) {
    badge.classList.remove('hidden');
    $('chain-n').textContent = String(state.chain);
    $('chain-bonus').textContent = String(5 * state.chain);
  } else {
    badge.classList.add('hidden');
  }
  // Shop affordability.
  for (const item of SHOP_ITEMS) {
    const b = document.querySelector('.shop-item[data-item-id="' + item.id + '"]');
    if (b) b.disabled = !canAfford(state, item);
  }
  // Lex panel.
  const status = $('lex-status');
  if (state.lexTargetId) {
    const tile = state.tiles.find((t) => t.id === state.lexTargetId);
    status.textContent = tile
      ? '⚠ Lex is aiming at "' + tile.letter + '" — grab it first!'
      : 'Lex is aiming…';
  } else if (state.freezeUntil > state.elapsed) {
    status.textContent = '❄ Drift frozen — Lex waits, annoyed.';
  } else {
    status.textContent = 'Lex is watching the lanes…';
  }
  const lexLetters = $('lex-letters');
  lexLetters.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const chip = document.createElement('span');
    chip.className = 'lex-chip' + (state.lexLetters[i] ? '' : ' empty');
    chip.textContent = state.lexLetters[i] || '·';
    lexLetters.appendChild(chip);
  }
  renderLogInto(state, $('log-list'));
}

const OVERLAYS = {
  title: 'overlay-title',
  howto: 'overlay-howto',
  summary: 'overlay-summary',
  champion: 'overlay-champion',
};

/** Show one overlay (or none for 'play'). */
export function showScreen(screen) {
  for (const [name, id] of Object.entries(OVERLAYS)) {
    $(id).classList.toggle('hidden', name !== screen);
  }
}

export function renderSummary(state) {
  const s = state.summary;
  $('summary-title').textContent = 'DAY ' + s.day + ' DONE';
  $('summary-sub').textContent = s.isLastDay
    ? 'That was the final day — time to crown the champion.'
    : 'Day ' + (s.day + 1) + ' brings faster lanes. Rest up, wordsmith.';
  const rows = [
    ['Words played', s.words],
    ['Best word', s.bestWord ? s.bestWord + '  (+' + s.bestWordScore + ')' : '—'],
    ['Chain links', '×' + s.chains],
    ['Coins earned', '+' + s.coins + 'c'],
    ['Lex scored today', s.lexScore + ' pts'],
    ['Day score', '+' + s.dayScore + ' pts'],
  ];
  let html = rows.map(([k, v]) => '<tr><td>' + k + '</td><td>' + v + '</td></tr>').join('');
  html += '<tr class="total"><td>Total score</td><td>' + s.totalScore + ' pts</td></tr>';
  $('summary-table').innerHTML = html;
  $('btn-next-day').textContent = s.isLastDay ? '🏆 SEE THE CHAMPION' : '▶ NEXT DAY';
}

export function renderChampion(state, result) {
  $('champion-title').textContent = result.playerWins
    ? '🏆 WORD CHAMPION — YOU!'
    : '🤖 LEX TAKES THE CROWN';
  $('champion-sub').textContent = result.playerWins
    ? 'Seven days of lanes, letters and stolen tiles — and you outscored Lex. The ribbon is yours.'
    : 'Lex edged you out this time. The lanes will still be here tomorrow — and so will Lex.';
  const rows = [
    ['Your total score', result.player + ' pts'],
    ['Lex total score', result.lex + ' pts'],
    ['Words played', result.words],
    ['Coins earned', result.coins + 'c'],
  ];
  let html = rows.map(([k, v], i) => '<tr' + (i === 0 && result.playerWins ? ' class="total"' : i === 1 && !result.playerWins ? ' class="lose total"' : '') + '><td>' + k + '</td><td>' + v + '</td></tr>').join('');
  $('champion-table').innerHTML = html;
}

export function setSoundIcon(on) {
  $('btn-sound').textContent = on ? '🔊' : '🔇';
}

export function shakeTray() {
  const tray = $('tray');
  tray.classList.remove('shake');
  void tray.offsetWidth; // restart the animation
  tray.classList.add('shake');
}
