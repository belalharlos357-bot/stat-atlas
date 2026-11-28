# StatAtlas — National statistics, compared

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/belalharlos357-bot/stat-atlas/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/belalharlos357-bot/stat-atlas/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Thirty countries side by side: population, population change, GDP, GDP per
capita, life expectancy and unemployment — every figure with its source and
year. A static site (no build step, no network requests) that runs in a
desktop browser and on a phone.

## What it does

- **Overview** — the 30 countries together (6.18 billion people, $89.4 trillion
  of GDP), top-10 bars for population and GDP, longest lives, fastest growers,
  and a search box.
- **Countries** — the full table of 30 countries × 6 indicators, searchable,
  filterable by region, sortable by any column.
- **Country pages** — six stat cards (each with source, year and rank out of 30),
  the country against the 30-country median, and its closest neighbours by size.
- **Compare** — pick any two to four countries for a side-by-side table, rank
  rows and grouped bar charts. The pick survives reloads (localStorage, with an
  in-memory fallback).
- **Rankings** — all 30 ranked on each indicator in turn.
- **Sources** — where every number comes from and why the years differ.

## Data

All figures were read from public sources on 28 November 2026:

| Figure | Source | Year |
|---|---|---|
| Population, annual change | United Nations, World Population Prospects 2024 | 2023 |
| GDP, current US$ | United Nations Statistics Division, national accounts | 2024 |
| GDP per capita | Derived: UN GDP ÷ UN population | 2024 |
| Life expectancy at birth | United Nations DESA | 2023 |
| Unemployment | World Bank, modelled ILO estimate | 2024 |

## Run it

Serve `app/` with any static server and open `index.html`, e.g. `node serve.ts`
in the kit's starter, or `python3 -m http.server` inside `app/`.

## Hand-in

`main.ts` (Node 22) copies `app/` and `screenshots/` to `/output` (or
`$MAKEFUN_OUTPUT_DIR`) and writes `/output/dossier.json` with the vendored
`buildDossier` from `vendor/makefun-frontend.ts` (kit copy, unchanged).
