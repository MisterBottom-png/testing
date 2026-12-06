# Art task (addition to the fix plan)

Saved from the owner's instructions. Not started yet: see PROGRESS.md for the next step.
The OpenRouter key is not stored in this repository. Put it only in `.env` as `OPENROUTER_API_KEY` (`.env` is in `.gitignore`).

ADDITION TO THE FIX PLAN: create original artwork with OpenRouter image generation.

Do this as part of the current run, starting now. Fold the results into phase 2 (characters), phase 6 (places) and the journal/map work. Do not abandon or restart the fix plan. Add these tasks to PROGRESS.md.

MODEL AND API
- Model: openai/gpt-image-2.6-sunburst via the OpenRouter API, using the OPENROUTER_API_KEY environment variable (or .env). Never print, log or commit the key.
- Before writing code, read the official docs: https://openrouter.ai/openai/gpt-image-2.6-sunburst (and its API tab) and the OpenRouter image generation docs. Use the exact request shape and parameter names they show for size, quality, background, complexity and image input. Do not guess. If the key is missing or a call fails with 401/402, finish the pipeline in dry-run mode, note it in PROGRESS.md, and carry on with the rest of the fix plan.
- This is build-time art only. Never call an image model from the game at runtime.

BUDGET (one-time production spend, separate from the gameplay ledger)
- Respect ART_BUDGET_USD. If unset, use 5.00.
- First generate ONE test image at medium quality. Record its real cost from the response usage, write it to PROGRESS.md, and estimate the full batch from it. If the estimate exceeds the budget, generate in priority order until the budget is reached, then stop paid calls.
- Keep a ledger at .runtime/art-ledger.json: id, prompt hash, model, size, quality, cost, status. Never pay twice for the same id. A rerun resumes and skips finished images.

THE SCRIPT: scripts/art.mjs, modelled on scripts/voices.mjs
- `plan`: list every image with prompt, size, quality and estimated cost; no paid calls.
- `generate [id|all]`: make images within budget.
- `edit <id> <input-image>`: image-to-image edits and paint-overs.
- `validate`: check that files exist, sizes are right, transparency is present where required, and nothing is blank.
- Save raw outputs to docs/art-source/<group>/<id>.png and optimised game files (WebP, power-of-two textures) to public/art/<group>/.

STYLE
- First make one style sheet image and keep it as the reference input for later images, so everything matches.
- Painterly stylised 3D-game art, layered warm and cool light, strong simple silhouettes, autumn 1349 Baltic trading town.
- Palette: River #173840, Slate #42706B, Tile #AC452A, Ochre #E39646, Flame #F5D294.
- Describe the look in plain words. Do not name existing games, films, artists or brands in prompts.
- No readable text, letters or numbers in any image. Documents, signs and evidence keep their text in the game UI so the three languages match.
- No gore. Mortuary images stay calm and dignified.

WHAT TO MAKE, in priority order
1. Style sheet: one image showing the town's materials, clothing and character style.
2. Residents: for each of the 32, a front, side and back turnaround sheet in the style, using src/content.ts roles and the outfit table from phase 2. For the six principal residents, use public/art/resident-0..5.webp as edit input so they stay recognisable.
3. Face textures: a flat, front-facing, evenly lit stylised face per resident for the 3D heads. These replace faceSurface(). Never wrap a photo-like portrait onto a 3D head again.
4. Portraits: dialogue-card portraits for the 26 residents without one, matching the existing six.
5. Paint-overs: take real screenshots of the gate at 17:15 rain, the mill bridge at 18:45, the mortuary interior, the market at noon and the inn interior. Run them through `edit` to paint the target look. Save to docs/art-source/targets/ and use them as the visual goal for phases 1 and 6. They are references, not game assets.
6. Textures: tileable variants of plaster, timber, roof tile, cobbles, square paving and floorboards. Check that each one tiles without seams.
7. Transparent decals: painted hands, moss, damp stains, puddles, wheel marks, and one picture sign per trade, with no text.
8. Backdrop layers: three transparent hill and mist layers plus a cathedral mist band for phase 6.4.
9. Journal and map: paper backgrounds, seals, ornaments, and a hand-drawn town map base in SVG or PNG. Place names stay in HTML.

USING THE ART
- Wire every finished asset into the game in the phase it belongs to. An unused file does not count as done.
- Look at every generated image before using it. Reject and regenerate (within budget) anything off-style, with extra fingers, garbled shapes or visible letters.
- Take before-and-after screenshots at 400 x 800 portrait for the cast sheet, a dialogue close-up, the gate, the mortuary and the market.
- Add every image to docs/PROVENANCE.md: id, prompt, model, date, edit inputs and cost. Note that the art was made with openai/gpt-image-2.6-sunburst through OpenRouter.
- Check performance: textures at 512 or 1024 px, face textures at 256 px. Keep the downloaded game size reasonable and cache the new files for offline play.

REPORT
In the final report, add: the cost of the test image, images made, total art spend, images skipped because of the budget, and the command to resume.

KEY HANDLING (owner's instruction)
- Write the key only to .env as OPENROUTER_API_KEY. Make sure .env is in .gitignore. Never print, log or commit it, and never put it in PROGRESS.md or any report.
- First test whether openrouter.ai can be reached from the session, with a request that does not print the key (for example the models list).
- If it works: start the art task with the one test image and report its real cost.
- If it is blocked: save these instructions, commit and push to the fix-plan branch, report that it is blocked, and keep working on the rest of the fix plan.
