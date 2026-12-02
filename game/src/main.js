// main.js — the game's wiring and loop.
// One job: bootstrap the state and the DOM, run the frame loop, and
// turn player actions into scored words, Lex events and shop buys.

import { createState, daySpawnMs } from './state.js';
import { spawnTick, driftTiles } from './lanes.js';
import { pickTile, undoPick, validateTray, clearTray, hintWord } from './tray.js';
import { lexTick, lexDenied } from './rival.js';
import { scoreWord, chainBonus, coinsFor, sharesLetter } from './scoring.js';
import { buyItem } from './shop.js';
import { startDay, endDay, champion } from './rounds.js';
import { buildBoard, buildShop, syncBoard, syncTray, syncHud, showScreen, renderSummary, renderChampion, setSoundIcon, shakeTray } from './render.js';
import { attachInput } from './input.js';
import { addLog } from './log.js';
import { sfx } from './audio.js';
import { setHintGlow } from './tiles.js';
import { shotParams, stateForShot } from './shots.js';

let state = createState(20261203);
let lastFrame = performance.now();
let hintTimer = null;

function setFeedback(text, kind = '') {
  state.feedback = text;
  state.feedbackKind = kind;
}

function doPick(tileId) {
  if (state.screen !== 'play') return;
  const tile = state.tiles.find((t) => t.id === tileId);
  if (!tile) return;
  const wasLexTarget = tile.lexTarget;
  const result = pickTile(state, tileId);
  if (result === 'full') {
    setFeedback('Tray is full — submit or undo first.', 'bad');
    sfx.error();
    return;
  }
  if (result !== 'ok') return;
  setHintGlow(state, []);
  if (wasLexTarget) {
    tile.lexTarget = false;
    lexDenied(state);
    setFeedback('DENIED! You snatched the "' + tile.letter + '" Lex wanted. +5 pts, +2c', 'lex');
    addLog(state, 'Denied! You took Lex’s "' + tile.letter + '" (+5, +2c)', 'good');
    sfx.denied();
  } else {
    sfx.pick();
  }
  syncTray(state);
  syncBoard(state);
}

function doTypeLetter(letter) {
  if (state.screen !== 'play') return;
  // Leftmost unpicked tile with that letter (Lex's target first: it is
  // the one worth stealing).
  const target = state.tiles.find((t) => !t.picked && t.lexTarget && t.letter === letter);
  const plain = state.tiles
    .filter((t) => !t.picked && t.letter === letter)
    .sort((a, b) => a.x - b.x)[0];
  const tile = target || plain;
  if (tile) doPick(tile.id);
}

function doSubmit() {
  if (state.screen !== 'play') return;
  const check = validateTray(state);
  if (check.error) {
    setFeedback(check.error, 'bad');
    addLog(state, check.error, 'bad');
    shakeTray();
    sfx.error();
    syncHud(state);
    return;
  }
  const word = check.word;
  const pickedTiles = state.tray.map((id) => state.tiles.find((t) => t.id === id)).filter(Boolean);
  const { base, laneBonus, topCount } = scoreWord(word, pickedTiles);
  const chained = sharesLetter(word, state.lastWord);
  state.chain = chained ? state.chain + 1 : 0;
  const bonus = chainBonus(state.chain);
  const total = base + bonus;
  const coins = coinsFor(total);
  state.score += total;
  state.scoreEarnedToday += total;
  state.coins += coins;
  state.coinsEarnedToday += coins;
  state.wordsPlayed += 1;
  state.wordsToday += 1;
  if (total > state.bestWordScore) {
    state.bestWord = word;
    state.bestWordScore = total;
  }
  state.lastWord = word;
  const parts = ['“' + word + '” +' + total + ' pts'];
  if (topCount > 0) parts.push('top lane ×2');
  if (laneBonus > 0) parts.push('2nd lane +' + laneBonus);
  if (bonus > 0) parts.push('chain +' + bonus);
  parts.push('+' + coins + 'c');
  setFeedback(parts.join('  •  '), 'good');
  addLog(state, 'You played “' + word + '” +' + total + ' pts • +' + coins + 'c', 'good');
  clearTray(state, false);
  sfx.submit();
  setTimeout(() => sfx.coin(), 120);
  syncTray(state);
  syncBoard(state);
  syncHud(state);
}

function doUndo() {
  if (state.screen !== 'play') return;
  const tile = undoPick(state);
  if (!tile) return;
  setHintGlow(state, []);
  sfx.unpick();
  syncTray(state);
  syncBoard(state);
}

function doHint() {
  if (state.screen !== 'play') return;
  const word = hintWord(state);
  if (!word) {
    setFeedback('No word on the board right now — wait for new tiles.', 'bad');
    return;
  }
  // Highlight the tiles that spell it, leftmost first. Board letters
  // are uppercase; the word list is lowercase.
  const upper = word.toUpperCase();
  const free = state.tiles.filter((t) => !t.picked);
  const ids = [];
  for (const ch of upper) {
    const tile = free.find((t) => t.letter === ch && !ids.includes(t.id));
    if (tile) ids.push(tile.id);
  }
  setHintGlow(state, ids);
  setFeedback('Hint: “' + upper + '” is hiding on the board — gold tiles.', '');
  addLog(state, 'Hint: “' + upper + '” is on the board.', '');
  sfx.hint();
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => setHintGlow(state, []), 4000);
  syncBoard(state);
}

