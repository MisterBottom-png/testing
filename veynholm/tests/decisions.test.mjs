import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fresh, apply, fact } from "../src/sim.ts";
import { parseSave } from "../src/storage.ts";
import { reactions as edaReactions, localIntent } from "../src/words.ts";
import {
  decisionPoints,
  legalReactions,
  localRule,
  bands,
  decide,
  eventIdFor,
  voiceFor,
} from "../src/decisions.ts";
import { Ledger, callProvider, prepare, ids } from "../server/providers.mjs";

const points = Object.keys(decisionPoints);
// Fixture speakers for the points whose speaker comes from the context.
const ctxSpeaker = { "household.door": 13, "side.lead": 9 };
function base(point) {
  const s = fresh(11);
  const p = decisionPoints[point];
  s.dialogue = p.speaker >= 0 ? p.speaker : -1;
  if (point.startsWith("eda.")) {
    s.place = "mill";
    s.inside = true;
    fact(s, "voice");
  } else if (point === "anu.intro") {
    s.place = "inn";
    s.inside = true;
  } else if (point === "household.door") s.place = "widow";
  else if (point === "marta.entry") s.place = "mortuary";
  else if (point === "ivo.marks") s.place = "cathedral";
  else if (point === "tomas.challenge") s.place = "hall";
  return s;
}
const speakerOf = (point) =>
  decisionPoints[point].speaker >= 0
    ? decisionPoints[point].speaker
    : ctxSpeaker[point];
const ctxFor = (point, listeners = [], offline = false) => ({
  speaker: ctxSpeaker[point],
  listeners,
  offline,
});
// Every combination of the state the rules read.
function* variants(point) {
  const id = speakerOf(point);
  for (const met of [0, 2])
    for (const trust of [0, 1])
      for (const susp of [0, 1, 2])
        for (const money of [0, 8])
          for (const copy of [false, true])
            for (const promise of [false, true])
              for (const listeners of [[], [5]])
                for (const accused of [false, true])
                  for (const memory of [false, true])
                    for (const late of [false, true])
                      for (const checked of [false, true])
                        for (const guild of [0, 1]) {
                          const s = base(point);
                          s.people["met" + id] = met;
                          s.people["trust" + id] = trust;
                          s.people[
                            id === 1
                              ? "edaSuspicion"
                              : id === 2
                                ? "clerkSuspicion"
                                : "suspicion" + id
                          ] = susp;
                          s.money = money;
                          if (copy) s.flags.copy = "yes";
                          if (promise) s.flags.promise = "owed";
                          if (accused) s.flags.accused = "yes";
                          if (memory) s.flags.familyMemory = "yes";
                          s.people.guildStanding = guild;
                          s.people.householdStanding = 1 - guild;
                          if (late) s.time = 1300;
                          if (checked) s.flags.bluff = "verify";
                          yield { s, ctx: ctxFor(point, listeners) };
                        }
}

test("the fixed table has at least eight points with criteria and authored lines in three languages", () => {
  assert.ok(points.length >= 8);
  for (const id of points) {
    const p = decisionPoints[id];
    assert.equal(p.id, id);
    assert.ok(p.reactions.length >= 2, id);
    assert.ok(p.question && p.role && p.trigger, id);
    for (const r of p.reactions) {
      assert.ok(p.criteria[r], id + " " + r);
      const parts = p.lines[r].split("|");
      assert.equal(parts.length, 3, id + " " + r);
      assert.ok(
        parts.every((x) => x.trim().length > 3),
        id + " " + r,
      );
      assert.match(parts[1], /[А-яЁё]/);
      assert.doesNotMatch(parts[2], /[А-яЁё]/);
    }
  }
  for (const r of ["verify", "witness", "refuse"])
    assert.equal(decisionPoints["eda.bluff"].lines[r], edaReactions[r]);
  assert.deepEqual(decisionPoints["eda.open"].reactions, [
    "admit",
    "witness",
    "seal",
    "verify",
    "refuse",
    "counter",
  ]);
  assert.equal(voiceFor("eda.bluff", "verify"), "rverify");
  assert.equal(voiceFor("ivo.marks", "decline"), null);
});

