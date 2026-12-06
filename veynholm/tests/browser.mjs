import { chromium } from "playwright";
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--disable-dev-shm-usage",
  ],
});
const base = process.env.TEST_URL || "http://127.0.0.1:3000",
  context = await browser.newContext({
    viewport: { width: 1100, height: 730 },
  }),
  page = await context.newPage();
const errors = [],
  pay = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("request", (r) => {
  if (/\/api\/(decision|dialogue|speech)$/.test(r.url())) pay.push(r.url());
});
const el = (k) => page.locator('[data-a="' + k + '"]').last(),
  click = async (k) => {
    try {
      await el(k).click({ timeout: 8000 });
    } catch (e) {
      if (process.env.DEBUG_HUD) {
        const D = (process.env.DEBUG_DIR || tmpdir()) + "/";
        console.log("DEBUG click", k, String(e.message).slice(0, 1500));
        console.log("DEBUG log", JSON.stringify(await page.evaluate(() => [window.hudLog?.slice(-30), document.querySelectorAll(".layer").length, document.querySelector(".layer h2")?.textContent, document.activeElement?.outerHTML?.slice(0,200)])));
        writeFileSync(D + "hudstate.json", JSON.stringify(await state()));
        await page.screenshot({ path: D + "hudfail.png" });
      }
      throw e;
    }
  },
  back = () => click("back");
const top = async () => {
  for (let i = 0; i < 8 && (await page.locator(".layer").count()); i++)
    await back();
};
const route = async (dest) => {
  await top();
  await click("map");
  await click("route/" + dest);
  await click("walk/" + dest);
  if (await el("enter").count()) await click("enter");
};
const read = async (id) => {
  await click("do/read:" + id);
  await back();
};
// Pin two journal entries, name the theory, then reopen the place panel.
const theories = {
  orenB: ["repair", "voice", "An old promise"],
  feesP: ["books", "burial", "One payment"],
  synthesis: ["primer", "voice", "Written while he lived"],
};
const take = async (k) => {
  if (theories[k]) {
    const [a, b, name] = theories[k];
    await top();
    await click("journal");
    await click("tab/theories");
    await page.selectOption("#pinA", a);
    await page.selectOption("#pinB", b);
    await page.fill("#theoryname", name);
    await click("link");
    await top();
    await click("context");
  }
  await click("do/" + k);
  if (theories[k]) {
    const i = (await state()).links.findIndex((l) => l.name === theories[k][2]);
    await click("argue/" + i);
  }
  if (await el("yes").count()) await click("yes");
  if (
    (await page.locator(".layer .locintro").count()) &&
    !(await page.locator(".layer .choices").count())
  )
    await back();
};
const state = () =>
  page.evaluate(() => JSON.parse(localStorage.getItem("veynholm.v3.auto")));
