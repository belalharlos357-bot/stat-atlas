// StatAtlas — the pages. Six hash-routed views over the same 30-country
// dataset: overview, the full table, one country in depth, a side-by-side
// comparison, ranked lists, and the sources behind every figure.

import { COUNTRIES, REGIONS, INDICATORS, byCode, rankOf, medianOf, valueOf, gdpPerCapita, indicatorOf } from './data.js';
import { fmtInt, fmtPop, fmtGdp, fmtMoney, fmtPct, fmtShort, fmtValue, esc } from './format.js';
import { hbars, groupedBars, vsMedian } from './charts.js';

const COMPARE_COLORS = ['#0e7c7b', '#d97706', '#2f5597', '#8a5a9e'];

function top(n, key, dir = -1) {
  return [...COUNTRIES].sort((a, b) => dir * (valueOf(a, key) - valueOf(b, key))).slice(0, n);
}

function totals() {
  const pop = COUNTRIES.reduce((s, c) => s + c.pop, 0);
  const gdp = COUNTRIES.reduce((s, c) => s + c.gdp, 0);
  return { pop, gdp };
}

function countryLink(c) {
  return `#/country/${c.code}`;
}

// --- Overview -------------------------------------------------------------
export function viewOverview() {
  const t = totals();
  const worldPop = 8091734930; // UN World Population Prospects 2024, 2023
  const share = ((t.pop / worldPop) * 100).toFixed(1);
  const medLife = medianOf('life');
  return `
  <section class="hero">
    <p class="kicker">30 countries · 6 indicators · every figure sourced</p>
    <h1>How big is a country, really?</h1>
    <p class="lede">StatAtlas puts thirty of the world's largest countries side by side —
    how many people live there, how fast that number moves, how much they produce,
    how long they live, and how many are out of work. Pick a country, or compare four.</p>
    <form class="hero-search" action="#/countries" method="get" onsubmit="return false;">
      <label for="hero-q">Find a country</label>
      <input id="hero-q" type="search" placeholder="Try Japan, Nigeria, Brazil…" autocomplete="off">
      <p class="hint">Press Enter to open the full table, filtered.</p>
    </form>
  </section>

  <section class="stat-strip" aria-label="The 30 countries together">
    <div class="stat-card"><span class="stat-num">${fmtPop(t.pop)}</span><span class="stat-label">people live in these 30 countries</span><span class="stat-src">${share}% of the world (UN, 2023)</span></div>
    <div class="stat-card"><span class="stat-num">${fmtGdp(t.gdp)}</span><span class="stat-label">combined GDP</span><span class="stat-src">UN national accounts, 2024</span></div>
    <div class="stat-card"><span class="stat-num">${medLife.toFixed(1)} yrs</span><span class="stat-label">median life expectancy</span><span class="stat-src">UN DESA, 2023 · range ${Math.min(...COUNTRIES.map((c) => c.life)).toFixed(1)}–${Math.max(...COUNTRIES.map((c) => c.life)).toFixed(1)}</span></div>
    <div class="stat-card"><span class="stat-num">${fmtMoney(medianOf('gdppc'))}</span><span class="stat-label">median GDP per capita</span><span class="stat-src">derived from UN GDP ÷ UN population</span></div>
  </section>

  <section class="duo">
    <div class="panel">
      <h2>Most people</h2>
      <p class="panel-sub">Population, 1 July 2023 — United Nations</p>
      ${hbars(top(10, 'pop').map((c) => ({ c, href: countryLink(c) })), 'pop')}
      <p class="more"><a href="#/countries">See all 30 countries →</a></p>
    </div>
    <div class="panel">
      <h2>Biggest economies</h2>
      <p class="panel-sub">GDP, current US$, 2024 — United Nations</p>
      ${hbars(top(10, 'gdp').map((c) => ({ c, href: countryLink(c) })), 'gdp', { color: '#2f5597' })}
      <p class="more"><a href="#/rankings">Rankings for every indicator →</a></p>
    </div>
  </section>

  <section class="duo">
    <div class="panel">
      <h2>Longest lives</h2>
      <p class="panel-sub">Life expectancy at birth, 2023 — United Nations</p>
      ${hbars(top(5, 'life').map((c) => ({ c, href: countryLink(c) })), 'life', { color: '#8a5a9e' })}
    </div>
    <div class="panel">
      <h2>Growing fastest</h2>
      <p class="panel-sub">Population change 2022 → 2023 — United Nations</p>
      ${hbars(top(5, 'growth').map((c) => ({ c, href: countryLink(c) })), 'growth', { color: '#d97706' })}
      <p class="more"><a href="#/compare">Compare any four countries →</a></p>
    </div>
  </section>

  <section class="panel note">
    <h2>Read this first</h2>
    <p>Figures come from different years because the sources publish on different
    cycles: population and life expectancy are 2023, GDP and unemployment are 2024.
    Every figure on this site names its source and year where it appears, and the
    <a href="#/sources">sources page</a> explains what each one counts — including
    why unemployment looks low in some countries where informal work is common.</p>
  </section>`;
}

