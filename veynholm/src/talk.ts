/**
 * Pure dialogue logic: suggested questions, authored answers and greetings,
 * built from the resident sheets in people.ts. No DOM, no rendering.
 */
import { cast, site, tr, type Text } from "./content.ts";
import { namesRu } from "./life.ts";
import { sheets, type Reveal } from "./people.ts";
import { has, hour, day, residents, type State } from "./sim.ts";
import { records } from "./internal/records.ts";

export type Suggestion = { key: string; label: Text };

/** Flag that remembers a question asked this game. Value "yes". */
export const askedFlag = (id: number, key: string) => "asked/" + id + "/" + key;
/** Same as askedFlag; returns the s.flags key to set after a reply. */
export const markAsked = askedFlag;
/** Keys already asked of this resident this game (from s.flags). */
export function askedKeys(id: number, s: State) {
  const prefix = "asked/" + id + "/";
  return Object.keys(s.flags)
    .filter((k) => k.startsWith(prefix))
    .map((k) => k.slice(prefix.length));
}

/** Nominative display name in the given language. */
export const nameOf = (id: number) =>
  cast[id].name + "|" + namesRu[id] + "|" + cast[id].name;

export const labels = {
  work: "What keeps you busy?|Чем ты занимаешься?|Mis sul käsil on?",
  rain: "Wet enough for you?|Не слишком мокро?|Pole liiga märg?",
  dry: "A fine dry day, isn’t it?|Хороший сухой денёк, да?|Ilus kuiv päev, eks?",
  wind: "Windy, isn’t it?|Ветрено, да?|Tuuline, eks?",
  evening: "Long day?|Долгий был день?|Pikk päev oli?",
  habit: "What’s that you’re doing?|Что это ты делаешь?|Mis sa seal teed?",
  entry:
    "Ask about a journal entry|Спросить о записи из дневника|Küsi päeviku sissekande kohta",
  chat: "Chat a while|Поболтать|Ajame juttu",
};
/** "And Leena?" in every language; nominative only, so no case endings. */
export const personAsk = (n: number) =>
  "And " + cast[n].name + "?|А " + namesRu[n] + "?|Aga " + cast[n].name + "?";