test("offline play reaches every reaction of every point through the local rules", () => {
  const edaReached = new Set();
  for (const id of points) {
    const reached = new Set(),
      everLegal = new Set();
    for (const { s, ctx } of variants(id)) {
      const legal = legalReactions(id, s, ctx);
      const r = localRule(id, s, ctx);
      if (!legal.length) {
        assert.equal(r, "");
        continue;
      }
      assert.ok(legal.includes(r), id + " picked an illegal " + r);
      reached.add(r);
      legal.forEach((x) => everLegal.add(x));
      if (id.startsWith("eda.")) edaReached.add(r);
    }
    // Whatever Jev could pick at a point, the offline rule can also pick.
    assert.deepEqual([...reached].sort(), [...everLegal].sort(), id);
    if (!id.startsWith("eda."))
      assert.deepEqual(
        [...reached].sort(),
        [...decisionPoints[id].reactions].sort(),
        id,
      );
  }
  // Across the four ways of asking Eda, all six reactions occur.
  assert.deepEqual(
    [...edaReached].sort(),
    [...decisionPoints["eda.open"].reactions].sort(),
  );
});

test("closed points offer nothing and decide returns null", async () => {
  const s = fresh(3);
  for (const id of points.filter((x) => decisionPoints[x].speaker >= 0))
    assert.deepEqual(legalReactions(id, s, { listeners: [] }), [], id);
  assert.equal(
    await decide(null, "eda.bluff", s, { listeners: [] }, "evt-closed-01"),
    null,
  );
  assert.equal(
    await decide(null, "no.such", s, { listeners: [] }, "evt-closed-02"),
    null,
  );
  const opened = base("eda.bluff");
  opened.flags.access = "public";
  assert.deepEqual(legalReactions("eda.bluff", opened, { listeners: [] }), []);
});

test("Jev decides at eight or more points and sees only banded state and legal reactions", async () => {
  const used = new Set();
  for (const id of points) {
    let found = null;
    for (const v of variants(id)) {
      if (legalReactions(id, v.s, v.ctx).length >= 2) {
        found = v;
        break;
      }
    }
    assert.ok(found, id);
    const legal = legalReactions(id, found.s, found.ctx);
    const choice = legal[legal.length - 1];
    let sent = null;
    const r = await decide(
      async (op, body) => {
        assert.equal(op, "decision");
        sent = body;
        return Response.json({ choice, source: "provider" });
      },
      id,
      found.s,
      found.ctx,
      eventIdFor(id, found.s),
    );
    assert.equal(r.source, "jev", id);
    assert.equal(r.reaction, choice);
    assert.deepEqual(Object.keys(sent).sort(), [
      "bands",
      "event",
      "point",
      "reactions",
    ]);
    assert.deepEqual(Object.keys(sent.bands).sort(), [
      "favourOwed",
      "suspicion",
      "trust",
      "witness",
    ]);
    assert.deepEqual(sent.reactions, legal);
    assert.doesNotMatch(
      JSON.stringify(sent),
      /confidence|probabilit|oren|money|notes/i,
    );
    // The gateway builds the same typed question from the shared table.
    const body = prepare("decision", sent, {}, {});
    assert.equal(body.model, "typesafe/jev-1.14");
    assert.deepEqual(Object.keys(body.questions.reaction.criteria), legal);
    used.add(id);
  }
  assert.ok(used.size >= 8, String(used.size));
});

