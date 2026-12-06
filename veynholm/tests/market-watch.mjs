import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { fresh, travel, apply } from "../src/sim.ts";
const base = process.env.TEST_URL || "http://127.0.0.1:3000",
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: [
      "--no-sandbox",
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      "--disable-dev-shm-usage",
    ],
  });
const page = await browser.newPage({ viewport: { width: 480, height: 320 } }),
  calls = [],
  samples = [];
page.on("request", (r) => {
  if (/\/api\/(decision|dialogue|speech)$/.test(r.url())) calls.push(r.url());
});
try {
  let s = fresh(308);
  travel(s, "market");
  const checkpointReplay = process.env.MARKET_RELOAD_CHECK === "1";
  if (checkpointReplay) s.time = 1094;
  s = apply(apply(s, { k: "sit" }), { k: "room" });
  await page.goto(base);
  await page.evaluate((s) => {
    localStorage.setItem("veynholm.v3.auto", JSON.stringify(s));
    localStorage.setItem(
      "vey.settings",
      JSON.stringify({ low: true, reduced: true, muted: true, offline: true, travelAny: true }),
    );
  }, s);
  await page.reload();
  await page.locator('[data-a="continue"]').click();
  await page.locator(".scene canvas").waitFor({ timeout: 30000 });
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.context().setOffline(true);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  const start = Date.now();
  for (let i = 0; i < 80; i++) {
    await page.waitForTimeout(10000);
    const t = await page.evaluate(
      () => JSON.parse(localStorage.getItem("veynholm.v3.auto")).time,
    );
    samples.push({ seconds: Math.round((Date.now() - start) / 1000), town: t });
    if (t >= 1095) break;
  }
  assert.ok(samples.at(-1).town >= 1095);
  assert.deepEqual(calls, []);
  await page.locator('[data-a="context"]').click();
  await page
    .getByText("A dry strip of cobbles marks the cart’s place.", {
      exact: false,
    })
    .waitFor();
  writeFileSync(
    checkpointReplay
      ? "/tmp/veynholm-market-edge.json"
      : "docs/market-watch.json",
    JSON.stringify(
      {
        seconds: samples.at(-1).seconds,
        screen: "offline, muted, low graphics",
        paidRequests: calls.length,
        samples,
      },
      null,
      2,
    ),
  );
  await page.reload();
  await page.locator('[data-a="continue"]').click();
  await page.locator(".scene canvas").waitFor();
  const end = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("veynholm.v3.auto")),
  );
  assert.equal(end.flags.room, "yes");
  assert.equal(end.money, 8);
  assert.equal(end.offers.length, 0);
  writeFileSync(
    checkpointReplay
      ? "/tmp/veynholm-market-edge.json"
      : "docs/market-watch.json",
    JSON.stringify(
      {
        seconds: samples.at(-1).seconds,
        screen:
          "480 × 320 emulated Chromium, muted, low graphics, reduced motion, offline",
        paidRequests: calls.length,
        samples,
      },
      null,
      2,
    ),
  );
  console.log(
    "Full rainy market watch passed: elapsed seconds",
    samples.at(-1).seconds,
  );
} finally {
  await browser.close();
}
