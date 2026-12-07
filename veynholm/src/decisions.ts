// Yes-or-no points decided by Jev (typesafe/jev-1.14) with an authored local rule.
// Pure: no DOM, no network. The server imports this file, so it may only import types.
import type { State } from "./sim.ts";
import type { Text } from "./content.ts";

export type Band = "low" | "mid" | "high";
export type Suspicion = "none" | "some" | "high";
export type Bands = {
  trust: Band;
  suspicion: Suspicion;
  favourOwed: boolean;
  witness: boolean;
};
export type DecisionContext = {
  /** Cast id of the person deciding. Needed for household and side-case points. */
  speaker?: number;
  /** Residents in earshot (may include the speaker). */
  listeners: number[];
  /** True when the player chose offline play or live services are unavailable. */
  offline?: boolean;
};
export type DecisionPoint = {
  id: string;
  /** Fixed cast id, or -1 when the context names the speaker. */
  speaker: number;
  /** Plain description sent to Jev. Never contains case answers. */
  role: string;
  question: string;
  reactions: string[];
  criteria: Record<string, string>;
  /** Authored line per reaction ("en|ru|et"). */
  lines: Record<string, Text>;
  /** Which UI action opens this point (for the client wiring). */
  trigger: string;
};
export type DecisionResult = {
  reaction: string;
  line: Text;
  source: "jev" | "local" | "saved";
  /** Dispatch this before any sound plays. */
  action: { k: "decide"; v: string; id: string };
  /** Approved voice line id, if one exists for this reaction. */
  voice: string | null;
};

// Eda's three original lines must stay identical to src/words.ts `reactions` (tested).
const eda: Record<string, Text> = {
  admit:
    "“Ten minutes, then. Touch nothing on the shaft.”|«Десять минут, не больше. Вал не трогай».|„Kümme minutit siis. Võlli ära puutu.”",
  witness:
    "“Marta can witness a proper inventory. I will open the door when she arrives.”|«Марта засвидетельствует опись. Когда она придёт, я открою дверь».|„Marta saab varaloendit tunnistada. Kui ta tuleb, teen ukse lahti.”",
  seal: "“Bring me the clerk’s leave under the hall seal, and the door is yours.”|«Принеси разрешение писаря с печатью ратуши — тогда открою».|„Too mulle kirjutaja luba raekoja pitseriga, siis teen ukse lahti.”",
  verify:
    "“Stay here. Leena can fetch him before the wheel stops.”|«Останься. Леена приведёт его, пока колесо не встало».|„Oota siin. Leena toob ta enne, kui ratas seisma jääb.”",
  refuse:
    "“Keep your pennies. Come with the guild tomorrow.”|«Оставь пенни себе. Приходи завтра с цехом».|„Hoia oma pennid. Tule homme koos gildiga.”",
  counter:
    "“No coin. Come at eight with the guild witnesses and look as long as you like.”|«Денег не надо. Приходи к восьми со свидетелями от цеха и смотри сколько хочешь».|„Raha pole vaja. Tule kell kaheksa gildi tunnistajatega ja vaata nii kaua, kui tahad.”",
};
const edaPlainRefuse: Text =
  "“Not today. The room opens for the guild in the morning.”|«Не сегодня. Утром комнату откроют для цеха».|„Täna mitte. Hommikul avatakse ruum gildile.”";
const edaReactions = [
  "admit",
  "witness",
  "seal",
  "verify",
  "refuse",
  "counter",
];
const edaCriteria: Record<string, string> = {
  admit: "Let the visitor into the wheel room now, on the terms offered.",
  witness:
    "Open only with Marta present as witness, in return for a copy delivered to the hall.",
  seal: "Ask for the clerk's written leave under the hall seal before opening.",
  verify:
    "Send Leena to check the claim with the clerk while the visitor waits.",
  refuse: "Keep the room closed until the public opening.",
  counter:
    "Propose other terms: the public opening with guild witnesses, at no fee.",
};
const edaPoint = (
  id: string,
  question: string,
  trigger: string,
  lines: Record<string, Text> = eda,
): DecisionPoint => ({
  id,
  speaker: 1,
  role: "mill keeper, at the wheel room door",
  question,
  reactions: edaReactions,
  criteria: edaCriteria,
  lines,
  trigger,
});

