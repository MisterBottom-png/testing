/**
 * Internal: which pinned pairs of entries amount to which reading at each
 * hearing stage, and how witnesses answer a theory. Never shown to the player.
 * A theory's relation word (supports / conflicts / may refer to) is the
 * player's own judgement and does not change the match.
 */
export type Stage = "oren" | "fees" | "memory";
type Pair = [string, string];

export const readingPairs: Record<Stage, Record<string, Pair[]>> = {
  oren: {
    family: [
      ["wage", "burial"],
      ["receipt", "custom"],
    ],
    house: [
      ["sander", "voice"],
      ["rota", "voice"],
    ],
    old: [
      ["repair", "voice"],
      ["repair", "tie"],
    ],
    lie: [
      ["doors", "voice"],
      ["tie", "list"],
    ],
  },
  fees: {
    one: [
      ["books", "halves"],
      ["books", "burial"],
    ],
    two: [["books", "receipt"]],
  },
  memory: {
    prior: [
      ["primer", "voice"],
      ["memory", "swatch"],
    ],
    later: [
      ["primer", "oath"],
      ["memory", "burial"],
    ],
  },
};

/** Entries that can stand as the proof passage at each stage. */
export const stageProof: Record<Stage, string[]> = {
  oren: ["wage", "repair", "sander", "receipt", "doors", "tie", "rota"],
  fees: ["books", "halves"],
  memory: ["primer", "memory", "swatch"],
};

const same = (p: Pair, a: string, b: string) =>
  (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a);

/** The reading a pinned pair amounts to at a stage, or "" for none. */
export function readingOf(stage: Stage, a: string, b: string) {
  for (const [reading, pairs] of Object.entries(readingPairs[stage]))
    if (pairs.some((p) => same(p, a, b))) return reading;
  return "";
}

/** Any stage and reading for a pair (first match). */
export function matchAny(a: string, b: string) {
  for (const stage of Object.keys(readingPairs) as Stage[]) {
    const r = readingOf(stage, a, b);
    if (r) return { stage, reading: r };
  }
  return null;
}

/** The passage of the pair that can be argued from at this stage. */
export function proofOf(stage: Stage, a: string, b: string) {
  return stageProof[stage].includes(a)
    ? a
    : stageProof[stage].includes(b)
      ? b
      : "";
}

export type ReplyKind = "premise" | "counter" | "unknown";

/** Who has something to say about which reading. Others admit not knowing. */
const knows: Record<number, Record<string, ReplyKind>> = {
  // Ivo keeps the burial book.
  4: {
    "oren/family": "counter",
    "oren/house": "premise",
    "oren/old": "premise",
    "oren/lie": "premise",
    "memory/later": "premise",
  },
  // Marta keeps the slate and the tally.
  0: { "oren/lie": "premise", "oren/family": "premise" },
  // Tomas keeps the hall copies.
  2: { "fees/two": "counter", "fees/one": "premise", "oren/old": "counter" },
};

export function replyKind(who: number, stage: string, reading: string) {
  if (!stage) return "unknown" as ReplyKind;
  return knows[who]?.[stage + "/" + reading] ?? "unknown";
}

/** Authored replies. Specific lines first, then plain ones by kind. */
const specific: Record<string, string> = {
  "4/oren/family":
    "“A widow could draw a dead man’s wages. She made her own mark. Look at who signed, not whose name stands first.”|«Вдова могла получить плату за умершего. Ставила свой знак. Смотри, кто расписался, а не чьё имя первое».|„Lesk võis surnu palga välja võtta. Ta pani oma märgi. Vaata, kes alla kirjutas, mitte kelle nimi on ees.”",
  "4/oren/house":
    "“In the House of the Lamp half the town is somebody’s brother. Which line says the word was meant for one of them?”|«В Доме лампады полгорода — чьи-то братья. Какая строка говорит, что слово было обращено к кому-то из них?»|„Lambikojas on pool linna kellegi vend. Milline rida ütleb, et sõna oli mõeldud ühele neist?”",
  "4/oren/old":
    "“A promise has a date only if someone wrote it down. Who wrote this one, and when?”|«У обещания есть дата, только если его кто-то записал. Кто записал это и когда?»|„Lubadusel on kuupäev ainult siis, kui keegi selle kirja pani. Kes selle kirja pani ja millal?”",
  "4/oren/lie":
    "“Misled? He gave you a door. Did you find it shut, or did you find the wrong door?”|«Запутал? Он назвал тебе дверь. Она оказалась заперта или это была не та дверь?»|„Eksitas? Ta nimetas sulle ukse. Kas see oli kinni või leidsid vale ukse?”",
  "2/fees/two":
    "“Two slips, one torn corner. If they were two payments, why does the balance hold only one?”|«Две расписки, один оторванный уголок. Если платежей было два, почему в итоге только один?»|„Kaks sedelit, üks rebitud nurk. Kui makseid oli kaks, miks on saldos ainult üks?”",
  "2/oren/old":
    "“The bill is dated, yes. But a bill is what was lent, not what was meant.”|«Счёт датирован, да. Но счёт говорит, что одолжили, а не что имели в виду».|„Arve on dateeritud, jah. Kuid arve ütleb, mis laenati, mitte mida mõeldi.”",
};
const plain: Record<ReplyKind, string> = {
  premise:
    "“You put those two side by side. I am not sure the first one says what you think it says.”|«Ты положил эти две рядом. Не уверен, что первая говорит то, что ты думаешь».|„Sa panid need kaks kõrvuti. Ma pole kindel, et esimene ütleb seda, mida sa arvad.”",
  counter:
    "“I have seen it go the other way. Ask who else signed that day.”|«Я видел и обратное. Спроси, кто ещё расписался в тот день».|„Olen näinud ka vastupidist. Küsi, kes veel sel päeval alla kirjutas.”",
  unknown:
    "“I cannot tell you if those belong together. That is not my book.”|«Не скажу, связаны ли они. Это не моя книга».|„Ma ei oska öelda, kas need käivad kokku. See pole minu raamat.”",
};

export function witnessReply(who: number, a: string, b: string) {
  const m = matchAny(a, b),
    stage = m?.stage ?? "",
    reading = m?.reading ?? "",
    kind = replyKind(who, stage, reading);
  return {
    kind,
    line: specific[who + "/" + stage + "/" + reading] ?? plain[kind],
  };
}

/** Readings the evidence does not flatly rule out (they may close a stage). */
export const closable: Record<Stage, string[]> = {
  oren: ["family", "house", "old", "lie"],
  fees: ["one"],
  memory: ["prior"],
};
