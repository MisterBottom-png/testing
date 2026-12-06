import {
  existsSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  renameSync,
  copyFileSync,
} from "node:fs";
import { createHash, randomUUID } from "node:crypto";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
import {
  catalogue,
  prepare,
  boundedRate,
  ids,
  API,
  decode,
  voices,
} from "../server/providers.mjs";
import { cast, confession, tr } from "../src/content.ts";
import { produced, direction, approved as source } from "../src/voicelines.ts";
const args = process.argv.slice(2),
  cmd = args[0] || "plan",
  approved = JSON.parse(readFileSync("dist/approved-lines.json", "utf8")),
  folder = resolve(process.env.VOICE_BUILD_DIR || ".runtime/voice-production");
const lines = Object.entries(approved)
  .filter(([id]) => produced.includes(id))
  .flatMap(([line, row]) =>
    ["en", "ru", "et"].map((lang) => {
      const hash = createHash("sha256")
        .update(
          JSON.stringify([row[lang], lang, row.voice, ids.speech, direction]),
        )
        .digest("hex");
      return {
        line,
        lang,
        voice: row.voice,
        characters: [...row[lang]].length,
        maximum: Buffer.byteLength(row[lang]) * 0.00004 * 1.05,
        hash,
        direction,
      };
    }),
  );