// --- Countries table ------------------------------------------------------
export function viewCountries(state) {
  const q = (state.q || '').trim().toLowerCase();
  const region = state.region || 'All';
  const sortKey = state.sortKey || 'pop';
  const sortDir = state.sortDir || -1;
  let rows = COUNTRIES.filter((c) =>
    (region === 'All' || c.region === region) &&
    (!q || c.name.toLowerCase().includes(q) || c.code.toLowerCase() === q));
  rows = [...rows].sort((a, b) =>
    sortKey === 'name'
      ? sortDir * a.name.localeCompare(b.name)
      : sortDir * (valueOf(a, sortKey) - valueOf(b, sortKey)));
  const regionOpts = ['All', ...REGIONS].map((r) =>
    `<option value="${r}"${r === region ? ' selected' : ''}>${r === 'All' ? 'All regions' : r}</option>`).join('');
  const th = (key, label) => {
    const arrow = sortKey === key ? (sortDir === -1 ? ' ▼' : ' ▲') : '';
    return `<th><button class="th-btn" data-sort="${key}" type="button">${label}${arrow}</button></th>`;
  };
  const body = rows.map((c) => `<tr>
      <td><a href="${countryLink(c)}">${esc(c.name)}</a></td>
      <td>${c.region}</td>
      <td class="num">${fmtPop(c.pop)}</td>
      <td class="num">${fmtPct(c.growth)}</td>
      <td class="num">${fmtGdp(c.gdp)}</td>
      <td class="num">${fmtMoney(gdpPerCapita(c))}</td>
      <td class="num">${c.life.toFixed(1)}</td>
      <td class="num">${c.unemp.toFixed(1)}%</td>
    </tr>`).join('');
  return `
  <section class="page-head">
    <h1>All 30 countries</h1>
    <p class="lede">Search, filter by region, or sort by any column. Click a country for its full page.</p>
  </section>
  <section class="panel">
    <div class="filters">
      <label>Search <input id="f-q" type="search" value="${esc(state.q || '')}" placeholder="Country name…" autocomplete="off"></label>
      <label>Region <select id="f-region">${regionOpts}</select></label>
      <span class="count" id="row-count">${rows.length} of 30 countries</span>
    </div>
    <div class="table-wrap"><table class="data">
      <thead><tr><th><button class="th-btn" data-sort="name" type="button">Country${sortKey === 'name' ? (sortDir === -1 ? ' ▼' : ' ▲') : ''}</button></th><th>Region</th>${th('pop', 'Population')}${th('growth', 'Growth')}${th('gdp', 'GDP')}${th('gdppc', 'GDP / person')}${th('life', 'Life exp.')}${th('unemp', 'Unempl.')}</tr></thead>
      <tbody>${body || '<tr><td colspan="8">No country matches that search.</td></tr>'}</tbody>
    </table></div>
    <p class="src-line">Population &amp; growth: UN World Population Prospects 2024 (2023) · GDP: UN Statistics Division (2024) · GDP per person: derived · Life expectancy: UN DESA (2023) · Unemployment: World Bank (2024). <a href="#/sources">Full sources →</a></p>
  </section>`;
}

