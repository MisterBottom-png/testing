import "@fontsource/spectral/400.css";
import "@fontsource/spectral/400-italic.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/600.css";
import "./style.css";
import { decide, eventIdFor } from "./decisions.ts";
import { smallTalk, smallTalkRequest, smallTalkTopics } from "./live.ts";
import { sheets } from "./people.ts";
import { icon } from "./icons.ts";
import {
  cast,
  site,
  sites,
  town,
  tr,
  areaAt,
  confession,
  secondLine,
  screened,
  type Lang,
} from "./content.ts";
import {
  fresh,
  advance,
  apply,
  available,
  accessible,
  actionName,
  day,
  hour,
  has,
  guidance,
  goalPlace,
  residents,
  type State,
  type Action,
} from "./sim.ts";
import { records } from "./internal/records.ts";
import { pick, same, Glow, type Aimed } from "./aim.ts";
import {
  suggestions,
  chatKey,
  factWithheld,
  cluesHeard,
  greeting,
  answer as sheetAnswer,
  askedKeys,
  listenersOf,
  passing,
  type Suggestion,
} from "./talk.ts";
import { sceneAt } from "./scenes.ts";
import {
  voiceText,
  greetingVoice,
  answerVoice,
} from "./voicelines.ts";
import { objectActions, looks, registry } from "./targets.ts";
import { patterns, methods, dilemmas } from "./internal/patterns.ts";
import {
  ui,
  terms,
  feedback,
  reactions,
  replyLine,
  quote,
  localChoices,
  localIntent,
} from "./words.ts";
import { save, load, parseSave, acquire, slotKey } from "./storage.ts";
import { ties, trades, namesRu } from "./life.ts";
import { Sound } from "./audio.ts";
import {
  views,
  visible,
  caseBalances,
  caseTotals,
  normalizedAnswer,
  wordAnswer,
} from "./reconstruction.ts";
import type { World } from "./world.ts";
const app = document.querySelector<HTMLElement>("#app")!;
const settings = {
  lang: "en" as Lang,
  voice: "en" as Lang,
  muted: true,
  volume: 0.65,
  music: 0.4,
  effects: 0.65,
  speech: 0.8,
  large: false,
  contrast: false,
  reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
  left: false,
  dot: true,
  captions: true,
  hints: true,
  /** Show the next step at the top of the screen, with a pointer. */
  goal: true,
  travelAny: false,
  low: false,
  /** Detail when "Lower graphics quality" is off: high (sharper, up to 2x) or standard. */
  detail: "high",
  fps: false,
  sensitivity: 1,
  offline: true,
};
try {
  const p = JSON.parse(localStorage.getItem("vey.settings") || "{}");
  for (const k of Object.keys(settings) as (keyof typeof settings)[])
    if (typeof p[k] === typeof settings[k])
      Object.assign(settings, { [k]: p[k] });
  if (!["en", "ru", "et"].includes(settings.lang)) settings.lang = "en";
} catch {}
const sound = new Sound();
const esc = (x: unknown) =>
  String(x ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
const tx = (s: string) => esc(tr(s, settings.lang)),
  u = (k: keyof typeof ui) => tx(ui[k]),
  ic = icon;
const btn = (a: string, label: string, i = "", cls = "row", extra = "") =>
  '<button type="button" class="' +
  cls +
  '" data-a="' +
  esc(a) +
  '" ' +
  extra +
  ">" +
  (i ? ic(i) : "") +
  label +
  "</button>";
const row = (a: string, label: string, i = "feather", detail = "") =>
  btn(
    a,
    '<span class="label">' +
      ic(i) +
      label +
      "</span>" +
      (detail ? "<small>" + detail + "</small>" : ic("chev")),
    "",
    "row",
  );
const act = (a: string, label: string, primary = false) =>
  btn(a, label, "", primary ? "primary" : "");
let s = fresh(),
  game = false,
  world: World | null = null,
  release: (() => void) | null = null,
  screen = "",
  stack: string[] = [],
  busy = false,
  dirty = false,
  clock = 0,
  detail = "",
  face = "face",
  tab = "records",
  pending: () => void = () => {},
  confirmText = "",
  confirmTitle = "",
  dialogLine = "",
  draft = "",
  selectedOffer = "",
  answer: number[] = [],
  currentAction = "",
  selectedSite = "",
  bookHint = 0,
  selectedTheory = -1,
  session = 0,
  lastSpeech: AbortController | null = null,
  cacheStatus = "",
  usageText = "",
  activeAudioId = "",
  focusBefore: HTMLElement | null = null,
  renderToken = 0;
const personName = (id: number) =>
  settings.lang === "ru" ? namesRu[id] : cast[id].name;
let aimed: Aimed | null = null,
  glow: Glow | null = null;
let hostedStatus: {
  signedIn: boolean;
  configured: boolean;
  live: boolean;
  reserved: number;
  playerId?: string;
  paidPlayer?: boolean;
  daily?: number;
  dailyCap?: number;
} | null = null;
let lastService = "";
let sightTarget = 1,
  sightRaised = false,
  argumentKeys: string[] = [],
  hearingAction = "",
  highlightIds: string[] = [];
let lastTime = performance.now(),
  saveTick = 0,
  toastTimer = 0,
  tipTimer = 0;
function prefs() {
  localStorage.setItem("vey.settings", JSON.stringify(settings));
  document.documentElement.lang = settings.lang;
  document.body.className = [
    settings.large ? "large" : "",
    settings.contrast ? "contrast" : "",
    settings.reduced ? "reduce" : "",
    settings.left ? "lefty" : "",
  ].join(" ");
  Object.assign(sound, {
    muted: settings.muted,
    volume: settings.volume,
    effects: settings.effects,
    music: settings.music,
    speech: settings.speech,
  });
  sound.update();
  if (world) {
    world.motion = !settings.reduced;
    world.sensitivity = settings.sensitivity;
    world.quality = settings.low ? 0 : settings.detail === "standard" ? 1 : 2;
    world.resize();
  }
}
function stopVoice() {
  session++;
  lastSpeech?.abort();
  sound.stopVoice();
  activeAudioId = "";
}
function persist() {
  if (game && release) {
    try {
      save("auto", s);
      dirty = false;
    } catch {
      toast(
        tx(
          "Storage is full. Export your manuscript.|Хранилище заполнено. Экспортируй рукопись.|Salvestusruum on täis. Ekspordi käsikiri.",
        ),
      );
    }
  }
}
function dispatch(a: Action) {
  if (!game || !release) return false;
  const next = apply(s, { ...a, id: a.id ?? s.uid + "-" + (s.seq + 1) });
  if (next === s) return false;
  try {
    save("auto", next);
  } catch {
    toast(
      tx(
        "Save space unavailable. Export your manuscript.|Нет места для сохранения. Экспортируй рукопись.|Salvestusruumi pole. Ekspordi käsikiri.",
      ),
    );
    return false;
  }
  s = next;
  if (world) world.state = s;
  return true;
}
function toast(v: string) {
  document.querySelector(".toast")?.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.innerHTML = v;
  app.append(el);
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.remove(), 3600);
}
function tm(t = s.time) {
  const h = Math.floor((t % 1440) / 60),
    m = Math.floor(t % 60);
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
}
function name(p = s.place) {
  if (!arguments.length) {
    if (s.flags.tunnel) return tx("Cellar passage|Подземный ход|Keldrikäik");
    // Outdoors the label names the street you stand in; a building name
    // appears only within reach of its door.
    if (!s.inside && world) {
      const door = sites.some((b) => b.id === s.place) && world.doorRange();
      if (!door) return tx(areaAt(s.x, s.z).name);
    }
  }
  return tx(site(p).name);
}
function hears() {
  if ((s.flags.privacy === s.place || screened(s)) && s.dialogue >= 0)
    return u("alone");
  return (
    residents(s)
      .filter((c) => c.id !== s.dialogue)
      .map((c) => esc(personName(c.id)))
      .join(", ") || u("none")
  );
}
function rememberDraft() {
  const el = document.querySelector<HTMLInputElement>("#draft");
  if (el) draft = el.value;
}
function show(next: string, push = true) {
  rememberDraft();
  if (!screen) focusBefore = document.activeElement as HTMLElement;
  if (push && screen && screen !== next) stack.push(screen);
  screen = next;
  if (world) {
    world.paused = !!screen;
    world.keys.clear();
    world.move = { x: 0, z: 0 };
  }
  if (document.pointerLockElement) void document.exitPointerLock();
  paint();
}
function back() {
  if (
    document.activeElement instanceof HTMLInputElement &&
    document.activeElement.id === "draft"
  ) {
    document.activeElement.blur();
    return;
  }
  if (screen === "dialog") {
    dispatch({ k: "farewell" });
    draft = "";
    stopVoice();
  }
  if (screen === "stones" && s.chips) dispatch({ k: "abandon" });
  if (screen === "record") stopVoice();
  // Closing an overheard scene in any way counts as having seen it.
  if (screen === "scene") {
    const sc = sceneAt(s);
    if (sc) dispatch({ k: "scene", v: sc.id });
  }
  screen = stack.pop() || "";
  if (world) world.paused = !!screen;
  paint();
  if (!screen && focusBefore?.isConnected)
    focusBefore.focus({ preventScroll: true });
}
function resetScreen(next = "") {
  stack = [];
  screen = next;
  if (world) world.paused = !!next;
  paint();
}
let confirmLabels: [string, string] | null = null;
function ask(
  title: string,
  body: string,
  fn: () => void,
  labels: [string, string] | null = null,
) {
  confirmLabels = labels;
  confirmTitle = title;
  confirmText = body;
  pending = fn;
  show("confirm");
}
function home() {
  const title =
    settings.lang === "en"
      ? "<span>The Plague</span><span>Doctor</span>"
      : settings.lang === "ru"
        ? "<span>Чумной</span><span>доктор</span>"
        : "<span>Katkuarst</span>";
  return (
    '<div class="hero"></div><div class="rivermist" aria-hidden="true"></div><div class="flight" aria-hidden="true"><i></i><i></i><i></i></div><div class="wash"></div><div class="vign"></div><div class="titleDust" aria-hidden="true">' +
    Array.from(
      { length: 18 },
      (_, i) =>
        '<i class="mote" style="left:' +
        ((i * 37 + 9) % 100) +
        "%;top:" +
        ((i * 17 + 42) % 94) +
        "%;animation-delay:-" +
        i * 0.73 +
        's"></i>',
    ).join("") +
    '</div><div class="home"><header class="mast"><div class="brand">' +
    ic("mask") +
    '<span>VEYNHOLM</span></div><div class="toptools">' +
    btn(
      "sound",
      '<span class="soundlbl">' +
        u(settings.muted ? "soundoff" : "soundon") +
        "</span>",
      settings.muted ? "mute" : "sound",
      "",
      'aria-label="' + u(settings.muted ? "soundoff" : "soundon") + '"',
    ) +
    '<i class="split"></i>' +
    btn(
      "language",
      settings.lang.toUpperCase() + " " + ic("down"),
      "globe",
      "",
      'aria-label="' + u("language") + '"',
    ) +
    '</div></header><section class="homebody"><div class="eyebrow">' +
    u("genre") +
    "</div><h1>" +
    title +
    '</h1><p class="subtitle">' +
    u("sub") +
    '</p><div class="orn"><i></i></div><nav class="menu" aria-label="' +
    u("menu") +
    '">' +
    btn("new", u("new") + ic("arrow"), "play", "primary") +
    btn("continue", u("continue"), "restore", "subbtn") +
    btn("saves", u("saves"), "saves", "subbtn") +
    btn("settings", u("settings"), "gear", "subbtn") +
    '</nav></section><aside class="placecard"><span class="compass">' +
    ic("compass") +
    "</span><div><strong>" +
    u("valley") +
    "</strong><small>" +
    u("autumn") +
    '</small></div></aside><footer class="homefooter"><div class="footkeys">' +
    btn("access", u("access"), "access", "") +
    '<span class="footerstar">✧</span>' +
    btn("controls", tx("Controls|Управление|Juhtimine"), "hand", "") +
    '</div><span class="buildtag">V 1.2</span></footer></div>'
  );
}
/** Quick travel only to places already reached on foot, unless the setting allows any. */
function canTravel(id: string) {
  return settings.travelAny || s.visited.includes(id);
}
/** Actions an aimed object offers right now, in table order. */
function objectChoices(id: string) {
  const now = available(s);
  return (objectActions[id] || []).filter(
    (k) => !k.startsWith("look:") && now.includes(k),
  );
}
/** What the action button says for the aimed thing. */
function aimLabel(a: Aimed | null) {
  if (!a) return u("examine");
  if (a.kind === "person")
    return (
      tx("Talk to|Поговорить:|Räägi:") + " " + esc(personName(a.id))
    );
  if (a.kind === "door")
    return (
      tx("Open the door|Открыть дверь|Ava uks") + " · " + tx(site(a.id).name)
    );
  const c = objectChoices(a.target.id);
  return c.length === 1 ? actionNameText(c[0]) : tx(a.target.name);
}
/** Does what the action button says. Uses the same actions as the panel. */
function actOn(a: Aimed | null) {
  if (!a) {
    context();
    return;
  }
  if (a.kind === "person") {
    void handle("talk/" + a.id);
    return;
  }
  if (a.kind === "door") {
    enter();
    return;
  }
  const c = objectChoices(a.target.id);
  if (c.length === 1) {
    runAction(c[0]);
    return;
  }
  if (c.length > 1) {
    objectTarget = a.target.id;
    show("object");
    return;
  }
  const look = (objectActions[a.target.id] || []).find((k) =>
    k.startsWith("look:"),
  );
  message(tx(a.target.name), tx(looks[look?.slice(5) || ""] || a.target.name));
}
let objectTarget = "";
/** Choices offered after unclear typed text; null means the usual questions. */
let choices: Suggestion[] | null = null;
/** The controls line hides for good once the player has walked a few steps. */
/** What the player walks on, for the footstep sound (bounds as in terrain.ts). */
function surfaceUnderfoot() {
  if (s.inside || s.place === "bridge") return "wood" as const;
  if (s.x > -11.5 && s.x < 11 && s.z > -19 && s.z < 11) return "flags" as const;
  if (s.z < -84.2 || s.z > 72) return "gravel" as const;
  return "cobbles" as const;
}
let movedOnce = false,
  stepsTaken = 0,
  // Passing lines already heard on this visit to a place.
  passVisit = "",
  passUsed: string[] = [];
/**
 * Now and then someone you walk close by says a short line. Lines rotate by
 * speaker and time and never repeat within a visit; often nobody speaks.
 */
