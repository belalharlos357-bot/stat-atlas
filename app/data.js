// StatAtlas — the figures. Every number below was read from a public
// statistical source on 2026-11-28 and is labelled with that source and
// year wherever the site shows it. GDP per capita is derived in code from
// GDP and population (GDP in $m x 1,000,000 / population).
//
// Sources:
//   pop    — United Nations, World Population Prospects 2024 revision,
//            mid-year population, 1 July 2023; growth is the 2022 -> 2023
//            change published with it.
//   gdp    — United Nations Statistics Division, national accounts,
//            GDP at current prices, 2024, in $m.
//   life   — United Nations DESA, life expectancy at birth, 2023.
//   unemp  — World Bank, unemployment rate (modelled ILO estimate), 2024.

export const SOURCES = {
  pop: 'United Nations, World Population Prospects 2024 — population, 1 July 2023',
  gdp: 'United Nations Statistics Division — GDP, current US$, 2024',
  life: 'United Nations DESA — life expectancy at birth, 2023',
  unemp: 'World Bank — unemployment, modelled ILO estimate, 2024',
};

export const COUNTRIES = [
  { code: 'CHN', name: 'China', region: 'Asia', pop: 1422584933, growth: -0.18, gdp: 18743802, life: 77.95, unemp: 4.6 },
  { code: 'IND', name: 'India', region: 'Asia', pop: 1438069596, growth: 0.89, gdp: 3952244, life: 72.0, unemp: 4.2 },
  { code: 'USA', name: 'United States', region: 'North America', pop: 343477335, growth: 0.57, gdp: 29298000, life: 79.3, unemp: 4.1 },
  { code: 'IDN', name: 'Indonesia', region: 'Asia', pop: 281190067, growth: 0.85, gdp: 1396300, life: 71.15, unemp: 3.3 },
  { code: 'PAK', name: 'Pakistan', region: 'Asia', pop: 247504495, growth: 1.56, gdp: 379120, life: 67.65, unemp: 5.5 },
  { code: 'NGA', name: 'Nigeria', region: 'Africa', pop: 227882945, growth: 2.12, gdp: 252084, life: 54.46, unemp: 3.0 },
  { code: 'BRA', name: 'Brazil', region: 'South America', pop: 211140729, growth: 0.4, gdp: 2185822, life: 75.85, unemp: 7.6 },
  { code: 'BGD', name: 'Bangladesh', region: 'Asia', pop: 171466990, growth: 1.23, gdp: 432742, life: 74.67, unemp: 10.27 },
  { code: 'RUS', name: 'Russia', region: 'Europe', pop: 145440500, growth: -0.1, gdp: 2173386, life: 73.15, unemp: 2.5 },
  { code: 'MEX', name: 'Mexico', region: 'North America', pop: 129739759, growth: 0.88, gdp: 1852723, life: 75.07, unemp: 2.7 },
  { code: 'ETH', name: 'Ethiopia', region: 'Africa', pop: 128691692, growth: 2.64, gdp: 142275, life: 67.31, unemp: 3.4 },
  { code: 'JPN', name: 'Japan', region: 'Asia', pop: 124370947, growth: -0.5, gdp: 4026211, life: 84.71, unemp: 2.6 },
  { code: 'PHL', name: 'Philippines', region: 'Asia', pop: 114891199, growth: 0.81, gdp: 461618, life: 69.83, unemp: 2.2 },
  { code: 'EGY', name: 'Egypt', region: 'Africa', pop: 114535772, growth: 1.7, gdp: 306907, life: 71.63, unemp: 7.2 },
  { code: 'COD', name: 'DR Congo', region: 'Africa', pop: 105789731, growth: 3.31, gdp: 75322, life: 61.9, unemp: 4.6 },
  { code: 'VNM', name: 'Vietnam', region: 'Asia', pop: 100352192, growth: 0.67, gdp: 476388, life: 74.59, unemp: 1.4 },
  { code: 'IRN', name: 'Iran', region: 'Asia', pop: 90608707, growth: 1.21, gdp: 448092, life: 77.65, unemp: 9.2 },
  { code: 'TUR', name: 'Türkiye', region: 'Asia', pop: 87270501, growth: 0.24, gdp: 1323255, life: 77.16, unemp: 8.4 },
  { code: 'DEU', name: 'Germany', region: 'Europe', pop: 84548231, growth: 0.55, gdp: 4659929, life: 81.38, unemp: 3.4 },
  { code: 'THA', name: 'Thailand', region: 'Asia', pop: 71702435, growth: -0.05, gdp: 526518, life: 76.41, unemp: 0.7 },
  { code: 'GBR', name: 'United Kingdom', region: 'Europe', pop: 68682962, growth: 0.74, gdp: 3685881, life: 81.3, unemp: 4.1 },
  { code: 'TZA', name: 'Tanzania', region: 'Africa', pop: 66617606, growth: 2.95, gdp: 79236, life: 67.0, unemp: 2.6 },
  { code: 'FRA', name: 'France', region: 'Europe', pop: 66438822, growth: 0.24, gdp: 3160443, life: 83.33, unemp: 7.4 },
  { code: 'ZAF', name: 'South Africa', region: 'Africa', pop: 63212384, growth: 1.34, gdp: 401145, life: 66.14, unemp: 33.2 },
  { code: 'ITA', name: 'Italy', region: 'Europe', pop: 59499453, growth: -0.2, gdp: 2380825, life: 83.72, unemp: 6.8 },
  { code: 'KEN', name: 'Kenya', region: 'Africa', pop: 55339003, growth: 2.0, gdp: 120340, life: 63.65, unemp: 5.4 },
  { code: 'ARG', name: 'Argentina', region: 'South America', pop: 45538401, growth: 0.29, gdp: 638365, life: 77.39, unemp: 7.9 },
  { code: 'ESP', name: 'Spain', region: 'Europe', pop: 47911579, growth: 0.17, gdp: 1722746, life: 83.67, unemp: 9.93 },
  { code: 'CAN', name: 'Canada', region: 'North America', pop: 39299105, growth: 1.23, gdp: 2270076, life: 82.63, unemp: 6.5 },
  { code: 'AUS', name: 'Australia', region: 'Oceania', pop: 26451124, growth: 0.95, gdp: 1830610, life: 83.92, unemp: 4.1 },
];

