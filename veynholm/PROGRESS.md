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

## In progress
- Phase 1 Quick wins.

## Open issues
- None yet.

## Next step
- Phase 1.1 lighting table in `src/world.ts` and `src/environment.ts`.
