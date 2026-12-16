# Twin Terraces — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/madinzgod/twin-terraces-spot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/madinzgod/twin-terraces-spot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Two pictures. One of them lies — ten times per world, eighty times in all.

**Twin Terraces** is a daylight spot-the-difference campaign across eight
hand-painted-by-code worlds: sunrise rice terraces, a glass-clear reef, a
volcano crater lake, coffee rows above the clouds, a lantern market waking
up, blue glacier ice, a desert oasis, and fishing boats at harbor dawn.
Every world hides exactly ten differences: recolourings, disappearances,
arrivals, turnarounds and drifts, all drawn by the game's own canvas
painters — no image files, no network, no build step.

## How to play

- Click either picture where the two disagree. A green ring and check
  badge mark the find on **both** panels, and the red **STILL HIDING**
  counter drops.
- A miss costs 5 seconds and reports **warm** or **cold**.
- Finds build a streak multiplier; the hint rings one hiding
  place for −40 points (3 per world).
- Hover either picture and a brass-rimmed **2× magnifier loupe**
  follows your mouse, enlarging paint, markers and all — park it over
  a suspect corner and compare. Birds drift and light shimmers over
  both panels in identical pixels, so the living air never fakes a lie.
- The HUD tracks the whole campaign: **CAMPAIGN n/80** across all
  eight worlds, cleared worlds ticked on their chips.
- Hold **B** (or the BLINK button) to flash the honest picture over
  the lying one and watch the lies jump.
- Arrow keys aim a crosshair, Enter marks — full keyboard play.
- A shrinking clock per world (2:30 down to 2:10), time bonus for
  finishing early, synthesized sound, world chips to jump between the
  eight scenes, and a campaign score across all of them.
- Three modes on one button: **Campaign** (the classic clock),
  **Sprint** (half the clock, double every score) and **Relaxed**
  (no clock pressure at all).
- A **FEVER meter** fills with your streak; at streak ×5 it ignites
  and every find pays double until a miss cools it. Finds burst
  confetti over both panels, and every cleared world earns a
  **S/A/B/C grade** from time left and misses.

8 worlds × 10 lies = **80 differences** in this edition — double the
40 of the first cut, with four brand-new painted backgrounds (market
awnings and bunting, glacier peaks, oasis dunes and pool, harbor dock
and sunrise glitter). A seeded detail layer then doubles the painted
density again — ~110 grass tufts, flower dots, pebbles, bush
silhouettes and cloud puffs per world, pixel-identical on both
panels — and every actor is painted 12% bolder around its own centre,
so the pictures read rich at a glance and every marker still lands
exactly on its lie. The right panel is never a second image: it is
the same painting re-run with ten mutations applied, so every
difference is fair, findable, and exactly where its marker lands.

## Run it

Serve `game/` with any static file server and open `index.html`, or
just open the file in desktop Chrome. The hand-in program is
`main.ts` (Node 22): it copies `game/` and `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json`
with the kit's `buildDossier`.

## Layout

- `game/index.html` — page, HUD, panel captions
- `game/style.css` — bright daylight chrome, compact enough that all
  eight world chips and the footer fit one screen
- `game/src/scenes-daylight.js` — the eight worlds, their ten lies
  each, and the eight painted backgrounds
- `game/src/paint-objects.js` — every paintable object, drawn with code
- `game/src/game-state.js` — finds, streaks, timer, hints, blink-compare
- `game/src/audio-synth.js` — synthesized sound, no audio files
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

Entered in the make.fun bounty:
https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

MIT licensed — see `LICENSE`.