export const placeAsk: Record<string, Text> = {
  gate: "And the south gate?|А южные ворота?|Aga lõunavärav?",
  market: "And the market?|А рынок?|Aga turg?",
  bridge: "And the mill bridge?|А мельничный мост?|Aga veskisild?",
  cemetery: "And the churchyard?|А погост?|Aga kirikuaed?",
  mortuary: "And the mortuary?|А покойницкая?|Aga surnukamber?",
  mill: "And the old mill?|А старая мельница?|Aga vana veski?",
  hall: "And the town hall?|А ратуша?|Aga raekoda?",
  inn: "And the Black Stag?|А «Чёрный олень»?|Aga Musta Hirve kõrts?",
  cathedral: "And the cathedral?|А собор?|Aga toomkirik?",
  lodgings: "And my lodgings?|А моё жильё?|Aga minu korter?",
  apothecary: "And the apothecary?|А аптека?|Aga apteek?",
  bath: "And the bathhouse?|А баня?|Aga saun?",
  cooper: "And the cooper’s yard?|А бондарный двор?|Aga püttsepa õu?",
  bakery: "And the bread oven?|А пекарня?|Aga leivaahi?",
  weaver: "And the weaver’s house?|А дом ткачихи?|Aga kuduja maja?",
  house: "And the House of the Lamp?|А Дом лампады?|Aga Lambikoda?",
  scribe: "And the copyist’s loft?|А мастерская писца?|Aga kirjutaja kamber?",
  guild: "And the weighhouse?|А весовая?|Aga vaekoda?",
  widow: "And Alder House?|А Ольховый дом?|Aga Lepamaja?",
  ferry: "And the ferryman’s house?|А дом паромщика?|Aga parvemehe maja?",
  carver: "And the carpenter’s shop?|А плотницкая?|Aga puusepa töötuba?",
  keeper: "And the gate lodge?|А караулка?|Aga väravavahi maja?",
};
/** Where a public record is kept, said plainly. Internal-only records are absent. */
export const kept: Record<string, Text> = {
  letter:
    "Your council letter? That’s in your own bag.|Письмо совета? Оно у тебя в сумке.|Raekiri? See on sinu enda kotis.",
  list: "The estates list? On the board at the gate, and a copy at the inn.|Список имущества? На доске у ворот, а копия — в трактире.|Varaloend? Värava tahvlil, ärakiri on kõrtsis.",
  burial:
    "The burial register? The archive has it by day, and a copy sits on the hall shelf.|Погребальная книга? Днём она в архиве, а копия — на полке в ратуше.|Matuseraamat? Päeval on see arhiivis, ärakiri on raekoja riiulil.",
  wage: "The wage roll? At the mill, and a copy on the hall shelf.|Ведомость? На мельнице, а копия — на полке в ратуше.|Palgaleht? Veskis, ärakiri on raekoja riiulil.",
  family:
    "That letter? On the hall shelf with the others left for collection. The baker has a copy.|Это письмо? На полке в ратуше, с другими невостребованными. Копия есть у пекаря.|See kiri? Raekoja riiulil teiste järeletulemata kirjade seas. Pagaril on ärakiri.",
  rota: "The hospice rota? By the hospice counter in the hall, and at the House of the Lamp.|Список дежурств? У стола приюта в ратуше и в Доме лампады.|Hospiitsi kord? Raekoja hospiitsileti juures ja Lambikojas.",
  custom:
    "Ask Ivo at the cathedral. He knows the old customs.|Спроси Иво в соборе. Он знает старые обычаи.|Küsi Ivolt toomkirikus. Tema teab vanu tavasid.",
  receipt:
    "Receipts? The hall keeps them. Some households keep their own.|Расписки? Их хранит ратуша. Некоторые семьи хранят свои.|Kviitungid? Neid hoiab raekoda. Mõni pere hoiab enda omi.",
  repair:
    "Repair bills are at the hall. The mill keeps its own.|Счета за починку — в ратуше. У мельницы свои.|Parandusarved on raekojas. Veskil on omad.",
  doors:
    "Door plans? The hall has the town copies. Bert keeps the rest.|Чертежи дверей? Городские копии в ратуше. Остальные у Берта.|Uksejoonised? Linna ärakirjad on raekojas. Ülejäänud on Berti käes.",
};
/** Authored lines used at pivotal points. Approved for voice in voicelines.ts. */
export const pivot = {
  tomasWritten:
    "I will answer that in writing, to a signed question. Here is the form.|Отвечу на это письменно, на подписанный вопрос. Вот бланк.|Vastan kirjalikult, kui küsimus on allkirjastatud. Siin on vorm.",
  tomasComplaint:
    "Then sign a complaint. I do not answer accusations across my own counter.|Тогда подпиши жалобу. На обвинения через собственный стол я не отвечаю.|Siis kirjuta kaebusele alla. Oma leti tagant süüdistustele ma ei vasta.",
  tomasCorrected:
    "The correction is entered beside the old line. Both stay. That is how a book stays honest.|Исправление внесено рядом со старой строкой. Обе остаются. Так книга остаётся честной.|Parandus on kantud vana rea kõrvale. Mõlemad jäävad. Nii jääb raamat ausaks.",
  martaWrite:
    "What shall I write in the register? His words, or only the tally?|Что мне записать в книгу? Его слова или только бирку?|Mis ma raamatusse kirjutan? Tema sõnad või ainult märgi?",
};
const generic = {
  self: "That’s me. Ask me something else.|Это я. Спроси что-нибудь другое.|See olen mina. Küsi midagi muud.",
  unknownRecord:
    "I don’t know that paper.|Эту бумагу я не знаю.|Seda paberit ma ei tunne.",
  private:
    "Not here. Ask me when we’re alone.|Не здесь. Спроси, когда будем одни.|Mitte siin. Küsi, kui oleme kahekesi.",
  ears: "Not now. Too many ears.|Не сейчас. Слишком много ушей.|Mitte praegu. Liiga palju kõrvu.",
  trust:
    "Ask me another day. I don’t know you well enough yet.|Спроси в другой день. Я тебя ещё мало знаю.|Küsi mõni teine päev. Ma ei tunne sind veel piisavalt.",
  notYet:
    "I’ve nothing to say about that yet.|Об этом мне пока нечего сказать.|Selle kohta pole mul veel midagi öelda.",
  habit:
    "This? Nothing. A habit.|Это? Да так. Привычка.|See? Ei midagi. Harjumus.",
  entry: [
    "I can read the date, not the meaning. Ask someone who keeps books.|Дату я прочту, а смысл — нет. Спроси того, кто ведёт книги.|Kuupäeva loen, tähendust mitte. Küsi kelleltki, kes raamatut peab.",
    "That’s not my trade. I won’t pretend it is.|Это не моё ремесло. Притворяться не стану.|See pole minu amet. Ma ei hakka teesklema.",
    "I’ve nothing to add to that. Truly.|Мне нечего к этому добавить. Правда.|Mul pole sellele midagi lisada. Tõesti.",
  ],
};
const join = (parts: [string, string, string]) => parts.join("|");
/** "{Name}? The {role}. Better ask them yourself." */
function aboutPerson(n: number): Text {
  const role = cast[n].role.split("|");
  return join([
    cast[n].name +
      "? The " +
      role[0].toLowerCase() +
      ". Better ask them yourself.",
    namesRu[n] + "? " + role[1] + ". Лучше спроси напрямую.",
    cast[n].name + "? " + role[2] + ". Parem küsi temalt endalt.",
  ]);
}
/** "{Place}? I don’t go there much." */
function aboutPlace(p: string): Text {
  const nm = site(p)?.name.split("|");
  if (!nm) return generic.notYet;
  return join([
    nm[0] + "? I don’t go there much.",
    nm[1] + "? Я там редко бываю.",
    nm[2] + "? Seal ma eriti ei käi.",
  ]);
}

