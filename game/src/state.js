// state.js — the one place that defines the game's shape and fresh state.
// One job: constants, the seeded random helper, and the state factory.

export const LANES = 5;
export const BOARD_W = 780; // px, the lane track width
export const LANE_H = 92; // px per lane row
export const TILE_W = 58;
export const TILE_H = 64;
export const TRAY_MAX = 8;
export const ROUND_SECONDS = 75;
export const TOTAL_DAYS = 7;
export const MIN_WORD_LEN = 3;

// Lane multipliers shown on the lane labels: the top lane's letters count
// double, the second lane's pay +1 each, the rest pay face value.
export const LANE_NAMES = ['SKY', 'SUN', 'LEAF', 'WAVE', 'EMBER'];
export const LANE_COLORS = ['#2f7fc1', '#e8a13a', '#4d9e57', '#7a5fc0', '#c65a4a'];

// Drift speed (px per second) and spawn gap per day; days get faster.
export function daySpeed(day) {
  return 42 + (day - 1) * 9;
}
export function daySpawnMs(day) {
  return Math.max(620, 1150 - (day - 1) * 85);
}

/** Tiny seeded RNG (mulberry32) so screenshot states are reproducible. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fresh game state. Nothing here touches the DOM. */
export function createState(seed = 1234) {
  return {
    seed,
    rng: mulberry32(seed),
    screen: 'title', // title | howto | play | summary | champion
    day: 1,
    timeLeft: ROUND_SECONDS,
    score: 0,
    coins: 0,
    lexScore: 0,
    lexLetters: [], // letters Lex has stolen this round
    tiles: [], // {id, letter, lane, x, picked, lexTarget, wild}
    tray: [], // tile ids, in pick order
    lastWord: null, // letters of the last submitted word
    chain: 0, // consecutive words sharing a letter with the previous one
    wordsPlayed: 0,
    bestWord: null,
    bestWordScore: 0,
    coinsEarnedToday: 0,
    scoreEarnedToday: 0,
    wordsToday: 0,
    feedback: '', // one-line message under the tray
    feedbackKind: '', // '' | 'good' | 'bad' | 'lex'
    freezeUntil: 0, // game-time ms until drift resumes
    shuffleCount: 0,
    wildsOwned: 0,
    log: [], // {text, kind}
    soundOn: true,
    hintTiles: [], // tile ids highlighted by Hint
    lexTargetId: null,
    lexTimer: 0, // ms until Lex picks its next target
    lexAimMs: 0, // ms left while Lex aims (0 = not aiming)
    spawnTimer: 0,
    elapsed: 0, // ms since the round started
    over: false,
    totals: { score: 0, lex: 0, words: 0, coins: 0 },
    summary: null, // filled at end of a round
  };
}
