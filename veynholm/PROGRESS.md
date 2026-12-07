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

- Phase 2 Characters (merged from a parallel branch): one face style painted in code for all 32 residents (no photo faces on 3D heads), bodies with headwear, garments and a trade prop, blinking and mouth shapes, poses (idle, walk, talk, listen, sit, hand over, carry, work), named standing points per place. Near-view figures were ~1,650–2,160 triangles at the time (the old per-resident targets are withdrawn; see docs/PERFORMANCE.md). Residents step aside if they would stand inside the camera.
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
- **Final art result (budget raised to $8):** all 130 planned images made; 139 paid calls in total, **$6.688** in our ledger. Nine images were redone: the first four backdrops and five journal images copied the style sheet's town scene into the picture, so their style reference was removed and the prompts tightened; the rejected versions are kept in `docs/art-source/rejected/`. Note: OpenRouter's own counter read $5.13 when our ledger read $4.383 (the $5 key cap stopped run 2), so the provider may count about 15% more than the costs it reports per call; check the OpenRouter activity page for the real total.
- Wired into the game: textures (plaster, timber, roof tile, cobbles, square paving, interior floorboards); trade signs (14 painted boards in an 8×4 sign atlas, five of them on the back of an existing sign); backdrops (two hill images on three rings, a mist ring, the cathedral mist band); decals (cart ruts down the gate road, rain stains in the square, moss and damp on building walls, painted hands on the mortuary wall); journal (paper, seal and ornament on record cards, darker paper and a faint drawn map under the town map). Portraits and face textures were wired earlier. Paint-overs in `docs/art-source/targets/` are references only, as ART-TASK says.
- After screenshots: `docs/screenshots/fixplan/art-after/` (gate-rain, gate-dry, lane-sign, market-hills, journal-record, map, cast, faces). Tests after wiring: npm test 69/69, browser, streets and touch pass.
- Resume (owner, with fresh credit): `ART_BUDGET_USD=<new total, e.g. 8> node --env-file=.env scripts/art.mjs generate all` — the ledger skips everything already made. Then `node scripts/art.mjs validate && node scripts/art.mjs provenance`, rebuild.

## Phase 2b and touch (done)
- Bodies: smooth lofted torso, arms and legs from per-resident body numbers (`src/anatomy.ts`, `looks.ts` `body`), hanging skirts with folds, belts, aprons with bibs, drapes for hoods and wimples, shoulder caps, mitt hands, second hand under carried things. Painted face textures on the heads.
- All 32 residents rendered front/side/back and checked against their sheets. Fixed headwear (flat caps and berets instead of tall hats for Sander, Jaan, Pärt, Ada, Toivo; kerchief for Mina) and colours (Tomas, Otto, Sander, Karel, Mina, Toivo, Henrik). Buns stay under caps and hoods.
- Not done: cloth painting from the sheets (seams, patches); men's breeches and light hose (sheets) are still one long leg colour. Near figures were 2,200–2,900 triangles at the time (old targets withdrawn; budgets now per level of detail, docs/PERFORMANCE.md).
- Touch: taps now act on what is under the finger (a ray through the tap point), and a tap counts a person only when it lands on them. `tests/touch.mjs` plays the opening with taps and the stick only (Leena, gate hand, walk, mortuary door, curtain, tally), never the "Look around" panel or the map.
- Doors are aimed at eye level, so standing close to a door no longer hides it from the aim (this broke streets after the town merge).

## Hair (Phase 2b follow-up, done)

- Hair is now its own mesh with a painted strand texture per resident (src/hair.ts): strands, lighter streaks, darker roots and underside, soft see-through tips. Colour comes from the look's hair colour. Built in code, no paid calls.
- Shaped shells instead of a smooth dome: fuller crown and back, thin temples, ragged lower edge. Per style: close crop, short curls for men (ears show), fuller curls for women, braids of twisted pieces with a tie, coiled bun, side locks and fringes, a thin ragged fringe for bald heads.
- Face picture blends into the hair at the top and into a sampled cheek tone at the sides (no pale ring, no hard hairline).
- Looks fixed to match sheets: Nils brown curls, Henrik white beard, Runa curls under her kerchief, Els back braid under a kerchief. Look fields hairFront and braidBack are build data only; no saved-state change.
- Triangles (near, with hair): 1,958 to 2,490 across all 32 residents at the time. (The owner later withdrew the 2,500 and 1,500 limits; budgets are now per level of detail, see docs/PERFORMANCE.md.)
- Screenshots: docs/screenshots/fixplan/hair/ (cast.jpg, heads-near-*.jpg, heads-far-5.jpg, face-close-5.jpg, turnarounds-vs-sheets-*.jpg (heads), turn-vs-sheets-*.jpg (full body, mode=turn), gate-leena.jpg, dialogue-leena.jpg, market.jpg).
- Tests: npm test 69/69, browser.mjs and touch.mjs pass.
- Still rough: the back of bald heads shows some tone banding; hood and kerchief cloth are still simple shapes.

