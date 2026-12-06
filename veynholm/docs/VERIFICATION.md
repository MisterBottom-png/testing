# Veynholm V1.2 verification

The packaged browser game contains a fixed campaign, three resolutions with different next-day actions, and continuing play. The game runs without credentials. Findings below distinguish public-interface checks, rules tests, and checks that still need people, hardware, or a paid provider account.

## Reproduction

Node 24.22.3, npm 11.19.1, Linux x86-64, and Chromium 156.0.8078.79 were used. A clean project copy installed the lockfile with `npm ci`, rebuilt with `npm run build`, and passed all 22 deterministic and provider-fixture tests. Its versioned production cache digest matched the workspace build. The packaged server itself uses only Node standard-library modules. An extracted ZIP started with no node_modules directory and passed the production browser campaign, including the offline reload.

- `npm test` runs the deterministic rules, content, persistence, case-selection and provider fixtures.
- `npm run browser` plays from the gate through a resolution and the following market day using browser controls. It walks to the gate lodge with keyboard motion and opens the world door with E.
- `npm run test:streets` enters all 18 interiors through their world thresholds, checks a composite offer in a live conversation, keeps a typed draft through rotation, traces a window, saves a scene sketch and restores a lost WebGL context.
- `node tests/alternate-routes.mjs` plays three alternate campaigns in Russian, Estonian and English. Each exercises a different next-day duty. Together with the free route, the browser checks cover all four mill approaches.
- `node tests/journal-cases.mjs` imports a prepared offer for each of the 12 continuing cases, then accepts it, collects and arranges its proof, and settles it through the public journal interface.
- `node tests/edition.mjs` replaces a live game edition. A player with an open tab reloaded the old edition offline while the new edition waited. A new session then loaded the update.
- `node tests/spending-hour.mjs` simulates 240 conversational turns in a single active hour with two tabs, a restart, three languages, uncertain usage and no provider calls.
- `node tests/market-watch.mjs` watches the rainy market in real time through the 18:15 change, reloads it offline, and checks the remembered seat and paid-request count.
- `VEY_SIM_REPORT=1 npm test` regenerates the internal 30-day offer traces. The three seeded fixtures exercise different disclosure policies and visit the eligible districts up front. Each yielded all six methods in its first ten offers. Offer-level reports are stored under `tests/internal`.
- `node scripts/voices.mjs plan` builds the dry-run voice manifest. It covers 33 line/language combinations. A plan describes production inputs and an upper cost estimate.

## Design-page matrix

