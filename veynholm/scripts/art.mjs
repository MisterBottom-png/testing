/**
 * Build-time art with an image model on OpenRouter. Never used by the game at runtime.
 *
 *   node --env-file=.env scripts/art.mjs plan              list every image, no paid calls
 *   node --env-file=.env scripts/art.mjs generate <id|all> make images within ART_BUDGET_USD
 *   node --env-file=.env scripts/art.mjs edit <id> <file>  paint over an input image
 *   node scripts/art.mjs validate                          check finished files
 *   node scripts/art.mjs optimise <id|all>                 (re)make the game files from the raw ones
 *
 * Request shape follows the model page for openai/gpt-image-2.6-sunburst
 * (POST /api/v1/images; aspect_ratio, quality, background, output_format,
 * input_references). The model has no size parameter; the game files are
 * resized here. A "complexity" field is only a provider passthrough with no
 * documented values, so it is not sent.
 *
 * The ledger (.runtime/art-ledger.json) records every paid call. An id that
 * is done is never paid for again; an id whose call was sent but not recorded
 * is refused until --force is given, so a crash cannot pay twice.
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { cast, sites, tr } from "../src/content.ts";
import { looks, cloth } from "../src/looks.ts";

const MODEL = "openai/gpt-image-2.6-sunburst",
  ENDPOINT = "https://openrouter.ai/api/v1/images",
  BUDGET = Number(process.env.ART_BUDGET_USD || 5),
  LEDGER = resolve(".runtime/art-ledger.json"),
  SRC = "docs/art-source",
  GAME = "public/art",
  args = process.argv.slice(2),
  cmd = args[0] || "plan",
  force = args.includes("--force"),
  dry = args.includes("--dry-run") || !process.env.OPENROUTER_API_KEY;

/* ---------- what to make ---------- */

const STYLE =
  "Painterly stylised 3D game art with soft hand-painted textures, layered warm and cool light, " +
  "strong simple silhouettes and slightly chunky proportions. Autumn in a small walled Baltic trading " +
  "town in the year 1349: limewashed plaster, dark oak timber frames, red clay roof tiles, wet cobbles, " +
  "river mist. Colour palette: deep river teal #173840, grey-green slate #42706B, roof-tile red #AC452A, " +
  "ochre #E39646 and warm candle flame #F5D294. Calm, grounded and humane. " +
  "Absolutely no writing: no letters, words, numbers, runes or symbols anywhere in the image.";

