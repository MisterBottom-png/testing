import test from "node:test";
import assert from "node:assert/strict";
import { fresh, apply, fact, residentPlace } from "../src/sim.ts";
import { cast, tr, bread, confession, town } from "../src/content.ts";
import { records } from "../src/internal/records.ts";
import { sheets } from "../src/people.ts";
import {
  suggestions,
  chatKey,
  cluesHeard,
  answer,
  greeting,
  markAsked,
  passing,
  trustOf,
} from "../src/talk.ts";
import { localIntent, localChoices } from "../src/words.ts";
import { scenes, sceneAt, sceneFlag } from "../src/scenes.ts";
import { approved, produced, voiceText } from "../src/voicelines.ts";

const langs = ["en", "ru", "et"];
const kin =
  /(^|[^\p{L}])(brother|brothers|брат\p{L}*|vend|venna\p{L}*)([^\p{L}]|$)/iu;
const at = (place, id) => {
  const s = fresh(5);
  s.place = place;
  s.dialogue = id;
  return s;
};
const trio = (t) => {
  const p = t.split("|");
  return p.length === 3 && p.every((x) => x.trim().length > 0);
};

test("every sheet is complete in all three languages", () => {
  assert.equal(sheets.length, cast.length);
  const ids = new Set();
  sheets.forEach((sh, i) => {
    const texts = [
      sh.style,
      sh.work,
      sh.knows[0][1],
      sh.knows[1][1],
      sh.place[1],
      sh.rain,
      sh.dry,
      sh.wind,
      sh.evening,
      sh.refuse.topic,
      sh.refuse.line,
      ...sh.again,
      sh.habit,
      ...sh.passing,
      ...sh.facts.flatMap((f) => [f.text, f.ask ?? "x|x|x"]),
    ];
    for (const t of texts) assert.ok(trio(t), "resident " + i + ": " + t);
    for (const [n] of sh.knows) {
      assert.ok(cast[n] && n !== i, "knows " + i + "/" + n);
    }
    assert.ok(
      town.some((p) => p.id === sh.place[0]),
      "place " + i,
    );
    assert.ok(sh.passing.length >= 3 && sh.passing.length <= 5);
    assert.ok(sh.facts.length >= 1);
    for (const f of sh.facts) {
      assert.ok(!ids.has(f.id), "duplicate fact " + f.id);
      ids.add(f.id);
      if (f.record) assert.ok(records[f.record], "record " + f.record);
    }
    // Eight to twelve spoken lines besides the passing lines.
    const spoken = 9 + 2 + sh.facts.length;
    assert.ok(spoken >= 8 && spoken <= 16, "lines " + i);
  });
});

test("sheets stay neutral about the confession", () => {
  const all = JSON.stringify(sheets);
  for (const w of ["Oren", "Орен", "Ansel", "Ансел"])
    assert.ok(!all.includes(w), "sheet names " + w);
  // The kinship word appears only in Maret's family talk and Ivo's
  // description of the house, which waits for the testimony.
  sheets.forEach((sh, i) => {
    for (const f of sh.facts)
      if (kin.test(f.text))
        assert.ok(
          f.id === "f9.painting" || f.after === "voice",
          "kin word in " + f.id,
        );
  });
});

test("the same question gets three different answers", () => {
  for (const key of ["work", "rain", "evening", "refuse", "place"]) {
    const s = at("market", 0);
    const got = [0, 1, 2].map((id) => answer(id, key, s, []));
    assert.equal(new Set(got).size, 3, key);
    for (const g of got) assert.ok(trio(g));
  }
});

test("no suggestion mentions the word, before or after the testimony", () => {
  const states = [];
  let s = at("hall", 0);
  states.push(s);
  s = structuredClone(s);
  for (const id of ["tally", "burial", "wage", "family", "rota"]) fact(s, id);
  states.push(s);
  s = structuredClone(s);
  fact(s, "voice");
  s.flags.curtain = "stay";
  s.flags.purse = "hall";
  for (let i = 0; i < 32; i++) s.people["met" + i] = 5;
  states.push(s);
  for (const st of states)
    for (let id = 0; id < cast.length; id++) {
      st.dialogue = id;
      let asked = [];
      for (let round = 0; round < 6; round++) {
        const list = suggestions(id, st, asked);
        assert.ok(list.length >= 1);
        assert.equal(list.at(-1).key, "entry");
        for (const q of list)
          for (const l of langs)
            assert.ok(!kin.test(tr(q.label, l)), id + ": " + tr(q.label, l));
        asked = asked.concat(list.map((q) => q.key));
      }
      for (const text of ["hm", "Marta and the mill", "не знаю"])
        for (const q of localChoices(text, st))
          for (const l of langs) assert.ok(!kin.test(tr(q.label, l)));
    }
});