test("a single legal reaction, offline play and every failure use the local rule", async () => {
  const s = base("eda.bluff");
  const ctx = { listeners: [] };
  const rule = localRule("eda.bluff", s, ctx);
  assert.equal(rule, "verify");
  let calls = 0;
  const count =
    (f) =>
    async (...a) => {
      calls++;
      return f(...a);
    };
  const cases = [
    [
      "malformed",
      count(
        async () =>
          new Response("{oops", {
            headers: { "content-type": "application/json" },
          }),
      ),
    ],
    [
      "illegal choice",
      count(async () => Response.json({ choice: "admit-everyone" })),
    ],
    [
      "unavailable",
      count(async () =>
        Response.json({ status: "decision unavailable" }, { status: 503 }),
      ),
    ],
    [
      "over budget",
      count(async () =>
        Response.json(
          { status: "budget or repeated request" },
          { status: 429 },
        ),
      ),
    ],
    [
      "unlisted player",
      count(async () =>
        Response.json({ status: "authored game" }, { status: 403 }),
      ),
    ],
    [
      "network",
      count(async () => {
        throw Error("offline");
      }),
    ],
    [
      "slow",
      count(
        (op, body, signal) =>
          new Promise((resolve, reject) => {
            const t = setTimeout(
              () => resolve(Response.json({ choice: "refuse" })),
              400,
            );
            signal.addEventListener("abort", () => {
              clearTimeout(t);
              reject(Error("aborted"));
            });
          }),
      ),
    ],
  ];
  for (const [label, f] of cases) {
    const r = await decide(
      f,
      "eda.bluff",
      s,
      ctx,
      "evt-fail-" + label.replace(/ /g, "-"),
      60,
    );
    assert.equal(r.source, "local", label);
    assert.equal(r.reaction, rule, label);
  }
  assert.equal(calls, cases.length);
  // Offline: no request at all.
  const off = await decide(
    count(async () => Response.json({ choice: "refuse" })),
    "eda.bluff",
    s,
    { listeners: [], offline: true },
    "evt-offline-01",
  );
  assert.equal(off.source, "local");
  assert.equal(calls, cases.length);
  // One legal reaction left: decided locally, no request.
  const t = base("tomas.challenge");
  t.flags.accused = "yes";
  assert.deepEqual(legalReactions("tomas.challenge", t, { listeners: [] }), [
    "complaint",
  ]);
  const one = await decide(
    count(async () => Response.json({ choice: "private" })),
    "tomas.challenge",
    t,
    { listeners: [] },
    "evt-single-01",
  );
  assert.equal(one.reaction, "complaint");
  assert.equal(one.source, "local");
  assert.equal(calls, cases.length);
});

test("a made decision is saved once and never changes on reload", async () => {
  let s = base("eda.pay");
  const ctx = { listeners: [] };
  const id = eventIdFor("eda.pay", s);
  const first = await decide(
    async () => Response.json({ choice: "admit" }),
    "eda.pay",
    s,
    ctx,
    id,
  );
  assert.equal(first.reaction, "admit");
  assert.deepEqual(first.action, { k: "decide", v: "eda.pay:admit", id });
  // Commit before any sound.
  s = apply(s, first.action);
  assert.equal(s.flags["decision/" + id], "admit");
  assert.equal(s.money, 6);
  assert.equal(s.flags.access, "private");
  // Reload from the saved manuscript and ask again with the same event id.
  const reloaded = parseSave(JSON.stringify(s));
  let asked = 0;
  const again = await decide(
    async () => {
      asked++;
      return Response.json({ choice: "refuse" });
    },
    "eda.pay",
    reloaded,
    ctx,
    id,
  );
  assert.equal(asked, 0);
  assert.equal(again.source, "saved");
  assert.equal(again.reaction, "admit");
  assert.equal(again.line, first.line);
  // A second answer for the same event is inert, whatever it says.
  const replay = apply(reloaded, { k: "decide", v: "eda.pay:refuse", id });
  assert.equal(replay, reloaded);
  const same = apply(reloaded, first.action);
  assert.equal(same, reloaded);
  assert.equal(same.money, 6);
  // A stray event-id cleanup does not reopen it either: the flag holds.
  const trimmed = { ...reloaded, events: [] };
  assert.equal(
    apply(trimmed, { k: "decide", v: "eda.pay:refuse", id }),
    trimmed,
  );
  // Malformed actions are ignored.
  for (const bad of [
    { k: "decide", v: "eda.pay:steal", id: "evt-bad-0001" },
    { k: "decide", v: "nobody.here:admit", id: "evt-bad-0002" },
    { k: "decide", v: "eda.pay:admit" },
    { k: "decide", v: "eda.pay:admit", id: "short" },
  ])
    assert.equal(apply(reloaded, bad), reloaded);
});

