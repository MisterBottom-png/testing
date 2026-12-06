import test from "node:test";
import assert from "node:assert/strict";
import {
  apply,
  advance,
  fresh,
  travel,
  residentPlace,
  day,
  fact,
  available,
} from "../src/sim.ts";
import { cast, tr } from "../src/content.ts";
import { patterns, dilemmas } from "../src/internal/patterns.ts";
import {
  visible,
  normalizedAnswer,
  wordAnswer,
  caseBalances,
  caseTotals,
} from "../src/reconstruction.ts";
import { parseSave, load, save, slotKey } from "../src/storage.ts";
import { decode, prepare } from "../server/providers.mjs";
test("scheduled market phases and single assignments survive detours and restore", () => {
  let s = fresh();
  travel(s, "market");
  s = apply(apply(s, { k: "sit" }), { k: "room" });
  for (const n of [12, 12, 18, 18]) {
    advance(s, n);
    const restored = parseSave(JSON.stringify(s));
    for (const c of cast)
      assert.equal(residentPlace(s, c.id), residentPlace(restored, c.id));
    assert.equal(restored.flags.room, "yes");
  }
  assert.equal(s.time, 1095);
  const gone = structuredClone(s);
  travel(gone, "inn", true);
  travel(gone, "market");
  assert.equal(gone.flags.room, "yes");
  assert.equal(gone.money, 8);
  for (const weather of ["dry", "wind"]) {
    s.weather = weather;
    assert.ok(!available(s).includes("pole"));
  }
});
test("view reconstruction, balances and equivalent words distinguish methods", () => {
  assert.deepEqual(
    [0, 1, 2].map((n) => visible(0, n)),
    [false, true, false],
  );
  assert.deepEqual(
    [0, 1, 2].map((n) => visible(1, n)),
    [false, true, false],
  );
  assert.equal(visible(0, 0, true), true);
  for (const [i, p] of patterns.entries()) {
    assert.ok(dilemmas[i].every((t) => t.split("|").length === 3));
    if (p.method === 2)
      assert.equal(
        p.answer.reduce((a, j) => a + caseBalances[i][j], 0),
        caseTotals[i],
      );
    let s = fresh();
    const id = "offer-" + i;
    s.offers.push({
      id,
      p: i,
      day: 1,
      cause: "fixture",
      status: "open",
      proof: false,
      route: 0,
    });
    assert.equal(
      apply(s, { k: "deduce", v: id + ":" + p.answer.join(",") }),
      s,
    );
    travel(s, "hall", true);
    s = apply(s, { k: "case", v: id, n: 3 });
    s = apply(s, {
      k: "deduce",
      v: id + ":" + normalizedAnswer(i, p.answer).join(","),
    });
    assert.equal(s.offers[0].proof, true);
    s = apply(s, { k: "case", v: id, n: 4 });
    assert.equal(s.offers[0].decision, dilemmas[i][0]);
    assert.equal(s.flags["invited" + p.place], "yes");
  }
  for (const word of ["previous", "предыдущий", "eelmine"])
    assert.equal(wordAnswer(5, word), 1);
});
test("private inspection expires, repeated refused bids cost nothing, debts settle once", () => {
  let s = fresh();
  travel(s, "mill", true);
  fact(s, "voice");
  s = apply(s, { k: "bluff" });
  s = apply(s, { k: "pay" });
  assert.equal(s.money, 8);
  assert.ok(!available(s).includes("pay"));
  s = fresh();
  travel(s, "mill", true);
  fact(s, "voice");
  s = apply(s, { k: "pay" });
  advance(s, 11);
  assert.ok(!available(s).includes("search"));
  assert.ok(available(s).includes("open"));
  s = apply(s, { k: "favour" });
  s = apply(s, { k: "search" });
  s = apply(s, { k: "pocket" });
  travel(s, "hall", true);
  s = apply(s, { k: "entrusted" });
  assert.equal(s.entrusted, 6);
  assert.equal(s.people.householdDebt, 1);
  s = apply(s, { k: "repay" });
  assert.equal(s.people.householdDebt, 0);
  assert.equal(apply(s, { k: "repay" }), s);
});
test("signed household access and stable save recovery", () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
  };
  let s = fresh();
  save("unit", s);
  const original = s.uid;
  travel(s, "inn", true);
  s = apply(s, { k: "booth" });
  save("unit", s);
  store.set(slotKey("unit"), "{truncated");
  assert.equal(load("unit").uid, original);
  assert.equal(load("unit").money, 8);
  assert.throws(() =>
    parseSave(JSON.stringify({ ...s, sketches: ["unknown/1/rain"] })),
  );
  delete globalThis.localStorage;
});
test("conditional decision and constrained consequential line remain independent", () => {
  const s = fresh();
  travel(s, "mill", true);
  fact(s, "voice");
  const talking = apply(s, { k: "talk", n: 1 });
  for (const reaction of ["verify", "refuse", "witness"]) {
    const next = apply(talking, { k: "reaction", v: reaction });
    assert.equal(next.money, 8);
    assert.equal(next.flags.termsReaction, reaction);
  }
  // The old single-case contracts are gone: the gateway refuses them before any reservation.
  const old = { intent: "reaction", reaction: "verify", person: 1, lang: "en" };
  assert.throws(() => prepare("dialogue", old, {}, {}));
  assert.throws(() =>
    prepare(
      "decision",
      { person: 1, intent: "conditional", witness: true },
      {},
      {},
    ),
  );
  const packet = JSON.stringify({ line: "Stay here.", variant: 0 });
  assert.throws(() =>
    decode(
      "dialogue",
      { choices: [{ message: { content: packet } }] },
      old,
      {},
    ),
  );
});