export const REGIONS = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'];

// GDP per capita, current US$, derived from the two published figures.
export function gdpPerCapita(c) {
  return (c.gdp * 1e6) / c.pop;
}

export function byCode(code) {
  return COUNTRIES.find((c) => c.code === code) || null;
}

// Rank of a country (1 = highest) on one indicator across the 30.
export function rankOf(code, key) {
  const sorted = [...COUNTRIES].sort((a, b) => valueOf(b, key) - valueOf(a, key));
  return sorted.findIndex((c) => c.code === code) + 1;
}

export function valueOf(c, key) {
  return key === 'gdppc' ? gdpPerCapita(c) : c[key];
}

export function medianOf(key) {
  const vals = COUNTRIES.map((c) => valueOf(c, key)).sort((a, b) => a - b);
  const n = vals.length;
  return n % 2 ? vals[(n - 1) / 2] : (vals[n / 2 - 1] + vals[n / 2]) / 2;
}

export const INDICATORS = [
  { key: 'pop', label: 'Population', unit: 'people', source: SOURCES.pop },
  { key: 'growth', label: 'Population change', unit: '% per year', source: SOURCES.pop },
  { key: 'gdp', label: 'GDP', unit: 'US$ millions', source: SOURCES.gdp },
  { key: 'gdppc', label: 'GDP per capita', unit: 'US$', source: SOURCES.gdp + ' (per capita = GDP ÷ population)' },
  { key: 'life', label: 'Life expectancy', unit: 'years', source: SOURCES.life },
  { key: 'unemp', label: 'Unemployment', unit: '% of labour force', source: SOURCES.unemp },
];

export function indicatorOf(key) {
  return INDICATORS.find((i) => i.key === key) || INDICATORS[0];
}