function passBy() {
  if (!world || s.inside || s.dialogue >= 0 || stepsTaken % 7) return;
  const visit = s.place + "/" + day(s);
  if (visit !== passVisit) {
    passVisit = visit;
    passUsed = [];
  }
  const eye = world.camera.position;
  const near = residents(s)
    .map((c) => ({ c, d: world!.actors[c.id]?.g.position.distanceTo(eye) ?? 99 }))
    .filter((x) => x.d < 2.8)
    .sort((a, b) => a.d - b.d)[0];
  if (!near || Math.random() < 0.45) return;
  const p = passing(near.c.id, s, passUsed);
  if (!p) return;
  passUsed.push(p.key);
  const el = document.createElement("div");
  el.className = "caption passline";
  el.textContent = near.c.name + ": " + tr(p.line, settings.lang);
  document.querySelector(".hud .passline")?.remove();
  document.querySelector(".hud")?.append(el);
  window.setTimeout(() => el.remove(), 3400);
}
/** Turn the next-step pointer toward the goal building and show how far it is. */
function pointGoal() {
  const box = document.querySelector<HTMLElement>(".hud .hudgoal");
  if (!box || !world) return;
  const arrow = box.querySelector<HTMLElement>(".goalarrow")!,
    dist = box.querySelector<HTMLElement>(".goaldist")!,
    id = goalPlace(s),
    site = id ? sites.find((b) => b.id === id) : null;
  if (!site || s.inside) {
    arrow.style.visibility = "hidden";
    dist.textContent = "";
    return;
  }
  const vx = site.x - s.x,
    vz = site.z - s.z,
    fwd = vx * -Math.sin(s.yaw) + vz * -Math.cos(s.yaw),
    right = vx * Math.cos(s.yaw) + vz * -Math.sin(s.yaw),
    m = Math.hypot(vx, vz);
  arrow.style.visibility = "visible";
  arrow.style.transform = "rotate(" + Math.atan2(right, fwd) + "rad)";
  dist.textContent = m < 12 ? tx("here|здесь|siin") : Math.round(m) + " m";
}
setInterval(pointGoal, 150);
function hud() {
  const hint =
    s.visited.length < 3 && !movedOnce
      ? '<span class="walkhint">W A S D &nbsp; ' +
        u("move") +
        " &nbsp; · &nbsp; " +
        u("look") +
        " &nbsp; · &nbsp; Shift " +
        tx("hurry|быстрее|kiiremini") +
        "</span>"
      : "";
  return (
    '<div class="hudtop"><div><div class="hudtime">' +
    u("day") +
    " " +
    day(s) +
    " &nbsp;·&nbsp; " +
    tm() +
    " &nbsp;·&nbsp; " +
    u(s.weather as "rain") +
    '</div><div class="hudplace">' +
    name() +
    "</div>" +
    (settings.goal
      ? '<div class="hudgoal"><i class="goalarrow" aria-hidden="true">↑</i><span>' +
        tx(guidance(s)) +
        '</span><b class="goaldist"></b></div>'
      : "") +
    '</div><div class="tools">' +
    btn(
      "map",
      "<span>" + u("map") + "</span>",
      "map",
      "",
      'aria-label="' + u("map") + '"',
    ) +
    btn(
      "journal",
      "<span>" + u("journal") + "</span>",
      "book",
      "",
      'aria-label="' + u("journal") + '"',
    ) +
    btn("pause", "", "menu", "", 'aria-label="' + u("menu") + '"') +
    "</div></div>" +
    (settings.dot ? '<i class="dot"></i>' : "") +
    hint +
    '<div class="joystick" aria-label="' +
    u("move") +
    '"><i></i></div>' +
    btn(
      "context",
      '<span class="aimlabel">' +
        aimLabel(aimed) +
        '</span> <span class="keycap">E</span>',
      "hand",
      "interact",
    ) +
    '<div class="hudfoot">' +
    btn("time", u("time"), "clock", "") +
    "</div>"
  );
}
function paintHud() {
  const h = document.querySelector<HTMLElement>(".hud");
  if (h) {
    h.innerHTML = hud();
    joystick();
  }
}
function paint() {
  let layer = document.querySelector(".layer");
  layer?.remove();
  if (!game) {
    app.innerHTML = home();
  } else {
    if (!document.querySelector(".scene"))
      app.innerHTML = '<div class="scene"></div><div class="hud"></div>';
    paintHud();
  }
  if (screen) {
    const out = panel();
    layer = document.createElement("div");
    layer.className = screen === "dialog" ? "layer conversation" : "layer";
    layer.innerHTML =
      '<section role="dialog" aria-modal="true" aria-labelledby="modal-heading" class="sheet ' +
      (out.wide ? "wide" : "") +
      '"><header class="sectionhead"><div><div class="overline">' +
      (game ? name() : "VEYNHOLM") +
      '</div><h2 id="modal-heading">' +
      out.title +
      "</h2></div>" +
      btn("back", "", "x", "close", 'aria-label="' + u("close") + '"') +
      "</header>" +
      out.body +
      "</section>";
    app.append(layer);
    if (screen === "dialog" && world) world.frameResident(s.dialogue);
    if (screen === "pane") mistPane();
    const token = ++renderToken;
    queueMicrotask(() => {
      if (
        token === renderToken &&
        screen &&
        !(document.activeElement instanceof HTMLInputElement)
      )
        document
          .querySelector<HTMLButtonElement>(".layer .close")
          ?.focus({ preventScroll: true });
    });
  }
}
function p(title: string, body: string, wide = false) {
  return { title, body, wide };
}
const languages = [
  ["en", "English"],
  ["ru", "Русский"],
  ["et", "Eesti"],
];
const check = (k: keyof typeof settings, label: string) =>
  '<label class="field">' +
  tx(label) +
  '<input type="checkbox" data-pref="' +
  k +
  '" ' +
  (settings[k] ? "checked" : "") +
  "></label>";
const slider = (k: keyof typeof settings, label: string, max = 1) =>
  '<label class="field">' +
  tx(label) +
  '<input type="range" min="0" max="' +
  max +
  '" step=".05" data-pref="' +
  k +
  '" value="' +
  settings[k] +
  '"></label>';
const langselect = (k: "lang" | "voice") =>
  '<select data-pref="' +
  k +
  '">' +
  languages
    .map(
      ([id, n]) =>
        '<option value="' +
        id +
        '" ' +
        (settings[k] === id ? "selected" : "") +
        ">" +
        n +
        "</option>",
    )
    .join("") +
  "</select>";
