// letters.js — the letter bag tiles are drawn from.
// One job: pick letters with English-like frequency so real words
// keep showing up on the lanes. Vowels are common, rare letters rare.

const BAG =
  'AAAAAAAAAAA' + // A x11
  'BB' + 'CCC' + 'DDDD' +
  'EEEEEEEEEEEEEE' + // E x14
  'FF' + 'GGG' + 'HH' +
  'IIIIIIIIII' + // I x10
  'J' + 'K' + 'LLLL' + 'MM' +
  'NNNNNN' + 'OOOOOOOO' + // O x8
  'PP' + 'Q' + 'RRRRRR' +
  'SSSSSS' + 'TTTTTT' +
  'UUUU' + 'VV' + 'WW' + 'X' + 'YY' + 'Z';

// Scrabble-ish point value of a letter: rare letters pay more when Lex
// steals them, and the same values feed the score popups.
const VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

export function drawLetter(rng) {
  return BAG[Math.floor(rng() * BAG.length)];
}

export function letterValue(letter) {
  return VALUES[letter] || 1;
}