try {
  await page.goto(base);
  // This test checks the whole story through the panels, so map travel may go anywhere.
  await page.evaluate(() =>
    localStorage.setItem("vey.settings", JSON.stringify({ travelAny: true })),
  );
  await page.reload();
  await page.locator("h1").waitFor();
  await page.screenshot({ path: "docs/screenshots/title.jpg", quality: 90 });
  await click("new");
  await page.locator(".scene canvas").waitFor({ timeout: 25000 });
  // New game asks once about sound; answer "no" to keep the run silent.
  await el("back").waitFor({ timeout: 10000 });
  assert.match(await page.locator(".layer").innerText(), /sound/i);
  await click("back");
  await page.waitForTimeout(500);
  await page.screenshot({ path: "docs/screenshots/gate.jpg", quality: 90 });
  // Walk to the lodge with keyboard input. Read the persisted position after each
  // segment so slow software rendering cannot turn this into a timed guessing test.
  for (let i = 0; i < 35; i++) {
    await page.keyboard.down("a");
    await page.waitForTimeout(500);
    await page.keyboard.up("a");
    await page.evaluate(() => window.dispatchEvent(new Event("blur")));
    if ((await state()).x <= -5.8) break;
  }
  for (let i = 0; i < 25; i++) {
    await page.keyboard.down("w");
    await page.waitForTimeout(420);
    await page.keyboard.up("w");
    await page.evaluate(() => window.dispatchEvent(new Event("blur")));
    if ((await state()).z <= 65.6) break;
  }
  await page.keyboard.press("e");
  await page.locator(".layer").waitFor();
  if (await el("enter").count()) await click("enter");
  assert.equal((await state()).place, "keeper");
  assert.equal((await state()).inside, true);
  console.log(
    "Walked from the gate to the lodge and opened the world door with E.",
  );
  await route("mortuary");
  await take("alone");
  await click("do/turn");
  await back();
  await take("discreet");
  await route("mill");
  await take("open");
  await take("search");
  await take("count");
  await route("hall");
  await read("burial");
  await read("wage");
  await read("repair");
  await take("accuse");
  await take("correct");
  await take("orenB");
  await read("books");
  await take("feesP");
  await read("oath");
  await route("lodgings");
  await read("primer");
  await take("synthesis");
  await route("hall");
  await take("endP");
  await top();
  await click("time");
  await click("wait/1440");
  await click("yes");
  await route("market");
  await take("aftermath");
  let s = await state();
  assert.equal(s.flags.after, "yes");
  assert.equal(s.flags.finale, "endP");
  assert.equal(s.money, 8);
  assert.equal(s.flags.familyMemory, "yes");
  if (process.env.DEBUG_HUD) {
    writeFileSync((process.env.DEBUG_DIR || tmpdir()) + "/hudstate0.json", JSON.stringify(await state()));
    await page.evaluate(() => {
      const t0 = performance.now();
      window.hudLog = [];
      new MutationObserver((ms) => {
        for (const m of ms)
          window.hudLog.push([Math.round(performance.now() - t0), m.target.className || m.target.tagName, m.addedNodes.length, m.removedNodes.length, document.querySelector(".layer h2")?.textContent || ""].join(" "));
      }).observe(document.querySelector("#app") || document.body, { childList: true, subtree: true });
    });
  }
  await top();
  await click("journal");
  await click("tab/theories");
  await page.selectOption("#pinA", "burial");
  await page.selectOption("#pinB", "wage");
  // Without a name, nothing is saved.
  await click("link");
  assert.equal((await state()).links.length, 3);
  await page.fill("#theoryname", "Wages after the burial");
  await click("link");
  assert.equal((await state()).links.length, 4);
  assert.equal((await state()).links[3].name, "Wages after the burial");
  await click("tab/notes");
  await page.fill("#notes", "A private observation.");
  await click("notesave");
  await top();
  await click("pause");
  await click("saves");
  await click("save/1");
  assert.ok(await page.evaluate(() => localStorage.getItem("veynholm.v3.1")));
  await top();
  await click("pause");
  await click("settings");
  await click("language");
  await page.selectOption('[data-pref="lang"]', "et");
  assert.equal(await page.locator("html").getAttribute("lang"), "et");
  await page.selectOption('[data-pref="lang"]', "ru");
  assert.equal(await page.locator("html").getAttribute("lang"), "ru");
  await page.selectOption('[data-pref="lang"]', "en");
  await top();
  const second = await context.newPage();
  await second.goto(base);
  await second.locator('[data-a="continue"]').click();
  await second
    .getByText("This manuscript is open in another tab.", { exact: false })
    .waitFor();
  await second.close();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await click("continue");
  await page.locator(".scene canvas").waitFor();
  assert.equal((await state()).notes, "A private observation.");
  await click("journal");
  await click("tab/records");
  await click("record/letter");
  await page.screenshot({ path: "docs/screenshots/journal.jpg", quality: 86 });
  await top();
  await context.setOffline(false);
  await click("pause");
  await click("home");
  for (const [id, width, height] of [
    ["phone", 390, 844],
    ["landscape", 844, 390],
    ["tablet", 800, 1024],
    ["dex", 1600, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.screenshot({
      path: "docs/screenshots/" + id + ".jpg",
      quality: 84,
    });
    const b = await el("new").boundingBox();
    assert.ok(b.y >= 0 && b.y + b.height <= height);
    await click("access");
    const scroll = await page
      .locator(".sheet")
      .evaluate((e) => e.scrollWidth - e.clientWidth);
    assert.ok(scroll <= 3);
    await back();
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(pay, []);
  console.log(
    "Production UI verified: free campaign, correction, aftermath, journal, locale switch, two-tab exclusion, saves, offline reload and four responsive layouts. No paid calls.",
  );
} finally {
  await browser.close();
}
