# Ringtail Jungle Walk

![Concept art: Tito the ring-tailed coati trots along a river clearing past fruit, a toucan and a dozing jaguar.](docs/concept-art.svg)

A gentle jungle walk for children: play a ring-tailed coati, collect fruit and meet animals. In Spanish.

> Unofficial, non-commercial fan project inspired by an older game. It is not affiliated with or endorsed by that game's creators or rights holders.

**Play it:** https://ringtail-jungle-walk.vercel.app

## Features

- Three themed jungle zones — the River Clearing, the Jaguar Den, and
  the Jungle Heart — on a scrolling 1800×1200 world.
- Four collectible kinds (fruits, birds, mammals, insects), each worth
  different points and each triggering a bilingual educational fact
  card about jungle animals.
- Thorn hazards that slow Tito to half speed inside their radius —
  gentle obstacles, never lethal.
- A ringed-tail coati protagonist rendered procedurally, camera that
  follows smoothly, particle bursts, and a zone-clear celebration.
- Score attack and a full three-zone victory flow with instant restart.

## How to play / controls

Open `game/index.html` in any modern browser.

- **Arrow keys / WASD** — move Tito around the jungle.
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
- `docs/` — build plan, playtest notes, known issues.

## Roadmap / known issues

Possible extensions: spoken fact narration via speech synthesis,
mini-games (jungle rhythm, animal matching), more zones, a parent
gate, and persistent high scores. Known limitations: procedural art
only, no audio, and all facts are original writing — the real game's
content is unrecoverable from a filename. See `docs/KNOWN_ISSUES.md`.

## Credits

- Code, art and text in this repository: the project author, with AI assistance.

## License

MIT, see [LICENSE](LICENSE). It covers this project's own code, art and text.
