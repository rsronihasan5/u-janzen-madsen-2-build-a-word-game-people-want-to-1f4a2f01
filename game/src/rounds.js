// rounds.js — the 7-day structure.
// One job: the round timer, ending a day, and the summary numbers.
// A day lasts 75 seconds; days get faster. After day 7 comes the
// champion screen: your total against Lex's total.

import { ROUND_SECONDS, TOTAL_DAYS } from './state.js';
import { seedBoard } from './lanes.js';

export function startDay(state, day) {
  state.day = day;
  state.timeLeft = ROUND_SECONDS;
  state.elapsed = 0;
  state.tiles = [];
  state.tray = [];
  state.lexLetters = [];
  state.lexTargetId = null;
  state.lexAimMs = 0;
  state.lexTimer = 4000;
  state.spawnTimer = 0;
  state.freezeUntil = 0;
  state.wordsToday = 0;
  state.scoreEarnedToday = 0;
  state.coinsEarnedToday = 0;
  state.lastWord = null;
  state.chain = 0;
  state.feedback = 'Day ' + day + ' — grab letters, spell words, beat Lex!';
  state.feedbackKind = '';
  state.screen = 'play';
  state.over = false;
  seedBoard(state, 10);
}

/** Build the end-of-day summary from today's numbers. */
export function endDay(state) {
  state.screen = 'summary';
  const summary = {
    day: state.day,
    words: state.wordsToday,
    bestWord: state.bestWord,
    bestWordScore: state.bestWordScore,
    chains: state.chain,
    coins: state.coinsEarnedToday,
    dayScore: state.scoreEarnedToday,
    lexScore: state.lexScore,
    totalScore: state.score,
    isLastDay: state.day >= TOTAL_DAYS,
  };
  state.summary = summary;
  state.totals.score = state.score;
  state.totals.lex += state.lexScore;
  state.totals.words += state.wordsToday;
  state.totals.coins += state.coinsEarnedToday;
  // Per-day scores reset for the next day; totals keep the running sum.
  state.lexScore = 0;
  state.scoreEarnedToday = 0;
  state.coinsEarnedToday = 0;
  state.wordsToday = 0;
  state.bestWord = null;
  state.bestWordScore = 0;
  return summary;
}

/** After the final day: who takes the Word Champion ribbon? */
export function champion(state) {
  state.screen = 'champion';
  return {
    player: state.totals.score,
    lex: state.totals.lex,
    playerWins: state.totals.score > state.totals.lex,
    words: state.totals.words,
    coins: state.totals.coins,
  };
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