function saveRows() {
  return ["auto", "1", "2", "3", "checkpoint"]
    .map((k) => {
      const v = load(k);
      return (
        '<div class="field"><div><strong>' +
        (k === "auto"
          ? u("latest")
          : k === "checkpoint"
            ? u("checkpoint")
            : u("slot") + " " + k) +
        "</strong><br><small>" +
        (v
          ? u("day") + " " + day(v) + " · " + name(v.place) + " · " + tm(v.time)
          : u("empty")) +
        '</small></div><div class="actions">' +
        (game && ["1", "2", "3"].includes(k)
          ? act("save/" + k, u("save"))
          : "") +
        (v
          ? act("load/" + k, u("load")) + act("export/" + k, u("export"))
          : "") +
        "</div></div>"
      );
    })
    .join("");
}
function panel(): { title: string; body: string; wide: boolean } {
  switch (screen) {
    case "confirm":
      return p(
        confirmTitle,
        '<div class="inset">' +
          confirmText +
          '</div><div class="actions">' +
          act("yes", confirmLabels?.[0] ?? u("confirm"), true) +
          act("back", confirmLabels?.[1] ?? u("cancel")) +
          "</div>",
      );
    case "language":
      return p(
        u("language"),
        '<label class="field">' +
          tx("Text language|Язык текста|Teksti keel") +
          langselect("lang") +
          '</label><label class="field">' +
          tx("Speech language|Язык озвучки|Kõne keel") +
          langselect("voice") +
          "</label>",
      );
    case "access":
      return p(
        u("access"),
        check("large", "Large text|Крупный текст|Suur tekst") +
          check(
            "contrast",
            "High contrast|Высокая контрастность|Kõrge kontrastsus",
          ) +
          check(
            "reduced",
            "Reduced motion|Меньше движения|Vähendatud liikumine",
          ) +
          check(
            "left",
            "Left-handed touch layout|Кнопки для левшей|Paigutus vasakukäelistele",
          ) +
          check("dot", "Centre dot|Точка в центре|Keskpunkt") +
          check("captions", "Sound captions|Подписи звуков|Helikirjeldused") +
          check(
            "hints",
            "Enable optional journal hints|Подсказки в дневнике по запросу|Luba valikulised päevikuvihjed",
          ) +
          check(
            "travelAny",
            "Travel to any place from the map|Переходить с карты в любое место|Liigu kaardilt igasse kohta",
          ),
      );
    case "settings":
      return p(
        u("settings"),
        slider("volume", "Master volume|Общая громкость|Üldhelitugevus") +
          slider("music", "Music|Музыка|Muusika") +
          slider("effects", "Effects|Эффекты|Heliefektid") +
          slider("speech", "Speech|Речь|Kõne") +
          slider(
            "sensitivity",
            "Look sensitivity|Чувствительность обзора|Vaate tundlikkus",
            2,
          ) +
          check(
            "low",
            "Lower graphics quality|Низкое качество графики|Madalam graafikakvaliteet",
          ) +
          (settings.low
            ? ""
            : '<label class="field">' +
              tx("Detail|Детализация|Detailsus") +
              '<select data-pref="detail">' +
              [
                ["high", "High|Высокая|Kõrge"],
                ["standard", "Standard|Обычная|Tavaline"],
              ]
                .map(([v, n]) => '<option value="' + v + '" ' + (settings.detail === v ? "selected" : "") + ">" + tx(n) + "</option>")
                .join("") +
              "</select></label>") +
          check(
            "goal",
            "Show the next step on screen|Показывать следующий шаг на экране|Näita järgmist sammu ekraanil",
          ) +
          check(
            "fps",
            "Show speed (frames per second)|Показывать скорость (кадры в секунду)|Näita kiirust (kaadrit sekundis)",
          ) +
          (settings.fps
            ? act("copyfps", tx("Copy result|Скопировать результат|Kopeeri tulemus"))
            : "") +
          row("language", u("language"), "globe") +
          row("access", u("access"), "access") +
          row("usage", u("online"), "sound") +
          '<p class="muted">' +
          (cacheStatus ||
            tx(
              "Preparing offline edition…|Подготовка автономной версии…|Võrguühenduseta versiooni ettevalmistamine…",
            )) +
          "</p>",
      );
    case "usage":
      return p(
        u("online"),
        check(
          "offline",
          "Offline dialogue and subtitles|Автономные реплики и субтитры|Võrguühenduseta vestlus ja subtiitrid",
        ) +
          "<p>" +
          tx(
            "Fresh speech stops at $0.14. Combined live requests stop before $0.18 per active hour and at the owner’s daily limit.|Новая речь до $0,14. Все вызовы до $0,18 за активный час и в пределах дневного лимита владельца.|Uue kõne piir on $0,14. Kõigi päringute piir on $0,18 aktiivse tunni kohta ja omaniku päevalimiit.",
          ) +
          '</p><p class="inset">' +
          (hostedStatus ? hostedStatusText() : usageText ||
            tx("Local simulation|Локальная симуляция|Kohalik simulatsioon")) +
          "</p>" +
          (voiceReason() ? '<p class="muted">' + voiceReason() + "</p>" : "") +
          (hostedStatus?.signedIn && /^[a-f0-9]{64}$/.test(hostedStatus.playerId || "")
            ? '<p class="muted">' + tx("Your player id|Твой идентификатор игрока|Sinu mängijatunnus") + ': <code style="user-select:all;word-break:break-all">' + hostedStatus.playerId + "</code></p>"
            : "") + (hostedStatus && !hostedStatus.signedIn ? '<a class="row" target="_top" href="/signin-with-chatgpt">' + tx("Sign in for live AI|Войти для доступа к ИИ|Logi sisse tehisaru kasutamiseks") + "</a>" : "") + (lastService ? '<p class="muted">' + tx(lastService) + "</p>" : ""),
      );
    case "controls":
      return p(
        tx("Controls|Управление|Juhtimine"),
        [
          ["W A S D", ui.move],
          ["↔", ui.look],
          ["E", ui.examine],
          ["J", ui.journal],
          ["M", ui.map],
          ["1 · 2 · 3", "Choose a reply|Выбрать реплику|Vali vastus"],
          ["Enter", ui.type],
          ["Esc", ui.back],
        ]
          .map(
            ([k, v]) =>
              '<div class="field"><span>' +
              tx(v) +
              "</span><kbd>" +
              k +
              "</kbd></div>",
          )
          .join("") +
          "<p>" +
          tx(
            "On touchscreens, move with the thumb pad and drag the street to look. The map also lets you walk directly to any door.|На сенсорном экране двигайся джойстиком и тяни по улице для обзора. С карты можно дойти прямо до любой двери.|Puuteekraanil liigu juhtnupuga, vaata ringi tänavat lohistades. Kaardilt saad kõndida iga ukse juurde.",
          ) +
          "</p>",
      );
    case "saves":
      return p(
        u("saves"),
        saveRows() +
          '<div class="actions">' +
          act("import", u("import")) +
          (load("auto.bak") ? act("load/auto.bak", u("prior")) : "") +
          '</div><input id="importfile" class="hidden" type="file" accept=".json,application/json">',
      );
    case "pause":
      return p(
        u("menu"),
        row("resume", u("resume"), "play") +
          row("saves", u("saves"), "saves") +
          row("settings", u("settings"), "gear") +
          row(
            "sound",
            settings.muted
              ? tx("Turn sound on|Включить звук|Lülita heli sisse")
              : tx("Turn sound off|Выключить звук|Lülita heli välja"),
            "sound",
          ) +
          row("controls", tx("Controls|Управление|Juhtimine"), "hand") +
          row("home", u("titlemenu"), "back"),
      );
    case "scene": {
      const sc = sceneAt(s);
      if (!sc) return contextPanel();
      const who = (l: { who: number; extra?: number }) =>
        l.who >= 0 ? esc(personName(l.who)) : tx(sc.extras[l.extra ?? 0]);
      return p(
        tx("Overheard|Случайно услышано|Pealt kuuldud"),
        sc.lines
          .map(
            (l) =>
              (l.stage ? '<p class="muted"><i>' + tx(l.stage) + "</i></p>" : "") +
              (l.say
                ? "<p><b>" + who(l) + ":</b> " + quote(tx(l.say), settings.lang) + "</p>"
                : ""),
          )
          .join("") +
          '<div class="actions">' +
          act("sceneseen/" + sc.id, u("close"), true) +
          "</div>",
      );
    }
    case "entryask":
      return p(
        tx(
          "Ask about a journal entry|Спросить о записи из дневника|Küsi päeviku sissekande kohta",
        ),
        '<p class="muted">' +
          tx(
            "Choose what to show. Everyone in earshot will see it.|Выбери, что показать. Это увидят все, кто рядом.|Vali, mida näidata. Seda näevad kõik, kes on kuuldekaugusel.",
          ) +
          "</p>" +
          (s.facts.length
            ? s.facts
                .slice()
                .reverse()
                .map((f) =>
                  row("showentry/" + f.id, tx(records[f.id][1]), "book", tx(records[f.id][0])),
                )
                .join("")
            : "<p>" +
              tx(
                "Your journal is empty so far.|В дневнике пока пусто.|Päevik on veel tühi.",
              ) +
              "</p>") +
          '<div class="actions">' +
          act("back", u("back")) +
          "</div>",
      );
    case "object": {
      const t = objectTarget,
        look = (objectActions[t] || []).find((k) => k.startsWith("look:"));
      return p(
        tx(
          (aimed?.kind === "object" && aimed.target.id === t
            ? aimed.target.name
            : "") || "Look closer|Присмотреться|Vaata lähemalt",
        ),
        (look && looks[look.slice(5)]
          ? "<p>" + tx(looks[look.slice(5)]) + "</p>"
          : "") +
          '<div class="choices">' +
          objectChoices(t)
            .map((k) =>
              btn(
                "do/" + k,
                actionNameText(k),
                k.startsWith("read:") ? "book" : "hand",
                "choice",
              ),
            )
            .join("") +
          '</div><div class="actions">' +
          act("back", u("close")) +
          "</div>",
      );
    }
    case "map":
      return p(
        u("map"),
        mapArt() +
          '<p class="muted">' +
          tx(
            "Select a destination to walk to its entrance.|Выбери место, чтобы подойти к входу.|Vali sihtkoht, et kõndida selle sissepääsu juurde.",
          ) +
          '</p><div class="maplinks">' +
          town
            .map((b, n) =>
              btn(
                "route/" + b.id,
                (n < 4 ? "" : '<span class="num">' + (n + 1) + "</span>") +
                  tx(b.name),
                "pin",
                canTravel(b.id) ? "maplink" : "maplink unvisited",
              ),
            )
            .join("") +
          "</div>",
        true,
      );
    case "route": {
      const dest = site(selectedSite),
        cost = walkCost(selectedSite);
      return p(
        tx(dest.name),
        "<p>" +
          u("visitcost") +
          " · " +
          cost +
          " " +
          minutesWord(cost) +
          "</p>" +
          eventPreview(cost) +
          (canTravel(selectedSite)
            ? ""
            : '<p class="inset">' +
              tx(
                "You have not walked there yet. Find it on foot first; after that the map can take you.|Ты ещё не ходил туда пешком. Сначала найди это место сам, потом карта сможет туда отвести.|Sa pole seal veel jalgsi käinud. Leia see esmalt ise üles, siis viib kaart sind sinna.",
              ) +
              "</p>") +
          '<div class="actions">' +
          (canTravel(selectedSite)
            ? act("walk/" + selectedSite, u("visitcost"), true)
            : "") +
          act("back", u("back")) +
          "</div>",
      );
    }
    case "context":
      return contextPanel();
    case "dialog":
      return dialoguePanel();
    case "journal":
      return journalPanel();
    case "record":
      return recordPanel();
    case "time": {
      const dawn = (1440 + 480 - hour(s)) % 1440 || 1440,
        bell = 60 - Math.floor(hour(s) % 60);
      return p(
        u("time"),
        "<p>" +
          u("day") +
          " " +
          day(s) +
          " · " +
          tm() +
          "</p>" +
          row(
            "wait/" + Math.ceil(bell),
            tx("Next bell|До следующего звона|Järgmise kellalöögini"),
            "clock",
            tm(s.time + bell),
          ) +
          row(
            "wait/" + Math.ceil(dawn),
            tx("Next morning|До утра|Järgmise hommikuni"),
            "sun",
            tm(s.time + dawn),
          ) +
          row(
            "wait/1440",
            tx("Same time tomorrow|До этого часа завтра|Homme sama ajani"),
            "moon",
            tx("24 h|24 ч|24 h"),
          ),
      );
    }
    case "stones":
      return p(
        actionNameText("stones"),
        (s.opponent === 4 && s.people.wins4 >= 2
          ? "<p>" +
            tx(
              "Ivo silently turns the stool towards you.|Иво молча поворачивает к тебе табурет.|Ivo keerab tabureti vaikides sinu poole.",
            ) +
            "</p>"
          : "") +
          "<p>" +
          esc(personName(s.opponent)) +
          " · " +
          tx(
            "Take one or two. Whoever takes the last stone loses.|Бери один или два. Кто взял последний — проиграл.|Võta üks või kaks. Kes viimase võtab, kaotab.",
          ) +
          '</p><div class="stonepile">' +
          Array.from({ length: s.chips }, () => "<i></i>").join("") +
          '</div><div class="overline">' +
          (s.chips
            ? s.chips + " · " + tx("Remaining|Осталось|Alles")
            : tx(
                s.flags.roundResult === "win"
                  ? "You won the round.|Ты выиграл партию.|Võitsid mängu."
                  : "Your partner won.|Победа соперника.|Vastane võitis.",
              )) +
          '</div><div class="actions">' +
          (s.chips
            ? act("stone/1", "1", true) +
              (s.chips > 1 ? act("stone/2", "2") : "")
            : act("rematch", u("again"), true)) +
          act("back", u("close")) +
          "</div>",
      );
    case "case":
      return casePanel();
    case "finding":
      return findingPanel();
    case "pane":
      return p(
        actionNameText("trace"),
        "<p>" +
          tx(
            "Trace a line through the mist. The glass clouds over again.|Проведи черту на стекле. Оно снова запотеет.|Tõmba udusele klaasile joon. Klaas kattub jälle uduga.",
          ) +
          '</p><div class="windowpane"><canvas id="mist" width="520" height="250"></canvas></div><div class="actions">' +
          act("traceloop", tx("Trace a loop|Начертить петлю|Joonista silmus")) +
          act("back", u("close")) +
          "</div>",
      );
    case "message":
      return p(
        confirmTitle,
        '<p class="locintro">' +
          confirmText +
          '</p><div class="actions">' +
          act("back", u("close"), true) +
          "</div>",
      );
    default:
      return p("", "");
  }
}
function actionNameText(k: string) {
  return tx(actionName(k));
}
function countWord(n: number, one: string, many: string) {
  const one1 =
    settings.lang === "ru" ? n % 10 === 1 && n % 100 !== 11 : n === 1;
  return tx(one1 ? one : many);
}
function minutesWord(n: number) {
  return countWord(
    n,
    "town minute|гор. мин.|linnaminut",
    "town minutes|гор. мин.|linnaminutit",
  );
}
function penniesWord(n: number) {
  return countWord(
    n,
    "personal penny|личный пенни|isiklik penn",
    "personal pennies|личных пенни|isiklikku penni",
  );
}
function eventPreview(n: number) {
  const arr: [[number, string], [number, string], [number, string]] = [
    [1095, "Evening prayers|Вечерняя молитва|Õhtupalvus"],
    [490, "Hall inventory|Опись в ратуше|Raekoja varaloend"],
    [720, "Noon bell|Полуденный звон|Keskpäevakell"],
  ];
  return arr
    .filter(([h]) => ((1440 + h - hour(s)) % 1440 || 1440) <= n)
    .map(
      ([h, l]) =>
        '<p class="muted">' +
        tm(h) +
        " — " +
        tx(l) +
        "</p>",
    )
    .join("");
}
function walkCost(id: string) {
  const b = site(id);
  return Math.max(1, Math.ceil(Math.hypot(s.x - b.x, s.z - b.z) / 18));
}
/** One building on the paper map: its own outline for the big four, a numbered box for the rest. */
function mapShape(b: { id: string; x: number; z: number }, n: number) {
  const fill = b.id === s.place ? "#97522f" : "#8c7151",
    line = '" fill="' + fill + '" stroke="#514d3a" stroke-width=".6"/>',
    { x, z } = b;
  let shape: string;
  if (b.id === "mill")
    shape =
      '<rect x="' + (x - 3) + '" y="' + (z - 4) + '" width="7" height="8' + line +
      '<circle cx="' + (x - 4.5) + '" cy="' + z + '" r="3.2" fill="none" stroke="#514d3a" stroke-width=".8"/><path d="M' +
      (x - 7.7) + " " + z + "h6.4M" + (x - 4.5) + " " + (z - 3.2) + 'v6.4" stroke="#514d3a" stroke-width=".5"/>';
  else if (b.id === "cathedral")
    shape =
      '<path d="M' + (x - 2.5) + " " + (z - 9) + "h5v5h4v5h-4v8h-5v-8h-4v-5h4z" + line;
  else if (b.id === "inn")
    shape =
      '<rect x="' + (x - 5) + '" y="' + (z - 3.5) + '" width="10" height="7' + line +
      '<path d="M' + (x + 5) + " " + (z - 2) + 'h2v3" fill="none" stroke="#514d3a" stroke-width=".6"/>';
  else if (b.id === "hall")
    shape =
      '<rect x="' + (x - 4.5) + '" y="' + (z - 3.5) + '" width="9" height="7' + line +
      '<rect x="' + (x - 1.5) + '" y="' + (z - 7.5) + '" width="3" height="4' + line;
  else
    shape =
      '<rect x="' + (x - 3.5) + '" y="' + (z - 4) + '" width="7" height="8' + line;
  return (
    "<g>" + shape +
    '<text class="mapnum" x="' + x + '" y="' + (z + 1.6) + '" text-anchor="middle">' + n + "</text></g>"
  );
}
function mapArt() {
  return (
    '<svg class="mapdraw" viewBox="-83 -98 166 188" role="img" aria-label="' +
    u("map") +
    '"><defs><pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="#847958" stroke-opacity=".16" stroke-width=".4"/></pattern></defs><rect x="-84" y="-100" width="168" height="196" fill="url(#grid)"/><path d="M-39-98Q-30-50-36-8T-38 90" fill="none" stroke="#68877f" stroke-width="8"/><path d="M0 75V-69M-48-4H28M-48 43H48M-32-53H42" fill="none" stroke="#e4d7b6" stroke-width="4"/><path d="M-59 70V-82L51-85 61-65 61 63 48 73z" fill="none" stroke="#817457" stroke-dasharray="2 1" stroke-width="1"/>' +
    town
      .map((b, n) => (n < 4 ? "" : mapShape(b, n + 1)))
      .join("") +
    '<circle cx="' +
    s.x +
    '" cy="' +
    s.z +
    '" r="2" fill="#114947" stroke="#fff1cd"/><text x="0" y="-84" text-anchor="middle">' +
    tx(site("cathedral").name) +
    '</text><text x="0" y="12" text-anchor="middle">' +
    tx(site("market").name) +
    '</text><text x="0" y="83" text-anchor="middle">' +
    tx(site("gate").name) +
    '</text><path d="m72-83 2-7 2 7-2-2z" fill="#504b37"/><text x="74" y="-92" text-anchor="middle">N</text></svg>'
  );
}
function marketLine() {
  const h = hour(s);
  if (s.weather !== "rain" && (h < 330 || h >= 1260))
    return "The stalls are shut for the night. A lamp burns in the inn window.|Лавки на ночь закрыты. В окне трактира горит лампа.|Letid on ööseks suletud. Kõrtsi aknas põleb lamp.";
  if (s.weather !== "rain")
    return "The good linen hangs in the sun. Someone taps a cup against the rail.|Хороший лён висит на солнце. Кто-то стучит кружкой по перилам.|Hea lina ripub päikeses. Keegi koputab kruusiga vastu latti.";
  if (h < 1047)
    return "A cup fills with rain. Leena leans her cart against the arcade.|В кружку капает дождь. Леена прислоняет телегу к аркаде.|Kruus täitub vihmaga. Leena toetab käru vastu kaaristut.";
  if (h < 1059)
    return s.flags.room
      ? "The fiddle case leaves a place on the bench.|Футляр оставляет место на скамье.|Viiulikasti kõrval on pingil ruumi."
      : "A boy moves his fiddle under the eaves. The cart makes a tolerable seat.|Мальчик прячет скрипку под навесом. На телеге можно сидеть.|Poiss viib viiuli räästa alla. Kärul kõlbab istuda.";
  if (h < 1077)
    return s.flags.pole
      ? "The awning rope holds. Water drums into a tub.|Верёвка держит. Вода барабанит в кадку.|Nöör peab. Vesi trummeldab tünni."
      : "A spare shaft props the awning. A wet dog noses the tub.|Тент подпёрт оглоблей. Мокрый пёс обнюхивает кадку.|Varuais toetab varikatust. Märg koer nuusutab tünni.";
  if (h < 1095)
    return "The wheel slows. Two wooden cups answer the fiddle’s missing beat.|Колесо замедляется. Две кружки подхватывают ритм скрипки.|Ratas aeglustub. Kaks puukruusi täidavad puuduva takti.";
  return "A dry strip of cobbles marks the cart’s place. The tune has moved to the inn.|На месте телеги сухая полоса мостовой. Напев переместился в трактир.|Käru kohal on kuiv kiviriba. Viis kolis kõrtsi.";
}
function contextPanel() {
  if (s.flags.tunnel)
    return p(
      name(),
      '<p class="locintro">' +
        tx(
          "Boots sound hollow under the beams. One stair smells of flour, the other of woodsmoke.|Под балками гулко стучат сапоги. У одной лестницы пахнет мукой, у другой дымом.|Sammud kajavad talade all. Ühe trepi juures lõhnab jahu, teise juures puusuits.",
        ) +
        "</p>" +
        available(s)
          .map((k) => row("do/" + k, actionNameText(k), "arrow"))
          .join(""),
    );
  const loc = sites.find((b) => b.id === s.place);
  const people = residents(s);
  let prose = loc
    ? loc.detail
    : s.place === "market"
      ? marketLine()
      : s.place === "gate"
        ? "A painted hand points north. Leena waits beside a stack of unclaimed bundles.|Нарисованная ладонь указывает на север. Леена ждёт у стопки невостребованных тюков.|Maalitud käsi näitab põhja poole. Leena ootab järeletulemata pakkide juures."
        : s.place === "bridge"
          ? "The boards tremble with the turning wheel.|Доски дрожат в такт колесу.|Lauad värisevad pöörleva ratta taktis."
          : "Two family stones share a wheel mark.|На двух семейных надгробиях один и тот же знак колеса.|Kahel perekonna hauakivil on sama rattamärk.";
  if (s.place === "cooper" && s.weather !== "rain")
    prose =
      day(s) === 1
        ? "A stool rocks outside the workshop.|Табурет качается у мастерской.|Taburet kõigub töökoja ees."
        : day(s) === 2
          ? "A wedge steadies the stool.|Клин держит табурет.|Kiil hoiab tabureti paigal."
          : "A child sails a wedge in the gutter. The stool stands level.|Ребёнок пускает клин по канаве. Табурет стоит ровно.|Laps laseb rennis kiilu ujuda. Taburet seisab kindlalt.";
  let body = '<p class="locintro">' + tx(prose) + "</p>";
  if (
    s.flags.finale &&
    day(s) > Number(s.flags.endDay) &&
    ["hall", "widow", "market"].includes(s.place)
  )
    body += '<p class="inset">' + tx(afterLine()) + "</p>";
  const trace = s.offers.find((o) => o.id === s.flags["outcome" + s.place]);
  if (trace?.decision)
    body +=
      '<div class="paper"><div class="overline">' +
      tx(patterns[trace.p].name) +
      "</div><p>" +
      tx(trace.decision) +
      "</p><small>" +
      tx(caseStatus(trace.status)) +
      "</small></div>";
  if (s.place === "hall" && s.flags.accused === "yes")
    body +=
      '<p class="inset">' +
      tx(
        "Tomas slides a blank complaint across the counter. He will issue copies again after a correction.|Томас подаёт бланк жалобы. Копии вновь выдаст после исправления.|Tomas lükkab kaebuslehe üle leti. Ärakirju annab ta jälle pärast parandust.",
      ) +
      "</p>";
  if (s.place === "widow" && s.flags.familyMemory)
    body +=
      '<p class="inset">' +
      tx(
        "Alma remembers whose name stood under the first complaint. She leaves her written account at the door.|Альма помнит подпись под первой жалобой. Письменные показания она оставляет у двери.|Alma mäletab esimese kaebuse allkirja. Kirjaliku ütluse jätab ta ukse juurde.",
      ) +
      "</p>";
  if (s.place === "inn" && s.people.regular >= 3)
    body +=
      "<p>" +
      tx(
        "Anu has set your cup by your usual stool.|Ану поставила кружку у твоего табурета.|Anu on pannud kruusi su tavalisele kohale.",
      ) +
      "</p>";
  if (loc)
    body += row(
      s.inside ? "exit" : "enter",
      u(s.inside ? "leave" : "enter") + " · " + name(),
      "arrow",
    );
  body +=
    '<div class="choices">' +
    available(s)
      .filter((k) => k !== "sketch")
      .map((k) =>
        btn(
          "do/" + k,
          actionNameText(k),
          k.startsWith("read:") ? "book" : "hand",
          "choice",
        ),
      )
      .join("") +
    "</div>";
  if (people.length)
    body +=
      "<h3>" +
      tx("People here|Люди рядом|Siin viibijad") +
      "</h3>" +
      people
        .map((c) =>
          row(
            "talk/" + c.id,
            esc(personName(c.id)) + " · " + tx(c.role),
            "talk",
            "2 " +
              tx("min per conversation|мин на беседу|min vestluse kohta"),
          ),
        )
        .join("");
  if (available(s).includes("sketch"))
    body += row("do/sketch", actionNameText("sketch"), "feather");
  return p(name(), body, true);
}
function afterLine() {
  return s.flags.finale === "endP"
    ? "At Ada’s counter the new register has two columns: “spoken” and “entered”. A widow asks to see both.|В новой книге Ады две графы: «сказано» и «записано». Вдова просит показать обе.|Ada uues raamatus on kaks veergu: „öeldud” ja „kirja pandud”. Lesk palub mõlemat näha."
    : s.flags.finale === "endQ"
      ? "Alma reads her letter to one neighbour, then folds it away. The clerk waits outside.|Альма читает письмо одной соседке и прячет его. Писарь ждёт снаружи.|Alma loeb kirja ühele naabrile ette ja paneb ära. Kirjutaja ootab väljas."
      : "Two stools stand by the archive. A single visitor can read the wrapper but cannot break the seal.|У архива два табурета. Один посетитель может прочесть надпись на обёртке, но не вскрыть печать.|Arhiivi ees on kaks taburetti. Üksik külaline saab ümbrise kirja lugeda, kuid mitte pitserit murda.";
}