const outfit = (() => {
  // The comment above each resident in looks.ts is a plain outfit note (only some have one).
  const src = readFileSync("src/looks.ts", "utf8"),
    notes = {};
  for (const m of src.matchAll(/\/\/ (\d+) [^,\n]+, [^:\n]+: ([^\n]+)/g)) notes[+m[1]] = m[2].trim().replace(/\.$/, "");
  return notes;
})();
const colourName = (n) => {
  const named = Object.entries(cloth).find(([, v]) => v === n)?.[0];
  return (
    {
      river: "deep teal", ink: "dark blue-grey", charcoal: "charcoal", slate: "grey-green", sage: "pale sage",
      teal: "dark teal", moss: "moss green", olive: "olive", tile: "tile red", brick: "red-brown", madder: "madder red",
      wine: "wine red", rust: "rust", ochre: "ochre", mustard: "mustard", amber: "amber", flame: "pale gold",
      linen: "cream linen", oat: "oatmeal", peach: "faded peach", umber: "umber", dun: "dun brown", ash: "ash grey",
      leather: "brown leather",
    }[named] ?? "plain"
  );
};
const ageWord = ["young", "adult", "middle-aged", "old"];
const an = (w) => (/^[aeiou]/i.test(w) ? "an " : "a ") + w;
const propWord = {
  linen: "a folded linen sheet", sack: "a flour sack", jug: "a clay jug", hoop: "a barrel hoop", peel: "a baker's peel",
  shuttle: "a weaving shuttle", loaves: "a basket of loaves", board: "a writing board", scales: "a pair of hand scales",
  tape: "a measuring cord", pole: "a ferry pole", keys: "a ring of keys", bolt: "a bolt of cloth", whip: "a carter's whip",
  candles: "a bundle of candles", rope: "a coil of rope", scroll: "a rolled petition", spade: "a spade",
  laundry: "a basket of laundry", staves: "barrel staves", herbs: "a bunch of herbs", staff: "an official's staff",
  bell: "a small hand bell", book: "an old book", mortar: "a mortar and pestle",
};
/** Plain description of a resident's looks from looks.ts (no story). */
function looksOf(id) {
  const l = looks[id];
  if (outfit[id]) return outfit[id];
  const hairWord = { short: "short", curly: "curly", braid: "braided", bun: "pinned-up", bald: "no", long: "long", crop: "cropped" }[l.hairStyle];
  const head = l.headwear === "bare" ? `${hairWord} hair` : an(colourName(l.hat)) + " " + l.headwear;
  const garment = l.garment === "dress" ? "wool dress" : `wool ${l.garment}`;
  return [
    head,
    `${an(colourName(l.main))} ${garment} with ${colourName(l.second)} trim`,
    l.apron ? an(colourName(l.apron)) + " apron" : "",
    l.face.beard !== "none" ? (l.face.beard === "full" ? "a full beard" : `a ${l.face.beard}`) : "",
    l.stoop > 0.3 ? "a stoop" : "",
    l.dust ? "dust on the clothes" : "",
  ]
    .filter(Boolean)
    .join(", ");
}
const person = (id, withProp = true) => {
  const l = looks[id],
    role = tr(cast[id].role, "en").toLowerCase(),
    age = ageWord[l.age];
  return (
    `${an(age)} ${l.sex === "f" ? "woman" : "man"} who is the town's ${role}, with ${looksOf(id)}` +
    (withProp ? `, holding ${propWord[l.prop] ?? an(l.prop)}` : "")
  );
};

