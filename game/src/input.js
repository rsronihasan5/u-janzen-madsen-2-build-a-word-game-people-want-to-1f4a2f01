// input.js — keyboard and button wiring.
// One job: turn clicks and key presses into game actions. The actions
// themselves live in main.js; this file only routes events to them.

export function attachInput(api) {
  const on = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
  };
  on('btn-submit', api.submit);
  on('btn-undo', api.undo);
  on('btn-hint', api.hint);
  on('btn-start', api.start);
  on('btn-howto', api.openHowto);
  on('btn-close-howto', api.closeHowto);
  on('btn-help', api.openHowto);
  on('btn-sound', api.toggleSound);
  on('btn-next-day', api.nextDay);
  on('btn-again', api.playAgain);

  window.addEventListener('keydown', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const key = ev.key;
    if (key === 'Enter') {
      ev.preventDefault();
      api.submit();
    } else if (key === 'Backspace') {
      ev.preventDefault();
      api.undo();
    } else if (key === 'Escape') {
      api.closeHowto();
    } else if (key === 'h' || key === 'H') {
      api.hint();
    } else if (/^[a-zA-Z]$/.test(key)) {
      api.typeLetter(key.toUpperCase());
    }
  });
}
