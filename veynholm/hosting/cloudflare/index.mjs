// server/hosted/gateway.mjs
import { DurableObject } from "cloudflare:workers";
import { timingSafeEqual, createHash as createHash2 } from "node:crypto";

// server/hosted/access.mjs
var HOURLY_CAP_USD = 0.18;
var SPEECH_CAP_USD = 0.14;
var DEFAULT_DAILY_CAP_USD = 1;
var playerId = /^[a-f0-9]{64}$/;
function paidPlayers(env) {
  const raw = typeof env?.PAID_PLAYERS === "string" ? env.PAID_PLAYERS : "";
  if (!raw.trim()) return null;
  return new Set(
    raw.split(/[\s,]+/).map((x) => x.trim().toLowerCase()).filter((x) => playerId.test(x))
  );
}
function mayPay(env, player) {
  if (!playerId.test(player || "")) return false;
  const list = paidPlayers(env);
  return list === null || list.has(player);
}
function dailyCap(env) {
  const raw = env?.DAILY_CAP_USD;
  if (raw === void 0 || raw === null || String(raw).trim() === "")
    return DEFAULT_DAILY_CAP_USD;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : DEFAULT_DAILY_CAP_USD;
}
var utcDay = (ms) => Math.floor(ms / 864e5);

// server/hosted/ledger.mjs
var HostedLedger = class {
  constructor(sql, transaction, now = Date.now, cap = () => DEFAULT_DAILY_CAP_USD) {
    this.sql = sql;
    this.transaction = transaction;
    this.now = now;
    this.cap = cap;
    sql.exec(
      "CREATE TABLE IF NOT EXISTS clock (id INTEGER PRIMARY KEY, elapsed INTEGER, last INTEGER)"
    );
    sql.exec("INSERT OR IGNORE INTO clock VALUES(1,0,0)");
    sql.exec(
      "CREATE TABLE IF NOT EXISTS calls (id TEXT PRIMARY KEY, active INTEGER, kind TEXT, model TEXT, upper REAL, actual REAL, units INTEGER, status TEXT, diagnostic TEXT, day INTEGER)"
    );
    try {
      sql.exec("ALTER TABLE calls ADD COLUMN day INTEGER");
    } catch {
    }
    sql.exec("CREATE INDEX IF NOT EXISTS calls_active ON calls(active)");
    sql.exec("CREATE INDEX IF NOT EXISTS calls_day ON calls(day)");
    sql.exec(
      "CREATE TABLE IF NOT EXISTS rate (player TEXT PRIMARY KEY, minute INTEGER, n INTEGER)"
    );
  }
  first(query, ...params) {
    return [...this.sql.exec(query, ...params)][0];
  }
  tick() {
    const now = this.now();
    this.sql.exec(
      "UPDATE clock SET elapsed=elapsed+CASE WHEN last=0 THEN 0 ELSE min(20000,max(0,?-last)) END,last=? WHERE id=1",
      now,
      now
    );
  }
  touch() {
    this.transaction(() => this.tick());
  }
  /** Actual or reserved spend in the rolling active hour. */
  total() {
    return this.first(
      "SELECT coalesce(sum(coalesce(actual,upper)),0) AS total FROM calls WHERE active>(SELECT elapsed-3600000 FROM clock WHERE id=1)"
    ).total;
  }
  /** Actual or reserved spend since midnight UTC. */
  today() {
    return this.first(
      "SELECT coalesce(sum(coalesce(actual,upper)),0) AS total FROM calls WHERE day=?",
      utcDay(this.now())
    ).total;
  }
  usage() {
    return {
      reserved: this.total(),
      hourlyCap: HOURLY_CAP_USD,
      speechCap: SPEECH_CAP_USD,
      daily: this.today(),
      dailyCap: this.cap()
    };
  }
  admit(player) {
    return this.transaction(() => {
      const minute = Math.floor(this.now() / 6e4);
      this.sql.exec("DELETE FROM rate WHERE minute < ?", minute);
      this.sql.exec(
        "INSERT INTO rate VALUES(?,?,1) ON CONFLICT(player) DO UPDATE SET n=n+1",
        player,
        minute
      );
      return this.first("SELECT n FROM rate WHERE player=?", player).n <= 24;
    });
  }
  reserve(id, kind, upper, model) {
    return this.transaction(() => {
      this.tick();
      const committed = this.total() + upper;
      if (!Number.isFinite(upper) || upper <= 0 || committed >= HOURLY_CAP_USD || kind === "speech" && committed > SPEECH_CAP_USD)
        return null;
      if (this.today() + upper > this.cap() + 1e-12) return null;
      this.sql.exec(
        "INSERT OR IGNORE INTO calls(id,active,kind,model,upper,status,day) SELECT ?,elapsed,?,?,?,'reserved',? FROM clock WHERE id=1",
        id,
        kind,
        model,
        upper,
        utcDay(this.now())
      );
      return this.first("SELECT changes() AS n").n === 1 ? { id } : null;
    });
  }
  finish(row, actual, units, status) {
    this.sql.exec(
      "UPDATE calls SET actual=?,units=?,status=?,diagnostic=? WHERE id=?",
      Number.isFinite(actual) && actual >= 0 ? actual : null,
      units,
      status,
      row.diagnostic ? JSON.stringify(row.diagnostic) : null,
      row.id
    );
  }
};