/** Who can hear the speaker now; [] means a private conversation. */
export function listenersOf(s: State): number[] {
  if (s.dialogue >= 0 && s.flags.privacy === s.place) return [];
  return residents(s)
    .filter((c) => c.id !== s.dialogue)
    .map((c) => c.id);
}
/** 0 stranger, 1 met twice, 2 trusted; may drop below 0 after a quarrel. */
export function trustOf(id: number, s: State) {
  const p = s.people,
    met = p["met" + id] || 0;
  let t = met >= 4 ? 2 : met >= 2 ? 1 : 0;
  if ((p["wins" + id] || 0) >= 2) t++;
  if (id === 1) {
    if ((p.edaTrust || 0) > 0) t++;
    if ((p.edaTrust || 0) < 0 || (p.edaSuspicion || 0) >= 2) t--;
  }
  if (id === 14 && ((p.familyTrust || 0) > 0 || (p.householdFavour || 0) > 0))
    t++;
  if (id === 2 && (p.clerkSuspicion || 0) >= 2) t = Math.min(t, 0);
  return t;
}
function after(s: State, cond?: string) {
  if (!cond) return true;
  if (cond.startsWith("flag:")) {
    const [k, v] = cond.slice(5).split("=");
    return v === undefined ? !!s.flags[k] : s.flags[k] === v;
  }
  return has(s, cond);
}
/** Why a fact cannot be said now, or "" when it can. */
export function blocked(
  r: Reveal,
  id: number,
  s: State,
  listeners: number[],
): "" | "after" | "trust" | "private" | "ears" {
  if (!after(s, r.after)) return "after";
  if ((r.trust ?? 0) > trustOf(id, s)) return "trust";
  if (r.private && listeners.length) return "private";
  if (r.notWith?.some((n) => listeners.includes(n))) return "ears";
  return "";
}
const blockLine = (why: string): Text =>
  why === "private"
    ? generic.private
    : why === "ears"
      ? generic.ears
      : why === "trust"
        ? generic.trust
        : generic.notYet;

/** The small-talk key that fits the hour and weather. */
export function weatherKey(s: State) {
  const h = hour(s);
  if (h >= 1080 || h < 360) return "evening";
  return ["rain", "dry", "wind"].includes(s.weather) ? s.weather : "dry";
}

