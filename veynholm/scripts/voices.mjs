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
} from "../server/providers.mjs";
const args = process.argv.slice(2),
  cmd = args[0] || "plan",
  approved = JSON.parse(readFileSync("dist/approved-lines.json", "utf8")),
  folder = resolve(process.env.VOICE_BUILD_DIR || ".runtime/voice-production");
const lines = Object.entries(approved)
  .filter(
    ([id]) =>
      id === "oren" ||
      id === "nele" ||
      id.startsWith("r") ||
      /^p[0-5]$/.test(id),
  )
  .flatMap(([line, row]) =>
    ["en", "ru", "et"].map((lang) => {
      const direction = "neutral, unhurried",
        hash = createHash("sha256")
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
if (cmd === "plan") {
  console.log(
    JSON.stringify(
      {
        kind: "one-time production · dry run",
        model: ids.speech,
        clips: lines.length,
        upperUSD: lines.reduce((s, l) => s + l.maximum, 0),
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
  for (const l of lines) {
    const f = folder + "/" + l.hash + ".mp3";
    if (!existsSync(f)) {
      console.log(l.line, l.lang, "missing");
      continue;
    }
    const check = spawnSync(
      "ffmpeg",
      ["-hide_banner", "-i", f, "-af", "volumedetect", "-f", "null", "-"],
      { encoding: "utf8" },
    );
    const peak = Number(check.stderr.match(/max_volume:\s*(-?[\d.]+) dB/)?.[1]);
    console.log(
      l.line,
      l.lang,
      check.status === 0 && Number.isFinite(peak) && peak > -55
        ? "decodable, audible"
        : "invalid or silent",
    );
  }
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
