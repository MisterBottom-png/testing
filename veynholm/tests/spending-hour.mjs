import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Ledger, prepare, boundedRate, ids } from "../server/providers.mjs";

const scratch = mkdtempSync(join(tmpdir(), "veynholm-hour-"));
const lines = JSON.parse(readFileSync("dist/approved-lines.json", "utf8"));
const rates = {
  dialogue: { prompt: 0.0000001, completion: 0.0000004 },
  decision: { prompt: 0.000000042, completion: 0 },
  speech: { prompt: 0.00004, completion: 0 },
};
const locale = ["en", "ru", "et"];
// Largest small-talk request the gateway accepts, so every dialogue
// reservation here is at its upper bound.
const filler = {
  en: "Wheat and rye by the river. ",
  ru: "Рожь и пшеница у реки. ",
  et: "Rukis ja nisu jõe ääres. ",
};
const fill = (lang, n) =>
  Array.from(filler[lang].repeat(30)).slice(0, n).join("");
const talk = (lang) => ({
  intent: "smalltalk",
  lang,
  kind: "answer",
  topic: "work",
  style: fill(lang, 300),
  facts: Array.from({ length: 6 }, (_, i) => ({
    id: "p1.fact" + i,
    text: fill(lang, 200),
  })),
  names: Array.from(
    { length: 40 },
    (_, i) => "Name" + String.fromCharCode(97 + (i % 26)).repeat(20),
  ),
  typed: fill(lang, 400),
});
const decisionInput = (turn) => ({
  point: "eda.bluff",
  reactions: ["admit", "witness", "seal", "verify", "refuse", "counter"],
  bands: {
    trust: "mid",
    suspicion: "none",
    favourOwed: false,
    witness: turn % 2 === 0,
  },
});
const approvals = { dialogue: 0, decision: 0, speech: 0 };
const rejections = { ...approvals };
let now = 1000000,
  peak = 0,
  speechPeak = 0;
try {
  const file = join(scratch, "ledger.json");
  let ledger = new Ledger(file, () => now);
  const secondTab = new Ledger(file, () => now);
  ledger.touch();
  for (let turn = 0; turn < 240; turn++) {
    now += 15000;
    secondTab.touch();
    ledger.touch();
    if (turn === 120) ledger = new Ledger(file, () => now);
    const person = turn % 6;
    const input = {
      lang: locale[(turn + Math.floor(turn / 6)) % 3],
      person,
      intent: "work",
      line: "p" + person,
    };
    for (const kind of Object.keys(rates)) {
      if (kind === "decision" && turn % 3 !== 0) continue;
      const model = {
        id: ids[kind],
        pricing: rates[kind],
        supported_voices: [lines[input.line].voice],
      };
      const body = prepare(
        kind,
        kind === "decision"
          ? decisionInput(turn)
          : kind === "dialogue"
            ? talk(input.lang)
            : input,
        lines,
        model,
      );
      const upper = boundedRate(model, kind, body);
      const request = ledger.reserve(kind + "-" + turn, kind, upper, model.id);
      if (request) {
        approvals[kind]++;
        const committed = ledger.total();
        peak = Math.max(peak, committed);
        if (kind === "speech") speechPeak = Math.max(speechPeak, committed);
        // Keep the entire conservative reservation including uncertain usage.
        ledger.finish(
          request,
          null,
          0,
          turn % 7 === 0 ? "uncertain" : "conservative",
        );
      } else {
        rejections[kind]++;
      }
    }
  }
  assert.equal(ledger.data.elapsed, 3600000);
  assert.ok(peak < 0.18 && speechPeak <= 0.14);
  assert.ok(rejections.speech > 0 && rejections.dialogue > 0);
  for (const total of Object.values(approvals)) assert.ok(total > 0);
  const report = {
    mode: "Synthetic rolling-hour workload at documented catalogue rates. No network calls or actual charges.",
    activeMinutes: 60,
    turns: 240,
    approvals,
    rejections,
    peakReservedUSD: Number(peak.toFixed(7)),
    peakOnSpeechApprovalUSD: Number(speechPeak.toFixed(7)),
  };
  writeFileSync(
    "docs/spending-hour.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(report);
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
