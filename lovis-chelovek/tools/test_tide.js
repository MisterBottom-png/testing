/* node tools/test_tide.js — логика мира и совместимость записей без WebGL. */
'use strict';
const assert = require('node:assert/strict');
global.window = global;
global.THREE = require('../js/lib/three.min.js');
for (const part of ['core', 'clay', 'phys', 'solid', 'hands', 'crowd', 'people', 'locals', 'species',
  'scruff', 'text', 'stories', 'gear', 'behaviour', 'under', 'state', 'tide', 'reel']) require('../js/' + part);
const { LC } = global;
require('../js/post');
// Прямая и обратная проекции должны совпадать у краёв и в центре
// на всех трёх сценах, независимо от ориентации экрана.
for (const fish of [.13, .16, .2]) {
  LC.post.k.fish = fish;
  for (const aspect of [320 / 568, 390 / 844, 1, 4 / 3, 16 / 9, 2.2]) {
    for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) {
      const x = i / 10, y = j / 10, k = LC.post.sceneScale(x, y, aspect);
      const q = { x: x * k, y: y * k, z: .7 };
      LC.post.toScreen(q, aspect);
      assert.ok(Math.hypot(x - q.x, y - q.y) < .00001 && q.z === .7);
    }
  }
}
LC.post.k.fish = .16;
LC.ui = {};
LC.rnd = new LC.Rng(271226);
LC.save = () => {};
require('../audio/cues');
require('../js/aquarium');
const { tide, aquarium, under, speciesIds, species, TXT } = LC;
const record = (sp, v = '') => LC.mkRec(sp, LC.newSeed(), v);
const reset = () => { LC.use(LC.fresh()); return LC.st; };
const snapshot = () => LC.readSave(JSON.stringify(LC.st));

assert.equal(speciesIds.length, 44);
assert.deepEqual(speciesIds.filter((sp) => species[sp].legend).sort(), tide.signals.map((q) => q.sp).sort());
const styles = new Set();
for (const sp of speciesIds) {
  assert.ok(LC.habits.type[sp] && LC.habits.notes[sp], sp);
  assert.ok(TXT.own(record(sp), 'say').length, sp);
  if (!species[sp].legend) styles.add(LC.reel.make(record(sp), true).style);
}
assert.equal(styles.size, 7);
assert.equal(Object.keys(LC.cues).length, 14);
assert.equal(Object.keys(LC.cues.fx).length, 9);
assert.equal(Object.values(LC.cues).reduce((n, q) => n + Object.keys(q).length, 0), 288);

// Обычные забросы во всех слоях, в том числе у владельца полного альбома.
let st = reset();
st.casts = 92;
st.caught = 76;
under.hook = { position: { y: under.yOf(2500) } };
for (const sp of speciesIds) LC.toAlbum(record(sp));
const found = new Set();
for (const weather in tide.weather) {
  for (let z = 0; z <= 5; z++) {
    for (let n = 0; n < 800; n++) {
      const r = LC.roll(z, [], weather);
      assert.ok(!species[r.sp].legend && (!r.v || LC.canVary(r.sp, r.v)), r.sp);
      if (z === 5) assert.equal(r.dep, 2500);
      found.add(r.sp);
    }
  }
}
assert.equal(found.size, 40);
assert.equal(LC.expedition, null);

