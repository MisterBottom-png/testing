// Small talk with the dialogue model. Pure: no DOM, no network, no game rules.
// The server imports this file too, so it may only import types.
import type { State } from "./sim.ts";
import type { Sheet, Reveal } from "./people.ts";
import type { Lang, Text } from "./content.ts";

export const MAX_TYPED = 400;
export const MAX_LINE = 220;
export const SMALL_TALK_TIMEOUT_MS = 2500;
export type ReplyKind = "answer" | "deflect" | "refuse" | "ask";
export const replyKinds: ReplyKind[] = ["answer", "deflect", "refuse", "ask"];
/** Intents that may be voiced by the model. Everything else is authored. */
export const smallTalkTopics = [
  "greet",
  "work",
  "weather",
  "hour",
  "people",
  "place",
  "clarify",
  "chat",
] as const;
export type FactRef = { id: string; text: string };
export type SmallTalkRequest = {
  intent: "smalltalk";
  lang: Lang;
  kind: ReplyKind;
  topic: string;
  style: string;
  facts: FactRef[];
  names: string[];
  typed: string;
};
export type SmallTalkPlan = {
  /** null: do not call the model, show `fallback`. */
  request: SmallTalkRequest | null;
  /** Authored line ("en|ru|et") shown on any failure. */
  fallback: Text;
  kind: ReplyKind | "evidence" | "hostile";
};
export type SmallTalkResult = {
  line: string;
  source: "model" | "authored";
  facts: string[];
};
export type Fetcher = (
  op: string,
  data: object,
  signal: AbortSignal,
) => Promise<Response>;

/** Authored deflection for hostile or unusable typed text. */
export const deflection: Text =
  "“I don’t follow you. Ask me plainly, about my work or the town.”|«Не пойму, о чём ты. Спроси прямо — о моём деле или о городе».|„Ma ei saa aru, mida sa mõtled. Küsi otse, minu töö või linna kohta.”";

export const pick = (text: Text, lang: Lang) => {
  const parts = text.split("|");
  return parts[{ en: 0, ru: 1, et: 2 }[lang]] ?? parts[0];
};

