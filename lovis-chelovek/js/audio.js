/* Звук. Сцена и шарманка в Web Audio, речь и шумы в отдельных банках. */
(function () {
  'use strict';
  const LC = window.LC, { clamp, lerp, sat } = LC;
  const A = LC.snd = { ctx: null, muted: false, place: 'pier', depth: 0, tension: 0, crank: 0, ready: false };
  let C, out, wet, dry, nz, water, background, amb = {}, creak, musG;
  const R = Math.random, rr = (a, b) => a + (b - a) * R();

  /* Включить можно только по нажатию — так требует браузер */
  A.init = function () {
    if (C) { if (C.state === 'suspended') C.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { C = A.ctx = new AC(); } catch (e) { return; }
    out = C.createGain(); out.gain.value = A.muted ? 0 : .9; const cp = C.createDynamicsCompressor(); cp.threshold.value = -16; cp.ratio.value = 5; cp.release.value = .18; out.connect(cp); cp.connect(C.destination);
    background = C.createGain(); background.connect(out);
    water = C.createBiquadFilter(); water.type = 'lowpass'; water.frequency.value = 18000; water.Q.value = .3; water.connect(background); dry = C.createGain(); dry.connect(water);
    const len = Math.floor(C.sampleRate * 1.7), ir = C.createBuffer(2, len, C.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / len, 2.6) * (i < 400 ? i / 400 : 1); } const cv = C.createConvolver(); cv.buffer = ir; wet = C.createGain(); wet.gain.value = .5; wet.connect(cv); cv.connect(water);
    nz = C.createBuffer(1, C.sampleRate * 2, C.sampleRate); { const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1; }
    musG = C.createGain(); musG.gain.value = .3; musG.connect(dry); musG.connect(wet);
    ambient(); A.ready = true; A.warm(); nextNote = C.currentTime + .3; A.setPlace(A.place); if (C.state === 'suspended') C.resume().catch(() => {});
  };
  A.mute = (m) => { A.muted = !!m; if (m) A.hush(); A.rain(); if (C) out.gain.setTargetAtTime(m ? 0 : .9, C.currentTime, .05); };
  A.sleep = (s) => { if (C) (s ? C.suspend() : C.resume()).catch(() => {}); };

  /* ------------------------------ кирпичики ------------------------------ */
  const env = (g, t, a, v, d, s) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, v), t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d + (s || 0)); };
  function tone(f0, f1, t, dur, v, type, o) {
    o = o || {}; const q = C.createOscillator(), g = C.createGain(); q.type = type || 'sine'; q.frequency.setValueAtTime(Math.max(20, f0), t); if (f1 !== f0) q.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur * (o.bend || 1)); env(g, t, o.a || .004, v, dur); let last = q;
    if (o.lp) { const f = C.createBiquadFilter(); f.type = o.ft || 'lowpass'; f.frequency.value = o.lp; f.Q.value = o.q || .7; q.connect(f); last = f; } last.connect(g); g.connect(dry); if (o.wet) { const w = C.createGain(); w.gain.value = o.wet; g.connect(w); w.connect(wet); } q.start(t); q.stop(t + dur + (o.a || 0) + .08); return q;
  }
  function noise(t, dur, v, f0, f1, o) {
    o = o || {}; const s = C.createBufferSource(), f = C.createBiquadFilter(), g = C.createGain(); s.buffer = nz; s.loop = true; f.type = o.type || 'bandpass'; f.Q.value = o.q || 1; f.frequency.setValueAtTime(f0, t); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur); env(g, t, o.a || .006, v, dur); s.connect(f); f.connect(g); g.connect(dry); if (o.wet) { const w = C.createGain(); w.gain.value = o.wet; g.connect(w); w.connect(wet); } s.start(t, R() * 1.5); s.stop(t + dur + (o.a || 0) + .1);
  }
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
  /* нотка музыкальной шкатулки */
  function box(n, t, v, det, g0) { const f = midi(n) * Math.pow(2, (det || 0) / 1200); for (const [k, a, d] of [[1, 1, 1.5], [2.76, .28, .5], [5.4, .12, .2], [4, .1, .7]]) { const q = C.createOscillator(), g = C.createGain(); q.frequency.value = f * k; env(g, t, .003, v * a, d); q.connect(g); g.connect(g0 || musG); q.start(t); q.stop(t + d + .1); } }
  const bub = (t, v, f) => { f = f || rr(260, 620); tone(f, f * rr(1.8, 2.8), t, rr(.05, .1), v || .06, 'sine', { a: .008, wet: .3 }); };

  /* ------------------------------ звуки ------------------------------ */
  const S = {
    tap: (t) => { tone(rr(300, 360), 130, t, .07, .22, 'sine'); noise(t, .05, .09, 900, 300, { type: 'lowpass' }); },
    open: (t) => { noise(t, .16, .12, 260, 900, { type: 'lowpass' }); tone(150, 260, t, .13, .16, 'sine'); },
    close: (t) => { noise(t, .13, .1, 800, 240, { type: 'lowpass' }); tone(240, 130, t, .11, .14, 'sine'); },
    no: (t) => { tone(170, 120, t, .12, .2, 'triangle'); tone(140, 95, t + .13, .16, .2, 'triangle'); },
    money: (t, n) => { const k = Math.min(9, 2 + Math.floor(Math.log2(1 + (n || 1)))); for (let i = 0; i < k; i++) { const q = t + i * rr(.035, .06); tone(rr(1500, 2700), rr(1300, 2300), q, rr(.06, .13), .05, 'triangle', { wet: .2 }); noise(q, .03, .04, 3800, 2600, { q: 3 }); } },
    soul: (t) => { [81, 85, 88].forEach((n, i) => box(n, t + i * .11, .16, 0, dry)); [81, 85, 88].forEach((n, i) => box(n, t + i * .11, .1, 0, wet)); },
    buy: (t) => { noise(t, .06, .2, 500, 200, { type: 'lowpass' }); tone(95, 60, t, .12, .35, 'sine'); box(88, t + .1, .16, 0, dry); box(93, t + .2, .16, 0, dry); },
    cast: (t) => { noise(t, .32, .26, 420, 2300, { q: 1.3, a: .12 }); tone(500, 900, t + .2, .28, .03, 'sawtooth', { lp: 1600 }); },
    plop: (t) => { tone(420, 95, t, .13, .35, 'sine'); noise(t, .22, .2, 1500, 400, { type: 'lowpass' }); for (let i = 0; i < 3; i++) bub(t + .1 + i * .07, .07); },
    splash: (t) => { noise(t, .5, .32, 2600, 380, { type: 'lowpass' }); noise(t + .03, .3, .12, 5200, 1800, { q: .6 }); tone(190, 60, t, .2, .28, 'sine'); for (let i = 0; i < 4; i++) bub(t + rr(.12, .5), .05); },
    splish: (t) => { noise(t, .16, .12, 2400, 700, { type: 'lowpass' }); bub(t + .05, .05); },
    dive: (t) => { noise(t, .9, .3, 1800, 130, { type: 'lowpass', a: .05 }); for (let i = 0; i < 9; i++) bub(t + rr(.05, 1.0), .06); },
    up: (t) => { noise(t, .75, .26, 160, 2400, { type: 'lowpass', a: .3 }); for (let i = 0; i < 6; i++) bub(t + rr(0, .5), .06); },
    bubble: (t) => bub(t, .05),
    notice: (t) => { tone(420, 520, t, .07, .09, 'triangle', { lp: 1400 }); tone(560, 690, t + .09, .09, .09, 'triangle', { lp: 1500 }); },
    love: (t) => { [76, 80, 83].forEach((n, i) => box(n, t + i * .07, .1, 0, dry)); },
    sniff: (t) => { for (let i = 0; i < 2; i++) noise(t + i * .17, .11, .2, 900, 2300, { q: 2.2, a: .05 }); },
    scare: (t) => { tone(760, 1350, t, .08, .14, 'square', { lp: 1700 }); tone(1300, 420, t + .08, .24, .13, 'square', { lp: 1700 }); },
    nope: (t) => { tone(230, 210, t, .1, .15, 'sawtooth', { lp: 700 }); tone(185, 165, t + .14, .15, .15, 'sawtooth', { lp: 650 }); },
    lunge: (t) => { tone(160, 520, t, .16, .16, 'triangle'); },
    bite: (t) => { noise(t, .05, .4, 1700, 700, { q: 1.4 }); tone(150, 48, t, .24, .5, 'sine'); noise(t + .07, .05, .25, 1200, 500); },
    hook: (t) => { tone(1750, 1690, t, .5, .12, 'triangle', { wet: .5 }); tone(2630, 2600, t, .35, .06, 'sine', { wet: .5 }); tone(90, 50, t, .2, .45, 'sine'); },
    slow: (t) => { tone(220, 55, t, .7, .24, 'sine', { wet: .5 }); noise(t, .6, .08, 600, 90, { type: 'lowpass' }); },
    crank: (t) => { noise(t, .018, .16, 2300, 1500, { q: 3 }); tone(300, 200, t, .02, .08, 'square', { lp: 1300 }); },
    surge: (t) => { for (let i = 0; i < 4; i++) tone(82, 62, t + i * .075, .07, .38, 'sine'); noise(t, .3, .12, 300, 900, { type: 'lowpass' }); },
    bell: (t) => { for (const [f, v] of [[1320, .12], [2640, .06], [3570, .04]]) tone(f, f, t, .7, v, 'sine', { wet: .4 }); },
    snap: (t) => { noise(t, .06, .5, 3200, 900, { q: .8 }); tone(980, 70, t, .55, .3, 'sawtooth', { lp: 2300, wet: .4 }); tone(120, 40, t, .3, .5, 'sine'); },
    slip: (t) => { tone(880, 170, t, .5, .16, 'triangle', { wet: .3 }); bub(t + .5, .1, 200); },
    chomp: (t) => { for (let i = 0; i < 3; i++) { noise(t + i * .13, .06, .32, 1100, 350, { q: 1.2 }); tone(130, 60, t + i * .13, .08, .3, 'sine'); } tone(110, 70, t + .5, .3, .2, 'sawtooth', { lp: 400 }); },
    nom: (t) => { noise(t, .07, .34, 1200, 380, { q: 1.2 }); tone(140, 62, t, .09, .3, 'sine'); noise(t + .08, .05, .14, 900, 420, { q: 1.4 }); },
    creep: (t) => { noise(t, .16, .07, 420, 250, { q: 7, wet: .8 }); tone(68, 60, t, .3, .16, 'sine', { wet: .5 }); },
    gone: (t) => { tone(210, 640, t, .7, .05, 'sine', { a: .55, wet: 1.5 }); },
    ring: (t) => { for (let k = 0; k < 2; k++) for (let i = 0; i < 14; i++) tone(i % 2 ? 1480 : 1190, i % 2 ? 1480 : 1190, t + k * .55 + i * .028, .05, .075, 'triangle', { wet: .15 }); },
    pick: (t) => { noise(t, .04, .25, 1300, 700, { q: 2 }); tone(210, 150, t, .05, .2, 'square', { lp: 900 }); },
    knock: (t) => { for (let i = 0; i < 3; i++) { tone(118, 58, t + i * .34, .16, .75, 'sine', { wet: .9 }); noise(t + i * .34, .04, .2, 500, 250, { type: 'lowpass', wet: .5 }); } },
    page: (t) => { noise(t, .22, .11, 2600, 5200, { q: .7, a: .06 }); noise(t + .13, .1, .08, 4200, 2200, { q: .8 }); },
    stamp: (t) => { tone(125, 48, t, .16, .7, 'sine'); noise(t, .07, .3, 700, 220, { type: 'lowpass' }); },
    gift: (t) => { [76, 81, 84, 88].forEach((n, i) => box(n, t + i * .12, .17, 0, dry)); },
    fan: (t) => { [69, 73, 76, 81, 85].forEach((n, i) => { box(n, t + i * .09, .17, 0, dry); }); box(88, t + .5, .2, 0, dry); box(81, t + .5, .16, 0, dry); },
    bad: (t) => { [64, 63, 62, 61].forEach((n, i) => tone(midi(n), midi(n) * .985, t + i * .21, i === 3 ? .7 : .19, .16, 'sawtooth', { lp: 800, wet: .3 })); },
    zone: (t, z) => { const f = [196, 165, 131, 98, 65, 262][z || 0]; for (const [k, v] of [[1, .26], [1.5, .1], [2.01, .12], [2.76, .06]]) tone(f * k, f * k * .985, t, 2.4, v, 'sine', { a: .05, wet: .9 }); },
    hand0: (t) => { noise(t, 1.5, .26, 60, 210, { type: 'lowpass', a: .8 }); tone(38, 52, t, 1.5, .4, 'sine', { a: .8 }); },
    hand1: (t) => { noise(t, .22, .3, 300, 1400, { type: 'lowpass' }); tone(90, 260, t, .16, .3, 'sine'); tone(60, 40, t + .2, .8, .3, 'sine'); },
    hand2: (t) => { tone(75, 36, t, .4, .8, 'sine', { wet: .5 }); noise(t, .2, .3, 500, 140, { type: 'lowpass' }); },
    water: (t) => { for (let i = 0; i < 6; i++) bub(t + i * rr(.05, .12), .06); },
    whoosh: (t) => { noise(t, .3, .16, 300, 1500, { q: 1, a: .12 }); },
    thud: (t) => { tone(95, 45, t, .2, .5, 'sine'); noise(t, .08, .15, 400, 150, { type: 'lowpass' }); },
    /* резинка, буквы, лбом об дверцу, скрип ткани. k — насколько сильно */
    boing: (t, k) => { k = k === undefined ? .6 : k; const f = rr(150, 190) * (1 + k * .4), v = .1 + .16 * k; for (let i = 0; i < 4; i++) tone(f * (i % 2 ? 1.5 : .9), f * (i % 2 ? .9 : 1.5), t + i * .075, .085, v * Math.pow(.62, i), 'triangle', { lp: 1500 }); tone(f * 2.1, f * 1.2, t, .34, .05 + .06 * k, 'sawtooth', { lp: 900 }); },
    tok: (t, k) => { k = k === undefined ? .6 : Math.min(1, k); tone(rr(300, 420), 150, t, .05, .1 + .2 * k, 'sine'); noise(t, .025, .05 + .1 * k, 900, 400, { type: 'lowpass' }); },
    bonk: (t, k) => { k = k === undefined ? .6 : Math.min(1, k); tone(rr(190, 230), 85, t, .12, .2 + .25 * k, 'sine'); noise(t, .04, .16, 700, 250, { type: 'lowpass' }); },
    creak: (t) => { const f = rr(210, 330); tone(f, f * 1.28, t, .1, .05, 'sawtooth', { lp: 760 }); noise(t, .09, .05, 900, 1500, { q: 4 }); },
    static: (t) => { for (let i = 0; i < 5; i++) noise(t + i * .05, .04, .1, rr(1200, 3600), rr(900, 3000), { q: 1.5 }); tone(rr(700, 1400), rr(500, 1900), t, .22, .025, 'sine'); }
  };
  S.creepy = S.gone;
  A.play = function (n, p) { if (!C || C.state !== 'running' || A.muted) return; if (A.sample(n)) return; const f = S[n]; if (f) f(C.currentTime + .005, p); };

  LC.addRecordings(A, () => ({ C, out, wet, dry }));

  /* ------------------------------ фон ------------------------------ */
  function loopNoise(type, f, q) { const s = C.createBufferSource(); s.buffer = nz; s.loop = true; const b = C.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q || .5; const g = C.createGain(); g.gain.value = 0; s.connect(b); b.connect(g); g.connect(dry); s.start(0, R()); return { f: b.frequency, g: g.gain }; }
  function ambient() {
    amb.sea = loopNoise('lowpass', 420); amb.hiss = loopNoise('bandpass', 2600, .5); amb.deep = loopNoise('lowpass', 130, 1.5); amb.breath = loopNoise('bandpass', 480, 1.1); amb.wind = loopNoise('bandpass', 700, 2.5);
    const o = C.createOscillator(), o2 = C.createOscillator(), g = C.createGain(); o.frequency.value = 41; o2.frequency.value = 41.7; g.gain.value = 0; o.connect(g); o2.connect(g); g.connect(dry); o.start(); o2.start(); amb.drone = { f: o.frequency, g: g.gain };
    creak = { o: C.createOscillator(), f: C.createBiquadFilter(), g: C.createGain() }; creak.o.type = 'sawtooth'; creak.f.type = 'bandpass'; creak.f.Q.value = 6; creak.g.gain.value = 0; creak.o.connect(creak.f); creak.f.connect(creak.g); creak.g.connect(dry); creak.o.start();
  }
  A.setPlace = function (p) { A.place = p; if (!C) return; const t = C.currentTime; water.frequency.setTargetAtTime(p === 'under' ? 1500 : 18000, t, .12); };
  /* каждый кадр: волны, пузыри, дыхание, скрип лески, шарманка */
  let bT = 1, wT = 3, cT = 0, ct = 0;
  A.step = function (dt) {
    if (!C || C.state !== 'running') return; const t = C.currentTime, p = A.place, z = A.zone || 0, set = (x, v, k) => x.g.setTargetAtTime(v, t, k || .4); ct += dt;
    if ((cT -= dt) < 0) {
      /* Голоса идут прямо в out. Приглушаем дождь, волны и шарманку на время фразы. */
      const talking = A.speaking();
      background.gain.setTargetAtTime(talking ? .64 : 1, t, talking ? .055 : .28);
      cT = .1; const w = .5 + .5 * Math.sin(ct * .62), w2 = .5 + .5 * Math.sin(ct * .37 + 2), pier = p === 'pier' || p === 'title';
      set(amb.sea, pier ? .1 + .13 * w * w2 : p === 'reel' ? .2 : 0); set(amb.hiss, pier ? .012 + .02 * Math.pow(w, 4) : p === 'reel' ? .035 : 0); set(amb.deep, p === 'under' ? .5 : p === 'room' ? .18 : 0); set(amb.drone, p === 'under' ? [0, .03, .08, .14, .2, 0][z] : 0); set(amb.wind, p === 'under' && z === 5 ? .1 + .08 * w : 0);
      const br = p === 'under' && z === 3 ? sat(.5 + .5 * Math.sin(ct * .9)) : 0; set(amb.breath, br * br * .13, .2); amb.breath.f.setTargetAtTime(330 + br * 420, t, .2);
    }
    if ((bT -= dt) < 0) { bT = p === 'under' ? rr(.2, 1.3) : p === 'room' ? rr(.12, .5) : rr(4, 11); if (p === 'under' || p === 'room') bub(t, p === 'room' ? .025 : .04); else if (p === 'pier') { const f = rr(70, 120); for (let i = 0; i < 5; i++) noise(t + i * rr(.02, .05), .03, .05, f * 6, f * 5, { q: 8 }); } }
    const k = A.tension, on = k > .3 ? (k - .3) / .7 : 0; creak.o.frequency.setTargetAtTime(36 + k * 70 + 14 * Math.sin(ct * 31), t, .02); creak.f.frequency.setTargetAtTime(500 + k * 1500, t, .05); creak.g.gain.setTargetAtTime(on * on * .2 * (.6 + .4 * Math.sin(ct * 23)), t, .03);
    music(t); void wT;
  };

  /* Шарманка: вальс в ля миноре. Чем глубже, тем медленнее и фальшивее */
  const MEL = [[76, 75, 76], [72, 0, 69], [71, 72, 74], [68, 0, 0], [74, 73, 74], [71, 0, 68], [69, 71, 72], [64, 0, 0], [77, 76, 77], [74, 0, 69], [76, 75, 76], [72, 0, 69], [65, 69, 75], [76, 74, 71], [69, 0, 0], [0, 0, 0],
    [81, 80, 81], [76, 0, 72], [79, 77, 76], [74, 0, 0], [77, 76, 74], [71, 0, 74], [72, 71, 69], [68, 0, 64], [65, 69, 72], [74, 0, 77], [76, 72, 69], [64, 0, 0], [71, 74, 77], [76, 0, 68], [69, 0, 0], [0, 0, 0]];
  const CH = [[45, 60, 64], [45, 60, 64], [40, 56, 62], [40, 56, 62], [40, 56, 62], [40, 56, 62], [45, 60, 64], [45, 60, 64], [38, 57, 62], [38, 57, 62], [45, 60, 64], [45, 60, 64], [41, 57, 63], [40, 56, 62], [45, 60, 64], [45, 60, 64]];
  let nextNote = 0, beat = 0;
  function music(t) {
    if (t - nextNote > 1) nextNote = t + .1; const p = A.place, z = A.zone || 0, up = p === 'under', slow = up ? 1 + z * .17 : p === 'room' ? 1.12 : A.night ? 1.16 : 1, sick = up ? z * 9 : A.night ? 9 : 3, vol = { pier: .2, title: .34, under: .2, reel: .0, room: .22, him: .3 }[p]; musG.gain.setTargetAtTime(vol === undefined ? .2 : vol, t, .5);
    while (nextNote < t + .22) {
      const bar = Math.floor(beat / 3) % MEL.length, b = beat % 3, c = CH[bar % 16], m = MEL[bar][b], w = rr(-sick, sick), q = nextNote + rr(0, .012);
      if (p !== 'reel') { if (b === 0) box(c[0], q, .3, w); else { box(c[1], q, .1, w); box(c[2], q + .01, .1, -w); } if (m && !(up && R() < z * .06)) box(m + (R() < z * .012 ? 1 : 0), q, .3, w + (up ? -z * 14 : 0)); }
      nextNote += .43 * slow * (b === 2 && bar % 8 === 7 ? 1.25 : 1); beat++;
    }
  }
})();
