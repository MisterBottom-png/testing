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

Triangles at each level are counted from the production builder: `node scripts/lod-report.mjs [ids]`. The nine reference residents, as of the commit that added this file:

| id | resident | LOD0 | LOD1 | LOD2 | LOD3 |
|---:|---|---:|---:|---:|---:|
| 2 | Tomas | 12,996 | 2,286 | 1,298 | 615 |
| 3 | Anu | 17,508 | 3,258 | 1,664 | 691 |
| 5 | Leena | 12,960 | 2,250 | 1,262 | 639 |
| 8 | Otto | 14,520 | 2,472 | 1,454 | 703 |
| 10 | Els | 15,334 | 2,774 | 1,460 | 745 |
| 14 | Alma | 15,064 | 2,790 | 1,472 | 761 |
| 20 | Runa | 14,996 | 2,506 | 1,282 | 607 |
| 23 | Nils | 12,796 | 2,178 | 1,270 | 569 |
| 31 | Henrik | 12,912 | 2,236 | 1,290 | 623 |

All 32 residents: LOD0 at most 17.5k, LOD1 at most 3.3k, LOD2 at most 1.7k, LOD3 at most 799. LOD1 has a lot of headroom; spend it after phone measurements, not before.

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

Result (2026-12-06):

| run | phase | median ms | p95 | p99 | JS animate ms | draws | triangles drawn | resident tris | LOD 0/1/2/3 |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| legacy | still | 233 | 250 | 283 | 0.86 | 194 | 133k | 75.6k | 0/30/2/0 |
| lod | still | 217 | 250 | 250 | 1.2 | 194 | 130k | 72.2k | 3/3/9.6/16.4 |
| legacy | turn | 183 | 233 | 267 | 0.92 | 96 | 75k | 17.5k | — |
| lod | turn | 183 | 233 | 250 | 3.95 | 97 | 80k | 20.0k | — |
| legacy | approach | 183 | 233 | 250 | 1.33 | 127 | 94k | 39.3k | — |
| lod | approach | 183 | 283 | 300 | 1.69 | 127 | 91k | 35.3k | — |

What this does and does not show:
- **Frame time here is not set by geometry.** `renderer.render()` returns in about 5 ms, but frames take about 200 ms. The rest is software rasterising pixels (rain, shadows, screen size). Resident triangles hardly change frame time in this setup. On a phone GPU the balance will be different; measure there.
- **Triangle cost stays about the same.** In the full crowd, the new levels draw about the same resident triangles as before (72k vs 76k). That total now includes three 13–17k close-ups, paid for by 16 distant residents at under 800 each.
- **JS cost is a little higher:** +0.3 ms per frame for picking levels. In the turn phase it is 3.95 ms, because close-ups are built the first time residents come near. That is a cold stall. Building LOD0 ahead of time in idle frames would remove it; not done yet.
- **Memory is higher:** JS heap 34 MB (legacy) vs 71 MB after close-ups were built for about ten residents. Close-ups are not freed yet; watch this on the phone.
- **Draw calls are unchanged** (one body, one hair and one head mesh per resident; shadow passes included in the counts).

## Owner steps on the real Galaxy S25 (not done here)

1. Deploy or serve the build on the local network. Open it in Chrome on the S25, add `?perf`, and turn on Settings → "Show speed".
2. Warm the phone with 5 minutes of play, then run the 20-minute route: gate → market (rainy, around noon if possible) → mill → cathedral → inn (enter the Black Stag) → back to the market. On the way, talk to one resident and walk in and out of a crowd.
3. At each stop, press "Copy result" and paste it into a note. Record: phone model, Chrome version, graphics setting, battery and temperature state, and test length.
4. Pass: median frame time 33.3 ms or less and p95 under about 36 ms on every stop, held for the whole 20 minutes.
5. If it fails, read what the readout says before cutting detail. If many draws or high triangle counts go with slow frames, lower `LOD_PX` or `LOD_CAP` in `src/lod.ts`. If frames are slow with modest counts, the cost is pixels (resolution, rain, shadows): adjust those first.