/**
 * The questions worth asking now: up to three from the resident's sheet that
 * tell the player something (facts first; a person or place question only
 * when there is no fact to ask), minus those already asked this game (flags
 * `asked/<id>/<key>` plus `asked`). Then "Chat a while" (key "chat": small
 * talk, see chatKey) and last "Ask about a journal entry" (key "entry"; the UI
 * opens its picker). Never mentions a kinship word.
 */
export function suggestions(
  id: number,
  s: State,
  asked: string[] = [],
): Suggestion[] {
  const sh = sheets[id];
  const out: Suggestion[] = [];
  if (sh) {
    const done = new Set([...asked, ...askedKeys(id, s)]);
    const open = sh.facts.filter(
      (r) =>
        r.ask &&
        !done.has("fact:" + r.id) &&
        after(s, r.after) &&
        (r.trust ?? 0) <= trustOf(id, s),
    );
    out.push(...open.slice(0, 3).map((r) => ({ key: "fact:" + r.id, label: r.ask! })));
    if (!out.length) {
      const lead = [
        { key: "know0", label: personAsk(sh.knows[0][0]) },
        { key: "place", label: placeAsk[sh.place[0]] ?? labels.work },
        { key: "know1", label: personAsk(sh.knows[1][0]) },
      ].find((q) => !done.has(q.key));
      if (lead) out.push(lead);
    }
    out.push({ key: "chat", label: labels.chat });
  }
  out.push({ key: "entry", label: labels.entry });
  return out;
}

/**
 * The small-talk question "Chat a while" stands for: the first not yet asked
 * of work, the weather or hour, a person, the place, the topic they avoid and
 * their habit; once all are asked, the weather or hour again.
 */
export function chatKey(id: number, s: State, asked: string[] = []): string {
  const done = new Set([...asked, ...askedKeys(id, s)]),
    w = weatherKey(s);
  return (
    ["work", w, "know0", "place", "know1", "refuse", "habit"].find(
      (k) => !done.has(k),
    ) ?? w
  );
}

/** Whether a sheet key is a fact the resident will not tell yet (so it stays askable). */
export function factWithheld(id: number, key: string, s: State, listeners: number[]) {
  if (!key.startsWith("fact:")) return false;
  const r = sheets[id]?.facts.find((f) => f.id === key.slice(5));
  return !r || !!blocked(r, id, s, listeners);
}

/** Facts the player has been told this game, newest last: [resident id, text]. */
export function cluesHeard(s: State): [number, Text][] {
  const out: [number, Text][] = [];
  for (const k of Object.keys(s.flags)) {
    const m = /^asked\/(\d+)\/fact:(.+)$/.exec(k);
    if (!m) continue;
    const r = sheets[Number(m[1])]?.facts.find((f) => f.id === m[2]);
    if (r) out.push([Number(m[1]), r.text]);
  }
  return out;
}

/** First meeting: the cast line; then the sheet's `again` lines. */
export function greeting(id: number, s: State): Text {
  const met = s.people["met" + id] || 0,
    sh = sheets[id];
  if (!sh || met <= 1) return cast[id].line;
  return sh.again[met === 2 ? 0 : 1];
}

/** A stage direction to show with an answer (only "habit" has one). */
export function stageFor(id: number, key: string): Text | undefined {
  return key === "habit" ? sheets[id]?.habit : undefined;
}

function factAnswer(id: number, r: Reveal, s: State, listeners: number[]) {
  const why = blocked(r, id, s, listeners);
  return why ? blockLine(why) : r.text;
}

/**
 * The authored answer to `key` from resident `id`. Keys: work, know0, know1,
 * place, rain, dry, wind, evening, weather, refuse, habit, again0, again1,
 * fact:<fact id>, person:<cast id>, place:<place id>, record:<record id>,
 * entry:<record id> (a journal entry shown to them), greet.
 * `listeners` are the residents in earshot ([] = private).
 */
