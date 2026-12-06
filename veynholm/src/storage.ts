import { fresh, version, type State } from "./sim.ts";
import { site, sites, cast } from "./content.ts";
import { records } from "./internal/records.ts";
import { patterns } from "./internal/patterns.ts";
const plain = (v: unknown) => !!v && typeof v === "object" && !Array.isArray(v);
const keysafe = (k: string) =>
  !["__proto__", "prototype", "constructor"].includes(k);
const strs = (v: unknown, n = 800) =>
  Array.isArray(v) && v.every((t) => typeof t === "string" && t.length <= n);
const dict = (v: unknown, type: string) =>
  plain(v) &&
  Object.entries(v as object).every(
    ([k, x]) =>
      keysafe(k) &&
      typeof x === type &&
      (typeof x !== "string" || x.length <= 400),
  );
export function parseSave(raw: string): State {
  if (raw.length > 1500000) throw Error("size");
  const v = JSON.parse(raw);
  if (!plain(v) || ![1, 2, 3, 4, 5].includes(v.version)) throw Error("format");
  // Version 5: links may carry a player-given name and witness replies.
  // Older links stay unnamed pairs; nothing else changes.
  if (v.version < version) {
    const base = fresh(v.seed);
    for (const [k, val] of Object.entries(base))
      if (!Object.hasOwn(v, k)) v[k] = val;
    v.version = version;
  }
  const nums = [
    "seed",
    "seq",
    "time",
    "x",
    "z",
    "yaw",
    "pitch",
    "money",
    "entrusted",
    "chips",
    "round",
    "opponent",
    "dialogue",
    "snapshot",
    "cursor",
    "lastDay",
  ];
  if (
    !nums.every((k) => Number.isFinite(v[k])) ||
    v.money < 0 ||
    v.entrusted < 0 ||
    v.time < 0 ||
    v.time > 1e9 ||
    Math.abs(v.x) > 100 ||
    Math.abs(v.z) > 105 ||
    !site(v.place) ||
    typeof v.inside !== "boolean" ||
    (v.inside && !sites.some((s) => s.id === v.place)) ||
    typeof v.uid !== "string" ||
    v.uid.length > 90 ||
    typeof v.notes !== "string" ||
    v.notes.length > 6000 ||
    typeof v.chair !== "string" ||
    typeof v.substantive !== "boolean" ||
    !["rain", "wind", "dry"].includes(v.weather) ||
    !dict(v.flags, "string") ||
    !dict(v.people, "number") ||
    !dict(v.heard, "string") ||
    !strs(v.sketches) ||
    !v.sketches.every((x: string) => site(x.split("/")[0])) ||
    !strs(v.events) ||
    !strs(v.reserved) ||
    !strs(v.visited) ||
    !v.visited.every((p: string) => site(p))
  )
    throw Error("state");
  if (
    !Array.isArray(v.facts) ||
    !v.facts.every(
      (f: State["facts"][number]) =>
        f &&
        Object.hasOwn(records, f.id) &&
        Number.isFinite(f.t) &&
        site(f.where) &&
        typeof f.from === "string" &&
        Array.isArray(f.witness) &&
        f.witness.every((n) => cast[n]),
    ) ||
    !Array.isArray(v.links) ||
    !v.links.every(
      (l: State["links"][number]) =>
        l &&
        Object.hasOwn(records, l.a) &&
        Object.hasOwn(records, l.b) &&
        ["supports", "conflicts", "may"].includes(l.kind) &&
        (l.name === undefined ||
          (typeof l.name === "string" && l.name.length <= 80)) &&
        (l.replies === undefined ||
          (Array.isArray(l.replies) &&
            l.replies.length <= 12 &&
            l.replies.every(
              (r) =>
                plain(r) &&
                Number.isInteger(r.p) &&
                typeof r.l === "string" &&
                r.l.length <= 1200 &&
                typeof r.t === "number",
            ))),
    ) ||
    !Array.isArray(v.offers) ||
    !v.offers.every(
      (o: State["offers"][number]) =>
        o &&
        typeof o.id === "string" &&
        Number.isInteger(o.p) &&
        patterns[o.p] &&
        ["offered", "open", "declined", "private", "public"].includes(
          o.status,
        ) &&
        Number.isFinite(o.day) &&
        typeof o.cause === "string" &&
        (o.decision === undefined || typeof o.decision === "string") &&
        Number.isInteger(o.route) &&
        typeof o.proof === "boolean",
    )
  )
    throw Error("entries");
  if (
    !Array.isArray(v.chain) ||
    !v.chain.every(
      (o: State["chain"][number]) =>
        o &&
        typeof o.holder === "string" &&
        typeof o.object === "string" &&
        Number.isFinite(o.t),
    ) ||
    !Array.isArray(v.log) ||
    !v.log.every(
      (l: State["log"][number]) =>
        l &&
        cast[l.p] &&
        typeof l.l === "string" &&
        l.l.length <= 1200 &&
        Number.isFinite(l.t),
    ) ||
    !Array.isArray(v.history) ||
    !v.history.every(
      (e: State["history"][number]) =>
        e &&
        typeof e.k === "string" &&
        typeof e.v === "string" &&
        Number.isFinite(e.t),
    )
  )
    throw Error("history");
  if (
    new Set(v.facts.map((f: State["facts"][number]) => f.id)).size !==
      v.facts.length ||
    v.chips < 0 ||
    v.chips > 7 ||
    !Number.isInteger(v.chips) ||
    !cast[v.opponent] ||
    (v.dialogue !== -1 && !cast[v.dialogue])
  )
    throw Error("references");
  if (
    !plain(v.images) ||
    Object.keys(v.images).length > 24 ||
    !Object.entries(v.images).every(
      ([k, x]) =>
        keysafe(k) &&
        typeof x === "string" &&
        x.length < 50000 &&
        /^data:image\/webp;base64,[a-zA-Z0-9+/=]+$/.test(x),
    )
  )
    throw Error("album");
  return v;
}
export const slotKey = (id: string) => "veynholm.v3." + id;
export function load(id: string) {
  for (const k of [slotKey(id), slotKey(id) + ".bak"]) {
    try {
      const r = localStorage.getItem(k);
      if (r) return parseSave(r);
    } catch {}
  }
  return null;
}
export function save(id: string, s: State) {
  const k = slotKey(id),
    raw = JSON.stringify(s),
    prev = localStorage.getItem(k);
  if (prev) {
    try {
      parseSave(prev);
      localStorage.setItem(k + ".bak", prev);
    } catch {}
  }
  localStorage.setItem(k, raw);
}
export async function acquire(slot: string): Promise<null | (() => void)> {
  if (!navigator.locks) return null;
  return new Promise((resolve) => {
    void navigator.locks.request(
      slotKey(slot),
      { ifAvailable: true },
      (lock) => {
        if (!lock) {
          resolve(null);
          return;
        }
        return new Promise<void>((release) => resolve(release));
      },
    );
  });
}
