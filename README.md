# Signal Box No. 9 — a point-and-click adventure

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/vivivexa/signal-box-no9/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/vivivexa/signal-box-no9/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

Night shift in a railway signal box. The 21:40 down train is coming, and the road is yours to set: read the telegraph tape, pull levers 2 and 4, fit the spare fuse, and light the signal green before she reaches the box.

## How to play

- **Mouse:** click a hotspot (telegraph, lever frame, signal). Click an inventory object to select it, then click where it belongs. Click Elias for a hint.
- **Keyboard:** `Tab` cycles hotspots, `Enter`/`Space` uses one, `1`–`5` pull levers, `H` hint, `R` restart the night.
- The scene shows a painted signal box with Elias the signalman, three labelled hotspots, a live dialogue line, a shift log, and an inventory strip (signal lamp + fuse, growing as the night goes on).

## The puzzle chain

1. **Read the telegraph** — the tape prints the road: *DOWN 21:40 · LEVERS 2 AND 4 · THEN GREEN*.
2. **Pull levers 2 and 4** — wrong levers set sidings and Elias says so; the right pair locks the road.
3. **Fit the fuse** — select the fuse in the inventory strip, then click the signal cabinet.
4. **Light the signal** — green over a set road, and the train answers with a whistle.
5. **Watch her through** — the 21:40 crosses the dusk window; the shift log closes and a ticket stub joins your satchel.

## Run it

Static files only, no network requests. Serve `game/` with any static server, or:

```sh
node serve.ts   # http://localhost:8080
```

Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/dossier.json`.

## Structure

- `game/src/config.js` — palette and scene geometry
- `game/src/state.js` — puzzle state machine (telegraph → levers → fuse → signal → train)
- `game/src/scene.js` — painted interior, dusk window, train, lever frame, signal
- `game/src/character.js` — Elias the signalman
- `game/src/hotspots.js` — hotspot hit-testing and verb-label affordances
- `game/src/dialogue.js` — title bar, dialogue line, shift log, progress
- `game/src/inventory.js` — inventory strip and item icons
- `game/src/input.js` — pointer and keyboard input
- `game/src/audio.js` — WebAudio synth (telegraph, clunks, whistle)
- `game/src/shots.js` — staged screenshot states (`?shot=cover|mid|signal|ending`)
- `main.ts` — dossier hand-in; `vendor/makefun-game.ts` — make.fun kit library, unchanged

MIT licensed. An original game for the [make.fun point-and-click bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
