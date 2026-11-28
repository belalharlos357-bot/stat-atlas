// StatAtlas — state, hash router and event wiring. The pages are rendered
// from data.js on every navigation; nothing is fetched over the network.

import { COUNTRIES, byCode } from './data.js';
import { viewOverview, viewCountries, viewCountry, viewCompare, viewRankings, viewSources } from './views.js';

const app = document.getElementById('app');
const COMPARE_KEY = 'statatlas-compare';
const DEFAULT_COMPARE = ['USA', 'CHN', 'JPN'];

const state = {
  q: '',
  region: 'All',
  sortKey: 'pop',
  sortDir: -1,
  compare: loadCompare(),
};

function loadCompare() {
  try {
    const raw = localStorage.getItem(COMPARE_KEY);
    if (raw) {
      const list = JSON.parse(raw).filter((code) => byCode(code)).slice(0, 4);
      if (list.length >= 2) return list;
    }
  } catch { /* private mode or disabled storage: keep the default */ }
  return [...DEFAULT_COMPARE];
}

function saveCompare() {
  try { localStorage.setItem(COMPARE_KEY, JSON.stringify(state.compare)); } catch { /* in-memory only */ }
}

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  const page = parts[0] || '';
  if (page === '' ) { app.innerHTML = viewOverview(); wireOverview(); }
  else if (page === 'countries') { app.innerHTML = viewCountries(state); wireCountries(); }
  else if (page === 'country') { app.innerHTML = viewCountry(parts[1] || ''); }
  else if (page === 'compare') { app.innerHTML = viewCompare(state.compare); wireCompare(); }
  else if (page === 'rankings') { app.innerHTML = viewRankings(parts[1] || 'pop'); }
  else if (page === 'sources') { app.innerHTML = viewSources(); }
  else { app.innerHTML = viewOverview(); wireOverview(); }
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    const on = (page === '' && href === '#/') || (page !== '' && href === '#/' + page);
    a.classList.toggle('on', on);
  });
  window.scrollTo(0, 0);
}

function wireOverview() {
  const q = document.getElementById('hero-q');
  if (!q) return;
  q.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      state.q = q.value;
      location.hash = '#/countries';
    }
  });
}

function wireCountries() {
  const q = document.getElementById('f-q');
  const region = document.getElementById('f-region');
  if (q) q.addEventListener('input', () => { state.q = q.value; rerenderCountries(); });
  if (region) region.addEventListener('change', () => { state.region = region.value; rerenderCountries(); });
  app.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (state.sortKey === key) state.sortDir = -state.sortDir;
      else { state.sortKey = key; state.sortDir = key === 'name' ? 1 : -1; }
      rerenderCountries();
    });
  });
  // Keep the caret where the reader left it after a re-render.
  if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
}

function rerenderCountries() {
  app.innerHTML = viewCountries(state);
  wireCountries();
}

function wireCompare() {
  app.querySelectorAll('[data-compare]').forEach((box) => {
    box.addEventListener('change', () => {
      const code = box.getAttribute('data-compare');
      if (box.checked) {
        if (!state.compare.includes(code) && state.compare.length < 4) state.compare.push(code);
      } else {
        state.compare = state.compare.filter((c) => c !== code);
      }
      saveCompare();
      app.innerHTML = viewCompare(state.compare);
      wireCompare();
    });
  });
}

window.addEventListener('hashchange', route);
route();
