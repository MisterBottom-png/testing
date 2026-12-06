/**
 * Approved fixed lines for recorded speech. One table for the build
 * (scripts/cache.mjs writes dist/approved-lines.json), the production plan
 * (scripts/voices.mjs) and the game (voiceText(id) gives the exact text).
 * Voice numbers index `voices` in server/providers.mjs.
 */
import { cast, confession, secondLine, type Text } from "./content.ts";
import { sheets } from "./people.ts";
import { pivot } from "./talk.ts";
import { reactions, replyLine } from "./words.ts";

/** 0 sarah, 1 matilda, 2 daniel, 3 alice, 4 george, 5 lily, 6 brian. */
const female = [0, 1, 3, 5],
  male = [2, 4];
const men = new Set([2, 4, 8, 11, 12, 15, 16, 19, 21, 23, 25, 27, 29, 31]);
/** One stable voice per resident; principals 0–5 keep their own. */
export function voiceOf(id: number) {
  if (id < 6) return id;
  return men.has(id) ? male[id % male.length] : female[id % female.length];
}
export type VoiceLine = { text: Text; voice: number };
const line = (text: Text, voice: number): VoiceLine => ({ text, voice });
const fixed = (k: string) => replyLine(k, { dialogue: 1 } as never);

/** Every approved line, keyed by its voice id. */
export const approved: Record<string, VoiceLine> = {
  oren: line(confession, 6),
  nele: line(secondLine, 3),
};
for (const c of cast) approved["p" + c.id] = line(c.line, voiceOf(c.id));
for (const [k, l] of Object.entries(reactions)) approved["r" + k] = line(l, 1);
/** Typed-reply answers at pivotal points; quotes are part of the authored text. */
const strip = (t: Text) =>
  t
    .split("|")
    .map((x) => x.replace(/^[“«„](.*)[”»“]$/s, "$1"))
    .join("|");
approved["y.conditional"] = line(strip(fixed("conditional")), 1);
approved["k.tomasWritten"] = line(pivot.tomasWritten, 2);
approved["k.tomasComplaint"] = line(pivot.tomasComplaint, 2);
approved["k.tomasCorrected"] = line(pivot.tomasCorrected, 2);
approved["k.martaWrite"] = line(pivot.martaWrite, 0);
for (let id = 0; id < 6; id++) {
  const sh = sheets[id];
  approved["a" + id + ".0"] = line(sh.again[0], id);
  approved["a" + id + ".1"] = line(sh.again[1], id);
  approved["w" + id] = line(sh.work, id);
  approved["x" + id] = line(sh.refuse.line, id);
  approved["e" + id] = line(sh.evening, id);
  approved["l" + id] = line(sh.place[1], id);
  for (const f of sh.facts) approved[f.id] = line(f.text, id);
}

/**
 * Lines to record once before release (design: every confession, the first
 * greeting of each principal resident, pivotal replies). The two teaching
 * lines (p9, p11) share Oren's pacing so no reading is favoured.
 */
export const produced: string[] = [
  "oren",
  "nele",
  ...[0, 1, 2, 3, 4, 5, 9, 11].map((i) => "p" + i),
  ...Object.keys(approved).filter(
    (k) =>
      /^r/.test(k) ||
      /^[yk]\./.test(k) ||
      /^[awxel][0-5](\.[01])?$/.test(k) ||
      /^f[0-5]\./.test(k),
  ),
];
/** Same delivery for every line, Oren included: neutral, no stressed word. */
export const direction = "neutral, unhurried";

/** Exact approved text for a voice id, or undefined. */
export const voiceText = (id: string): Text | undefined => approved[id]?.text;

/** Voice id for a greeting at the current meeting count. */
export function greetingVoice(id: number, met: number) {
  return met <= 1 ? "p" + id : "a" + id + "." + (met === 2 ? 0 : 1);
}
/**
 * Voice id for an answer key from `answer()`, when that line is approved.
 * Only use it when `answer()` returned the authored line itself (not a
 * deflection): compare `voiceText(id)` with the answer before playing.
 */
export function answerVoice(id: number, key: string): string | undefined {
  const k = key.startsWith("fact:")
    ? key.slice(5)
    : key === "work"
      ? "w" + id
      : key === "refuse"
        ? "x" + id
        : key === "evening"
          ? "e" + id
          : key === "place"
            ? "l" + id
            : "";
  return k && approved[k] ? k : undefined;
}