// Приёмник. Сначала нужны два человека, затем зацепка и подходящая леска.
st = reset();
assert.equal(tide.arm(tide.signals[0]), false);
for (const sp of ['plankton', 'baker']) {
  const r = record(sp);
  LC.toAlbum(r);
  LC.release(r, .2);
}
assert.ok(tide.available());
st.up.line = 4;
assert.equal(tide.arm(tide.signals[1]), false);
st.up.line = 0;
for (const [i, signal] of tide.signals.entries()) {
  assert.equal(tide.stage(), i);
  const { sp, depth } = signal;
  assert.ok(Math.abs(under.depthOf(under.yOf(depth)) - depth) < .001);
  assert.ok(LC.reel.hints[sp]);
  if (i) {
    assert.equal(tide.arm(signal), false);
    while (LC.maxDepth() < depth) st.up.line++;
  }
  assert.ok(tide.arm(signal));
  assert.equal(tide.signal(), signal);
  const land = (time) => {
    const rec = record(sp);
    const clue = tide.landed({ rec, time, res: LC.toAlbum(rec) });
    LC.release(rec, .25);
    return clue;
  };
  assert.equal(land(15.39), signal);
  assert.equal(land(16.1), null);
  assert.equal(st.album[sp].bestTime, 154);
  assert.equal(land(13.45), null);
  assert.equal(st.album[sp].bestTime, 135);
  tide.arm(null);
}
assert.equal(tide.stage(), 4);
assert.ok(!tide.available());
st.casts += 5;
for (let i = 0; i < 80; i++) assert.ok(!species[LC.pickFriend(null, true).rec.sp].legend);
const again = LC.pickFriend(null, true).rec;
LC.toAlbum(again);
LC.toTank(again);
assert.ok(!st.friends.some((f) => f.rec.id === again.id));
LC.tankTick(140);
const purse = st.purse;
LC.fromTank(again);
LC.tankTick(400);
assert.ok(purse > 0 && purse === st.purse);
assert.equal(st.flags.calendar, st.day + 1);
assert.ok(st.heard.includes('r11'));

// Вторник наступает завтра, возвращается через семь дней, цена удваивается один раз.
const base = LC.price(again);
assert.equal(LC.sellPrice(again), base);
const week = ['Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье', 'Понедельник'];
for (let i = 0; i < 15; i++) {
  for (let j = 0; j < 10; j++) assert.equal(LC.nextHour().newDay, j === 9);
  assert.equal(LC.dayName(), week[i % 7]);
  assert.equal(LC.sellPrice(again), base * (i % 7 ? 1 : 2));
}
assert.ok(tide.arm(tide.signals[3]));
assert.ok(LC.use(snapshot()));
st = LC.st;
assert.equal(LC.expedition, null);
assert.ok(LC.tuesday());
for (let i = 0; i < 100; i++) assert.notEqual(tide.tune(), 'r11');

st = reset();
for (let i = 1; i <= 18; i++) {
  st.day = i;
  assert.equal(LC.dayName(), TXT.days[(i - 1) % 6]);
}
st.flags.tue = st.day;
assert.ok(LC.tuesday());
st.day++;
assert.ok(!LC.tuesday());
for (let i = 0; i < 100; i++) {
  const weather = LC.forecast(i), n = tide.changeIn(i);
  assert.ok(n >= 1 && n <= 3);
  assert.equal(LC.forecast(i + n - 1), weather);
  assert.notEqual(LC.forecast(i + n), weather);
  tide.hear(tide.weather[weather].radio);
}
for (const id of Object.keys(tide.news)) assert.equal(tide.hear(id), tide.hear(id));
assert.equal(st.heard.length, 24);

// Находки и наборы оплачиваются только один раз.
assert.equal(tide.bubble(1, 'rain'), 'whistle');
assert.equal(tide.bubble(0, 'rain'), 'thermos');
assert.equal(tide.bubble(0, ''), undefined);
for (const id of Object.keys(tide.curios)) {
  const before = st.money, bonus = tide.find(id);
  assert.ok(bonus > 0);
  assert.equal(tide.find(id), 0);
  assert.equal(st.money, before + bonus);
}
for (const set of tide.sets) {
  assert.equal(tide.claim(set), false);
  for (const sp of set[2]) LC.toAlbum(record(sp));
  const before = st.money;
  assert.ok(tide.claim(set));
  assert.equal(tide.claim(set), false);
  assert.equal(st.money, before + set[3]);
}
const all = snapshot();
assert.equal(all.awards.length, 8);
assert.equal(all.finds.length, 12);
assert.equal(all.heard.length, 24);

