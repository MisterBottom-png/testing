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

## In progress
- Phase 2 Characters and Phase 6 town are being built in parallel worktrees and merged in plan order.

## Open issues
- An empty teal bar shows above the dialogue panel in the talk view (seen in 1.4 shots). To check with Phase 2 work.
- "Who do you see most days?" uses the same line pool as "What keeps you busy?" until Phase 4a gives each resident their own lines.

## Next step
- Phase 2 Characters (merge and review).
