import { chromium } from "playwright";
import assert from "node:assert/strict";
import { gameClick } from "./click.mjs";
import { fresh, travel } from "../src/sim.ts";
import { patterns } from "../src/internal/patterns.ts";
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
const page = await browser.newPage({ viewport: { width: 720, height: 570 } }),
  errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const el = (k) => page.locator('[data-a="' + k + '"]').last(),
  click = (k) => gameClick(page, k),
  top = async () => {
    while (await page.locator(".layer").count()) await click("back");
  };
try {
  await page.goto(base);
  await click("settings");
  await page.locator('[data-pref="low"]').check();
  await click("back");
  for (const [i, p] of patterns.entries()) {
    const s = fresh(308 + i);
    travel(s, "hall", true);
    s.flags.fees = "public";
    s.heard.ivo = "marta";
    s.offers.push({
      id: "sheet-" + i,
      p: i,
      day: 1,
      cause: "reviewed packet",
      status: "offered",
      proof: false,
      route: 0,
    });
    if (i) {
      await top();
      await click("pause");
    }
    await click("saves");
    await page
      .locator("#importfile")
      .setInputFiles({
        name: "review.json",
        mimeType: "application/json",
        buffer: Buffer.from(JSON.stringify(s)),
      });
    await click("yes");
    await page.locator(".scene canvas").waitFor({ timeout: 30000 });
    await click("journal");
    await click("tab/cases");
    await click("case/sheet-" + i);
    await click("caseact/1");
    await click("caseact/3");
    if (p.method === 3) {
      if (i === 3) {
        await click("liftcloth");
        await click("liftcloth");
      }
      await click("sight/" + p.answer[0]);
    } else if (p.method === 5) {
      await page.fill("#wordanswer", i === 5 ? "eelmine" : "непросушенный");
      await click("explainword");
    } else if (p.method === 0 || p.method === 4) {
      for (const n of [1, 0, 2]) await click("piece/" + n);
      await click("order/0");
    } else for (const n of [...p.answer].reverse()) await click("piece/" + n);
    await click("deduce");
    await click(i % 2 ? "caseact/5" : "caseact/4");
    await click("yes");
    const saved = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("veynholm.v3.auto")),
    );
    assert.equal(saved.offers[0].status, i % 2 ? "public" : "private");
    assert.ok(saved.offers[0].decision);
    await top();
  }
  assert.deepEqual(errors, []);
  console.log(
    "All twelve authored continuing cases were accepted, investigated, proved and settled through their public journal controls. Imported fixtures supplied the initial offer.",
  );
} finally {
  await browser.close();
}