export const decisionPoints: Record<string, DecisionPoint> = {
  "eda.open": edaPoint(
    "eda.open",
    "A visitor asks plainly to see the wheel room. How does the keeper answer?",
    "Mill, talking to Eda: the player asks to see the wheel room with no offer (typed request or the suggested question).",
    { ...eda, refuse: edaPlainRefuse },
  ),
  "eda.favour": edaPoint(
    "eda.favour",
    "A visitor asks to see the wheel room as a favour. How does the keeper answer?",
    "Mill, talking to Eda: the player picks the favour action or types a request for a favour.",
    { ...eda, refuse: edaPlainRefuse },
  ),
  "eda.bluff": edaPoint(
    "eda.bluff",
    "A visitor says the clerk already gave permission. The claim is unverified. How does the keeper answer?",
    "Mill, talking to Eda: the player claims the clerk's permission (bluff action, or the typed conditional sentence after the terms are clarified).",
  ),
  "eda.pay": edaPoint(
    "eda.pay",
    "A visitor offers two pennies to see the wheel room alone. How does the keeper answer?",
    "Mill, talking to Eda: the player confirms the pay action.",
  ),
  "marta.entry": {
    id: "marta.entry",
    speaker: 0,
    role: "mortuary attendant who keeps the register",
    question:
      "The visitor asks what she will write in the register. What does she do?",
    reactions: ["accept", "second"],
    criteria: {
      accept: "Write the entry as the visitor states it.",
      second: "Ask for a second witness before writing anything.",
    },
    lines: {
      accept:
        "“Then I write your words as they are, and you sign beneath.”|«Тогда запишу твои слова как есть, а ты подпишись ниже».|„Siis kirjutan su sõnad nii, nagu need on, ja sina kirjutad alla.”",
      second:
        "“Not with only the two of us. Bring a second witness and I will write it.”|«Вдвоём не запишу. Приведи второго свидетеля — тогда запишу».|„Kahekesi ma seda kirja ei pane. Too teine tunnistaja, siis kirjutan.”",
    },
    trigger:
      "Mortuary, talking to Marta: the player chooses how the register entry is made (before the discreet/share choice).",
  },
  "ivo.marks": {
    id: "ivo.marks",
    speaker: 4,
    role: "sexton who keeps the old books",
    question:
      "The visitor shows two marks and asks about them. What does he do?",
    reactions: ["identify", "witnessed", "decline"],
    criteria: {
      identify:
        "Say whose mark it is, at the counter where it can be recorded.",
      witnessed:
        "Name the register that shows who was present, not whose mark it is.",
      decline: "Decline to speak about the marks.",
    },
    lines: {
      identify:
        "“I know whose mark that is. I will say it at the hall counter, where it can be written down.”|«Я знаю, чей это знак. Скажу у стола в ратуше, где это запишут».|„Ma tean, kelle märk see on. Ütlen selle raekoja leti juures, kus see kirja pannakse.”",
      witnessed:
        "“Whose it is, I won’t swear. Who stood by when it was made, the register will tell you.”|«Чей он, клясться не стану. А кто стоял рядом, когда его ставили, скажет книга».|„Kelle oma see on, selle peale ma ei vannu. Kes kõrval seisis, kui see tehti, seda ütleb raamat.”",
      decline:
        "“Marks are for clerks. Ask me about winters.”|«Знаки — дело писарей. Спроси меня лучше о зимах».|„Märgid on kirjutajate asi. Küsi minult parem talvede kohta.”",
    },
    trigger:
      "Talking to Ivo: the player discloses a linked pair of entries that shows two marks (the disclose action).",
  },
  "tomas.challenge": {
    id: "tomas.challenge",
    speaker: 2,
    role: "town clerk at the public counter",
    question:
      "The visitor questions or accuses the clerk about an entry. How does he answer?",
    reactions: ["private", "complaint"],
    criteria: {
      private: "Answer the visitor privately, away from the counter.",
      complaint: "Require a signed complaint before answering.",
    },
    lines: {
      private:
        "“Not across the counter. Step into the side room and I will answer you there.”|«Не через стойку. Пройди в боковую комнату, там отвечу».|„Mitte üle leti. Astu kõrvaltuppa, seal vastan.”",
      complaint:
        "“If you accuse the book, sign a complaint. Then I answer in writing.”|«Если обвиняешь книгу — подпиши жалобу. Тогда отвечу письменно».|„Kui süüdistad raamatut, kirjuta kaebusele alla. Siis vastan kirjalikult.”",
    },
    trigger:
      "Hall, talking to Tomas: the player accuses him or asks about an entry (accuse, source or direct actions, or a typed challenge).",
  },
  "anu.intro": {
    id: "anu.intro",
    speaker: 3,
    role: "innkeeper who seats guests",
    question:
      "The visitor asks for an introduction to another guest. What does she do?",
    reactions: ["fee", "favour", "refuse"],
    criteria: {
      fee: "Make the introduction for the usual two-penny fee.",
      favour:
        "Make the introduction in return for a small favour instead of money.",
      refuse: "Decline to make the introduction.",
    },
    lines: {
      fee: "“Two pennies, and I will seat you at her table.”|«Два пенни — и я посажу тебя за её стол».|„Kaks penni ja ma panen su tema laua taha istuma.”",
      favour:
        "“Keep your coin. Carry a basket to the bakery for me, and I will introduce you.”|«Оставь деньги себе. Отнеси для меня корзину в пекарню — и я вас познакомлю».|„Hoia oma raha. Vii minu eest üks korv pagari juurde, siis tutvustan teid.”",
      refuse:
        "“I seat guests. I do not hand them to one another.”|«Я рассаживаю гостей, а не свожу их друг с другом».|„Mina juhatan külalised lauda, kokku ma neid ei vii.”",
    },
    trigger: "Inn, talking to Anu: the player picks the introduction action.",
  },
  "household.door": {
    id: "household.door",
    speaker: -1,
    role: "head of a household, answering the door",
    question:
      "A visitor arrives at the household's door. What does the household do?",
    reactions: ["invite", "step", "later"],
    criteria: {
      invite: "Invite the visitor inside.",
      step: "Talk on the doorstep only.",
      later: "Name a better time to call.",
    },
    lines: {
      invite:
        "“Come in out of the wet. Mind the step.”|«Заходи, нечего мокнуть. Осторожно, порог».|„Tule sisse, vihma eest ära. Vaata ette, lävi on kõrge.”",
      step: "“We can talk here on the step.”|«Поговорим здесь, на пороге».|„Räägime siinsamas trepil.”",
      later:
        "“Not now. Come back after the evening bell.”|«Не сейчас. Приходи после вечернего колокола».|„Mitte praegu. Tule tagasi pärast õhtukella.”",
    },
    trigger:
      "A household's door (widow, weaver and other private homes): the player knocks or enters without an invitation. Pass the household head as ctx.speaker.",
  },
  "side.lead": {
    id: "side.lead",
    speaker: -1,
    role: "resident who brought a small dispute to the visitor",
    question:
      "The visitor brings the settled facts of a small dispute. How should it be closed?",
    reactions: ["settle", "hearing"],
    criteria: {
      settle: "Accept a private settlement between the families.",
      hearing: "Insist on a public hearing at the hall.",
    },
    lines: {
      settle:
        "“Let the families settle it between them. The hall need not hear of it.”|«Пусть семьи договорятся между собой. Ратуше об этом знать незачем».|„Las pered lepivad omavahel kokku. Raekoda ei pea sellest kuulma.”",
      hearing:
        "“This goes before the hall, where everyone can hear it.”|«Это дело для ратуши, пусть слышат все».|„See läheb raekotta, kus kõik seda kuulevad.”",
    },
    trigger:
      "An invitation (side case) with proof, at its place: before choosing private or public (case actions n=4/5). Pass the case lead as ctx.speaker; map settle to n=4 and hearing to n=5.",
  },
};