function dialoguePanel() {
  const c = cast[s.dialogue];
  if (!c) return contextPanel();
  const cacts = (s.inside || s.place === "gate" ? available(s) : []).filter(
    (k) =>
      ![
        "sketch",
        "trace",
        "errand",
        "stones",
        "sit",
        "beat",
        "cellar",
        "passage",
        "copy",
      ].includes(k) && !k.startsWith("read:"),
  );
  const opts: [string, string][] = (
    choices ?? suggestions(s.dialogue, s, askedKeys(s.dialogue, s))
  ).map((q) => [q.key, q.label]);
  const line = dialogLine || c.line;
  return p(
    esc(personName(c.id)) + " <small>" + tx(c.role) + "</small>",
    '<div class="dialogline">' +
      '<img class="portrait" src="' +
      (c.id < 6
        ? "/art/resident-" + c.id + ".webp"
        : "/art/portraits/portrait-" + c.id + ".webp") +
      // Some residents have no painted portrait yet: drop the empty frame.
      '" onerror="this.remove()" alt="' +
      esc(personName(c.id)) +
      '">' +
      '<div class="overline">' +
      (s.people["met" + c.id] > 1
        ? tx("Another meeting|Повторная встреча|Taaskohtumine")
        : tx("First meeting|Первая встреча|Esmakohtumine")) +
      '</div><div class="speech">' +
      quote(tx(line), settings.lang) +
      '</div></div><p class="muted">' +
      u("nearby") +
      " · " +
      hears() +
      "</p>" +
      opts
        .map(([i, l], n) =>
          btn(
            "reply/" + i,
            '<span class="num">0' + (n + 1) + "</span>" + tx(l),
            "",
            "choice",
          ),
        )
        .join("") +
      '<form class="inputrow" id="sayform"><input id="draft" maxlength="400" value="' +
      esc(draft) +
      '" placeholder="' +
      u("type") +
      '" aria-label="' +
      u("type") +
      '"><button aria-label="' +
      u("send") +
      '">' +
      ic("arrow") +
      '</button></form><div class="choices">' +
      cacts
        .map((k) => btn("do/" + k, actionNameText(k), "hand", "choice"))
        .join("") +
      '</div><div class="actions">' +
      act("replay", u("replay")) +
      (s.inside && !s.flags.privacy
        ? act("privacy", tx("Close the door|Закрыть дверь|Sulge uks"))
        : "") +
      act("back", u("close")) +
      "</div>",
  );
}
function journalPanel() {
  const tabs = [
    "records",
    "theories",
    "sources",
    "cases",
    "transcript",
    "notes",
    "album",
  ] as const;
  let b =
    '<div class="tabs">' +
    tabs
      .map((k) => btn("tab/" + k, u(k), "", tab === k ? "active" : ""))
      .join("") +
    "</div>";
  if (tab === "records") {
    b +=
      '<div class="mini"><span class="smallcaps">' +
      u("day") +
      " " +
      day(s) +
      '</span><span class="muted">' +
      ic("coin") +
      " " +
      s.money +
      " · " +
      penniesWord(s.money) +
      (s.entrusted
        ? " · " + s.entrusted + " " + tx("entrusted|на хранении|hoiul")
        : "") +
      "</span></div>" +
      s.facts
        .slice()
        .reverse()
        .map((f) =>
          row(
            "record/" + f.id,
            tx(records[f.id][1]),
            f.id === "voice" ? "talk" : "book",
            tx(records[f.id][0]) + " · " + tm(f.t),
          ),
        )
        .join("");
    if (settings.hints) b += row("hint", u("hint"), "leaf");
    if (bookHint)
      b +=
        '<p class="inset">' +
        (bookHint === 1
          ? tx(
              "Which source have you seen for yourself?|Какой источник ты видел своими глазами?|Millist allikat oled ise näinud?",
            )
          : tx(guidance(s))) +
        "</p>" +
        (bookHint === 3 ? row("map", u("map"), "map") : "");
  }
  if (tab === "theories") {
    const opts = s.facts
      .map(
        (f) =>
          '<option value="' + f.id + '">' + tx(records[f.id][1]) + "</option>",
      )
      .join("");
    b +=
      "<h3>" +
      u("pins") +
      '</h3><div class="selections"><select id="pinA" aria-label="A">' +
      opts +
      '</select><select id="rel" aria-label="' +
      u("relation") +
      '">' +
      (["supports", "conflicts", "may"] as const)
        .map((k) => '<option value="' + k + '">' + u(k) + "</option>")
        .join("") +
      '</select><select id="pinB" aria-label="B">' +
      opts +
      '</select></div><input id="theoryname" class="theoryname" maxlength="80" placeholder="' +
      tx(
        "Name it in your own words|Назови это своими словами|Nimeta see oma sõnadega",
      ) +
      '" aria-label="' +
      tx("Theory name|Название версии|Teooria nimi") +
      '"><div class="actions">' +
      act("link", u("save"), true) +
      "</div>" +
      s.links
        .map(
          (l, i) =>
            '<div class="paper"><div class="overline">' +
            u(l.kind as "supports") +
            "</div><h3>" +
            (l.name
              ? esc(l.name)
              : tx(
                  "Unnamed pair. Name it to make it a theory.|Безымянная пара. Назови её, чтобы она стала версией.|Nimetu paar. Anna sellele nimi, et see saaks teooriaks.",
                )) +
            '</h3><p class="muted">' +
            tx(records[l.a][1]) +
            " · " +
            tx(records[l.b][1]) +
            "</p><p>" +
            tx(records[l.a][2]) +
            "</p><p>" +
            tx(records[l.b][2]) +
            "</p>" +
            (l.replies ?? [])
              .map(
                (r) =>
                  '<p class="reply"><b>' +
                  esc(personName(r.p)) +
                  ":</b> " +
                  quote(tx(r.l), settings.lang) +
                  " <small>" +
                  tm(r.t) +
                  "</small></p>",
              )
              .join("") +
            '<div class="inputrow"><input id="tname' +
            i +
            '" maxlength="80" value="' +
            esc(l.name ?? "") +
            '" aria-label="' +
            tx("Theory name|Название версии|Teooria nimi") +
            '"><button data-a="nametheory/' +
            i +
            '" aria-label="' +
            u("save") +
            '">' +
            ic("arrow") +
            '</button></div></div><div class="actions">' +
            (l.name
              ? act(
                  "asktheory/" + i,
                  tx("Ask about this|Спросить об этом|Küsi selle kohta"),
                )
              : "") +
            act(
              "editlink/" + i,
              tx("Change relation|Изменить связь|Muuda seost"),
            ) +
            act("unlink/" + i, u("forget")) +
            "</div>",
        )
        .join("");
  }
  if (tab === "sources") {
    b +=
      "<p>" +
      tx(
        "A repeated phrase still has one origin. A dotted line is a possible meeting.|У повторённой фразы один источник. Пунктир означает возможную встречу.|Korduval ütlusel on üks algallikas. Punktiir tähistab võimalikku kohtumist.",
      ) +
      "</p>";
    if (has(s, "voice")) {
      const f = s.facts.find((e) => e.id === "voice")!;
      b +=
        '<article class="paper"><div class="overline">' +
        tx(records.voice[0]) +
        "</div><p>“" +
        tx(confession) +
        "”</p></article><p>" +
        tx("Oren|Орен|Oren") +
        " → " +
        tx("Physician|Лекарь|Arst") +
        "</p>";
      if (f.witness.includes(0)) b +=
          "<p>" + tx("Oren|Орен|Oren") + " → " + personName(0) + "</p>";
      if (s.flags.register === "share")
        b +=
          "<p>" + tx("Physician|Лекарь|Arst") + " → " + personName(0) + "</p>";
      if (s.flags.toldTomas)
        b +=
          "<p>" + tx("Physician|Лекарь|Arst") + " → " + personName(2) + "</p>";
      if (s.flags.sawPrayers || s.flags.traced === "ivo")
        b +=
          "<p>" +
          personName(0) +
          (s.flags.sawPrayers ? " → " : " ··· ") +
          personName(4) +
          "</p>";
      if (s.flags.sawArchive || s.flags.traced === "ivo")
        b += "<p>" + personName(4) + " → " + personName(2) + "</p>";
    } else b += '<p class="empty">—</p>';
  }
  if (tab === "notes")
    b +=
      '<textarea class="journalnote" maxlength="6000" id="notes" placeholder="' +
      u("write") +
      '">' +
      esc(s.notes) +
      '</textarea><div class="actions">' +
      act("notesave", u("save"), true) +
      "</div>";
  if (tab === "transcript") {
    const clues = cluesHeard(s);
    if (clues.length)
      b +=
        '<div class="overline">' +
        tx("Clues heard|Услышанные улики|Kuuldud juhtlõngad") +
        "</div>" +
        clues
          .slice()
          .reverse()
          .map(
            ([p, l]) =>
              '<div class="inset clue"><small>' +
              esc(personName(p)) +
              "</small><p>" +
              tx(l) +
              "</p></div>",
          )
          .join("") +
        '<div class="overline">' +
        tx("Everything said|Всё сказанное|Kõik öeldu") +
        "</div>";
  }
  if (tab === "transcript")
    b += s.log.length
      ? s.log
          .slice()
          .reverse()
          .map(
            (l) =>
              '<div class="inset"><small>' +
              esc(personName(l.p)) +
              " · " +
              tm(l.t) +
              "</small><p>" +
              tx(l.l) +
              "</p></div>",
          )
          .join("")
      : '<p class="empty">' +
        tx(
          "No conversations recorded yet.|Бесед пока не записано.|Vestlusi pole veel kirjas.",
        ) +
        "</p>";
  if (tab === "album")
    b += s.sketches.length
      ? s.sketches
          .map(
            (v) =>
              '<div class="paper">' +
              (s.images[v]
                ? '<img class="sketchimage" src="' +
                  esc(s.images[v]) +
                  '" alt="' +
                  name(v.split("/")[0]) +
                  '">'
                : sketchArt(v.split("/")[0])) +
              "<h3>" +
              name(v.split("/")[0]) +
              "</h3><small>" +
              u("day") +
              " " +
              esc(v.split("/")[1]) +
              "</small></div>",
          )
          .join("")
      : '<p class="empty">' +
        tx(
          "Your sketch leaves are still blank.|Листы для рисунков пока чисты.|Sinu visandilehed on veel tühjad.",
        ) +
        "</p>";
  if (
    tab === "cases" &&
    s.offers.some((o) => ["open", "offered"].includes(o.status))
  )
    b += row(
      "consult",
      tx("Ask the messenger|Спросить у посыльного|Küsi käskjalalt"),
      "talk",
    );
  if (tab === "cases")
    b += s.offers.length
      ? s.offers
          .slice()
          .reverse()
          .map((o) =>
            row(
              "case/" + o.id,
              tx(patterns[o.p].name),
              "feather",
              tx(caseStatus(o.status)),
            ),
          )
          .join("")
      : '<p class="empty">' +
        tx(
          "No invitations have arrived.|Приглашений пока нет.|Kutseid pole veel saabunud.",
        ) +
        "</p>";
  return p(u("journal"), b, true);
}
function sketchArt(p: string) {
  const i = town.findIndex((q) => q.id === p);
  let paths = "";
  for (let j = 0; j < 12; j++) {
    const x = j * 22,
      y = 34 + ((j * 11 + i * 7) % 29),
      h = 15 + ((i + j * 7) % 16);
    paths +=
      '<path d="M' +
      x +
      " 86V" +
      y +
      "l10-" +
      h +
      " 11 " +
      h +
      "v" +
      (86 - y) +
      "M" +
      (x + 2) +
      " " +
      (y + 3) +
      'h16m-12 5v8m7-8v8"/>';
  }
  return (
    '<svg style="width:100%;height:100px;color:#7e674b" viewBox="0 0 263 92" fill="none" stroke="currentColor" stroke-width="1">' +
    paths +
    "</svg>"
  );
}
function sealArt(f: string, id: string) {
  const reverse = f === "reverse",
    edge = f === "edge",
    w = edge ? 18 : 82;
  return (
    '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="metal"><stop stop-color="#b2b4a1"/><stop offset=".7" stop-color="#8d9180"/><stop offset="1" stop-color="#576259"/></radialGradient></defs><g transform="translate(60 60) rotate(-12)"><ellipse rx="' +
    (w / 2 + 3) +
    '" ry="45" fill="#35443d"/><ellipse rx="' +
    w / 2 +
    '" ry="43" fill="url(#metal)" stroke="#b1ae91" stroke-width="2"/>' +
    (edge
      ? '<path d="m-2-32 4 13-4 9 2 22" fill="none" stroke="#424c42"/>'
      : f === "seal"
        ? '<path d="m0-24 19 10-3 22-16 14-16-14-3-22z" fill="#78523a" stroke="#c19d72"/>'
        : reverse
          ? '<path d="m-18-15 9 30m4-33 9 30" stroke="#596457" stroke-width="4"/>'
          : '<g fill="none" stroke="#556051" stroke-width="3"><circle r="23"/><circle r="6"/><path d="M0-23V-6m0 12v17m-23-23h17m12 0h17m-38-16 11 11m9 10 11 10m0-32L5-5m-10 10-11 11"/></g>') +
    "</g></svg>"
  );
}
function recordPanel() {
  const r = records[detail],
    f = s.facts.find((e) => e.id === detail);
  if (!r) return journalPanel();
  const obj = ["tally", "coins", "sealed", "tie"].includes(detail);
  const sideDesc: Record<string, string> = {
    face: r[2],
    reverse:
      detail === "tally"
        ? "Two shallow cuts, side by side.|Две неглубокие насечки рядом.|Kaks madalat sälku kõrvuti."
        : "The reverse catches the last light.|Оборот ловит последний свет.|Tagaküljele langeb viimane valgus.",
    edge: "A worn edge, smooth beneath the thumb.|Кромка гладко стёрта под пальцем.|Pöidla all on serv siledaks kulunud.",
    seal: "The impression is visible in raking light.|Оттиск виден в косом свете.|Külgvalguses on jäljend näha.",
  };
  return p(
    tx(r[1]),
    (obj
      ? '<div class="coinart">' +
        sealArt(face, detail) +
        '</div><div class="tabs">' +
        (["face", "reverse", "edge", "seal"] as const)
          .map((k) => btn("face/" + k, u(k), "", face === k ? "active" : ""))
          .join("") +
        "</div>"
      : "") +
      '<article class="paper"><div class="papermark">' +
      ic(obj ? "coin" : "feather") +
      '</div><div class="overline">' +
      tx(r[0]) +
      "</div><h3>" +
      tx(r[1]) +
      "</h3><p>" +
      (s.flags["ink" + detail]
        ? "<mark>" + tx(obj ? sideDesc[face] : r[2]) + "</mark>"
        : tx(obj ? sideDesc[face] : r[2])) +
      "</p><small>" +
      name(f?.where || s.place) +
      " · " +
      tm(f?.t ?? s.time) +
      "</small></article>" +
      (detail === "voice" || detail === "threadLine"
        ? '<p class="muted">' +
          u("nearby") +
          " · " +
          (f?.witness.length
            ? f.witness.map((n) => personName(n)).join(", ")
            : u("none")) +
          '</p><div class="actions">' +
          act("voiceagain", u("replay")) +
          "</div>"
        : "") +
      '<div class="actions">' +
      act(
        "mark",
        tx(
          s.flags["ink" + detail]
            ? "Remove highlight|Убрать выделение|Eemalda esiletõstmine"
            : "Highlight passage|Выделить отрывок|Tõsta lõik esile",
        ),
      ) +
      act("back", u("close")) +
      "</div>",
  );
}
function caseStatus(s: string) {
  return (
    {
      open: "Open|Открыто|Avatud",
      offered: "New invitation|Новое приглашение|Uus kutse",
      declined: "Declined|Отклонено|Keeldutud",
      private: "Private settlement|Частное соглашение|Erakokkulepe",
      public: "Public hearing|Открытое слушание|Avalik istung",
    } as Record<string, string>
  )[s];
}
function casePanel() {
  const o = s.offers.find((x) => x.id === selectedOffer);
  if (!o) return journalPanel();
  const c = patterns[o.p];
  let b =
    '<div class="overline">' +
    tx(methods[c.method]) +
    "</div><h3>" +
    esc(personName(c.lead)) +
    " · " +
    name(c.place) +
    "</h3><p>" +
    tx(c.question) +
    "</p>";
  if (o.status === "offered")
    b +=
      '<div class="actions">' +
      act("caseact/1", u("accept"), true) +
      act("caseact/0", u("decline")) +
      "</div>";
  if (o.status === "open") {
    b +=
      row(
        s.place === c.place ? "caseact/2" : "route/" + c.place,
        tx(
          "Examine the independent trace|Осмотреть независимый след|Uuri sõltumatut jälge",
        ),
        "eye",
        name(c.place),
      ) +
      row(
        s.place === "hall" ? "caseact/3" : "route/hall",
        tx(
          "Consult the comparison record|Свериться с записью для сравнения|Vaata võrdlusürikut",
        ),
        "book",
        name("hall"),
      );
    if (o.route & 1) b += '<p class="paper">' + tx(c.proof) + "</p>";
    if (o.route & 2) b += '<p class="paper">' + tx(c.alternative) + "</p>";
    if (o.route && !o.proof) b += workbench(o.p);
    if (o.proof)
      b +=
        "<p>" +
        tx(c.cost) +
        '</p><div class="actions">' +
        act("caseact/4", tx(dilemmas[o.p][0])) +
        act("caseact/5", tx(dilemmas[o.p][1])) +
        "</div>";
  } else if (o.status !== "offered")
    b += '<p class="inset">' + tx(caseStatus(o.status)) + "</p>";
  return p(tx(c.name), b);
}
function message(title: string, text: string) {
  confirmTitle = title;
  confirmText = text;
  show("message");
}
function checkpoint() {
  if (game) save("checkpoint", s);
}
function context() {
  if (!s.inside && world?.doorRange() && sites.some((p) => p.id === s.place)) {
    enter();
    return;
  }
  show("context");
}
function enter(knocked = false) {
  if (!accessible(s, s.place)) {
    if (!knocked && !settings.offline) {
      void knock();
      return;
    }
    message(
      name(),
      tx(
        "The household has turned the key. Come between 07:00 and 20:00.|Хозяева заперли дверь. Приходи с 07:00 до 20:00.|Pere on ukse lukustanud. Tule kella 07.00 ja 20.00 vahel.",
      ),
    );
    return;
  }
  dispatch({ k: "travel", v: s.place, n: 1 });
  sound.door();
  resetScreen("context");
}
/** A locked home: in live play the household decides whether to open. */
async function knock() {
  const token = session,
    place = s.place,
    owner = sites.find((b) => b.id === place)?.owner ?? -1;
  if (owner < 0) return enter(true);
  const r = await decide(
    (op, data, signal) => live(op, data, signal),
    "household.door",
    s,
    { speaker: owner, listeners: listenersOf(s), offline: false },
    eventIdFor("household.door", s),
  );
  if (token !== session || s.place !== place || s.inside) return;
  if (!r || r.source === "local") return enter(true);
  dispatch(r.action);
  if (r.reaction === "invite") enter(true);
  else message(name(), tx(r.line));
}
/** Player actions that put a yes-or-no question to the person answering. */
const decisionOf: Record<string, string> = {
  open: "eda.open",
  favour: "eda.favour",
  bluff: "eda.bluff",
  pay: "eda.pay",
  introduction: "anu.intro",
  discreet: "marta.entry",
  share: "marta.entry",
  direct: "tomas.challenge",
  source: "tomas.challenge",
  accuse: "tomas.challenge",
};
/** Points where the answer is the whole outcome; for the rest the action follows. */
const decisionOnly = new Set(["eda.open", "eda.favour", "eda.bluff", "eda.pay", "anu.intro"]);
/**
 * In live play Jev answers the point from banded state. Offline, on failure,
 * or when only one answer is legal, the action runs exactly as authored.
 */
