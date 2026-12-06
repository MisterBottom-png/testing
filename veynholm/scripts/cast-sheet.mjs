// Render the resident contact sheet and review frames from the real figure code.
// Usage:
//   node scripts/cast-sheet.mjs                 -> docs/screenshots/cast.jpg (+ cast-silhouettes.jpg)
//   node scripts/cast-sheet.mjs <outdir> [shots.json]
// shots.json: [{ "name": "pair", "query": "mode=pair&ids=4,22", "w": 800, "h": 900 }]
// The page in scripts/cast/ is built with Vite (production settings) into a
// temporary folder and served on CAST_PORT (default 3171).
import { build, preview } from "vite";
import { chromium } from "playwright";
import { mkdtempSync, readFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url)),
  root = join(here, "cast"),
  [outArg, listArg] = process.argv.slice(2),
  out = outArg || join(here, "..", "docs", "screenshots"),
  port = Number(process.env.CAST_PORT || 3171),
  shots = listArg
    ? JSON.parse(readFileSync(listArg, "utf8"))
    : [
        { name: "cast", query: "mode=sheet", w: 1600, h: 1000 },
        {
          name: "cast-silhouettes",
          query: "mode=silhouette",
          w: 1600,
          h: 1000,
        },
      ];
mkdirSync(out, { recursive: true });
const dist = mkdtempSync(join(tmpdir(), "vey-cast-"));
await build({
  root,
  base: "/",
  publicDir: join(here, "..", "public"),
  logLevel: "warn",
  build: { outDir: dist, emptyOutDir: true },
});
const server = await preview({
  root,
  build: { outDir: dist },
  preview: { port, strictPort: true, host: "127.0.0.1" },
  logLevel: "warn",
});
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--disable-dev-shm-usage",
  ],
});
try {
  for (const s of shots) {
    const w = s.w || 1600,
      h = s.h || 1000,
      page = await browser.newPage({ viewport: { width: w, height: h } }),
      errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`http://127.0.0.1:${port}/?${s.query}&w=${w}&h=${h}`);
    const info = await page.waitForFunction(() => window.castReady, null, {
      timeout: 60000,
    });
    const data = await info.jsonValue();
    await page.screenshot({ path: join(out, s.name + ".jpg"), quality: 86 });
    console.log(
      "shot",
      s.name,
      "max triangles",
      data.max,
      process.env.CAST_TRIS ? "\n" + data.triangles.join(" ") : "",
      errors.length ? "errors: " + errors.join(" | ") : "",
    );
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise((r) => server.httpServer.close(r));
  rmSync(dist, { recursive: true, force: true });
}