const flagsOf = (s: State) => s.flags;
const hasFact = (s: State, id: string) => s.facts.some((f) => f.id === id);
function speakerOf(point: DecisionPoint, ctx: DecisionContext) {
  return point.speaker >= 0 ? point.speaker : (ctx.speaker ?? -1);
}
/** Banded state sent to Jev. Never contains secrets or case answers. */
export function bands(s: State, speaker: number, listeners: number[]): Bands {
  const p = s.people,
    f = flagsOf(s);
  let trust =
    ((p["met" + speaker] || 0) >= 2 ? 1 : 0) + (p["trust" + speaker] || 0);
  if (speaker === 1) trust += p.edaTrust || 0;
  if ((p["favour" + speaker] || 0) > 0) trust += 1;
  const raw =
    speaker === 1
      ? p.edaSuspicion || 0
      : speaker === 2
        ? p.clerkSuspicion || 0
        : p["suspicion" + speaker] || 0;
  const alone = f.privacy === s.place && f.privacyWith === String(speaker);
  return {
    trust: trust <= 0 ? "low" : trust === 1 ? "mid" : "high",
    suspicion: raw <= 0 ? "none" : raw === 1 ? "some" : "high",
    favourOwed:
      (speaker === 1 && (f.promise === "owed" || f.promise === "late")) ||
      (p["favour" + speaker] || 0) > 0 ||
      (p["owed" + speaker] || 0) > 0,
    witness: !alone && listeners.some((id) => id !== speaker),
  };
}
const atLeast = (b: Band, min: Band) =>
  ["low", "mid", "high"].indexOf(b) >= ["low", "mid", "high"].indexOf(min);

