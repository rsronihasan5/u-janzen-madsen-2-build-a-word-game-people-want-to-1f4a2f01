// scoring.js — how a submitted word turns into points and coins.
// One job: the scoring rules, nothing else.
//   A top-lane (SKY) letter counts DOUBLE: it adds 1 to the effective
//   length, so the word's length^2 grows. A second-lane (SUN) letter
//   adds +1 flat. Chain bonus: +5 per link when the word shares a
//   letter with the previous submitted word.
//   coins = 2 + floor(score / 6), so a good word buys shop items.

export function scoreWord(word, pickedTiles) {
  const len = word.length;
  let topCount = 0;
  let secondBonus = 0;
  for (const tile of pickedTiles) {
    if (tile.wild) continue;
    if (tile.lane === 0) topCount += 1;
    else if (tile.lane === 1) secondBonus += 1;
  }
  const effLength = len + topCount; // top-lane letters count double
  const base = effLength * effLength + secondBonus;
  return { base, laneBonus: secondBonus, length: len, effLength, topCount };
}

export function chainBonus(chain) {
  return chain > 0 ? 5 * chain : 0;
}

export function coinsFor(score) {
  return 2 + Math.floor(score / 6);
}

/** Does the new word share any letter with the previous word? */
export function sharesLetter(word, previousWord) {
  if (!previousWord) return false;
  const prev = new Set(previousWord.toLowerCase());
  for (const ch of word.toLowerCase()) {
    if (prev.has(ch)) return true;
  }
  return false;
}
