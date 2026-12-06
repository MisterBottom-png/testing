# Performance

## The requirement

- **Main goal: a steady 30 FPS (about 33.3 ms per frame) on a Samsung Galaxy S25**, measured on the phone itself.
- Desktop goal: 60 FPS (about 16.7 ms per frame) on a stated reference PC.
- Nothing in this file is a phone result. Every number measured so far comes from headless Chromium with SwiftShader (software rendering on the CPU of a cloud container). Those numbers are only good for comparing two builds with each other.

The old limits are **withdrawn by the owner**: 2,500 triangles hard limit for a near figure, and about 1,500 triangles per resident in Phase 8. No test, script or document enforces them any more.

## Geometry budgets per resident (adjustable targets)

| Level | Use | Budget (triangles) |
|---|---|---:|
| LOD0 | Conversation partner and large foreground figures | 25,000 |
| LOD1 | Nearby residents while exploring | 12,000 |
| LOD2 | Mid-distance residents | 4,000 |
| LOD3 | Small distant figures | 800 |

- A budget covers the whole displayed resident: body, head, hair, clothes, shoes and carried props.
- These are engineering targets, not fixed limits. Change them in `src/lod.ts` (`LOD_BUDGET`) when phone measurements say so.
- `tests/lod.test.mjs` checks four things for all 32 residents: each level fits its budget, each level is coarser than the one before, the geometry is valid (finite positions, indices in range, skin weights summing to one, bone ids valid), and the picker rules hold.
- Extra triangles go only where they change the shape: smooth body curves, real cloth folds, fingers, layered clothes, the kerchief knot and tails, the jug's lip and handle. Nothing is evenly subdivided. LOD3 leaves out anything smaller than about 7 cm (it would cover less than a pixel).

Triangles at each level are counted from the production builder: `node scripts/lod-report.mjs [ids]`. The nine reference residents after the rebuild (2026-12-06):

| id | resident | LOD0 | LOD1 | LOD2 | LOD3 |
|---:|---|---:|---:|---:|---:|
| 2 | Tomas | 13,916 | 2,608 | 1,532 | 645 |
| 3 | Anu | 20,472 | 3,730 | 1,664 | 627 |
| 5 | Leena | 16,528 | 3,124 | 1,710 | 675 |
| 8 | Otto | 15,842 | 2,810 | 1,536 | 617 |
| 10 | Els | 16,930 | 3,362 | 1,766 | 745 |
| 14 | Alma | 18,472 | 3,668 | 1,838 | 785 |
| 20 | Runa | 19,468 | 3,558 | 1,612 | 607 |
| 23 | Nils | 14,708 | 2,794 | 1,528 | 569 |
| 31 | Henrik | 15,272 | 2,814 | 1,550 | 627 |

All 32 residents: LOD0 at most 20.5k, LOD1 at most 3.8k, LOD2 at most 1.9k, LOD3 at most 799. LOD1 has a lot of headroom; spend it after phone measurements, not before.

## How the level is chosen (`src/lod.ts`, used by `src/world.ts`)

1. **Projected height.** Each visible resident's height on screen is worked out in drawing-buffer pixels from depth, field of view and buffer height. Levels: above 380 px → LOD0, above 150 px → LOD1, above 50 px → LOD2, otherwise LOD3.
2. **Nearness and importance.** The score is multiplied by 1.5 within 4 m and 1.2 within 8 m. It is multiplied by 1.3 for the resident under the aim, and by 1.25 for residents with a story schedule.
3. **The conversation partner** always gets LOD0, even in a crowd.
4. **Caps.** At most 3 residents at LOD0 and 10 at LOD1, given out by score. A small bonus for the level already shown stops equal residents from trading places.
5. **Hysteresis.** There is a ±15 % band around each edge. A resident also keeps a finer level for 0.5 s before dropping it. The test drives a resident on an edge for 300 frames: at most one switch.
6. **Switching** only shows one level and hides another; nothing is rebuilt. LOD1–3 are built with the figure. LOD0 is built the first time a resident comes close. This is a one-time cost, measured separately below as a cold stall.

## Readout and viewer