async function decideAt(point: string, k: string) {
  const token = session,
    uid = s.uid,
    seq = s.seq;
  const r = await decide(
    (op, data, signal) => live(op, data, signal),
    point,
    s,
    { speaker: s.dialogue, listeners: listenersOf(s), offline: false },
    eventIdFor(point, s),
  );
  if (token !== session || uid !== s.uid || seq !== s.seq) return;
  if (!r || r.source === "local") {
    runAction(k, true);
    return;
  }
  dispatch(r.action);
  dialogLine = r.line;
  dispatch({ k: "reply", v: r.line });
  paint();
  if (r.voice) void speech(r.voice);
  if (!decisionOnly.has(point)) runAction(k, true);
}
function runAction(k: string, decided = false) {
  if (!available(s).includes(k)) return;
  const point = decisionOf[k];
  if (point && !decided && !settings.offline) {
    void decideAt(point, k);
    return;
  }
  const stage = ["orenB", "orenH"].includes(k)
    ? "oren"
    : ["feesP", "feesQ"].includes(k)
      ? "fees"
      : k === "synthesis"
        ? "memory"
        : "";
  if (stage && !s.flags["argument" + stage]) {
    hearingAction = k;
    argumentKeys = [];
    show("finding");
    return;
  }
  const before = s;
  const ap = () => {
    if (s.uid !== before.uid || !available(s).includes(k)) return;
    const major = [
      "accuse",
      "correct",
      "feesP",
      "feesQ",
      "endP",
      "endQ",
      "endS",
      "orenB",
      "orenH",
      "direct",
      "share",
    ];
    if (major.includes(k)) checkpoint();
    dispatch({ k, v: k === "sketch" ? world?.sketch() : undefined });
    sound.cue(k);
    if (k === "trace") {
      show("pane");
      return;
    }
    if (k === "pay" && s.flags.bid === "witness") {
      message(
        actionNameText(k),
        tx(
          "Eda pushes the coins back. “Bring a witness. Then we can speak.”|Эда отодвигает монеты. «Приведи свидетеля. Тогда поговорим».|Eda lükkab mündid tagasi. „Too tunnistaja. Siis räägime.”",
        ),
      );
      return;
    }
    if (k === "bluff" && s.flags.bluff === "accepted") {
      message(
        actionNameText(k),
        tx(
          "Eda glances at the stamped sheet and unlatches the door. “His seal is good until he tells me otherwise.”|Эда смотрит на печать и отодвигает засов. «Печать в силе, пока он сам не скажет иначе».|Eda vaatab pitserit ja tõmbab riivi eest. „Tema pitser kehtib, kuni ta ise teisiti ütleb.”",
        ),
      );
      return;
    }
    if (k === "beat") sound.phrase();
    if (k.startsWith("trade:")) {
      if (["cathedral", "keeper"].includes(s.place)) sound.note(293, 2, 0.15);
      message(actionNameText(k), tx(trades[s.place][1]));
      return;
    }
    if (k === "stones") {
      show("stones");
      return;
    }
    if (["invite", "passage", "millSteps", "innSteps"].includes(k)) {
      stopVoice();
      resetScreen();
      toast(tx(feedback[k] || actionName(k)));
      return;
    }
    if (k === "turn" || k.startsWith("read:")) {
      detail = k === "turn" ? "voice" : k.slice(5);
      face = "face";
      show("record");
      if (detail === "voice" || detail === "threadLine")
        void speech(detail === "voice" ? "oren" : "nele");
      return;
    }
    if (k === "sit" || k === "sitother" || k === "stand") {
      resetScreen();
      return;
    }
    if (k === "search" || feedback[k] || k === "aftermath" || k === "source") {
      const line =
        k === "aftermath"
          ? afterLine()
          : k === "source"
            ? s.flags.traced === "ivo"
              ? "“Ivo told me at the archive counter. You can ask him.”|«Иво сказал мне у стола в архиве. Спроси его».|„Ivo ütles mulle arhiivilaua juures. Küsi temalt.”"
              : "“You said it yourself. Here at the counter.”|«Ты сам сказал. У этого стола».|„Sa ise ütlesid. Siin leti juures.”"
            : feedback[k];
      message(actionNameText(k), tx(line));
      return;
    }
    paint();
    toast(actionNameText(k) + " " + ic("check"));
  };
  const disclosure = ["direct", "share"].includes(k) ? confession : terms[k];
  if (
    disclosure ||
    ["seal", "count", "withdraw", "stones", "discreet", "repay"].includes(k)
  ) {
    const term =
      disclosure ||
      (k === "stones"
        ? "A completed round takes two town minutes. Leaving early is free.|Полная партия займёт две городские минуты. Уйти раньше можно бесплатно.|Lõpuni mängitud mäng võtab kaks linnaminutit. Pooleli jätmine on tasuta."
        : actionName(k));
    ask(
      actionNameText(k),
      "<p>" +
        tx(term) +
        "</p><small>" +
        u("nearby") +
        " · " +
        hears() +
        "</small>" +
        (k === "open"
          ? eventPreview((1440 + 480 - hour(s)) % 1440 || 1440)
          : ""),
      ap,
    );
  } else ap();
}
async function start(v: State) {
  if (busy) return;
  busy = true;
  try {
    if (!release) {
      release = await acquire("auto");
      if (!release) {
        message(
          u("saves"),
          tx(
            "This manuscript is open in another tab. Close that tab to resume here.|Рукопись открыта в другой вкладке. Закрой её, чтобы продолжить здесь.|Käsikiri on avatud teisel vahelehel. Siin jätkamiseks sulge teine vaheleht.",
          ),
        );
        return;
      }
    }
    stopVoice();
    if (!settings.muted) void sound.unlock();
    s = v;
    s.dialogue = -1;
    s.substantive = false;
    game = true;
    stack = [];
    screen = "";
    bookHint = 0;
    clock = 0;
    paint();
    const host = document.querySelector<HTMLElement>(".scene")!;
    if (!world || !world.host.isConnected) {
      try {
        const { World } = await import("./world.ts");
        world = new World(host, s);
        if (new URLSearchParams(location.search).has("debug"))
          Object.assign(window, { veyWorld: world, veyTargets: registry });
        world.onPlace = paintHud;
        glow = new Glow(world.scene);
        world.onStep = () => {
          sound.step(surfaceUnderfoot());
          stepsTaken++;
          passBy();
          if (!movedOnce && stepsTaken > 6) {
            movedOnce = true;
            document.querySelector(".hud .walkhint")?.remove();
          }
        };
        controls(host);
      } catch {
        world = null;
        host.style.background = "url(/art/veynholm.webp) center/cover";
        toast(
          tx(
            "Illustrated navigation active. Explore through the map and location controls.|Включена навигация по иллюстрации. Используй карту и меню места.|Pildipõhine liikumine on aktiivne. Kasuta kaarti ja asukohamenüüd.",
          ),
        );
      }
    } else {
      world.state = s;
      world.sync(true);
    }
    if (s.seq === 0 && innerHeight > innerWidth) s.pitch = 0.2;
    if (world) world.paused = false;
    prefs();
    persist();
    paintHud();
    lastTime = performance.now();
    if (s.seq === 0)
      toast(
        tx(
          matchMedia("(pointer: coarse)").matches
            ? "Leena waits by the gate. Turn to her and tap to talk.|Леена ждёт у ворот. Повернись к ней и коснись её, чтобы поговорить.|Leena ootab väravas. Pööra end tema poole ja puuduta, et rääkida."
            : "Leena waits by the gate. Turn to her and press E to talk.|Леена ждёт у ворот. Повернись к ней и нажми E, чтобы поговорить.|Leena ootab väravas. Pööra end tema poole ja vajuta E, et rääkida.",
        ),
      );
  } finally {
    busy = false;
  }
}
function titleScreen() {
  persist();
  stopVoice();
  if (world) {
    world.paused = true;
    world.dispose();
    world = null;
  }
  release?.();
  release = null;
  game = false;
  resetScreen();
}
let localClips: Promise<
  Record<string, { file: string; text: string; voice: string; model: string }>
