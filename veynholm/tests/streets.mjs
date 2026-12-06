import { chromium } from "playwright";
import assert from "node:assert/strict";
import { gameClick } from "./click.mjs";
import { writeFileSync, mkdirSync } from "node:fs";
import { fresh, apply, travel } from "../src/sim.ts";
import { sites } from "../src/content.ts";
const base = process.env.TEST_URL || "http://127.0.0.1:3000",
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: [
      "--no-sandbox",
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      "--disable-dev-shm-usage",
      "--enable-precise-memory-info",
      "--js-flags=--expose-gc",
    ],
  });
const c = await browser.newContext({ viewport: { width: 820, height: 620 } }),
  page = await c.newPage(),
  errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const el = (k) => page.locator('[data-a="' + k + '"]').last(),
  click = (k) => gameClick(page, k, 10000),
  top = async () => {
    for (let i = 0; i < 8 && (await page.locator(".layer").count()); i++)
      await click("back");
  },
  state = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem("veynholm.v3.auto")));
const goto = async (p) => {
  await top();
  await click("map");
  await click("route/" + p);
  await click("walk/" + p);
};
let s = fresh(441);
travel(s, "mortuary", true);
s = apply(apply(s, { k: "alone" }), { k: "turn" });
travel(s, "mill", true);
try {
  await page.goto(base + "/?debug");
  await page.evaluate((s) => {
    localStorage.setItem("veynholm.v3.auto", JSON.stringify(s));
    localStorage.setItem(
      "vey.settings",
      JSON.stringify({ low: true, muted: true, travelAny: true }),
    );
  }, s);
  await page.reload();
  await click("continue");
  await page.locator(".scene canvas").waitFor({ timeout: 30000 });
  await click("context");
  await click("talk/1");
  await page.fill(
    "#draft",
    "Tomas told me the wheel room was open. If I am wrong, keep these two pennies for your trouble.",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  assert.match(await page.inputValue("#draft"), /^Tomas/);
  await page.locator("#sayform button").click();
  await click("yes");
  assert.equal((await state()).money, 8);
  assert.equal((await state()).flags.bluff, "verify");
  await page.screenshot({
    path: "docs/screenshots/dialogue-phone.jpg",
    quality: 80,
  });
  await top();
  await page.setViewportSize({ width: 820, height: 620 });
  // Memory after each door: GPU geometries and textures alive, and JS heap
  // after a forced collection. Rooms left behind must be freed.
  const doorMemory = [];
  const measure = async (id) => {
    const m = await page.evaluate(() => {
      window.gc?.();
      const info = window.veyWorld?.renderer.info.memory;
      return {
        geometries: info?.geometries ?? 0,
        textures: info?.textures ?? 0,
        heapMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null,
      };
    });
    doorMemory.push({ door: id, ...m });
  };
  const doors = [...sites, sites[0], sites[1]];
  for (const b of doors) {
    await goto(b.id);
    await top();
    // Press E once the action button offers the door, as a player would.
    await page
      .locator(".hud .aimlabel", { hasText: "Open the door" })
      .waitFor({ timeout: 15000 });
    await page.keyboard.press("e");
    await page.locator(".layer").waitFor().catch(async (e) => {
      await page.screenshot({ path: "docs/screenshots/fixplan/streets-fail.png" });
      throw e;
    });
    assert.equal((await state()).inside, true);
    assert.equal((await state()).place, b.id);
    await page.waitForTimeout(200);
    await measure(b.id);
    if (b.id === "inn" && doorMemory.filter((d) => d.door === "inn").length === 1) {
      await top();
      await page.waitForTimeout(300);
      await page.screenshot({
        path: "docs/screenshots/interior.jpg",
        quality: 84,
      });
      await click("context");
      await click("do/trace");
      const box = await page.locator("#mist").boundingBox();
      await page.mouse.move(box.x + 20, box.y + 30);
      await page.mouse.down();
      await page.mouse.move(box.x + 120, box.y + 80, { steps: 10 });
      await page.mouse.up();
      await click("traceloop");
      await click("back");
      await click("do/sketch");
      assert.ok(Object.keys((await state()).images).length > 0);
      await click("back");
      await click("do/cellar");
      await click("back");
      await click("do/passage");
      assert.equal((await state()).flags.tunnel, "inn");
      await page.keyboard.down("w");
      await page.waitForTimeout(800);
      await page.keyboard.up("w");
      await click("context");
      await click("do/millSteps");
      assert.equal((await state()).place, "mill");
      assert.equal((await state()).inside, true);
    }
  }
  mkdirSync("docs/perf", { recursive: true });
  writeFileSync("docs/perf/doors-memory.json", JSON.stringify(doorMemory, null, 2) + "\n");
  {
    // Compare the 5th door with the 20th: textures must not pile up, and
    // geometry and heap may grow only by close-up residents met on the way.
    const a = doorMemory[4],
      z = doorMemory[doorMemory.length - 1];
    console.log("Door memory, 5th → 20th door:", JSON.stringify(a), "→", JSON.stringify(z));
    assert.ok(z.textures <= a.textures + 12, "textures grew across doors");
    if (a.heapMB && z.heapMB) assert.ok(z.heapMB < a.heapMB * 1.5 + 10, "heap grew across doors");
  }
  await goto("bridge");
  await top();
  await page.screenshot({ path: "docs/screenshots/bridge.jpg", quality: 84 });
  await goto("market");
  await top();
  await page.screenshot({ path: "docs/screenshots/market.jpg", quality: 84 });
  const perf = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const values = [],
          begin = performance.now();
        let prev = begin;
        function frame(ts) {
          values.push(ts - prev);
          prev = ts;
          if (ts - begin < 4000) requestAnimationFrame(frame);
          else {
            values.shift();
            values.sort((a, b) => a - b);
            resolve({
              samples: values.length,
              p50: values[Math.floor(values.length * 0.5)],
              p95: values[Math.floor(values.length * 0.95)],
              max: values.at(-1),
              ua: navigator.userAgent,
            });
          }
        }
        requestAnimationFrame(frame);
      }),
  );
  writeFileSync(
    "docs/render-sample.json",
    JSON.stringify(
      {
        mode: "Headless Chromium, SwiftShader, low graphics, 820 × 620, four-second sample.",
        ...perf,
      },
      null,
      2,
    ),
  );
  const restored = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const canvas = document.querySelector(".scene canvas"),
          gl = canvas.getContext("webgl2"),
          ext = gl.getExtension("WEBGL_lose_context");
        if (!ext) {
          resolve(false);
          return;
        }
        canvas.addEventListener("webglcontextrestored", () => resolve(true), {
          once: true,
        });
        ext.loseContext();
        setTimeout(() => ext.restoreContext(), 300);
        setTimeout(() => resolve(false), 5000);
      }),
  );
  assert.ok(restored);
  await click("journal");
  await click("tab/album");
  assert.ok(await page.locator(".sketchimage").count());
  assert.deepEqual(errors, []);
  console.log(
    "Verified all 18 world doors and interiors, typed conditional dialogue, retained draft on rotation, tracing glass, captured sketch, measured frames, and WebGL restoration.",
  );
} finally {
  await browser.close();
}