export function answer(
  id: number,
  key: string,
  s: State,
  listeners: number[],
): Text {
  const sh = sheets[id];
  if (!sh) return cast[id]?.line ?? generic.notYet;
  const smalltalk = [
    "work",
    "rain",
    "dry",
    "wind",
    "evening",
    "weather",
    "greet",
    "habit",
    "again0",
    "again1",
  ];
  if (id === 2 && s.flags.accused === "yes" && !smalltalk.includes(key))
    return pivot.tomasWritten;
  const [kind, arg = ""] = key.split(/:(.*)/s);
  switch (kind) {
    case "greet":
      return greeting(id, s);
    case "work":
      return sh.work;
    case "know0":
      return sh.knows[0][1];
    case "know1":
      return sh.knows[1][1];
    case "rain":
    case "dry":
    case "wind":
    case "evening":
      return sh[kind];
    case "weather":
      return sh[weatherKey(s) as "rain"];
    case "refuse":
      return sh.refuse.line;
    case "habit":
      return generic.habit;
    case "again0":
      return sh.again[0];
    case "again1":
      return sh.again[1];
    case "fact": {
      const r = sh.facts.find((f) => f.id === arg);
      return r ? factAnswer(id, r, s, listeners) : generic.notYet;
    }
    case "person": {
      const n = Number(arg);
      if (!cast[n]) return generic.notYet;
      if (n === id) return generic.self;
      const k = sh.knows.find(([who]) => who === n);
      return k ? k[1] : aboutPerson(n);
    }
    case "place": {
      if (!arg) return sh.place[1];
      if (arg === sh.place[0]) return sh.place[1];
      if (arg === cast[id].home) return sh.work;
      return aboutPlace(arg);
    }
    case "record":
    case "entry": {
      const fit = sh.facts.filter((f) => f.record === arg && after(s, f.after));
      // A shown entry gets the most specific reply; a named record the plainest.
      const r = kind === "entry" ? fit.at(-1) : fit[0];
      if (r) return factAnswer(id, r, s, listeners);
      if (kind === "record") return kept[arg] ?? generic.unknownRecord;
      return generic.entry[id % generic.entry.length];
    }
  }
  return cast[id].line;
}

/**
 * A short line for passing in the street. Never repeats a key in `used`
 * (keep `used` for the current visit). Returns null when nothing is left,
 * which means silence.
 */
/** Passing lines that name rain, wet steps or the evening only fit at those times. */
function fitsNow(line: Text, s: State) {
  const en = line.split("|")[0],
    h = hour(s);
  if (/\b(rain|wet)/i.test(en) && s.weather !== "rain") return false;
  if (/^evening\b/i.test(en) && (h < 1020 || h >= 1380)) return false;
  if (/^morning\b/i.test(en) && h >= 720) return false;
  return true;
}
export function passing(
  id: number,
  s: State,
  used: string[] = [],
): { key: string; line: Text } | null {
  const lines = sheets[id]?.passing ?? [];
  const start =
    (day(s) * 7 + id * 3 + Math.floor(hour(s) / 30)) % (lines.length || 1);
  for (let i = 0; i < lines.length; i++) {
    const n = (start + i) % lines.length,
      key = "pass/" + id + "/" + n;
    if (used.includes(key) || !fitsNow(lines[n], s)) continue;
    return { key, line: lines[n] };
  }
  return null;
}

/** Convenience: answer with the listeners worked out from the state. */
export const answerHere = (id: number, key: string, s: State) =>
  answer(id, key, s, listenersOf(s));

/** Title of a record, for choice labels ("Burial register?"). */
export const recordAsk = (r: string): Text =>
  records[r]
    ? records[r][1]
        .split("|")
        .map((x) => x + "?")
        .join("|")
    : r;
/** Plain-language name of a key, for tests and debugging. */
export const describe = (key: string, lang: "en" | "ru" | "et" = "en") =>
  tr(
    key.startsWith("person:")
      ? personAsk(Number(key.slice(7)))
      : key.startsWith("place:")
        ? (placeAsk[key.slice(6)] ?? key)
        : key.startsWith("record:")
          ? recordAsk(key.slice(7))
          : key,
    lang,
  );
