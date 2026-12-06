// Capture review screenshots from the production build.
// Usage: node scripts/shots.mjs <scenes.json> <outdir>
// Each scene: {name, time, weather, x, z, yaw, pitch, place, inside, flags, w, h, settings, after}
import { chromium } from "playwright";
import { readFileSync, mkdirSync } from "node:fs";
import { fresh, travel } from "../src/sim.ts";
const [file, out = "docs/screenshots/review"] = process.argv.slice(2);
const scenes = JSON.parse(readFileSync(file, "utf8"));
mkdirSync(out, { recursive: true });
const base = process.env.TEST_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--disable-dev-shm-usage"],
});
for (const sc of scenes) {
  const ctx = await browser.newContext({ viewport: { width: sc.w || 400, height: sc.h || 800 }, deviceScaleFactor: sc.dpr || 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  let s = fresh(sc.seed || 7);
  if (sc.place) travel(s, sc.place, !!sc.inside);
  if (sc.time !== undefined) s.time = sc.time;
  for (const k of ["weather", "x", "z", "yaw", "pitch", "visited"]) if (sc[k] !== undefined) s[k] = sc[k];
  Object.assign(s.flags, sc.flags || {});
  if (sc.facts) for (const id of sc.facts) s.facts.push({ id, t: s.time, where: s.place, from: "x", witness: [] });
  if (sc.state) Object.assign(s, sc.state);
  await page.goto(base + (sc.debug ? "/?debug" : ""));
  await page.evaluate(([s, st]) => {
    localStorage.setItem("veynholm.v3.auto", JSON.stringify(s));
    localStorage.setItem("vey.settings", JSON.stringify({ muted: true, ...st }));
  }, [s, sc.settings || {}]);
  await page.reload();
  await page.locator('[data-a="continue"]').click();
  await page.locator(".scene canvas").waitFor({ timeout: 30000 });
  await page.waitForTimeout(sc.wait || 2500);
  for (const a of sc.after || []) {
    if (a.click) await page.locator('[data-a="' + a.click + '"]').last().click({ timeout: 8000 });
    if (a.key) await page.keyboard.press(a.key);
    if (a.tap) await page.mouse.click(a.tap[0], a.tap[1]);
    if (a.wait) await page.waitForTimeout(a.wait);
    if (a.eval) { const r = await page.evaluate(a.eval); if (r !== undefined) console.log("eval", r); }
  }
  await page.screenshot({ path: out + "/" + sc.name + ".jpg", quality: 82 });
  if (errors.length) console.log(sc.name, "errors:", errors.join(" | "));
  console.log("shot", sc.name);
  await ctx.close();
}
await browser.close();
