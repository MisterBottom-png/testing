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

- Browser test fix: the flaky "journal" click came from an overheard market scene (day 2+, 08:00–11:00) opening on its own over the control on slow runs. Tests now close such a scene and press again (`tests/click.mjs`). browser, alternate-routes (ru/et/en) and journal-cases pass.

## Art (addition, see ART-TASK.md)
- Model `openai/gpt-image-2.6-sunburst` on OpenRouter, POST `/api/v1/images` with `aspect_ratio`, `quality`, `background`, `output_format`, `input_references` (from the model page). No size parameter: game files are resized by the script. "complexity" is not a documented field for this model, so it is not sent.
- `scripts/art.mjs`: `plan`, `generate <id|group|all>`, `edit <id> <input>`, `optimise`, `validate`, `provenance`. Ledger `.runtime/art-ledger.json` with a copy in `docs/art-source/ledger.json` so a fresh checkout never pays twice.
- **Test image** (style sheet, medium, 1536×1024): real cost **$0.0352** (251 tokens in, 1,132 out). Checked by eye: on style, no letters. Kept as the reference for all later images.
- Estimate for all 130 images from that cost: about $6.1 at medium. To fit ART_BUDGET_USD=5.00: face textures, decals and trade signs at low quality (shown at 256–512 px). Residents with reference images cost about $0.05 each. Generation runs in priority order and stops at the budget.
- Wiring: dialogue cards use `/art/portraits/portrait-N.webp` for residents 6–31; face textures go into the 3D heads (phase 2); textures, decals, signs and backdrops go in after the town branch is merged (phase 6); paper, seal, ornament and map base with the journal/map work.
- Paint-over inputs (400×800 screenshots without the interface) are in `docs/art-source/targets/input-*.png`.
- **Batch result:** 70 images made in 70 paid calls, **$3.515** spent of $5.00. Made: style sheet, 32 resident turnarounds, 32 face textures, portraits 6–10. On portrait 11 OpenRouter refused the key ("refused or out of credit"), so the run stopped; that call was not charged. Not made (60): portraits 11–31, 5 paint-overs, 6 textures, 5 decals, trade signs, 4 backdrops, journal paper/seal/ornament/map. `validate`: 70 of 130 made, 0 with problems. `provenance` written.
- Review notes: faces and portraits match their turnaround sheets. Several younger women (residents 6, 7, 9, 10) came out with nearly the same face in their sheets, so their portraits look alike; redo those sheets first when there is money. Dialogue cards hide a missing portrait instead of showing an empty frame.
- Resume (owner, with fresh credit): `ART_BUDGET_USD=<new total, e.g. 8> node --env-file=.env scripts/art.mjs generate all` — the ledger skips everything already made. Then `node scripts/art.mjs validate && node scripts/art.mjs provenance`, rebuild.

## In progress
- The server branch is not merged yet (the town branch was merged in 9c04ebb). It is kept in `docs/pending/unmerged-branches.bundle`:
  - server (4.6, 4.3, 4.4): `git fetch docs/pending/unmerged-branches.bundle worktree-agent-ade41db4c29460b3f:server`
- Do not start the server with `npm start` while `.env` holds the OpenRouter key: it would load the key for live calls. Use `node server/index.mjs` for tests.

## Open issues
- Town branch notes for the merge: `hears()` uses `screened(s)`; wet flag lives in `src/terrain.ts`; actors should use `doorPoint(site, k)` in `World.sync`; remove the `globalThis.veyWorld` set in `makeTown` (main has a `?debug` hook); trade rooms have no aim ids; the north gate view uses 193 draw calls; night rain sky is too bright blue.

## Next step
1. Finish the art batch within budget, look at every image, redo bad ones, wire faces and portraits (phase 2), run `node scripts/art.mjs validate` and `provenance`.
2. **Phase 2b Human bodies** (added by the owner, after the art batch, before the town merge). No paid calls.
   - One smooth skinned body mesh built in code, replacing the jointed tubes: real proportions (about 7.5 heads tall, shoulders about two heads wide, elbows at the waist, fingertips at mid-thigh), neck, sloped shoulders, oval cross-sections, mitt hands with a thumb.
   - Body sliders per resident in `looks.ts`: thin–heavy, belly, shoulders, hips, stoop, age, man/woman.
   - Fit the sliders to each resident's turnaround sheet (`docs/art-source/residents/`): render front and side with the sheet's framing, compare outlines, adjust; then check every resident by eye side by side.
   - Clothes that hang: skirts flare from the hips with folds, belts cinch, aprons and cloaks have thickness, sleeves widen.
   - Cloth painting guided by the sheets' front and back views (seams, patches, dirt, flour).
   - Natural standing pose: weight on one leg, arms slightly bent and close, small sway; old residents with bent knees.
   - Budget about 2,000–2,500 triangles near, with a simpler far version. Done when the 400×800 screenshots and a new cast sheet are reviewed next to the sheets.
3. Merge the town branch, wire textures/decals/signs/backdrops, write `tests/touch.mjs`.
4. Merge the server branch and wire 4b; 4.5.1–2 voice plan; Phases 7, 8, 9; final report.