/** Every image, in priority order. */
function items() {
  const list = [];
  const add = (o) => list.push({ quality: "medium", background: "opaque", aspect: "1:1", refs: [], ...o });
  add({
    id: "style-sheet",
    group: "style",
    aspect: "3:2",
    prompt:
      STYLE +
      " A style reference sheet laid out on a plain warm grey background: on the left, three townspeople " +
      "standing full length (a woman in a linen coif and laced wool dress, a miller in a dusty pinafore, " +
      "a clerk in a dark wool coat with a satchel); on the right, neat swatches of the town's materials — " +
      "plaster, oak beam, roof tile, cobblestone, wet paving, floorboards, wool, linen and leather — each as " +
      "a small square sample. Even studio light from the front-left.",
  });
  for (let id = 0; id < cast.length; id++)
    add({
      id: "resident-" + id,
      group: "residents",
      aspect: "3:2",
      refs: ["style-sheet", ...(id < 6 ? [`public/art/resident-${id}.webp`] : [])],
      prompt:
        STYLE +
        ` Character turnaround sheet of ${person(id)}. Three full-length views side by side on a plain light ` +
        "grey background: front, side and back, same pose, same scale, feet on one line, even light. " +
        (id < 6 ? "Keep the face, hair and clothes of the person in the second reference image. " : "") +
        "Match the look of the first reference image.",
    });
  for (let id = 0; id < cast.length; id++)
    add({
      id: "face-" + id,
      group: "faces",
      // Shown at 256 px, so low quality is enough.
      quality: "low",
      game: { size: [256, 256] },
      refs: ["style-sheet", "resident-" + id],
      prompt:
        STYLE +
        ` A flat, front-facing face texture for a 3D game head: the face of ${person(id, false)}, seen straight on, ` +
        "eyes open and level, mouth closed and relaxed, lit evenly with no shadows and no highlights, " +
        "filling the square from hairline to chin, ears just at the edges, skin colour continuing to the " +
        "edges of the image. Simple painted shapes, not a photograph. Match the person in the second reference image.",
    });
  for (let id = 6; id < cast.length; id++)
    add({
      id: "portrait-" + id,
      group: "portraits",
      game: { size: [400, 400] },
      refs: ["public/art/resident-3.webp", "resident-" + id],
      prompt:
        STYLE +
        ` A head-and-shoulders portrait for a dialogue card: ${person(id)}, three-quarter view, calm ` +
        "expression, soft warm light from one side and cool light from the other, simple dark painted " +
        "background. Match the framing and painting style of the first reference image and the " +
        "person in the second.",
    });
  const targets = [
    ["gate", "the town gate at a quarter past five in the evening in steady rain"],
    ["bridge", "the mill bridge at a quarter to seven in the evening, last light and lanterns"],
    ["mortuary", "a calm, dignified mortuary room lit by candles, a covered shape on a table, nothing graphic"],
    ["market", "the market square at noon in autumn sun"],
    ["inn", "the inn's main room in the evening, firelight and benches"],
  ];
  for (const [k, what] of targets)
    add({
      id: "target-" + k,
      group: "targets",
      aspect: "1:2",
      edit: true,
      input: `docs/art-source/targets/input-${k}.png`,
      refs: ["style-sheet"],
      prompt:
        STYLE +
        ` Paint over this game screenshot of ${what}. Keep the camera, the layout of buildings and the ` +
        "people where they are; repaint everything in the finished look: richer light and shadow, painted " +
        "textures, mist and depth. Remove all interface elements.",
    });
  const tex = [
    ["plaster", "limewashed plaster wall with faint patches and soft stains"],
    ["timber", "dark weathered oak beam, grain running left to right"],
    ["rooftile", "overlapping red clay roof tiles in neat rows"],
    ["cobbles", "rounded wet cobblestones with dark gaps"],
    ["paving", "large square stone paving slabs of a town square"],
    ["floor", "worn wooden floorboards running left to right"],
  ];
  for (const [k, what] of tex)
    add({
      id: "tex-" + k,
      group: "textures",
      game: { size: [1024, 1024], tile: true },
      refs: ["style-sheet"],
      prompt:
        STYLE +
        ` A seamless tileable texture, seen straight on, flat even light with no shadows from one side: ${what}. ` +
        "The pattern must continue across all four edges so copies can be laid side by side without a seam.",
    });
  const decals = [
    ["hands", "a few painted handprints in faded ochre on plaster, as if left long ago"],
    ["moss", "a patch of soft green moss spreading from one corner"],
    ["damp", "a soft dark damp stain on a wall, fading at its edges"],
    ["puddle", "a shallow rain puddle seen from above, reflecting a grey sky"],
    ["ruts", "two muddy wheel ruts seen from above"],
  ];
  for (const [k, what] of decals)
    add({
      id: "decal-" + k,
      group: "decals",
      quality: "low",
      background: "transparent",
      game: { size: [512, 512] },
      refs: ["style-sheet"],
      prompt: STYLE + ` A single decal on a fully transparent background: ${what}. Soft edges, nothing else in the image.`,
    });
  const trades = [...new Set(sites.map((s) => s.kind).filter(Boolean))];
  for (const k of trades)
    add({
      id: "sign-" + k,
      group: "signs",
      quality: "low",
      background: "transparent",
      game: { size: [512, 512] },
      refs: ["style-sheet"],
      prompt:
        STYLE +
        ` A painted wooden hanging shop sign on a wrought-iron bracket, on a fully transparent background. ` +
        `The sign shows only a simple picture for the trade "${k}" — no letters or words at all.`,
    });
  for (const [k, what] of [
    ["hills-far", "far blue-grey hills fading into haze"],
    ["hills-near", "nearer low wooded hills in autumn colours, seen from far away"],
    ["mist", "a low, thin band of pale river mist, fading out at top and bottom"],
    ["cathedral-mist", "a soft, thick band of pale mist, denser in the middle, fading out at top and bottom"],
  ])
    add({
      id: "backdrop-" + k,
      group: "backdrops",
      aspect: "3:1",
      background: "transparent",
      game: { size: [2048, 512] },
      // No style sheet here: it shows a town, and the model copied it in.
      refs: [],
      prompt:
        STYLE +
        ` A wide horizontal backdrop layer on a fully transparent background: ${what}, ` +
        "stretching evenly across the whole width with no focal point, open sky above left transparent. " +
        "Landscape only: no buildings, walls, towers, roofs, boats, people, animals, stalls or foreground objects, " +
        "and nothing at the left or right edge that would not repeat side by side.",
    });
  const book = [
    ["paper", "1:1", "opaque", [1024, 1024], "a sheet of old handmade paper, warm and slightly uneven, empty"],
    ["paper-dark", "1:1", "opaque", [1024, 1024], "a sheet of darker parchment, empty, gently worn edges"],
    ["seal", "1:1", "transparent", [256, 256], "a round red wax seal pressed with a simple tree shape"],
    ["ornament", "3:1", "transparent", [1024, 256], "a thin hand-drawn ink ornament rule with small leaves"],
    ["map", "1:1", "opaque", [1024, 1024], "a hand-drawn ink and wash map of a small walled river town seen from above, with a river, a bridge, a square, a cathedral and lanes, all unlabelled"],
  ];
  for (const [k, aspect, background, size, what] of book)
    add({
      id: "book-" + k,
      group: "journal",
      aspect,
      background,
      game: { size },
      // No style sheet: it shows a town scene, and the model copied it in.
      refs: [],
      prompt:
        STYLE +
        ` A single flat item for a journal page, seen straight on and filling the image: ${what}. ` +
        "Only that item: no people, buildings, street scene, table, book, hands, frame or border around it.",
    });
  return list;
}

