import test from "node:test";
import assert from "node:assert/strict";
import { fresh, apply, travel, available, has, residentPlace } from "../src/sim.ts";
import { sites } from "../src/content.ts";
import { parseSave } from "../src/storage.ts";
const act = (s, k, v, n) => {
  const a = apply(s, { k, v, n });
  assert.notEqual(s, a, "legal action " + k);
  return a;
};
const goto = (s, p) => act(s, "travel", p, sites.some((q) => q.id === p) ? 1 : 0);
function toHall() {
  let s = fresh(81);
  s = goto(s, "mortuary");
  s = act(s, "stay");
  s = act(s, "turn");
  s = goto(s, "mill");
  s = act(s, "open");
  s = act(s, "search");
  s = act(s, "count");
  s = goto(s, "hall");
  for (const r of ["burial", "wage", "repair"]) s = act(s, "read:" + r);
  return s;
}
test("with every record read and nothing linked, the hall offers no readings", () => {
  const s = toHall();
  assert.ok(!available(s).includes("orenH"));
  assert.ok(!available(s).includes("orenB"));
  // A pair without a name is not a theory yet.
  const t = act(s, "link", "repair/voice/supports");
  assert.ok(!available(t).includes("orenB"));
  const named = act(t, "nametheory", "Old debt", 0);
  assert.ok(available(named).includes("orenB"));
});
test("a theory put to Ivo privately keeps his reply and costs two minutes", () => {
  let s = toHall();
  s = act(s, "link", "wage/burial/conflicts");
  s = act(s, "nametheory", "Wages after the burial", 0);
  s = goto(s, "cathedral");
  s.time = Math.floor(s.time / 1440) * 1440 + 900;
  assert.equal(residentPlace(s, 4), "cathedral");
  s.flags.privacy = "cathedral";
  const before = s.time;
  const t = act(s, "asktheory", "4", 0);
  assert.equal(t.links[0].replies.length, 1);
  assert.equal(t.links[0].replies[0].p, 4);
  assert.ok(t.links[0].replies[0].l.length > 10);
  assert.equal(t.time, before + 2);
  // Dropping the theory never changes evidence.
  const dropped = act(t, "unlink", undefined, 0);
  assert.deepEqual(dropped.facts, t.facts);
});
test("a wrong public claim reaches the household next morning; correction restores the counter", () => {
  let s = toHall();
  assert.ok(available(s).includes("copy"));
  s = act(s, "accuse");
  assert.ok(!available(s).includes("copy"));
  assert.ok(!s.flags.familyMemory);
  // Persisting without a new fact gets the same answer each time.
  s = act(s, "persist");
  assert.ok(available(s).includes("persist"));
  s = act(s, "wait", undefined, 1440);
  assert.equal(s.flags.familyMemory, "yes");
  assert.equal(s.flags.privateOnly, "yes");
  s = act(s, "correct");
  assert.ok(available(s).includes("copy"));
  assert.equal(s.flags.familyMemory, "yes");
});
test("a closed stage keeps the player's belief apart from the town record", () => {
  let s = toHall();
  s = act(s, "link", "repair/voice/may");
  s = act(s, "nametheory", "An old promise", 0);
  s = act(s, "finding", "oren", 0);
  assert.equal(s.flags.belieforen, "old");
  s = act(s, "orenB");
  assert.equal(s.flags.oren, "orenB");
});
test("a version 4 save still loads and continues", () => {
  const s = toHall();
  const old = JSON.parse(JSON.stringify({ ...s, version: 4 }));
  old.links = [{ a: "wage", b: "burial", kind: "supports" }];
  const v = parseSave(JSON.stringify(old));
  assert.equal(v.version, 5);
  assert.equal(v.links[0].name, undefined);
  const t = act(v, "nametheory", "Later", 0);
  assert.equal(t.links[0].name, "Later");
});
