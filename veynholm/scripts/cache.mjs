import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { tr } from "../src/content.ts";
import { approved as source } from "../src/voicelines.ts";
import { voices } from "../server/providers.mjs";
const approved = {};
for (const [id, { text, voice }] of Object.entries(source))
  approved[id] = {
    en: tr(text, "en"),
    ru: tr(text, "ru"),
    et: tr(text, "et"),
    voice: voices[voice],
  };
writeFileSync("dist/approved-lines.json", JSON.stringify(approved));
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((f) =>
    f.isDirectory() ? files(dir + "/" + f.name) : [dir + "/" + f.name],
  );
}
const worker = readFileSync("scripts/worker-source.js", "utf8");
const manifest = Object.fromEntries(
  files("dist")
    .filter((p) => !p.endsWith("sw.js"))
    .sort()
    .map((p) => [
      p.slice(4),
      createHash("sha256").update(readFileSync(p)).digest("hex"),
    ]),
);
const name =
  "veynholm-" +
  createHash("sha256")
    .update(worker)
    .update(JSON.stringify(manifest))
    .digest("hex")
    .slice(0, 16);
writeFileSync(
  "dist/sw.js",
  "const EDITION=" +
    JSON.stringify(manifest) +
    ", NAME=" +
    JSON.stringify(name) +
    ";\n" +
    worker,
);