/** Whether the point can be raised at all right now. */
export function pointOpen(pointId: string, s: State, ctx: DecisionContext) {
  const point = decisionPoints[pointId],
    f = flagsOf(s);
  if (!point) return false;
  const speaker = speakerOf(point, ctx);
  if (speaker < 0) return false;
  if (point.speaker >= 0 && s.dialogue !== point.speaker) return false;
  if (pointId.startsWith("eda."))
    return (
      s.place === "mill" &&
      hasFact(s, "voice") &&
      (!f.access || f.access === "expired")
    );
  if (pointId === "anu.intro") return s.place === "inn" && !f.intro;
  return true;
}
/** Reactions the speaker may legally take now; [] when the point is closed. */
export function legalReactions(
  pointId: string,
  s: State,
  ctx: DecisionContext,
): string[] {
  if (!pointOpen(pointId, s, ctx)) return [];
  const point = decisionPoints[pointId],
    f = flagsOf(s),
    p = s.people,
    b = bands(s, speakerOf(point, ctx), ctx.listeners);
  const promise = f.promise === "owed" || f.promise === "late";
  const familyHurt = !!f.familyMemory && !f.repaired;
  const legal: Record<string, boolean> = {
    // Eda
    admit:
      b.suspicion !== "high" &&
      f.bluff !== "discovered" &&
      (pointId === "eda.pay"
        ? s.money >= 2 && !f.leaveUntil
        : pointId === "eda.bluff"
          ? b.suspicion === "none"
          : pointId === "eda.favour"
            ? !promise
            : atLeast(b.trust, "mid")),
    witness: !promise,
    seal: pointId !== "eda.pay" && !f.copy,
    verify:
      pointId === "eda.bluff" && !["verify", "checked"].includes(f.bluff ?? ""),
    counter: pointId === "eda.pay" || pointId === "eda.favour",
    // Marta
    accept: true,
    second: !b.witness,
    // Ivo
    identify: atLeast(b.trust, "mid") && b.suspicion !== "high",
    witnessed: true,
    decline: true,
    // Tomas
    private: f.accused !== "yes",
    complaint: true,
    // Anu
    fee: s.money >= 2,
    favour: atLeast(b.trust, "mid") && !b.favourOwed,
    // Household
    invite: !familyHurt && b.suspicion !== "high",
    step: true,
    later: true,
    // Side cases
    settle: (p.householdStanding || 0) >= 0,
    hearing: true,
    refuse: true,
  };
  return point.reactions.filter((r) => legal[r]);
}
/** The authored offline rule. Always returns a legal reaction, or "" when the point is closed. */
export function localRule(
  pointId: string,
  s: State,
  ctx: DecisionContext,
): string {
  const legal = legalReactions(pointId, s, ctx);
  if (!legal.length) return "";
  const point = decisionPoints[pointId],
    f = flagsOf(s),
    p = s.people,
    b = bands(s, speakerOf(point, ctx), ctx.listeners);
  const ok = (r: string) => legal.includes(r);
  const first = (...rs: string[]) => rs.find(ok) ?? legal[legal.length - 1];
  switch (pointId) {
    case "eda.bluff":
      // Check an unverified claim first; once checked, fall back on trust.
      if (b.suspicion === "high") return first("refuse");
      if (ok("verify")) return "verify";
      return b.trust === "high"
        ? first("admit", "witness", "refuse")
        : b.trust === "mid"
          ? first("witness", "seal", "refuse")
          : first("seal", "refuse");
    case "eda.pay":
      if (b.suspicion === "high") return first("refuse");
      return b.suspicion === "some"
        ? first("witness", "counter", "refuse")
        : first("admit", "counter");
    case "eda.favour":
      if (b.suspicion === "high") return first("refuse");
      return b.trust === "high"
        ? first("admit", "witness", "counter")
        : b.trust === "mid"
          ? first("witness", "counter")
          : first("seal", "counter");
    case "eda.open":
      if (b.suspicion === "high") return first("refuse");
      return b.trust === "high"
        ? first("admit", "witness", "seal")
        : b.trust === "mid"
          ? first("witness", "seal", "refuse")
          : first("seal", "refuse");
    case "marta.entry":
      return b.witness || atLeast(b.trust, "mid")
        ? first("accept")
        : first("second");
    case "ivo.marks":
      return b.trust === "high"
        ? first("identify", "witnessed")
        : b.trust === "mid"
          ? first("witnessed")
          : first("decline");
    case "tomas.challenge":
      return f.accused === "yes" || b.witness
        ? first("complaint")
        : first("private");
    case "anu.intro":
      return s.money >= 2 ? first("fee") : first("favour", "refuse");
    case "household.door": {
      const late = s.time % 1440 >= 1200 || s.time % 1440 < 420;
      if (f.familyMemory && !f.repaired) return first("later");
      if (b.trust === "high") return first("invite", "step");
      return late ? first("later") : first("step");
    }
    case "side.lead":
      return (p.householdStanding || 0) >= (p.guildStanding || 0)
        ? first("settle", "hearing")
        : first("hearing");
  }
  return legal[0];
}
/** A stable event id for a decision. Compute it once when the point opens and reuse it on retry. */
export function eventIdFor(pointId: string, s: State, n = 0) {
  return (
    "d-" +
    s.uid.replace(/[^a-zA-Z0-9]/g, "").slice(0, 32) +
    "-" +
    pointId.replace(/[^a-z]/g, "-") +
    "-" +
    s.seq +
    "-" +
    n
  ).slice(0, 90);
}
const eventRe = /^[a-zA-Z0-9-]{8,90}$/;
export function lineFor(pointId: string, reaction: string): Text {
  return decisionPoints[pointId]?.lines[reaction] ?? "";
}
export function voiceFor(pointId: string, reaction: string) {
  // Approved recordings exist only for Eda's original three replies.
  return ["eda.bluff", "eda.pay"].includes(pointId) &&
    ["verify", "witness", "refuse"].includes(reaction)
    ? "r" + reaction
    : null;
}
function result(
  pointId: string,
  reaction: string,
  eventId: string,
  source: DecisionResult["source"],
): DecisionResult {
  return {
    reaction,
    line: lineFor(pointId, reaction),
    source,
    action: { k: "decide", v: pointId + ":" + reaction, id: eventId },
    voice: voiceFor(pointId, reaction),
  };
}
export type DecisionFetcher = (
  op: string,
  data: object,
  signal: AbortSignal,
) => Promise<Response>;
/**
 * Decide one yes-or-no point. Never resamples: a committed event id returns the
 * saved reaction. Jev sees only banded state and the legal reactions; when one
 * reaction is legal, when offline, and on any failure the authored local rule
 * decides. Returns null when the point is not open now.
 */
