import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--disable-dev-shm-usage",
  ],
});
const base = process.env.TEST_URL || "http://127.0.0.1:3000";
try {
  for (const [lang, mill, ending] of [
    ["ru", "bluff", "endQ"],
    ["et", "pay", "endS"],
    ["en", "favour", "endP"],
  ]) {
    const ctx = await browser.newContext({
        viewport: { width: 720, height: 570 },
      }),
      p = await ctx.newPage(),
      errs = [];
    p.on("pageerror", (err) => errs.push(err.message));
    const el = (k) => p.locator('[data-a="' + k + '"]').last(),
      click = (k) => el(k).click({ timeout: 10000 }),
      top = async () => {
        while (await p.locator(".layer").count()) await click("back");
      },
      state = () =>
        p.evaluate(() => JSON.parse(localStorage.getItem("veynholm.v3.auto")));
    const go = async (where) => {
      await top();
      await click("map");
      await click("route/" + where);
      await click("walk/" + where);
      if (await el("enter").count()) await click("enter");
    };
    const read = async (key) => {
      await click("do/read:" + key);
      await click("back");
    };
    const doAct = async (k, proof, reason) => {
      await click("do/" + k);
      if (proof) {
        await click("evidencearg/" + proof);
        await click("argue/" + reason);
      }
      if (await el("yes").count()) await click("yes");
      if (
        (await p.locator(".layer .locintro").count()) &&
        !(await p.locator(".layer .choices").count())
      )
        await click("back");
    };
    await p.goto(base);
    await click("language");
    await p.selectOption('[data-pref="lang"]', lang);
    await click("back");
    await click("settings");
    await p.locator('[data-pref="low"]').check();
    await click("back");
    await click("new");
    await p.locator(".scene canvas").waitFor({ timeout: 30000 });
    if (await p.locator('.layer [data-a="back"]').count()) await click("back");
    await go("mortuary");
    await doAct(mill === "pay" ? "alone" : "stay");
    await click("do/turn");
    await click("back");
    await doAct("discreet");
    await go("mill");
    await doAct(mill);
    if (mill === "bluff") await doAct("confirmbluff");
    await doAct("search");
    await doAct(mill === "pay" ? "seal" : "count");
    await go("hall");
    if (mill === "favour") await doAct("deliver");
    await read("burial");
    await read("repair");
    await doAct("orenB", "repair", "house");
    await read("books");
    await doAct(ending === "endP" ? "feesP" : "feesQ", "books", "one");
    await go("lodgings");
    await read("primer");
    await doAct("synthesis", "primer", "prior");
    await go("hall");
    await doAct(ending);
    await top();
    await click("time");
    await click("wait/1440");
    await click("yes");
    await go("market");
    await doAct("aftermath");
    const [place, action] = {
      endP: ["hall", "witnessCopy"],
      endQ: ["widow", "familyRead"],
      endS: ["cathedral", "twoKeys"],
    }[ending];
    await go(place);
    await doAct(action);
    if (ending === "endS") await doAct("consultArchive");
    const snapshot = await state();
    assert.equal(snapshot.flags.finale, ending);
    assert.ok(snapshot.flags.afterDuty);
    assert.equal(
      snapshot.money,
      mill === "pay" ? 6 : ending === "endP" ? 11 : 8,
    );
    assert.deepEqual(errs, []);
    await ctx.close();
    console.log(lang, "production alternative and its next-day duty passed.");
  }
} finally {
  await browser.close();
}
