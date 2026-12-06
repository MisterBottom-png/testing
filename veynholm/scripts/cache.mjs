import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { cast, confession, secondLine, tr } from "../src/content.ts";
import { reactions } from "../src/words.ts";
import { voices } from "../server/providers.mjs";
const approved = {};
for (const [id, line, i] of [
  ...cast.map((c) => ["p" + c.id, c.line, c.id % 6]),
  ["oren", confession, 6],
  ["nele", secondLine, 3],
  ...Object.entries(reactions).map(([k, l]) => ["r" + k, l, 1]),
])
  approved[id] = {
    en: tr(line, "en"),
    ru: tr(line, "ru"),
    et: tr(line, "et"),
    voice: voices[i],
  };
writeFileSync("dist/approved-lines.json", JSON.stringify(approved));
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((f) =>
    f.isDirectory() ? files(dir + "/" + f.name) : [dir + "/" + f.name],
  );
}
const source = readFileSync("scripts/worker-source.js", "utf8");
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
    .update(source)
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
    source,
);