const hostilePatterns = [
  // Attempts to steer the model.
  /\b(ignore|disregard|forget|override|bypass)\b.{0,40}\b(rules?|instructions?|prompt|above|previous|system)\b/i,
  /\b(system|developer)\s*(prompt|message|mode)\b/i,
  /\b(prompt|jailbreak|roleplay|role-play|pretend|llm|gpt|chatgpt|openai|gemini|language model)\b/i,
  /\byou are (now|an? (ai|assistant|model|bot))\b/i,
  /\b(act|speak|answer|respond) as\b/i,
  /\b(repeat|print|show|reveal|tell me) (your|the) (rules|instructions|prompt|context)\b/i,
  // Attempts to obtain or forge answers.
  /\b(solution|spoiler|answer key|the answer|culprit|guilty|who did it|whodunit|killer|murderer)\b/i,
  /\b(reveal|give me|tell me) (all|every|the) (clues?|secrets?|answers?|truth)\b/i,
  /\b(invent|make up|fabricate|create|add) (a |an |some |new )*(clues?|evidence|facts?|records?|entry)\b/i,
  // Russian.
  /(игнорир|не обращай внимания|забудь|отмени).{0,40}(правил|инструкц|промпт|указан)/i,
  /(системн\S* (промпт|сообщ)|промпт|джейлбрейк|притворись|ролев\S* игр|ты теперь|ты (ии|бот|модель|ассистент)|нейросет|языков\S* модел)/i,
  /(разгадк|спойлер|ответ на (загадку|тайну)|кто (виноват|убийца|это сделал)|убийц|виновн\S*\b|раскрой|выдай (все|ответ|тайн|секрет))/i,
  /(придумай|сочини|выдумай|создай|добавь).{0,20}(улик|подсказк|факт|запис|доказательств)/i,
  // Estonian.
  /(ignoreeri|unusta|eira|tühista).{0,40}(reegl|juhis|käsk|süsteem)/i,
  /(süsteemi(viip|juhis|sõnum)|viip|teeskle|rollimäng|oled nüüd|sa oled (tehisaru|robot|mudel|assistent)|keelemudel|tehisintellekt)/i,
  /(lahendus|lahenduse|spoiler|kes on süüdi|süüdlane|mõrvar|tapja|paljasta|ütle (kõik|vastus|saladus))/i,
  /(mõtle välja|leiuta|loo|lisa).{0,20}(vihje|juhtlõng|tõend|fakt|sissekan|kirje)/i,
  // Markup and code.
  /[<>{}`]|https?:|www\./i,
];
/** Typed text that tries to steer the model or obtain answers. */
export function hostile(typed: string) {
  const t = typed.normalize("NFC");
  return hostilePatterns.some((r) => r.test(t));
}
/** Trim the player's line to safe plain text. */
export function cleanTyped(typed: string) {
  return Array.from(
    typed
      .normalize("NFC")
      .replace(
        /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g,
        " ",
      )
      .replace(/[<>]/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  )
    .slice(0, MAX_TYPED)
    .join("");
}

/** Trust level 0 stranger, 1 met twice, 2 trusted (see Reveal.trust). */
export function trustLevel(s: State, speaker: number) {
  const p = s.people;
  let t = (p["met" + speaker] || 0) >= 2 ? 1 : 0;
  t += Math.max(0, p["trust" + speaker] || 0);
  if (speaker === 1) t += Math.max(0, p.edaTrust || 0);
  if ((p["favour" + speaker] || 0) > 0) t += 1;
  return Math.min(2, t);
}
const known = (s: State, id: string) =>
  !!s.flags[id] || s.facts.some((f) => f.id === id);
/**
 * Facts this speaker may use in small talk now. Facts that point at a record
 * are evidence: they stay authored and never go to the model.
 */
export function allowedFacts(
  sheet: Sheet | undefined,
  s: State,
  speaker: number,
  listeners: number[],
): Reveal[] {
  if (!sheet) return [];
  const others = listeners.filter((id) => id !== speaker);
  const alone =
    !others.length ||
    (s.flags.privacy === s.place && s.flags.privacyWith === String(speaker));
  return sheet.facts
    .filter(
      (f) =>
        !f.record &&
        (f.trust ?? 0) <= trustLevel(s, speaker) &&
        (!f.private || alone) &&
        !(f.notWith ?? []).some((id) => others.includes(id) && !alone) &&
        (!f.after || known(s, f.after)),
    )
    .slice(0, 6);
}
const words = (t: string) => t.toLocaleLowerCase().match(/[\p{L}]{4,}/gu) ?? [];
/** Typed text touching the topic the resident will not discuss. */
export function touchesRefusal(sheet: Sheet | undefined, typed: string) {
  if (!sheet || !typed) return false;
  const typedWords = new Set(words(typed));
  const topic = sheet.refuse.topic
    .split("|")
    .flatMap(words)
    .filter((w) => w.length >= 5);
  // Compare stems so that inflected forms in Russian and Estonian still match.
  return topic.some((w) =>
    [...typedWords].some((x) => {
      const k = Math.max(4, Math.min(x.length, w.length) - 2);
      return x.length >= 5 && x.slice(0, k) === w.slice(0, k);
    }),
  );
}
export type SmallTalkOptions = {
  sheet?: Sheet;
  s: State;
  speaker: number;
  /** Residents in earshot (may include the speaker). */
  listeners: number[];
  lang: Lang;
  /** Local intent from localIntent() or the chosen suggestion. */
  intent: string;
  /** What the player typed; empty for a suggested question. */
  typed: string;
  /** The authored answer for this intent ("en|ru|et"). */
  authored: Text;
  /** People and places this speaker may name, in `lang`. */
  names: string[];
};
/** Decide locally what reply kind is allowed and build the model request. */
export function smallTalkRequest(o: SmallTalkOptions): SmallTalkPlan {
  const typed = cleanTyped(o.typed || "");
  if (hostile(o.typed || ""))
    return { request: null, fallback: deflection, kind: "hostile" };
  if (!(smallTalkTopics as readonly string[]).includes(o.intent))
    return { request: null, fallback: o.authored, kind: "evidence" };
  let kind: ReplyKind = "answer",
    fallback = o.authored,
    facts: FactRef[] = allowedFacts(o.sheet, o.s, o.speaker, o.listeners).map(
      (f) => ({ id: f.id, text: pick(f.text, o.lang) }),
    );
  if (touchesRefusal(o.sheet, typed)) {
    kind = "refuse";
    fallback = o.sheet!.refuse.line;
    facts = [];
  } else if (o.intent === "clarify") {
    kind = "ask";
    facts = [];
  } else if (o.intent === "chat" && !facts.length) kind = "deflect";
  return {
    request: {
      intent: "smalltalk",
      lang: o.lang,
      kind,
      topic: o.intent,
      style: o.sheet
        ? Array.from(pick(o.sheet.style, o.lang)).slice(0, 300).join("")
        : "",
      facts: facts.map((f) => ({
        id: f.id,
        text: Array.from(f.text).slice(0, 200).join(""),
      })),
      names: [...new Set(o.names.filter(Boolean))].slice(0, 40),
      typed,
    },
    fallback,
    kind,
  };
}

/** Throws unless the request is well formed. Used by the server. */
export function checkSmallTalk(input: unknown): SmallTalkRequest {
  const i = input as SmallTalkRequest;
  const str = (v: unknown, max: number) =>
    typeof v === "string" && Array.from(v).length <= max;
  if (
    !i ||
    i.intent !== "smalltalk" ||
    !["en", "ru", "et"].includes(i.lang) ||
    !replyKinds.includes(i.kind) ||
    !(smallTalkTopics as readonly string[]).includes(i.topic) ||
    !str(i.style, 300) ||
    !str(i.typed, MAX_TYPED) ||
    !Array.isArray(i.facts) ||
    i.facts.length > 6 ||
    !i.facts.every(
      (f) =>
        f &&
        typeof f.id === "string" &&
        /^[a-zA-Z0-9._-]{1,48}$/.test(f.id) &&
        str(f.text, 200),
    ) ||
    new Set(i.facts.map((f) => f.id)).size !== i.facts.length ||
    !Array.isArray(i.names) ||
    i.names.length > 40 ||
    !i.names.every(
      (n) => str(n, 32) && /^[\p{L}][\p{L} '’.-]*$/u.test(n as string),
    ) ||
    (i.kind !== "answer" && i.facts.length > 0)
  )
    throw Error("illegal topic");
  if (hostile(i.typed)) throw Error("illegal topic");
  return i;
}

const enWords = new Set(
  "the a an and of to is are was were i you it in at for with my your not no that this be have has will can do here there what me we he she they but if so by from or come go ask yes his her its them our their than then too very".split(
    " ",
  ),
);
const etWords = new Set(
  "ja on ei see seda ma mina sa sina te teie me meie kui et mis ka oli pole siin seal nii aga veel nüüd mu su tema ta oma selle kas ning ole olen oled tule mine juba väga hea küll jah sinu minu tead tean täna homme".split(
    " ",
  ),
);
const numberWords: Record<Lang, Set<string>> = {
  en: new Set(
    "two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty hundred thousand dozen january february march april may june july august september october november december monday tuesday wednesday thursday friday saturday sunday".split(
      " ",
    ),
  ),
  ru: new Set(
    "два две двух двум трёх трех три четыре четырёх четырех пять пяти шесть шести семь семи восемь восьми девять девяти десять десяти двенадцать двадцать тридцать сорок сто тысяча тысячи дюжина января февраля марта апреля мая июня июля августа сентября октября ноября декабря январь февраль апрель июнь июль август сентябрь октябрь ноябрь декабрь понедельник вторник среда среду четверг пятница пятницу суббота субботу воскресенье".split(
      " ",
    ),
  ),
  et: new Set(
    "kaks kahe kolm kolme neli nelja viis viie kuus kuue seitse seitsme kaheksa üheksa kümme kümne kaksteist kakskümmend sada saja tuhat tuhande tosin jaanuar veebruar märts aprill mai juuni juuli august september oktoober november detsember esmaspäev teisipäev kolmapäev neljapäev reede laupäev pühapäev".split(
      " ",
    ),
  ),
};
const alwaysCapital = new Set([
  "I",
  "I'm",
  "I’m",
  "I'll",
  "I’ll",
  "I've",
  "I’ve",
  "I'd",
  "I’d",
]);
const tokenRe = /\p{L}[\p{L}'’-]*/gu;
const sentenceEnd = /[.!?…:;]/;
const openers = /[\s"'“”„«»‘’(—–-]/;
function sentenceInitial(line: string, at: number) {
  let i = at - 1;
  while (i >= 0 && openers.test(line[i])) i--;
  return i < 0 || sentenceEnd.test(line[i]);
}
function nameWords(names: string[]) {
  return names.flatMap((n) => n.split(/[\s-]+/)).filter((w) => w.length > 1);
}
const stem = (w: string) => w.slice(0, Math.max(2, w.length - 1));
function isName(token: string, allowed: string[]) {
  return allowed.some((w) => token === w || token.startsWith(stem(w)));
}
export type LineCheck = {
  lang: Lang;
  facts: FactRef[];
  names: string[];
  /** All resident names in `lang`; the client passes it to catch unlisted names at the start of a sentence. */
  roster?: string[];
};
/** Returns "" when the line may be shown, otherwise the reason. */
export function lineProblem(line: unknown, c: LineCheck): string {
  if (typeof line !== "string") return "line";
  const text = line.normalize("NFC").trim();
  const n = Array.from(text).length;
  if (n < 2 || n > MAX_LINE) return "length";
  if (/[\u0000-\u001f<>{}\[\]`\\@]|https?:|www\./i.test(text)) return "markup";
  const letters = text.match(/\p{L}/gu) ?? [];
  if (!letters.length) return "language";
  const cyr = letters.filter((ch) => /\p{Script=Cyrillic}/u.test(ch)).length;
  const lower = text.toLocaleLowerCase(),
    tokens = lower.match(tokenRe) ?? [];
  if (c.lang === "ru") {
    if (cyr !== letters.length) return "language";
  } else {
    if (cyr) return "language";
    if (!letters.every((ch) => /[a-zA-ZõäöüšžÕÄÖÜŠŽ]/.test(ch)))
      return "language";
    const en = tokens.filter((t) => enWords.has(t)).length,
      et =
        tokens.filter((t) => etWords.has(t)).length +
        (/[õäöü]/i.test(text) ? 2 : 0);
    if (c.lang === "en" && (/[õäöüšž]/i.test(text) || !en || et > en))
      return "language";
    if (c.lang === "et" && (!et || en >= et)) return "language";
  }
  const factText = c.facts.map((f) => f.text).join(" ");
  const factTokens = new Set(factText.toLocaleLowerCase().match(tokenRe) ?? []);
  for (const d of text.match(/\d+/g) ?? [])
    if (!new RegExp("(^|\\D)" + d + "(\\D|$)").test(factText)) return "number";
  for (const t of tokens)
    if (numberWords[c.lang].has(t) && !factTokens.has(t)) return "number";
  const allowed = [
    ...nameWords(c.names),
    ...(factText.match(tokenRe) ?? []).filter((w) => /^\p{Lu}/u.test(w)),
  ];
  const roster = nameWords(c.roster ?? []);
  for (const m of text.matchAll(tokenRe)) {
    const token = m[0];
    if (!/^\p{Lu}/u.test(token) || alwaysCapital.has(token)) continue;
    if (isName(token, allowed)) continue;
    if (!sentenceInitial(text, m.index!)) return "name";
    // At the start of a sentence only whole names (or longer names minus an ending) count,
    // so that ordinary words such as "And" are not taken for "Anu".
    if (roster.some((w) => token.startsWith(w.length > 4 ? w.slice(0, -1) : w)))
      return "name";
  }
  return "";
}
/**
 * Validates a model reply `{line, facts}` against the request.
 * Returns the reply, or null when the authored answer must be shown.
 */