/** Who speaks an approved line, for the plan (no line text, no spoilers). */
function speaker(id) {
  if (id === "oren") return "Oren";
  if (id === "nele") return "Nele";
  if (id.startsWith("r") || id === "y.conditional") return "Eda";
  if (id.startsWith("k.")) return id.startsWith("k.marta") ? "Marta" : "Tomas";
  const n = Number(id.match(/^[pfawxel](\d+)/)?.[1]);
  return cast[n]?.name ?? "?";
}
if (cmd === "plan") {
  const sum = (lang) =>
    lines
      .filter((l) => !lang || l.lang === lang)
      .reduce((s, l) => s + l.maximum, 0);
  console.log(
    JSON.stringify(
      {
        kind: "one-time production · dry run",
        model: ids.speech,
        direction,
        lines: produced.length,
        clips: lines.length,
        perLanguage: { en: sum("en"), ru: sum("ru"), et: sum("et") },
        upperUSD: sum(),
        list: produced.map((id) => ({
          id,
          speaker: speaker(id),
          voice: approved[id]?.voice,
        })),
        items: lines,
      },
      null,
      2,
    ),
  );
} else if (cmd === "list") {
  const m = await catalogue("speech");
  console.log(
    JSON.stringify(
      { model: m.id, voices: m.supported_voices, pricing: m.pricing },
      null,
      2,
    ),
  );
} else if (cmd === "validate") {
  // 1. The approved list itself: complete, current and exact.
  const problems = [];
  for (const id of produced) {
    const row = approved[id];
    if (!row) {
      problems.push(
        id + ": not in dist/approved-lines.json (run npm run build)",
      );
      continue;
    }
    for (const lang of ["en", "ru", "et"]) {
      if (!row[lang]?.trim()) problems.push(id + "/" + lang + ": empty");
      else if (row[lang] !== tr(source[id].text, lang))
        problems.push(id + "/" + lang + ": stale build (run npm run build)");
    }
    if (!voices.includes(row.voice)) problems.push(id + ": unknown voice");
  }
  for (const lang of ["en", "ru", "et"])
    if (approved.oren?.[lang] !== tr(confession, lang))
      problems.push("oren/" + lang + ": differs from the authored line");
  if (new Set(produced).size !== produced.length)
    problems.push("duplicate line ids");
  // 2. Recordings, when a production folder exists.
  let recorded = 0,
    waiting = 0;
  for (const l of lines) {
    const f = folder + "/" + l.hash + ".mp3";
    if (!existsSync(f)) {
      waiting++;
      continue;
    }
    recorded++;
    const check = spawnSync(
      "ffmpeg",
      ["-hide_banner", "-i", f, "-af", "volumedetect", "-f", "null", "-"],
      { encoding: "utf8" },
    );
    const peak = Number(check.stderr.match(/max_volume:\s*(-?[\d.]+) dB/)?.[1]);
    const ok = check.status === 0 && Number.isFinite(peak) && peak > -55;
    console.log(
      l.line,
      l.lang,
      ok ? "decodable, audible" : "invalid or silent",
    );
    if (!ok) problems.push(l.line + "/" + l.lang + ": invalid or silent clip");
  }
  for (const p of problems) console.log("problem:", p);
  console.log(
    JSON.stringify({
      lines: produced.length,
      clips: lines.length,
      recorded,
      notRecordedYet: waiting,
      problems: problems.length,
    }),
  );
  if (problems.length) process.exitCode = 1;
} else if (cmd === "install") {
  if (process.env.VOICE_CACHE_TERMS_APPROVED !== "yes")
    throw Error("Reviewed recording rights required.");
  const dst = resolve("public/voices");
  mkdirSync(dst, { recursive: true });
  const book = JSON.parse(readFileSync(folder + "/ledger.json", "utf8")),
    manifest = {};
  for (const l of lines) {
    if (book[l.hash]?.status !== "recorded") continue;
    const file = folder + "/" + l.hash + ".mp3";
    if (!existsSync(file)) continue;
    const result = spawnSync(
        "ffmpeg",
        ["-hide_banner", "-i", file, "-af", "volumedetect", "-f", "null", "-"],
        { encoding: "utf8" },
      ),
      peak = Number(result.stderr.match(/max_volume:\s*(-?[\d.]+) dB/)?.[1]);
    if (result.status !== 0 || !(peak > -55))
      throw Error("Missing or silent approved clip: " + l.hash);
    copyFileSync(file, dst + "/" + l.hash + ".mp3");
    manifest[l.line + "/" + l.lang] = {
      file: l.hash + ".mp3",
      text: approved[l.line][l.lang],
      voice: l.voice,
      model: ids.speech,
      direction: l.direction,
    };
  }
  writeFileSync(dst + "/manifest.json", JSON.stringify(manifest));
  console.log(
    "Prepared approved clips for the next build:",
    Object.keys(manifest).length,
  );
} else if (cmd === "produce" || cmd === "audition") {
  const cap = Number(process.env.PRODUCTION_BUDGET_USD);
  if (
    !process.env.OPENROUTER_API_KEY ||
    !(cap > 0) ||
    process.env.VOICE_CACHE_TERMS_APPROVED !== "yes"
  )
    throw Error(
      "Set a production budget, server key and reviewed recording rights first.",
    );
  const chosen =
    cmd === "audition"
      ? lines.filter((l) => l.line === args[1] && l.lang === args[2])
      : lines;
  if (!chosen.length) throw Error("Select one approved line and language.");
  const model = await catalogue("speech");
  mkdirSync(folder, { recursive: true });
  const book = folder + "/ledger.json",
    ledger = existsSync(book) ? JSON.parse(readFileSync(book)) : {};
  const persist = () => {
    writeFileSync(book + ".tmp", JSON.stringify(ledger), { mode: 0o600 });
    renameSync(book + ".tmp", book);
  };
  const { openSync, closeSync, unlinkSync } = await import("node:fs");
  const lock = folder + "/production.lock",
    fd = openSync(lock, "wx");
  try {
    for (const l of chosen) {
      if (ledger[l.hash]) continue;
      const body = prepare(
          "speech",
          { line: l.line, lang: l.lang },
          approved,
          model,
        ),
        upper = boundedRate(model, "speech", body),
        spent = Object.values(ledger).reduce((a, r) => a + r.upper, 0);
      if (spent + upper > cap) throw Error("production cap");
      ledger[l.hash] = {
        upper,
        status: "reserved",
        line: l.line,
        lang: l.lang,
        voice: l.voice,
        model: model.id,
      };
      persist();
      const r = await fetch(API + "v1/audio/speech", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.OPENROUTER_API_KEY,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15000),
        redirect: "error",
      });
      if (!r.ok || !r.headers.get("content-type")?.startsWith("audio/"))
        throw Error("provider failed; reservation retained for review");
      const b = Buffer.from(await r.arrayBuffer());
      if (b.length < 96 || b.length > 1200000) throw Error("invalid recording");
      writeFileSync(folder + "/" + l.hash + ".mp3", b);
      ledger[l.hash].status = "recorded";
      persist();
    }
  } finally {
    closeSync(fd);
    unlinkSync(lock);
  }
} else throw Error("Use plan, list, audition, produce or validate.");