export async function decide(
  fetcher: DecisionFetcher | null,
  pointId: string,
  s: State,
  ctx: DecisionContext,
  eventId: string,
  timeoutMs = 3000,
): Promise<DecisionResult | null> {
  const point = decisionPoints[pointId];
  if (!point || !eventRe.test(eventId)) return null;
  const saved = s.flags["decision/" + eventId];
  if (saved && point.reactions.includes(saved))
    return result(pointId, saved, eventId, "saved");
  const legal = legalReactions(pointId, s, ctx);
  if (!legal.length) return null;
  const local = () =>
    result(pointId, localRule(pointId, s, ctx), eventId, "local");
  if (legal.length === 1 || ctx.offline || !fetcher) return local();
  const ctrl = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<null>((resolve) => {
    timer = setTimeout(() => {
      ctrl.abort();
      resolve(null);
    }, timeoutMs);
  });
  try {
    const choice = await Promise.race([
      (async () => {
        const r = await fetcher(
          "decision",
          {
            event: eventId,
            point: pointId,
            reactions: legal,
            bands: bands(s, speakerOf(point, ctx), ctx.listeners),
          },
          ctrl.signal,
        );
        if (!r.ok) return null;
        const data = await r.json();
        return typeof data?.choice === "string" && legal.includes(data.choice)
          ? (data.choice as string)
          : null;
      })().catch(() => null),
      late,
    ]);
    return choice ? result(pointId, choice, eventId, "jev") : local();
  } finally {
    clearTimeout(timer);
  }
}

/** Server check for a decision request. Throws unless it is well formed and legal in shape. */
export function checkDecision(input: unknown) {
  const i = input as { point?: string; reactions?: unknown; bands?: Bands };
  const point = decisionPoints[i?.point ?? ""];
  const b = i?.bands;
  if (
    !point ||
    !Object.hasOwn(decisionPoints, i.point!) ||
    !Array.isArray(i.reactions) ||
    i.reactions.length < 2 ||
    new Set(i.reactions).size !== i.reactions.length ||
    !i.reactions.every(
      (r) => typeof r === "string" && point.reactions.includes(r),
    ) ||
    !b ||
    !["low", "mid", "high"].includes(b.trust) ||
    !["none", "some", "high"].includes(b.suspicion) ||
    typeof b.favourOwed !== "boolean" ||
    typeof b.witness !== "boolean"
  )
    throw Error("illegal act");
  return {
    point,
    reactions: i.reactions as string[],
    bands: {
      trust: b.trust,
      suspicion: b.suspicion,
      favourOwed: b.favourOwed,
      witness: b.witness,
    },
  };
}
