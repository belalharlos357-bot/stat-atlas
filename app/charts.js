// StatAtlas — hand-drawn SVG-free charts. No library: every bar is built
// from the figures in data.js, so the charts can never disagree with the
// tables. Bars are plain HTML/CSS, which keeps the first load small and
// renders identically on a desktop and on a phone.

import { fmtShort } from './format.js';
import { valueOf } from './data.js';

// Horizontal bars: [{c, label?, href?}] — longest bar fills the width.
export function hbars(rows, key, opts = {}) {
  const max = Math.max(...rows.map((r) => valueOf(r.c, key)), 1);
  const barColor = opts.color || '#0e7c7b';
  const lines = rows.map((r) => {
    const v = valueOf(r.c, key);
    const w = Math.max(0.6, (v / max) * 100);
    const label = r.label || r.c.name;
    const val = fmtShort(r.c, key);
    const inner = `<span class="bar-label">${label}</span>` +
      `<span class="bar-track"><span class="bar-fill" style="width:${w.toFixed(1)}%;background:${barColor}"></span></span>` +
      `<span class="bar-value">${val}</span>`;
    return r.href
      ? `<a class="bar-row" href="${r.href}">${inner}</a>`
      : `<div class="bar-row">${inner}</div>`;
  });
  return `<div class="hbars">${lines.join('')}</div>`;
}

// Grouped bars for the compare page: one group per indicator, one bar per
// country, in the legend's colours.
export function groupedBars(countries, keys, colors) {
  const labels = { pop: 'Population', gdp: 'GDP', gdppc: 'GDP per capita', life: 'Life expectancy', unemp: 'Unemployment' };
  const groups = keys.map((key) => {
    const max = Math.max(...countries.map((c) => valueOf(c, key)), 1);
    const bars = countries.map((c, i) => {
      const v = valueOf(c, key);
      const h = Math.max(2, (v / max) * 120);
      return `<div class="gbar" title="${c.name}: ${fmtShort(c, key)}">` +
        `<span class="gbar-fill" style="height:${h.toFixed(1)}px;background:${colors[i]}"></span>` +
        `<span class="gbar-val">${fmtShort(c, key)}</span></div>`;
    }).join('');
    return `<figure class="ggroup"><figcaption>${labels[key] || key}</figcaption><div class="gbar-row">${bars}</div></figure>`;
  });
  return `<div class="grouped">${groups.join('')}</div>`;
}

// One indicator, one country, against the 30-country median: two bars.
export function vsMedian(c, key, median, label, fmt) {
  const v = valueOf(c, key);
  const max = Math.max(v, median, 1);
  const row = (name, val, color) =>
    `<div class="bar-row"><span class="bar-label">${name}</span>` +
    `<span class="bar-track"><span class="bar-fill" style="width:${Math.max(0.6, (val / max) * 100).toFixed(1)}%;background:${color}"></span></span>` +
    `<span class="bar-value">${fmt(val)}</span></div>`;
  return `<div class="hbars"><h4>${label}</h4>${row(c.name, v, '#0e7c7b')}${row('Median of 30', median, '#b9c2c9')}</div>`;
}