test("the sim accepts exactly the table's pairs and applies Eda's and Anu's terms", () => {
  for (const id of points) {
    for (const r of decisionPoints[id].reactions) {
      const s = base(id);
      const next = apply(s, {
        k: "decide",
        v: id + ":" + r,
        id: "evt-" + id.replace(".", "-") + "-" + r,
      });
      assert.notEqual(next, s, id + " " + r);
      assert.equal(
        next.flags["decision/evt-" + id.replace(".", "-") + "-" + r],
        r,
      );
    }
  }
  const eda = (point, r, prep = () => {}) => {
    const s = base(point);
    prep(s);
    return apply(s, { k: "decide", v: point + ":" + r, id: "evt-eda-terms-1" });
  };
  assert.equal(eda("eda.bluff", "verify").flags.bluff, "verify");
  assert.equal(eda("eda.bluff", "verify").money, 8);
  assert.equal(eda("eda.bluff", "witness").flags.access, "marta");
  assert.equal(eda("eda.bluff", "witness").flags.promise, "owed");
  assert.equal(eda("eda.bluff", "refuse").flags.bid, "refused");
  assert.equal(eda("eda.open", "seal").flags.bid, "seal");
  assert.equal(eda("eda.pay", "counter").flags.bid, "counter");
  assert.equal(eda("eda.bluff", "admit").flags.bluff, "accepted");
  const broke = base("eda.pay");
  broke.money = 1;
  assert.equal(
    apply(broke, { k: "decide", v: "eda.pay:admit", id: "evt-broke-001" }),
    broke,
  );
  const anu = (r, money = 8) => {
    const s = base("anu.intro");
    s.money = money;
    return apply(s, { k: "decide", v: "anu.intro:" + r, id: "evt-anu-0001" });
  };
  assert.equal(anu("fee").money, 6);
  assert.equal(anu("fee").flags.intro, "yes");
  assert.equal(anu("favour").money, 8);
  assert.equal(anu("favour").people.owed3, 1);
  assert.equal(anu("refuse").flags.intro, undefined);
  const door = base("household.door");
  assert.equal(
    apply(door, {
      k: "decide",
      v: "household.door:invite",
      id: "evt-door-0001",
    }).flags.invitedwidow,
    "yes",
  );
});

test("the typed Eda sentence offline still ends in verification with no money spent", async () => {
  let s = base("eda.bluff");
  const typed =
    "Tomas told me the wheel room was open. If I am wrong, keep these two pennies for your trouble.";
  assert.equal(localIntent(typed, s), "conditional");
  const r = await decide(
    null,
    "eda.bluff",
    s,
    { listeners: [] },
    eventIdFor("eda.bluff", s),
  );
  assert.equal(r.reaction, "verify");
  assert.equal(r.voice, "rverify");
  s = apply(s, r.action);
  assert.equal(s.flags.bluff, "verify");
  assert.equal(s.money, 8);
});

test("bands are coarse and contain no secrets", () => {
  const s = base("eda.bluff");
  assert.deepEqual(bands(s, 1, []), {
    trust: "low",
    suspicion: "none",
    favourOwed: false,
    witness: false,
  });
  s.people.met1 = 3;
  s.people.edaTrust = 1;
  s.people.edaSuspicion = 2;
  s.flags.promise = "owed";
  assert.deepEqual(bands(s, 1, [1, 0]), {
    trust: "high",
    suspicion: "high",
    favourOwed: true,
    witness: true,
  });
  s.flags.privacy = "mill";
  s.flags.privacyWith = "1";
  assert.equal(bands(s, 1, [0]).witness, false);
});

// Gateway side of Jev with fixture fetchers.
const rates = {
  id: ids.decision,
  pricing: { prompt: "0.000000042", completion: "0" },
};
const jev = (choice, extra = {}) =>
  Response.json({
    answers: {
      reaction: {
        type: "choice",
        choice,
        confidence: 0.7,
        probabilities: { verify: 0.7, witness: 0.2, refuse: 0.1 },
        ...extra,
      },
    },
    usage: { cost: 0.00001 },
  });
