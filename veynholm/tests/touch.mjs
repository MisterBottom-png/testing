// Plays the opening on a phone with touch only: taps on people, objects and the
// door, and the on-screen stick for walking. It never opens the "Look around"
// panel or the town map. ?debug is used only to find where things are on
// screen, so the taps land on them; every action goes through real touches.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { sites, doorPoint } from "../src/content.ts";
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
    viewport: { width: 400, height: 800 },
    hasTouch: true,
    isMobile: true,
  }),
  page = await context.newPage(),
  cdp = await context.newCDPSession(page);
const errors = [],
  forbidden = [];
page.on("pageerror", (e) => errors.push(e.message));
const state = () =>
  page.evaluate(() => JSON.parse(localStorage.getItem("veynholm.v3.auto")));
const live = () =>
  page.evaluate(() => {
    const s = window.veyWorld.state;
    return { x: s.x, z: s.z, yaw: s.yaw, place: s.place, inside: s.inside };
  });
const el = (k) => page.locator('[data-a="' + k + '"]').last();
// Buttons are pressed with a tap. The context panel and the map are off limits.
const tap = async (k) => {
  if (k === "context" || k === "map" || k.startsWith("route/"))
    forbidden.push(k);
  await el(k).tap({ timeout: 10000 });
};
const touch = (type, x, y) =>
  cdp.send("Input.dispatchTouchEvent", {
    type,
    touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }],
  });
/** Screen point of a world position, or null when it is behind or off screen. */
const screenOf = (p) =>
  page.evaluate(([x, y, z]) => {
    const w = window.veyWorld,
      v = w.camera.position.clone().set(x, y, z).project(w.camera),
      r = w.host.getBoundingClientRect();
    if (v.z > 1 || v.z < -1 || Math.abs(v.x) > 0.95 || Math.abs(v.y) > 0.95)
      return null;
    return {
      x: r.left + ((v.x + 1) / 2) * r.width,
      y: r.top + ((1 - v.y) / 2) * r.height,
    };
  }, p);
/** A short tap on the scene at a world position. */
async function tapWorld(p) {
  const q = await screenOf(p);
  assert.ok(q, "target on screen");
  await touch("touchStart", q.x, q.y);
  await page.waitForTimeout(60);
  await touch("touchEnd", q.x, q.y);
  await page.waitForTimeout(400);
}
/** Turns the view with a one-finger drag until the position is near the middle. */
async function face(p) {
  for (let i = 0; i < 12; i++) {
    const s = await live(),
      want = Math.atan2(-(p[0] - s.x), -(p[2] - s.z));
    let d = want - s.yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    if (Math.abs(d) < 0.12) return;
    const px = Math.max(-140, Math.min(140, -d * 160));
    await touch("touchStart", 200, 420);
    for (let k = 1; k <= 6; k++) {
      await page.waitForTimeout(25);
      await touch("touchMove", 200 + (px * k) / 6, 420);
    }
    await touch("touchEnd", 200 + px, 420);
    await page.waitForTimeout(150);
  }
}
/** Walks with the on-screen stick until within `near` metres of (x, z). */
async function walkTo(x, z, near = 0.8) {
  const box = await page.locator(".joystick").boundingBox(),
    cx = box.x + box.width / 2,
    cy = box.y + box.height / 2;
  for (let i = 0; i < 80; i++) {
    const s = await live(),
      wx = x - s.x,
      wz = z - s.z,
      dist = Math.hypot(wx, wz);
    if (dist < near) return true;
    // World direction to stick direction, relative to where the camera faces.
    const mz = -(Math.sin(s.yaw) * wx + Math.cos(s.yaw) * wz) / dist,
      mx = (Math.cos(s.yaw) * wx - Math.sin(s.yaw) * wz) / dist;
    await touch("touchStart", cx, cy);
    await touch("touchMove", cx + mx * 36, cy - mz * 36);
    await page.waitForTimeout(Math.min(900, 150 + dist * 250));
    await touch("touchEnd", cx + mx * 36, cy - mz * 36);
  }
  return false;
}
const targetPos = (id) =>
  page.evaluate((id) => {
    const t = window.veyTargets.find((t) => t.id === id);
    if (!t) return null;
    if (!t.obj) return t.pos;
    const v = t.obj.getWorldPosition(window.veyWorld.camera.position.clone());
    return [v.x, v.y, v.z];
  }, id);
