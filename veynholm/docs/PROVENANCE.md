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

