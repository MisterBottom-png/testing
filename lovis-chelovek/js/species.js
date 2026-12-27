/* Кого можно поймать: внешность, где живёт, сколько стоит, на что клюёт. */
(function () {
  'use strict';
  const LC = window.LC, S = LC.S, TAU = LC.TAU;
  const { lerp, smooth, clamp, Rng } = LC;
  const { addHead, addBody, addEye, measure, humanRig } = LC.parts, { hand, frame, place } = LC.hands;

  const SKIN = ['#f6cfb2', '#f1c09c', '#e8b08a', '#d99a74', '#c08160', '#935f45', '#f7d9c3', '#efb997'];
  const HAIR = ['#2b1d16', '#4b3324', '#6d4426', '#a06a34', '#c39a52', '#8a8580', '#8f3a22', '#1c1716'];
  const GREY = ['#b9b4aa', '#d8d3c7', '#8f8a82', '#e6e1d5'];

  /* ступени глубины */
  LC.zones = [
    { id: 0, name: 'У берега', from: 0, to: 20 },
    { id: 1, name: 'Где темнеет', from: 20, to: 60 },
    { id: 2, name: 'Холодно', from: 60, to: 150 },
    { id: 3, name: 'Там кто-то дышит', from: 150, to: 400 },
    { id: 4, name: 'Дно', from: 400, to: 666 },
    { id: 5, name: 'Ниже дна', from: 666, to: 6666 }
  ];
  LC.rare = [
    { id: 0, name: 'обычный', c: '#8f9a6b' }, { id: 1, name: 'нечастый', c: '#3f93a8' }, { id: 2, name: 'редкий', c: '#c2577a' },
    { id: 3, name: 'жуткий', c: '#7a4fb0' }, { id: 4, name: 'единственный', c: '#d99a1f' }
  ];

  const base = (r) => {
    const skin = r.pick(SKIN);
    return { skin, hairC: r.pick(HAIR), nose: r.pick(['ball', 'big', 'long', 'hook', 'button', 'ball']), jaw: r.range(-.08, .34), hw: r.range(.92, 1.08), hl: r.range(.92, 1.1), eye: r.range(.9, 1.16), pup: r.range(.34, .48), smile: r.range(-.6, .9), ears: r.range(.8, 1.35), mw: r.range(.8, 1.2), eyeOdd: r.chance(.12), blush: r.range(.3, .8), tall: r.range(.94, 1.06) };
  };
  const mk = (r, o) => Object.assign(base(r), o);

  /* ---------------- особые тела ---------------- */

  /* Очередь: пятеро слиплись в одну змею */
  function buildQueue(rec, seed) {
    const r = new Rng(seed + 5), N = 5, D = .43, defs = { root: [null, [0, 0, 0]] };
    for (let i = 0; i < N; i++) {
      defs['s' + i] = [i ? 's' + (i - 1) : 'root', [0, .85, -D * i]];
      defs['h' + i] = ['s' + i, [0, 1.28, -D * i]];
      defs['m' + i] = ['h' + i, [0, 1.42, -D * i + .2]]; defs['q' + i] = ['h' + i, [0, 1.42, -D * i + .2]];
    }
    const rig = LC.makeRig(defs), sc = new LC.Sculpt(seed, { skinned: true, lump: .01 });
    let top = 0, m0 = null, q0 = null;
    for (let i = 0; i < N; i++) {
      const q = mk(r, i ? r.pick([
        { hair: 'comb', top: '#8d8468', bottom: '#4a4238', glasses: 1 }, { hat: 'scarf', hatC: '#b2455a', hatC2: '#e7c46a', top: '#6f7f9c', bottom: '#4d4152', bags: 1 },
        { hair: 'short', top: '#4f7a66', bottom: '#3a3f55' }, { hat: 'beanie', hatC: '#40618c', hatC2: '#d8d0bf', top: '#a34f3a', bottom: '#3b3532' },
        { hair: 'bob', top: '#c08aa0', bottom: '#5b3a52', lash: 1, lipC: '#b3263a' }, { hair: 'sides', mustache: 1, top: '#c9b48a', bottom: '#51603f' }
      ]) : { hat: 'scarf', hatC: r.pick(['#3f8f7a', '#8a5fa8', '#d0703a']), hatC2: '#f0d9a0', top: '#7a6a8c', bottom: '#4d4152', bags: 1, lip: 1.3, lipC: '#c22a4a' });
      q.armless = 'B'; q.smile = r.range(-1, -.2); q.brow = 1.1; q.leg = r.range(.85, 1.05); q.fat = r.range(.85, 1.35);
      const m = measure(q), seg = rig.index['s' + i], hd = rig.index['h' + i], mo = rig.index['m' + i], li = rig.index['q' + i];
      const B = (n) => (n === 'mouth' ? mo : n === 'lips' ? li : /^(head|eye|lid|brow)/.test(n) ? hd : seg);
      sc.off = [0, 0, -D * i];
      addBody(sc, q, m, B); addHead(sc, q, [0, m.headY, 0], m.hs, B);
      for (const s of [1, -1]) {
        const e = i === 0 ? [[s * m.ax, m.sh, 0], [s * (m.ax + .1), m.sh - .19, .08], [s * .16, m.sh - .15, .25]] : [[s * m.ax, m.sh, 0], [s * (m.ax + .07), m.sh - .05, .2], [s * (m.ax - .02), m.sh + .07, .4]];
        sc.add(S.tube(e, [.075, .065, .055], { radial: 9, segs: 7 }), { color: q.top, bone: seg, lump: .006 });
        hand(sc, i ? frame(s, e[2], [-s * .12, -.3, .95], [-s * .95, 0, 0]) : frame(s, [s * .15, m.sh - .15, .25], [-s, .04, .1], [0, .94, -.34]), 1.12, q.skin, { bone: seg });
      }
      if (i === 0) { const F = frame(1, [0, m.sh - .15, .25], [-1, 0, 0], [0, .965, .26]); sc.add(place(F, S.box(.008, .19, .25, .003, 1), [.034, 0, .1]), { color: '#f4efe2', bone: seg, lump: .002 }); for (let k = 0; k < 5; k++) sc.add(place(F, S.box(.004, k ? .13 : .08, k ? .009 : .018, .001, 1), [.0285, 0, .19 - k * .027]), { color: k ? '#8a857c' : '#a3262a', bone: seg, lump: 0, noAO: true }); }
      if (!i) { top = m.top; m0 = m; q0 = q; }
    }
    sc.off = [0, 0, 0];
    /* хвост и головы болтаются сами */
    const by = rig.by, flop = {}; for (let i = 0; i < N; i++) { if (i) flop['s' + i] = { dir: [0, -.14, -D], len: .3, k: 14, c: 2.2, max: .34 }; flop['h' + i] = { dir: [0, .2, 0], len: .16, k: 80, c: 4, max: .5 }; }
    return {
      flop, geo: sc.geometry({ cell: .06, ao: .7 }), rig, m: m0, height: top, upright: { s1: .26, s2: .34, s3: .42, s4: .5 }, hook: [0, m0.neck + .02, -.12], scruff: { rec: q0, bone: 's0', head: 'h0', w: .24, wide: .2, lim: -.34 },
      anim(b, t, pose, k, P) {
        const w = t * (pose === 'struggle' ? 9 : 3), a = pose === 'struggle' ? .42 : pose === 'dangle' ? .1 : .2;
        for (let i = 0; i < N; i++) {
          /* висят лесенкой: каждый держится за того, кто впереди, и он чуть ниже */
          if (i) { const r = by['s' + i].userData.rest; by['s' + i].position.set(r.x, r.y - (P && P.hung ? .13 : 0), r.z); }
          by['s' + i].rotation.set(pose === 'dangle' ? (i ? -.05 - .04 * Math.sin(t * 2 + i) : 0) : .05 * Math.sin(w * .7 - i), i ? a * Math.sin(w - i * .9) : 0, pose === 'dangle' ? .06 * Math.sin(t * 2.2 + i) : .05 * Math.sin(w - i));
          by['h' + i].rotation.set(.05 * Math.sin(t * 1.3 + i), .4 * Math.sin(t * .8 + i * 1.7), .06 * Math.sin(t + i));
          const tk = P.talk > 0 ? .3 + .8 * Math.abs(Math.sin(t * 13 + i * 2)) : .28 + .5 * Math.max(0, Math.sin(t * 2.2 + i * 2.6) - .4);
          LC.setMouth(by['m' + i], by['q' + i], P.scare ? 1.1 : tk);
        }
      }
    };
  }

  /* Официальное лицо: одно большое лицо на маленьких ножках */
  function buildFace(rec, seed) {
    const K = 2.5, U = .42, Y = 1.02 + U, defs = { /* U — на сколько голову подняли, чтобы было видно ножки */
      root: [null, [0, 0, 0]], hips: ['root', [0, .3 + U, 0]], head: ['hips', [0, .34 + U, 0]], mouth: ['head', [0, Y - .15 * K, .2 * K]], lips: ['head', [0, Y - .15 * K, .2 * K]],
      eyeL: ['head', [.098 * K, Y + .075 * K, .225 * K]], eyeR: ['head', [-.098 * K, Y + .075 * K, .225 * K]], lidL: ['head', [.098 * K, Y + .075 * K, .225 * K]], lidR: ['head', [-.098 * K, Y + .075 * K, .225 * K]],
      browL: ['head', [.1 * K, Y + .21 * K, .25 * K]], browR: ['head', [-.1 * K, Y + .21 * K, .25 * K]],
      legL: ['hips', [.2, .3 + U, 0]], legR: ['hips', [-.2, .3 + U, 0]], armL: ['head', [.72, .72 + U, .1]], armR: ['head', [-.72, .72 + U, .1]]
    };
    const rig = LC.makeRig(defs), sc = new LC.Sculpt(seed, { skinned: true, lump: .012 }), B = (n) => rig.index[n];
    addHead(sc, rec, [0, Y, 0], K, B);
    for (const s of [1, -1]) {
      const n = s > 0 ? 'L' : 'R';
      sc.add(S.tube([[s * .2, .36 + U, 0], [s * .205, .4, .02], [s * .2, .24, 0]], [.115, .1, .095], { radial: 10, segs: 6 }), { color: '#2b2f3d', bone: B('leg' + n) }); sc.add(S.tube([[s * .2, .28, 0], [s * .2, .08, 0]], [.062, .056], { radial: 9, segs: 3 }), { color: '#f1ece0', bone: B('leg' + n), lump: .005 });
      sc.add(S.ball(11, 8), { at: [s * .2, .06, .06], scale: [.09, .062, .17], color: '#14100e', gloss: .8, bone: B('leg' + n), lump: .004 });
      const a = [[s * .7, .72 + U, .1], [s * .86, .56 + U, .2], [s * .84, .42 + U, .34]];
      sc.add(S.tube(a, [.07, .06, .055], { radial: 9, segs: 6 }), { color: '#2b2f3d', bone: B('arm' + n) });
      hand(sc, s > 0 ? frame(1, [.84, .42 + U, .35], [0, -.8, .6], [0, .6, .8]) : frame(-1, [-.84, .42 + U, .35], [.1, -.3, .95], [0, .95, .3]), 1.42, rec.skin, { bone: B('arm' + n) }, s > 0 ? null : { t: 'stamp' });
      sc.add(S.tube([[s * .03, .2 + U, .5], [s * .2, .27 + U, .52], [s * .42, .4 + U, .46]], [.03, .06, .04], { radial: 7, segs: 6, flat: .45 }), { color: '#f1ece0', bone: B('head') });
    }
    sc.add(S.ball(9, 7), { at: [0, .19 + U, .57], scale: [.06, .05, .045], color: '#7c1f2b', bone: B('head') });
    sc.add(S.tube([[0, .15 + U, .57], [0, .02 + U, .6], [0, U - .12, .6]], [.035, .06, .08], { radial: 8, segs: 5, flat: .32, up: [0, 0, 1] }), { color: '#7c1f2b', bone: B('head') });
    return {
      face: [0, Y, 0, .82], hit: { armL: ['head'], armR: ['head'] }, flop: { legL: { dir: [0, -.66, .05], len: .36, k: 6, c: 1.6, max: .9 }, legR: { dir: [0, -.66, .05], len: .36, k: 6, c: 1.6, max: .9 }, armL: { dir: [.14, -.34, .25], len: .22, k: 24, c: 2.6, max: 1.1 }, armR: { dir: [-.14, -.34, .25], len: .22, k: 24, c: 2.6, max: 1.1 } },
      geo: sc.geometry({ cell: .06, ao: .65 }), rig, m: { hs: K }, height: 1.95 + U, hook: [0, 1.9 + U, -.1],
      /* держат за чуб */
      scruff: { bone: 'head', look: { color: rec.hairC }, path: (T) => [[1.72 + U, -.2, .2, .1], [1.86 + U, -.2, .27, .13], [1.97 + U, -.17, .2, .1], [2.08 + U, -.13, .1 + T * .3, .06 + T * .2]], tip: [0, 2.28 + U, -.1] },
      anim(b, t, pose, k) {
        const f = pose === 'struggle' ? 13 : pose === 'dangle' ? 6 : 5, s = Math.sin(t * f), a = pose === 'stand' || pose === 'sit' ? 0 : pose === 'dangle' ? .3 : .5;
        b.legL.rotation.x = -a * s; b.legR.rotation.x = a * s; b.armL.rotation.set(.3 * s, 0, .2 + .2 * s); b.armR.rotation.set(-.4 - .3 * s, 0, -.2);
        b.head.rotation.set(.03 * Math.sin(t * 1.1), .05 * Math.sin(t * .8), (pose === 'struggle' ? .2 : .05) * Math.sin(t * f * .5));
      }
    };
  }

  /* Правая рука директора: ходит на двух пальцах в ботинках */
  function buildHand(rec, seed) {
    const defs = {
      root: [null, [0, 0, 0]], palm: ['root', [0, .86, 0]], legL: ['palm', [.13, .72, .02]], shinL: ['legL', [.15, .4, .1]], legR: ['palm', [-.05, .72, .02]], shinR: ['legR', [-.07, .4, .1]],
      thumb: ['palm', [.34, 1.02, .05]], ring: ['palm', [-.2, .76, .02]], pinky: ['palm', [-.31, .84, .0]],
      eyeL: ['palm', [.12, 1.06, .17]], eyeR: ['palm', [-.09, 1.06, .17]], lidL: ['palm', [.12, 1.06, .17]], lidR: ['palm', [-.09, 1.06, .17]], mouth: ['palm', [.01, .87, .16]]
    };
    const rig = LC.makeRig(defs), sc = new LC.Sculpt(seed, { skinned: true, lump: .012 }), B = (n) => rig.index[n], c = rec.skin, nail = LC.mix(c, '#f6ded0', .6);
    sc.add(S.box(.66, .6, .3, .14, 3), { at: [0, .98, 0], color: c, bone: B('palm'), lump: .016 });
    sc.add(S.tube([[0, 1.18, 0], [0, 1.45, -.02]], [.24, .2], { radial: 14, segs: 3, cap: .2 }), { color: c, bone: B('palm') });
    sc.add(S.lathe([[0, 1.3], [.27, 1.3], [.3, 1.33], [.31, 1.6], [.27, 1.62], [.24, 1.56], [0, 1.54]], 20), { color: '#f1ece0', bone: B('palm') });
    sc.add(S.lathe([[0, 1.46], [.33, 1.46], [.36, 1.5], [.4, 1.95], [.34, 1.97], [.3, 1.7], [0, 1.6]], 20), { color: '#2b2f3d', bone: B('palm') });
    sc.add(S.ball(8, 6), { at: [.2, 1.44, .24], scale: .04, color: '#e2b23a', gloss: .9, bone: B('palm'), lump: 0 });
    sc.add(S.torus(.235, .035, 20, 6), { at: [0, 1.24, 0], color: '#6b4a24', bone: B('palm') }); sc.add(S.ball(14, 6), { at: [0, 1.24, .25], scale: [.085, .085, .03], color: '#e8e1cd', gloss: .7, bone: B('palm'), lump: 0 });
    for (const s of [1, -1]) {
      const n = s > 0 ? 'L' : 'R', x = s > 0 ? .13 : -.05, dx = s > 0 ? .02 : -.02;
      sc.add(S.tube([[x, .78, .02], [x + dx, .4, .1], [x + dx * 1.5, .1, .02]], [.1, .088, .076], { radial: 10, segs: 9 }), { color: c, bone: (X, Y, Z, t) => [B('leg' + n), B('shin' + n), smooth(.4, .6, t)], lump: .008 });
      sc.add(S.ball(11, 8), { at: [x + dx * 1.5, .06, .08], scale: [.1, .07, .18], color: '#14100e', gloss: .8, bone: B('shin' + n), lump: .004 });
      const E = [s > 0 ? .12 : -.09, 1.06, .17];
      addEye(sc, E, .095, { eye: B('eye' + n), lid: B('lid' + n), lidC: LC.mix(c, '#8a4a3a', .18), pup: .38 });
    }
    sc.add(S.tube([[.3, 1.08, .03], [.46, .98, .08], [.5, .78, .12]], [.1, .09, .075], { radial: 10, segs: 7 }), { color: c, bone: B('thumb') }); sc.add(S.ball(8, 5), { at: [.545, .79, .15], scale: [.02, .05, .045], color: nail, gloss: .4, bone: B('thumb'), lump: 0 });
    sc.add(S.tube([[-.2, .78, .02], [-.23, .6, .14], [-.2, .66, .27]], [.09, .085, .07], { radial: 9, segs: 7 }), { color: c, bone: B('ring') }); sc.add(S.torus(.095, .022, 14, 6), { at: [-.225, .64, .1], rot: [.9, 0, .1], color: '#e2b23a', gloss: .9, bone: B('ring'), lump: 0 });
    sc.add(S.tube([[-.31, .86, 0], [-.42, .72, .1], [-.42, .8, .22]], [.078, .07, .06], { radial: 9, segs: 7 }), { color: c, bone: B('pinky') });
    sc.add(S.puff(S.oval(.1, .045, 14), .05), { at: [.01, .87, .16], color: '#3d0f14', gloss: .4, bone: B('mouth'), lump: 0 }); sc.add(S.box(.12, .022, .03, .008, 1), { at: [.01, .892, .178], color: '#efe6c9', bone: B('mouth'), lump: 0 });
    return {
      face: [0, 1, 0, .46], flop: { legL: { to: 'shinL', len: .22, k: 5, c: 1.5, max: 1.4 }, legR: { to: 'shinR', len: .22, k: 5, c: 1.5, max: 1.4 }, shinL: { dir: [0, -.34, 0], len: .2, k: 6, c: 1.8, max: 1.4, bend: 1 }, shinR: { dir: [0, -.34, 0], len: .2, k: 6, c: 1.8, max: 1.4, bend: 1 }, thumb: { dir: [.18, -.24, .06], len: .16, k: 60, c: 3.4, max: .6 }, ring: { dir: [0, -.1, .2], len: .14, k: 70, c: 3.4, max: .5 }, pinky: { dir: [-.1, -.08, .2], len: .14, k: 60, c: 3.2, max: .6 } },
      geo: sc.geometry({ cell: .06, ao: .65 }), rig, m: { hs: 1 }, height: 1.97, hook: [0, 1.95, -.2],
      /* держат за рукав: он собрался в пучок */
      scruff: { bone: 'palm', look: { color: '#2b2f3d' }, path: (T) => [[1.8, 0, .33, .33], [1.95, 0, .375, .375], [2.04, 0, .31, .31], [2.15, -.01, .17, .17], [2.27, -.01, .07 + T * .4, .07 + T * .4]], tip: [0, 2.45, 0], n: 13, fold: .2 },
      anim(b, t, pose) {
        const f = pose === 'struggle' ? 13 : 5, s = Math.sin(t * f), c2 = Math.cos(t * f), a = pose === 'stand' ? 0 : pose === 'sit' ? .05 : .6;
        b.legL.rotation.x = -a * s; b.legR.rotation.x = a * s; b.shinL.rotation.x = .1 + a * .9 * Math.max(0, c2); b.shinR.rotation.x = .1 + a * .9 * Math.max(0, -c2);
        b.thumb.rotation.set(0, 0, .15 + .2 * Math.sin(t * 2)); b.ring.rotation.x = .1 * Math.sin(t * 2.3); b.pinky.rotation.set(.2 * Math.sin(t * 1.7), 0, -.1); b.palm.rotation.set(.04 * Math.sin(t), .1 * s * a, (pose === 'struggle' ? .25 : .07) * s);
      }
    };
  }

  /* Скелет в шкафу */
  function buildCloset(rec, seed) {
    const defs = {
      root: [null, [0, 0, 0]], box: ['root', [0, .9, 0]], doorL: ['box', [.42, 1.05, .27]], doorR: ['box', [-.42, 1.05, .27]], legL: ['root', [.26, .3, 0]], legR: ['root', [-.26, .3, 0]],
      skull: ['box', [0, 1.32, .02]], mouth: ['skull', [0, 1.24, .1]], armL: ['box', [.2, 1.1, .05]], armR: ['box', [-.2, 1.1, .05]]
    };
    const rig = LC.makeRig(defs), sc = new LC.Sculpt(seed, { skinned: true, lump: .01 }), B = (n) => rig.index[n], wd = LC.marble(rec.wood, LC.shade(rec.wood, .7), 3.2, .05), bn = '#ece2c6', dk = '#1d1410';
    const bx = (w, h, d, at, c, o) => sc.add(S.box(w, h, d, .025, 2), Object.assign({ at, color: c || wd, bone: B('box') }, o || {}));
    bx(.96, .06, .56, [0, .33, 0]); bx(1.02, .08, .62, [0, 1.78, 0]); bx(.06, 1.44, .54, [.45, 1.05, 0]); bx(.06, 1.44, .54, [-.45, 1.05, 0]); bx(.92, 1.42, .04, [0, 1.05, -.25], dk);
    sc.add(S.tube([[-.42, 1.62, 0], [.42, 1.62, 0]], .018, { radial: 6, segs: 2 }), { color: '#b9bcc0', gloss: .5, bone: B('box') });
    [['#8c3b3b', .27], ['#3f5f7d', -.26], ['#7a7f4a', -.33]].forEach(([c, x]) => sc.add(S.tube([[x, 1.55, -.05], [x, 1.1, -.05], [x, .72, -.05]], [.05, .1, .12], { radial: 9, segs: 6, flat: .5, up: [1, 0, 0] }), { color: c, bone: B('box') }));
    for (const s of [1, -1]) {
      const n = s > 0 ? 'L' : 'R', D = B('door' + n);
      sc.add(S.box(.41, 1.38, .05, .02, 2), { at: [s * .215, 1.05, .285], color: wd, bone: D }); sc.add(S.box(.28, .5, .03, .015, 1), { at: [s * .215, 1.36, .315], color: LC.shade(rec.wood, .8), bone: D }); sc.add(S.box(.28, .5, .03, .015, 1), { at: [s * .215, .74, .315], color: LC.shade(rec.wood, .8), bone: D });
      sc.add(S.ball(9, 7), { at: [s * .05, 1.05, .335], scale: .032, color: '#d9b04a', gloss: .8, bone: D, lump: 0 });
      sc.add(S.tube([[s * .26, .34, 0], [s * .27, .18, .03], [s * .26, .06, 0]], [.05, .032, .04], { radial: 8, segs: 5 }), { color: bn, bone: B('leg' + n) });
      sc.add(S.ball(11, 8), { at: [s * .26, .05, .06], scale: [.085, .06, .15], color: rec.shoeC, bone: B('leg' + n) });
      const A = B('arm' + n), p = [[s * .2, 1.12, .05], [s * .31, .95, .2], [s * .36, 1.08, .36]];
      sc.add(S.tube(p.slice(0, 2), [.032, .024, .032], { radial: 7, segs: 4 }), { color: bn, bone: A }); sc.add(S.tube(p.slice(1), [.032, .022, .028], { radial: 7, segs: 4 }), { color: bn, bone: A });
      for (let i = 0; i < 4; i++) sc.add(S.tube([p[2], [p[2][0] + s * (.03 - i * .03), p[2][1] + .06, p[2][2] + .03], [p[2][0] + s * (.05 - i * .045), p[2][1] + .1, p[2][2] + .07]], [.014, .012, .009], { radial: 5, segs: 4 }), { color: bn, bone: A, lump: .001 });
      sc.add(S.ball(10, 8), { at: [s * .062, 1.385, .122], scale: [.05, .058, .05], color: dk, bone: B('skull'), lump: .002 }); sc.add(S.ball(6, 5), { at: [s * .062, 1.38, .172], scale: .014, color: '#ffd46b', glow: 1, bone: B('skull'), lump: 0, noAO: true });
    }
    sc.add(S.warp(S.ball(16, 12), (x, y, z) => [x * .155 * (1 - .12 * smooth(0, -1, y)), y * .17, z * .16]), { at: [0, 1.39, .01], color: bn, bone: B('skull') });
    sc.add(S.puff([[0, .035], [.022, -.02], [-.022, -.02]], .03, { mid: [0, 0] }), { at: [0, 1.32, .155], color: dk, bone: B('skull'), lump: 0 });
    for (let i = 0; i < 6; i++) { const x = lerp(-.06, .06, i / 5); sc.add(S.box(.02, .035, .02, .006, 1), { at: [x, 1.265, .125 - x * x * 5], color: '#fbf4df', bone: B('skull'), lump: 0 }); sc.add(S.box(.02, .03, .02, .006, 1), { at: [x, 1.225, .125 - x * x * 5], color: '#fbf4df', bone: B('mouth'), lump: 0 }); }
    sc.add(S.tube([[.1, 1.27, 0], [.07, 1.19, .1], [0, 1.18, .13], [-.07, 1.19, .1], [-.1, 1.27, 0]], .028, { radial: 7, segs: 8 }), { color: bn, bone: B('mouth') });
    sc.add(S.tube([[0, 1.24, -.04], [0, .9, -.06], [0, .6, -.03]], .035, { radial: 7, segs: 6 }), { color: bn, bone: B('box') });
    for (let i = 0; i < 4; i++) sc.add(S.warp(S.torus(1, .1, 16, 5), (x, y, z) => [x * (.15 - i * .008), y * .17, z * .1]), { at: [0, 1.1 - i * .085, 0], color: bn, bone: B('box'), lump: .003 });
    sc.add(S.ball(10, 7), { at: [0, .66, -.02], scale: [.13, .07, .08], color: bn, bone: B('box') });
    return {
      face: [0, 1.32, 0, .54], flop: { doorL: { dir: [-.41, 0, 0], len: .26, k: 5, c: .8, axis: 1, lo: .02, hi: 2.3, max: 9 }, doorR: { dir: [.41, 0, 0], len: .26, k: 5, c: .8, axis: 1, lo: -2.3, hi: -.02, max: 9 }, legL: { dir: [0, -.28, .03], len: .2, k: 6, c: 1.6, max: 1.3 }, legR: { dir: [0, -.28, .03], len: .2, k: 6, c: 1.6, max: 1.3 }, skull: { dir: [0, .2, 0], len: .15, k: 90, c: 3, max: .5 }, armL: { dir: [.12, -.12, .2], len: .2, k: 14, c: 2, max: 1 }, armR: { dir: [-.12, -.12, .2], len: .2, k: 14, c: 2, max: 1 } },
      geo: sc.geometry({ cell: .055, ao: .75 }), rig, m: { hs: .6 }, height: 1.86, hook: [0, 1.82, 0],
      /* шкаф держат за петлю на крышке */
      scruff: { bone: 'box', make(sc, r) { const w = .024, R = .05 + r * 1.5, y = 1.83 + w + R; sc.add(S.box(.2, .03, .13, .01, 2), { at: [0, 1.83, 0], color: '#8f9499', gloss: .6, lump: .002 }); for (const x of [-.075, .075]) sc.add(S.ball(8, 5), { at: [x, 1.847, 0], scale: [.018, .01, .018], color: '#5d6266', gloss: .6, lump: 0 }); sc.add(S.torus(R, w, 22, 8), { at: [0, y, 0], rot: [Math.PI / 2, 0, 0], color: '#a8aeb4', gloss: .7, lump: .001 }); return { sc, tip: [0, y + R - w - r, 0], base: [0, 1.83, 0], bone: 'box', hard: 1 }; } },
      anim(b, t, pose, k, P) {
        const f = pose === 'struggle' ? 12 : 4.6, s = Math.sin(t * f), a = pose === 'stand' || pose === 'sit' ? 0 : .7;
        b.legL.rotation.x = -a * s; b.legR.rotation.x = a * s;
        const o = pose === 'struggle' ? 1.2 + .5 * s : P.talk > 0 ? 1.5 : 1.05 + .35 * Math.sin(t * .9);
        b.doorL.rotation.y = o; b.doorR.rotation.y = -o; b.box.rotation.z = (pose === 'struggle' ? .16 : .04) * s;
        b.skull.rotation.set(.05 * Math.sin(t * 1.3), .35 * Math.sin(t * .8), .1 * Math.sin(t)); b.armL.rotation.x = .2 * Math.sin(t * 2.1); b.armR.rotation.x = .2 * Math.sin(t * 1.7 + 2);
        b.mouth.position.y = b.mouth.userData.rest.y - (P.talk > 0 ? .03 * Math.abs(Math.sin(t * 17)) : P.scare ? .05 : .008 * Math.max(0, Math.sin(t * 9)));
      }
    };
  }

  /* Совещание: три головы на одном теле */
  function buildMeeting(rec, seed) {
    rec.acc = [['hand', { t: 'papers', s: 1 }], ['hand', { t: 'mug', s: -1 }]]; rec.low = .5;
    const r = new Rng(seed + 3), m = measure(Object.assign(rec, { wide: 1.75, fat: 1.35 })), d = {}, hx = [0, .47, -.47], hy = [m.headY + .06, m.headY - .05, m.headY - .05];
    const rig0 = humanRig(m), names = Object.keys(rig0.index), abs = {};
    names.forEach((n) => { const b = rig0.by[n]; let p = b, q = [0, 0, 0]; while (p && p.isBone) { q = [q[0] + p.position.x, q[1] + p.position.y, q[2] + p.position.z]; p = p.parent; } abs[n] = q; });
    names.forEach((n) => { const p = rig0.by[n].parent; d[n] = [p && p.isBone ? p.name : null, abs[n]]; });
    for (let i = 1; i < 3; i++) { d['head' + i] = ['chest', [hx[i] * .8, m.neck, 0]]; d['mouth' + i] = ['head' + i, [hx[i], hy[i] - .15 * m.hs, .2 * m.hs]]; d['lips' + i] = ['head' + i, [hx[i], hy[i] - .15 * m.hs, .2 * m.hs]]; for (const n of ['eyeL', 'eyeR', 'lidL', 'lidR', 'browL', 'browR']) d[n + i] = ['head' + i, [abs[n][0] + hx[i], abs[n][1] - m.headY + hy[i], abs[n][2]]]; }
    const rig = LC.makeRig(d), sc = new LC.Sculpt(seed, { skinned: true, lump: .01 }), B = (n) => rig.index[n];
    addBody(sc, rec, m, B);
    const looks = [
      { hair: 'comb', glasses: 1, smile: -.7, nose: 'big', chin2: 1 }, { hair: 'bob', lash: 1, lipC: '#b3263a', smile: -.2, nose: 'hook' }, { hair: 'spike', smile: .9, teeth: 7, nose: 'long', bags: 1 }
    ];
    for (let i = 0; i < 3; i++) {
      const q = mk(r, looks[i]), at = [hx[i], i ? hy[i] : m.headY, 0], f = (n) => B(i ? n + i : n);
      addHead(sc, q, at, m.hs * .92, f);
      if (i) sc.add(S.tube([[hx[i] * .55, m.sh - .02, -.02], [hx[i] * .85, m.neck, 0], [hx[i], hy[i] - .2 * m.hs, 0]], [.1, .085, .09], { radial: 10, segs: 5 }), { color: q.skin, bone: (x, y, z, t) => [B('chest'), B('head' + i), smooth(.2, .8, t)] });
      const X = hx[i] * .42, b = B('chest'), z = (y) => m.front(y, X) + .02, c = ['#a3262a', '#2b6a7a', '#c08a2b'][i];
      sc.note(['tie', 'badge', 'tag'][i], () => sc.add(S.tube([0, 1, 2, 3, 4].map((k) => { const y = lerp(m.neck - .1, m.hip + .05, k / 4); return [X * (1 + .05 * Math.min(1, k)), y, z(y) + .006]; }), [.022, .038, .05], { radial: 8, segs: 7, flat: .32, up: [0, 0, 1] }), { color: c, bone: (x, y) => [B('hips'), b, smooth(m.hip, m.chest, y)] }));
    }
    return {
      face: [0, m.headY, 0, .8], geo: sc.geometry({ cell: .06, ao: .7 }), rig, m, height: m.top, hook: [0, m.neck + .02, m.back(m.neck - .1) * .75],
      after(b, t, P) {
        const F = P.fl, w = F && P.hung && (F.head.x.lengthSq() > F.neck.x.lengthSq() ? F.head.x : F.neck.x), who = P.turn3 = Math.floor(t * 1.1) % 3; /* говорят по очереди: хвостик пузыря прыгает от головы к голове */
        for (let i = 1; i < 3; i++) {
          const n = (x) => b[x + i], on = P.talk > 0 && who === i;
          n('head').rotation.set(.06 * Math.sin(t * 1.2 + i), (i === 1 ? -.45 : .45) + .3 * Math.sin(t * .7 + i * 2), (i === 1 ? -.14 : .14) + .06 * Math.sin(t + i)); if (w) { n('head').rotation.x += clamp(w.x * 1.8, -.5, .5); n('head').rotation.z += clamp(w.z * (i === 1 ? 2.2 : 1.6), -.5, .5); }
          n('eyeL').rotation.y = n('eyeR').rotation.y = .5 * Math.sin(t * .6 + i * 3); n('lidL').rotation.x = n('lidR').rotation.x = P.scare ? -.75 : (Math.sin(t * 1.1 + i * 2.2) > .97 ? 1.4 : -.1);
          LC.setMouth(n('mouth'), n('lips'), P.scare ? 1.1 : (on || Math.sin(t * .9 + i * 2) > .55) ? .3 + .7 * Math.abs(Math.sin(t * 15 + i)) : i === 2 ? .6 : .28);
        }
        if (P.talk > 0 && who) LC.setMouth(b.mouth, b.lips, .28);
      }
    };
  }

  /* Сбежавшая невеста: платье дышит, как медуза */
  function brideExtra(sc, m, B, rig) {
    const c = '#f3ede3', bone = B('hips'), y0 = m.hip + .02, ribs = 12;
    const bell = [[0, y0 + .16], [.2, y0 + .12], [.34, y0 + .02], [.56, y0 - .16], [.74, y0 - .4], [.8, y0 - .6], [.76, y0 - .62], [.66, y0 - .4], [.45, y0 - .16], [0, y0 - .02]];
    sc.add(S.warp(S.lathe(bell, 36), (x, y, z) => { const a = Math.atan2(z, x), k = 1 + .06 * Math.sin(a * ribs) * smooth(y0, y0 - .5, y); return [x * k, y + .03 * Math.sin(a * ribs + 1) * smooth(y0 - .3, y0 - .6, y), z * k]; }), { color: (x, y, z) => LC.mix(c, '#e9bcc6', smooth(y0 - .3, y0 - .62, y) * .7), bone, lump: .014, gloss: .25 });
    /* под платьем не пусто: пышная нижняя юбка в складку и две оборки, из них растут ноги в чулках */
    const frill = (P, n, amp, col, col2) => sc.add(S.warp(S.lathe(P, 60), (x, y, z) => { const a = Math.atan2(z, x), r = Math.hypot(x, z), w = Math.sin(a * n) * amp * smooth(.12, .5, r); return [x * (1 + w * .35), y + w * .6, z * (1 + w * .35)]; }), { color: (x, y, z) => LC.mix(col, col2, .5 + .5 * Math.sin(Math.atan2(z, x) * n)), bone, lump: .006, gloss: .15 });
    frill([[0, y0 - .26], [.34, y0 - .28], [.6, y0 - .44], [.71, y0 - .56], [.69, y0 - .6], [.5, y0 - .53], [.26, y0 - .46], [0, y0 - .44]], 18, .09, '#fbf6ec', '#efc4cd');
    frill([[.2, y0 - .36], [.46, y0 - .41], [.55, y0 - .55], [.53, y0 - .575], [.4, y0 - .5], [.18, y0 - .45], [.2, y0 - .36]], 14, .12, '#fffaf0', '#f3d3da'); frill([[.02, y0 - .36], [.27, y0 - .41], [.35, y0 - .56], [.33, y0 - .585], [.2, y0 - .5], [.01, y0 - .46], [.02, y0 - .36]], 11, .14, '#fbf1ea', '#e9aebb');
    /* щупальца растут по краю платья */
    for (let i = 0; i < 12; i++) { const a = TAU * i / 12, R = .7, L = .34 + .3 * ((i * 7) % 5) / 5, x = Math.cos(a) * R, z = Math.sin(a) * R, leg = rig.index[x > 0 ? 'legL' : 'legR']; sc.add(S.tube([[x, y0 - .52, z], [x * 1.02, y0 - .72, z * 1.02], [x * .88, y0 - .74 - L * .5, z * .88], [x * 1.04, y0 - .74 - L, z * 1.04]], [.036, .032, .026, .009], { radial: 6, segs: 10, flat: .5 }), { color: i % 2 ? '#f0b9c4' : c, bone: (X, Y) => [bone, leg, .55 * smooth(y0 - .6, y0 - 1.3, Y)], lump: .006 }); }
    for (let i = 0; i < 9; i++) { const a = i * 2.4, R = .3 + .04 * i, y = y0 - .05 - i * .045; sc.add(S.ball(7, 6), { at: [Math.cos(a) * R, y, Math.sin(a) * R], scale: .04, color: '#e58f9d', bone, lump: .01 }); }
  }

  /* Никто: одежда есть, человека нет */
  function nobodyExtra(sc, m, B) {
    const h = m.hs, y = m.headY, H = B('head');
    sc.add(S.lathe([[0, .06], [.06, .055], [.075, 0], [.06, -.02], [0, -.05]], 14), { at: [0, m.neck + .01, 0], color: '#0c0a0b', bone: B('chest'), lump: 0 });
    const at = (x, yy, z) => [x * h, y + yy * h, z * h];
    for (const s of [1, -1]) { sc.add(S.torus(.105 * h, .015 * h, 20, 7), { at: at(s * .115, .072, .3), rot: [Math.PI / 2, 0, 0], color: '#1c1a1a', gloss: .6, bone: H, lump: 0 }); sc.add(S.ball(12, 5), { at: at(s * .115, .072, .3), scale: [.098 * h, .098 * h, .012 * h], color: '#1d2a33', gloss: 1, bone: H, lump: 0 }); sc.add(S.tube([at(s * .22, .08, .29), at(s * .3, .07, .14), at(s * .3, .04, -.02)], .01 * h, { radial: 5, segs: 5 }), { color: '#1c1a1a', bone: H, lump: 0 }); }
    sc.add(S.tube([at(-.02, .09, .31), at(.02, .09, .31)], .012 * h, { radial: 5, segs: 2 }), { color: '#1c1a1a', bone: H, lump: 0 });
    sc.note('hat', () => sc.add(S.lathe([[0, .47], [.16, .465], [.24, .42], [.275, .24], [.3, .2], [.44, .15], [.455, .125], [.43, .11], [.3, .165], [.26, .19], [0, .2]].map(([a, b]) => [a * h, b * h]), 22), { at: at(0, .04, -.02), rot: [-.1, 0, .08], color: '#4a4038', bone: H }));
    sc.add(S.torus(.268 * h, .024 * h, 20, 6), { at: at(0, .28, -.05), rot: [-.1, 0, .08], color: '#241c18', bone: H });
  }

  /* Абонент: вместо головы телефон */
  function phoneExtra(sc, m, B) {
    const y = m.headY, H = B('head'), c = '#b3261e', c2 = '#8a1b15', A = (sh, o) => sc.add(sh, Object.assign({ bone: H, lump: .006, gloss: .55, color: c }, o));
    A(S.warp(S.box(.62, .44, .46, .09, 3), (x, yy, z) => { const k = 1 - .36 * smooth(-.2, .24, yy); return [x * k, yy, z * (1 - .3 * smooth(-.2, .24, yy))]; }), { at: [0, y - .04, 0] });
    A(S.ball(20, 8), { at: [0, y - .02, .185], scale: [.2, .2, .05], rot: [-.28, 0, 0], color: '#efe6d0' });
    for (let i = 0; i < 10; i++) { const a = -.6 + i * .52, x = Math.cos(a) * .135, yy = Math.sin(a) * .135; A(S.ball(8, 5), { at: [x, y - .02 + yy * .96, .232 - yy * .28], scale: [.032, .032, .014], color: '#1c1413', gloss: .2, lump: 0 }); }
    addEye(sc, [0, y - .02, .215], .08, { eye: B('eyeL'), pup: .42 });
    const hy = y + .235;
    A(S.tube([[-.33, hy - .03, .02], [-.2, hy + .06, .02], [0, hy + .085, .02], [.2, hy + .06, .02], [.33, hy - .03, .02]], [.05, .042, .04, .042, .05], { radial: 9, segs: 12 }), { color: c2, bone: B('mouth') });
    for (const s of [1, -1]) { A(S.tube([[s * .32, hy + .01, .02], [s * .34, hy - .075, .02]], [.075, .1], { radial: 12, segs: 3, cap: .3 }), { color: c2, bone: B('mouth') }); for (let i = 0; i < 5; i++) A(S.ball(5, 4), { at: [s * .345 + Math.cos(i * 1.25) * .04, hy - .102, .02 + Math.sin(i * 1.25) * .04], scale: .013, color: '#1c1413', bone: B('mouth'), lump: 0 }); A(S.box(.06, .09, .12, .02), { at: [s * .15, y + .19, .02], color: c2 }); }
    const cord = []; for (let i = 0; i <= 30; i++) { const t = i / 30, a = t * TAU * 7; cord.push([-.36 - .05 * Math.sin(t * 3) + Math.cos(a) * .035, lerp(hy - .1, m.chest + .1, t), .02 + Math.sin(a) * .035 + t * .14]); }
    A(S.tube(cord, .013, { radial: 5, segs: 110 }), { color: '#241c1a', bone: (x, yy) => [B('chest'), H, smooth(m.neck, y, yy)], lump: 0 });
  }

  /* Вахтёр: девять глаз */
  function guardExtra(sc, m, B, rig) {
    const h = m.hs, y = m.headY, pts = [[-.2, .02, .06], [.2, .03, .058], [-.18, -.12, .05], [.19, -.11, .052], [0, .2, .062], [-.11, -.235, .044], [.12, -.24, .046]];
    pts.forEach(([x, yy, q], i) => {
      const z = .27 * Math.sqrt(Math.max(.1, 1 - Math.pow(x / .33, 2) - Math.pow(yy / .36, 2))) + .01, e = [x * h, y + yy * h, z * h], b = B('ex' + i), k = Math.atan2(x, z);
      addEye(sc, e, q * h, { eye: b, lid: B('head'), lidC: LC.shade(LC.rgb('#c98560'), .92), pup: .44, face: k, fix: -.5 });
    });
    void rig;
  }

  /* ---------------- список видов ---------------- */
  /* zone — где живёт, rar — редкость 0..4, price — цена, kg — вес, pull — как сильно тянет, bait — любимая наживка,
     size — рост в мире рыб, swim — как плывёт, tilt — лежит ли в воде, v — скорость */
  const sp = LC.species = {
    plankton: {
      zone: 0, rar: 0, price: 6, kg: [2, 5], pull: .5, bait: ['coffee', 'cookie'], size: .42, swim: 'crawl', tilt: 1, v: 1.1, school: 4,
      look: (r) => mk(r, { hair: r.pick(['short', 'bob', 'pony', 'comb', 'emo']), top: r.pick(['#f1ece0', '#cfdcea', '#e8d6dc']), bottom: r.pick(['#3b4258', '#4a4440', '#2f3340']), collar: 1, belt: .18, shoe: 'polish', bags: r.chance(.6) ? 1 : 0, hs: 1.12, leg: .85, smile: r.range(-.8, .1), acc: [r.chance(.7) ? ['tie', { c: r.pick(['#a3262a', '#2d5f8b', '#5a7a3a', '#7a3f7a']) }] : ['buttons', {}], ['badge', { c: r.pick(['#2d6fb5', '#c04a3a', '#4a8a4a']) }], r.chance(.5) ? ['hand', { t: 'mug', s: 1 }] : ['hand', { t: 'papers', s: 1 }]] })
    },
    babushka: {
      zone: 0, rar: 0, price: 11, kg: [48, 82], pull: .75, bait: ['sale', 'cookie'], size: .56, swim: 'walk', tilt: 0, v: .55,
      look: (r) => { const c = r.pick(['#b5384a', '#3f6fa0', '#c98a2b', '#5a8a5a', '#8a4a8a']), d = r.pick(['#5d6f8f', '#8a5a5a', '#6a7a4a', '#7a5a86']); return mk(r, { hair: null, hat: 'scarf', hatC: c, hatFn: dots(c, '#f2e6cc', r), top: LC.marble(d, LC.shade(d, .8), 5), topC: d, bottom: d, sleeve: 1, cuff: d, pants: .1, sock: '#a8886a', shoe: 'slipper', shoeC: '#6a3f3a', leg: .72, fat: r.range(1.25, 1.6), hs: 1.08, jaw: r.range(.1, .3), bags: 1, blush: .95, smile: r.range(.2, .9), nose: r.pick(['big', 'hook', 'ball']), eye: .92, browC: '#c9c4b8', gap: 1, teeth: 6, acc: [['skirt', { c: d, hem: .2, flare: 1.35 }], ['apron', { fn: dots('#ece2cc', c, r) }], ['hand', { t: 'bag', s: r.sign(), c: r.pick(['#7a4a3a', '#3f5f4a', '#4a4a6a']), leek: 1 }]] }); }
    },
    tourist: {
      zone: 0, rar: 0, price: 9, kg: [70, 120], pull: .7, bait: ['noodle', 'sale'], size: .56, swim: 'float', tilt: 0, v: .4,
      look: (r) => { const s = r.pick(['#ee8a70', '#e97b62', '#f09a80']); return mk(r, { skin: s, blushC: '#c2281e', blush: 1, bare: 1, shape: 'pot', belt: .2, bottom: r.pick(['#2f7f9a', '#d9822b', '#6a9a3a']), bottomC: 0, sleeve: 0, pants: .3, sock: '#f1ece0', shoe: 'sandal', shoeC: '#6a4326', hair: r.pick(['sides', 'comb', 'short']), hat: r.pick(['straw', 'panama', 'straw']), hatC: r.pick(['#d64a35', '#3a78a8', '#4a8a4a']), shades: 1, glasses: 1.05, fat: r.range(1.35, 1.75), smile: r.range(.5, 1), noseR: .85, acc: [['tan', {}], ['trunks', {}], ['ring', { duck: r.chance(.5) ? 1 : 0, c: r.pick(['#e2442f', '#2f86b0', '#e58fa8']) }], ['hand', { t: r.pick(['mug', 'phone']), s: -1 }]] }); }
    },
    courier: {
      zone: 0, rar: 0, price: 10, kg: [55, 78], pull: .95, bait: ['noodle', 'phone'], size: .56, swim: 'crawl', tilt: 1, v: 2.1,
      look: (r) => { const c = r.pick(['#e8b61f', '#2fa56a', '#e2642a']); return mk(r, { hair: r.pick(['short', 'curly', 'emo']), hat: 'cap', hatC: c, hatC2: LC.shade(LC.rgb(c), .8), top: c, topC: c, bottom: '#2b2b30', leg: 1.12, fat: .88, shoe: 'shoe', shoeC: '#e9e4d8', smile: r.range(.1, .8), acc: [['backpack', { w: .5, h: .54, d: .44, c, c2: '#f7f0dc', logo: 5, r: .04 }], ['hand', { t: 'phone', s: 1 }]] }); }
    },
    dachnik: {
      zone: 0, rar: 0, price: 10, kg: [62, 95], pull: .8, bait: ['sale', 'cookie'], size: .55, swim: 'bend', tilt: 0, v: .35,
      look: (r) => mk(r, { hair: r.pick(['sides', 'comb']), hairC: r.pick(GREY), hat: 'panama', hatC: r.pick(['#8f9a5a', '#c9b48a', '#a05a3a']), top: '#ece5d2', neckline: .16, sleeve: 0, bottom: r.pick(['#3a4f7a', '#5a6a3a', '#6a4a3a']), shoe: 'boot', shoeC: r.pick(['#3f6a3a', '#26272b']), stubble: 1, mustache: r.chance(.6) ? 1.1 : 0, fat: r.range(1.1, 1.45), blush: .9, smile: r.range(-.2, .8), acc: [['hand', { t: r.pick(['shovel', 'cucumber']), s: r.sign() }]] })
    },
    student: {
      zone: 0, rar: 0, price: 7, kg: [44, 66], pull: .55, bait: ['noodle', 'coffee'], size: .54, swim: 'belly', tilt: -1, v: .5,
      look: (r) => { const c = r.pick(['#6a7a9a', '#4f6a5a', '#8a5a6a', '#5a5560']); return mk(r, { hair: r.pick(['emo', 'curly', 'long', 'spike']), top: c, topC: c, bottom: '#3a4460', cuff: LC.shade(LC.rgb(c), .75), leg: 1.1, fat: .78, bags: 1.4, lid: -.06, blush: .15, eye: 1.1, smile: r.range(-.6, .2), shoe: 'shoe', shoeC: '#d8d0bf', acc: [['scarf', { c }], ['backpack', { c: r.pick(['#a8432f', '#2f5f7a', '#c98a2b']), h: .36 }], ['hand', { t: r.pick(['papers', 'mug', 'phone']), s: 1 }]] }); }
    },
    gribnik: {
      zone: 0, rar: 1, price: 24, kg: [60, 90], pull: .8, bait: ['cookie', 'coffee'], size: .56, swim: 'walk', tilt: 0, v: .8,
      look: (r) => mk(r, { hair: 'sides', hairC: r.pick(GREY), hat: 'ushanka', hatC: '#5a4a35', hatC2: '#8a7352', top: '#6f7a4a', sleeveC: '#66703f', bottom: '#4a4a35', shoe: 'boot', shoeC: '#26272b', beard: r.chance(.7) ? 'long' : 1, eyeOdd: 1, smile: .6, acc: [['coat', { c: '#66703f', hem: .42 }], ['hand', { t: 'basket', s: 1 }]] })
    },

    boss: {
      zone: 1, rar: 1, price: 46, kg: [110, 180], pull: 1.25, bait: ['money', 'coffee'], size: .74, swim: 'frog', tilt: 1, v: 1.2, hunts: 'plankton',
      look: (r) => mk(r, { hair: 'comb', hairC: r.pick(['#4b3324', '#8a8580']), top: '#f1ece0', sleeveC: '#2f3550', cuff: '#f1ece0', bottom: '#2a2f42', collar: 1, fat: r.range(1.85, 2.25), leg: .86, hs: 1.12, chin2: 1, jaw: .5, blush: 1, nose: 'big', noseR: .7, brow: 1.7, smile: -.9, teeth: 8, shoe: 'polish', acc: [['tie', { c: '#b3202a', len: .76 }], ['coat', { c: '#2f3550', hem: .5, gap: .95 }], ['belt', {}], ['hand', { t: 'mug', s: -1, c: '#b3202a' }]] })
    },
    buh: {
      zone: 1, rar: 0, price: 28, kg: [55, 85], pull: .8, bait: ['money', 'stamp'], size: .56, swim: 'frog', tilt: 1, v: .8,
      look: (r) => { const f = r.chance(.7), c = r.pick(['#7a5a86', '#4f7a78', '#a06a4a']); return mk(r, { hair: f ? 'perm' : 'comb', hairC: r.pick(['#8f3a22', '#6d4426', '#8a8580']), glasses: 1.2, glassC: '#6a2a3a', top: '#f1ece0', sleeveC: c, bottom: '#4a4456', lash: f, lipC: f ? '#c22a4a' : undefined, bags: 1, smile: r.range(-.5, .2), pants: f ? .1 : 1, shoe: f ? 'heel' : 'polish', shoeC: '#4a2a2a', acc: [['coat', { c, hem: .58, gap: .8 }], ['beads', { c: '#e8c86a' }], ['hand', { t: 'calc', s: 1 }], ['hand', { t: 'papers', s: -1 }]].concat(f ? [['skirt', { c: '#4a4456', hem: .34, flare: 1.2 }]] : []) }); }
    },
    trainer: {
      zone: 1, rar: 1, price: 40, kg: [90, 125], pull: 1.45, bait: ['money', 'mirror'], size: .64, swim: 'crawl', tilt: 1, v: 1.9,
      look: (r) => mk(r, { skin: r.pick(['#c98560', '#b8734d', '#dc9d75']), hair: r.pick(['short', 'pony', 'spike']), hat: 'headband', hatC: '#e2442f', top: r.pick(['#2fa5a0', '#e2442f', '#e8b61f']), sleeve: 0, neckline: .2, bottom: '#26272b', pants: .4, wide: 1.4, fat: .92, armR: 1.35, muscle: .75, hs: .82, leg: .95, jaw: .55, teeth: 8, smile: 1, shoe: 'shoe', shoeC: '#f1ece0', acc: [['towel', {}], ['hand', { t: 'dumbbell', s: 1 }]] })
    },
    plumber: {
      zone: 1, rar: 0, price: 26, kg: [80, 115], pull: 1, bait: ['noodle', 'money'], size: .6, swim: 'dog', tilt: .8, v: .8,
      look: (r) => mk(r, { hair: 'sides', hat: 'cap', hatC: '#3f5f8a', top: r.pick(['#8a8f96', '#a05a3a']), bottom: '#3f5f8a', stubble: 1, mustache: r.chance(.5) ? 1.25 : 0, fat: r.range(1.3, 1.6), nose: 'big', noseR: .9, belt: .3, dirt: r.chance(.4), smile: r.range(-.3, .7), shoe: 'boot', shoeC: '#3a3026', acc: [['apron', { c: '#3f5f8a' }], ['hand', { t: 'plunger', s: 1 }], ['hand', { t: 'wrench', s: -1 }]] })
    },
    blogger: {
      zone: 1, rar: 1, price: 36, kg: [48, 70], pull: .75, bait: ['phone', 'mirror'], size: .56, swim: 'float', tilt: 0, v: .7,
      look: (r) => { const h = r.pick(['#e86aa0', '#6ac0c8', '#b08ae0']); return mk(r, { hair: r.pick(['longer', 'long', 'curly', 'bob']), hairC: h, lash: 1, lip: 2, lipC: '#e04a78', lipG: .8, eye: 1.2, brow: 1.6, browC: '#3a2420', nose: 'button', blush: 1, blushC: '#ee6a8a', top: r.pick(['#f2d54a', '#f3ede3', '#8ad0a8']), sleeve: .42, bottom: r.pick(['#e58fa8', '#4a6a9a']), fat: .78, smile: 1, teeth: 8, teethC: '#ffffff', shoe: 'shoe', shoeC: '#ffffff', hat: 'hoop', hatC: r.pick(['#2c2632', '#f6f1e8', '#d8303f']), acc: [['hand', { t: 'selfie', s: -1 }]] }); }
    },
    ex: {
      zone: 1, rar: 1, price: 32, kg: [60, 88], pull: .85, bait: ['phone', 'mirror'], size: .57, swim: 'float', tilt: 0, v: .3, night: 1,
      look: (r) => mk(r, { hair: r.pick(['short', 'long', 'curly']), stubble: 1, bags: 1.3, lid: -.1, top: r.pick(['#3a3a42', '#5a3a42']), bottom: '#2f3a52', shoe: 'bare', smile: r.range(-.2, .4), browA: .35, brow: 1.3, acc: [['bow', { c: '#8a1f2a' }], ['hand', { t: 'phone', s: 1 }], ['hand', { t: 'bouquet', s: -1 }]] })
    },
    psy: {
      zone: 1, rar: 1, price: 42, kg: [58, 80], pull: .45, bait: ['mirror', 'coffee'], size: .57, swim: 'sitfloat', tilt: 0, v: .35,
      look: (r) => mk(r, { hair: r.pick(['bun', 'curly', 'sides']), hairC: r.pick(['#8a8580', '#6d4426', '#c39a52']), glasses: 1.15, glassC: '#8a5a2a', top: r.pick(['#b8a27a', '#7a8a7a', '#a87a6a']), bottom: '#5a4a42', collar: '#efe8d8', beard: 0, smile: .35, lid: -.2, nose: 'long', acc: [['scarf', { c: r.pick(['#c98a2b', '#8a4a5a']) }], ['hand', { t: 'papers', s: 1 }]] })
    },
    tamada: {
      zone: 1, rar: 1, price: 38, kg: [75, 110], pull: 1, bait: ['sale', 'money'], size: .6, swim: 'dance', tilt: 0, v: .9,
      look: (r) => { const c = r.pick(['#c9a02b', '#b0305a', '#3a8a9a']); return mk(r, { hair: r.pick(['curly', 'spike', 'comb']), top: '#f1ece0', sleeveC: c, cuff: '#f1ece0', bottom: '#26232a', fat: r.range(1.1, 1.5), teeth: 9, smile: 1.2, mw: 1.3, blush: 1, brow: 1.4, shoe: 'polish', acc: [['bow', { c: '#b3202a' }], ['coat', { c, dots: LC.mix(c, '#fff3b0', .75), hem: .5, gap: .8, gloss: .4 }], ['hand', { t: 'mic', s: 1 }]] }); }
    },

    bride: {
      zone: 2, rar: 2, price: 130, kg: [45, 66], pull: .8, bait: ['mirror', 'phone'], size: .72, swim: 'jelly', tilt: 0, v: .5,
      look: (r) => mk(r, { hair: 'bun', hat: 'veil', lash: 1, lipC: '#c22a4a', lip: 1.4, top: '#f3ede3', sleeve: .18, bottom: '#fbf6ec', fat: .8, pants: 1, leg: 1.26, legR: .92, shoe: 'heel', shoeC: '#e0607c', skirtK: .7, smile: .5, eye: 1.12, browA: -.4, extra: brideExtra, acc: [['beads', { c: '#f7f2ea' }], ['hand', { t: 'bouquet', s: 1 }]] }),
      after(b, t, P) { const w = Math.sin(t * 2.6), k = 1 + .13 * w; b.hips.scale.set(k, 1, k); b.chest.scale.set(1 / k, 1, 1 / k); b.legL.rotation.set(.12 * w, .1 * w, .06); b.legR.rotation.set(-.12 * w, -.1 * w, -.06); void P; }
    },
    queue: { zone: 2, rar: 2, price: 170, kg: [240, 380], pull: 1.35, bait: ['stamp', 'sale'], size: .56, swim: 'walk', tilt: 0, v: .6, long: 1, look: (r) => mk(r, {}), build: buildQueue },
    meeting: { zone: 2, rar: 2, price: 150, kg: [150, 210], pull: 1.15, bait: ['coffee', 'stamp'], size: .66, swim: 'float', tilt: 0, v: .45, look: (r) => mk(r, { top: '#4a5068', bottom: '#3a3f52', collar: '#f1ece0', leg: .82, hs: .95, shoe: 'polish', glasses: 0 }), build: buildMeeting },
    upstairs: {
      zone: 2, rar: 1, price: 85, kg: [70, 100], pull: 1.1, bait: ['noodle', 'money'], size: .6, swim: 'walk', tilt: 2, v: .8,
      look: (r) => mk(r, { hair: r.pick(['spike', 'curly', 'sides']), top: '#ece5d2', neckline: .16, sleeve: 0, stubble: 1, bottom: '#3a5a8a', fat: r.range(1.1, 1.5), shoe: 'slipper', shoeC: '#7a4a5a', smile: .8, teeth: 7, gap: 1, acc: [['hand', { t: 'drill', s: 1 }]] })
    },
    face: { zone: 2, rar: 2, price: 160, kg: [90, 140], pull: 1.05, bait: ['stamp', 'money'], size: .7, swim: 'walk', tilt: 0, v: .5, look: (r) => mk(r, { hair: 'comb', hairC: r.pick(['#8a8580', '#4b3324']), chin2: 1, jaw: .4, smile: -.35, nose: 'big', noseR: .5, brow: 1.3, lid: -.08, mw: 1.15, bags: 1, ears: 1.1 }), build: buildFace },
    hand: { zone: 2, rar: 2, price: 155, kg: [40, 60], pull: 1.2, bait: ['money', 'stamp'], size: .62, swim: 'walk', tilt: 0, v: 1.2, look: (r) => mk(r, {}), build: buildHand },
    clown: {
      zone: 2, rar: 2, price: 140, kg: [66, 90], pull: .95, bait: ['mirror', 'cookie'], size: .6, swim: 'stand', tilt: 0, v: .16, stare: 1,
      look: (r) => { const c = r.pick(['#e2442f', '#3aa05a', '#e8862b']); return mk(r, { skin: '#f3ede3', blush: 1, blushC: '#e2442f', hair: 'curly', hairC: c, curl: 1.35, wig: 1, nose: 'clown', lip: 2.6, lipC: '#c9201c', lipG: .5, smile: 1.6, mw: 1.45, teeth: 10, teethC: '#e8d69a', brow: 1.2, browC: '#2f62a8', eye: 1.15, pup: .26, top: '#f2d54a', stripe: '#e2442f', stripeF: 11, bottom: '#2f62a8', gloves: '#f3ede3', shoe: 'clown', shoeC: '#e2442f', fat: 1.2, acc: [['bow', { c: '#3aa05a' }], ['buttons', { n: 3, c: '#e2442f' }], ['hand', { t: 'balloon', s: 1, c: r.pick(['#d7352b', '#3a78c0']) }]] }); }
    },

    guard: {
      zone: 3, rar: 2, price: 420, kg: [80, 110], pull: 1.2, bait: ['stamp', 'coffee'], size: .64, swim: 'stand', tilt: 0, v: .12, stare: 1,
      look: (r) => mk(r, { skin: '#c98560', hair: 'sides', hairC: '#b9b4aa', hat: 'uniform', hatC: '#35405a', hatC2: '#c04a3a', top: '#4a5a7a', bottom: '#2f3850', mustache: 1.3, mustC: '#c9c4b8', eye: .78, ex: .085, hw: 1.12, hl: 1.12, brow: 0, blush: .6, nose: 'ball', smile: -.4, fat: 1.35, shoe: 'boot', shoeC: '#1c1a1a', acc: [['belt', {}], ['tag', {}], ['hand', { t: 'keys', s: 1 }], ['hand', { t: 'newspaper', s: -1 }]], extra: guardExtra }),
      rig: (d, m) => { const h = m.hs, y = m.headY, pts = [[-.2, .02], [.2, .03], [-.18, -.12], [.19, -.11], [0, .2], [-.11, -.235], [.12, -.24]]; pts.forEach(([x, yy], i) => { const z = .27 * Math.sqrt(Math.max(.1, 1 - Math.pow(x / .33, 2) - Math.pow(yy / .36, 2))) + .01; d['ex' + i] = ['head', [x * h, y + yy * h, z * h]]; }); },
      after(b, t) { for (let i = 0; i < 7; i++) { const e = b['ex' + i]; if (e) e.rotation.set(.35 * Math.sin(t * .9 + i * 1.7), .45 * Math.sin(t * .7 + i * 2.3), 0); } }
    },
    miner: {
      zone: 3, rar: 2, price: 460, kg: [75, 105], pull: 1.35, bait: ['hope', 'noodle'], size: .62, swim: 'eel', tilt: 1, v: 1.1, lamp: 1,
      look: (r) => mk(r, { skin: r.pick(['#c98560', '#dc9d75']), dirt: 1, hair: null, hat: 'helmet', hatC: '#d9822b', top: '#4a4a48', bottom: '#3a3a3a', teeth: 11, teethC: '#f7efcf', teethL: 1.7, smile: 1.5, mw: 1.55, mo: 1.3, rest: .75, eye: 1.05, pup: .22, lid: -.6, stubble: 1, shoe: 'boot', shoeC: '#1c1a1a', gloves: '#6a5a42', acc: [['lamp', {}], ['belt', {}]] })
    },
    phone: { zone: 3, rar: 2, price: 440, kg: [60, 80], pull: 1, bait: ['phone', 'hope'], size: .64, swim: 'float', tilt: 0, v: .3, look: (r) => mk(r, { head: 0, noNeck: 0, top: r.pick(['#8a7a5a', '#5a6a6a']), bottom: '#4a4238', collar: '#efe8d8', shoe: 'slipper', shoeC: '#7a3a3a', acc: [['tie', { c: '#3a2a4a' }]], extra: phoneExtra }), ownMouth: 1,
      /* держат за середину трубки */
      scruff(m) { const y = m.headY + .235; return { bone: 'mouth', look: { color: '#8a1b15', gloss: .55 }, f0: .15, path: (T) => [[y + .05, .02, .15, .036], [y + .1, .02, .15, .046], [y + .15, .02, .085 + T * .2, .05], [y + .22, .02, T * 1.15, T]], tip: [0, y + .36, .02] }; }, after(b, t, P) { const r = b.mouth.userData.rest, k = P.scare ? 1 : P.talk > 0 ? .7 : 0; b.mouth.scale.set(1, 1, 1); b.mouth.position.y = r.y + k * .07 * Math.abs(Math.sin(t * 16)); b.mouth.rotation.z = k * .16 * Math.sin(t * 19); } },
    closet: { zone: 3, rar: 3, price: 620, kg: [110, 160], pull: 1.3, bait: ['mirror', 'stamp'], size: .74, swim: 'walk', tilt: 0, v: .4, look: (r) => mk(r, { wood: r.pick(['#8a5a34', '#6a4430', '#a5703f']), shoeC: r.pick(['#a3262a', '#2f5f7a']) }), build: buildCloset, ownMouth: 1 },
    nobody: { zone: 3, rar: 3, price: 700, kg: [0, 0], pull: .9, bait: ['hope', 'mirror'], size: .64, swim: 'walk', tilt: 0, v: .6, look: () => ({ skin: null, head: 0, top: '#4a4038', sleeveC: '#6b5a48', bottom: '#2e2824', gloves: '#1f1a18', shoe: 'polish', shoeC: '#14100e', acc: [['coat', { c: '#6b5a48', hem: .3, gap: .35 }], ['scarf', { c: '#8a3a2a' }], ['belt', {}]], extra: nobodyExtra }) },
    medium: {
      zone: 3, rar: 2, price: 400, kg: [55, 85], pull: .7, bait: ['hope', 'coffee'], size: .62, swim: 'sitfloat', tilt: 0, v: .3, stare: 1,
      look: (r) => mk(r, { hair: 'longer', hairC: '#1c1716', hat: 'headband', hatC: '#7a3fa0', lash: 1, bags: 1.4, eye: 1.25, pup: .2, eyeC: '#dfeee6', lid: -.55, lipC: '#5a1f4a', lip: 1.3, nose: 'hook', top: '#4a2f6a', bottom: '#2f2048', sleeve: 1, smile: .3, acc: [['skirt', { c: '#4a2f6a', hem: .12, flare: 1.5 }], ['beads', { c: '#e8c22f' }], ['hand', { t: 'ball', s: 1 }]] })
    },

    cosmonaut: {
      zone: 4, rar: 3, price: 1500, kg: [90, 120], pull: 1.1, bait: ['hope', 'phone'], size: .7, swim: 'float', tilt: 0, v: .3,
      look: (r) => mk(r, { hat: 'space', hair: null, face: 0, ears: 0, nose: 'none', top: '#ece8df', bottom: '#ece8df', gloves: '#d5452c', fat: 1.35, wide: 1.15, armR: 1.35, legR: 1.25, hs: 1.05, shoe: 'boot', shoeC: '#c9ccd0', acc: [['belt', { c: '#d5452c' }], ['backpack', { c: '#c9ccd0', w: .42, h: .5, d: .22 }], ['tag', { c: '#d5452c' }]] })
    },
    fisher: {
      zone: 4, rar: 3, price: 1400, kg: [70, 95], pull: 1.4, bait: ['hope', 'coffee'], size: .66, swim: 'sitfloat', tilt: 0, v: .2, stare: 1,
      look: (r) => mk(r, { hair: 'sides', hairC: '#b9b4aa', hat: 'panama', hatC: '#5a6a4a', beard: 'long', beardC: '#b9b4aa', top: '#7a6a4a', bottom: '#4a4a3a', shoe: 'boot', shoeC: '#26352a', bags: 1.3, lid: -.12, smile: -.2, acc: [['vest', { c: '#5f6a42' }], ['hand', { t: 'rod', s: -1 }]] })
    },
    you: {
      zone: 4, rar: 4, price: 2600, kg: [70, 70], pull: 1.5, bait: ['mirror', 'hope'], size: .68, swim: 'stand', tilt: 0, v: .1, stare: 1,
      look: (r) => mk(r, { skin: '#dc9d75', hair: 'short', hairC: '#4b3324', nose: 'ball', jaw: .1, hw: 1, hl: 1, eye: 1.08, pup: .42, lid: -.45, smile: 0, blush: .3, top: '#e9b51f', bottom: '#3a4a5a', shoe: 'boot', shoeC: '#e9b51f', acc: [['coat', { c: '#e9b51f', c2: '#c99512', hem: .36, gap: .25, gloss: .3 }], ['hand', { t: 'rod', s: -1 }]] })
    },
    gold: {
      zone: 0, zoneMax: 5, rar: 4, price: 3000, kg: [99, 99], pull: 1.1, bait: ['hope', 'cookie'], size: .5, swim: 'frog', tilt: 1, v: 1.6, wish: 1,
      look: (r) => { const g = '#e8a91c', g2 = '#c9850f'; return mk(r, { skin: g, blush: 0, noseR: 0, hair: null, hat: 'crown', hatC: '#ffd23f', hatC2: '#d8304a', mustache: 1.6, mustC: g2, mustUp: .07, beard: 1, beardC: g2, browC: g2, eyeC: '#fff6d8', lidC: g2, lipC: g2, top: g, bottom: g2, gloves: 0, fat: 1.4, shoe: 'polish', shoeC: g2, smile: .8, teeth: 7, teethC: '#ffe9a0', acc: [['coat', { c: '#ffc928', hem: .28, gap: .7, gloss: .5 }], ['belt', { c: g2 }], ['buttons', { c: '#d8304a' }]], shine: 1 }); }
    }
  };

  function dots(a, b, r) {
    a = LC.rgb(a); b = LC.rgb(b); const k = r.range(8.5, 11);
    return (x, y, z) => { const u = Math.atan2(x, z) * 1.6, v = y * k, w = u * 3 + (Math.floor(v) % 2) * .5, du = w - Math.floor(w) - .5, dv = v - Math.floor(v) - .5; return du * du + dv * dv < .075 ? b : a; };
  }

  Object.assign(sp, LC.locals(mk));
  LC.speciesIds = Object.keys(sp);
  for (const id of LC.speciesIds) sp[id].id = id;

  /* редкие разновидности. mul — во сколько раз дороже */
  LC.variants = {
    small: { name: 'Крошечный', f: 'Крошечная', mul: 1.6, k: .62, w: 20 },
    huge: { name: 'Огромный', f: 'Огромная', mul: 2.2, k: 1.45, w: 14, pull: 1.35 },
    neck: { name: 'Длинношеее', f: 'Длинношеее', mul: 2.6, w: 12, human: 1, apply: (q) => { q.neck = .62; q.noNeck = 0; } },
    square: { name: 'Квадратный', f: 'Квадратная', mul: 2.4, w: 10, human: 1, apply: (q) => { q.jaw = .75; q.cran = .55; q.hl = .88; q.wide = (q.wide || 1) * 1.3; q.leg = .8; q.box = 1; } },
    blank: { name: 'Без лица', f: 'Без лица', mul: 3.2, w: 8, human: 1, apply: (q) => { q.face = 0; q.nose = 'none'; q.glasses = 0; q.beard = 0; q.mustache = 0; } },
    gold: { name: 'Золочёный', f: 'Золочёная', mul: 5, w: 4, tint: '#ffb81c', tintK: .72, gloss: .42 },
    clear: { name: 'Прозрачный', f: 'Прозрачная', mul: 3.6, w: 6, ghost: 1 }
  };

  LC.recipe = function (info) {
    const s = sp[info.sp], r = new Rng(info.seed), q = s.look(r);
    const v = info.v && LC.variants[info.v];
    if (v && v.apply) v.apply(q);
    /* штаны и рубашка не должны сливаться с кожей: иначе кажется, что он голый */
    const far = (a, b) => { a = LC.rgb(a); b = LC.rgb(b); return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); };
    if (q.skin && !q.shine) { if (typeof q.bottom === 'string' && far(q.skin, q.bottom) < .2) q.bottom = far(q.skin, '#3a4f7a') > .24 ? '#3a4f7a' : '#d9c9a0'; if (typeof q.top === 'string' && !q.bare && far(q.skin, q.top) < .16) { const t = q.top; q.top = '#4f7a78'; if (q.topC === t) q.topC = q.top; if (q.cuff === t) q.cuff = q.top; } }
    return q;
  };

  /* особые движения */
  const P = LC.POSE, sin = Math.sin;
  P.belly = (b, t) => { P.float(b, t); b.armL.rotation.set(-.25, 0, 1.15 + .1 * sin(t)); b.armR.rotation.set(-.25, 0, -1.15 - .1 * sin(t + 1)); b.head.rotation.set(-.15, .1 * sin(t * .5), .1); };
  P.bend = (b, t) => { b.hips.rotation.set(.95 + .06 * sin(t * 2), 0, 0); b.chest.rotation.set(.3, 0, 0); b.head.rotation.set(-.95, .14 * sin(t), 0); for (const n of ['L', 'R']) { const s = n === 'L' ? 1 : -1; b['leg' + n].rotation.set(-1.02, 0, s * .06); b['shin' + n].rotation.set(.16, 0, 0); b['arm' + n].rotation.set(-1.5 + .3 * sin(t * 3 + s), 0, s * .1); b['fore' + n].rotation.set(-.2 - .25 * sin(t * 3 + s), 0, 0); } };
  P.sitfloat = (b, t) => { P.sit(b, t); b.armL.rotation.set(-.6 + .1 * sin(t * 1.2), 0, .4); b.armR.rotation.set(-.6 - .1 * sin(t * 1.2), 0, -.4); };
  P.jelly = (b, t) => { for (const [n, s] of [['L', 1], ['R', -1]]) { const w = t * 1.3 + (s > 0 ? 0 : 1.1); b['leg' + n].rotation.set(-.2 - .18 * sin(w), 0, s * .04); b['shin' + n].rotation.set(.45 + .28 * sin(w - .8), 0, 0); b['foot' + n].rotation.set(.45, 0, 0); } b.chest.rotation.set(.05 * sin(t), 0, .05 * sin(t * .7)); b.armL.rotation.set(-1.1 + .1 * sin(t * 1.3), 0, .2); b.foreL.rotation.set(-.8, 0, -.2); b.armR.rotation.set(-.25, 0, -1.0 - .25 * sin(t * 2.6)); b.foreR.rotation.set(-.3, 0, -.3); b.head.rotation.set(.05, .15 * sin(t * .5), .1 * sin(t * .8)); };

  /* у некоторых видов свои кости и доделки поверх общего тела */
  const plain = LC.buildHuman;
  LC.buildHuman = plain;
  for (const id of LC.speciesIds) {
    const s = sp[id];
    if (s.build) continue;
    s.build = (rec, seed) => {
      const m = measure(rec), B0 = humanRig(m); let rig = B0;
      if (s.rig) {
        const d = {}, by = B0.by;
        for (const n of Object.keys(B0.index)) { let q = by[n], p = [0, 0, 0]; const par = q.parent && q.parent.isBone ? q.parent.name : null; while (q && q.isBone) { p = [p[0] + q.position.x, p[1] + q.position.y, p[2] + q.position.z]; q = q.parent; } d[n] = [par, p]; }
        s.rig(d, m); rig = LC.makeRig(d);
      }
      const sc = new LC.Sculpt(seed, { skinned: true, lump: .01 }), B = (n) => rig.index[n];
      addBody(sc, rec, m, B);
      if (rec.head !== 0) addHead(sc, rec, [0, m.headY, 0], m.hs, B);
      for (const a of (rec.acc || [])) sc.note(a[0], () => LC.ACC[a[0]](sc, rec, m, B, a[1] || {}));
      if (rec.extra) rec.extra(sc, m, B, rig);
      if (rec.shine) for (let i = 1; i < sc.K.length; i += 3) sc.K[i] = Math.max(sc.K[i], .75);
      return { geo: sc.geometry({ cell: .055, ao: .7 }), rig, m, height: m.top, hook: [0, m.neck + .02, m.back(m.neck - .1) * .75], after: s.after, scruff: s.scruff && s.scruff(m) };
    };
  }
})();