## Phase 7 (living town, done except 7.3)
- Written days for residents 6–30 (`src/routines.ts`): bread at dawn, noon market, evenings at the inn, the lamp house or the cathedral steps. Rain keeps people off the market, the bridge and the churchyard unless a step is marked wet, and fills the inn from 19:00. No place ever holds more than 12 people (tested).
- The market cart and the dog move along paths instead of jumping. The market bench, the rain tub, the inn's stones board and every room window are things you can aim at and use (EN/RU/ET).
- Passing lines: walking past a resident sometimes gives a one-line caption (never repeated in a visit). Footsteps sound different on wood, flags, gravel and cobbles. Rain sounds different on roofs, awnings and tiles. Sound captions follow what is playing.
- Tests: npm test (routines), browser, streets, touch, alternate-routes, market-watch (611 s, no paid calls) pass.
- Not done: 7.3 side-case street steps.

## Levels of detail and character rebuild (owner's new instruction)
- The 2,500 and 1,500 triangle limits are removed. The main goal is a steady 30 FPS on a Galaxy S25. Budgets per level: LOD0 25,000, LOD1 12,000, LOD2 4,000, LOD3 800 (`src/lod.ts`, `docs/PERFORMANCE.md`).
- Four levels per resident (`buildBody(look, id, lod)`). LOD0 adds smooth body curves, deep cloth folds, fingers, a finer head with nose, lips, cheeks and chin in the shape, and layered clothes. LOD3 drops parts under 7 cm. The picker uses projected size, distance and importance, keeps the conversation partner at LOD0, caps LOD0/LOD1 and uses hysteresis.
- Readout (Settings → Show speed, or `?perf`): FPS, median/p95/p99 frame time, draw calls, triangles, visible residents, LOD split.
- Character viewer `scripts/cast/` (`?mode=view`): orbit, zoom, pause, scrub, pose, face, LOD, paint/clay/silhouette/wireframe, live counts, capture.
- Crowd benchmark `scripts/bench-market.mjs` (emulated, SwiftShader): see docs/PERFORMANCE.md.
- Reference sheets saved in `docs/art-source/rebuild/` (sheet-a/b/c, plus target-<id> and before-<id> crops). Mapping: A Tomas 2, Anu 3, Leena 5; B Otto 8, Els 10, Alma 14; C Runa 20, Nils 23, Henrik 31.
- Anu (benchmark, in progress): shorter and broader with a bigger head and short neck; bell skirt over an ochre under-skirt; puffed sleeves over rolled linen cuffs; scoop neck with a frill; apron with a large back bow; drawstring purse; jug hugged to the belly with both hands on it; kerchief with creases, a rolled front edge, a knot and broad hanging ends; body skin matched to the face.
- All nine: props now sit in both hands where the sheets show it (Tomas ledger and Henrik book held to the chest, Otto hoop by the rim, Nils rope coil, Runa cloth bolt on a diagonal, Els shuttle and Alma folded hands at the waist). Henrik's cloak is charcoal, his book leather. Leena, Alma and Henrik have long hooded cloaks with edging; Tomas a coat with a hood.
- Renders in `docs/screenshots/rebuild/`: compare-a/b/c.jpg (new left, target right), close-up-<id>.jpg and close-ups.jpg (conversation framing in the viewer, LOD0), anu-turn.gif and anu-turn-strip.jpg (12 angles). Crowd: `docs/screenshots/perf/market-crowd-lod.jpg`.
- Checkpoint. Done: Anu silhouette, materials and prop passes; prop poses for all nine; comparison sheets; LOD budgets and tests. Left: Anu clay face and profile pass; Runa's kerchief drape is too long and her dress needs the mustard under-skirt edge; Nils needs baggy breeches and curly hair; satchel straps (Tomas, Henrik, Leena); Henrik's capelet and stoop; close-ups from a real in-game conversation (the viewer uses the game's framing); LOD0 pre-build in idle frames. Resume: `node scripts/cast-sheet.mjs <dir> <list.json>` with mode=turn&lod=0, compare against `docs/art-source/rebuild/target-<id>.jpg`, then `node --test tests/lod.test.mjs`, `npm run build`, `node tests/browser.mjs`, `node tests/streets.mjs`, `node tests/touch.mjs`.

## Phase 8 (performance, done as far as possible without a phone)
- Presets: "Lower graphics quality" = low; otherwise Settings → Detail: High (default) or Standard (EN/RU/ET). High: up to 2.0x pixel ratio, 2048 shadow map, 4 lantern lights. Standard: up to 1.4x, 1024 map, 2 lights. Low: 0.68x, no shadows, no lights, no rain.
- Adaptive resolution: drops 0.25 when p95 frame time > 36 ms over 2 s, rises 0.25 under 25 ms, never below 1.0. "Copy result" shows the current ratio.
- Shadow box: 60 m around the player, moves in 8 m steps. Only LOD0–1 residents cast shadows.
- Draw calls: every busy spot is now under 150 (market 97, gate 147, cathedral 137). The town is batched in 96 m cells, and residents' ground shadows share one material and hide at LOD3. `node scripts/draw-calls.mjs`.
- Memory: streets test enters 20 doors in a row; textures stay at 111, heap 36 → 42 MB (close-ups of residents met on the way). `docs/perf/doors-memory.json`.
- Everything is in docs/PERFORMANCE.md. Frame times are emulated only.

## Phase 9 (release checks, done)
- docs/PLAYTEST.md: session setup and an observer sheet added; all result cells blank.
- Release checks on the production build all pass: build, npm test (79), browser, streets, touch, alternate-routes, journal-cases, market-watch (611 s), edition, spending-hour, sound. No paid calls.
- Screenshots at 400 × 800: `docs/screenshots/fixplan/release/` (gate 17:15 rain, market 12:00, mill bridge 18:45 rain, market 22:00, mortuary, inn, dialogue close-up, journal, map, cast, fronts). The journal shot has no player theory in it (it needs a seeded theory; the browser test covers theories).
- docs/VERIFICATION.md: per-phase evidence and the list of what is not verified.

## Owner playtest fixes (2026-12-07)
The owner played for 40 minutes and reported: walking is slow, no sense of what to do next, conversation choices are pointless, Estonian is bad.
- Walking: 3.4 m/s (was 2.05); hold Shift, or push the stick to its edge, to hurry at 5.4 m/s. The walk hint shows "Shift hurry".
- Next step: a line under the place name says what to do next, with an arrow that turns toward the place and the distance in metres (Settings: "Show the next step on screen", on by default). Uses the existing hint text.
- Conversations: only questions that tell you something are listed; small talk is behind one "Chat a while" button. A clue answer shows "Clue noted in your journal" and is listed under Journal → Conversations → "Clues heard". A question someone will not answer yet ("too many ears") now stays on the list instead of vanishing.
- Estonian: 298 lines fixed for grammar and word choice across all text files. English and Russian unchanged (checked by script). The owner's review list of the most-seen changes: `docs/ESTONIAN-REVIEW.md` (112 lines).
- Tests: npm test 81/81, browser, streets, alternate-routes, journal-cases and touch pass. touch now waits for the door to open instead of a fixed 1.2 s.

## Three-language review (2026-12-07)
The owner asked whether the writing makes sense in all three languages.
- All player-facing text read in EN, RU and ET (about 1,550 strings): grammar, sense, same meaning, natural wording, consistent names, facts. 201 lines fixed (RU 112, ET 72, EN 17).
- Code fixes: Russian names in Latin letters, singular/plural counts, "24 h", event times on the route panel, night market line, rain and evening lines at the wrong time, dry-weather door line, desktop vs touch hint, mortuary area label, Eda in the third person, Maret's place, Marta's hint at prayer time, typed name of the physician's house in Russian.
- Owner review list: `docs/LANGUAGE-REVIEW.md` (152 rows, story-case text left out).
- Estonian terms: clue = "juhtlõng", hint = "vihje" (owner decision).
- Writer decisions left open (not changed): a few case records and their matching lines need the writer to choose the intended version.

## Still open
- Character rebuild: see the checkpoint above (Runa's kerchief, Nils's breeches and curls, satchel straps, Henrik's capelet and stoop and a bluer cloak, Anu's clay face pass, in-game conversation close-ups).
- 7.3 side-case street steps.
- Night sky at 22:00 is still a little too blue.
- Close-up levels are never freed; pre-building them in idle frames is not done.
- Real-device numbers, voice, live provider calls, native-speaker review and playtests need the owner.

## Earlier notes
- Server branch merged on `merge-server` (b59e8fd): paid-player allow-list, daily cap, live small talk (wired into dialogue for greet/work/weather/hour/people/place when live play is on; authored line after 2.5 s or on any failure) and decision points (Eda's answer to a conditional offer now goes through `decide()`; offline it is the same authored rule). 69 unit tests pass. Being brought into fix-plan after the browser run.
- Phase 4b tests after the merge: alternate-routes (EN/RU/ET), journal-cases (all twelve) and spending-hour (peak $0.1800 reserved, fresh speech stops at $0.1387) pass.
- Do not start the server with `npm start` while `.env` holds the OpenRouter key: it would load the key for live calls. Use `node server/index.mjs` for tests.

## Open issues
- Trade rooms have no aim ids; the north gate view uses 193 draw calls; night rain sky is too bright blue.
- Only Eda's conditional offer is wired to `decide()`. The other nine decision points in `src/decisions.ts` (Marta, Ivo, Tomas, Anu, household doors, side cases) have rules and tests but no UI trigger yet.

## Next step
1. Owner: measure on the S25 (docs/PERFORMANCE.md), then decide budgets.
2. Finish the character list under "Still open", then 7.3.
