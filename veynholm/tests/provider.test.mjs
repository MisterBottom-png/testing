import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  Ledger,
  prepare,
  decode,
  boundedRate,
  callProvider,
  ids,
} from "../server/providers.mjs";
const approved = {
    p1: { en: "Mind the flour.", ru: "Мука.", et: "Jahu.", voice: "matilda" },
  },
  input = {
    event: "fixture-0001",
    point: "eda.bluff",
    reactions: ["verify", "witness", "refuse"],
    bands: {
      trust: "low",
      suspicion: "none",
      favourOwed: false,
      witness: true,
    },
  },
  j = {
    answers: {
      reaction: {
        type: "choice",
        choice: "verify",
        confidence: 0.8,
        probabilities: { verify: 0.8, witness: 0.1, refuse: 0.1 },
      },
    },
    usage: { cost: 0.00001 },
  };
const rates = {
  id: ids.decision,
  pricing: { prompt: "0.000000042", completion: "0" },
};
function ledger() {
  return new Ledger(join(mkdtempSync(join(tmpdir(), "vey-ledger-")), "log"));
}
test("Jev typed question, distinct decision fields and privacy boundary", () => {
  const b = prepare("decision", input, approved, rates);
  assert.equal(b.questions.reaction.type, "choice");
  assert.deepEqual(Object.keys(b.questions.reaction.criteria), input.reactions);
  assert.deepEqual(b.state, {
    speaker: "mill keeper, at the wheel room door",
    trust: "low",
    suspicion: "none",
    favourOwed: false,
    witnessPresent: true,
  });
  const v = decode("decision", j, input, approved);
  assert.equal(v.public.choice, "verify");
  assert.equal(v.diagnostic.confidence, 0.8);
  assert.equal(Object.hasOwn(v.public, "probabilities"), false);
  for (const bad of [
    {},
    { answers: { reaction: { ...j.answers.reaction, choice: "steal" } } },
    { answers: { reaction: { ...j.answers.reaction, confidence: 2 } } },
  ])
    assert.throws(() => decode("decision", bad, input, approved));
});
test("fixtures: missing key, unknown rate, malformed provider, timeout, retry, and concurrency", async () => {
  let calls = 0;
  const l = ledger(),
    deps = {
      key: "fixture",
      approved,
      ledger: l,
      getModel: async () => rates,
      fetcher: async () => {
        calls++;
        return Response.json(j);
      },
    };
  await assert.rejects(callProvider("decision", input, { ...deps, key: "" }));
  const results = await Promise.allSettled([
    callProvider("decision", input, deps),
    callProvider("decision", input, deps),
  ]);
  assert.equal(calls, 1);
  assert.equal(results.filter((x) => x.status === "fulfilled").length, 1);
  assert.equal(l.total(), 0.00001);
  for (const [i, fetcher] of [
    async () => Response.json({}),
    async () => {
      throw Error("timeout");
    },
  ].entries())
    await assert.rejects(
      callProvider(
        "decision",
        { ...input, event: "fixture-other-" + i },
        { ...deps, fetcher },
      ),
    );
  assert.equal(l.data.rows.filter((r) => r.status === "uncertain").length, 2);
  assert.throws(() => boundedRate({ pricing: {} }, "decision", {}));
  assert.throws(() =>
    boundedRate({ pricing: { prompt: 1, completion: 1 } }, "decision", {}),
  );
});
test("hourly reservations persist across tabs, active time and restarts", () => {
  const file = join(mkdtempSync(join(tmpdir(), "vey-time-")), "log");
  let now = 1000000;
  const l = new Ledger(file, () => now);
  for (let n = 0; n < 13; n++) {
    assert.ok(l.reserve("evt" + n, "speech", 0.01, "test"));
    now += 12000;
    l.touch();
    l.touch();
  }
  assert.equal(l.reserve("too-much", "speech", 0.02, "test"), null);
  assert.ok(l.reserve("chat", "dialogue", 0.045, "test"));
  assert.equal(l.reserve("edge", "dialogue", 0.006, "test"), null);
  now += 7200000;
  l.touch();
  assert.ok(l.total() > 0.17);
  const again = new Ledger(file, () => now);
  assert.equal(again.total(), l.total());
  for (let n = 0; n < 220; n++) {
    now += 18000;
    l.touch();
  }
  assert.equal(l.total(), 0);
  assert.equal(l.reserve("evt1", "speech", 0.01, "test"), null);
});
test("ordinary speech accepts only the exact approved language and supported voice", () => {
  const m = { supported_voices: ["matilda"] },
    b = prepare("speech", { lang: "et", line: "p1" }, approved, m);
  assert.equal(b.input, "Jahu.");
  assert.equal(b.response_format, "mp3");
  assert.throws(() =>
    prepare("speech", { line: "p1", lang: "en" }, approved, {
      supported_voices: [],
    }),
  );
  assert.throws(() =>
    decode(
      "dialogue",
      {
        choices: [
          {
            message: {
              content: JSON.stringify({ variant: 1, line: "an invented clue" }),
            },
          },
        ],
      },
      { lang: "en", person: 1 },
      approved,
    ),
  );
});

test("speech adapter accepts binary MP3, retains the cost bound and rejects JSON or non-audio bodies", async () => {
  const tone = readFileSync(
    new URL("./internal/provider-tone.mp3", import.meta.url),
  );
  const l = ledger();
  const model = {
    id: ids.speech,
    supported_voices: ["matilda"],
    pricing: { prompt: 0.00004, completion: 0 },
  };
  const make = (event, fetcher) =>
    callProvider(
      "speech",
      {
        event,
        line: "p1",
        lang: "et",
      },
      {
        key: "fixture",
        ledger: l,
        approved,
        getModel: async () => model,
        fetcher,
      },
    );
  const result = await make("voice-fixture-pass", async (url, opts) => {
    assert.equal(url, "https://openrouter.ai/api/v1/audio/speech");
    assert.equal(opts.headers.Accept, "audio/mpeg");
    assert.equal(JSON.parse(opts.body).input, approved.p1.et);
    return new Response(tone, { headers: { "content-type": "audio/mpeg" } });
  });
  assert.deepEqual(result.audio, tone);
  assert.equal(l.data.rows[0].status, "conservative");
  assert.ok(l.total() > 0);
  await assert.rejects(
    make("voice-fixture-wrong-type", async () =>
      Response.json({ message: "unavailable" }),
    ),
  );
  await assert.rejects(
    make(
      "voice-fixture-wrong-format",
      async () =>
        new Response(new Uint8Array(180), {
          headers: { "content-type": "audio/mpeg" },
        }),
    ),
  );
  assert.equal(l.data.rows.filter((r) => r.status === "uncertain").length, 2);
});

test("director responses accept only an eligible offer", () => {
  const packet = (x) => ({
    choices: [{ message: { content: JSON.stringify(x) } }],
  });
  const shortlist = { intent: "director", eligible: [2, 5] };
  assert.deepEqual(
    decode("dialogue", packet({ index: 2 }), shortlist, approved).public,
    { index: 2 },
  );
  assert.throws(() =>
    decode("dialogue", packet({ index: 3 }), shortlist, approved),
  );
});
