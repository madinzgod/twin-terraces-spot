# Twin Terraces — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/madinzgod/twin-terraces-spot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/madinzgod/twin-terraces-spot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Two pictures. One of them lies — ten times per world.

**Twin Terraces** is a daylight spot-the-difference hunt across four
hand-painted-by-code worlds: sunrise rice terraces, a glass-clear reef,
a volcano crater lake, and coffee rows above the clouds. Every world
hides exactly ten differences: recolourings, disappearances, arrivals,
turnarounds and drifts, all drawn by the game's own canvas painters —
no image files, no network, no build step.

## How to play

- Click either picture where the two disagree. A green ring and check
  badge mark the find on **both** panels, and the red **STILL HIDING**
  counter drops.
- A miss costs 5 seconds and reports **warm** or **cold**.
- Finds build a streak multiplier; the loupe hint rings one hiding
  place for −40 points (3 per world).
- Hold **B** (or the BLINK button) to flash the honest picture over
  the lying one and watch the lies jump.
- Arrow keys aim a crosshair, Enter marks — full keyboard play.
- 2:30 per world, time bonus for finishing early, synthesized sound.

4 worlds × 10 lies = **40 differences** in this edition. The right
panel is never a second image: it is the same painting re-run with ten
mutations applied, so every difference is fair, findable, and exactly
where its marker lands.

## Run it

Serve `game/` with any static file server and open `index.html`, or
just open the file in desktop Chrome. The hand-in program is
`main.ts` (Node 22): it copies `game/` and `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json`
with the kit's `buildDossier`.

## Layout

- `game/index.html` — page, HUD, panel captions
- `game/style.css` — bright daylight chrome
- `game/src/scenes-daylight.js` — the four worlds and their ten lies each
- `game/src/paint-objects.js` — every paintable object, drawn with code
- `game/src/game-state.js` — finds, streaks, timer, hints, blink-compare
- `game/src/audio-synth.js` — synthesized sound, no audio files
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

Entered in the make.fun bounty:
https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

MIT licensed — see `LICENSE`.
