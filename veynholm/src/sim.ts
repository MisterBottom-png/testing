import { trades } from "./life.ts";
import { cast, site, town, sites, doorPoint } from "./content.ts";
import { records } from "./internal/records.ts";
import {
  readingOf,
  proofOf,
  closable,
  witnessReply,
  type Stage,
} from "./internal/theories.ts";
import { patterns, dilemmas } from "./internal/patterns.ts";
import { scenes, sceneFlag, sceneLive, sceneDuty } from "./scenes.ts";
import { routinePlace } from "./routines.ts";
export const version = 5;
export type Fact = {
  id: string;
  t: number;
  where: string;
  from: string;
  witness: number[];
};
/** A pinned pair. It becomes a theory once the player names it. */
export type Link = {
  a: string;
  b: string;
  kind: string;
  /** The player's own words. Empty until named. */
  name?: string;
  /** Witness answers kept beside the theory, never scored. */
  replies?: { p: number; l: string; t: number }[];
};
/** A named theory that, at this stage, amounts to a reading the evidence allows. */
export function qualifying(s: State, stage: Stage) {
  for (let i = 0; i < s.links.length; i++) {
    const l = s.links[i];
    if (!l.name || !has(s, l.a) || !has(s, l.b)) continue;
    const reading = readingOf(stage, l.a, l.b),
      proof = proofOf(stage, l.a, l.b);
    if (reading && proof && closable[stage].includes(reading)) return i;
  }
  return -1;
}
export type Offer = {
  id: string;
  p: number;
  day: number;
  cause: string;
  status: "offered" | "open" | "declined" | "private" | "public";
  proof: boolean;
  route: number;
  commit?: {
    trace: string;
    copy: string;
    answer: number[];
    rival: number;
    cost: string;
    lead: number;
  };
  decision?: string;
};
export type Action = { k: string; v?: string; n?: number; id?: string };
export function fresh(seed = 1) {
  return {
    version,
    uid: crypto.randomUUID(),
    seq: 0,
    seed,
    time: 1035,
    place: "gate",
    inside: false,
    x: 0,
    z: 68,
    yaw: 0,
    pitch: 0,
    money: 8,
    entrusted: 0,
    flags: {} as Record<string, string>,
    people: {} as Record<string, number>,
    facts: [
      {
        id: "letter",
        t: 1035,
        where: "gate",
        from: "council",
        witness: [],
      } as Fact,
    ],
    links: [] as Link[],
    notes: "",
    sketches: [] as string[],
    images: {} as Record<string, string>,
    history: [] as { k: string; t: number; v: string }[],
    heard: {} as Record<string, string>,
    offers: [] as Offer[],
    visited: ["gate"],
    chips: 0,
    round: 0,
    opponent: 3,
    dialogue: -1,
    substantive: false,
    chair: "",
    snapshot: 0,
    weather: "rain",
    reserved: [] as string[],
    events: [] as string[],
    cursor: 0,
    log: [] as { p: number; l: string; t: number }[],
    chain: [] as { object: string; holder: string; t: number }[],
    lastDay: 0,
  };
}
export type State = ReturnType<typeof fresh>;
export const day = (s: State) => Math.floor(s.time / 1440) + 1;
export const hour = (s: State) => s.time % 1440;
export const has = (s: State, id: string) => s.facts.some((f) => f.id === id);
export function fact(s: State, id: string, w: number[] = []) {
  if (records[id] && !has(s, id))
    s.facts.push({
      id,
      t: s.time,
      where: s.place,
      from: records[id][3],
      witness: w,
    });
}
export function at(s: State, p: string) {
  return s.place === p;
}
export function residents(s: State, p = s.place) {
  if (s.flags.tunnel) return [];
  return cast.filter((c) => residentPlace(s, c.id) === p);
}
function duty(s: State, id: number) {
  if (
    s.flags.archiveKey === "paired" &&
    !s.flags.cofferOpened &&
    [0, 4].includes(id)
  )
    return "cathedral";
  const h = hour(s),
    d = day(s);
  if (id === 0 && s.flags.curtain && !has(s, "voice"))
    return s.flags.curtain === "stay" ? "mortuary" : "cemetery";
  if (id === 31 && h >= 1080 && h < 1260) return "inn";
  const scene = sceneDuty(s, id);
  if (scene) return scene;
  if (id === 0 && s.flags.access === "marta" && !s.flags.purse) return "mill";
  if ([13, 29].includes(id) && s.flags.access === "public" && !s.flags.purse)
    return "mill";
  if (id === 5)
    return d === 1 && (!s.flags.leena || h < 1051)
      ? "gate"
      : h >= 1095
        ? "inn"
        : s.flags.leena && h < 1065
          ? "mortuary"
          : h >= 1030
            ? "market"
            : "bridge";
  if (id === 3 && h >= 1020 && h < 1095) return "market";
  if (id === 0 && h >= 1090 && h < 1120 && !s.flags.delay) return "cathedral";
  if (id === 4 && h >= 1120 && h < 1170) return "inn";
  if (
    id === 4 &&
    ((d > 1 && h >= 480 && h < 660) || s.flags.delay === "morning")
  )
    return "hall";
  if (id === 19 || id === 20) return h >= 1095 ? "inn" : "market";
  if (id === 2 && s.flags.fees === "public") return "lodgings";
  if (id === 1 && h > 1140) return "inn";
  // Everyone else follows a written day (routines.ts), with a rain variant.
  const routine = routinePlace(id, h, s.weather === "rain");
  if (routine) return routine;
  return cast[id].home;
}
function doorstep(p: string) {
  const loc = site(p),
    b = sites.find((b) => b.id === p);
  if (!b) return { x: loc.x + 2.5, z: loc.z - 4.8 };
  const d = doorPoint(b, 2.1);
  return { x: d.x, z: d.z + 2.7 };
}
const changes = [
  360, 390, 430, 480, 490, 660, 680, 710, 1020, 1030, 1051, 1065, 1080, 1090,
  1095, 1120, 1140, 1141, 1155, 1170, 1215, 1260,
];
export function journey(s: State, id: number) {
  const h = hour(s),
    when = changes.filter((t) => t <= h && h - t < 6).at(-1);
  if (when === undefined) return null;
  const place = duty(s, id),
    previous = duty({ ...s, time: s.time - h + when - 0.01 }, id);
  if (previous === place) return null;
  const a = doorstep(previous),
    b = doorstep(place),
    cross = a.x < -40 || b.x < -40,
    bridge = [-3, 44, -58].sort(
      (a1, b1) =>
        Math.abs(a.z - a1) +
        Math.abs(b.z - a1) -
        Math.abs(a.z - b1) -
        Math.abs(b.z - b1),
    )[0],
    lane = (x: number) =>
      x < -40 ? -42 : x >= 28 ? 36 : x > 5 ? 9 : x < -5 ? -7 : 0;
  const pts = [
    a,
    { x: lane(a.x), z: a.z },
    ...(cross
      ? [
          { x: lane(a.x), z: bridge },
          { x: lane(b.x), z: bridge },
        ]
      : [
          { x: lane(a.x), z: (a.z + b.z) / 2 },
          { x: lane(b.x), z: (a.z + b.z) / 2 },
        ]),
    { x: lane(b.x), z: b.z },
    b,
  ];
  const lengths = pts
    .slice(1)
    .map((p, i) => Math.hypot(p.x - pts[i].x, p.z - pts[i].z));
  const total = lengths.reduce((x, y) => x + y, 0);
  let progress = (h - when) * 14;
  if (progress >= total) return null;
  for (let i = 0; i < lengths.length; i++) {
    if (progress <= lengths[i] && lengths[i] > 0.01) {
      const t = progress / lengths[i],
        p = pts[i],
        q = pts[i + 1];
      return {
        x: p.x + (q.x - p.x) * t,
        z: p.z + (q.z - p.z) * t,
        yaw: Math.atan2(q.x - p.x, q.z - p.z),
        from: previous,
        to: place,
      };
    }
    progress -= lengths[i];
  }
  return null;
}
export function residentPlace(s: State, id: number) {
  const j = journey(s, id);
  if (!j) return duty(s, id);
  let nearest = town[0],
    d = Infinity;
  for (const p of town) {
    const a = doorstep(p.id),
      dist = Math.hypot(a.x - j.x, a.z - j.z);
    if (dist < d) {
      nearest = p;
      d = dist;
    }
  }
  return nearest.id;
}

