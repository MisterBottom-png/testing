# Fix plan progress

Spoiler-free. Updated after every task. Branch: `fix-plan`.

## Environment notes
- Node 24 is required (`--test-isolation`). This container has Node 22, so Node 24.23 was placed at `/opt/node24/bin`. Put it first on `PATH`.
- Chromium: `CHROMIUM=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.
- Production server: `HOST=127.0.0.1 npm start` (port 3000, or `PORT=...`).
- Review screenshots: `node scripts/shots.mjs <scenes.json> <outdir>` seeds a save and captures 400 × 800 frames from the production build.

## Baseline (before any change)
- `npm run build`: pass. `npm test`: 23/23 pass. `npm run browser`: pass. `node tests/streets.mjs`: pass.

## Done
- Setup: source imported, baseline recorded, `scripts/shots.mjs` added.
- Refactor (no visual change, checked by pixel diff): building kit moved to `src/kit.ts`, town and room geometry to `src/buildings.ts`, figures to `src/figures.ts`. This lets art and gameplay work proceed in separate files.

- 1.1 Light by the clock: `src/light.ts` table blended every frame (no jumps), sun moves, lanterns light the street after dusk, rain greys the sky and wets the ground, sky reflected in wet stone. Checked at 12:00, 17:30, 18:45, 22:00, rain, inside.
- 1.2 Place labels: the top label names the street or square you stand in; the building name shows only at its door or inside (EN/RU/ET).
- 1.3 Portrait view: about 80° across on portrait phones; new games start looking slightly up.
- 1.4 Small bugs: quotes added once (language-correct marks); word question hidden until the tally is turned; map squares numbered to match the list, mill/cathedral/inn/hall have their own shapes; "What keeps you busy?" answers with the resident's own line.
- 1.5 Speed readout: Settings → "Show speed", off by default; frames per second and 95th-percentile frame time over 10 s; "Copy result" copies screen size, pixel ratio and graphics setting.

- Phase 2 Characters (merged from a parallel branch): one face style painted in code for all 32 residents (no photo faces on 3D heads), bodies with headwear, garments and a trade prop, blinking and mouth shapes, poses (idle, walk, talk, listen, sit, hand over, carry, work), named standing points per place. Near-view figures are ~1,650–2,160 triangles, a little over the ~1,500 target. Residents step aside if they would stand inside the camera.
- Phase 3.1–3.2 Aim and tap: the action button names what the centre dot points at ("Talk to Leena", "Open the door · Mortuary", an object's action); tap or E does it, through the same actions as "Look around". The aimed thing is lit a little; no icons.
- Phase 3.4 Walking matters: the map walks you only to places already reached on foot; Accessibility → "Travel to any place from the map" lifts this. The controls line hides once you have walked a few steps. Journal hints stay on request in three steps and can be switched off.
- Phase 4a (merged from a parallel branch): a sheet per resident (`src/people.ts`), questions built from it minus what was asked, "Ask about a journal entry" (pick, preview who hears, confirm), two overheard street scenes for the everyday word, `localIntent` understands names, places, records and "not", and offers choices when unsure.
- Phase 4.5 parts 3–4: "Play with sound?" once after the first New game; sound button in the game menu; Live services says in one line why voice is silent.
- Phase 5 Player-made theories: the hearing shows only the player's own named theories; a theory exists once two entries are pinned, related and named. "Ask about this" puts it to a present witness and keeps the reply beside it (a private question costs two town minutes). A wrong public claim reaches the household at the next morning petition; a correction restores the counter and the household remembers; persisting without a new fact gets the same answer. Conclusion actions appear only with a qualifying theory. What the player believes is kept apart from what the town records. Save version 5 (v4 saves load; old pairs stay unnamed).

## In progress
- Phase 2 Characters and Phase 6 town are being built in parallel worktrees and merged in plan order.

## Open issues

- "Who do you see most days?" uses the same line pool as "What keeps you busy?" until Phase 4a gives each resident their own lines.

## Next step
- Phase 2 Characters (merge and review).