/* ---------- ledger and cost ---------- */

// A copy is kept in the repository so a fresh checkout never pays twice.
const COPY = `${SRC}/ledger.json`;
const ledger = existsSync(LEDGER)
  ? JSON.parse(readFileSync(LEDGER, "utf8"))
  : existsSync(COPY)
    ? JSON.parse(readFileSync(COPY, "utf8"))
    : { items: {}, calls: [] };
const save = () => {
  mkdirSync(dirname(LEDGER), { recursive: true });
  writeFileSync(LEDGER, JSON.stringify(ledger, null, 2));
  mkdirSync(SRC, { recursive: true });
  writeFileSync(COPY, JSON.stringify(ledger, null, 2));
};
const spent = () => ledger.calls.reduce((t, c) => t + (c.cost || 0), 0);
const qualityScale = { low: 0.35, medium: 1, high: 3, auto: 1 };
/** Estimated cost from the real medium test call when there is one. */
function estimate(it) {
  const medium = ledger.calls.find((c) => c.quality === "medium" && c.cost)?.cost ?? 0.06,
    wide = it.aspect === "1:1" ? 1 : 1.3,
    refs = (it.refs.length + (it.input ? 1 : 0)) * 0.009;
  return medium * qualityScale[it.quality] * wide + refs;
}
const hash = (it) =>
  createHash("sha256")
    .update(JSON.stringify([MODEL, it.prompt, it.aspect, it.quality, it.background, it.refs, it.input ?? ""]))
    .digest("hex")
    .slice(0, 16);
const rawPath = (it) => `${SRC}/${it.group}/${it.id}.png`;

/* ---------- image helpers (ImageMagick) ---------- */

