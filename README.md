# AERIS — Ring Runner

[![make.fun bounty](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/Dongdong412825/aeris-ring-runner/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/Dongdong412825/aeris-ring-runner/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

An original arcade flight game built for the make.fun bounty
["Make the best flight game"](https://make.fun/bounty/best-flight-game-20261219-1200).
It plays offline in a desktop browser from
one static file (`game/index.html`), keyboard and mouse, no network requests.

Chase view over procedural terrain: thread every golden target ring, scoop
fuel stars, mind the towers and balloons, then land gently on the strip at
Aeris Field. The HUD shows altitude, airspeed and heading, with lit analogue
gauges (airspeed in knots, altimeter in feet), an attitude ball, vertical
speed, compass tape, throttle and fuel bars.

## Courses

- **Meadow Dawn** — 10 wide rings over green fields and a river.
- **Canyon Dusk** — 12 tighter rings between red mesas and radio towers at sunset.
- **Alpine Gale** — 14 rings over snowfields with gusting crosswind.

## Controls

- Arrow keys / WASD — bank, climb, dive (mouse steers too)
- Shift / Ctrl (or + / −) — throttle
- P pause · M mute · R restart · H help

Below about 58 knots she stalls and the nose drops. After the last ring, cross
the runway threshold slow and shallow and touch down on the strip; your grade
(S–D) reflects rings threaded, time and fuel left. Engine and chime sounds are
synthesised with WebAudio — no audio files.

## Run

Open `game/index.html` in Chrome, or serve the folder with any static server.
`main.ts` (Node 22) is the make.fun hand-in program: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` using the
vendored kit library in `vendor/makefun-game.ts`.

MIT licensed. All art, names and sounds are original to this entry.