// server/providers.mjs
import { createHash } from "node:crypto";
var ids = {
  dialogue: process.env.DIALOGUE_MODEL || "google/gemini-2.5-flash-lite",
  decision: process.env.DECISION_MODEL || "typesafe/jev-1.14",
  speech: process.env.SPEECH_MODEL || "elevenlabs/eleven-v4-turbo"
};
var API = "https://openrouter.ai/api/";
var catalogCache = /* @__PURE__ */ new Map();
async function catalogue(kind, fetcher = fetch) {
  const cached = catalogCache.get(kind);
  if (cached && Date.now() - cached.at < 3e5 && fetcher === fetch)
    return cached.model;
  const m = { speech: "speech", decision: "decisions", dialogue: "text" }[kind], r = await fetcher(API + "v1/models?output_modalities=" + m, {
    signal: AbortSignal.timeout(6e3),
    redirect: "manual"
  });
  if (!r.ok) throw Error("catalogue unavailable");
  const j = await r.json(), model = j.data?.find((x) => x.id === ids[kind]);
  if (!model) throw Error("model unavailable: " + ids[kind]);
  if (fetcher === fetch) catalogCache.set(kind, { at: Date.now(), model });
  return model;
}
function boundedRate(model, kind, body) {
  if (!model.pricing || !["prompt", "completion"].every(
    (k) => model.pricing[k] !== void 0 && Number.isFinite(Number(model.pricing[k])) && Number(model.pricing[k]) >= 0
  ))
    throw Error("unknown rates");
  const p = Number(model.pricing.prompt), out = Number(model.pricing.completion);
  for (const [k, v] of Object.entries(model.pricing))
    if (![
      "prompt",
      "completion",
      "image",
      "audio",
      "input_audio_cache",
      "web_search",
      "internal_reasoning",
      "input_cache_read",
      "input_cache_write",
      "discount"
    ].includes(k) && Number(v) > 0)
      throw Error("unbounded fee");
  if (kind === "speech") {
    if (out || p > 4e-5) throw Error("unreviewed speech rate");
    return Math.max(1, Buffer.byteLength(body.input)) * p * 1.05;
  }
  if (kind === "decision" && (p > 42e-9 || out > 0) || kind === "dialogue" && (p > 1e-7 || out > 4e-7))
    throw Error("unreviewed model rate");
  return (Buffer.byteLength(JSON.stringify(body)) + 1100) * p * 1.05 + (kind === "dialogue" ? 80 : 0) * out;
}
function prepare(kind, input, approved, model) {
  if (!["en", "ru", "et"].includes(input.lang ?? "en")) throw Error("language");
  const base = { model: ids[kind] };
  if (kind === "decision") {
    if (input.person !== 1 || input.intent !== "conditional" || typeof input.witness !== "boolean")
      throw Error("illegal act");
    return {
      ...base,
      state: {
        speaker: "Eda",
        role: "mill keeper",
        claim: "The clerk gave permission. The conditional two-penny offer is not agreed.",
        visibleWitness: input.witness
      },
      questions: {
        reaction: {
          type: "choice",
          instructions: "How should the keeper answer an unverified claim of permission?",
          criteria: {
            verify: "Seek the clerk when permission is uncertain.",
            witness: "Request a supervised inspection if a witness can be arranged.",
            refuse: "Defer entry until the public opening."
          }
        }
      }
    };
  }
  if (kind === "speech") {
    const l = approved[input.line];
    if (!l || !Object.hasOwn(approved, input.line) || !l[input.lang])
      throw Error("unknown approved line");
    const voice = l.voice;
    if (!model.supported_voices?.includes(voice))
      throw Error("voice unavailable");
    return {
      ...base,
      input: l[input.lang],
      voice,
      response_format: "mp3",
      provider: { options: { elevenlabs: { language_code: input.lang } } }
    };
  }
  if (kind === "dialogue") {
    if (input.intent === "director") {
      if (!Array.isArray(input.eligible) || input.eligible.length < 1 || input.eligible.length > 12 || !input.eligible.every((n) => Number.isInteger(n) && n >= 0 && n < 12))
        throw Error("illegal shortlist");
      return {
        ...base,
        max_tokens: 50,
        temperature: 0,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: "Choose one eligible case index. Return JSON with field index. No other fields."
          },
          { role: "user", content: JSON.stringify(input.eligible) }
        ]
      };
    }
    const reaction = input.intent === "reaction" && input.person === 1 && ["verify", "witness", "refuse"].includes(input.reaction);
    const l = approved[reaction ? "r" + input.reaction : "p" + input.person];
    if (!l || input.intent !== "work" && !reaction)
      throw Error("illegal topic");
    return {
      ...base,
      max_tokens: 64,
      temperature: 0.15,
      reasoning: { enabled: false },
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "Select a delivery for an approved medieval greeting. Return JSON with variant 0 for quiet or 1 for conversational. Preserve the approved line verbatim in line."
        },
        {
          role: "user",
          content: JSON.stringify({
            line: l[input.lang],
            language: input.lang,
            act: "greeting"
          })
        }
      ]
    };
  }
  throw Error("operation");
}
function decode(kind, j, input, approved) {
  if (kind === "decision") {
    const a = j.answers?.reaction, keys = ["verify", "witness", "refuse"];
    if (!a || a.type !== "choice" || !keys.includes(a.choice) || !Number.isFinite(a.confidence) || a.confidence < 0 || a.confidence > 1 || !a.probabilities || Object.keys(a.probabilities).length !== 3 || !keys.every(
      (k) => Number.isFinite(a.probabilities[k]) && a.probabilities[k] >= 0 && a.probabilities[k] <= 1
    ) || Math.abs(Object.values(a.probabilities).reduce((a2, b) => a2 + b, 0) - 1) > 0.02)
      throw Error("invalid decision");
    return {
      public: { choice: a.choice },
      diagnostic: { confidence: a.confidence, probabilities: a.probabilities }
    };
  }
  const data = JSON.parse(j.choices?.[0]?.message?.content || "null");
  if (input.intent === "director") {
    if (!input.eligible.includes(data?.index)) throw Error("invalid selection");
    return { public: { index: data.index } };
  }
  if (![0, 1].includes(data?.variant) || data.line !== approved[input.intent === "reaction" ? "r" + input.reaction : "p" + input.person][input.lang])
    throw Error("invalid line");
  return { public: { variant: data.variant, line: data.line } };
}
async function callProvider(kind, input, { ledger, key, approved, fetcher = fetch, getModel = catalogue }) {
  if (!key) throw Error("missing credentials");
  if (!/^[a-zA-Z0-9-]{8,90}$/.test(input.event || "")) throw Error("event");
  const model = await getModel(kind, fetcher), body = prepare(kind, input, approved, model), upper = boundedRate(model, kind, body), event = createHash("sha256").update(input.event).digest("hex"), row = ledger.reserve(event, kind, upper, model.id);
  if (!row) throw Error("budget or repeated request");
  try {
    const path = {
      dialogue: "v1/chat/completions",
      decision: "alpha/decisions",
      speech: "v1/audio/speech"
    }[kind];
    const r = await fetcher(API + path, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        Accept: kind === "speech" ? "audio/mpeg" : "application/json"
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5500),
      redirect: "manual"
    });
    if (!r.ok) throw Error("provider " + r.status);
    const limit = kind === "speech" ? 12e5 : 32e3;
    const reader = r.body.getReader(), parts = [];
    let n = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      n += value.length;
      if (n > limit) {
        await reader.cancel();
        throw Error("oversize");
      }
      parts.push(value);
    }
    const bytes = Buffer.concat(parts), ct = r.headers.get("content-type") || "";
    if (kind === "speech") {
      if (!ct.startsWith("audio/") || bytes.length < 96 || !(bytes.toString("ascii", 0, 3) === "ID3" || bytes[0] === 255 && (bytes[1] & 224) === 224))
        throw Error("invalid speech");
      ledger.finish(row, null, Buffer.byteLength(body.input), "conservative");
      return { audio: bytes };
    }
    if (!ct.includes("json")) throw Error("invalid content type");
    const j = JSON.parse(bytes.toString()), v = decode(kind, j, input, approved);
    if (v.diagnostic) row.diagnostic = v.diagnostic;
    ledger.finish(row, j.usage?.cost, j.usage?.input_tokens || 0, "completed");
    return v.public;
  } catch (e) {
    ledger.finish(row, null, 0, "uncertain");
    throw e;
  }
}

