/* node tools/test_saves.js */
'use strict';
const assert = require('node:assert/strict');
global.window = global;
global.THREE = require('../js/lib/three.min.js');
for (const name of ['core', 'clay', 'phys', 'solid', 'hands', 'crowd', 'people', 'locals', 'species', 'scruff', 'text', 'stories', 'gear', 'state', 'tide', 'port']) require('../js/' + name);
const { LC } = global;
const store = new Map(), key = 'lovis-chelovek-v1', previous = key + '-previous';
let fail = '';
global.localStorage = {
  getItem: (k) => store.get(k) ?? null,
  removeItem: (k) => store.delete(k),
  setItem(k, v) {
    if (k === fail) throw new Error('Нет места');
    store.set(k, String(v));
  }
};
assert.equal(LC.load(), false);
assert.equal(LC.saveKey, key);

// Старый улов до появления историй, эфира и записей об обычных забросах.
const old = {
  v: 1, day: 44, hour: 5, money: 6159, soul: 12, casts: 434, caught: 206, mute: 1,
  up: { rod: 10, hook: 1, tank: 2, line: 4 }, flags: { passed: 1, tue: 44 },
  baits: { cookie: 1, mirror: 1 }, bait: 'mirror',
  bucket: [{ id: 21, sp: 'plumber', seed: 1985, kg: 73, v: 'huge', k: 1.04, z: 1 }],
  tank: [{ sp: 'plankton', seed: 12, v: '', kg: 3 }, { sp: 'plankton', seed: 47, v: '', kg: 3 }],
  album: { plumber: { n: 1, kg: 73, seed: 1985, v: { huge: 1985 } }, plankton: { n: 2, kg: 3, seed: 12 } },
  friends: [{ rec: { sp: 'tourist', seed: 4, id: 8, kg: 60, k: 1, z: 0 }, kind: 'good', day: 27, at: 44 }],
  calls: [0], notes: [1], orders: [{ sp: 'plumber', pay: 90, till: 45 }],
  fed: 432, purse: 2.45
};
store.set(key, JSON.stringify(old));
assert(LC.load());
assert.deepEqual(LC.st.bucket, old.bucket);
assert.deepEqual(LC.st.orders, old.orders);
assert.deepEqual(LC.st.friends, old.friends);
assert.deepEqual(LC.st.album.plumber, old.album.plumber);
assert.deepEqual(LC.st.album.plankton.v, {});
assert.equal(LC.st.money, old.money);
assert.equal(LC.st.fed, old.fed);
assert.equal(LC.st.purse, old.purse);
assert.equal(LC.st.bait, old.bait);
assert.equal(LC.st.up.rod, 10);
assert.equal(LC.maxZone(), 5);
assert.equal(LC.tuesday(), true);
assert.equal(LC.st.tank.length, 2);
assert.notEqual(LC.st.tank[0].id, LC.st.tank[1].id);
assert(LC.st.id > 21 && LC.st.id > LC.st.tank[1].id);
const duplicate = JSON.parse(LC.port.snapshot());
duplicate.friends.push({ rec: duplicate.bucket[0] }, { rec: duplicate.tank[0] }, { rec: { ...duplicate.tank[1], seed: 777 } });
const reconciled = LC.readSave(JSON.stringify(duplicate));
assert.deepEqual(reconciled.bucket, LC.st.bucket);
assert.deepEqual(reconciled.tank, LC.st.tank);
assert.deepEqual(reconciled.friends.map((f) => f.rec.seed), [4, 777]);
assert(Number.isFinite(LC.tankRate()) && LC.tankRate() > 0);
for (const k of ['recent', 'tales', 'heard', 'finds', 'awards']) assert.deepEqual(LC.st[k], []);
LC.save(true);

// Повторный запуск, новые находки, экспорт и обмен с резервной копией.
assert(LC.load());
const saved = LC.port.snapshot();
const updated = JSON.parse(saved);
updated.flags.calendar = 45;
updated.money = 1028;
updated.finds = ['letter'];
updated.heard = ['a2', 'r6'];
updated.awards = ['route'];
updated.tales = [{ id: 'guest', choice: 1, day: 40, cast: [{ sp: 'plankton', seed: 12, v: '', id: 22, name: 'Женя' }] }];
updated.recent = ['plankton', 'tuesday'];
updated.album.tuesday = { n: 1, kg: 2, seed: 15, bestTime: 270, v: {} };
const current = JSON.stringify(updated);
assert(LC.port.replace(current));
assert.deepEqual(LC.st, updated);
assert.equal(JSON.parse(store.get(previous)).money, old.money);
LC.save(true); // pagehide
assert(LC.load());
assert.deepEqual(LC.st.tales, updated.tales);
assert.equal(LC.st.flags.calendar, 45);
assert.equal(LC.st.album.tuesday.bestTime, 270);
assert(LC.port.replace(store.get(previous)));
assert.equal(LC.st.money, old.money);
assert.equal(JSON.parse(store.get(previous)).money, updated.money);

// Неподходящий файл, обрыв записи первого или второго слота.
const before = [...store], active = LC.st;
for (const invalid of ['null', '', '{}', '{', '{"v":1}', '{"v":2}', JSON.stringify({ ...old, tank: [null] }),
  JSON.stringify({ ...old, bucket: [{ sp: 'constructor', seed: 3 }] }),
  JSON.stringify({ ...old, friends: [{}] }), JSON.stringify({ ...old, tales: [{ cast: [null] }] }),
  JSON.stringify({ ...old, flags: { gone: [null] } }), JSON.stringify({ ...old, up: { rod: -1 } }),
  JSON.stringify({ ...old, orders: [null] }), JSON.stringify({ ...old, finds: [4] }),
  JSON.stringify({ ...old, up: { line: 6 } }), JSON.stringify({ ...old, money: -42 }),
  saved.replace(/"money":\d+/, '"money":1e999'), saved.replace(/"money":/, '"__proto__":{},"money":')]) {
  assert.equal(LC.port.replace(invalid), false);
  assert.deepEqual([...store], before);
  assert.equal(LC.st, active);
}
for (fail of [previous, key]) {
  assert.equal(LC.port.replace(current), false);
  assert.deepEqual([...store], before);
  assert.equal(LC.st, active);
}
fail = '';

// Автосохранение не имеет права затирать неизвестную версию.
for (const bad of ['{', '{"v":2,"money":300}']) {
  store.set(key, bad);
  assert.equal(LC.load(), false);
  LC.save(true);
  assert.equal(store.get(key), bad);
  assert.equal(LC.saveProblem, 'version');
  assert(LC.port.replace(current));
  assert.equal(store.get(key + '-unreadable'), bad);
  assert(LC.load());
}

// Настоящие записи альбома для всех видов, включая легенды и варианты.
LC.wipe();
for (const [i, sp] of LC.speciesIds.entries()) {
  const variant = Object.keys(LC.variants).find((v) => LC.canVary(sp, v));
  const r = LC.mkRec(sp, 4567 + i, variant);
  LC.toAlbum(r);
  if (i < 6) LC.toTank(r);
  else LC.release(r, .2);
}
LC.st.sold = 3;
LC.fillOrders();
LC.save(true);
assert.deepEqual(LC.readSave(store.get(key)), LC.st);
assert(LC.load());
assert.equal(Object.keys(LC.st.album).length, LC.speciesIds.length);
assert.equal(LC.st.orders.length, 3);
console.log('OK · v1, старые попутчики, перенос, возврат, нехватка места и защита неизвестных версий');
