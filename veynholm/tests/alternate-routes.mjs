import { chromium } from "playwright";
import assert from "node:assert/strict";
import { gameClick } from "./click.mjs";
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
      click = (k) => gameClick(p, k, 10000),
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
    // Pin two journal entries, name the theory, then open the place panel again.
    const theory = async (a, b, name) => {
      await top();
      await click("journal");
      await click("tab/theories");
      await p.selectOption("#pinA", a);
      await p.selectOption("#pinB", b);
      await p.fill("#theoryname", name);
      await click("link");
      await top();
      await click("context");
    };
    const doAct = async (k, theoryName) => {
      await click("do/" + k);
      if (theoryName) {
        const i = (await state()).links.findIndex((l) => l.name === theoryName);
        await click("argue/" + i);
      }
      if (await el("yes").count()) await click("yes");
      if (
        (await p.locator(".layer .locintro").count()) &&
        !(await p.locator(".layer .choices").count())
      )
        await click("back");
    };
    await p.goto(base);
    // This run checks story routes through the panels, so map travel may go anywhere.
    await p.evaluate(() =>
      localStorage.setItem("vey.settings", JSON.stringify({ travelAny: true })),
    );
    await p.reload();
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
    if (mill === "pay") {
      // A flawed conclusion the evidence does not rule out: it closes the stage,
      // and the belief is kept apart from the town record.
      await read("wage");
      await theory("wage", "burial", "Wages after the burial");
      await doAct("orenB", "Wages after the burial");
    } else {
      await theory("repair", "voice", "An old promise");
      await doAct("orenB", "An old promise");
    }
    await read("books");
    await theory("books", "burial", "One payment");
    await doAct(ending === "endP" ? "feesP" : "feesQ", "One payment");
    await go("lodgings");
    await read("primer");
    await theory("primer", "voice", "Written while he lived");
    await doAct("synthesis", "Written while he lived");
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
    assert.equal(snapshot.flags.belieforen, mill === "pay" ? "family" : "old");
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