// server/hosted/payer.mjs
var headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff"
};
var answer = (value, status = 200) => Response.json(value, { status, headers });
var recognized = /^(provider [0-9]{3}|invalid decision|invalid line|invalid speech|unknown rates|invalid content type|unreviewed model rate|unreviewed speech rate|catalogue unavailable|illegal topic|illegal act|The operation was aborted due to timeout)$/;
async function serve(req, { env, ledger, approved, call = callProvider }) {
  const op = new URL(req.url).pathname.slice(1);
  const player = req.headers.get("X-Player") || "";
  const configured = !!env.OPENROUTER_API_KEY;
  const signedIn = /^[a-f0-9]{64}$/.test(player);
  const paidPlayer = signedIn && mayPay(env, player);
  if (op === "status" && req.method === "GET")
    return answer({
      configured,
      live: configured && paidPlayer,
      signedIn,
      // The hashed id is what the owner copies into PAID_PLAYERS.
      playerId: signedIn ? player : "",
      paidPlayer,
      allowList: paidPlayers(env) !== null,
      ...signedIn ? ledger.usage() : { reserved: 0 },
      source: "hosted"
    });
  if (!signedIn) return answer({ status: "sign in" }, 401);
  if (req.method !== "POST" || !["decision", "dialogue", "speech", "active"].includes(op))
    return answer({ status: "operation" }, 404);
  if (!paidPlayer)
    return answer({ status: "authored game", source: "local" }, 403);
  if (!configured)
    return answer({ status: "awaiting owner configuration" }, 503);
  if (!ledger.admit(player)) return answer({ status: "rate limited" }, 429);
  try {
    if (op === "active") {
      ledger.touch();
      return answer({});
    }
    const input = await req.json();
    const result = await call(op, input, {
      ledger,
      key: env.OPENROUTER_API_KEY,
      approved
    });
    return result.audio ? new Response(result.audio, {
      headers: { ...headers, "Content-Type": "audio/mpeg" }
    }) : answer({ ...result, source: "provider" });
  } catch (err) {
    const limited = err.message === "budget or repeated request";
    return answer(
      {
        status: limited ? "budget or repeated request" : op + " unavailable",
        reason: recognized.test(err.message) ? err.message : "request unavailable",
        source: "local"
      },
      limited ? 429 : 503
    );
  }
}

