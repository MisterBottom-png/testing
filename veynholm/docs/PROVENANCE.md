# Art, music and software

All depicted residents, town architecture, trade signs, manuscript illustrations, clothing and heraldry were made for this project. The town uses the design’s river, slate, tile, ochre and flame palette. No premade town, marketplace characters or stock photographs are bundled.

| Asset | Editable or creation source | Delivered form |
| --- | --- | --- |
| Valley painting | `docs/town-source.png`, original generated painting of the town through the south gate, amber river and double-spired cathedral | `public/art/veynholm.webp` |
| Six principal portraits | `docs/cast-source.png`, original 3 × 2 painted portrait sheet | Six square WebP portraits, cropped in reading order |
| Architecture surfaces | `docs/material-source.png`, original 2 × 2 painted plaster, timber, tile and cobble study | Four 512-pixel WebP tiles |
| Town, objects and residents | `src/world.ts`, `src/environment.ts` | Metre-scale generated Three.js geometry, material batches, foliage, face surfaces and articulated figures |
| Crest, signs, interface and notebook | `public/art/crest.svg`, `src/icons.ts`, `src/main.ts` | Scalable drawings, install icons, map, selected-object views, evidence pages and local scene sketches |
| Sound | `src/audio.ts` | Original Web Audio signal generation for wind, rain, water, work, steps, timber, chimes, doors and fiddle phrases |
| Story and translations | `src/content.ts`, `src/internal/`, `src/life.ts`, `src/words.ts` | Authored English, Russian and Estonian content |

Art revision 1.2 uses one metre per world unit. Principal figures range around 1.7–1.9 m. The materials are baked to metric planar UVs. Geometry generation and the original source images are included in the package. Regenerate the optimized image derivatives with ImageMagick.

```sh
convert docs/town-source.png -quality 89 public/art/veynholm.webp
convert docs/cast-source.png -resize 1200x800! -crop 400x400 +repage -quality 86 public/art/resident-%d.webp
convert docs/material-source.png -resize 1024x1024! -crop 512x512 +repage -quality 91 public/art/material-%d.webp
inkscape public/art/crest.svg -w 512 -h 512 -o public/art/icon512.png
convert public/art/icon512.png -resize 192x192 public/art/icon192.png
```

The runtime bundles Three.js under MIT and locally hosted Spectral and Barlow font files under the SIL Open Font License. Their license texts ship in `public/licenses` and `dist/licenses`. Vite and Prettier use MIT. TypeScript, Playwright and their respective notices remain in their pinned npm distributions. Full package versions and integrity digests are recorded in `package-lock.json`. External voice output is subject to the provider’s recording and distribution terms. The package contains no provider-generated recordings.

<!-- art:start -->
## Generated art

Made at build time with `openai/gpt-image-2.6-sunburst` through OpenRouter (`scripts/art.mjs`). The game never calls an image model. Raw outputs are in `docs/art-source/<group>/`; the ledger with every paid call is `docs/art-source/ledger.json`. Total spent: $0.398 for 8 calls.

Every prompt starts with the shared style text, shown here once as [style]:

> Painterly stylised 3D game art with soft hand-painted textures, layered warm and cool light, strong simple silhouettes and slightly chunky proportions. Autumn in a small walled Baltic trading town in the year 1349: limewashed plaster, dark oak timber frames, red clay roof tiles, wet cobbles, river mist. Colour palette: deep river teal #173840, grey-green slate #42706B, roof-tile red #AC452A, ochre #E39646 and warm candle flame #F5D294. Calm, grounded and humane. Absolutely no writing: no letters, words, numbers, runes or symbols anywhere in the image.

| Id | Prompt | Date | Edit and reference inputs | Cost | Game file |
| --- | --- | --- | --- | --- | --- |
| style-sheet | [style] A style reference sheet laid out on a plain warm grey background: on the left, three townspeople standing full length (a woman in a linen coif and laced wool dress, a miller in a dusty pinafore, a clerk in a dark wool coat with a satchel); on the right, neat swatches of the town's materials — plaster, oak beam, roof tile, cobblestone, wet paving, floorboards, wool, linen and leather — each as a small square sample. Even studio light from the front-left. | 2026-12-06 | none | $0.0352 | reference only |
| resident-0 | [style] Character turnaround sheet of a middle-aged woman who is the town's attendant, with cream wimple, red-brown laced dress, stern, holding a folded linen sheet. Three full-length views side by side on a plain light grey background: front, side and back, same pose, same scale, feet on one line, even light. Keep the face, hair and clothes of the person in the second reference image. Match the look of the first reference image. | 2026-12-06 | docs/art-source/style/style-sheet.png, public/art/resident-0.webp | $0.0525 | reference only |
| resident-1 | [style] Character turnaround sheet of a middle-aged woman who is the town's mill keeper, with dark kerchief, grey braid, cream shirt, dusty pinafore, holding a flour sack. Three full-length views side by side on a plain light grey background: front, side and back, same pose, same scale, feet on one line, even light. Keep the face, hair and clothes of the person in the second reference image. Match the look of the first reference image. | 2026-12-06 | docs/art-source/style/style-sheet.png, public/art/resident-1.webp | $0.0525 | reference only |
| resident-2 | [style] Character turnaround sheet of a young man who is the town's town clerk, with curly fair hair, red cowl, ledger, holding a ledger. Three full-length views side by side on a plain light grey background: front, side and back, same pose, same scale, feet on one line, even light. Keep the face, hair and clothes of the person in the second reference image. Match the look of the first reference image. | 2026-12-06 | docs/art-source/style/style-sheet.png, public/art/resident-2.webp | $0.0525 | reference only |
| resident-3 | [style] Character turnaround sheet of an old woman who is the town's innkeeper, with ochre kerchief, white curls, rosy round face, holding a clay jug. Three full-length views side by side on a plain light grey background: front, side and back, same pose, same scale, feet on one line, even light. Keep the face, hair and clothes of the person in the second reference image. Match the look of the first reference image. | 2026-12-06 | docs/art-source/style/style-sheet.png, public/art/resident-3.webp | $0.0525 | reference only |
| resident-4 | [style] Character turnaround sheet of an old man who is the town's sexton, with olive hood up, white beard, stooped, lantern, holding a lantern. Three full-length views side by side on a plain light grey background: front, side and back, same pose, same scale, feet on one line, even light. Keep the face, hair and clothes of the person in the second reference image. Match the look of the first reference image. | 2026-12-06 | docs/art-source/style/style-sheet.png, public/art/resident-4.webp | $0.0525 | reference only |
| resident-5 | [style] Character turnaround sheet of a young woman who is the town's porter, with red curls, freckles, teal cloak, satchel, holding a satchel. Three full-length views side by side on a plain light grey background: front, side and back, same pose, same scale, feet on one line, even light. Keep the face, hair and clothes of the person in the second reference image. Match the look of the first reference image. | 2026-12-06 | docs/art-source/style/style-sheet.png, public/art/resident-5.webp | $0.0525 | reference only |
| resident-7 | [style] Character turnaround sheet of an adult woman who is the town's bath attendant, with a faded peach kerchief, a grey-green wool dress with brown leather trim, an oatmeal apron, holding a bucket. Three full-length views side by side on a plain light grey background: front, side and back, same pose, same scale, feet on one line, even light. Match the look of the first reference image. | 2026-12-06 | docs/art-source/style/style-sheet.png | $0.0474 | reference only |
<!-- art:end -->