- **In game:** Settings → "Show speed", or add `?perf` to the address. The readout shows FPS, median / p95 / p99 frame time, draw calls, triangles drawn (shadow pass included), visible residents and the LOD0/1/2/3 split. "Copy result" adds max frame time, resident triangles and render pixel ratio.
- **Character viewer:** `npx vite scripts/cast`, then open `/?mode=view&ids=3`. It uses the game's figure code. Controls: resident, pose, scrub, pause, face, LOD (auto or 0–3), paint / clay / silhouette / wireframe. It shows live triangle and draw counts. "Capture" saves a PNG and puts a URL in the address bar that reproduces the view.
- **Headless sheets:** `node scripts/cast-sheet.mjs <outdir> <list.json>`, with modes `turn`, `lods`, `face`, `heads`, `sheet` and `silhouette`.

## Crowded rainy market benchmark (emulated)

`node scripts/bench-market.mjs 10` (needs the production server on port 3000) writes `docs/perf/market-bench.json`.

- **Scene:** 32 residents in the market, 6 per row from 2 m to 25 m, at noon in rain. Shadows are redrawn every frame, which is worse than the game. Every resident animates: half walk small circles, the rest work or talk.
- **Two runs:** "legacy" (the old rule: near figure within 22 m, far beyond) and "lod" (the new picker).
- **Three phases of 10 s each:** standing still, a full 360° turn, and walking 10 m into the crowd and back twice.
- **Setup:** viewport 412 × 915 at pixel ratio 1, SwiftShader. **Emulated, not a device result.**

Result (2026-12-06, rerun after the close-up skinning fix):

| run | phase | median ms | p95 | p99 | JS animate ms | draws | triangles drawn | resident tris | LOD 0/1/2/3 | level switches |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|
| legacy | still | 250 | 283 | 317 | 1.02 | 194 | 137k | 78.9k | 0/30/2/0 | 0 |
| lod | still | 250 | 367 | 383 | 1.64 | 194 | 131k | 73.8k | 3/3/9.7/16.3 | 5 |
| legacy | turn | 183 | 233 | 283 | 0.92 | 96 | 76k | 17.9k | 0/6.8/0.4/0 | 0 |
| lod | turn | 200 | 250 | 283 | 3.95 | 96 | 80k | 19.6k | 0.8/1.1/2.7/2.7 | 192 |
| legacy | approach | 200 | 250 | 283 | 1.35 | 128 | 96k | 41.4k | 0/16.1/0.4/0 | 8 |
| lod | approach | 200 | 267 | 283 | 1.67 | 128 | 94k | 38.5k | 1.3/2.8/6.4/6.1 | 184 |

JS heap after each run: 54 MB (legacy), 64 MB (lod). Cold load about 7 s for both; crowd warm-up about 4.1 s for both.

The "level switches" in turn and approach count residents coming into view and changing size as the camera moves; in the still phase, five switches in 10 s is the hysteresis working (the test checks the edge case directly).

What this does and does not show:
- **Frame time here is not set by geometry.** `renderer.render()` returns in about 5–7 ms, but frames take about 200–250 ms. The rest is software rasterising pixels (rain, shadows, screen size). Resident triangles hardly change frame time in this setup. On a phone GPU the balance will be different; measure there.
- **Triangle cost stays about the same.** In the full crowd, the new levels draw about the same resident triangles as before (74k vs 79k). That total now includes three 14–20k close-ups, paid for by 16 distant residents at under 800 each.
- **JS cost is a little higher:** +0.3 ms per frame for picking levels. In the turn phase it is 3.95 ms, because close-ups are built the first time residents come near. That is a cold stall. Building LOD0 ahead of time in idle frames would remove it; not done yet.
- **Memory is higher:** JS heap 54 MB (legacy) vs 64 MB once close-ups were built for the nearest residents. Close-ups are not freed yet; watch this on the phone.
- **The still phase has a worse p95** (367 ms vs 283 ms) with the same median. It is likely garbage collection after the close-ups were built just before; it was not seen in the first run. Re-check on the phone before drawing a conclusion.
- **Draw calls are unchanged** (one body, one hair and one head mesh per resident; shadow passes included in the counts).

## Graphics presets, adaptive resolution and the shadow box (Phase 8)

Settings → "Lower graphics quality" picks **low**. Otherwise Settings → "Detail" picks **high** (the default) or **standard**.

| | low | standard | high |
|---|---|---|---|
| Render pixel ratio | fixed 0.68 | up to 1.4 | up to 2.0 |
| Adaptive resolution | off | on | on |
| Sun shadows | off | 1024 map | 2048 map |
| Lantern lights at night | none | 2 nearest | 4 nearest |
| Rain, sky dome, sky reflections | off | on | on |
| Far clip | 135 m | 280 m | 280 m |
| Foliage | on | on | on (it is part of the merged building meshes) |