// --- Country detail -------------------------------------------------------
export function viewCountry(code) {
  const c = byCode(code);
  if (!c) return `<section class="page-head"><h1>Country not found</h1><p class="lede">StatAtlas covers 30 countries. <a href="#/countries">Browse them all →</a></p></section>`;
  const cards = INDICATORS.map((ind) => {
    const rank = rankOf(c.code, ind.key);
    return `<div class="stat-card">
      <span class="stat-num">${fmtValue(c, ind.key)}</span>
      <span class="stat-label">${ind.label} · #${rank} of 30</span>
      <span class="stat-src">${ind.source}</span>
    </div>`;
  }).join('');
  const fmtFor = (key) => (v) => {
    if (key === 'pop') return fmtPop(v);
    if (key === 'gdp') return fmtGdp(v);
    if (key === 'gdppc') return fmtMoney(v);
    if (key === 'growth') return fmtPct(v);
    if (key === 'life') return v.toFixed(1) + ' yrs';
    return v.toFixed(1) + '%';
  };
  const bars = ['pop', 'gdp', 'gdppc', 'life', 'unemp'].map((key) =>
    vsMedian(c, key, medianOf(key), indicatorOf(key).label, fmtFor(key))).join('');
  const neighbours = [...COUNTRIES]
    .filter((o) => o.code !== c.code)
    .sort((a, b) => Math.abs(Math.log(a.pop / c.pop)) - Math.abs(Math.log(b.pop / c.pop)))
    .slice(0, 4);
  return `
  <section class="page-head">
    <p class="kicker">${c.region} · ${c.code}</p>
    <h1>${esc(c.name)} in numbers</h1>
    <p class="lede">Six published figures, each with its source and year — and where ${esc(c.name)} sits among the 30 countries on this site.</p>
    <p><a class="btn" href="#/compare">Compare ${esc(c.name)} with others →</a></p>
  </section>
  <section class="stat-strip">${cards}</section>
  <section class="duo">
    <div class="panel">
      <h2>${esc(c.name)} against the median</h2>
      <p class="panel-sub">Teal is ${esc(c.name)}; grey is the median of all 30 countries.</p>
      ${bars}
    </div>
    <div class="panel">
      <h2>Closest in size</h2>
      <p class="panel-sub">The four countries nearest ${esc(c.name)} by population.</p>
      ${hbars(neighbours.map((o) => ({ c: o, href: countryLink(o) })), 'pop')}
      <h2 class="gap">Fastest fact</h2>
      <p>${fastestFact(c)}</p>
    </div>
  </section>`;
}

function fastestFact(c) {
  const facts = [];
  const lifeRank = rankOf(c.code, 'life');
  if (lifeRank <= 3) facts.push(`${c.name} has the ${['', 'longest', '2nd longest', '3rd longest'][lifeRank]} life expectancy of the 30, at ${c.life.toFixed(1)} years (UN, 2023).`);
  if (c.unemp >= 30) facts.push(`Unemployment in ${c.name} is ${c.unemp.toFixed(1)}% — by far the highest of the 30 (World Bank, 2024).`);
  if (c.growth >= 3) facts.push(`${c.name} is the fastest-growing of the 30, up ${fmtPct(c.growth)} in a year (UN, 2023).`);
  if (c.growth < 0) facts.push(`${c.name} is one of the few shrinking countries here: ${fmtPct(c.growth)} in 2023 (UN).`);
  if (rankOf(c.code, 'gdppc') <= 3) facts.push(`${c.name} ranks #${rankOf(c.code, 'gdppc')} of 30 for GDP per person at ${fmtMoney(gdpPerCapita(c))} (UN, 2024).`);
  if (rankOf(c.code, 'pop') === 1) facts.push(`${c.name} is the most populous of the 30, with ${fmtPop(c.pop)} people (UN, 2023).`);
  if (rankOf(c.code, 'gdp') === 1) facts.push(`${c.name} has the largest economy of the 30: ${fmtGdp(c.gdp)} (UN, 2024).`);
  if (!facts.length) facts.push(`${c.name} sits mid-table on most measures — its most unusual number is unemployment at ${c.unemp.toFixed(1)}% (World Bank, 2024), against a 30-country median of ${medianOf('unemp').toFixed(1)}%.`);
  return facts[0];
}

