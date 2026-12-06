// Crowded rainy market benchmark: 32 residents in view, rain, shadows
// redrawn every frame, all residents animating. Runs the same scene twice:
// "legacy" (the old two-level rule: near figure within 22 m, far beyond) and
// "lod" (the four-level picker in src/lod.ts), then writes
// docs/perf/market-bench.json and prints a table.
//
// This runs in headless Chromium with SwiftShader (software rendering on the
// CPU). Its frame times are NOT phone or desktop GPU numbers: use them only to
// compare the two runs with each other. Real-device steps: docs/PERFORMANCE.md.
//
// Usage: node scripts/bench-market.mjs [seconds per phase, default 10]
// Needs the production server on TEST_URL (default http://127.0.0.1:3000).
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { fresh, travel } from "../src/sim.ts";

const base = process.env.TEST_URL || "http://127.0.0.1:3000",
  secs = Number(process.argv[2] || 10),
  viewport = { width: 412, height: 915 };
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--disable-dev-shm-usage", "--enable-precise-memory-info"],
});
const results = {};
for (const mode of ["legacy", "lod"]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 }),
    page = await ctx.newPage(),
    errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const s = fresh(7);
  travel(s, "market", false);
  s.time = 1440 + 720;
  s.weather = "rain";
  await page.goto(base + "/?debug&perf");
  await page.evaluate((s) => {
    localStorage.setItem("veynholm.v3.auto", JSON.stringify(s));
    localStorage.setItem("vey.settings", JSON.stringify({ muted: true, fps: true }));
  }, s);
  await page.reload();
  const t0 = Date.now();
  await page.locator('[data-a="continue"]').click();
  await page.locator(".scene canvas").waitFor({ timeout: 60000 });
  await page.waitForFunction(() => window.veyWorld, null, { timeout: 60000 });
  const coldMs = Date.now() - t0;
  // Gather the crowd; let the close-up levels build (a cold cost, kept apart).
  const crowdStart = Date.now();
  await page.evaluate((legacy) => window.veyWorld.benchCrowd(32, legacy), mode === "legacy");
  await page.waitForTimeout(4000);
  const warmMs = Date.now() - crowdStart;
  const phase = async (name, move) =>
    page.evaluate(
      ([secs, move]) =>
        new Promise((done) => {
          const w = window.veyWorld,
            out = { dt: [], anim: [], render: [], calls: [], tris: [], lods: [0, 0, 0, 0], visible: [], figureTris: [], switches: 0 },
            start = performance.now(),
            yaw0 = w.state.yaw,
            x0 = w.state.x,
            z0 = w.state.z;
          let last = start,
            prev = null;
          const tick = (now) => {
            const t = (now - start) / 1000;
            if (move === "turn") w.state.yaw = yaw0 + (t / secs) * Math.PI * 2;
            if (move === "approach") {
              // Walk 10 m into the crowd and back, twice.
              const k = Math.abs(Math.sin((t / secs) * Math.PI * 2)) * 10;
              w.state.x = x0 - Math.sin(yaw0) * k;
              w.state.z = z0 - Math.cos(yaw0) * k;
            }
            const st = w.stats();
            out.dt.push(now - last);
            out.anim.push(st.animateMs);
            out.render.push(st.renderMs);
            out.calls.push(st.calls);
            out.tris.push(st.triangles);
            out.visible.push(st.visible);
            out.figureTris.push(st.figureTris);
            st.lods.forEach((n, i) => (out.lods[i] += n));
            const levels = w.actors.map((a) => a.level).join("");
            if (prev && prev !== levels)
              for (let i = 0; i < levels.length; i++) if (levels[i] !== prev[i]) out.switches++;
            prev = levels;
            last = now;
            if (t < secs) requestAnimationFrame(tick);
            else {
              w.state.yaw = yaw0;
              w.state.x = x0;
              w.state.z = z0;
              done(out);
            }
          };
          requestAnimationFrame(tick);
        }),
      [secs, move],
    ).then((o) => summarise(name, o));
  const phases = [await phase("still", "none"), await phase("turn", "turn"), await phase("approach", "approach")];
  const mem = await page.evaluate(() =>
    performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null,
  );
  const info = await page.evaluate(() => {
    const r = window.veyWorld.renderer;
    return { pixelRatio: r.getPixelRatio(), buffer: r.getDrawingBufferSize(new (r.getSize({}).constructor)()) };
  }).catch(() => ({}));
  await page.screenshot({ path: `docs/screenshots/perf/market-crowd-${mode}.jpg`, quality: 82 });
  results[mode] = { coldLoadMs: coldMs, crowdWarmMs: warmMs, jsHeapMB: mem, ...info, phases, errors };
  await ctx.close();
}
await browser.close();

function summarise(name, o) {
  const ms = o.dt.slice(1).sort((a, b) => a - b),
    q = (p) => +ms[Math.min(ms.length - 1, Math.floor(ms.length * p))].toFixed(1),
    avg = (a) => Math.round(a.reduce((t, v) => t + v, 0) / a.length),
    n = o.dt.length;
  return {
    phase: name,
    frames: n,
    fps: +((n - 1) / (o.dt.slice(1).reduce((t, v) => t + v, 0) / 1000)).toFixed(1),
    frameMs: { median: q(0.5), p95: q(0.95), p99: q(0.99), max: +ms[ms.length - 1].toFixed(1) },
    animateMs: +(o.anim.reduce((t, v) => t + v, 0) / n).toFixed(2),
    renderCallMs: +(o.render.reduce((t, v) => t + v, 0) / n).toFixed(1),
    drawCalls: avg(o.calls),
    trianglesDrawn: avg(o.tris),
    residentTriangles: avg(o.figureTris),
    visibleResidents: avg(o.visible),
    residentsPerLod: o.lods.map((v) => +(v / n).toFixed(1)),
    lodSwitches: o.switches,
  };
}

const report = {
  what: "Crowded rainy market: 32 residents gathered in front of the camera (6 per row from 2 m to 25 m), rain on, shadows redrawn every frame, all residents animating (walk circles, work, talk).",
  where: "Headless Chromium with SwiftShader software rendering in a cloud container. Emulated: frame times compare the two runs only and say nothing about the Galaxy S25 or a desktop GPU.",
  viewport: { ...viewport, deviceScaleFactor: 1 },
  secondsPerPhase: secs,
  date: new Date().toISOString().slice(0, 10),
  results,
};
mkdirSync("docs/perf", { recursive: true });
writeFileSync("docs/perf/market-bench.json", JSON.stringify(report, null, 2) + "\n");
for (const [mode, r] of Object.entries(results)) {
  console.log(`\n${mode}: cold load ${r.coldLoadMs} ms, crowd warm-up ${r.crowdWarmMs} ms, JS heap ${r.jsHeapMB} MB`);
  for (const p of r.phases)
    console.log(
      `  ${p.phase.padEnd(9)} fps ${p.fps} · ms med ${p.frameMs.median} p95 ${p.frameMs.p95} p99 ${p.frameMs.p99} · animate ${p.animateMs} ms · render ${p.renderCallMs} ms · draws ${p.drawCalls} · tris ${p.trianglesDrawn} (residents ${p.residentTriangles}) · LOD ${p.residentsPerLod.join("/")} · switches ${p.lodSwitches}`,
    );
  if (r.errors.length) console.log("  errors:", r.errors.join(" | "));
}