> | null = null;
/** Ask once, after the first New game, whether to play with sound. */
function askSound() {
  if (localStorage.getItem("vey.soundAsked") || !settings.muted) return;
  localStorage.setItem("vey.soundAsked", "yes");
  ask(
    tx("Play with sound?|Играть со звуком?|Kas mängida heliga?"),
    tx(
      "Voices, rain and the town. You can change this later in the menu.|Голоса, дождь и звуки города. Это можно изменить позже в меню.|Hääled, vihm ja linn. Seda saab hiljem menüüs muuta.",
    ),
    () => void handle("sound"),
    [
      tx("Yes, with sound|Да, со звуком|Jah, heliga"),
      tx("No, silent|Нет, без звука|Ei, ilma helita"),
    ],
  );
}
/** Why voice is silent right now, in one plain line, or "" when it can play. */
let speechLimit = false;
function voiceReason() {
  if (settings.muted)
    return tx(
      "Voice is silent because sound is off.|Голоса не слышно: звук выключен.|Hääli pole kuulda, sest heli on välja lülitatud.",
    );
  if (hostedStatus && !hostedStatus.signedIn)
    return tx(
      "Voice is silent because you are not signed in. Recorded lines still play.|Голоса не слышно: вход не выполнен. Записанные реплики всё равно звучат.|Hääli pole kuulda, sest sa pole sisse loginud. Salvestatud repliigid kõlavad siiski.",
    );
  if (settings.offline)
    return tx(
      "New voice is off because offline play is on. Recorded lines still play.|Новая озвучка выключена: включён автономный режим. Записанные реплики всё равно звучат.|Uus kõne on väljas, sest võrguühenduseta mäng on sees. Salvestatud repliigid kõlavad siiski.",
    );
  if (speechLimit)
    return tx(
      "Voice is silent because this hour’s speech budget is spent. It returns next hour.|Голоса не слышно: лимит озвучки на этот час исчерпан. Голос вернётся в следующий час.|Hääli pole kuulda, sest selle tunni kõne eelarve on otsas. Hääled on järgmisel tunnil taas kuulda.",
    );
  return "";
}
async function speech(id: string) {
  stopVoice();
  if (settings.muted) return;
  const token = session,
    ctrl = new AbortController();
  lastSpeech = ctrl;
  try {
    localClips ??= fetch("/voices/manifest.json")
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => ({}));
    const clip = (await localClips)[id + "/" + settings.voice];
    const line =
      voiceText(id) ??
      (id === "nele"
        ? secondLine
        : id === "oren"
          ? confession
          : id.startsWith("r")
            ? reactions[id.slice(1)]
            : cast[Number(id.slice(1))]?.line);
    if (
      clip &&
      line &&
      clip.text === tr(line, settings.voice) &&
      /^[a-f0-9]{64}\.mp3$/.test(clip.file)
    ) {
      const r = await fetch("/voices/" + clip.file, { signal: ctrl.signal });
      if (r.ok) {
        const b = await r.blob();
        if (token === session) sound.play(b);
        return;
      }
    }
    if (settings.offline || token !== session) return;
    const resp = await live(
      "speech",
      { line: id, lang: settings.voice },
      ctrl.signal,
    );
    speechLimit = resp.status === 429 || resp.status === 402;
    if (
      resp.ok &&
      resp.headers.get("Content-Type")?.startsWith("audio/") &&
      token === session
    ) {
      const b = await resp.blob();
      if (token === session) sound.play(b);
    }
  } catch {}
}
const hostedGame = ["plague.vitautas.eu", "veynholm-plague.misterbottom.chatgpt.site"].includes(location.hostname);
function hostedStatusText() {
  const h=hostedStatus!;
  const message=!h.configured ? "Live AI is waiting for the host’s OpenRouter key.|Для работы ИИ нужен ключ OpenRouter владельца.|Tehisaru ootab omaniku OpenRouteri võtit."
    : !h.signedIn ? "Sign in to use live dialogue, decisions and speech.|Войди, чтобы пользоваться живыми диалогами, решениями и озвучкой.|Vestluste, otsuste ja kõne jaoks logi sisse."
    : h.paidPlayer === false ? "Live AI is reserved for the owner’s invited players. You are playing the full authored game.|Живой ИИ доступен только игрокам, которых пригласил владелец. Ты играешь в полную авторскую версию.|Tehisaru on ainult omaniku kutsutud mängijatele. Sa mängid mängu täielikku autoriversiooni."
    : settings.offline ? "Offline play selected.|Выбран автономный режим.|Valitud on võrguühenduseta mäng."
    : "Live AI enabled for this player.|Для этого игрока включён ИИ.|Tehisaru on selle mängija jaoks lubatud.";
  return tx(message)+(h.signedIn?" · $"+Number(h.reserved||0).toFixed(4)+" "+tx("reserved|зарезервировано|reserveeritud")+dailyText(h):"");
}
function dailyText(v: { daily?: number; dailyCap?: number }) {
  if (typeof v.dailyCap !== "number") return "";
  return " · " + tx("today|сегодня|täna") + " $" + Number(v.daily || 0).toFixed(4) + " / $" + v.dailyCap.toFixed(2);
}
async function refreshHosted() {
  try {
    const r=await fetch("/api/status",{cache:"no-store",signal:AbortSignal.timeout(8000)});
    const v=await r.json();
    if(v.source!=="hosted"||typeof v.signedIn!=="boolean") return;
    hostedStatus=v;
    settings.offline=!v.live || localStorage.getItem("vey.hostedOffline")==="yes";
    if(screen==="usage") paint();
  } catch { /* The full authored game remains available without a connection. */ }
}
async function live(op: string, data: object, signal?: AbortSignal) {
  const event = crypto.randomUUID();
  const options = {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Veynholm": "play" },
    body: JSON.stringify({ event, ...data }),
    signal: signal ?? AbortSignal.timeout(14000),
  };
  const result = await fetch("/api/" + op, options);
  if(hostedGame) {
    if (op !== "active") {
      lastService = result.ok
        ? "Last request served by OpenRouter.|Последний запрос обработан OpenRouter.|Viimasele päringule vastas OpenRouter."
        : "Last request used the local fallback.|Последний запрос перешёл в автономный режим.|Viimane päring kasutas kohalikku varulahendust.";
    }
    return result;
  }
  if (result.status !== 401) return result;
  const renewed = await fetch("/index.html", {
    cache: "no-store",
    headers: { "X-Veynholm-Session": "renew" },
    signal: options.signal,
  });
  return renewed.ok ? fetch("/api/" + op, options) : result;
}
function askReply(intent: string, typed = "") {
  if (s.dialogue < 0) return;
  const speaker = s.dialogue;
  if (typed) draft = "";
  if (intent === "entry") {
    show("entryask");
    return;
  }
  if (intent === "choices") {
    choices = localChoices(typed, s);
    dialogLine = replyLine("choices", s);
    dispatch({ k: "reply", v: dialogLine });
    paint();
    return;
  }
  choices = null;
  // "Chat a while" stands for the next small-talk question.
  if (intent === "chat") intent = chatKey(speaker, s);
  // Questions from the resident's sheet (buttons or understood typed text).
  const sheetKey =
    /^(work|know[01]|place|rain|dry|wind|evening|weather|refuse|habit|greet|again[01])$|^(fact|person|place|record|entry):/.test(
      intent,
    )
      ? intent
      : "";
  let line: string;
  let clue = false;
  if (sheetKey) {
    // A fact they will not tell yet stays on the list for later.
    const withheld = factWithheld(speaker, sheetKey, s, listenersOf(s));
    clue = sheetKey.startsWith("fact:") && !withheld && !s.flags["asked/" + speaker + "/" + sheetKey];
    line = sheetAnswer(speaker, sheetKey, s, listenersOf(s));
    if (!withheld) dispatch({ k: "asked", v: sheetKey });
    const topic = /^(rain|dry|wind|weather)$/.test(sheetKey)
      ? "weather"
      : sheetKey === "evening"
        ? "hour"
        : sheetKey;
    if (
      !settings.offline &&
      (smallTalkTopics as readonly string[]).includes(topic)
    ) {
      void liveSmallTalk(speaker, topic, sheetKey, typed, line);
      return;
    }
  } else line = replyLine(intent, s);
  dispatch({ k: "reply", v: line });
  dialogLine = line;
  paint();
  if (clue)
    toast(
      tx(
        "Clue noted in your journal, under Conversations.|Улика записана в дневник, раздел «Беседы».|Juhtlõng on päevikus kirjas, jaotises „Vestlused”.",
      ),
    );
  if (sheetKey) {
    const v = answerVoice(speaker, sheetKey);
    if (v && voiceText(v) === line) void speech(v);
  }
  if (intent === "conditional") {
    ask(
      tx("Clarify the offer|Уточнить предложение|Täpsusta pakkumist"),
      tx(
        "Check Tomas’s claim first. No money changes hands. Any later payment needs a separate agreement.|Сначала проверить слова Томаса. Деньги не передаются. Любая оплата — отдельное соглашение.|Kontrolli esmalt Tomase väidet. Raha ei liigu. Hilisem makse vajab eraldi kokkulepet.",
      ),
      () => consequential(),
    );
    return;
  }
  if (["pay", "bluff"].includes(intent) && available(s).includes(intent)) {
    runAction(intent);
    return;
  }
}
/**
 * Small talk in live play: the model may phrase the answer in the resident's
 * own words from facts they may share. The authored line stands on refusal,
 * failure or after 2.5 seconds.
 */
async function liveSmallTalk(
  speaker: number,
  topic: string,
  key: string,
  typed: string,
  authored: string,
) {
  const token = session,
    seq = s.seq,
    names = cast.map((_, id) => personName(id)),
    plan = smallTalkRequest({
      sheet: sheets[speaker],
      s,
      speaker,
      listeners: listenersOf(s),
      lang: settings.lang,
      intent: topic,
      typed,
      authored,
      names,
    }),
    r = await smallTalk(
      (op, data, signal) => live(op, data, signal),
      plan.request,
      authored,
      undefined,
      names,
    );
  if (token !== session || seq !== s.seq || s.dialogue !== speaker) return;
  dispatch({ k: "reply", v: r.line });
  dialogLine = r.line;
  paint();
  if (r.source === "authored") {
    const v = answerVoice(speaker, key);
    if (v && voiceText(v) === r.line) void speech(v);
  }
}
async function consequential() {
  // Eda's answer to a conditional offer is a decision point: Jev picks among
  // the legal reactions when live play is on; the authored rule decides
  // offline, on failure or when only one reaction is legal.
  const token = session,
    uid = s.uid,
    seq = s.seq;
  const r = await decide(
    settings.offline ? null : (op, data, signal) => live(op, data, signal),
    "eda.bluff",
    s,
    { speaker: 1, listeners: listenersOf(s), offline: settings.offline },
    eventIdFor("eda.bluff", s),
  );
  if (
    !r ||
    token !== session ||
    uid !== s.uid ||
    seq !== s.seq ||
    s.dialogue !== 1
  )
    return;
  dispatch(r.action);
  dialogLine = r.line;
  dispatch({ k: "reply", v: r.line });
  paint();
  if (r.voice) void speech(r.voice);
}