// --- Compare --------------------------------------------------------------
export function viewCompare(selected) {
  const picked = selected.filter((code) => byCode(code)).slice(0, 4);
  const boxes = COUNTRIES.map((c) => {
    const on = picked.includes(c.code);
    return `<label class="pick${on ? ' on' : ''}"><input type="checkbox" data-compare="${c.code}"${on ? ' checked' : ''} ${!on && picked.length >= 4 ? ' disabled' : ''}> ${esc(c.name)}</label>`;
  }).join('');
  if (picked.length < 2) {
    return `<section class="page-head"><h1>Compare countries</h1><p class="lede">Tick two to four countries and they line up side by side — same figures, same years, same sources.</p></section>
    <section class="panel"><div class="picks">${boxes}</div><p class="more">Pick at least two countries to see the comparison.</p></section>`;
  }
  const cs = picked.map(byCode);
  const legend = cs.map((c, i) => `<span class="legend-item"><span class="swatch" style="background:${COMPARE_COLORS[i]}"></span>${esc(c.name)}</span>`).join('');
  const rows = INDICATORS.map((ind) => `<tr><th scope="row">${ind.label}<span class="row-src">${ind.source}</span></th>${cs.map((c) => `<td class="num">${fmtValue(c, ind.key)}</td>`).join('')}</tr>`).join('');
  const rankRows = INDICATORS.map((ind) => `<tr><th scope="row">${ind.label} rank</th>${cs.map((c) => `<td class="num">#${rankOf(c.code, ind.key)} of 30</td>`).join('')}</tr>`).join('');
  return `
  <section class="page-head">
    <h1>Compare countries</h1>
    <p class="lede">Same figures, same years, same sources — lined up. Tick countries below to change the set (up to four).</p>
  </section>
  <section class="panel"><div class="picks">${boxes}</div>
    <p class="legend">${legend}</p>
    ${groupedBars(cs, ['gdppc', 'life', 'unemp'], COMPARE_COLORS)}
    <div class="table-wrap"><table class="data compare">
      <thead><tr><th>Indicator</th>${cs.map((c) => `<th><a href="${countryLink(c)}">${esc(c.name)}</a></th>`).join('')}</tr></thead>
      <tbody>${rows}${rankRows}</tbody>
    </table></div>
  </section>`;
}

// --- Rankings -------------------------------------------------------------
export function viewRankings(key) {
  const ind = indicatorOf(key || 'pop');
  const tabs = INDICATORS.map((i) =>
    `<a class="tab${i.key === ind.key ? ' on' : ''}" href="#/rankings/${i.key}">${i.label}</a>`).join('');
  const ranked = [...COUNTRIES].sort((a, b) => valueOf(b, ind.key) - valueOf(a, ind.key));
  return `
  <section class="page-head">
    <h1>Rankings</h1>
    <p class="lede">All 30 countries, ranked on one indicator at a time. ${ind.source}.</p>
  </section>
  <section class="panel">
    <nav class="tabs" aria-label="Choose an indicator">${tabs}</nav>
    <h2>Top 10 — ${ind.label}</h2>
    ${hbars(ranked.slice(0, 10).map((c) => ({ c, href: countryLink(c) })), ind.key)}
    <h2 class="gap">The full ranking</h2>
    <ol class="rank-list">${ranked.map((c, i) => `<li><a href="${countryLink(c)}">${esc(c.name)}</a> <span>${fmtShort(c, ind.key)}</span></li>`).join('')}</ol>
    <p class="src-line">${ind.source}. GDP per capita is GDP ÷ population, both UN figures.</p>
  </section>`;
}

// --- Sources --------------------------------------------------------------
export function viewSources() {
  const rows = [
    ['Population (total, 1 July 2023) and annual change 2022 → 2023', 'United Nations, World Population Prospects 2024 revision', '2023', 'Mid-year estimates for every country; the change is the one the UN publishes with the table.'],
    ['GDP at current prices', 'United Nations Statistics Division, national accounts', '2024', 'Nominal GDP in current US dollars; converted at market exchange rates, so currency moves show up in the ranking.'],
    ['GDP per capita', 'Derived on this site: UN GDP ÷ UN population', '2024', 'Not a published series — computed from the two figures above and labelled as derived wherever it appears.'],
    ['Life expectancy at birth', 'United Nations DESA, World Population Prospects 2024', '2023', 'Overall figure (both sexes). The UN publishes male and female separately; this site shows the combined figure.'],
    ['Unemployment rate', 'World Bank, World Development Indicators (modelled ILO estimate)', '2024', 'Share of the labour force without work but available and seeking it. Methods differ by country: where informal work is common, the rate can look low while underemployment is high.'],
    ['World population, 2023 (8.09 billion)', 'United Nations, World Population Prospects 2024', '2023', 'Used only for the “share of the world” line on the overview.'],
  ].map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('');
  return `
  <section class="page-head">
    <h1>Sources &amp; method</h1>
    <p class="lede">Nothing on this site is estimated by us, except GDP per capita, which is one division and says so. Here is where every number comes from.</p>
  </section>
  <section class="panel">
    <div class="table-wrap"><table class="data">
      <thead><tr><th>Figure</th><th>Source</th><th>Year</th><th>Notes</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>
  <section class="panel">
    <h2>Why the years differ</h2>
    <p>Population and life expectancy are 2023 because the UN's World Population Prospects 2024 revision is the latest complete vintage; GDP and unemployment are 2024 because the UN national accounts and the World Bank have published 2024. Mixing vintages is normal for a statistics site — what matters is that each figure carries its own year, which every card and table on this site does.</p>
    <h2>What this site is not</h2>
    <p>It is not an official statistics office, and it covers 30 countries, not the world. The 30 are the world's most populous countries plus the largest economies among the rest — together they hold 76.4% of humanity and most of world GDP, but a small country will not be here. Figures were read from the sources on 28 November 2026; later revisions by the UN or the World Bank will not be reflected until the data is refreshed.</p>
    <h2>Reuse</h2>
    <p>All figures are public statistics; the words, design and code on this site are original. If you quote a number, cite the source named beside it, not this site.</p>
  </section>`;
}