function doBuy(itemId) {
  if (state.screen !== 'play') return;
  const result = buyItem(state, itemId);
  addLog(state, result.message, result.ok ? 'good' : 'bad');
  setFeedback(result.message, result.ok ? 'good' : 'bad');
  if (result.ok) sfx.coin();
  else sfx.error();
  syncHud(state);
  syncBoard(state);
  syncTray(state);
}

function openHowto() {
  state._returnScreen = state.screen === 'play' ? 'play' : 'title';
  state.screen = 'howto';
  showScreen('howto');
  sfx.click();
}

function closeHowto() {
  if (state.screen !== 'howto') return;
  state.screen = state._returnScreen || 'title';
  showScreen(state.screen === 'play' ? null : state.screen);
  sfx.click();
}

function startGame() {
  state = createState(Date.now() % 100000);
  startDay(state, 1);
  buildBoard(doPick);
  showScreen(null);
  addLog(state, 'Day 1 — grab letters, spell words, beat Lex!', '');
  sfx.click();
  syncAll();
}

function nextDay() {
  if (state.summary && state.summary.isLastDay) {
    const result = champion(state);
    renderChampion(state, result);
    showScreen('champion');
    sfx.roundEnd();
    return;
  }
  const day = state.day + 1;
  startDay(state, day);
  buildBoard(doPick);
  showScreen(null);
  addLog(state, 'Day ' + day + ' started — lanes run faster now.', '');
  sfx.click();
  syncAll();
}

function playAgain() {
  startGame();
}

function toggleSound() {
  state.soundOn = !state.soundOn;
  sfx.setOn(state.soundOn);
  setSoundIcon(state.soundOn);
  if (state.soundOn) sfx.click();
}

function handleLexEvent(ev) {
  if (!ev) return;
  if (ev.type === 'aim') {
    setFeedback('⚠ Lex is aiming at "' + ev.tile.letter + '" — grab it first!', 'lex');
    syncHud(state);
  } else if (ev.type === 'take') {
    addLog(state, 'Lex stole “' + ev.tile.letter + '” (+' + ev.value + ')', 'lex');
    setFeedback('Lex stole "' + ev.tile.letter + '" (+' + ev.value + ' pts for Lex).', 'lex');
    sfx.lexSteal();
  } else if (ev.type === 'bank') {
    addLog(state, 'Lex banked “' + ev.word + '” (+' + ev.banked + ' pts)!', 'lex');
    setFeedback('Lex banked the word “' + ev.word + '” (+' + ev.banked + ' pts).', 'lex');
    sfx.lexSteal();
  }
  syncBoard(state);
  syncHud(state);
}

function syncAll() {
  syncBoard(state);
  syncTray(state);
  syncHud(state);
}

function frame(now) {
  const dtMs = Math.min(100, now - lastFrame);
  lastFrame = now;
  if (state.screen === 'play' && !state.demoFreeze) {
    state.elapsed += dtMs;
    state.timeLeft -= dtMs / 1000;
    state.spawnTimer += dtMs;
    if (state.spawnTimer >= daySpawnMs(state.day)) {
      spawnTick(state);
      state.spawnTimer = 0;
    }
    driftTiles(state, dtMs);
    handleLexEvent(lexTick(state, dtMs));
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      endDay(state);
      renderSummary(state);
      showScreen('summary');
      sfx.roundEnd();
      addLog(state, 'Day ' + state.summary.day + ' over — ' + state.summary.dayScore + ' pts.', 'good');
    }
    syncAll();
  }
  requestAnimationFrame(frame);
}

function boot() {
  const { shot, seed } = shotParams();
  state = stateForShot(shot, seed);
  if (state.screen === 'play') {
    // Pre-fill the board a little for a live first frame.
    if (state.tiles.length === 0) {
      for (let i = 0; i < 8; i++) spawnTick(state);
    }
  }
  buildBoard(doPick);
  buildShop(doBuy);
  attachInput({
    submit: doSubmit,
    undo: doUndo,
    hint: doHint,
    start: startGame,
    openHowto,
    closeHowto,
    toggleSound,
    nextDay,
    playAgain,
    typeLetter: doTypeLetter,
  });
  setSoundIcon(state.soundOn);
  if (state.screen === 'summary') {
    renderSummary(state);
    showScreen('summary');
  } else if (state.screen === 'howto') {
    showScreen('howto');
  } else if (state.screen === 'play') {
    showScreen(null);
  } else {
    showScreen('title');
  }
  const best = Number(localStorage.getItem('wordlanes-best') || 0);
  if (best > 0) {
    const el = document.getElementById('best-line');
    if (el) el.textContent = 'Your best total so far: ' + best + ' pts.';
  }
  syncAll();
  requestAnimationFrame(frame);
}

// Test hook for the automated play test (not used by the game itself):
// ending a day early so the summary screen can be checked without
// waiting out the whole 75 seconds.
window.__wordlanes = {
  debugEndDay() {
    if (state.screen === 'play') state.timeLeft = 0;
  },
};

boot();