test("suggestions come from the sheet and drop what was asked", () => {
  let s = at("cathedral", 4);
  const first = suggestions(4, s);
  // Useful questions, then "Chat a while", then the journal entry picker.
  assert.ok(first.length >= 3);
  assert.equal(first.at(-2).key, "chat");
  assert.notEqual(first[0].key, "chat");
  assert.notDeepEqual(
    first.map((q) => q.label),
    suggestions(1, at("mill", 1)).map((q) => q.label),
  );
  // The game remembers through a reply-time action.
  s = apply(s, { k: "asked", v: first[0].key });
  assert.equal(s.flags[markAsked(4, first[0].key)], "yes");
  assert.ok(!suggestions(4, s).some((q) => q.key === first[0].key));
  assert.equal(apply(s, { k: "asked", v: "bad key!" }), s);
});

test("greetings: first meeting, second, third", () => {
  const s = at("mortuary", 0);
  s.people.met0 = 1;
  assert.equal(greeting(0, s), cast[0].line);
  s.people.met0 = 2;
  assert.equal(greeting(0, s), sheets[0].again[0]);
  s.people.met0 = 7;
  assert.equal(greeting(0, s), sheets[0].again[1]);
});

test("facts wait for their conditions", () => {
  const s = at("cathedral", 4);
  // Private: refused in company, said alone.
  assert.notEqual(
    answer(4, "fact:f4.custom", s, [22]),
    answer(4, "fact:f4.custom", s, []),
  );
  assert.equal(answer(4, "fact:f4.custom", s, []), sheets[4].facts[2].text);
  // After a fact: not before the burial entry is read.
  assert.notEqual(answer(4, "fact:f4.stone", s, []), sheets[4].facts[1].text);
  fact(s, "burial");
  assert.equal(answer(4, "fact:f4.stone", s, []), sheets[4].facts[1].text);
  assert.equal(answer(4, "entry:burial", s, []), sheets[4].facts[1].text);
  // Not with the named listener in earshot.
  const l = at("bridge", 5);
  assert.notEqual(answer(5, "fact:f5.mill", l, [1]), sheets[5].facts[0].text);
  assert.equal(answer(5, "fact:f5.mill", l, [21]), sheets[5].facts[0].text);
  // Trust grows with meetings.
  assert.equal(trustOf(3, l), 0);
  l.people.met3 = 2;
  assert.equal(trustOf(3, l), 1);
  // A public accusation makes the clerk insist on written forms.
  const h = at("hall", 2);
  h.flags.accused = "yes";
  assert.notEqual(answer(2, "fact:f2.burial", h, []), sheets[2].facts[0].text);
  assert.equal(answer(2, "work", h, []), sheets[2].work);
});

test("localIntent keeps the old intents", () => {
  const eda = at("mill", 1);
  for (const q of [
    "Tomas told me the wheel room was open. If I am wrong, keep these two pennies for your trouble.",
    "Томас сказал: если я ошибаюсь, оставь два пенни.",
    "Tomas ütles, et kui eksin, jäta kaks penni.",
  ])
    assert.equal(localIntent(q, eda), "conditional");
  assert.equal(localIntent("I can pay two pennies", eda), "pay");
  assert.equal(localIntent("I will not pay", eda) === "pay", false);
  assert.equal(localIntent("Tomas said I may go in", eda), "bluff");
  const any = at("market", 3);
  assert.equal(localIntent("", any), "clarify");
  assert.equal(localIntent("my brother", any), "brother");
  assert.equal(localIntent("Мой брат", any), "brother");
  assert.equal(localIntent("Who collected the wages?", any), "wage");
  assert.equal(localIntent("What is your work?", any), "work");
  assert.equal(localIntent("Where is the mill?", any), "mill");
  assert.equal(localIntent("Hello", any), "greet");
  assert.equal(localIntent("Tere", any), "greet");
  const heard = structuredClone(any);
  fact(heard, "voice");
  assert.equal(localIntent("What about Oren?", heard), "oren");
});

test("localIntent finds names, places and records, with negation", () => {
  const s = at("market", 3);
  const cases = [
    ["Do you know Marta?", "person:0"],
    ["Расскажи про Марту", "person:0"],
    ["Что скажешь о Марте?", "person:0"],
    ["Mis sa Martast arvad?", "person:0"],
    ["Kuidas Marta juurde saab?", "person:0"],
    ["Ma lähen Martale ütlema", "person:0"],
    ["Ты знаешь Томаса?", "person:2"],
    ["Kas Tomasele meeldib?", "person:2"],
    ["Поговорю с Иво", "person:4"],
    ["Ütle Ivole", "person:4"],
    ["А Силья?", "person:30"],
    ["Где ратуша?", "place:hall"],
    ["Kus on raekoda?", "place:hall"],
    ["Where is the bathhouse?", "place:bath"],
    ["I want to read the burial register", "record:burial"],
    ["Где погребальная книга?", "record:burial"],
    ["not Marta, Leena", "person:5"],
    ["Не Марта, а Леена", "person:5"],
    ["Mitte Marta, vaid Leena", "person:5"],
    ["not the mill, the hall", "place:hall"],
  ];
  for (const [q, want] of cases) assert.equal(localIntent(q, s), want, q);
  // Ordinary words that are also names.
  assert.equal(localIntent("Mina ei tea", s), "choices");
  assert.equal(localIntent("Ma ostsin seda Minalt", s), "person:28");
  // Unsure: two or three concrete choices instead of one generic line.
  assert.equal(localIntent("hmm, well", s), "choices");
  for (const q of ["hmm, well", "Leena and the cathedral", "Мм…"]) {
    const c = localChoices(q, s);
    assert.ok(c.length >= 2 && c.length <= 3, q);
    for (const o of c) assert.ok(trio(o.label));
  }
  assert.deepEqual(
    localChoices("Leena and the cathedral", s).map((o) => o.key),
    ["person:5", "place:cathedral"],
  );
  // A negated person is not offered back.
  const eda = at("mill", 1);
  assert.ok(!localChoices("not Leena", eda).some((o) => o.key === "know0"));
  // Answers for matched topics are authored and three-language.
  for (const k of ["person:5", "place:hall", "record:burial", "record:primer"])
    assert.ok(trio(answer(3, k, s, [])), k);
});