- **Adaptive resolution** (`World.adapt` in `src/world.ts`): every 2 s it takes the 95th-percentile frame time. Over 36 ms it lowers the pixel ratio by 0.25; under 25 ms it raises it by 0.25. It never goes below 1.0, or above the preset's limit and the screen's own ratio. "Copy result" now includes the current ratio.
- **Shadow box:** the sun's shadow camera covers 60 × 60 m around the player instead of the whole town (190 m). It moves in 8 m steps, and each step redraws the shadow map once. Shadows are about three times sharper for the same map size.
- **Resident shadows:** only LOD0 and LOD1 residents cast shadows (and nobody while walking). A distant shadow a few pixels long is not worth two draw calls in the shadow pass.

## Draw calls at the busiest spots (emulated, exact counts)

`node scripts/draw-calls.mjs` loads each spot, looks in four directions, and keeps the worst direction. Writes `docs/perf/draw-calls.json`. Counts are exact in any browser; no frame times here.

| spot | time, weather | max draws before | max draws now | triangles now | residents in view |
|---|---|---:|---:|---:|---:|
| market | 12:00 dry | 110 | 86 | 95k | 11 |
| market | 18:00 rain | 122 | 97 | 100k | 13 |
| mill bridge | 18:45 rain | 142 | 97 | 97k | 11 |
| inn front | 19:30 dry | 154 | 114 | 144k | 14 |
| cathedral steps | 12:00 dry | 202 | 137 | 105k | 23 |
| south gate | 17:15 rain | 219 | 147 | 107k | 24 |

- **Every spot is now under 150.** Two changes did it:
  1. The town is batched in 96 m cells instead of 48 m (`cell` in `src/kit.ts`), so each material is drawn in fewer pieces.
  2. Residents' ground shadows share one material and texture (there were 32 of each), and are hidden at LOD3.
- **The price:** 10–30k more triangles drawn, because bigger cells are culled less finely. On a phone GPU, draw calls usually cost more than this many triangles, but check it with the readout on the S25.
- The gate is the closest to the limit (147). If more residents gather there, look at it first. Merging hair into the body mesh at LOD2–3 would save one draw per distant resident.
- The shadow pass is drawn only when the sun moves about 2° or the shadow box moves, so it is not in these counts.

## Memory across doors

`node tests/streets.mjs` now enters all 18 doors, then two more (20 in a row), and records GPU geometries, textures and JS heap after a forced collection at each door (`docs/perf/doors-memory.json`). The test fails if textures grow by more than 12, or the heap by more than half, between the 5th and 20th door.

Result (2026-12-06, final build): textures 111 → 111, heap 36.0 → 41.7 MB, geometries 258 → 348. Before residents shared one ground-shadow texture, textures went 134 → 141. In the earlier run, the last two doors were second visits and added only 5 and 2 geometries and 0.1 MB. So rooms are freed. The geometry growth comes from residents met on the way, whose close-up levels are built once and kept. Freeing close-ups that have not been used for a while is still open.

## Owner steps on the real Galaxy S25 (not done here)

1. Deploy or serve the build on the local network. Open it in Chrome on the S25, add `?perf`, and turn on Settings → "Show speed".
2. Warm the phone with 5 minutes of play, then run the 20-minute route: gate → market (rainy, around noon if possible) → mill → cathedral → inn (enter the Black Stag) → back to the market. On the way, talk to one resident and walk in and out of a crowd.
3. At each stop, press "Copy result" and paste it into a note. Record: phone model, Chrome version, graphics setting, battery and temperature state, and test length.
4. Pass: median frame time 33.3 ms or less and p95 under about 36 ms on every stop, held for the whole 20 minutes.
5. Repeat the market stop with Settings → Detail → Standard, and once with "Lower graphics quality". Note the pixel ratio shown in "Copy result" at each stop; if it sits at 1.0 on high, the phone is dropping resolution to keep up.
6. If it fails, read what the readout says before cutting detail. If many draws or high triangle counts go with slow frames, lower `LOD_PX` or `LOD_CAP` in `src/lod.ts`. If frames are slow with modest counts, the cost is pixels (resolution, rain, shadows): adjust those first.
