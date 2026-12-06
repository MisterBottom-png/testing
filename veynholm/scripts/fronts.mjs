// Capture the street front of all 18 enterable buildings and lay them out
// as one sheet. Usage: node scripts/fronts.mjs [out.jpg]
// Needs the production build served at TEST_URL.
import { chromium } from "playwright";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fresh } from "../src/sim.ts";
import { sites, foot, doorPoint, tr } from "../src/content.ts";
const out = process.argv[2] || "docs/screenshots/fronts.jpg",
  base = process.env.TEST_URL || "http://127.0.0.1:3000",
  tmp = "/tmp/veynholm-fronts";
mkdirSync(tmp, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--disable-dev-shm-usage",
  ],
});
const tiles = [];
for (const b of sites) {
  const f = foot(b.id),
    span = Math.max(f.w, f.h * 1.6) + 4,
    dist = span * 0.95,
    side = b.id === "cathedral" ? 0.75 : 0.42,
    d = doorPoint(b, 0),
    tall = b.id === "cathedral",
    cx = tall ? b.x + 4 : d.x + b.door * dist,
    cz = tall ? b.z + 37 : b.z + side * dist,
    aimX = b.x + b.door * f.d * 0.25,
    aimZ = tall ? b.z + 4 : b.z,
    yaw = Math.atan2(-(aimX - cx), -(aimZ - cz));
  const s = fresh(7);
  Object.assign(s, {
    seq: 1,
    time: 960,
    weather: "dry",
    place: b.id,
    inside: false,
    x: cx,
    z: cz,
    yaw,
    pitch: tall ? 0.34 : 0.2,
  });
  const ctx = await browser.newContext({
    viewport: { width: 420, height: 420 },
  });
  const page = await ctx.newPage();
  await page.goto(base);
  await page.evaluate((s) => {
    localStorage.setItem("veynholm.v3.auto", JSON.stringify(s));
    localStorage.setItem("vey.settings", JSON.stringify({ muted: true }));
  }, s);
  await page.reload();
  await page.locator('[data-a="continue"]').click();
  await page.locator(".scene canvas").waitFor({ timeout: 30000 });
  await page.waitForTimeout(2200);
  await page.evaluate(() => {
    const c = document.querySelector(".scene canvas");
    for (const el of document.querySelectorAll("body *"))
      if (el !== c && !el.contains(c)) el.style.visibility = "hidden";
  });
  await page.waitForTimeout(150);
  const file = tmp + "/" + b.id + ".jpg";
  await page.screenshot({ path: file, quality: 85 });
  tiles.push({ file, name: tr(b.name) });
  await ctx.close();
}
const html =
  '<meta charset="utf-8"><body style="margin:0;background:#1d2422;font:13px sans-serif;color:#e8dcc4"><div style="display:grid;grid-template-columns:repeat(6,280px);gap:4px;padding:4px">' +
  tiles
    .map(
      (t) =>
        '<figure style="margin:0"><img style="width:280px;height:280px;display:block" src="data:image/jpeg;base64,' +
        readFileSync(t.file).toString("base64") +
        '"><figcaption style="padding:2px 4px">' +
        t.name +
        "</figcaption></figure>",
    )
    .join("") +
  "</div></body>";
writeFileSync(tmp + "/sheet.html", html);
const ctx = await browser.newContext({
  viewport: { width: 6 * 284 + 4, height: 3 * 306 + 8 },
});
const page = await ctx.newPage();
await page.goto("file://" + tmp + "/sheet.html");
await page.screenshot({ path: out, quality: 84, fullPage: true });
await browser.close();
console.log("Saved", out);
