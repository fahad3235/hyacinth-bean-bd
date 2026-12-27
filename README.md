# Hyacinth Bean BD — শিম

Offline bilingual (EN/বাংলা) field guide to country bean / hyacinth bean
(shim, *Lablab purpureus*) in Bangladesh. Factory run #765.

**Live:** https://fahad3235.github.io/hyacinth-bean-bd/

## Problem

Shim is grown in all 64 districts, yet its farm average (~9.2 t/ha, BBS
2024-25) sits far below the FRG 2024 goal (25 ± 2.5 t/ha), and dated BBS
prices swung from Tk 149/kg (Oct 2024) to Tk 17/kg (Feb 2025). Growers and
students need the verified figures — production, districts, varieties,
season, seed rate, IPM order, nutrition — in one offline page, in Bangla
and English, with estimates clearly separated from measured facts.

## Features

- **Guide** — 9 source-labelled facts (BBS Yearbook 2025, BARC FRG 2024,
  AIS BAMIS, Banglapedia, FCT Bangladesh 2013, published trials).
- **Varieties** — 8 entries (BARI Sheem-1/-2/-3/-6/-7, IPSA Sheem-2,
  Sikribi, local types), searchable, season-filterable, favourites persisted.
  Only verified trial numbers attached; trial yields labelled as trials.
- **Planner** — area in decimal/acre/hectare × three benchmarks kept apart
  (farm 9.2, Banglapedia 10–12, FRG 25 ± 2.5 t/ha), seed at BBS 800 g/acre,
  optional value at your own price. Validated inputs.
- **Kitchen** — nutrition scaler from FCT Bangladesh 2013 raw values
  (29 kcal, 2.4 g protein per 100 g), with cook-thoroughly warning.
- **Grow log** — localStorage entries (sow/pick/sell/use/note), no-future-date
  validation, totals, JSON export / strict import / typed-DELETE erase.
- **Quiz** — 8 bilingual questions, best score persisted.
- EN/বাংলা toggle persisted, Bengali digits, responsive to 390 px,
  zero network requests, works fully offline.

## Stack

Vanilla HTML/CSS/JS. No dependencies, no build step, no secrets.
`js/core.js` holds data + pure logic (shared by browser and Node tests);
`js/app.js` is the UI.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/hyacinth-bean-bd.git
cd hyacinth-bean-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 89 unit tests
node tests/smoke.mjs      # 42 headless-Chromium checks @1280 + @390
```

## Environment

No environment variables. All state is in browser localStorage
(`hb-lang`, `hb-favs`, `hb-log`, `hb-best`).

## Deployment

GitHub Pages, `main` branch, root folder. Static files only.

## Limitations

- Planner outputs are estimates from labelled benchmarks, not predictions.
- Prices shown are dated BBS monthly averages, not live market prices.
- No pesticide dosages — IPM order only; confirm products/doses with your
  Upazila Agriculture Officer.
- Variety yields quoted are trial figures from named sites/seasons, not
  farm averages.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md). Built 2026-12-27,
MUSE Project Factory Ω run #765 (16:00 slot).
