import test from "node:test";
import { writeFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import {
  fresh,
  apply,
  advance,
  fact,
  travel,
  residentPlace,
  available,
  accessible,
  day,
  has,
} from "../src/sim.ts";
import { sites, town, cast, tr, confession } from "../src/content.ts";
import { records } from "../src/internal/records.ts";
import { patterns } from "../src/internal/patterns.ts";
import { parseSave } from "../src/storage.ts";
import { localIntent } from "../src/words.ts";
const action = (s, k, v, n) => {
  const a = apply(s, { k, v, n });
  assert.notEqual(s, a, "legal action " + k);
  return a;
};
const goto = (s, p) =>
  action(s, "travel", p, sites.some((q) => q.id === p) ? 1 : 0);
function opening(presence = "stay", seed = 81) {
  let s = fresh(seed);
  s = goto(s, "mortuary");
  s = action(s, presence);
  return action(s, "turn");
}
/** Pin two entries, name the theory, and argue from it at a hearing. */
function argue(s, stage, a, b, name = "My reading") {
  s = action(s, "link", a + "/" + b + "/supports");
  const n = s.links.findIndex((l) => l.a === a && l.b === b);
  s = action(s, "nametheory", name, n);
  return action(s, "finding", stage, n);
}
function run(route, ending) {
  let s = opening();
  s = goto(s, "mill");
  s = action(s, route);
  if (route === "bluff") s = action(s, "confirmbluff");
  s = action(s, "search");
  s = action(s, "count");
  s = goto(s, "hall");
  s = action(s, "read:burial");
  s = action(s, "read:repair");
  s = argue(s, "oren", "repair", "voice");
  s = action(s, "orenB");
  s = action(s, "read:books");
  s = argue(s, "fees", "books", "burial");
  s = action(s, ending === "endP" ? "feesP" : "feesQ");
  s = action(s, "read:oath");
  s = goto(s, "lodgings");
  s = action(s, "read:primer");
  s = argue(s, "memory", "primer", "voice");
  s = action(s, "synthesis");
  s = goto(s, "hall");
  s = action(s, ending);
  s = action(s, "wait", undefined, 1440);
  s = goto(s, "market");
  return action(s, "aftermath");
}
test("four inspections, three social resolutions and next-day outcomes", () => {
  for (const r of ["open", "bluff", "pay", "favour"])
    for (const e of ["endP", "endQ", "endS"]) {
      const s = run(r, e);
      assert.equal(s.flags.finale, e);
      assert.equal(s.flags.after, "yes");
      assert.equal(s.money, r === "pay" ? 6 : 8);
      assert.ok(has(s, "voice"));
      assert.ok(s.chain.length >= 3);
      assert.deepEqual(parseSave(JSON.stringify(s)), s);
    }
});
test("firsthand custody and a late public inventory remain different observations", () => {
  let s = opening("alone");
  s = action(s, "wait", undefined, 1440);
  assert.equal(s.flags.purse, "hall");
  s = goto(s, "hall");
  s = action(s, "read:inventory");
  assert.ok(!has(s, "coins"));
  s = action(s, "read:burial");
  s = action(s, "read:repair");
  // The hearing needs a theory of the player's own first.
  assert.ok(!available(s).includes("orenB"));
  s = action(s, "link", "repair/voice/supports");
  s = action(s, "nametheory", "Old promise", s.links.length - 1);
  assert.ok(available(s).includes("orenB"));
  let t = goto(opening(), "mill");
  t = action(action(action(t, "favour"), "search"), "seal");
  assert.equal(has(t, "coins"), false);
  assert.equal(t.entrusted, 0);
});
test("three disclosure paths and interrupted evening prayers", () => {
  const left = opening("alone"),
    present = opening("stay");
  advance(left, 920);
  advance(present, 920);
  assert.equal(left.heard.tomas, undefined);
  assert.equal(present.heard.tomas, "ivo");
  assert.equal(present.heard.ivo, "marta");
  let direct = goto(opening("alone"), "hall");
  direct = action(direct, "direct");
  advance(direct, 920);
  assert.equal(direct.heard.tomas, "physician");
  let interrupted = action(opening(), "delay");
  advance(interrupted, 70);
  assert.equal(interrupted.heard.ivo, undefined);
  advance(interrupted, 70);
  assert.equal(interrupted.heard.ivo, "marta");
});
test("correction restores the counter while preserving household memory", () => {
  let s = goto(opening(), "hall");
  for (const k of ["read:burial", "read:wage", "accuse"]) s = action(s, k);
  // The household hears of the claim at the next morning petition.
  assert.equal(s.flags.familyMemory, undefined);
  s = action(s, "wait", undefined, 1440);
  for (const k of ["withdraw", "correct"]) s = action(s, k);
  assert.equal(s.flags.familyMemory, "yes");
  assert.equal(s.flags.accused, "corrected");
  assert.ok(available(s).includes("read:receipt"));
});
test("conditional free typing costs nothing and repeating a committed event is inert", () => {
  let s = goto(opening(), "mill");
  s = action(s, "talk", undefined, 1);
  for (const q of [
    "Tomas told me the wheel room was open. If I am wrong, keep these two pennies for your trouble.",
    "Томас сказал: если я ошибаюсь, оставь два пенни.",
    "Tomas ütles, et kui eksin, jäta kaks penni.",
  ])
    assert.equal(localIntent(q, s), "conditional");
  assert.equal(s.money, 8);
  const a = { k: "pay", id: "same-action" };
  s = apply(s, a);
  assert.equal(apply(s, a), s);
  assert.equal(s.money, 6);
});
test("free records support competing readings in every locale", () => {
  const s = goto(opening(), "hall");
  assert.ok(
    ["burial", "wage", "family", "rota", "receipt", "repair", "doors"].every(
      (k) => available(s).includes("read:" + k),
    ),
  );
  for (const l of ["en", "ru", "et"]) assert.ok(tr(confession, l).length > 45);
  assert.equal(
    new Set(
      Object.values(records)
        .flatMap((r) => r.slice(0, 3))
        .filter((t) => t.split("|").length !== 3),
    ).size,
    0,
  );
});
test("all doors, living residents, testimony, and case references validate", () => {
  let s = fresh();
  assert.equal(sites.length, 18);
  assert.equal(new Set(cast.map((c) => c.name)).size, 32);
  for (const b of sites) {
    assert.ok(accessible(s, b.id));
    s = goto(s, b.id);
    assert.equal(s.inside, true);
    assert.ok(available(s).length);
    assert.ok(cast[b.owner]);
  }
  for (const c of cast) {
    assert.ok(town.find((p) => p.id === residentPlace(s, c.id)));
    assert.equal(c.line.split("|").length, 3);
  }
  for (const m of [0, 1, 2, 3, 4, 5])
    assert.equal(patterns.filter((p) => p.method === m).length, 2);
  for (const p of patterns)
    assert.ok(
      p.proof !== p.alternative &&
        cast[p.lead] &&
        p.answer.every((n) => p.pieces[n]),
    );
});
test("three thirty-day towns persist offers, cooldowns, quiet days and consequences", () => {
  for (const mode of [0, 1, 2]) {
    let s = run("favour", mode === 1 ? "endP" : "endQ");
    s.seed = 121 + mode;
    for (const b of town) {
      travel(s, b.id);
    }
    for (let i = 0; i < 30; i++) {
      s = goto(s, "hall");
      if (available(s).includes("errand")) s = action(s, "errand");
      s = action(s, "wait", undefined, 1440);
      for (const o of s.offers.filter((o) => o.status === "offered")) {
        if (i % 6 === 1) {
          s = action(s, "case", o.id, 0);
          continue;
        }
        s = action(s, "case", o.id, 1);
        s = action(s, "case", o.id, 3);
        s = action(s, "deduce", o.id + ":" + patterns[o.p].answer.join(","));
        s = action(
          s,
          "case",
          o.id,
          mode === 0 ? 4 : mode === 1 ? 5 : 4 + (i % 2),
        );
      }
      assert.deepEqual(parseSave(JSON.stringify(s)).offers, s.offers);
      assert.ok(
        s.offers.filter((o) => ["open", "offered"].includes(o.status)).length <=
          2,
      );
    }
    if (process.env.VEY_SIM_REPORT === "1") {
      mkdirSync("tests/internal", { recursive: true });
      writeFileSync(
        "tests/internal/run-" + mode + ".json",
        JSON.stringify(
          {
            seed: s.seed,
            days: 30,
            offers: s.offers.map((o) => ({
              day: o.day,
              cause: o.cause,
              pattern: o.p,
              method: patterns[o.p].method,
              trace: o.commit?.trace,
              copy: o.commit?.copy,
              decision: o.status,
            })),
            firstTenMethods: new Set(
              s.offers.slice(0, 10).map((o) => patterns[o.p].method),
            ).size,
          },
          null,
          2,
        ),
      );
    }
    assert.ok(s.offers.length >= 20);
    assert.ok(
      new Set(s.offers.slice(0, 10).map((o) => patterns[o.p].method)).size >= 5,
    );
    s.offers.forEach((o, i) => {
      for (const prev of s.offers.slice(Math.max(0, i - 2), i))
        assert.notEqual(patterns[o.p].method, patterns[prev.p].method);
      for (const prev of s.offers.slice(0, i)) {
        if (prev.p === o.p) assert.ok(o.day - prev.day >= 10);
        if (patterns[prev.p].lead === patterns[o.p].lead)
          assert.ok(o.day - prev.day >= 3);
      }
    });
  }
});
test("stone game, bench memory and scene time survive reload without provider calls", () => {
  let s = goto(fresh(), "market");
  s = action(action(s, "sit"), "room");
  const before = s.time;
  s = action(s, "stones");
  while (s.chips) s = action(s, "stone", undefined, 1);
  assert.equal(s.time, before + 2);
  s = action(s, "stones");
  assert.equal(s.chips, 5);
  const t = s.time;
  s = action(s, "abandon");
  assert.equal(s.time, t);
  s = action(s, "beat");
  assert.equal(parseSave(JSON.stringify(s)).flags.room, "yes");
});
test("save migration and corruption tests reject malformed imports", () => {
  const s = fresh();
  assert.throws(() => parseSave("{bad"));
  assert.throws(() => parseSave(JSON.stringify({ ...s, place: "unknown" })));
  assert.throws(() => parseSave(JSON.stringify({ ...s, facts: [{}] })));
  const v = { ...s, version: 1 };
  delete v.chain;
  assert.deepEqual(parseSave(JSON.stringify(v)).chain, []);
  assert.throws(() =>
    parseSave(JSON.stringify({ ...s, notes: "x".repeat(7000) })),
  );
});

test("each resolution opens its own next-day action", () => {
  for (const [ending, place, k] of [
    ["endP", "hall", "witnessCopy"],
    ["endQ", "widow", "familyRead"],
    ["endS", "cathedral", "twoKeys"],
  ]) {
    let s = run("favour", ending);
    s = goto(s, place);
    assert.ok(available(s).includes(k));
    const before = s.money;
    s = action(s, k);
    assert.ok(!available(s).includes(k));
    if (ending === "endP") assert.equal(s.money, before + 3);
    if (ending === "endQ") assert.equal(s.flags.invitedweaver, "yes");
    if (ending === "endS") {
      s = action(s, "consultArchive");
      assert.equal(s.flags.cofferOpened, "yes");
    }
  }
});