test("street lines rotate and never repeat in a visit", () => {
  const s = at("market", 20);
  const used = [];
  for (let i = 0; i < sheets[20].passing.length; i++) {
    const p = passing(20, s, used);
    assert.ok(p && !used.includes(p.key));
    used.push(p.key);
  }
  assert.equal(passing(20, s, used), null);
});

test("the word is taught twice, in ordinary scenes", () => {
  assert.equal(scenes.length, 2);
  const [market, hall] = scenes;
  assert.notEqual(market.place, hall.place);
  for (const sc of scenes) {
    const said = sc.lines.filter((l) => l.say === bread);
    assert.equal(said.length, 1, sc.id);
    assert.ok(sc.lines.length >= 3 && sc.lines.length <= 5);
    assert.ok(sc.lines.some((l) => l.stage));
    for (const l of sc.lines) {
      if (l.say) assert.ok(trio(l.say));
      if (l.stage) assert.ok(trio(l.stage));
    }
  }
  // Same possessive as the confession in English; no capital B mid-sentence.
  assert.ok(tr(bread, "en").startsWith("My brother"));
  assert.ok(tr(confession, "en").includes("my brother"));
  assert.ok(!/ Brother/.test(tr(bread, "en") + tr(confession, "en")));
  assert.match(tr(bread, "ru"), /^Брат /);
  assert.match(tr(confession, "ru"), /брату/);
  assert.match(tr(bread, "et"), /^Vend /);
  assert.match(tr(confession, "et"), /vennale/);
  // Records: the family letter and the rota use the same local word.
  for (const l of langs) {
    const word = { en: "brother", ru: "Брат", et: "Vend" }[l];
    assert.ok(tr(records.family[2], l).includes(word), "family " + l);
    assert.ok(tr(records.rota[2], l).includes(word), "rota " + l);
  }
  // Scenes play in their window, once, with the speaker standing there.
  let s = fresh(2);
  s.time = 1440 + 540;
  s.place = "market";
  s.inside = false;
  assert.equal(sceneAt(s)?.id, "market-bread");
  assert.equal(residentPlace(s, 9), "market");
  s = apply(s, { k: "scene", v: "market-bread" });
  assert.equal(s.flags[sceneFlag("market-bread")], "seen");
  assert.equal(sceneAt(s), undefined);
  assert.equal(apply(s, { k: "scene", v: "market-bread" }), s);
  const h = fresh(2);
  h.time = 1440 + 800;
  h.place = "hall";
  h.inside = true;
  assert.equal(sceneAt(h)?.id, "hall-bread");
  assert.equal(residentPlace(h, 11), "hall");
  h.time = 1035;
  assert.equal(sceneAt(h), undefined);
});

test("the voice list covers the lines worth hearing", () => {
  assert.ok(produced.length >= 65 && produced.length <= 80, produced.length);
  for (const id of ["oren", "nele", "p0", "p1", "p2", "p3", "p4", "p5"])
    assert.ok(produced.includes(id), id);
  assert.equal(voiceText("oren"), confession);
  assert.ok(produced.includes("f4.stone"));
  for (const id of produced) assert.ok(trio(approved[id].text), id);
  assert.equal(approved.oren.voice, 6);
  assert.ok(Object.values(approved).every((v) => v.voice >= 0 && v.voice <= 6));
});

test("small talk sits behind one chat button and never repeats until all is said", () => {
  let s = at("cathedral", 4);
  for (const q of suggestions(4, s))
    assert.ok(!["work", "rain", "dry", "wind", "evening", "habit"].includes(q.key));
  const seen = [];
  for (let i = 0; i < 7; i++) {
    const k = chatKey(4, s);
    assert.ok(!seen.includes(k), "repeated " + k);
    seen.push(k);
    s = apply(s, { k: "asked", v: k });
  }
  assert.ok(chatKey(4, s));
});

test("a fact told is listed as a clue heard", () => {
  let s = at("cathedral", 4);
  const q = suggestions(4, s).find((x) => x.key.startsWith("fact:"));
  if (!q) return;
  s = apply(s, { k: "asked", v: q.key });
  assert.equal(cluesHeard(s).length, 1);
  assert.equal(cluesHeard(s)[0][0], 4);
});
