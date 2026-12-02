[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rsronihasan5/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rsronihasan5/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# WORDLANES — letters drift, Lex steals, you outspell them both

An original word game in vanilla JS + DOM. No libraries, no network: every
script is a file under `game/` (sounds are WebAudio tones, made at run
time). Built for the make.fun "Build a Word Game People Want to Play"
bounty.

## The game

Letter tiles drift in from the left along five lanes — **SKY, SUN, LEAF,
WAVE, EMBER**. Click a tile (or type its letter) to collect it into your
word tray, then submit a real word of 3+ letters from the built-in list of
~2,900 common English words.

## The twist — Lex

**Lex**, a rival word-bot, never ambushes: it marks the tile it wants next
with a red **LEX ▶** marker a full 2.5 seconds early, then takes it. Grab
that tile first and Lex is **denied** (+5 pts, +2 coins). Every 4 letters
Lex steals, it banks a word worth 16 points. Lex's score is always visible
— after 7 days, the higher total takes the Word Champion ribbon.

## Scoring, chains and the shop

- Word score = **length²** — a top-lane letter counts double in the length — plus +1 per second-lane letter.
- **Chain:** a word sharing a letter with your last word pays +5 per link.
- Words earn **coins** — spend them in the shop on a **Wild ★** (counts as any letter), **Freeze ❄** (drift stops 8 s) or **Shuffle ⟳** (fresh letters everywhere).
- Tiles that drift off the right edge are gone for good. The top lane is fast money; the bottom lane is safe and slow.

## Structure

7 days, 75 seconds a day, lanes get faster each day. Every day ends with a
summary (words, best word, chains, coins, Lex's score); after day 7 the
champion screen settles you vs Lex.

## Controls

- **Click a tile / type its letter** — collect it · **Enter** — submit ·
  **Backspace** — undo · **H** — hint (highlights a word hiding on the board)
- **🔊** — sound on/off · **?** — how to play

## Play it

Serve `game/` with any static server and open `game/index.html` in desktop
Chrome. No install, no network.

## Files

- `game/index.html`, `game/style.css` — the page and its look
- `game/src/` — one-job modules: `state`, `words` (word list + checks),
  `letters` (letter bag), `lanes` (drift + spawn), `tiles` (tile elements),
  `tray` (pick/undo/validate), `rival` (Lex), `scoring`, `shop`, `rounds`
  (days + summaries), `render`, `input`, `audio` (WebAudio), `log`,
  `shots` (`?shot=` demo states for screenshots), `main` (bootstrap + loop)
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library
