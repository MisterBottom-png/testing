import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { callProvider, Ledger } from "../server/providers.mjs";
const kind = process.argv[2];
if (!["dialogue", "decision", "speech"].includes(kind))
  throw Error("Choose dialogue, decision or speech.");
if (process.env.VEY_LIVE_SMOKE !== "1" || !process.env.OPENROUTER_API_KEY)
  throw Error(
    "An authorized live smoke test requires VEY_LIVE_SMOKE=1 and a server-side key.",
  );
const approved = JSON.parse(readFileSync("dist/approved-lines.json")),
  ledger = new Ledger(".runtime/usage.json"),
  input = {
    event: randomUUID(),
    person: 1,
    intent: kind === "decision" ? "conditional" : "work",
    line: "p1",
    witness: true,
    lang: "en",
  };
const v = await callProvider(kind, input, {
  ledger,
  key: process.env.OPENROUTER_API_KEY,
  approved,
});
console.log(
  JSON.stringify({
    source: "real provider",
    kind,
    received: !!(v.audio || v.choice || v.line),
    chargeOrReservationUSD: ledger.total(),
  }),
);
