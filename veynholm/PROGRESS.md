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
- Paused on the owner's request (2026-12-06). Work below is saved; nothing is half-committed.
- Two finished parallel branches are not merged yet. They are kept in `docs/pending/unmerged-branches.bundle` (they only existed in the old container):
  - town (6.1–6.4 and 3.3 objects): `git fetch docs/pending/unmerged-branches.bundle worktree-agent-a3a66f7a0115e7c07:town`
  - server (4.6 key protection, 4.3 live small talk, 4.4 decisions): `git fetch docs/pending/unmerged-branches.bundle worktree-agent-ade41db4c29460b3f:server`
  - Run these from the repository root with the path `veynholm/docs/pending/unmerged-branches.bundle`.
- Art task added (see `ART-TASK.md`): not started. openrouter.ai answered the public models list (HTTP 200) from this session, so it is reachable. No key has been written and no image has been made; spend so far $0.

## Open issues

- `tests/browser.mjs` fails at `click("journal")` after the market aftermath (around the "theories" part and again near the end): the button keeps being replaced, so the HUD seems to be redrawn over and over. A short screenshot probe at the market showed no redraws, so the cause is not found yet. `npm test`, streets and market-watch pass; alternate-routes was failing before Phase 5's last change and needs a rerun.
- Town branch notes for the merge: `hears()` uses `screened(s)`; wet flag lives in `src/terrain.ts`; actors should use `doorPoint(site, k)` in `World.sync`; remove the `globalThis.veyWorld` set in `makeTown` (main has a `?debug` hook); trade rooms have no aim ids; the north gate view uses 193 draw calls; night rain sky is too bright blue.

## Next step
1. Find why the HUD is redrawn at the market (log who calls `paintHud()` while the browser test runs: `world.onPlace` flipping vs `paint()`), fix it, and get `tests/browser.mjs` and `tests/alternate-routes.mjs` green. Commit.
2. Art task, step one: put the key in `.env` as `OPENROUTER_API_KEY` (never commit it), read the OpenRouter docs for openai/gpt-image-2.6-sunburst, write `scripts/art.mjs` (`plan`, `generate`, `edit`, `validate`, ledger in `.runtime/art-ledger.json`), then make ONE medium test image (the style sheet), record its real cost here and estimate the batch against ART_BUDGET_USD (default 5.00).
3. Then continue the fix plan in order: merge the town branch, write `tests/touch.mjs`, merge the server branch and wire 4b, 4.5.1–2 voice plan, Phase 7, 8, 9, final report. Fold the art into phases 2 and 6 and the journal/map as `ART-TASK.md` says.