const personPos = (id) =>
  page.evaluate((id) => {
    const g = window.veyWorld.actors[id].g;
    return [g.position.x, 1.35 * g.scale.y, g.position.z];
  }, id);
try {
  await page.goto(base + "/?debug");
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem("vey.settings", JSON.stringify({ low: true }));
  });
  await page.reload();
  await page.locator("h1").waitFor();
  await tap("new");
  await page.locator(".scene canvas").waitFor({ timeout: 30000 });
  // The sound question: "no" keeps the run silent.
  await el("back").waitFor({ timeout: 15000 });
  await tap("back");
  await page.waitForTimeout(800);

  // Leena waits at the gate. Walk close with the stick, then tap her.
  const leena = await personPos(5);
  await walkTo(leena[0], leena[2], 2.4);
  await face(leena);
  await tapWorld(leena);
  await page.locator(".layer").waitFor({ timeout: 10000 });
  assert.ok((await page.locator(".dialogue, .layer").innerText()).length > 0);
  await page.screenshot({ path: "docs/screenshots/fixplan/touch-leena.jpg", quality: 85 });
  while (await page.locator(".layer").count()) await tap("back");
  console.log("Talked to Leena with a tap.");

  // The painted hand on the gate: one tap invites her along.
  const hand = await targetPos("gate:hand");
  assert.ok(hand, "gate hand registered");
  await walkTo(hand[0] - 1.4, hand[2], 0.7);
  await face(hand);
  await tapWorld(hand);
  await page.waitForTimeout(800);
  let s = await state();
  assert.equal(s.flags.leena, "yes");
  assert.equal(s.place, "mortuary");
  console.log("Invited Leena with a tap on the gate.");

  // Step back from the mortuary with the stick, then walk up and tap the door.
  const b = sites.find((x) => x.id === "mortuary"),
    out = doorPoint(b, 3.5),
    step = doorPoint(b, 1.6),
    wall = doorPoint(b, 0);
  assert.ok(await walkTo(out.x, out.z, 0.6), "walked away with the stick");
  assert.ok(await walkTo(step.x, step.z, 0.5), "walked back with the stick");
  await face([wall.x, 1.4, wall.z]);
  // Marta may stand in the doorway: tap the door on the side away from her.
  const marta = await personPos(0),
    side = Math.sign(wall.z - marta[2]) || 1;
  await tapWorld([wall.x, 1.6, wall.z + side * 0.4]);
  if (await el("enter").count()) await tap("enter");
  // Entering builds the room: wait for it rather than a fixed time.
  await page
    .waitForFunction(() => window.veyWorld.state.inside, null, { timeout: 6000 })
    .catch(() => {});
  assert.equal((await live()).inside, true);
  console.log("Opened the mortuary door with a tap.");

  // The curtain gives two choices; take "alone" from the sheet it opens.
  const curtain = await targetPos("mortuary:curtain");
  assert.ok(curtain, "curtain registered");
  await walkTo(curtain[0], curtain[2], 1.9);
  await face(curtain);
  await tapWorld(curtain);
  // With two choices open the tap shows a sheet; with one, it acts at once.
  if (await el("do/alone").count()) await tap("do/alone");
  await page.waitForTimeout(500);
  while (await page.locator(".layer").count()) await tap("back");
  assert.equal((await state()).flags.curtain, "alone");
  console.log("Drew the curtain with a tap.");

  // The tally has one action, so a tap does it.
  const tally = await targetPos("mortuary:tally");
  assert.ok(tally, "tally registered");
  await walkTo(tally[0], tally[2], 1.9);
  await face(tally);
  await tapWorld(tally);
  await page.waitForTimeout(800);
  s = await state();
  assert.ok(s.facts.some((f) => f.id === "tally"), "the tally is turned");
  await page.screenshot({ path: "docs/screenshots/fixplan/touch-tally.jpg", quality: 85 });
  while (await page.locator(".layer").count()) await tap("back");
  console.log("Turned the tally with a tap.");

  assert.deepEqual(forbidden, []);
  assert.deepEqual(errors, []);
  console.log("Touch opening passed with taps and the stick only.");
} catch (e) {
  await page.screenshot({ path: "docs/screenshots/fixplan/touch-fail.jpg" });
  console.log("errors:", errors);
  throw e;
} finally {
  await browser.close();
}