function note(s: State, k: string, v = "") {
  s.history.push({ k, t: s.time, v });
  s.history = s.history.slice(-160);
}
function offer(s: State, cause: string) {
  if (
    s.offers.filter((o) => ["open", "offered"].includes(o.status)).length >=
      2 ||
    s.offers.some((o) => o.cause === cause)
  )
    return;
  const d = day(s),
    last = s.offers.slice(-2).map((o) => patterns[o.p].method);
  const eligible = patterns
    .map((p, i) => ({ p, i }))
    .filter(
      ({ p, i }) =>
        !last.includes(p.method) &&
        !s.offers.some(
          (o) =>
            (o.p === i && d - o.day < 10) ||
            (patterns[o.p].lead === p.lead && d - o.day < 3),
        ) &&
        (i !== 2 || (s.flags.fees === "public" && !s.flags.widowSettled)) &&
        (i !== 1 || !!s.heard.ivo) &&
        s.visited.includes(p.place),
    );
  const age = (i: number) =>
    Math.max(
      -100,
      ...s.offers
        .filter((o) => patterns[o.p].method === patterns[i].method)
        .map((o) => o.day),
    );
  eligible.sort(
    (a, b) =>
      age(a.i) - age(b.i) ||
      Number(s.offers.at(-1)?.p === a.i) - Number(s.offers.at(-1)?.p === b.i) ||
      Number(patterns[s.offers.at(-1)?.p ?? 0].place === a.p.place) -
        Number(patterns[s.offers.at(-1)?.p ?? 0].place === b.p.place) ||
      ((s.seed * 23 + a.i * 37 + d * 11) % 101) -
        ((s.seed * 23 + b.i * 37 + d * 11) % 101),
  );
  if (eligible[0]) {
    const p = eligible[0].i;
    s.offers.push({
      id: day(s) + "-" + s.offers.length,
      p,
      day: d,
      cause,
      status: "offered",
      proof: false,
      route: 0,
      commit: {
        trace: patterns[p].place,
        copy: "hall",
        answer: [...patterns[p].answer],
        rival: patterns[p].answer.includes(2) ? 0 : 2,
        cost: patterns[p].cost,
        lead: patterns[p].lead,
      },
    });
  }
}
export function advance(s: State, minutes: number) {
  const start = s.time,
    end = start + minutes;
  for (let d = Math.floor(start / 1440); d <= Math.floor(end / 1440); d++) {
    const pass = (h: number) => start < d * 1440 + h && end >= d * 1440 + h;
    if (pass(1120) && s.flags.delay === "evening") {
      s.flags.delay = "postponed";
      note(s, "missed prayers");
    }
    if (pass(1140) && s.flags.delay === "postponed" && s.heard.marta) {
      s.heard.ivo = "marta";
      s.flags.delay = "resumed";
      note(s, "later prayers", "marta→ivo");
    }
    if (pass(1095) && s.heard.marta && s.flags.delay !== "evening") {
      s.heard.ivo = "marta";
      if (s.place === "cathedral") s.flags.sawPrayers = "yes";
      note(s, "prayers", "marta→ivo");
    }
    if (pass(490) && d > 0 && s.flags.claimHeard === "pending") {
      s.flags.claimHeard = "yes";
      s.flags.familyMemory = "yes";
      s.flags.privateOnly = "yes";
      s.people.householdStanding = -1;
      note(s, "petition", "claim heard");
    }
    if (pass(490) && d > 0) {
      if (s.flags.bluff === "accepted") {
        s.flags.bluff = "discovered";
        s.people.clerkSuspicion = 2;
        note(s, "permission checked");
      }
      if (s.heard.ivo && s.flags.delay !== "morning") {
        s.flags.tomasViaIvo = "yes";
        if (s.place === "hall") s.flags.sawArchive = "yes";
        s.heard.tomas ??= "ivo";
        note(s, "archive", "ivo→tomas");
      }
      if (has(s, "voice") && !s.flags.purse) {
        s.flags.purse = "hall";
        s.chain.push({ object: "purse", holder: "hall", t: d * 1440 + 490 });
      }
    }
    if (
      pass(720) &&
      d > 0 &&
      s.flags.promise === "owed" &&
      d * 1440 + 720 >= Number(s.flags.promiseDue || 0)
    ) {
      s.flags.promise = "late";
      s.people.edaTrust = (s.people.edaTrust || 0) - 1;
    }
    if (pass(360) && d > 0) {
      s.time = d * 1440 + 360;
      s.weather =
        (s.seed + d) % 3 === 0
          ? "rain"
          : (s.seed + d) % 3 === 1
            ? "wind"
            : "dry";
      if (s.flags.finale || s.flags.fees) {
        const cause = s.flags.pendingCause;
        if (cause) {
          offer(s, cause);
          delete s.flags.pendingCause;
        }
      }
    }
  }
  if (
    s.flags.access === "private" &&
    end >= Number(s.flags.leaveUntil) &&
    !s.flags.purse
  ) {
    s.flags.access = "expired";
    delete s.flags.found;
    note(s, "private inspection ended");
  }
  s.time = end;
}
export function accessible(s: State, p: string) {
  if (!site(p)) return false;
  if (!["widow", "scribe", "weaver", "ferry", "carver", "cooper"].includes(p))
    return true;
  return (hour(s) >= 420 && hour(s) < 1200) || s.flags["invited" + p] === "yes";
}
export function travel(s: State, p: string, inside = false) {
  const loc = site(p);
  if (!loc || (inside && !accessible(s, p))) return false;
  delete s.flags.tunnel;
  s.place = p;
  s.inside = inside;
  s.chair = "";
  s.dialogue = -1;
  const d = doorPoint(
    loc as { id: string; x: number; z: number; door?: number },
  );
  s.x = d.x;
  s.z = d.z;
  s.yaw = "door" in loc ? (loc.door === 1 ? Math.PI / 2 : -Math.PI / 2) : 0;
  s.pitch = 0;
  if (!s.visited.includes(p)) s.visited.push(p);
  return true;
}
export const actions: Record<string, string> = {
  repay: "Repay the household penny|Вернуть пенни семье|Tagasta pere penn",
  entrusted:
    "Use one entrusted penny for copying|Оплатить копию доверенным пенни|Kasuta ärakirja jaoks üht hoiupenni",
  repairTrust:
    "Ask the household to witness a correction|Позвать семью засвидетельствовать исправление|Palu pere paranduse tunnistajaks",
  list: "Read the estates list|Прочесть список имущества|Loe varanimekirja",
  invite:
    "Follow the painted hands|Пойти по нарисованным ладоням|Järgi maalitud käsi",
  stay: "Ask Marta to stay|Попросить Марту остаться|Palu Martal jääda",
  alone:
    "Draw the curtain alone|Задёрнуть занавесь без Марты|Tõmba kardin üksi ette",
  turn: "Turn the lead tally|Перевернуть свинцовую бирку|Pööra pliimärk ümber",
  share:
    "Quote Oren to Marta|Повторить Марте слова Орена|Korda Martale Oreni sõnu",
  discreet:
    "Enter only the tally|Записать только бирку|Kanna kirja ainult märk",
  direct:
    "Quote Oren to Tomas|Повторить Томасу слова Орена|Korda Tomasele Oreni sõnu",
  source: "Ask who said it first|Спросить об источнике|Küsi, kes seda esimesena ütles",
  delay:
    "Ask for a private meeting at prayers|Назначить отдельную встречу к молитве|Palu palvuse ajal eravestlust",
  open: "Attend the public inspection|Прийти на общий осмотр|Osale avalikul ülevaatusel",
  favour:
    "Promise an inventory copy|Обещать копию описи|Luba varaloendi ärakiri",
  bluff:
    "Claim the clerk gave leave|Сослаться на разрешение писаря|Ütle, et kirjutaja andis loa",
  pay: "Offer two pennies|Предложить два пенни|Paku kaks penni",
  confirmbluff:
    "Ask Leena to verify the claim|Попросить Леену проверить слова|Palu Leenal väidet kontrollida",
  search:
    "Lift the older wheel stone|Поднять камень со старым колесом|Tõsta vana rattamärgiga kivi",
  count: "Count with a witness|Пересчитать при свидетеле|Loe üle tunnistaja ees",
  seal: "Seal the unopened purse|Запечатать кошель|Pitseeri avamata kukkur",
  pocket:
    "Carry the purse yourself|Забрать кошель с собой|Kanna kukrut ise",
  deliver:
    "Deliver the inventory copy|Отнести копию описи|Anna loendi ärakiri üle",
  accuse:
    "Accuse Tomas in public|Публично обвинить Томаса|Süüdista Tomast avalikult",
  correct:
    "File a public correction|Внести публичное исправление|Esita avalik parandus",
  withdraw: "Withdraw the complaint|Отозвать жалобу|Võta kaebus tagasi",
  persist:
    "Stand by the complaint|Настаивать на жалобе|Jää kaebuse juurde",
  orenH:
    "File the household’s claim|Записать требование семьи|Kanna kirja pere nõue",
  orenB:
    "Restore the bread fund|Вернуть деньги хлебному ларю|Taasta leivakassa",
  feesP:
    "Reconcile the books in public|Сверить книги публично|Võrdle arveid avalikult",
  feesQ:
    "Settle the account privately|Уладить счёт с глазу на глаз|Õienda arve nelja silma all",
  synthesis: "Compare the two hands|Сравнить два почерка|Võrdle kaht käekirja",
  endP: "Read the amended register aloud|Прочесть исправленную книгу вслух|Loe parandatud kanne ette",
  endQ: "Return the letters to the households|Вернуть письма семьям|Tagasta kirjad peredele",
  endS: "Seal your deposition|Запечатать свои показания|Pitseeri oma tunnistus",
  witnessCopy:
    "Witness Ada’s first amended entry|Засвидетельствовать первую поправку Ады|Ole Ada esimese paranduse tunnistaja",
  familyRead:
    "Read a letter at Alma’s kitchen table|Прочесть письмо за столом Альмы|Loe kiri Alma köögilaua taga ette",
  consultArchive:
    "Open the coffer with both witnesses|Открыть ларец при двух свидетелях|Ava kirst mõlema tunnistaja juuresolekul",
  sitother: "Take the hearth seat|Сесть у очага|Istu kolde juurde",
  millSteps: "Climb to the wheel room|Подняться к колесу|Roni rattaruumi",
  innSteps:
    "Climb to the Black Stag|Подняться в трактир|Mine üles Musta Hirve kõrtsi",
  twoKeys:
    "Bring the two archive witnesses together|Собрать двух архивных свидетелей|Kutsu kaks arhiivitunnistajat kokku",
  aftermath:
    "Attend the next market hearing|Прийти на следующие слушания на рынке|Osale järgmisel turuistungil",
  errand:
    "Deliver the council packet · +3|Доставить пакет совета · +3|Vii rae pakk kohale · +3",
  cellar:
    "Examine the draught under the stairs|Проверить сквозняк под лестницей|Uuri trepialust tuuletõmmet",
  passage: "Take the cellar passage|Пройти через подвал|Mine keldrikäiku",
  sit: "Sit under the eaves|Сесть под навесом|Istu räästa alla",
  room: "Make room on the bench|Подвинуться на скамье|Tee pingil ruumi",
  pole: "Hold the wet awning pole|Подержать мокрый шест навеса|Hoia märga varikatuse posti",
  beat: "Keep time|Подхватить ритм|Löö takti",
  sketch: "Sketch this view|Зарисовать вид|Visanda vaade",
  trace:
    "Trace the misted pane|Нарисовать на запотевшем стекле|Joonista udusele klaasile",
  booth: "Rent a private booth · 1|Снять кабинку · 1|Üüri eraldi laud · 1",
  introduction:
    "Arrange an introduction · 2|Договориться о знакомстве · 2|Lepi tutvustus kokku · 2",
  stand: "Stand up|Встать|Tõuse püsti",
  stones: "Seven stones|Семь камней|Seitse kivi",
  copy: "Take a stamped copy|Взять заверенную копию|Võta kinnitatud ärakiri",
  keep: "Listen to the street|Послушать улицу|Kuula tänavat",
};
const readable: Record<string, string[]> = {
  gate: ["list"],
  market: ["family"],
  hall: ["burial", "wage", "family", "rota", "receipt", "repair", "doors"],
  mill: ["wage", "repair", "tie"],
  cemetery: ["burial"],
  house: ["rota", "sander"],
  cathedral: ["custom"],
  widow: ["receipt"],
  carver: ["doors"],
  inn: ["list"],
  bakery: ["family"],
};
export function available(s: State): string[] {
  if (s.flags.tunnel) return ["millSteps", "innSteps"];
  const p = s.place,
    f = s.flags,
    a: string[] = [];
  if (!site(p)) return a;
  if (["gate", "market", "bridge", "cemetery"].includes(p) || s.inside) {
    for (const id of readable[p] ?? [])
      if (
        !has(s, id) &&
        (id !== "tie" || !!f.purse) &&
        (id !== "sander" || has(s, "voice"))
      )
        a.push("read:" + id);
    if (p === "gate" && !f.leena) a.push("invite");
    if (p === "mortuary") {
      if (!f.curtain) a.push("stay", "alone");
      else if (!has(s, "voice")) a.push("turn");
      else if (!f.register) a.push("discreet", "share");
      if (s.heard.marta && !s.heard.ivo && !f.delay) a.push("delay");
    }
    if (
      p === "mill" &&
      has(s, "voice") &&
      (!f.access || f.access === "expired")
    ) {
      if (!f.bluff) a.push("bluff");
      else a.push("confirmbluff");
      a.push("favour", "open");
      if (s.money >= 2 && !f.leaveUntil && !f.bid) a.push("pay");
    }
    if (p === "mill" && f.access && f.access !== "expired" && !f.purse)
      a.push(
        f.found ? "count" : "search",
        ...(f.found ? ["seal", "pocket"] : []),
      );
    if (s.inside && trades[p]) a.push("trade:" + p);
    if (p === "hall" && f.purse === "hall" && !has(s, "inventory"))
      a.push("read:inventory");
    if (p === "hall" && has(s, "voice")) {
      if (!f.toldTomas) a.push("direct");
      if (s.heard.tomas && !f.traced) a.push("source");
      if (f.promise === "owed") a.push("deliver");
      if (!f.accused && has(s, "burial") && has(s, "wage")) a.push("accuse");
      if (f.accused === "yes") a.push("withdraw", "correct", "persist");
      if (f.accused === "withdrawn") a.push("correct");
    }
    if (
      p === "hall" &&
      f.purse &&
      !f.oren &&
      (has(s, "coins") || has(s, "sealed") || has(s, "inventory")) &&
      has(s, "burial") &&
      (has(s, "sander") || has(s, "repair") || has(s, "wage")) &&
      (f.argumentoren || qualifying(s, "oren") >= 0)
    )
      a.push(
        "orenH",
        ...(has(s, "repair") || has(s, "sander") ? ["orenB"] : []),
      );
    if (f.oren && p === "mortuary" && !has(s, "threadLine"))
      a.push("read:threadLine");
    if (f.fees && p === "weaver" && !has(s, "swatch")) a.push("read:swatch");
    if (f.archiveKey === "paired" && p === "cathedral" && !f.cofferOpened)
      a.push("consultArchive");
    if (f.oren && !f.fees) {
      if (p === "hall" && !has(s, "books")) a.push("read:books");
      if (["widow", "guild"].includes(p) && !has(s, "halves"))
        a.push("read:halves");
      if (
        ["hall", "widow"].includes(p) &&
        (has(s, "books") || has(s, "halves")) &&
        (f.argumentfees || qualifying(s, "fees") >= 0)
      )
        a.push("feesP", "feesQ");
    }
    if (f.fees) {
      if (["lodgings", "scribe"].includes(p) && !has(s, "primer"))
        a.push("read:primer");
      if (["scribe", "inn"].includes(p) && !has(s, "memory"))
        a.push("read:memory");
      if (p === "hall" && !has(s, "oath")) a.push("read:oath");
      if (
        p === "lodgings" &&
        (has(s, "primer") ||
          has(s, "memory") ||
          (has(s, "swatch") && has(s, "threadLine"))) &&
        has(s, "tally") &&
        !f.synthesis &&
        (f.argumentmemory || qualifying(s, "memory") >= 0)
      )
        a.push("synthesis");
    }
    if (p === "hall" && f.synthesis && !f.finale)
      a.push(
        "endS",
        ...(f.fees === "public" || f.accused === "corrected" ? ["endP"] : []),
        ...(f.fees === "private" && f.accused !== "yes" ? ["endQ"] : []),
      );
    if (p === "market" && f.finale && day(s) > Number(f.endDay) && !f.after)
      a.push("aftermath");
    if (f.after && !f.afterDuty) {
      if (f.finale === "endP" && p === "hall") a.push("witnessCopy");
      if (f.finale === "endQ" && p === "widow") a.push("familyRead");
      if (f.finale === "endS" && p === "cathedral") a.push("twoKeys");
    }
    if (["inn", "mill"].includes(p)) a.push(f.cellar ? "passage" : "cellar");
    if (p === "hall" && s.people.householdDebt > 0 && s.money > 0)
      a.push("repay");
    if (p === "hall" && s.entrusted > 0 && !f.entrustedSpent)
      a.push("entrusted");
    if (
      p === "hall" &&
      f.familyMemory &&
      !f.repaired &&
      f.accused === "corrected"
    )
      a.push("repairTrust");
    if (p === "hall") {
      if (!f["errand" + day(s)]) a.push("errand");
      if (!f.copy && f.accused !== "yes") a.push("copy");
    }
    if (["market", "inn", "bridge"].includes(p)) {
      a.push(s.chair ? "stand" : "sit");
      if (!s.chair && p === "inn") a.push("sitother");
      if (
        p === "market" &&
        s.weather === "rain" &&
        hour(s) >= 1035 &&
        hour(s) < 1095
      ) {
        if (!f.room && s.chair) a.push("room");
        if (hour(s) >= 1059 && !f.pole) a.push("pole");
      }
      a.push("beat");
      if (residents(s).length) a.push("stones");
    }
    if (p === "inn" && s.money > 0 && !f.booth) a.push("booth");
    if (p === "inn" && s.money >= 2 && !f.intro) a.push("introduction");
    if (s.inside) a.push("trace");
    a.push("sketch");
  }
  return a;
}
export function actionName(k: string) {
  return k.startsWith("trade:")
    ? trades[k.slice(6)][0]
    : k.startsWith("read:")
      ? records[k.slice(5)][1]
      : (actions[k] ?? k);
}
export function apply(old: State, a: Action): State {
  const s = structuredClone(old),
    k = a.k,
    f = s.flags;
  if (a.id && s.events.includes(a.id)) return old;
  if (k === "travel") {
    if (!site(a.v!) || !travel(s, a.v!, !!a.n)) return old;
  } else if (k === "talk") {
    if (!cast[a.n!] || residentPlace(s, a.n!) !== s.place) return old;
    s.dialogue = a.n!;
    s.substantive = false;
    s.people["met" + a.n] = (s.people["met" + a.n] || 0) + 1;
  } else if (k === "reaction") {
    if (
      s.dialogue !== 1 ||
      s.place !== "mill" ||
      f.access ||
      !["verify", "witness", "refuse"].includes(a.v ?? "")
    )
      return old;
    f.termsReaction = a.v!;
    s.substantive = true;
    if (a.v === "verify") {
      f.bluff = "verify";
      s.people.edaSuspicion = 1;
    } else if (a.v === "witness") {
      f.access = "marta";
      f.promise = "owed";
      f.promiseDue = String((Math.floor(s.time / 1440) + 1) * 1440 + 720);
    } else f.bid = "refused";
  } else if (k === "decide") {
    // One committed answer per decision event (see src/decisions.ts).
    // v is "<point>:<reaction>", id is the event id. A repeated id is inert.
    const [point, reaction] = (a.v ?? "").split(":");
    const eda = ["admit", "witness", "seal", "verify", "refuse", "counter"];
    const table: Record<string, string[]> = {
      "eda.open": eda,
      "eda.favour": eda,
      "eda.bluff": eda,
      "eda.pay": eda,
      "marta.entry": ["accept", "second"],
      "ivo.marks": ["identify", "witnessed", "decline"],
      "tomas.challenge": ["private", "complaint"],
      "anu.intro": ["fee", "favour", "refuse"],
      "household.door": ["invite", "step", "later"],
      "side.lead": ["settle", "hearing"],
    };
    if (
      !a.id ||
      !/^[a-zA-Z0-9-]{8,90}$/.test(a.id) ||
      Object.hasOwn(f, "decision/" + a.id) ||
      !Object.hasOwn(table, point) ||
      !table[point].includes(reaction)
    )
      return old;
    if (point.startsWith("eda.")) {
      if (
        s.dialogue !== 1 ||
        s.place !== "mill" ||
        (f.access && f.access !== "expired")
      )
        return old;
      if (reaction === "admit") {
        if (point === "eda.pay") {
          if (s.money < 2 || f.leaveUntil) return old;
          s.money -= 2;
        }
        if (point === "eda.bluff") f.bluff = "accepted";
        if (point === "eda.favour") {
          f.promise = "owed";
          f.promiseDue = String((Math.floor(s.time / 1440) + 1) * 1440 + 720);
        }
        f.access = "private";
        f.leaveUntil = String(s.time + 10);
      } else if (reaction === "witness") {
        f.access = "marta";
        f.promise = "owed";
        f.promiseDue = String((Math.floor(s.time / 1440) + 1) * 1440 + 720);
      } else if (reaction === "verify") {
        f.bluff = "verify";
        s.people.edaSuspicion = Math.max(1, s.people.edaSuspicion || 0);
      } else
        f.bid =
          reaction === "refuse"
            ? "refused"
            : reaction === "seal"
              ? "seal"
              : "counter";
      f.termsReaction = reaction;
    } else if (point === "anu.intro") {
      if (s.dialogue !== 3 || s.place !== "inn" || f.intro) return old;
      if (reaction === "fee") {
        if (s.money < 2) return old;
        s.money -= 2;
      }
      if (reaction !== "refuse") {
        f.intro = "yes";
        f.invitedwidow = "yes";
        if (reaction === "favour") s.people.owed3 = 1;
      }
    } else if (point === "household.door" && reaction === "invite")
      f["invited" + s.place] = "yes";
    f["decision/" + a.id] = reaction;
    s.substantive = s.dialogue >= 0 || s.substantive;
  } else if (k === "privacy") {
    if (s.dialogue < 0 || !s.inside) return old;
    f.privacy = s.place;
    f.privacyWith = String(s.dialogue);
  } else if (k === "disclose") {
    const l = s.links[a.n!];
    if (!l || s.dialogue < 0) return old;
    const who = String(s.dialogue);
    f["shown" + who + l.a] = String(s.time);
    f["shown" + who + l.b] = String(s.time);
    s.substantive = true;
    for (const id of [l.a, l.b]) {
      if (id === "voice" && [0, 2, 4].includes(s.dialogue))
        s.heard[
          ({ 0: "marta", 2: "tomas", 4: "ivo" } as Record<number, string>)[
            s.dialogue
          ]
        ] ??= "physician";
    }
    note(s, "passages disclosed", who + "/" + l.a + "/" + l.b);
  } else if (k === "reply") {
    if (s.dialogue < 0 || !a.v || a.v.length > 1200) return old;
    s.substantive = true;
    s.log.push({ p: s.dialogue, l: a.v, t: s.time });
    s.log = s.log.slice(-80);
  } else if (k === "asked") {
    // Remembers a suggested question for this game: flag asked/<id>/<key>.
    if (s.dialogue < 0 || !/^[a-z0-9]+(:[a-z0-9.]+)?$/.test(a.v ?? ""))
      return old;
    f["asked/" + s.dialogue + "/" + a.v] = "yes";
  } else if (k === "scene") {
    // A street scene was watched; it does not play again.
    const sc = scenes.find((x) => x.id === a.v);
    if (!sc || f[sceneFlag(sc.id)] || !sceneLive(sc, s)) return old;
    f[sceneFlag(sc.id)] = "seen";
  } else if (k === "farewell") {
    delete f.privacy;
    delete f.privacyWith;
    if (s.substantive) advance(s, 2);
    s.dialogue = -1;
    s.substantive = false;
  } else if (k === "wait") {
    if (!Number.isInteger(a.n) || a.n! < 1 || a.n! > 1440) return old;
    advance(s, a.n!);
  } else if (k === "link") {
    const [x, y, t] = (a.v ?? "").split("/");
    if (
      !has(s, x) ||
      !has(s, y) ||
      x === y ||
      !["supports", "conflicts", "may"].includes(t)
    )
      return old;
    if (!s.links.some((l) => l.a === x && l.b === y && l.kind === t))
      s.links.push({ a: x, b: y, kind: t });
  } else if (k === "unlink") {
    if (!Number.isInteger(a.n) || !s.links[a.n!]) return old;
    s.links.splice(a.n!, 1);
  } else if (k === "relation") {
    if (!s.links[a.n!] || !["supports", "conflicts", "may"].includes(a.v ?? ""))
      return old;
    s.links[a.n!].kind = a.v!;
  } else if (k === "highlight") {
    if (!a.v || !has(s, a.v)) return old;
    const key = "ink" + a.v;
    if (f[key]) delete f[key];
    else f[key] = "yes";
  } else if (k === "finding") {
    // v = stage, n = theory index. The theory's pair decides the reading.
    const stage = a.v as Stage,
      l = s.links[a.n!],
      places: Record<string, string> = {
        oren: "hall",
        fees: "",
        memory: "lodgings",
      };
    if (!l || !l.name || !(stage in places)) return old;
    const reading = readingOf(stage, l.a, l.b),
      proof = proofOf(stage, l.a, l.b);
    if (
      !reading ||
      !proof ||
      !has(s, l.a) ||
      !has(s, l.b) ||
      !closable[stage].includes(reading) ||
      (places[stage] && s.place !== places[stage]) ||
      !s.inside ||
      (stage === "fees" && !["hall", "widow"].includes(s.place))
    )
      return old;
    f["argument" + stage] = proof + "/" + reading;
    // What the player believes, kept apart from what the town records.
    f["belief" + stage] = reading;
  } else if (k === "nametheory") {
    const l = s.links[a.n!],
      name = (a.v ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
    if (!l || !name) return old;
    l.name = name;
  } else if (k === "asktheory") {
    // Put a named theory to a witness who is here. The reply is kept beside it.
    const l = s.links[a.n!],
      who = Number(a.v);
    if (
      !l ||
      !l.name ||
      !cast[who] ||
      residentPlace(s, who) !== s.place ||
      !has(s, l.a) ||
      !has(s, l.b)
    )
      return old;
    const ears = cast.filter(
        (c) => c.id !== who && residentPlace(s, c.id) === s.place,
      ),
      alone = (f.privacy === s.place && s.inside) || ears.length === 0;
    // After a public claim, Alma will only answer behind a closed door.
    if (f.privateOnly && !alone && who === 14) return old;
    const r = witnessReply(who, l.a, l.b);
    l.replies = [...(l.replies ?? []), { p: who, l: r.line, t: s.time }].slice(
      -12,
    );
    f["shown" + who + l.a] = String(s.time);
    f["shown" + who + l.b] = String(s.time);
    for (const id of [l.a, l.b])
      if (id === "voice" && [0, 2, 4].includes(who))
        s.heard[
          ({ 0: "marta", 2: "tomas", 4: "ivo" } as Record<number, string>)[who]
        ] ??= "physician";
    note(s, "theory asked", who + "/" + l.a + "/" + l.b);
    if (alone) advance(s, 2);
  } else if (k === "notes") {
    s.notes = (a.v ?? "").slice(0, 6000);
  } else if (k === "stone") {
    if (![1, 2].includes(a.n!) || s.chips < a.n!) return old;
    s.chips -= a.n!;
    if (!s.chips) f.roundResult = "lose";
    else {
      const take = Math.min(
        s.chips,
        s.opponent === 5 && (s.round + s.chips) % 3 === 0
          ? 1
          : Math.max(1, (s.chips - 1) % 3),
      );
      s.chips -= take;
      if (!s.chips) {
        f.roundResult = "win";
        s.people["wins" + s.opponent] =
          (s.people["wins" + s.opponent] || 0) + 1;
      }
    }
    if (!s.chips) advance(s, 2);
  } else if (k === "abandon") {
    s.chips = 0;
    delete f.roundResult;
  } else if (k === "focuscase") {
    const o = s.offers.find(
      (x) => x.id === a.v && ["offered", "open"].includes(x.status),
    );
    if (!o) return old;
    f.caseFocus = o.id;
  } else if (k === "case") {
    const o = s.offers.find((x) => x.id === a.v);
    if (!o) return old;
    const p = patterns[o.p];
    if (a.n === 0 && o.status === "offered") o.status = "declined";
    else if (a.n === 1 && o.status === "offered") o.status = "open";
    else if (o.status === "open" && a.n === 2 && s.place === p.place)
      o.route |= 1;
    else if (o.status === "open" && a.n === 3 && s.place === "hall")
      o.route |= 2;
    else if (o.status === "open" && o.proof && (a.n === 4 || a.n === 5)) {
      o.status = a.n === 4 ? "private" : "public";
      o.decision = dilemmas[o.p][a.n === 4 ? 0 : 1];
      f["outcome" + p.place] = o.id;
      if (a.n === 4) f["invited" + p.place] = "yes";
      s.people[a.n === 4 ? "householdStanding" : "guildStanding"] =
        (s.people[a.n === 4 ? "householdStanding" : "guildStanding"] || 0) + 1;
      f.pendingCause = "case/" + o.id;
      if (o.p === 2) f.widowSettled = "yes";
      s.people["favour" + p.lead] = a.n === 4 ? 1 : 0;
    } else return old;
  } else if (k === "deduce") {
    const [oid, ans] = (a.v ?? "").split(":");
    const o = s.offers.find((x) => x.id === oid);
    if (
      !o ||
      o.status !== "open" ||
      !o.route ||
      patterns[o.p].answer.join(",") !== ans
    )
      return old;
    o.proof = true;
  } else {
    if (!available(s).includes(k)) return old;
    if (k.startsWith("trade:")) {
      f["trade" + s.place] = String(day(s));
      if (s.place === "carver") fact(s, "doors");
    } else if (k.startsWith("read:")) fact(s, k.slice(5));
    else
      switch (k) {
        case "invite":
          f.leena = "yes";
          travel(s, "mortuary");
          break;
        case "stay":
        case "alone":
          f.curtain = k;
          break;
        case "turn":
          fact(s, "tally");
          fact(s, "voice", f.curtain === "stay" ? [0] : []);
          if (f.curtain === "stay") s.heard.marta = "oren";
          break;
        case "discreet":
        case "share":
          f.register = k;
          if (k === "share") s.heard.marta ??= "physician";
          break;
        case "delay":
          f.delay = "evening";
          break;
        case "direct":
          s.heard.tomas ??= "physician";
          f.toldTomas = "yes";
          break;
        case "source":
          f.traced = s.heard.tomas;
          break;
        case "open":
          advance(s, (1440 + 480 - hour(s)) % 1440 || 1440);
          f.access = "public";
          break;
        case "pay":
          if (f.bluff === "verify" || s.people.edaTrust < 0) {
            f.bid = "witness";
            s.people.edaSuspicion = 2;
            break;
          }
          s.money -= 2;
          f.access = "private";
          f.leaveUntil = String(s.time + 10);
          break;
        case "bluff":
          f.bluff = "verify";
          s.people.edaSuspicion = 1;
          if (f.copy && s.seed % 2 === 0) {
            f.access = "provisional";
            f.bluff = "accepted";
          }
          break;
        case "confirmbluff":
          f.access = "witness";
          f.bluff = "checked";
          s.people.clerkSuspicion = 1;
          break;
        case "favour":
          f.access = "marta";
          f.promise = "owed";
          f.promiseDue = String((Math.floor(s.time / 1440) + 1) * 1440 + 720);
          break;
        case "deliver":
          f.promise = "kept";
          s.people.edaTrust = 1;
          break;
        case "search":
          f.found = "yes";
          fact(s, "tie");
          break;
        case "count":
        case "seal":
        case "pocket":
          f.purse = k;
          fact(s, k === "seal" ? "sealed" : "coins", k === "count" ? [1] : []);
          s.entrusted = k === "pocket" ? 7 : 0;
          s.chain.push(
            {
              object: "purse",
              holder: k === "pocket" ? "physician" : "eda",
              t: s.time,
            },
            {
              object: "seal",
              holder: k === "seal" ? "marta" : "eda",
              t: s.time,
            },
          );
          break;
        case "accuse":
          // Entered as said. The clerk wants a signed complaint now; the
          // household hears at the next morning petition.
          f.accused = "yes";
          f.claimHeard = "pending";
          s.people.clerkSuspicion = 2;
          break;
        case "correct":
          f.accused = "corrected";
          s.people.clerkSuspicion = 1;
          break;
        case "withdraw":
          f.accused = "withdrawn";
          break;
        case "persist":
          // Without a new fact, persisting gets the same answer.
          f.persisted = String(Number(f.persisted || 0) + 1);
          break;
        case "orenH":
        case "orenB":
          if (!f.argumentoren) return old;
          f.oren = k;
          s.entrusted = 0;
          s.chain.push({
            object: "purse",
            holder: k === "orenB" ? "house" : "widow",
            t: s.time,
          });
          break;
        case "feesP":
        case "feesQ":
          if (!f.argumentfees) return old;
          s.people.householdFavour = k === "feesQ" ? 1 : 0;
          f.fees = k === "feesP" ? "public" : "private";
          f.pendingCause = "counter/" + f.fees;
          break;
        case "synthesis":
          if (!f.argumentmemory) return old;
          f.synthesis = "yes";
          break;
        case "endP":
        case "endQ":
        case "endS":
          f.finale = k;
          f.endDay = String(day(s));
          if (k === "endQ") f.invitedwidow = "yes";
          f.pendingCause = "hearing/" + k;
          break;
        case "witnessCopy":
          f.afterDuty = "counter";
          s.money += 3;
          s.people.guildStanding = (s.people.guildStanding || 0) + 1;
          f.pendingCause = "amended counter";
          break;
        case "familyRead":
          f.afterDuty = "reader";
          f.invitedwidow = "yes";
          f.invitedweaver = "yes";
          s.people.householdStanding = (s.people.householdStanding || 0) + 1;
          f.pendingCause = "household reading";
          break;
        case "twoKeys":
          f.afterDuty = "archive";
          f.archiveKey = "paired";
          s.chain.push(
            { object: "archive key A", holder: "ivo", t: s.time },
            { object: "archive key B", holder: "marta", t: s.time },
          );
          f.pendingCause = "archive hearing";
          break;
        case "consultArchive":
          f.cofferOpened = "yes";
          fact(s, "oath", [0, 4]);
          s.chain.push({ object: "archive seal", holder: "marta", t: s.time });
          break;
        case "aftermath":
          f.after = "yes";
          break;
        case "repay":
          s.money--;
          s.people.householdDebt--;
          s.people.householdStanding = (s.people.householdStanding || 0) + 1;
          break;
        case "repairTrust":
          f.repaired = "yes";
          s.people.familyTrust = 1;
          break;
        case "entrusted":
          s.entrusted--;
          f.entrustedSpent = "yes";
          s.people.householdDebt = 1;
          s.chain.push({ object: "penny", holder: "copyist", t: s.time });
          break;
        case "errand":
          s.money += 3;
          f["errand" + day(s)] = "yes";
          f.pendingCause = "packet/" + day(s);
          break;
        case "cellar":
          f.cellar = "yes";
          break;
        case "passage":
          f.tunnel = s.place;
          s.inside = true;
          s.x = 0;
          s.z = s.place === "inn" ? 8 : -8;
          s.yaw = s.place === "inn" ? 0 : Math.PI;
          s.pitch = 0;
          break;
        case "millSteps":
        case "innSteps":
          travel(s, k === "millSteps" ? "mill" : "inn", true);
          break;
        case "sit":
        case "sitother": {
          s.chair = s.place;
          if (s.place === "market") {
            s.x = 1.1;
            s.z = -6.1;
            s.yaw = Math.PI * 0.7;
          }
          if (s.place === "bridge") {
            s.x = -34;
            s.z = -1.05;
            s.yaw = Math.PI * 0.48;
          }
          if (s.place === "inn") {
            const p = site("inn");
            s.x = p.x + (k === "sitother" ? 2.45 : -3.1);
            s.z = p.z - 0.8;
            s.yaw = k === "sitother" ? Math.PI * 0.35 : -Math.PI * 0.35;
            f.lastSeat = k;
            if (
              hour(s) >= 1020 &&
              hour(s) < 1260 &&
              residentPlace(s, 3) === "inn"
            ) {
              f["seat/" + k + "/" + day(s)] = "yes";
              s.people.regular = Object.keys(f).filter((key) =>
                key.startsWith("seat/" + k + "/"),
              ).length;
            }
          }
          break;
        }
        case "stand":
          s.chair = "";
          break;
        case "room":
          s.x -= 0.55;
          f.room = "yes";
          break;
        case "pole":
        case "beat":
        case "copy":
        case "trace":
          f[k] = "yes";
          break;
        case "booth":
          s.money--;
          f.booth = "yes";
          break;
        case "introduction":
          s.money -= 2;
          f.intro = "yes";
          f.invitedwidow = "yes";
          break;
        case "sketch": {
          const v = s.place + "/" + day(s) + "/" + s.weather;
          if (!s.sketches.includes(v)) s.sketches.push(v);
          if (
            a.v &&
            /^data:image\/webp;base64,[a-zA-Z0-9+/=]+$/.test(a.v) &&
            a.v.length < 50000
          ) {
            s.images[v] = a.v;
            const ids = Object.keys(s.images);
            if (ids.length > 24) delete s.images[ids[0]];
          }
          break;
        }
        case "stones":
          if (!s.chips) {
            s.round++;
            const partners = residents(s).map((c) => c.id);
            s.opponent =
              a.n !== undefined && partners.includes(a.n)
                ? a.n
                : ([3, 5, 4].find((id) => partners.includes(id)) ??
                  partners[0]);
            s.chips = s.round % 2 ? 7 : 5;
            delete f.roundResult;
          }
          break;
      }
  }
  s.seq++;
  if (a.id) {
    s.events.push(a.id);
    s.events = s.events.slice(-256);
  }
  note(s, k, k === "sketch" ? "" : a.v);
  return s;
}
export function guidance(s: State) {
  const f = s.flags;
  return !has(s, "voice")
    ? hour(s) >= 1090 && hour(s) < 1120
      ? "Marta is at evening prayers in the cathedral. After that she is back at the mortuary, east of the cathedral.|Марта на вечерней молитве в соборе. Потом она снова в покойницкой к востоку от собора.|Marta on õhtupalvusel toomkirikus. Pärast seda on ta jälle surnukambris, toomkirikust idas."
      : "Marta is expecting you at the mortuary, east of the cathedral.|Марта ждёт в покойницкой к востоку от собора.|Marta ootab sind surnukambris, toomkirikust idas."
    : !f.purse
      ? "The split wheel is also carved on the old mill, across the Mill Bridge.|Расколотое колесо вырезано и на старой мельнице за Мельничным мостом.|Lõhestatud ratas on nikerdatud ka vanale veskile Veskisilla taga."
      : !f.oren
        ? "The hall keeps the burial book and copies of the mill accounts.|В ратуше хранят погребальную книгу и копии мельничных счетов.|Raekojas on matuseraamat ja veskiarvete ärakirjad."
        : !f.fees
          ? "Alma has two receipts for one burial. Compare her tally or the counterfoils at the hall.|У Альмы две расписки за одни похороны. Сверь её бирку или корешки в ратуше.|Almal on ühe matuse kohta kaks kviitungit. Võrdle tema pügalpulka või raekoja kviitungikontse."
          : !f.synthesis
            ? "A primer waits in your lodging. Henrik remembers the old reader. Compare the hand with your tally at your desk.|Дома лежит букварь. Хенрик помнит прежнего чтеца. Сравни почерк со свинцовой биркой за своим столом.|Sinu korteris ootab aabits. Henrik mäletab endist ettelugejat. Võrdle oma laua taga käekirja pliimärgiga."
            : !f.finale
              ? "Bring your findings to the hall. Choose whose words enter the record.|Отнеси выводы в ратушу. Реши, чьи слова записать.|Vii järeldused raekotta. Otsusta, kelle sõnad kirja lähevad."
              : "The next market day brings the town’s answer.|Следующий базарный день принесёт ответ города.|Järgmine turupäev toob linna vastuse.";
}
/** The building the next step points to, if it is one place (for the on-screen pointer). */
export function goalPlace(s: State): string | null {
  const f = s.flags;
  return !has(s, "voice")
    ? "mortuary"
    : !f.purse
      ? "mill"
      : !f.oren
        ? "hall"
        : !f.fees
          ? null
          : !f.synthesis
            ? "lodgings"
            : !f.finale
              ? "hall"
              : null;
}
