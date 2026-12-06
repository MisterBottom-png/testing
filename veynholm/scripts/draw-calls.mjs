// Draw calls and triangles at the busiest outdoor spots, looking in four
// directions, on the standard and high presets. Headless Chromium with
// SwiftShader: counts are exact, frame times are not phone numbers.
// Usage: node scripts/draw-calls.mjs   (needs the server on TEST_URL)
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { fresh, travel } from "../src/sim.ts";

const base = process.env.TEST_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--disable-dev-shm-usage"],
});
const spots = [
  ["market", 720, "dry"],
  ["market", 1080, "rain"],
  ["gate", 1035, "rain"],
  ["bridge", 1125, "rain"],
  ["cathedral", 720, "dry"],
  ["inn", 1170, "dry"],
];
const rows = [];
for (const detail of ["standard", "high"]) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }),
    page = await ctx.newPage();
  for (const [place, minute, weather] of spots) {
    const s = fresh(7);
    travel(s, place, false);
    s.time = 1440 + minute;
    s.weather = weather;
    await page.goto(base + "/?debug");
    await page.evaluate(([s, detail]) => {
      localStorage.setItem("veynholm.v3.auto", JSON.stringify(s));
      localStorage.setItem("vey.settings", JSON.stringify({ muted: true, detail }));
    }, [s, detail]);
    await page.reload();
    await page.locator('[data-a="continue"]').click();
    await page.waitForFunction(() => window.veyWorld, null, { timeout: 60000 }).catch(async (e) => { await page.screenshot({ path: "/tmp/claude-0/s/571805803674/scratchpad/dc-fail.png" }); throw e; });
    await page.waitForTimeout(2500);
    const r = await page.evaluate(
      () =>
        new Promise((done) => {
          const w = window.veyWorld,
            yaw0 = w.state.yaw,
            out = [];
          let k = 0;
          const step = () => {
            if (k > 0) out.push(w.stats());
            if (k === 4) {
              w.state.yaw = yaw0;
              return done(out);
            }
            w.state.yaw = yaw0 + (k * Math.PI) / 2;
            k++;
            setTimeout(() => requestAnimationFrame(step), 700);
          };
          step();
        }),
    );
    const worst = r.reduce((a, b) => (b.calls > a.calls ? b : a));
    rows.push({ detail, place, minute, weather, maxCalls: worst.calls, triangles: worst.triangles, visible: worst.visible, pixelRatio: worst.pixelRatio });
    console.log(detail.padEnd(8), place.padEnd(10), minute, weather.padEnd(5), "max draws", worst.calls, "tris", worst.triangles, "residents", worst.visible);
  }
  await ctx.close();
}
await browser.close();
mkdirSync("docs/perf", { recursive: true });
writeFileSync("docs/perf/draw-calls.json", JSON.stringify({ where: "Headless Chromium, SwiftShader, 412x915 at pixel ratio 1. Counts are exact; frame times are not measured here.", date: new Date().toISOString().slice(0, 10), rows }, null, 2) + "\n");