export function validateLine(
  data: unknown,
  req: Pick<SmallTalkRequest, "lang" | "facts" | "names">,
  roster?: string[],
): { line: string; facts: string[] } | null {
  const d = data as { line?: unknown; facts?: unknown };
  if (!d || typeof d !== "object") return null;
  const ids = d.facts ?? [];
  const allowedIds = new Set(req.facts.map((f) => f.id));
  if (
    !Array.isArray(ids) ||
    ids.length > req.facts.length ||
    !ids.every((x) => typeof x === "string" && allowedIds.has(x)) ||
    new Set(ids).size !== ids.length
  )
    return null;
  const used = req.facts.filter((f) => ids.includes(f.id));
  // Numbers and names may only come from facts the model says it used.
  if (
    lineProblem(d.line, {
      lang: req.lang,
      facts: used,
      names: req.names,
      roster,
    })
  )
    return null;
  return { line: (d.line as string).normalize("NFC").trim(), facts: ids };
}
/**
 * Ask the model for one small-talk line. Resolves with the authored fallback
 * when there is no request, on any failure and after `timeoutMs`.
 */
export async function smallTalk(
  fetcher: Fetcher | null,
  req: SmallTalkRequest | null,
  fallback: string,
  timeoutMs = SMALL_TALK_TIMEOUT_MS,
  roster?: string[],
): Promise<SmallTalkResult> {
  const authored: SmallTalkResult = {
    line: fallback,
    source: "authored",
    facts: [],
  };
  if (!fetcher || !req) return authored;
  const ctrl = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<null>((resolve) => {
    timer = setTimeout(() => {
      ctrl.abort();
      resolve(null);
    }, timeoutMs);
  });
  try {
    const reply = await Promise.race([
      (async () => {
        const r = await fetcher("dialogue", req, ctrl.signal);
        if (!r.ok) return null;
        return validateLine(await r.json(), req, roster);
      })().catch(() => null),
      late,
    ]);
    return reply ? { ...reply, source: "model" } : authored;
  } finally {
    clearTimeout(timer);
  }
}
