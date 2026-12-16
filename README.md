# Twin Terraces — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/madinzgod/twin-terraces-spot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/madinzgod/twin-terraces-spot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Two pictures. One of them lies — twelve times per world, 384 times in all.

**Twin Terraces** is a daylight spot-the-difference campaign across 32
hand-painted-by-code worlds — sunrise rice terraces, a glass-clear reef,
lantern markets, glacier ice, desert oases, harbor dawns and 26 more
painted places. Every world hides twelve differences: recolourings, disappearances,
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
- The HUD tracks the whole campaign: **CAMPAIGN n/384** across all
  32 worlds, cleared worlds ticked on their chips.
- Hold **B** (or the BLINK button) to flash the honest picture over
  the lying one and watch the lies jump.
- Arrow keys aim a crosshair, Enter marks — full keyboard play.
- A shrinking clock per world (2:30 down to 2:10), time bonus for
  finishing early, synthesized sound, world chips to jump between the
  32 scenes, and a campaign score across all of them.
- Four modes on one button: **Campaign** (the classic clock),
  **Sprint** (half the clock, double every score), **Relaxed**
  (no clock pressure at all) and **Versus 2P** hotseat — two hunters
  share one screen, a find keeps your turn, a miss passes it, and the
  versus scoreboard crowns the winner of every world.
- **Daily Forge** and **Endless Forge**: seeded remixes re-lie a
  painted world with twelve fresh differences — Daily is the same
  forged picture for everyone today, Endless rolls a new seed every
  press, so the 384 campaign lies become an unbounded hunt.
- A **trophy shelf** under the world chips collects every S/A/B/C
  grade you earn, your best streak, lifetime accuracy and forge
  clears.
- A **FEVER meter** fills with your streak; at streak ×5 it ignites
  and every find pays double until a miss cools it. Finds burst
  confetti over both panels, and every cleared world earns a
  **S/A/B/C grade** from time left and misses.

32 worlds × 12 lies = **384 differences** in this edition — the
32-world atlas merged under the fever meter, confetti and S–C grades,
nearly five times the 80-lie cut, now doubled again in play surface:
Versus 2P hotseat, Daily/Endless Forge remixes and a trophy shelf on
top of the campaign. A seeded detail layer then doubles the painted
density again — ~110 grass tufts, flower dots, pebbles, bush
silhouettes and cloud puffs per world, pixel-identical on both
panels — and every actor is painted 12% bolder around its own centre,
so the pictures read rich at a glance and every marker still lands
exactly on its lie. The right panel is never a second image: it is
the same painting re-run with twelve mutations applied, so every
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
  32 world chips and the footer fit one screen
- `game/src/scenes-daylight.js` — worlds 1-16, their twelve lies
  each, and the painted backgrounds
- `game/src/scenes-expansion.js` — worlds 17-32 plus the seeded forge
- `game/src/paint-objects.js` — every paintable object, drawn with code
- `game/src/game-state.js` — finds, streaks, timer, hints, blink-compare
- `game/src/audio-synth.js` — synthesized sound, no audio files
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

Entered in the make.fun bounty:
https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

MIT licensed — see `LICENSE`.