const magick = (...a) => {
  const r = spawnSync("convert", a, { encoding: "utf8" });
  if (r.status) throw new Error("convert failed: " + r.stderr.slice(0, 300));
  return r.stdout.trim();
};
const probe = (file, fmt) => magick(file, "-format", fmt, "info:");
const dataUrl = (file) => {
  const mime = file.endsWith(".webp") ? "image/webp" : file.endsWith(".jpg") ? "image/jpeg" : "image/png";
  return `data:${mime};base64,${readFileSync(file).toString("base64")}`;
};
const refFile = (ref, all) => {
  if (ref.includes("/")) return ref;
  const it = all.find((x) => x.id === ref);
  return it && existsSync(rawPath(it)) ? rawPath(it) : null;
};

function optimise(it) {
  if (!it.game) return;
  const raw = rawPath(it),
    [w, h] = it.game.size,
    out = `${GAME}/${it.group}/${it.id}.webp`;
  mkdirSync(dirname(out), { recursive: true });
  if (it.game.tile) {
    // Make the edges meet: blend the image with a copy shifted by half, using a
    // soft mask that hides the copy's seam in the middle and the original's at the edges.
    const tmp = `.runtime/tile-${it.id}.png`;
    magick(raw, "-resize", `${w}x${h}!`, tmp);
    magick(
      tmp,
      "(", "+clone", "-roll", `+${w / 2}+${h / 2}`, ")",
      "(", "-size", `${w}x${h}`, "radial-gradient:white-black", "-evaluate", "pow", "0.6", ")",
      "-compose", "over", "-composite",
      "-quality", "86", out,
    );
  } else {
    magick(raw, "-resize", `${w}x${h}!`, "-quality", "86", ...(it.background === "transparent" ? ["-define", "webp:alpha-quality=90"] : []), out);
  }
  return out;
}

/* ---------- the paid call ---------- */