async function handle(a: string) {
  const [k, v] = a.split("/"),
    n = Number(v);
  if (k === "back") {
    back();
    return;
  }
  if (k === "yes") {
    const fn = pending;
    pending = () => {};
    back();
    fn();
    return;
  }
  if (k === "sceneseen") {
    dispatch({ k: "scene", v });
    resetScreen();
    return;
  }
  if (k === "showentry") {
    const r = records[v],
      speaker = s.dialogue,
      ears = listenersOf(s).filter((n) => n !== speaker);
    if (!r || speaker < 0) return;
    ask(
      tx("Show this entry?|Показать эту запись?|Kas näidata seda sissekannet?"),
      '<div class="paper"><div class="overline">' +
        tx(r[0]) +
        "</div><p><b>" +
        tx(r[1]) +
        "</b></p><p>" +
        tx(r[2]) +
        '</p></div><p class="muted">' +
        tx("Shown to|Кому показать|Kellele näidata") +
        ": " +
        esc(personName(speaker)) +
        (ears.length
          ? " · " +
            tx("Also in earshot|Также слышат|Kuulevad ka") +
            ": " +
            ears.map((n) => esc(personName(n))).join(", ")
          : " · " + tx("No one else in earshot|Больше никто не слышит|Keegi teine ei kuule")) +
        "</p>",
      () => {
        back();
        askReply("entry:" + v);
      },
    );
    return;
  }
  if (k === "copyfps") {
    try {
      await navigator.clipboard.writeText(speedReport());
      toast(tx("Copied|Скопировано|Kopeeritud"));
    } catch {
      ask(tx("Copy result|Скопировать результат|Kopeeri tulemus"), esc(speedReport()).replace(/\n/g, "<br>"), () => {});
    }
    return;
  }
  if (k === "sound") {
    settings.muted = !settings.muted;
    prefs();
    if (!settings.muted) {
      await sound.unlock();
      sound.note(196, 1, 0.08);
      if (!game) sound.phrase();
    }
    paint();
    return;
  }
  if (k === "new") {
    const fn = () => {
      void start(fresh(crypto.getRandomValues(new Uint32Array(1))[0])).then(
        askSound,
      );
    };
    if (load("auto"))
      ask(
        u("new"),
        tx(
          "Replace the current autosave? Manual manuscripts stay in Saved games.|Заменить текущее автосохранение? Рукописи, сохранённые вручную, останутся в «Сохранениях».|Kas asendada praegune automaatsalvestus? Käsitsi salvestatud käsikirjad on salvestuste all.",
        ),
        fn,
      );
    else fn();
    return;
  }
  if (k === "continue") {
    const v = load("auto");
    if (v) await start(v);
    else {
      show("saves");
      toast(
        tx(
          "Begin a new game to create your first manuscript.|Начни новую игру, чтобы создать первую рукопись.|Esimese käsikirja loomiseks alusta uut mängu.",
        ),
      );
    }
    return;
  }
  if (k === "load") {
    const slot = load(v);
    if (slot) {
      const fn = () => void start(slot);
      if (game)
        ask(
          u("load"),
          tx(
            "Replace the active autosave with this manuscript?|Заменить текущее автосохранение этой рукописью?|Kas asendada praegune automaatsalvestus selle käsikirjaga?",
          ),
          fn,
        );
      else await start(slot);
    }
    return;
  }
  if (k === "save") {
    const fn = () => {
      save(v, s);
      paint();
      toast(u("saved"));
    };
    if (load(v))
      ask(
        u("save"),
        tx(
          "Overwrite this manuscript?|Перезаписать рукопись?|Kas kirjutada see käsikiri üle?",
        ),
        fn,
      );
    else fn();
    return;
  }
  if (k === "export") {
    const data = load(v);
    if (!data) return;
    const url = URL.createObjectURL(
        new Blob([JSON.stringify(data)], { type: "application/json" }),
      ),
      l = document.createElement("a");
    l.href = url;
    l.download = "Veynholm-" + v + ".json";
    l.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    return;
  }
  if (k === "import") {
    document.querySelector<HTMLInputElement>("#importfile")?.click();
    return;
  }
  if (
    [
      "access",
      "controls",
      "settings",
      "language",
      "saves",
      "pause",
      "map",
      "journal",
      "time",
      "context",
      "usage",
    ].includes(k)
  ) {
    if (k === "context") {
      context();
      return;
    }
    show(k);
    if (k === "usage" && hostedGame) { await refreshHosted(); return; }
    if (k === "usage") {
      try {
        const r = await fetch("/api/status", { credentials: "same-origin" }),
          v = await r.json();
        usageText =
          tx(
            v.live
              ? "Private gateway ready|Частный шлюз готов|Privaatne lüüs valmis"
              : "Authored offline dialogue|Авторские автономные реплики|Autori kirjutatud repliigid",
          ) +
          " · $" +
          Number(v.reserved || 0).toFixed(4) +
          " " +
          tx("reserved|зарезервировано|reserveeritud") +
          dailyText(v);
        if (screen === "usage") paint();
      } catch {}
    }
    return;
  }
  if (k === "home") {
    titleScreen();
    return;
  }
  if (k === "resume") {
    resetScreen();
    return;
  }
  if (k === "route") {
    selectedSite = v;
    show("route");
    return;
  }
  if (k === "walk") {
    if (!canTravel(v)) return;
    dispatch({ k: "wait", n: walkCost(v) });
    dispatch({ k: "travel", v });
    stopVoice();
    resetScreen("context");
    return;
  }
  if (k === "enter") {
    enter();
    return;
  }
  if (k === "exit") {
    dispatch({ k: "travel", v: s.place });
    resetScreen();
    return;
  }
  if (k === "do") {
    runAction(a.slice(3));
    return;
  }
  if (k === "wait") {
    ask(
      u("time"),
      "<p>" +
        tm() +
        " → " +
        tm(s.time + n) +
        " · " +
        n +
        " " +
        minutesWord(n) +
        "</p>" +
        eventPreview(n),
      () => {
        dispatch({ k: "wait", n });
        resetScreen();
        toast(u("day") + " " + day(s) + " · " + tm());
      },
    );
    return;
  }
  if (k === "traceloop") {
    mistPane(true);
    return;
  }
  if (k === "evidencearg") {
    argumentKeys = [v];
    paint();
    return;
  }
  if (k === "argue") {
    const stage =
      hearingAction === "synthesis"
        ? "memory"
        : hearingAction.startsWith("fees")
          ? "fees"
          : "oren";
    if (!dispatch({ k: "finding", v: stage, n: Number(v) })) {
      toast(
        tx(
          "That theory leaves the dated record unexplained.|Эта версия не объясняет датированную запись.|See teooria ei selgita kuupäevaga kannet.",
        ),
      );
      return;
    }
    back();
    runAction(hearingAction);
    return;
  }
  if (k === "record") {
    detail = v;
    face = "face";
    show("record");
    return;
  }
  if (k === "face") {
    face = v;
    paint();
    return;
  }
  if (k === "voiceagain") {
    void speech(detail === "threadLine" ? "nele" : "oren");
    toast(tx(detail === "threadLine" ? secondLine : confession));
    return;
  }
  if (k === "hint") {
    bookHint = Math.min(3, bookHint + 1);
    paint();
    return;
  }
  if (k === "tab") {
    tab = v;
    paint();
    return;
  }
  if (k === "link") {
    const val = (id: string) =>
      document.querySelector<HTMLSelectElement>("#" + id)!.value;
    const name = document
      .querySelector<HTMLInputElement>("#theoryname")!
      .value.trim();
    if (!name) {
      toast(
        tx(
          "Give the theory a name first.|Сначала дай версии название.|Anna teooriale kõigepealt nimi.",
        ),
      );
      return;
    }
    const kind = val("rel");
    if (
      dispatch({
        k: "link",
        v: val("pinA") + "/" + val("pinB") + "/" + kind,
      })
    ) {
      const i = s.links.findIndex(
        (l) => l.a === val("pinA") && l.b === val("pinB") && l.kind === kind,
      );
      dispatch({ k: "nametheory", n: i, v: name });
      paint();
    }
    else
      toast(
        tx(
          "Choose two different entries.|Выбери две разные записи.|Vali kaks eri sissekannet.",
        ),
      );
    return;
  }
  if (k === "nametheory") {
    const el = document.querySelector<HTMLInputElement>("#tname" + n);
    if (el && dispatch({ k: "nametheory", n, v: el.value })) {
      toast(u("saved"));
      paint();
    }
    return;
  }
  if (k === "editlink") {
    const l = s.links[n],
      types = ["supports", "conflicts", "may"];
    dispatch({ k: "relation", n, v: types[(types.indexOf(l.kind) + 1) % 3] });
    paint();
    return;
  }
  if (k === "mark") {
    dispatch({ k: "highlight", v: detail });
    paint();
    return;
  }
  if (k === "unlink") {
    dispatch({ k: "unlink", n });
    paint();
    return;
  }
  if (k === "notesave") {
    dispatch({
      k: "notes",
      v: document.querySelector<HTMLTextAreaElement>("#notes")!.value,
    });
    toast(u("saved"));
    return;
  }
  if (k === "asktheory") {
    selectedTheory = n;
    const l = s.links[n],
      people = residents(s);
    message(
      u("pins"),
      "<p>" +
        tx(records[l.a][2]) +
        "</p><p>" +
        tx(records[l.b][2]) +
        "</p><small>" +
        u("nearby") +
        " · " +
        hears() +
        "</small>" +
        people
          .map((c) => row("sharetheory/" + c.id, esc(personName(c.id)), "talk"))
          .join(""),
    );
    return;
  }
  if (k === "sharetheory") {
    const l = s.links[selectedTheory];
    ask(
      u("confirmtitle"),
      tx(records[l.a][2]) +
        "<br>" +
        tx(records[l.b][2]) +
        "<br>" +
        u("nearby") +
        " · " +
        hears() +
        (residents(s).length <= 1 ||
        (s.flags.privacy === s.place && s.inside)
          ? "<br>" +
            tx(
              "A private question costs two town minutes.|Разговор наедине займёт две городские минуты.|Omaette küsimine võtab kaks linnaminutit.",
            )
          : ""),
      () => {
        if (!dispatch({ k: "talk", n })) return;
        if (!dispatch({ k: "asktheory", n: selectedTheory, v: String(n) })) {
          dialogLine =
            "“Not with others listening. Close the door, and ask me again.”|«Не при чужих ушах. Закрой дверь и спроси снова».|„Mitte teiste kuuldes. Sulge uks ja küsi uuesti.”";
          show("dialog");
          return;
        }
        const r = s.links[selectedTheory].replies!.at(-1)!;
        dialogLine = r.l;
        dispatch({ k: "reply", v: dialogLine });
        show("dialog");
      },
    );
    return;
  }
  if (k === "talk") {
    if (dispatch({ k: "talk", n })) {
      draft = "";
      dialogLine = greeting(n, s);
      choices = null;
      show("dialog");
      const v = greetingVoice(n, s.people["met" + n] || 1);
      if (v) void speech(v);
    }
    return;
  }
  if (k === "privacy") {
    dispatch({ k: "privacy" });
    paint();
    return;
  }
  if (k === "reply") {
    askReply(v);
    return;
  }
  if (k === "replay") {
    const line = dialogLine || cast[s.dialogue].line;
    if (line === cast[s.dialogue].line) void speech("p" + s.dialogue);
    else if (Object.values(reactions).includes(line))
      void speech(
        "r" + Object.keys(reactions).find((k) => reactions[k] === line),
      );
    else stopVoice();
    toast(tx(line));
    return;
  }
  if (k === "stone") {
    dispatch({ k: "stone", n });
    sound.note(520, 0.08, 0.04);
    paint();
    return;
  }
  if (k === "rematch") {
    dispatch({ k: "stones" });
    paint();
    return;
  }
  if (k === "consult") {
    const offered = s.offers.filter((o) =>
      ["open", "offered"].includes(o.status),
    );
    if (!offered.length) return;
    const token = session,
      uid = s.uid;
    let focus = offered.find((o) => o.id === s.flags.caseFocus) || offered[0];
    if (!settings.offline && offered.length > 1 && !s.flags.caseFocus) {
      try {
        const r = await live("dialogue", {
          intent: "director",
          lang: settings.lang,
          eligible: offered.map((o) => o.p),
        });
        const result = await r.json();
        focus = offered.find((o) => o.p === result.index) || focus;
      } catch {}
    }
    if (token !== session || uid !== s.uid) return;
    dispatch({ k: "focuscase", v: focus.id });
    selectedOffer = focus.id;
    answer = [];
    show("case");
    return;
  }
  if (k === "case") {
    selectedOffer = v;
    answer = [];
    sightTarget = 1;
    sightRaised = false;
    show("case");
    return;
  }
  if (k === "caseact") {
    const f = () => {
      dispatch({ k: "case", v: selectedOffer, n });
      paint();
    };
    if (n === 4 || n === 5) {
      const o = s.offers.find((x) => x.id === selectedOffer)!;
      ask(
        tx(caseStatus(n === 4 ? "private" : "public")),
        tx(patterns[o.p].cost),
        f,
      );
    } else f();
    return;
  }
  if (k === "piece") {
    const o = s.offers.find((x) => x.id === selectedOffer);
    if (!o) return;
    const method = patterns[o.p].method;
    if ([1, 3, 5].includes(method)) answer = [n];
    else if (method === 2 && answer.includes(n))
      answer = answer.filter((x) => x !== n);
    else if (!answer.includes(n)) answer.push(n);
    paint();
    return;
  }
  if (k === "order") {
    const i = answer.indexOf(n);
    if (i >= 0) {
      answer.splice(i, 1);
      answer.splice(i === 0 ? answer.length : i - 1, 0, n);
      paint();
    }
    return;
  }
  if (k === "sight") {
    sightTarget = n;
    answer = [n];
    paint();
    return;
  }
  if (k === "liftcloth") {
    sightRaised = !sightRaised;
    paint();
    return;
  }
  if (k === "explainword") {
    const o = s.offers.find((x) => x.id === selectedOffer),
      el = document.querySelector<HTMLInputElement>("#wordanswer");
    if (o && el) {
      const v = wordAnswer(o.p, el.value);
      if (v >= 0) {
        answer = [v];
        paint();
      } else
        toast(
          tx(
            "Choose the passage closest to your meaning.|Выбери отрывок, который ближе по смыслу.|Vali tähenduselt lähim lõik.",
          ),
        );
    }
    return;
  }
  if (k === "resetpieces") {
    answer = [];
    paint();
    return;
  }
  if (k === "deduce") {
    if (
      dispatch({
        k: "deduce",
        v:
          selectedOffer +
          ":" +
          normalizedAnswer(
            s.offers.find((o) => o.id === selectedOffer)!.p,
            answer,
          ).join(","),
      })
    )
      paint();
    else
      toast(
        tx(
          "The evidence does not fit that reconstruction.|Улики не сходятся с этой версией.|Tõendid ei sobi selle lahendusega.",
        ),
      );
    return;
  }
}
app.addEventListener("click", (e) => {
  const target = (e.target as Element).closest<HTMLElement>("[data-a]");
  if (!target || busy) return;
  void handle(target.dataset.a!);
});
app.addEventListener("submit", (e) => {
  if ((e.target as Element).id === "sayform") {
    e.preventDefault();
    const input = document.querySelector<HTMLInputElement>("#draft")!;
    if (input.value.trim()) askReply(localIntent(input.value, s), input.value);
  }
});
app.addEventListener("change", async (e) => {
  const el = e.target as HTMLInputElement;
  if (el.id === "importfile") {
    const file = el.files?.[0];
    if (!file) return;
    try {
      if (file.size > 1500000) throw Error();
      const v = parseSave(await file.text());
      ask(
        u("import"),
        tx(
          "Restore this manuscript as your active autosave?|Восстановить рукопись как текущее автосохранение?|Kas taastada see käsikiri aktiivseks automaatsalvestuseks?",
        ),
        () => void start(v),
      );
    } catch {
      toast(
        tx(
          "Invalid manuscript. Your saves are intact.|Неверная рукопись. Сохранения целы.|Vigane käsikiri. Salvestused on alles.",
        ),
      );
    }
    return;
  }
  const k = el.dataset.pref;
  if (!k) return;
  if (k==="offline" && hostedGame) {
    localStorage.setItem("vey.hostedOffline",el.checked?"yes":"no");
    if (!hostedStatus?.live) el.checked=true;
  }
  rememberDraft();
  Object.assign(settings, {
    [k]:
      el.type === "checkbox"
        ? el.checked
        : el.type === "range"
          ? Number(el.value)
          : el.value,
  });
  prefs();
  paint();
});
function joystick() {
  const j = document.querySelector<HTMLElement>(".joystick");
  if (!j || !world) return;
  let id = -1;
  const update = (e: PointerEvent) => {
    if (e.pointerId !== id || !world) return;
    const r = j.getBoundingClientRect(),
      x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 40)),
      y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / 40));
    world.move = { x, z: -y };
    j.firstElementChild?.setAttribute(
      "style",
      "transform:translate(" + x * 24 + "px," + y * 24 + "px)",
    );
  };
  j.onpointerdown = (e) => {
    id = e.pointerId;
    j.setPointerCapture(id);
    update(e);
  };
  j.onpointermove = update;
  j.onpointerup = j.onpointercancel = () => {
    id = -1;
    if (world) world.move = { x: 0, z: 0 };
    j.firstElementChild?.removeAttribute("style");
  };
}
function controls(host: HTMLElement) {
  let drag = -1,
    x = 0,
    y = 0,
    downX = 0,
    downY = 0,
    downAt = 0;
  host.addEventListener("pointerdown", (e) => {
    if (screen) return;
    drag = e.pointerId;
    x = downX = e.clientX;
    y = downY = e.clientY;
    downAt = performance.now();
    host.setPointerCapture(drag);
  });
  host.addEventListener("pointermove", (e) => {
    if (e.pointerId !== drag || screen || document.pointerLockElement) return;
    world?.look(e.clientX - x, e.clientY - y);
    x = e.clientX;
    y = e.clientY;
  });
  host.addEventListener("pointerup", (e) => {
    const was = drag;
    drag = -1;
    if (
      was !== e.pointerId ||
      screen ||
      !world ||
      document.pointerLockElement ||
      performance.now() - downAt > 350 ||
      Math.hypot(e.clientX - downX, e.clientY - downY) > 10
    )
      return;
    // A short tap: act on whatever is under the finger.
    const r = host.getBoundingClientRect(),
      hit = pick(
        world,
        ((e.clientX - r.left) / r.width) * 2 - 1,
        -((e.clientY - r.top) / r.height) * 2 + 1,
      );
    if (hit) actOn(hit);
  });
  host.addEventListener("pointercancel", () => (drag = -1));
  host.addEventListener("dblclick", () => {
    if (!screen) host.requestPointerLock?.()?.catch(() => {});
  });
}
document.addEventListener("mousemove", (e) => {
  if (document.pointerLockElement && !screen)
    world?.look(e.movementX, e.movementY);
});
window.addEventListener("keydown", (e) => {
  const input =
    e.target instanceof HTMLInputElement ||
    e.target instanceof HTMLTextAreaElement ||
    e.target instanceof HTMLSelectElement;
  if (e.key === "Escape") {
    e.preventDefault();
    if (screen) back();
    else if (game) show("pause");
    return;
  }
  if (input) return;
  if (screen && e.key === "Tab") {
    const focus = Array.from(
        document.querySelectorAll<HTMLElement>(
          ".layer button,.layer input:not(.hidden),.layer textarea,.layer select",
        ),
      ).filter((e) => e.offsetParent !== null),
      first = focus[0],
      last = focus.at(-1);
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
    return;
  }
  if (screen === "dialog") {
    if (["1", "2", "3"].includes(e.key))
      {
        const q = (
          choices ?? suggestions(s.dialogue, s, askedKeys(s.dialogue, s))
        )[Number(e.key) - 1];
        if (q) askReply(q.key);
      }
    if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) {
      e.preventDefault();
      document.querySelector<HTMLInputElement>("#draft")?.focus();
    }
    return;
  }
  if (!game || screen || e.repeat) return;
  if (
    [
      "KeyW",
      "KeyS",
      "KeyA",
      "KeyD",
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
    ].includes(e.code)
  ) {
    e.preventDefault();
    world?.keys.add(e.code);
  }
  if (e.code === "KeyE") actOn(aimed);
  if (e.code === "KeyJ") show("journal");
  if (e.code === "KeyM") show("map");
});
window.addEventListener("keyup", (e) => world?.keys.delete(e.code));
window.addEventListener("blur", () => {
  world?.keys.clear();
  if (world) world.move = { x: 0, z: 0 };
  persist();
});
document.addEventListener("visibilitychange", () => {
  lastTime = performance.now();
  if (document.hidden) {
    persist();
    stopVoice();
    void sound.ctx?.suspend();
  } else if (!settings.muted) void sound.ctx?.resume();
});
window.addEventListener("pagehide", () => persist());
history.replaceState({ veyBase: true }, "");
history.pushState({ veyScreen: true }, "");
window.addEventListener("popstate", () => {
  if (screen) back();
  else if (game) show("pause");
  history.pushState({ veyScreen: true }, "");
});
/** Frame times of the last ten seconds, for the speed readout. */
const frameTimes: [number, number][] = [];
/** ?perf in the address shows the readout without changing settings. */
const perfParam = new URLSearchParams(location.search).has("perf");
let speedShown = 0;
function speed() {
  const end = frameTimes.length ? frameTimes[frameTimes.length - 1][0] : 0,
    span = end - (frameTimes[0]?.[0] ?? end),
    ms = frameTimes.map((f) => f[1]).sort((a, b) => a - b),
    at = (q: number) => ms[Math.min(ms.length - 1, Math.floor(ms.length * q))] || 0,
    p95 = at(0.95),
    fps = span > 0 ? ((frameTimes.length - 1) * 1000) / span : 0;
  return { fps, p95, median: at(0.5), p99: at(0.99), max: ms[ms.length - 1] || 0, seconds: span / 1000 };
}
/** Draw calls, triangles and residents per level of detail, from the world. */
function sceneStats() {
  return world && game ? world.stats() : null;
}
function speedLine() {
  const v = speed(),
    ms = tr("ms|мс|ms", settings.lang),
    st = sceneStats();
  let line =
    Math.round(v.fps) +
    " " +
    tr("fps|к/с|k/s", settings.lang) +
    " · " +
    tr("frame|кадр|kaader", settings.lang) +
    " " +
    v.median.toFixed(1) +
    " / p95 " +
    v.p95.toFixed(1) +
    " / p99 " +
    v.p99.toFixed(1) +
    " " +
    ms;
  if (st)
    line +=
      "\n" +
      tr("draws|вызовы|joonistusi", settings.lang) +
      " " +
      st.calls +
      " · " +
      tr("triangles|треуг.|kolmnurki", settings.lang) +
      " " +
      Math.round(st.triangles / 1000) +
      "k\n" +
      tr("residents|жители|elanikke", settings.lang) +
      " " +
      st.visible +
      " · LOD " +
      st.lods.join("/");
  return line;
}
function speedReport() {
  const v = speed();
  return [
    "Veynholm speed",
    "fps " + v.fps.toFixed(1),
    "frame ms median " + v.median.toFixed(1),
    "p95 frame ms " + v.p95.toFixed(1),
    "p99 frame ms " + v.p99.toFixed(1),
    "max frame ms " + v.max.toFixed(1),
    ...((st) => (st ? [
      "draw calls " + st.calls,
      "triangles drawn " + st.triangles,
      "visible residents " + st.visible,
      "residents per LOD 0/1/2/3 " + st.lods.join("/"),
      "resident triangles " + st.figureTris,
      "render pixel ratio " + st.pixelRatio.toFixed(2),
    ] : []))(sceneStats()),
    "sample s " + v.seconds.toFixed(1),
    "screen " + innerWidth + "x" + innerHeight,
    "pixel ratio " + devicePixelRatio,
    "graphics " + (settings.low ? "low" : settings.detail) + " · resolution " + (world ? world.resolution.toFixed(2) : "?") + "x",
    "place " + (s.inside ? "inside" : "outside"),
  ].join("\n");
}
function trackSpeed(now: number, step: number) {
  frameTimes.push([now, step]);
  while (frameTimes.length && now - frameTimes[0][0] > 10000) frameTimes.shift();
  let el = document.getElementById("fps");
  if (!settings.fps && !perfParam) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement("div");
    el.id = "fps";
    el.setAttribute("aria-hidden", "true");
    document.body.append(el);
  }
  if (now - speedShown > 500) {
    speedShown = now;
    el.textContent = speedLine();
  }
}
function frame(now: number) {
  const dt = Math.max(0, Math.min(1, (now - lastTime) / 1000));
  trackSpeed(now, now - lastTime);
  lastTime = now;
  if (game && !document.hidden && !screen) {
    clock += dt;
    saveTick += dt;
    const prev = Math.floor(s.time);
    advance(s, dt * 0.1);
    if (world) {
      world.state = s;
      world.paused = false;
      world.draw(Math.min(dt, 0.12));
      const now = pick(world);
      if (!same(now, aimed)) {
        if (aimed?.kind === "person") world.setAimed(aimed.id, false);
        if (now?.kind === "person") world.setAimed(now.id, true);
        aimed = now;
        const label = document.querySelector(".hud .aimlabel");
        if (label) label.innerHTML = aimLabel(aimed);
      }
      glow?.show(aimed?.kind === "person" ? null : aimed, world.camera.position);
    }
    sound.scene(s.time, s.x, s.z, s.inside, s.weather === "rain");
    const label = document.querySelector(".hudplace");
    if (label) {
      const now = name();
      if (label.innerHTML !== now) label.innerHTML = now;
    }
    if (Math.floor(s.time) !== prev) {
      const sc = sceneAt(s);
      if (sc && sc.place === s.place && sc.inside === !!s.inside && !screen) {
        show("scene");
        const v = sc.lines.find((l) => l.voice)?.voice;
        if (v) void speech(v);
      }
      const h = document.querySelector(".hudtime");
      if (h)
        h.textContent =
          tr(ui.day, settings.lang) +
          " " +
          day(s) +
          " · " +
          tm() +
          " · " +
          tr(ui[s.weather as "rain"], settings.lang);
      if (settings.captions && Math.floor(s.time) % 10 === 0) {
        const el = document.createElement("div");
        el.className = "caption";
        // Caption what is really playing (audio.ts scene()).
        const h = hour(s),
          rain = s.weather === "rain";
        el.textContent = tr(
          Math.floor(s.time) % 60 === 0
            ? "Cathedral bell|Соборный колокол|Toomkiriku kell"
            : s.place === "market" && h > 1047 && h < 1095
              ? "Fiddle under the arcade|Скрипка под аркадой|Viiul kaaristu all"
              : s.place === "bridge" && h < 1095
                ? "Wheel to the west|Колесо на западе|Ratas läänes"
                : rain && s.inside
                  ? "Rain on the roof|Дождь по крыше|Vihm katusel"
                  : rain && s.place === "market"
                    ? "Rain on the awnings|Дождь по навесам|Vihm varikatustel"
                    : rain
                      ? "Rain on tiles|Дождь по черепице|Vihm katusekividel"
                      : s.inside
                        ? "Boards creak|Скрипят доски|Lauad kriuksuvad"
                        : "Wind in the lanes|Ветер в переулках|Tuul tänavatel",
          settings.lang,
        );
        document.querySelector(".hud")?.append(el);
        clearTimeout(tipTimer);
        tipTimer = window.setTimeout(() => el.remove(), 3000);
      }
    }
    if (saveTick >= 5) {
      saveTick = 0;
      persist();
      if (!settings.offline && Math.floor(clock / 15) !== s.cursor) {
        s.cursor = Math.floor(clock / 15);
        void live("active", {}).catch(() => {});
      }
    }
  } else if (
    game &&
    world &&
    world.last !== (s.flags.tunnel ? "tunnel" : s.inside ? s.place : "outside")
  )
    world.draw(0);
  requestAnimationFrame(frame);
}
prefs();
paint();
if (hostedGame) void refreshHosted();
requestAnimationFrame(frame);
if ("serviceWorker" in navigator) {
  void navigator.serviceWorker
    .register("/sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      cacheStatus = tx(
        "Offline edition ready · town, records and dialogue|Автономная версия готова · город, записи и беседы|Võrguühenduseta versioon valmis · linn, ürikud ja vestlused",
      );
    })
    .catch(() => {
      cacheStatus = tx(
        "Offline installation unavailable on this origin.|Автономная установка недоступна на этом адресе.|Sellel aadressil pole võrguühenduseta paigaldus saadaval.",
      );
    });
  navigator.serviceWorker.addEventListener("message", (e) => {
    if (e.data?.type === "cache")
      cacheStatus = esc(e.data.done) + " / " + esc(e.data.total);
  });
}