| Page | Working path or observation | Evidence and limits |
| --- | --- | --- |
| 01 | Illustrated town opening, immediately usable menu and new game | Production title and mobile screenshots. New game reaches the rendered south gate. |
| 02 | Council letter, personal purse, travelling physician and discretion | Fresh-state and browser campaign tests. |
| 03 | Gate, tally, curtain, inspection, purse and public inventory | No-bribe browser campaign. Rules test alternate handling and late arrival. |
| 04 | Four readings can be proposed against records. The central answer stays fixed. | Shared semantic record IDs, free hall records and recorded evidentiary arguments. Narrative fairness needs blind play. |
| 05 | Private questions, selected disclosure, complaint, withdrawal and correction | Rules vary Marta’s presence, direct disclosure and interruption. Browser preserves family memory after correction. |
| 06 | Cardinal landmarks, public bridge, outer routes and hidden cellar | Gate-to-door keyboard traversal, bridge frame and 18 door entries. Exact first-time walking duration varies by route. |
| 07 | Owned interiors, trade services, scheduled privacy and return visits | All 18 public browser entries, interior frame, opening-hour checks, trade actions and a walkable connecting passage. |
| 08 | Rainy square changes from cups and cart through the musician’s departure | The continuous offline market watch lasted 610 real seconds and reached 18:15. The empty square and remembered seat survived a disconnected reload. The purse stayed at eight pennies, no case appeared, and the browser made zero paid requests. See market-watch.json. |
| 09 | Wet and dry routines, work, domestic props, stool and toy boat | Clock-dependent world geometry and alternate descriptions. Household animations use a shared movement vocabulary. |
| 10 | Seats, seven stones, beat response, tracing glass and private sketches | Full round, abandoned round, rematch, one-action music, actual window tracing and saved rendered sketch. |
| 11 | Residents receive one assignment, walks derive from schedule time, absence changes participation | Restore and detour checks retain assignments and market facts. A full crowd-lane stress audit remains open. |
| 12 | 32 named residents, six principal portraits, individual lines, ties and prior contact | Content-reference audit, gate conversation, conditional mill conversation and schedule assertions. |
| 13 | Separate personal and entrusted accounts, four access routes, fees, terms, refusals, deadlines and repayment | Browser campaigns complete all four routes. Rules also exercise an expired private visit, refused bids, separate custody and a debt settled once. |
| 14 | Evidence types, passage highlights, two-entry comparisons, editable relations, source routes and local notes | Browser pinning, transcript and private-note persistence. Rules prevent invalid comparisons and preserve source identity. |
| 15 | Six-to-one exploration clock, paused overlays, two-minute interviews and previewed jumps | Rules compare free cancellation and committed costs. Real-time market watch and background save handling. |
| 16 | Three linked authored investigations, a synthesis, a confrontation and continuing life | Four browser campaigns reach all three endings and their distinct next-day actions. Deterministic rules also exercise all three. |
| 17 | Two authored patterns per method with different evidence and dilemmas | Rules and public journal checks cover all 12 patterns. Journal controls support order changes, wording comparisons, balances, measured views, handovers and equivalent phrases. |
| 18 | Offers record causes, proofs, decisions, lead and district, refusals affect cooldowns, at most two unsolicited cases | Three 30-day runs preserve selections, reject the last two methods, enforce lead and pattern cooldowns, and survive save/load. |
| 19 | The counter can change hands, account details can stay private, and later access or favours reflect settlement | Separate aftermath tests and the receipt-case eligibility guard. Resolved household debts remain closed. |
| 20 | Original valley painting, illustrated residents, painted surfaces, procedural buildings, rooms, foliage and synthesized sound | Actual gate, bridge, interior and market frames. Geometry and artwork sources included. |
| 21 | Keyboard, drag/capture, touch pad, resize handling, accessibility and annotated map navigation | Portrait, landscape, tablet and DeX-sized browser viewports. Draft survives rotation. Physical software keyboards and DeX hardware remain untested. |
| 22 | Typed conditional offer, clarification, legal reactions, consequential reply and separate payment confirmation | Public browser test with Eda. Bounded chat, typed decision and binary speech adapters have fixture coverage. Live provider integration remains unverified. |
| 23 | Stable voice IDs, separate text/speech language, canonical captions, replay and local fallback | Voice catalogue, fixed-line manifest, exact-line validation and resumable recording pipeline. Final recordings and audition reviews remain open. |
| 24 | Approved Oren wording and both everyday uses share stable IDs in three locales | Automated content checks, a mid-case language switch and completed browser campaigns in each language. Native-speaker interpretation has not been measured. |
| 25 | Active-time ledger, outstanding reservations, capped speech and overall spend, independent production budget | Simulated budget edges, uncertain failures, concurrent repeated requests and restart persistence. The 240-turn fixture peaked at $0.1799722 reserved. The largest total at which a fresh speech request was admitted was $0.1389288. No real charge was incurred. See spending-hour.json. |
| 26 | Opening, following morning, free inspection, moved purse and continuing story | Production UI walkthrough plus rules covering the missed opportunity and all access routes. |
| 27 | Repeatable campaign and 90 simulated town-days | Native review, five-player reasoning tests, physical Galaxy S25 and reference-PC frame targets remain unverified. |
| 28 | Optional activity can run offline with no case prompt or charge | Real-time market watch, no-key browser tests, and blank first-impression and interest sheets in PLAYTEST.md. |

## Running-build screenshots

[Opening](screenshots/title.jpg) · [South gate](screenshots/gate.jpg) · [River crossing](screenshots/bridge.jpg) · [Market](screenshots/market.jpg) · [Phone layout](screenshots/phone.jpg)

## Production limits

The provided screenshots and frame timings come from headless Chromium with SwiftShader. In a four-second sample at 820 × 620 with low graphics, 39 frames yielded a median interval of 99.9 ms and a 95th-percentile interval of 183.4 ms. The raw sample summary is in `render-sample.json`. A separate browser audio capture decoded at a peak of −15.4 dBFS. It does not establish 30 fps on a phone, 60 fps on a reference PC, or twenty-minute thermal stability. No physical iOS, Android or DeX device was available.

The chapter times in the design are pacing targets. This edition allows a quicker text-and-map route. Character work uses procedural bodies and shared gesture rigs, with individual portraits for the principal cast. Complex social encounters use authored reactions and selected evidence. The offline interpreter handles bounded intents and asks for clarification on unfamiliar language. The social simulation and chamber animations are simplified compared with the full naturalistic staging described in the brief.

The live gateway was checked against public provider contracts. No paid token or separately approved recording budget was present. There are no final multilingual voice clips in this package. The working default is the complete authored text, captions and original local ambience. Native-speaker acceptance, blind mystery comprehension, live charges, commercial clip rights and physical-device performance remain release-review items.


## Hosted live AI update

On 6 December 2026 the public custom domain began offering live services to signed-in players. The production gateway received a real Gemini reply, a legal Jev decision and a 71,514-byte ElevenLabs MP3. The global ledger showed $0.0048362118 in total commitments after verification, including conservative reservations for earlier unsuccessful calls. This figure includes estimates.

