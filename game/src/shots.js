// shots.js — screenshot states for the maker.
// One job: when the page opens with ?shot=start|howto|play|end, set the
// game up in that real state (title, how-to panel, mid-round, end of
// round) so the screenshots are true renders of the app's own code.
// Without ?shot the game opens normally on the title screen.
// Demo states freeze the timers so the picture stays still.

import { createState } from './state.js';
import { startDay, endDay } from './rounds.js';
import { spawnTile, seedBoard } from './lanes.js';
import { pickTile } from './tray.js';
import { addLog } from './log.js';

export function shotParams() {
  const q = new URLSearchParams(window.location.search);
  return {
    shot: q.get('shot') || 'start',
    seed: Number(q.get('seed') || 7),
  };
}

/** Build a state for the requested shot. Returns the state. */
export function stateForShot(shot, seed) {
  const state = createState(seed);
  if (shot === 'howto') {
    state.screen = 'howto';
    return state;
  }
  if (shot === 'play') {
    startDay(state, 2);
    state.demoFreeze = true; // timers and drift hold still for the shot
    state.score = 86;
    state.coins = 24;
    state.lexScore = 41;
    state.lexLetters = ['C', 'A', 'T'];
    state.timeLeft = 41;
    state.wordsToday = 3;
    state.bestWord = 'LANE';
    state.bestWordScore = 18;
    state.lastWord = 'LANE';
    state.chain = 1;
    state.tiles = [];
    // Fixed board: letters that spell words, one tile Lex is aiming at.
    const placed = [
      ['L', 0, 90], ['A', 1, 180], ['N', 2, 260], ['E', 3, 340],
      ['S', 0, 430], ['R', 1, 520], ['T', 2, 610], ['O', 4, 150],
      ['P', 4, 300], ['M', 3, 470], ['I', 1, 80], ['D', 2, 560],
      ['G', 0, 640], ['U', 4, 430], ['W', 3, 210],
    ];
    const tilesByLetter = {};
    for (const [letter, lane, x] of placed) {
      const tile = spawnTile(state, lane, x);
      tile.letter = letter;
      tilesByLetter[letter + lane] = tile;
    }
    // Pick L, A, N, E into the tray — a word in progress.
    for (const key of ['L0', 'A1', 'N2', 'E3']) {
      pickTile(state, tilesByLetter[key].id);
    }
    // Lex aims at the R on lane 1.
    const rTile = tilesByLetter['R1'];
    rTile.lexTarget = true;
    state.lexTargetId = rTile.id;
    state.lexAimMs = 60000;
    state.lexTimer = 60000;
    state.feedback = '“LANE” is a word — SUBMIT it, or grab S for “LANES” (+25)!';
    state.feedbackKind = 'good';
    addLog(state, 'You played “LANE” +18 pts • chain ×1', 'good');
    addLog(state, 'Lex stole “C” (+3) — it is banking a word…', 'lex');
    addLog(state, 'You played “TOP” +11 pts • +4c', 'good');
    addLog(state, 'Lex is aiming at “R” — grab it first!', 'lex');
    addLog(state, 'Day 2 started — lanes run faster now.', '');
    return state;
  }
  if (shot === 'end') {
    startDay(state, 3);
    state.score = 142;
    state.wordsToday = 6;
    state.bestWord = 'PLANET';
    state.bestWordScore = 42;
    state.chain = 3;
    state.coinsEarnedToday = 31;
    state.scoreEarnedToday = 142;
    state.lexScore = 58;
    state.feedback = '';
    endDay(state);
    return state;
  }
  // start (default): the title screen, with tiles behind the overlay so
  // the cover shows the lanes alive.
  state.screen = 'title';
  seedBoard(state, 10);
  return state;
}