async function call(it, all, input) {
  const refs = [];
  if (input) refs.push(input);
  for (const r of it.refs) {
    const f = refFile(r, all);
    if (f) refs.push(f);
    else if (!r.includes("/")) throw new Error(`${it.id}: reference ${r} is not made yet`);
  }
  const body = {
    model: MODEL,
    prompt: it.prompt,
    n: 1,
    aspect_ratio: it.aspect,
    quality: it.quality,
    background: it.background,
    output_format: "png",
    response_format: "b64_json",
    ...(refs.length
      ? { input_references: refs.map((f) => ({ type: "image_url", image_url: { url: dataUrl(f) } })) }
      : {}),
  };
  const h = hash(it);
  ledger.items[it.id] = { id: it.id, hash: h, model: MODEL, aspect: it.aspect, quality: it.quality, status: "sent", at: new Date().toISOString() };
  save();
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(600000),
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = {};
  }
  if (!res.ok) {
    // Failed generations are not billed (all-or-nothing billing).
    ledger.items[it.id].status = "failed";
    ledger.items[it.id].error = `${res.status} ${(json.error?.message || text).slice(0, 200)}`;
    save();
    const e = new Error(`${it.id}: HTTP ${res.status} ${ledger.items[it.id].error}`);
    e.status = res.status;
    throw e;
  }
  const b64 = json.data?.[0]?.b64_json,
    cost = Number(json.usage?.cost);
  ledger.calls.push({
    id: it.id,
    hash: h,
    model: MODEL,
    aspect: it.aspect,
    quality: it.quality,
    cost: Number.isFinite(cost) ? cost : null,
    tokens: json.usage ? { in: json.usage.prompt_tokens, out: json.usage.completion_tokens } : null,
    refs: refs.map((f) => f.replace(/^.*?(docs|public)\//, "$1/")),
    at: new Date().toISOString(),
  });
  if (!b64) {
    ledger.items[it.id].status = "no-image";
    save();
    throw new Error(`${it.id}: no image in the response`);
  }
  mkdirSync(dirname(rawPath(it)), { recursive: true });
  writeFileSync(rawPath(it), Buffer.from(b64, "base64"));
  Object.assign(ledger.items[it.id], {
    status: "done",
    cost: Number.isFinite(cost) ? cost : null,
    size: probe(rawPath(it), "%wx%h"),
  });
  save();
  optimise(it);
  return Number.isFinite(cost) ? cost : null;
}

/* ---------- commands ---------- */

const all = items();
const pick = (id) => (id === "all" || !id ? all : all.filter((x) => x.id === id || x.group === id));

if (cmd === "plan") {
  let total = 0;
  for (const it of all) {
    const e = estimate(it),
      st = ledger.items[it.id]?.status ?? "todo";
    total += st === "done" ? 0 : e;
    console.log(
      [it.id.padEnd(22), it.aspect.padEnd(4), it.quality.padEnd(6), it.background.padEnd(11), ("~$" + e.toFixed(3)).padEnd(8), st].join(" "),
    );
    if (args.includes("--prompts")) console.log("    " + it.prompt + (it.refs.length ? "\n    refs: " + it.refs.join(", ") : ""));
  }
  console.log(
    `\n${all.length} images. Spent $${spent().toFixed(3)}. Remaining estimate $${total.toFixed(2)} ` +
      `(${ledger.calls.some((c) => c.cost) ? "from the real test call" : "a guess until the test call"}). Budget $${BUDGET.toFixed(2)}.`,
  );
} else if (cmd === "generate" || cmd === "edit") {
  const list = cmd === "edit" ? pick(args[1]) : pick(args[1]);
  if (!list.length) throw new Error("No such image: " + args[1]);
  const input = cmd === "edit" ? args[2] : null;
  if (cmd === "edit" && (!input || !existsSync(input))) throw new Error("edit needs an input image that exists");
  if (dry) console.log("Dry run: no key or --dry-run given, so no paid calls.");
  let made = 0,
    skipped = [];
  for (const it of list) {
    const st = ledger.items[it.id];
    if (st?.status === "done" && existsSync(rawPath(it))) continue;
    if (st?.status === "sent" && !force) {
      console.log(`${it.id}: a call was sent but never recorded; check OpenRouter activity, then rerun with --force.`);
      continue;
    }
    const inp = input ?? (it.edit ? it.input : null);
    if (it.edit && (!inp || !existsSync(inp))) {
      console.log(`${it.id}: needs its input screenshot ${it.input}; skipped.`);
      continue;
    }
    const e = estimate(it);
    if (spent() + e > BUDGET) {
      skipped.push(it.id);
      continue;
    }
    if (dry) {
      console.log(`would make ${it.id} (~$${e.toFixed(3)})`);
      continue;
    }
    try {
      const c = await call(it, all, inp);
      made++;
      console.log(`${it.id}: done, cost ${c == null ? "not reported" : "$" + c.toFixed(4)}; spent $${spent().toFixed(3)} of $${BUDGET.toFixed(2)}`);
      if (c == null) {
        console.log("The response gave no cost, so the budget cannot be tracked. Stopping paid calls.");
        break;
      }
    } catch (err) {
      console.log(String(err.message));
      if (err.status === 401 || err.status === 402 || err.status === 403) {
        console.log("Key refused or out of credit. Stopping paid calls.");
        break;
      }
    }
  }
  if (skipped.length) console.log(`Budget reached. Not made: ${skipped.join(", ")}`);
  console.log(`Made ${made}. Spent $${spent().toFixed(3)} of $${BUDGET.toFixed(2)}.`);
} else if (cmd === "optimise") {
  for (const it of pick(args[1])) if (existsSync(rawPath(it))) console.log(optimise(it) || it.id + ": no game file");
} else if (cmd === "validate") {
  let bad = 0,
    done = 0;
  for (const it of all) {
    const raw = rawPath(it);
    if (!existsSync(raw)) continue;
    done++;
    const problems = [];
    const sd = Number(probe(raw, "%[fx:standard_deviation]"));
    if (sd < 0.02) problems.push("looks blank");
    if (it.background === "transparent" && probe(raw, "%[opaque]") === "True") problems.push("no transparency");
    if (it.game) {
      const out = `${GAME}/${it.group}/${it.id}.webp`;
      if (!existsSync(out)) problems.push("no game file");
      else {
        const [w, h] = probe(out, "%w %h").split(" ").map(Number);
        if (w !== it.game.size[0] || h !== it.game.size[1]) problems.push(`game file is ${w}x${h}`);
        if (it.game.tile) {
          // Seam check: edge-to-edge difference should look like any neighbouring rows.
          const edge = Number(magick(out, "(", "+clone", "-roll", "+1+0", ")", "-compose", "difference", "-composite", "-crop", "1x100%+0+0", "-format", "%[fx:mean]", "info:")),
            inner = Number(magick(out, "(", "+clone", "-roll", "+1+0", ")", "-compose", "difference", "-composite", "-crop", `1x100%+${it.game.size[0] / 3}+0`, "-format", "%[fx:mean]", "info:"));
          if (edge > inner * 2 + 0.01) problems.push(`seam (edge ${edge.toFixed(3)} vs ${inner.toFixed(3)})`);
        }
        if (statSync(out).size > 600_000) problems.push("game file over 600 KB");
      }
    }
    if (problems.length) bad++;
    console.log(it.id.padEnd(22), problems.length ? "PROBLEM: " + problems.join("; ") : "ok");
  }
  console.log(`${done} of ${all.length} made, ${bad} with problems.`);
  if (bad) process.exitCode = 1;
} else if (cmd === "provenance") {
  // Rewrites the generated-art section of docs/PROVENANCE.md from the ledger.
  const start = "<!-- art:start -->",
    end = "<!-- art:end -->",
    file = "docs/PROVENANCE.md",
    doc = readFileSync(file, "utf8"),
    cell = (t) => String(t).replaceAll("|", "/").replaceAll("\n", " "),
    rows = all
      .filter((it) => ledger.items[it.id]?.status === "done")
      .map((it) => {
        const c = [...ledger.calls].reverse().find((x) => x.id === it.id) ?? {},
          prompt = it.prompt.startsWith(STYLE) ? "[style] " + it.prompt.slice(STYLE.length).trim() : it.prompt,
          out = it.game ? "`" + GAME + "/" + it.group + "/" + it.id + ".webp`" : "reference only";
        return `| ${it.id} | ${cell(prompt)} | ${(c.at ?? "").slice(0, 10)} | ${cell((c.refs ?? []).join(", ") || "none")} | ${c.cost == null ? "?" : "$" + c.cost.toFixed(4)} | ${out} |`;
      });
  const section = [
    start,
    "## Generated art",
    "",
    "Made at build time with `" + MODEL + "` through OpenRouter (`scripts/art.mjs`). The game never calls an image model. " +
      "Raw outputs are in `" + SRC + "/<group>/`; the ledger with every paid call is `" + SRC + "/ledger.json`. " +
      `Total spent: $${spent().toFixed(3)} for ${ledger.calls.length} calls.`,
    "",
    "Every prompt starts with the shared style text, shown here once as [style]:",
    "",
    "> " + STYLE,
    "",
    "| Id | Prompt | Date | Edit and reference inputs | Cost | Game file |",
    "| --- | --- | --- | --- | --- | --- |",
    ...rows,
    end,
  ].join("\n");
  writeFileSync(
    file,
    doc.includes(start)
      ? doc.slice(0, doc.indexOf(start)) + section + doc.slice(doc.indexOf(end) + end.length)
      : doc.trimEnd() + "\n\n" + section + "\n",
  );
  console.log(`${rows.length} images written to ${file}`);
} else {
  console.log("Commands: plan [--prompts] | generate <id|group|all> | edit <id> <input> | optimise <id|all> | validate | provenance");
}