The public site served all 57 game files with matching bytes. Its sign-in route redirected to OpenAI, the anonymous status endpoint reported the key configured, and the decision endpoint returned HTTP 401 for a signed-out request. A fixture verified the authenticated Site-to-gateway forwarding path. A personal interactive sign-in was not part of this check. All 23 deterministic and provider-fixture tests passed. Final voice production and the physical-device and blind-player checks above remain open.

## Fix plan (December 2026)

Branch `fix-plan`. Each line says what changed and where the evidence is. "Emulated" means headless Chromium with SwiftShader in a cloud container: right for counts and comparisons, wrong for frame rates on a phone.

| Phase | What changed | Evidence |
|---|---|---|
| 1 Quick wins | Light follows the town clock and weather; place label names the street; wider portrait view; small dialogue and map fixes; speed readout | `tests/browser.mjs`; light screenshots in `docs/screenshots/fixplan/` |
| 2 / 2b Characters | One painted face style; lofted bodies, garments, headwear, props, poses; hair meshes with strand textures | cast sheets in `docs/screenshots/fixplan/hair/` and `docs/screenshots/rebuild/` |
| Character rebuild | Four levels of detail per resident; the nine sheet residents rebuilt (Anu first); props in both hands | `tests/lod.test.mjs` (budgets, valid geometry and skin weights, picker, hysteresis); `docs/screenshots/rebuild/compare-a/b/c.jpg`, `close-up-<id>.jpg`, `anu-turn.gif` |
| 3 Aim and tap | Action button names the target; tap acts on what is under the finger; doors aimed at eye level | `tests/touch.mjs`, `tests/streets.mjs` |
| 4a / 4b Talk | Resident sheets and questions; ask about a journal entry; overheard scenes; decision points and live small talk behind the paid-player list and caps | `tests/browser.mjs`, `tests/alternate-routes.mjs`, `tests/journal-cases.mjs`, `tests/spending-hour.mjs`, unit tests |
| 5 Theories | Player-made theories, asking witnesses, wrong public claims and corrections; save version 5 with migration | unit tests (v4 saves load), `tests/browser.mjs` |
| 6 Town | Own outlines and trades for every building; interiors; ground, river, hills, mist; painted textures, signs and backdrops | `tests/streets.mjs` (18 doors); `docs/screenshots/fixplan/art-after/` |
| 7 Living town | Written days for residents; cart and dog paths; usable bench, tub, stones board and windows; footsteps and rain by surface | `tests/routines.test.mjs`, `tests/market-watch.mjs` |
| 8 Performance | Presets (low, standard, high), adaptive resolution, 60 m shadow box, shadows only on near residents, per-level triangle budgets, draw-call and door-memory measurements | `docs/PERFORMANCE.md`, `docs/perf/*.json`; door memory checked in `tests/streets.mjs` |
| 9 Release | PLAYTEST setup sheet; release checks below | this file |

### Release checks on the production build (2026-12-06)

All pass with no paid calls: `npm run build`; `npm test` (79 tests); `tests/browser.mjs` (gate to a resolution and the next market day, offline reload, locale switch, saves); `tests/streets.mjs` (18 doors plus two repeats with the memory check); `tests/touch.mjs`; `tests/alternate-routes.mjs` (RU, ET, EN); `tests/journal-cases.mjs` (all twelve); `tests/market-watch.mjs` (611 s real time); `tests/edition.mjs`; `tests/spending-hour.mjs` (peak on speech approval $0.1387, under $0.14); `tests/sound.mjs`. After the final draw-call changes, browser, streets and touch were run again (see PROGRESS.md).

- No-key, no-bribe run from the gate through an ending and the next market day: `tests/browser.mjs`.
- v4 and v5 saves open and continue: unit tests in `tests/` (storage migration), and `tests/browser.mjs` saves and reloads.
- Offline reload after the first visit: `tests/browser.mjs`, `tests/edition.mjs`, `tests/market-watch.mjs`.
- Language switch mid-case keeps journal, evidence, costs and outcome: `tests/browser.mjs` (locale switch) and `tests/alternate-routes.mjs`.
- No spoilers in README, screenshots and logs: checked by eye for the screenshots added in this round (cast renders, close-ups, crowd).

### Not verified here

- **Frame rate on a real Galaxy S25 or on a desktop GPU.** Every frame time in this repository is emulated. Steps for the owner are in `docs/PERFORMANCE.md` ("Owner steps on the real Galaxy S25").
- **Recorded voice.** No paid voice calls were made; `node scripts/voices.mjs plan` is a dry run.
- **Live provider calls** (small talk, decisions). Tested with fixtures and offline fallbacks only; no live smoke test was run.
- **Native-speaker review** of the Russian and Estonian text.
- **Human playtests.** `docs/PLAYTEST.md` has blank sheets only.
- **Side-case street steps (7.3)** are not built; the journal path is still the way to solve those cases.