test("gateway decisions: valid, malformed, slow, unavailable, over-budget and illegal requests", async () => {
  const l = new Ledger(join(mkdtempSync(join(tmpdir(), "vey-jev-")), "log"));
  const input = (event, extra = {}) => ({
    event,
    point: "eda.bluff",
    reactions: ["verify", "witness", "refuse"],
    bands: {
      trust: "mid",
      suspicion: "none",
      favourOwed: false,
      witness: false,
    },
    ...extra,
  });
  let calls = 0;
  const run = (i, fetcher, extra = {}) =>
    callProvider("decision", i, {
      key: "fixture",
      approved: {},
      ledger: l,
      getModel: async () => rates,
      fetcher: async (...a) => {
        calls++;
        return fetcher(...a);
      },
      ...extra,
    });
  const ok = await run(input("jev-valid-00001"), async (url, opts) => {
    assert.equal(url, "https://openrouter.ai/api/alpha/decisions");
    const body = JSON.parse(opts.body);
    assert.equal(body.model, "typesafe/jev-1.14");
    assert.deepEqual(Object.keys(body.questions.reaction.criteria), [
      "verify",
      "witness",
      "refuse",
    ]);
    assert.doesNotMatch(opts.body, /Tomas|penn|wheel room was open/i);
    return jev("witness");
  });
  // Only the choice leaves the gateway; confidence stays in the private ledger row.
  assert.deepEqual(ok, { choice: "witness" });
  assert.equal(l.data.rows[0].diagnostic.confidence, 0.7);
  for (const [label, f] of [
    ["not allowed", async () => jev("admit")],
    [
      "bad probabilities",
      async () => jev("verify", { probabilities: { verify: 1 } }),
    ],
    ["bad confidence", async () => jev("verify", { confidence: 3 })],
    [
      "not json",
      async () =>
        new Response("<html>", { headers: { "content-type": "text/html" } }),
    ],
  ])
    await assert.rejects(
      run(input("jev-bad-" + label.replace(/ /g, "-")), f),
      label,
    );
  await assert.rejects(
    run(
      input("jev-down-000001"),
      async () => new Response("{}", { status: 502 }),
    ),
    /provider 502/,
  );
  await assert.rejects(
    run(
      input("jev-slow-000001"),
      (url, opts) =>
        new Promise((resolve, reject) => {
          const t = setTimeout(() => resolve(jev("verify")), 500);
          opts.signal.addEventListener("abort", () => {
            clearTimeout(t);
            reject(opts.signal.reason);
          });
        }),
      { timeoutMs: 30 },
    ),
  );
  assert.equal(l.data.rows.filter((r) => r.status === "uncertain").length, 6);
  const before = calls,
    rows = l.data.rows.length;
  for (const bad of [
    input("jev-illegal-0001", { reactions: ["verify"] }),
    input("jev-illegal-0002", { reactions: ["verify", "steal"] }),
    input("jev-illegal-0003", { point: "eda.secret" }),
    input("jev-illegal-0004", {
      bands: {
        trust: "total",
        suspicion: "none",
        favourOwed: false,
        witness: false,
      },
    }),
    input("jev-illegal-0005", { reactions: ["verify", "verify"] }),
    {
      event: "jev-illegal-0006",
      person: 1,
      intent: "conditional",
      witness: true,
    },
  ])
    await assert.rejects(
      run(bad, async () => jev("verify")),
      /illegal act/,
    );
  // Repeating an event id never reaches the provider twice.
  await assert.rejects(
    run(input("jev-valid-00001"), async () => jev("refuse")),
    /budget or repeated request/,
  );
  assert.equal(calls, before);
  assert.equal(l.data.rows.length, rows);
  const full = new Ledger(
    join(mkdtempSync(join(tmpdir(), "vey-jev-full-")), "log"),
  );
  assert.ok(full.reserve("filler", "dialogue", 0.17999, "x"));
  await assert.rejects(
    callProvider("decision", input("jev-overbudget1"), {
      key: "fixture",
      approved: {},
      ledger: full,
      getModel: async () => rates,
      fetcher: async () => {
        calls++;
        return jev("verify");
      },
    }),
    /budget or repeated request/,
  );
  assert.equal(calls, before);
});