// Истории требуют жильцов. Запись об истории и портреты её участников
// сохраняются и после переезда. Подсказки о кормлении и ночи проверяем отдельно.
st = reset();
const tale = (id) => aquarium.titles.find((q) => q.id === id);
assert.equal(aquarium.titles.length, 16);
assert.ok(!aquarium.ready());
st.tank = [record('baker')];
assert.ok(aquarium.ready());
assert.equal(tale('garden').cast(st.tank).length, 0);
st.fed = st.casts;
assert.equal(tale('garden').cast(st.tank).length, 1);
st.tank.push(record('baker', 'small'));
assert.equal(tale('twin').cast(st.tank).length, 2);
assert.equal(tale('night').cast(st.tank).length, 0);
assert.equal(tale('seven').cast(st.tank).length, 0);
st.hour = 8; st.flags.calendar = 2; st.up.tank = 2;
const residents = [...st.tank, ...speciesIds.map((id) => record(id))];
for (const t of aquarium.titles) {
  const cast = t.cast(residents);
  assert.ok(cast.length === 1 || (cast.length === 2 && cast[0] !== cast[1]), t.id);
  st.tales.push({ id: t.id, choice: 0, day: 1, cast });
}
assert.ok(!aquarium.ready());
const held = record('tuesday');
LC.toAlbum(held);
st.onHook = { rec: held, rough: .3, first: true };
const saved = snapshot();
assert.deepEqual(saved.onHook, st.onHook);
assert.equal(saved.tales.length, 16);
st.tank.push(held);
assert.equal(snapshot(), null);
st.tank.pop();
st.onHook.rough = -1;
assert.equal(snapshot(), null);
console.log('44 вида, 24 000 обычных встреч, 4 сигнала, календарь, эфир, коллекции, жильцы и незавершённый улов — OK');

// Чужому заказу по весу не достанется ни легенда, ни Золотой.
st = reset();
const order = { kg: 5, z: 0, pay: 10, till: 8 };
const admiral = record('admiral');
assert.ok(LC.toBucket(admiral));
assert.equal(LC.orderMatch(order), null);
assert.ok(!LC.fits({ kg: 1, z: 2 }, record('babushka')));
assert.ok(!LC.fits({ kg: 1, z: 0 }, record('gold')));
const br = record('baker');
assert.ok(LC.toBucket(br));
assert.equal(LC.giveOrder(order), br);
assert.ok(st.bucket.includes(admiral));

// За двоих ещё не заплатили. Между вторым и третьим можно выйти из игры.
st = reset();
let total = 0;
for (const id of ['baker', 'dachnik', 'admiral', 'gold']) {
  const r = record(id);
  total += LC.returnFee(r);
  assert.equal(LC.release(r, .1).fare, 0);
}
assert.equal(st.flags.passengers, 2);
assert.equal(st.money, 0);
assert.ok(LC.use(snapshot()));
st = LC.st;
const third = record('plankton');
total += LC.returnFee(third);
assert.equal(LC.release(third, .1).fare, total);
assert.equal(st.money, total);
assert.equal(st.flags.passengers, 0);
assert.equal(st.flags.trips, 1);

// По 40 рыбалок без подарков, заказов, редких находок и чаевых. У всех
// должны открываться глубины, даже у того, кто отпускает каждого.
function season(seed, keep, radio) {
  LC.rnd = new LC.Rng(seed);
  const s = reset(), gear = ['line', 'rod', 'sink', 'reel'];
  while (s.casts < 220) {
    const weather = LC.forecast(), signal = tide.signals[tide.stage()];
    const planned = radio && signal && !tide.lock(signal);
    if (planned) tide.arm(signal);
    s.casts++;
    const rec = planned ? record(signal.sp) : LC.roll(s.up.line, [], weather);
    const res = LC.toAlbum(rec);
    if (res.bonus) LC.money(res.bonus, 'new');
    if (planned) {
      tide.landed({ rec, res, time: 23 });
      tide.arm(null);
    }
    if (keep) {
      assert.ok(LC.toBucket(rec));
      LC.sell([rec]);
    } else LC.release(rec, .25);
    for (const set of tide.sets) tide.claim(set);
    LC.nextHour();
    for (const id of gear) {
      if (s.up[id] < 4 && s.up[id] <= Math.min(...gear.map((key) => s.up[key]))) LC.buyGear(id);
    }
    if (radio ? tide.stage() === 4 : s.up.line >= 4) return s.casts;
  }
  assert.fail('Не хватает на леску, зерно ' + seed);
}
for (const radio of [false, true]) {
  const median = (keep) => Array.from({ length: 40 }, (_, i) => season(i + 1, keep, radio)).sort((a, b) => a - b)[20];
  const sale = median(true), release = median(false);
  assert.ok(sale > 15 && sale < 100 && release > sale && release < 180);
  console.log(radio ? 'Вторник' : 'Леска 666 м', '· медиана забросов с продажей', sale, 'с отпусканием', release);
}
