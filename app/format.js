// StatAtlas — number formatting. One job: turn raw figures into the
// readable strings the pages show, with no rounding that hides a real
// difference between two countries.

export function fmtInt(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function fmtPop(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + ' bn';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + ' m';
  return fmtInt(n);
}

export function fmtGdp(millions) {
  if (millions >= 1e6) return '$' + (millions / 1e6).toFixed(2) + ' tn';
  if (millions >= 1e3) return '$' + (millions / 1e3).toFixed(1) + ' bn';
  return '$' + fmtInt(millions) + ' m';
}

export function fmtMoney(n) {
  return '$' + fmtInt(n);
}

export function fmtPct(n, digits = 2) {
  return (n >= 0 ? '+' : '') + n.toFixed(digits) + '%';
}

export function fmtYears(n) {
  return n.toFixed(2).replace(/\.?0+$/, '') + ' yrs';
}

export function fmtValue(c, key) {
  if (key === 'pop') return fmtPop(c.pop) + ' (' + fmtInt(c.pop) + ')';
  if (key === 'growth') return fmtPct(c.growth);
  if (key === 'gdp') return fmtGdp(c.gdp);
  if (key === 'gdppc') return fmtMoney((c.gdp * 1e6) / c.pop);
  if (key === 'life') return c.life.toFixed(2) + ' yrs';
  if (key === 'unemp') return c.unemp.toFixed(2) + '%';
  return String(c[key]);
}

// Short form for table cells and chart labels.
export function fmtShort(c, key) {
  if (key === 'pop') return fmtPop(c.pop);
  if (key === 'growth') return fmtPct(c.growth);
  if (key === 'gdp') return fmtGdp(c.gdp);
  if (key === 'gdppc') return fmtMoney((c.gdp * 1e6) / c.pop);
  if (key === 'life') return c.life.toFixed(1);
  if (key === 'unemp') return c.unemp.toFixed(1) + '%';
  return String(c[key]);
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
