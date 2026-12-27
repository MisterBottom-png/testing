/* node tools/test_reel.js
   Гоняем настоящие снасти и все виды без WebGL. Игрок видит только подсказку,
   отвечает с задержкой и иногда пропускает подсечку. */
'use strict';
const assert = require('node:assert/strict');
global.window = globalThis;
global.THREE = require('../js/lib/three.min.js');
for (const name of ['core', 'clay', 'phys', 'solid', 'hands', 'people', 'locals', 'species', 'gear', 'state', 'reel']) {
  require('../js/' + name + '.js');
}
const { make, guide, step } = LC.reel;
const regular = LC.speciesIds.filter(id => !LC.species[id].legend);
const legends = LC.speciesIds.filter(id => LC.species[id].legend);
assert.deepEqual(legends, Object.keys(LC.reel.hints));
assert.equal(regular.length, 40);
let attempts = 0;
function fight(id, options = {}) {
  const {
    seed = 121, z = LC.species[id].zone, level = z, good = true, novice = false,
    variant = '', bell = false, chair = false, delay = .25, fps = 30, control = 'guide'
  } = options;
  LC.st.caught = novice ? 0 : 7;
  LC.st.tut = novice ? 0 : 1;
  LC.st.charm = bell ? 'bell' : '';
  LC.st.decor.chair = chair;
  Object.assign(LC.st.up, { rod: level, reel: level, hook: level });
  const rec = LC.mkRec(id, seed, variant, z);
  if (z === 5) rec.dep = 14000;
  const r = make(rec, good), delayed = [], lag = Math.round(delay * fps);
  const phases = new Set(), events = new Set(), kinds = new Set();
  const context = id + ' ' + JSON.stringify(options);
  let peak = 0, warning = 0, outcome = null, rewoundFrom, speechDeadline = 0;
  attempts++;
  for (let frame = 0; frame < 65 * fps; frame++) {
    phases.add(r.phase);
    kinds.add(r.kind);
    speechDeadline = Math.max(speechDeadline, r.time + LC.reel.secondsLeft(r));
    const prompt = guide(r);
    assert.ok(prompt.text.length && [-1, 0, 1].includes(prompt.axis), context);
    delayed.push(prompt);
    let { hold, axis } = delayed.length > lag ? delayed.shift() : { hold: false, axis: 0 };
    if (control === 'hold') hold = true;
    if (control === 'drop') hold = false;
    if (control === 'one') axis = 0;
    if (control === 'missPage' && r.page === 1 && r.phase === 'tear' && !events.has('rewind')) hold = true;
    outcome = step(r, 1 / fps, hold, axis);
    if (r.event) events.add(r.event);
    if (r.phase === 'warn') warning = Math.max(warning, r.period);
    if (r.phase === 'rewind') rewoundFrom = r.page;
    peak = Math.max(peak, r.t);
    assert.ok(r.t >= 0 && r.t <= 1.12 && r.D >= 0 && r.D <= 1.05, context);
    assert.ok(Number.isFinite(r.lean + r.side + r.speed + r.time), context);
    if (r.tuesday) assert.ok(r.D <= r.from && r.D >= r.to, context);
    if (outcome) break;
  }
  assert.ok(outcome, 'Застряли: ' + context);
  if (control === 'hold' && !novice) assert.equal(outcome, 'snap', context);
  else if (control === 'drop') assert.equal(outcome, 'slip', context);
  else {
    assert.equal(outcome, 'land', context);
    assert.ok(speechDeadline <= r.time + 1 / fps, 'Не успевает договорить: ' + context);
  }
  return { style: r.style, time: r.time, peak, phases, events, warning, kinds, rewoundFrom };
}

const perStyle = {};
for (const id of regular) {
  // Снасти по глубине, два способа управления, хорошая и поздняя подсечка.
  for (const fps of [20, 60]) for (const good of [true, false]) {
    const { time, style } = fight(id, { seed: fps, fps, good, delay: .32 });
    assert.ok(time < 14, id);
    (perStyle[style] ||= []).push(time);
    fight(id, { seed: fps, fps, good, control: 'one', variant: 'huge', delay: .4 });
  }
  fight(id, { control: 'drop', level: 5 });
  fight(id, { level: 0, good: false, delay: .32 });
  fight(id, { level: 6, bell: true, chair: true });
  if (LC.species[id].zone > 0) fight(id, { z: 5, variant: 'huge', level: 5 });
}
assert.equal(Object.keys(perStyle).length, 7);
for (const id of ['plankton', 'babushka', 'dachnik']) fight(id, { control: 'hold', novice: true, good: false });
fight('diver', { control: 'hold' });
assert.ok(fight('guard', { bell: true }).warning > fight('guard').warning);
assert.ok(fight('tourist', { chair: true, control: 'hold', novice: true }).peak < fight('tourist', { control: 'hold', novice: true }).peak);
assert.ok(fight('plankton', { control: 'drop', level: 4 }).time > fight('plankton', { control: 'drop', level: 0 }).time);
assert.ok(fight('courier').time < fight('courier', { control: 'one' }).time);
assert.ok(fight('buh', { level: 4 }).time < fight('buh', { level: 0 }).time);
assert.ok(fight('dachnik').events.has('pop'));
assert.ok(fight('photographer').events.has('glide'));
assert.ok(fight('tamada').phases.has('rest'));

for (const id of legends) {
  for (const fps of [20, 30, 60]) for (const seed of [17, 74, 105, 524]) for (const good of [true, false]) {
    const { time, phases } = fight(id, { seed, fps, good, delay: .29 });
    assert.ok(time > 6 && time < 32, id + ' ' + time);
    if (id === 'traffic') assert.deepEqual([...phases], ['green', 'yellow', 'red']);
    if (id === 'admiral') assert.ok(phases.has('turn'));
    (perStyle[id] ||= []).push(time);
  }
  fight(id, { control: 'drop' });
  fight(id, { control: 'hold' });
  fight(id, { level: 0, delay: .16, good: false });
  fight(id, { level: 5, delay: .35, good: false, chair: true, bell: true });
}
const last = fight('tuesday', { control: 'missPage' });
assert.equal(last.rewoundFrom, 1);
assert.deepEqual([...last.kinds], ['admiral', 'traffic', 'moon']);
assert.ok(last.events.has('page'));
for (const [style, times] of Object.entries(perStyle)) {
  console.log(style.padEnd(8), Math.min(...times).toFixed(1), '–', Math.max(...times).toFixed(1), 'с');
}
console.log(attempts, 'проверок вываживания прошли.');