// dist/approved-lines.json
var approved_lines_default = { p0: { en: "Tell me which words are his and which are yours.", ru: "\u0421\u043A\u0430\u0436\u0438, \u043A\u0430\u043A\u0438\u0435 \u0441\u043B\u043E\u0432\u0430 \u0435\u0433\u043E, \u0430 \u043A\u0430\u043A\u0438\u0435 \u0442\u0432\u043E\u0438.", et: "\xDCtle, millised s\xF5nad on tema ja millised sinu.", voice: "sarah" }, p1: { en: "Flour takes a mark better than wax. Mind your sleeves.", ru: "\u041C\u0443\u043A\u0430 \u0434\u0435\u0440\u0436\u0438\u0442 \u043E\u0442\u0442\u0438\u0441\u043A \u043B\u0443\u0447\u0448\u0435 \u0432\u043E\u0441\u043A\u0430. \u0411\u0435\u0440\u0435\u0433\u0438 \u0440\u0443\u043A\u0430\u0432\u0430.", et: "Jahu hoiab j\xE4lge paremini kui vaha. Hoia k\xE4iseid.", voice: "matilda" }, p2: { en: "Shall I enter that under your name?", ru: "\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u044D\u0442\u043E \u043E\u0442 \u0442\u0432\u043E\u0435\u0433\u043E \u0438\u043C\u0435\u043D\u0438?", et: "Kas panen selle sinu nimele kirja?", voice: "daniel" }, p3: { en: "I can seat you together. The talking is your affair.", ru: "\u0423\u0441\u0430\u0434\u0438\u0442\u044C \u0432\u0430\u0441 \u0440\u044F\u0434\u043E\u043C \u044F \u043C\u043E\u0433\u0443. \u0410 \u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C \u0432\u0430\u043C \u0441\u0430\u043C\u0438\u043C.", et: "V\xF5in teid k\xF5rvuti istuma panna. Jutt on teie asi.", voice: "alice" }, p4: { en: "Which winter was it? I remember winters.", ru: "\u041A\u0430\u043A\u0430\u044F \u044D\u0442\u043E \u0431\u044B\u043B\u0430 \u0437\u0438\u043C\u0430? \u0417\u0438\u043C\u044B \u044F \u043F\u043E\u043C\u043D\u044E.", et: "Milline talv see oli? Talved j\xE4\xE4vad mulle meelde.", voice: "george" }, p5: { en: "Come with me. See the painted hands? They point the way to Marta.", ru: "\u0418\u0434\u0438 \u0437\u0430 \u043C\u043D\u043E\u0439. \u0412\u0438\u0434\u0438\u0448\u044C \u043D\u0430\u0440\u0438\u0441\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u043B\u0430\u0434\u043E\u043D\u0438? \u041E\u043D\u0438 \u0443\u043A\u0430\u0436\u0443\u0442 \u0434\u043E\u0440\u043E\u0433\u0443 \u043A \u041C\u0430\u0440\u0442\u0435.", et: "Tule minuga. N\xE4ed maalitud k\xE4si? Need n\xE4itavad teed Marta juurde.", voice: "lily" }, p6: { en: "Bring the jar back. The glass costs more than the leaves.", ru: "\u0411\u0430\u043D\u043A\u0443 \u0432\u0435\u0440\u043D\u0438. \u0421\u0442\u0435\u043A\u043B\u043E \u0434\u043E\u0440\u043E\u0436\u0435 \u043B\u0438\u0441\u0442\u044C\u0435\u0432.", et: "Too purk tagasi. Klaas maksab lehtedest rohkem.", voice: "sarah" }, p7: { en: "Leave your boots together or the small one will sail off.", ru: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0441\u0430\u043F\u043E\u0433\u0438 \u0440\u044F\u0434\u043E\u043C, \u0430 \u0442\u043E \u043C\u0435\u043D\u044C\u0448\u0438\u0439 \u0443\u043F\u043B\u044B\u0432\u0451\u0442.", et: "Pane saapad kokku, muidu ujub v\xE4iksem minema.", voice: "matilda" }, p8: { en: "Three legs agree. It\u2019s the fourth that needs persuading.", ru: "\u0422\u0440\u0438 \u043D\u043E\u0436\u043A\u0438 \u0441\u043E\u0433\u043B\u0430\u0441\u043D\u044B. \u0423\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C \u043D\u0430\u0434\u043E \u0447\u0435\u0442\u0432\u0451\u0440\u0442\u0443\u044E.", et: "Kolm jalga on n\xF5us. Neljandat peab veenma.", voice: "daniel" }, p9: { en: "My brother will bring the bread.", ru: "\u0411\u0440\u0430\u0442 \u043F\u0440\u0438\u043D\u0435\u0441\u0451\u0442 \u0445\u043B\u0435\u0431.", et: "Vend toob leiva.", voice: "alice" }, p10: { en: "Blue takes patience. Brown takes onions.", ru: "\u0414\u043B\u044F \u0441\u0438\u043D\u0435\u0433\u043E \u043D\u0443\u0436\u043D\u043E \u0442\u0435\u0440\u043F\u0435\u043D\u0438\u0435. \u0414\u043B\u044F \u043A\u043E\u0440\u0438\u0447\u043D\u0435\u0432\u043E\u0433\u043E \u2014 \u043B\u0443\u043A.", et: "Sinine n\xF5uab kannatust. Pruun sibulat.", voice: "george" }, p11: { en: "My brother will bring the bread.", ru: "\u0411\u0440\u0430\u0442 \u043F\u0440\u0438\u043D\u0435\u0441\u0451\u0442 \u0445\u043B\u0435\u0431.", et: "Vend toob leiva.", voice: "lily" }, p12: { en: "A dry pen has excellent manners. Never interrupts.", ru: "\u0421\u0443\u0445\u043E\u0435 \u043F\u0435\u0440\u043E \u0443\u0447\u0442\u0438\u0432\u043E. \u041D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u043F\u0435\u0440\u0435\u0431\u0438\u0432\u0430\u0435\u0442.", et: "Kuiv sulg on viisakas. Ei sega kunagi vahele.", voice: "sarah" }, p13: { en: "Let the pans stop swinging before you count.", ru: "\u0414\u0430\u0439 \u0447\u0430\u0448\u0430\u043C \u0443\u0441\u043F\u043E\u043A\u043E\u0438\u0442\u044C\u0441\u044F, \u043F\u043E\u0442\u043E\u043C \u0441\u0447\u0438\u0442\u0430\u0439.", et: "Lase kaussidel enne lugemist peatuda.", voice: "matilda" }, p14: { en: "I keep the old thread. It tells me where the cloth gave way.", ru: "\u042F \u0445\u0440\u0430\u043D\u044E \u0441\u0442\u0430\u0440\u0443\u044E \u043D\u0438\u0442\u044C. \u041F\u043E \u043D\u0435\u0439 \u0432\u0438\u0434\u043D\u043E, \u0433\u0434\u0435 \u043F\u043E\u0440\u0432\u0430\u043B\u0430\u0441\u044C \u0442\u043A\u0430\u043D\u044C.", et: "Hoian vana niidi alles. See n\xE4itab, kust riie rebenes.", voice: "daniel" }, p15: { en: "The river charges for both directions.", ru: "\u0420\u0435\u043A\u0430 \u0431\u0435\u0440\u0451\u0442 \u043F\u043B\u0430\u0442\u0443 \u0432 \u043E\u0431\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.", et: "J\xF5gi k\xFCsib tasu m\xF5lemal suunal.", voice: "alice" }, p16: { en: "A door remembers its first hinges.", ru: "\u0414\u0432\u0435\u0440\u044C \u043F\u043E\u043C\u043D\u0438\u0442 \u043F\u0435\u0440\u0432\u044B\u0435 \u043F\u0435\u0442\u043B\u0438.", et: "Uks m\xE4letab esimesi hingi.", voice: "george" }, p17: { en: "All these keys, and rain lets itself in.", ru: "\u0421\u0442\u043E\u043B\u044C\u043A\u043E \u043A\u043B\u044E\u0447\u0435\u0439, \u0430 \u0434\u043E\u0436\u0434\u044C \u0432\u0445\u043E\u0434\u0438\u0442 \u0431\u0435\u0437 \u0441\u043F\u0440\u043E\u0441\u0430.", et: "Nii palju v\xF5tmeid, aga vihm tuleb ikka sisse.", voice: "lily" }, p18: { en: "Shake out your cloak downstairs. My ceiling has spots.", ru: "\u041E\u0442\u0440\u044F\u0445\u043D\u0438 \u043F\u043B\u0430\u0449 \u0432\u043D\u0438\u0437\u0443. \u041D\u0430 \u043F\u043E\u0442\u043E\u043B\u043A\u0435 \u0443\u0436\u0435 \u043F\u044F\u0442\u043D\u0430.", et: "Raputa keep allkorrusel kuivaks. Mu laes on plekid.", voice: "sarah" }, p19: { en: "The wheel knows the tune better than I do.", ru: "\u041A\u043E\u043B\u0435\u0441\u043E \u0437\u043D\u0430\u0435\u0442 \u043D\u0430\u043F\u0435\u0432 \u043B\u0443\u0447\u0448\u0435 \u043C\u0435\u043D\u044F.", et: "Ratas teab seda viisi minust paremini.", voice: "matilda" }, p20: { en: "Rain makes cheap cloth look dear.", ru: "\u0412 \u0434\u043E\u0436\u0434\u044C \u0434\u0435\u0448\u0451\u0432\u0430\u044F \u0442\u043A\u0430\u043D\u044C \u043A\u0430\u0436\u0435\u0442\u0441\u044F \u0434\u043E\u0440\u043E\u0433\u043E\u0439.", et: "Vihm teeb odava kanga kalliks.", voice: "daniel" }, p21: { en: "One wheel sings in a higher voice.", ru: "\u041E\u0434\u043D\u043E \u043A\u043E\u043B\u0435\u0441\u043E \u043F\u043E\u0451\u0442 \u0432\u044B\u0448\u0435.", et: "\xDCks ratas laulab k\xF5rgemalt.", voice: "alice" }, p22: { en: "A crooked wick gives a long shadow.", ru: "\u041A\u0440\u0438\u0432\u043E\u0439 \u0444\u0438\u0442\u0438\u043B\u044C \u0434\u0430\u0451\u0442 \u0434\u043B\u0438\u043D\u043D\u0443\u044E \u0442\u0435\u043D\u044C.", et: "Viltune taht heidab pika varju.", voice: "george" }, p23: { en: "Twist against the strand, never with it.", ru: "\u041A\u0440\u0443\u0442\u0438 \u043F\u0440\u043E\u0442\u0438\u0432 \u043F\u0440\u044F\u0434\u0438, \u043D\u0435 \u043F\u043E \u043D\u0435\u0439.", et: "Keera keerule vastu.", voice: "lily" }, p24: { en: "Leave a margin. Grief likes a margin.", ru: "\u041E\u0441\u0442\u0430\u0432\u044C \u043F\u043E\u043B\u044F. \u0413\u043E\u0440\u044E \u043D\u0443\u0436\u043D\u043E \u043C\u0435\u0441\u0442\u043E.", et: "J\xE4ta \xE4\xE4r vabaks. Murel on ruumi vaja.", voice: "sarah" }, p25: { en: "Ground settles. Letters stay crooked.", ru: "\u0417\u0435\u043C\u043B\u044F \u043E\u0441\u044F\u0434\u0435\u0442. \u0411\u0443\u043A\u0432\u044B \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u043A\u0440\u0438\u0432\u044B\u043C\u0438.", et: "Muld vajub. T\xE4hed j\xE4\xE4vad viltu.", voice: "matilda" }, p26: { en: "Wind saves me a morning of wringing.", ru: "\u0412\u0435\u0442\u0435\u0440 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u0442 \u0443\u0442\u0440\u043E \u043E\u0442\u0436\u0438\u043C\u0430.", et: "Tuul s\xE4\xE4stab mulle hommiku v\xE4\xE4namist.", voice: "daniel" }, p27: { en: "My boat needs hardly any river.", ru: "\u041C\u043E\u0435\u0439 \u043B\u043E\u0434\u043A\u0435 \u043F\u043E\u0447\u0442\u0438 \u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u0440\u0435\u043A\u0430.", et: "Minu paadil pole peaaegu j\xF5ge vajagi.", voice: "alice" }, p28: { en: "I measure this road in nettle patches.", ru: "\u042F \u043C\u0435\u0440\u044F\u044E \u0434\u043E\u0440\u043E\u0433\u0443 \u0437\u0430\u0440\u043E\u0441\u043B\u044F\u043C\u0438 \u043A\u0440\u0430\u043F\u0438\u0432\u044B.", et: "Mina m\xF5\xF5dan teed n\xF5geselaikudega.", voice: "george" }, p29: { en: "A seal is quicker than a queue.", ru: "\u041F\u0435\u0447\u0430\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u043E\u0447\u0435\u0440\u0435\u0434\u0438.", et: "Pitsat on j\xE4rjekorrast kiirem.", voice: "lily" }, p30: { en: "Listen after the note ends.", ru: "\u0421\u043B\u0443\u0448\u0430\u0439 \u043F\u043E\u0441\u043B\u0435 \u0442\u043E\u0433\u043E, \u043A\u0430\u043A \u0437\u0432\u0443\u043A \u0441\u0442\u0438\u0445\u043D\u0435\u0442.", et: "Kuula p\xE4rast noodi l\xF5ppu.", voice: "sarah" }, p31: { en: "I remember the pauses better than the words.", ru: "\u041F\u0430\u0443\u0437\u044B \u044F \u043F\u043E\u043C\u043D\u044E \u043B\u0443\u0447\u0448\u0435 \u0441\u043B\u043E\u0432.", et: "Pause m\xE4letan s\xF5nadest paremini.", voice: "matilda" }, oren: { en: "I buried the money beneath the mill. Tell my brother I am sorry.", ru: "\u042F \u0437\u0430\u043A\u043E\u043F\u0430\u043B \u0434\u0435\u043D\u044C\u0433\u0438 \u043F\u043E\u0434 \u043C\u0435\u043B\u044C\u043D\u0438\u0446\u0435\u0439. \u041F\u0435\u0440\u0435\u0434\u0430\u0439 \u0431\u0440\u0430\u0442\u0443, \u0447\u0442\u043E \u044F \u043F\u0440\u043E\u0448\u0443 \u043F\u0440\u043E\u0449\u0435\u043D\u0438\u044F.", et: "Ma matsin raha veski alla. \xDCtle vennale, et palun andeks.", voice: "brian" }, nele: { en: "Leave the red stitch in. My girl knows my work by the wrong side.", ru: "\u041E\u0441\u0442\u0430\u0432\u044C \u043A\u0440\u0430\u0441\u043D\u044B\u0439 \u0441\u0442\u0435\u0436\u043E\u043A. \u0414\u043E\u0447\u043A\u0430 \u0443\u0437\u043D\u0430\u0435\u0442 \u043C\u043E\u044E \u0440\u0430\u0431\u043E\u0442\u0443 \u0441 \u0438\u0437\u043D\u0430\u043D\u043A\u0438.", et: "J\xE4ta punane piste alles. Mu t\xFCtar tunneb mu t\xF6\xF6d pahemalt poolt.", voice: "alice" }, rverify: { en: "\u201CStay here. Leena can fetch him before the wheel stops.\u201D", ru: "\xAB\u041E\u0441\u0442\u0430\u043D\u044C\u0441\u044F. \u041B\u0435\u0435\u043D\u0430 \u043F\u0440\u0438\u0432\u0435\u0434\u0451\u0442 \u0435\u0433\u043E, \u043F\u043E\u043A\u0430 \u043A\u043E\u043B\u0435\u0441\u043E \u043D\u0435 \u0432\u0441\u0442\u0430\u043B\u043E\xBB.", et: "\u201EOota siin. Leena toob ta enne, kui ratas seisma j\xE4\xE4b.\u201D", voice: "matilda" }, rwitness: { en: "\u201CMarta can witness a proper inventory. I will open the door when she arrives.\u201D", ru: "\xAB\u041C\u0430\u0440\u0442\u0430 \u0437\u0430\u0441\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0443\u0435\u0442 \u043E\u043F\u0438\u0441\u044C. \u041A\u043E\u0433\u0434\u0430 \u043E\u043D\u0430 \u043F\u0440\u0438\u0434\u0451\u0442, \u044F \u043E\u0442\u043A\u0440\u043E\u044E \u0434\u0432\u0435\u0440\u044C\xBB.", et: "\u201EMarta saab varaloendit tunnistada. Kui ta tuleb, teen ukse lahti.\u201D", voice: "matilda" }, rrefuse: { en: "\u201CKeep your pennies. Come with the guild tomorrow.\u201D", ru: "\xAB\u041E\u0441\u0442\u0430\u0432\u044C \u043F\u0435\u043D\u043D\u0438 \u0441\u0435\u0431\u0435. \u041F\u0440\u0438\u0445\u043E\u0434\u0438 \u0437\u0430\u0432\u0442\u0440\u0430 \u0441 \u0446\u0435\u0445\u043E\u043C\xBB.", et: "\u201EHoia oma pennid. Tule homme koos gildiga.\u201D", voice: "matilda" } };

// server/hosted/gateway.mjs
var headers2 = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff"
};
var answer2 = (value, status = 200) => Response.json(value, { status, headers: headers2 });
var digest = (value) => createHash2("sha256").update(value).digest();
var gateway_default = {
  async fetch(req, env) {
    const secret = env.VEYNHOLM_SITE_TOKEN;
    if (!secret || !timingSafeEqual(
      digest(req.headers.get("Authorization") || ""),
      digest("Bearer " + secret)
    ))
      return answer2({ status: "private gateway" }, 403);
    return env.PAYER.get(env.PAYER.idFromName("veynholm")).fetch(req);
  }
};
var Payer = class extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ledger = new HostedLedger(
      ctx.storage.sql,
      (fn) => ctx.storage.transactionSync(fn),
      Date.now,
      () => dailyCap(this.env)
    );
  }
  async fetch(req) {
    return serve(req, { env: this.env, ledger: this.ledger, approved: approved_lines_default });
  }
};
export {
  Payer,
  gateway_default as default
};
