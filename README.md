# Coati Guri en la Selva

![Concept art: Guri the ring-tailed coati trots along a river clearing past fruit, a toucan and a dozing jaguar.](docs/concept-art.svg)

## Overview

Coati Guri en la Selva ("Coati Guri in the Jungle") is a Spanish-language
demo whose only surviving artifact is the installer filename
`guri-demo_setup.exe`. The audit docs suggest a children's or
educational jungle game starring a coati — a real jungle animal, member
of the raccoon family, famous for its ringed tail. This tribute
implements an original kid-friendly jungle explorer consistent with
that evidence: no enemies, no fail states, just collecting, learning,
and reaching the exit of each zone.

## Features

- Three themed jungle zones — the River Clearing, the Jaguar Den, and
  the Jungle Heart — on a scrolling 1800×1200 world.
- Four collectible kinds (fruits, birds, mammals, insects), each worth
  different points and each triggering a bilingual educational fact
  card about jungle animals.
- Thorn hazards that slow Guri to half speed inside their radius —
  gentle obstacles, never lethal.
- A ringed-tail coati protagonist rendered procedurally, camera that
  follows smoothly, particle bursts, and a zone-clear celebration.
- Score attack and a full three-zone victory flow with instant restart.

## How to play / controls

Open `game/index.html` in any modern browser.

- **Arrow keys / WASD** — move Guri around the jungle.
- **Enter** — start from the title screen, or restart after victory.

Collect the required number of items in each zone (shown in the HUD)
to activate the golden SALIDA portal, then walk into it. Every pickup
displays a fact card for a few seconds — there is no penalty for missing
items, and no way to lose. Reach the portal in all three zones to win. Because there is
no combat and no timer, the game is equally suited to a first-time
young player and to a parent playing alongside them.

## Getting started / run

No build step, dependencies, bundler, or network access. Open
`game/index.html` directly in a browser. To run the verification suite:

```
node --check game/js/*.js game/tests/*.js
node game/tests/smoke.js
```

The smoke suite runs 17 headless checks covering data sanity, movement,
hazard slowdown, collection and portal flow, zone transitions, fact
cards, the complete three-zone victory path, and world bounds clamping.

## Game content

- **El Claro del Río** — the River Clearing; 8 items needed, the
  gentlest zone with open sightlines.
- **La guarida del jaguar** — the Jaguar Den; 10 items, a darker
  palette and tighter thorn placement.
- **El corazón de la selva** — the Jungle Heart; 12 items, the finale.

Each zone scatters extra collectibles beyond the quota, so exploration
is rewarded even after the portal unlocks. Fact cards cover real
jungle wildlife — coatis, toucans, jaguars, anacondas, condors, sloths,
capuchins, and butterflies — written in the spirit of a children's
educational title.

## Project structure

- `game/js/data.js` — world dimensions, player stats, zone definitions,
  item kinds with scores and facts, and hazard tuning.
- `game/js/sim.js` — pure simulation: movement, hazard slowdown,
  collection, portal logic, zone flow. No DOM access, fully
  headless-testable.
- `game/js/render.js` — canvas renderer: jungle scenery, trees,
  hazards, collectibles, portal, coati sprite with animated ringed
  tail, particles, HUD, fact cards, and title/victory screens.
- `game/js/game.js` — keyboard input and requestAnimationFrame shell.
- `game/tests/smoke.js` — 17 headless checks.
- `wiki/` — evidence audit and design notes.
- `docs/` — build plan, playtest notes, known issues.

## Roadmap / known issues

Possible extensions: spoken fact narration via speech synthesis,
mini-games (jungle rhythm, animal matching), more zones, a parent
gate, and persistent high scores. Known limitations: procedural art
only, no audio, and all facts are original writing — the real game's
content is unrecoverable from a filename. See `docs/KNOWN_ISSUES.md`.

## Background / history

Coati Guri en la Selva appears in old-game archives only as a Spanish
title and an installer filename. Coatis are real animals native to
Central and South American jungles — the game's premise almost
certainly casts one as a child-friendly explorer, a common formula for
LATAM educational demos of the era. This tribute preserves that
premise with original code, writing, and art.

## Credits

All code, writing, art, and design in this repository are original work
for this tribute. No assets were extracted from the source archive.

## Disclaimer / no affiliation

Unofficial fan project for archival and educational purposes. Not
affiliated with or endorsed by the original developers or any rights
holder. All trademarks belong to their respective owners.

## License

MIT License — see `LICENSE`.
