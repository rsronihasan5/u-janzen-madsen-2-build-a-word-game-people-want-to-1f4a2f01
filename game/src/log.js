// log.js — the in-game event log.
// One job: keep the last few events and render them into the log panel.

const MAX_ENTRIES = 7;

export function addLog(state, text, kind = '') {
  state.log.unshift({ text, kind });
  if (state.log.length > MAX_ENTRIES) state.log.length = MAX_ENTRIES;
  const el = document.getElementById('log-list');
  if (el) renderLogInto(state, el);
}

export function renderLogInto(state, el) {
  el.innerHTML = '';
  for (const entry of state.log) {
    const li = document.createElement('li');
    li.textContent = entry.text;
    if (entry.kind) li.className = 'log-' + entry.kind;
    el.appendChild(li);
  }
  if (state.log.length === 0) {
    const li = document.createElement('li');
    li.className = 'log-dim';
    li.textContent = 'No events yet — grab a letter to begin.';
    el.appendChild(li);
  }
}