function workbench(id: number) {
  const c = patterns[id];
  let b =
    '<div class="paper"><div class="overline">' +
    tx(methods[c.method]) +
    "</div>";
  const subset = [2, 0, 1],
    pick = (i: number) =>
      btn(
        "piece/" + i,
        (answer.includes(i) ? "✓ " : "") + tx(c.pieces[i]),
        "",
        "choice",
      );
  if (c.method === 0 || c.method === 4) {
    b +=
      "<p>" +
      tx(
        c.method === 0
          ? "Place the events in order. Move a placed slip up to revise the interval.|Разложи события по времени. Сдвигай листок вверх, чтобы изменить интервал.|Järjesta sündmused. Nihuta sedeleid üles, et vahemikku muuta."
          : "Arrange the holders in order. Follow each item separately.|Расположи владельцев по порядку. Проследи каждый предмет отдельно.|Järjesta hoidjad. Jälgi iga eset eraldi.",
      ) +
      "</p>";
    if (c.method === 4)
      b +=
        "<small>" +
        tx(
          id === 4
            ? "Box · on the road / Key · desk / Seal · unbroken|Ларец · в пути / Ключ · стол / Печать · цела|Kast · teel / Võti · laual / Pitser · terve"
            : "Box · keeper / Key · returned / Seal · wax impression|Ларец · у привратницы / Ключ · возвращён / Печать · оттиск|Kast · vahi käes / Võti · tagastatud / Pitser · vahajäljend",
        ) +
        "</small>";
    b +=
      "</div>" +
      subset
        .filter((i) => !answer.includes(i))
        .map(pick)
        .join("") +
      '<ol class="ordered">' +
      answer
        .map(
          (i) =>
            "<li>" +
            btn("order/" + i, "↑ " + tx(c.pieces[i]), "", "choice") +
            "</li>",
        )
        .join("") +
      "</ol>";
  } else if (c.method === 2) {
    const sum = answer.reduce((v, i) => v + caseBalances[id][i], 0);
    b +=
      "<p>" +
      tx("Paid|Уплачено|Makstud") +
      " " +
      caseTotals[id] +
      " &nbsp; − &nbsp; " +
      tx("Matched|Сверено|Sobitatud") +
      " " +
      sum +
      " &nbsp; = &nbsp; <strong>" +
      String(caseTotals[id] - sum) +
      "</strong></p><small>" +
      tx(
        "Match the original charges. Tap again to remove a counterfoil.|Сопоставь исходные начисления. Повторное нажатие убирает корешок.|Sobita algsed tasud. Uuesti vajutades eemaldad kontsu.",
      ) +
      "</small></div>" +
      subset.map(pick).join("");
  } else if (c.method === 3) {
    const v = views[id === 3 ? 0 : 1],
      index = id === 3 ? 0 : 1,
      isVisible = visible(index, sightTarget, sightRaised),
      heights = id === 3 ? [1.67, 0.62, 1.95] : [0.27, 1.43, 3.8],
      target = heights[sightTarget],
      y = (h: number) => 115 - h * 24,
      wallX =
        35 + (220 * (v.barrierZ - v.observerZ)) / (v.targetZ - v.observerZ);
    b +=
      '<svg class="planview" viewBox="0 0 295 130"><path d="M15 115H280" stroke="#67593c"/><circle cx="35" cy="' +
      y(v.eye) +
      '" r="4" fill="#59442d"/><path d="M35 ' +
      y(v.eye) +
      " L255 " +
      y(target) +
      '" stroke="#5d705e" stroke-dasharray="4 2" fill="none"/><path d="M' +
      wallX +
      " " +
      y(id === 3 && sightRaised ? 3 : v.bottom) +
      "V" +
      y(id === 3 && sightRaised ? 3.15 : v.top) +
      '" stroke="#935e3b" stroke-width="8"/><circle cx="255" cy="' +
      y(target) +
      '" r="4" fill="#70573b"/></svg><small>' +
      tx(
        isVisible
          ? "Visible along the cord|Видно вдоль шнура|Nööri sihis nähtav"
          : "The barrier crosses the cord|Преграда пересекает шнур|Tõke lõikab nööri sihti",
      ) +
      "</small></div>" +
      c.pieces
        .map((t, i) =>
          btn(
            "sight/" + i,
            (sightTarget === i ? "✓ " : "") + tx(t),
            "",
            "choice",
          ),
        )
        .join("") +
      (id === 3
        ? row(
            "liftcloth",
            tx(
              sightRaised
                ? "Lower the cloth|Опустить ткань|Langeta riie"
                : "Raise the cloth|Поднять ткань|Tõsta riie",
            ),
            "eye",
          )
        : "");
  } else if (c.method === 1) {
    b +=
      "<p>" +
      tx(
        "Compare the speakers in order. Select the retelling that introduced a new claim.|Сопоставь слова по порядку. Выбери пересказ, в котором появилось новое утверждение.|Võrdle kõnelejaid järjest. Vali ümberjutustus, mis lisas uue väite.",
      ) +
      "</p></div>" +
      c.pieces
        .map((t, i) =>
          btn(
            "piece/" + i,
            '<span class="num">' +
              ["I", "II", "III"][i] +
              "</span><span>“" +
              tx(t) +
              "”</span>" +
              (answer.includes(i) ? " ✓" : ""),
            "",
            "choice",
          ),
        )
        .join("");
  } else {
    b +=
      "<p>" +
      tx(c.question) +
      "</p></div>" +
      subset.map(pick).join("") +
      '<div class="inputrow"><input id="wordanswer" maxlength="80" placeholder="' +
      tx("Equivalent wording|Своими словами|Samaväärne sõnastus") +
      '">' +
      btn("explainword", u("choose"), "", "") +
      "</div>";
  }
  return (
    b +
    '<div class="actions">' +
    act("resetpieces", tx("Clear|Очистить|Tühjenda")) +
    act(
      "deduce",
      tx("Test finding|Проверить вывод|Kontrolli järeldust"),
      true,
    ) +
    "</div>"
  );
}

function findingPanel() {
  const stage =
      hearingAction === "synthesis"
        ? "memory"
        : hearingAction.startsWith("fees")
          ? "fees"
          : "oren";
  // The player's own named theories. Which reading each amounts to stays internal.
  const named = s.links
    .map((l, i) => [l, i] as const)
    .filter(([l]) => l.name && has(s, l.a) && has(s, l.b));
  let b =
    "<p>" +
    tx(
      stage === "memory"
        ? "Your hand finds the notches before you look down. Which of your theories explains that familiarity?|Рука находит насечки прежде, чем ты опускаешь взгляд. Какая из твоих версий это объясняет?|Su käsi leiab sälgud juba enne pilku. Milline sinu teooriatest seletab tuttavlikkust?"
        : stage === "fees"
          ? "Alma sets her receipts side by side. Which of your theories should the balance follow?|Альма кладёт расписки рядом. Какой из твоих версий должен следовать итог?|Alma paneb kviitungid kõrvuti. Millist sinu teooriat peab saldo järgima?"
          : "Ivo lays the book open. “Which of your theories do we put beside the name?”|Иво раскрывает книгу. «Какую из твоих версий поставим рядом с именем?»|Ivo avab raamatu. „Millise sinu teooria paneme nime kõrvale?”",
    ) +
    "</p>";
  b += named.length
    ? '<div class="choices">' +
      named
        .map(([l, i]) =>
          btn(
            "argue/" + i,
            esc(l.name!) +
              " <small>" +
              tx(records[l.a][1]) +
              " · " +
              tx(records[l.b][1]) +
              "</small>",
            "feather",
            "choice",
          ),
        )
        .join("") +
      "</div>"
    : '<p class="inset">' +
      tx(
        "You have no theory to put forward yet. In the journal, pin two entries, say how they relate, and name it.|У тебя пока нет версии. В дневнике закрепи две записи, укажи связь и дай название.|Sul pole veel teooriat. Kinnita päevikus kaks sissekannet, ütle, kuidas need seotud on, ja anna nimi.",
      ) +
      "</p>" +
      act("journal", u("journal"));
  return p(actionNameText(hearingAction), b, true);
}

function mistPane(loop = false) {
  const c = document.querySelector<HTMLCanvasElement>("#mist");
  if (!c) return;
  const ctx = c.getContext("2d")!;
  if (!loop) {
    ctx.fillStyle = "#b9ccbded";
    ctx.fillRect(0, 0, c.width, c.height);
  }
  ctx.lineCap = "round";
  ctx.lineWidth = 13;
  const point = (e: PointerEvent) => {
    const r = c.getBoundingClientRect();
    return [
      ((e.clientX - r.left) * c.width) / r.width,
      ((e.clientY - r.top) * c.height) / r.height,
    ];
  };
  let last: number[] | null = null;
  const stroke = (x: number, y: number) => {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.moveTo(last?.[0] ?? x, last?.[1] ?? y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    last = [x, y];
  };
  c.onpointerdown = (e) => {
    c.setPointerCapture(e.pointerId);
    const [x, y] = point(e);
    stroke(x, y);
  };
  c.onpointermove = (e) => {
    if (last) {
      const [x, y] = point(e);
      stroke(x, y);
    }
  };
  c.onpointerup = c.onpointercancel = () => {
    last = null;
  };
  if (loop) {
    for (let i = 0; i < 80; i++) {
      const a = (i / 79) * Math.PI * 2;
      stroke(260 + Math.cos(a) * 72, 125 + Math.sin(a) * 66);
    }
    last = null;
    return;
  }
  const timer = window.setInterval(() => {
    if (!c.isConnected) {
      clearInterval(timer);
      return;
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(185,204,189,.045)";
    ctx.fillRect(0, 0, c.width, c.height);
  }, 230);
}
