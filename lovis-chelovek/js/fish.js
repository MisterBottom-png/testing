/* Жители поверхности: рыбы. И большая рука, которая всё это лепит. */
(function () {
  'use strict';
  const LC = window.LC, S = LC.S, TAU = LC.TAU;
  const { lerp, smooth, sat, clamp } = LC;

  const curveOf = (P) => (v) => { let i = 0; while (i < P.length - 2 && v > P[i + 1][0]) i++; const a = P[i], b = P[i + 1]; return lerp(a[1], b[1], smooth(0, 1, (v - a[0]) / (b[0] - a[0]))); };
  const RX = curveOf([[0, .26], [.12, .52], [.3, .93], [.48, 1], [.66, .97], [.8, .86], [.92, .58], [1, .05]]);
  const RZ = curveOf([[0, .28], [.12, .55], [.3, .98], [.48, 1], [.64, 1.02], [.8, .9], [.92, .58], [1, .05]]);

  /* o: H рост, w ширина, d толщина, back/belly цвета, smile 0..1, hat, coat, eye, teeth, lure ... */
  LC.makeFish = function (o) {
    o = Object.assign({ H: 1.45, w: .34, d: .4, back: '#5f7a52', belly: '#e6d2a4', lip: '#c9736a', smile: .3, eye: .14, eyeC: '#f3ecd6', teeth: 0, seed: 5, arms: 1, tail: 1 }, o);
    const H = o.H, w = o.w, d = o.d, y = (v) => lerp(.1, H, v), rx = (v) => w * RX(v), rz = (v) => d * RZ(v);
    const zc = (v) => lerp(-.15, 0, smooth(0, .34, v)) + .1 * Math.exp(-Math.pow((v - .66) / .13, 2)) * (o.snout === undefined ? 1 : o.snout);
    const mv = o.mouthV || .64, ev = o.eyeV || .82;
    const eyeAt = (s) => [s * rx(ev) * .92, y(ev), zc(ev) + rz(ev) * (o.eyeZ === undefined ? .42 : o.eyeZ)];
    /* плечо, локоть, запястье */
    const vs = Math.min(.42, ((o.coat && o.coat.top) || .5) - .08), armAt = (s) => [[s * rx(vs) * .84, y(vs), .03], [s * (rx(.48) + .13), y(vs - .115), .1], [s * (rx(.48) + .1), y(vs - .205), .27]];
    const D = {
      root: [null, [0, 0, 0]], body: ['root', [0, y(.12), 0]], head: ['body', [0, y(.52), 0]], jaw: ['head', [0, y(mv) - .02, 0]],
      eyeL: ['head', eyeAt(1)], eyeR: ['head', eyeAt(-1)], lidL: ['head', eyeAt(1)], lidR: ['head', eyeAt(-1)],
      armL: ['body', armAt(1)[0]], armR: ['body', armAt(-1)[0]], foreL: ['armL', armAt(1)[1]], foreR: ['armR', armAt(-1)[1]],
      tailL: ['root', [.06, .09, -.04]], tailR: ['root', [-.06, .09, -.04]], lure: ['head', [0, H - .04, .02]]
    };
    const rig = LC.makeRig(D), sc = new LC.Sculpt(o.seed, { skinned: true, lump: .014 }), B = (n) => rig.index[n];
    const back = LC.rgb(o.back), belly = LC.rgb(o.belly), spot = o.spot ? LC.rgb(o.spot) : null, shirt = o.shirt && o.shirt.map(LC.rgb);
    const skinAt = (x, yy, z, t, nx, ny, nz) => {
      let c = LC.mix(back, belly, smooth(-.15, .5, nz + LC.noise3(x * 5, yy * 5, z * 5) * .35 - Math.max(0, ny) * .8));
      if (o.shirt && yy < y((o.coat && o.coat.top) || .5) + .02) return shirt[0];
      if (spot && LC.noise3(x * 6 + 9, yy * 6, z * 6) > .22) c = LC.mix(c, spot, .8);
      return c;
    };
    const rings = [], N = 20, M = 22;
    for (let i = 1; i < N; i++) { const v = i / N, ring = []; for (let k = 0; k < M; k++) { const a = TAU * k / M; ring.push([Math.cos(a) * rx(v), y(v), zc(v) + Math.sin(a) * rz(v)]); } rings.push(ring); }
    sc.add(S.loft(rings, [0, y(0), zc(0)], [0, y(1), zc(1)]), { color: skinAt, bone: (x, yy) => [B('body'), B('head'), smooth(y(.44), y(.62), yy)], lump: .016 });

    /* рот: губы дугой и чужие, слишком людские зубы */
    const lipAt = (a, yy, out) => { const v = (yy - .1) / (H - .1); return [Math.sin(a) * (rx(v) + out), yy, zc(v) + Math.cos(a) * (rz(v) + out)]; };
    const W = o.mouthW || 1.12, my = y(mv), sm = o.smile, LR = o.lipR || .042, n1 = 22, up = [], lo = [], din = [];
    /* чем шире улыбка, тем сильнее разошлись губы и тем больше видно зубов */
    const gap = o.fang ? 0 : o.teeth ? .012 + .05 * sat(sm) : 0, bow = (q) => Math.pow(Math.max(0, 1 - q * q), .55), lift = (q) => sm * .17 * q * q;
    for (let i = 0; i <= n1; i++) { const a = lerp(-W, W, i / n1), q = Math.abs(a) / W, k = bow(q); up.push(lipAt(a, my + (.03 + gap * .45) * k + lift(q), .004 + .012 * k)); lo.push(lipAt(a, my - (.036 + gap * .75) * k + lift(q), .004 + .01 * k)); din.push(lipAt(a * .96, my - gap * .12 * k + lift(q), -.014 - gap * .75 * k)); }
    const plump = (k0) => (t) => LR * k0 * (.3 + .7 * Math.pow(Math.sin(Math.PI * t), .6));
    sc.add(S.tube(up, plump(1), { radial: 10, segs: 30, cr: 2 }), { color: o.lip, gloss: o.lipG || .3, bone: B('head'), lump: .003 });
    sc.add(S.tube(lo, plump(1.12), { radial: 10, segs: 30, cr: 2 }), { color: o.lip, gloss: o.lipG || .3, bone: B('jaw'), lump: .003 });
    sc.add(S.tube(din, (t) => .012 + (.026 + gap * .5) * Math.pow(Math.sin(Math.PI * t), .5), { radial: 8, segs: 20 }), { color: '#2c0b10', bone: B('jaw'), lump: 0 });
    /* уголки рта: ямочки */
    for (const s of [1, -1]) sc.add(S.ball(9, 7), { at: lipAt(s * (W + .035), my + lift(1), -.004), scale: [.024, .03, .024], color: LC.shade(LC.rgb(o.lip), .78), bone: B('head'), lump: 0 });
    if (o.teeth) for (let i = 0; i < o.teeth; i++) {
      const a = lerp(-W * .74, W * .74, (i + .5) / o.teeth), q = Math.abs(a) / W, L = .034 + gap * .55;
      if (o.fang) {
        /* клыки лежат снаружи, поверх губ: сверху длинные, снизу короткие */
        const big = i % 3 === 1, Lu = big ? .2 : .13, out = LR * 1.12, P1 = (h, w, d) => lipAt((a + (d || 0)) * (1 - h * .1), my + .02 + lift(q) - h, w), st = W * .74 / o.teeth, fr = Math.pow(1 - q * q, .4);
        sc.add(S.tube([P1(0, .02), P1(Lu * .35, .022 + out * fr), P1(Lu * .72, .034 + out * 1.12 * fr), P1(Lu, .03 + out * 1.05 * fr)], [.021, .021, .015, .003], { radial: 8, segs: 9, cr: 2 }), { color: '#f1e7c6', gloss: .6, bone: B('head'), lump: .001 });
        if (i % 4 === 2) sc.add(S.tube([P1(.06, .02, st), P1(.02, .024 + out * fr, st), P1(-.055, .012 + out * fr, st)], [.019, .017, .003], { radial: 8, segs: 7, cr: 2 }), { color: '#f1e7c6', gloss: .6, bone: B('jaw'), lump: .001 });
      } else {
        const k = bow(q), w1 = 2 * W * .74 / o.teeth * rz(mv) * .94, p1 = lipAt(a, my + (.012 + gap * .3) * k + lift(q) - L * .3, .002), p2 = lipAt(a, my - (.012 + gap * .55) * k + lift(q) + L * .2, -.006);
        sc.add(S.box(w1, L, .024, .009, 1), { at: p1, rot: [0, a, 0], color: '#f3ead0', gloss: .5, bone: B('head'), lump: .001 }); sc.add(S.box(w1 * .94, L * .8, .022, .009, 1), { at: p2, rot: [0, a, 0], color: '#e8dcbc', gloss: .5, bone: B('jaw'), lump: .001 });
      }
    }
    /* глаза по бокам, каждый смотрит сам по себе */
    for (const s of [1, -1]) {
      const n = s > 0 ? 'L' : 'R', E = eyeAt(s), e = o.eye * (o.eyeOdd && s > 0 ? o.eyeOdd : 1), dir = o.eyeDir === undefined ? .62 : o.eyeDir, sx = Math.sin(dir) * s, cz = Math.cos(dir);
      sc.add(S.torus(e * .98, .032, 18, 7), { at: E, rot: [Math.PI / 2, 0, -s * dir], order: 'YXZ', color: LC.shade(back, .85), bone: B('head'), lump: .004 });
      LC.parts.addEye(sc, E, e, { pup: o.pup || .44, face: s * dir, eyeC: o.eyeC, eye: B('eye' + n), n: 24 });
      sc.add(S.dome(18, 8, .5, .05), { at: E, scale: e * 1.13 + .006, color: o.lid || LC.shade(back, 1.1), bone: B('lid' + n), lump: .001, noAO: true });
      /* ресницы растут из края века и смотрят туда же, куда глаз */
      if (o.lash) for (let q = -1.5; q <= 1.5; q++) { const f = s * dir + q * .36, X = Math.sin(f), Z = Math.cos(f), at = (k, h) => [E[0] + X * e * k, E[1] + e * h, E[2] + Z * e * k]; sc.add(S.tube([at(1.13, .04), at(1.42, .12), at(1.62, .36)], [.012, .0095, .003], { radial: 6, segs: 5 }), { color: '#1c1413', bone: B('lid' + n), lump: 0, noAO: true }); }
      /* жабры: три бороздки, вдавленные в щёку */
      for (let q = 0; q < 3; q++) { const a0 = 1.5 + q * .15, G = []; for (let i = 0; i <= 8; i++) { const t = i / 8; G.push(lipAt(s * (a0 + .09 * Math.sin(Math.PI * t)), y(lerp(mv + .075, Math.max(mv - .1, (o.coat && o.coat.top || 0) + .045), t)), -.002)); } sc.add(S.tube(G, (t) => .003 + .0085 * Math.sin(Math.PI * t), { radial: 6, segs: 12 }), { color: LC.mix(LC.shade(back, .55), '#7a2a22', .3), bone: B('head'), lump: 0 }); }
    }
    /* спинной плавник */
    if (o.dorsal !== 0) for (let i = 0; i < 6; i++) { const v = lerp(.5, o.hat ? .8 : .93, i / 5), L = .2 * Math.sin(Math.PI * (.25 + i / 5 * .7)) + .05, z = zc(v) - rz(v) * .92; sc.add(S.tube([[0, y(v) - .05, z + .04], [0, y(v) + .03, z - L * .6], [0, y(v) + .1, z - L]], [.075, .06, .02], { radial: 7, segs: 4, flat: .3, up: [1, 0, 0] }), { color: o.fin || LC.shade(back, .8), bone: B(v > .58 ? 'head' : 'body') }); }
    /* хвост вместо ног */
    const finC = LC.rgb(o.fin || LC.shade(back, .8)), tip = LC.mix(finC, '#fbe3b4', .62);
    if (o.tail) for (const s of [1, -1]) for (const q of [-1, 0, 1]) sc.add(S.tube([[s * .03, .13, -.1], [s * (.15 + q * .025), .06, .03 - q * .035], [s * (.27 + q * .07), .036, .19 - q * .085 - Math.abs(q) * .02]], [.085, .082, .05], { radial: 10, segs: 7, flat: .46, up: [0, 1, 0], cr: 2 }), { color: (x, yy, z, t) => LC.mix(finC, tip, smooth(.62, 1, t) * .75), bone: B(s > 0 ? 'tailL' : 'tailR'), lump: .004 });
    /* одежда */
    if (o.coat) {
      const c = o.coat, v0 = c.top || .5, v1 = c.hem === undefined ? .06 : c.hem, gap = c.gap === undefined ? .5 : c.gap, U = 36, K = 14, P = [], I = [], T = [];
      for (const inn of [0, 1]) for (let a = 0; a < K; a++) { const v = lerp(v0, v1, a / (K - 1)), k = (inn ? 1.015 : 1.075) + (c.flare || .05) * (a / (K - 1)) + (v < .2 ? (.2 - v) * 1.5 : 0); for (let b = 0; b < U; b++) { const q = Math.PI / 2 + gap / 2 + (TAU - gap) * b / (U - 1); P.push(Math.cos(q) * rx(Math.max(v, .12)) * k, y(v), zc(v) + Math.sin(q) * rz(Math.max(v, .12)) * k); T.push(a / (K - 1)); } }
      const id = (l, a, b) => (l * K + a) * U + b;
      for (let a = 0; a < K - 1; a++) for (let b = 0; b < U - 1; b++) { I.push(id(0, a, b), id(0, a, b + 1), id(0, a + 1, b), id(0, a, b + 1), id(0, a + 1, b + 1), id(0, a + 1, b), id(1, a, b), id(1, a + 1, b), id(1, a, b + 1), id(1, a, b + 1), id(1, a + 1, b), id(1, a + 1, b + 1)); }
      for (let b = 0; b < U - 1; b++) I.push(id(0, 0, b), id(1, 0, b), id(0, 0, b + 1), id(0, 0, b + 1), id(1, 0, b), id(1, 0, b + 1), id(0, K - 1, b), id(0, K - 1, b + 1), id(1, K - 1, b), id(0, K - 1, b + 1), id(1, K - 1, b + 1), id(1, K - 1, b));
      for (let a = 0; a < K - 1; a++) I.push(id(0, a, 0), id(0, a + 1, 0), id(1, a, 0), id(1, a, 0), id(0, a + 1, 0), id(1, a + 1, 0), id(0, a, U - 1), id(1, a, U - 1), id(0, a + 1, U - 1), id(1, a, U - 1), id(1, a + 1, U - 1), id(0, a + 1, U - 1));
      sc.add({ p: P, i: I, t: T }, { color: c.fn || c.c, bone: B('body'), lump: .014, gloss: c.gloss || 0 });
      const c2 = c.c2 || LC.shade(LC.rgb(c.c || '#666666'), .8), edge = (v) => 1.05 + (c.flare || .05) * (v0 - v) / (v0 - v1) + (v < .2 ? (.2 - v) * 1.5 : 0), onC = (q, v, out) => { const w1 = Math.max(v, .12), k = edge(v); return [Math.cos(q) * (rx(w1) * k + out), y(v), zc(v) + Math.sin(q) * (rz(w1) * k + out)]; };
      const col = []; for (let i = 0; i <= 18; i++) { const q = Math.PI / 2 + gap / 2 + (TAU - gap) * i / 18, p = onC(q, v0, .012); p[1] += .015; col.push(p); }
      const cR = c.collar || .05; sc.add(S.tube(col, (t) => cR * (.55 + .45 * smooth(0, .12, Math.min(t, 1 - t))), { radial: 10, segs: 34, cr: 3 }), { color: c2, bone: B('body'), lump: .006 });
      for (const s of [1, -1]) { const e = []; for (let i = 0; i <= 9; i++) e.push(onC(Math.PI / 2 + s * gap / 2, lerp(v0, v1, i / 9), .002)); sc.add(S.tube(e, c.trim || .017, { radial: 8, segs: 18, cr: 2 }), { color: c2, bone: B('body'), lump: .002 }); }
      const hem = []; for (let i = 0; i <= 18; i++) hem.push(onC(Math.PI / 2 + gap / 2 + (TAU - gap) * i / 18, v1, .002)); sc.add(S.tube(hem, c.trim || .017, { radial: 8, segs: 34, cr: 2 }), { color: c2, bone: B('body'), lump: .002 });
      /* тельняшка в вырезе: полоски выложены колбасками */
      if (o.shirt) for (let v = v0 - .03; v > v1; v -= .055) { const L = []; for (let i = 0; i <= 8; i++) { const a = lerp(-gap / 2, gap / 2, i / 8) * 1.02; L.push(lipAt(a, y(v), .012)); } sc.add(S.tube(L, .016, { radial: 8, segs: 12, flat: .62, up: [0, 0, 1], cap: .2 }), { color: o.shirt[1], bone: B('body'), lump: .002 }); }
      /* карманы лежат по телу, с клапаном и пуговкой */
      for (const s of [1, -1]) for (const v of (c.pockets || [])) {
        const q = Math.PI / 2 - s * (gap / 2 + .36), p = onC(q, v, .012), r = [0, Math.PI / 2 - q, 0], bend = (g) => S.warp(g, (x, yy, z) => [x, yy, z - x * x * 1.6]);
        sc.add(bend(S.box(.17, .14, .034, .016, 3)), { at: p, rot: r, color: c.c2 || c.c, bone: B('body'), lump: .003 }); const f = onC(q, v + .04, .022); sc.add(bend(S.box(.182, .05, .036, .016, 3)), { at: f, rot: r, color: LC.shade(LC.rgb(c.c2 || c.c), .82), bone: B('body'), lump: .002 });
        const b0 = onC(q, v + .034, .046); sc.add(S.ball(9, 7), { at: b0, scale: .013, color: c.bc || '#e8c25a', gloss: .7, bone: B('body'), lump: 0 });
      }
      if (c.buttons) for (let i = 0; i < c.buttons; i++) { const v = lerp(v0 - .06, .2, i / (c.buttons - 1)), q = Math.PI / 2 - gap / 2 - .13; sc.add(S.ball(12, 9), { at: onC(q, v, .012), scale: .027, color: c.bc || '#e8dcc0', gloss: .5, bone: B('body'), lump: 0 }); }
    }
    /* руки-плавники */
    if (o.arms) for (const s of [1, -1]) {
      const n = s > 0 ? 'L' : 'R', [a, b, c] = armAt(s), own = o.coat && o.coat.sleeve !== 0, sl = o.shirt ? (x, yy, z, t) => shirt[Math.floor(t * 12.99 + .5) % 2] : own ? (o.coat.fn || o.coat.c || '#666666') : o.back;
      sc.add(S.tube([a, b, c], [.1, .086, .068], { radial: 12, segs: o.shirt ? 39 : 14, cap: .5 }), { color: sl, lump: .006, bone: (x, yy, z, t) => [B('arm' + n), B('fore' + n), smooth(.4, .62, t)] });
      /* пройма жилета и манжета */
      const d1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], d2 = [c[0] - b[0], c[1] - b[1], c[2] - b[2]], L2 = Math.hypot(...d2), u = d2.map((x) => x / L2); void d1; const ringAt = (p, d, R, r, col, bone) => { const L = Math.hypot(...d), t = d.map((x) => x / L), e = Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0], dt = e[0] * t[0] + e[1] * t[1] + e[2] * t[2], x1 = e.map((q, i) => q - t[i] * dt), Lx = Math.hypot(...x1), X = x1.map((q) => q / Lx), Y = [t[1] * X[2] - t[2] * X[1], t[2] * X[0] - t[0] * X[2], t[0] * X[1] - t[1] * X[0]], P = []; for (let i = 0; i <= 18; i++) { const g = TAU * i / 18, q1 = Math.cos(g) * R, q2 = Math.sin(g) * R; P.push([p[0] + X[0] * q1 + Y[0] * q2, p[1] + X[1] * q1 + Y[1] * q2, p[2] + X[2] * q1 + Y[2] * q2]); } sc.add(S.tube(P, r, { radial: 8, segs: 26, cap: .1 }), { color: col, bone, lump: .002 }); };
      if (o.shirt && o.coat) ringAt([lerp(a[0], b[0], .42), lerp(a[1], b[1], .42) + .004, lerp(a[2], b[2], .42)], [s, -.12, .1], .108, .021, o.coat.c2 || o.coat.c, B('arm' + n));
      if (own) ringAt(c, d2, .066, .02, o.coat.c2 || LC.shade(LC.rgb(o.coat.c || '#666666'), .8), B('fore' + n));
      /* кулак: три пальца обхватывают палку, большой ложится сверху */
      if (o.hold === n) {
        const A = [-s * .32, .72, .62], la = Math.hypot(...A), X = A.map((q) => q / la), du = u[0] * X[0] + u[1] * X[1] + u[2] * X[2], N0 = u.map((q, i) => -(q - X[i] * du)), ln = Math.hypot(...N0), Nn = N0.map((q) => q / ln), Bn = [X[1] * Nn[2] - X[2] * Nn[1], X[2] * Nn[0] - X[0] * Nn[2], X[0] * Nn[1] - X[1] * Nn[0]];
        const RR = .017, fr = .027, R1 = RR + fr + .002, P0 = c.map((q, i) => q + u[i] * .03 - Nn[i] * (R1 + .045)), pol = (g, k, r) => P0.map((q, i) => q + (Nn[i] * Math.cos(g) + Bn[i] * Math.sin(g) * s) * (r || R1) + X[i] * k);
        sc.add(S.warp(S.ball(14, 11), (x, yy, z) => [0, 1, 2].map((i) => Nn[i] * x * .04 + X[i] * yy * .074 + Bn[i] * z * .05)), { at: pol(0, 0, R1 + .03), color: finC, bone: B('fore' + n), lump: .003 });
        for (let q = -1; q <= 1; q++) { const arc = []; for (let i = 0; i <= 8; i++) arc.push(pol(lerp(.5, 5.1, i / 8), q * .049 + .002, i === 0 ? R1 + .012 : R1)); sc.add(S.tube(arc, [.028, .028, .027, .024], { radial: 9, segs: 14, cr: 2 }), { color: (x, yy, z, t) => LC.mix(finC, tip, smooth(.62, .95, t)), bone: B('fore' + n), lump: .001 }); }
        sc.add(S.tube([pol(-.35, .03, R1 + .03), pol(-.95, .085, R1 + .012), pol(-1.75, .105, R1 + .004)], [.029, .028, .024], { radial: 9, segs: 7, cr: 2 }), { color: (x, yy, z, t) => LC.mix(finC, tip, smooth(.55, .95, t)), bone: B('fore' + n), lump: .001 });
        const on = (k, h) => P0.map((q, i) => q + X[i] * k + (i === 1 ? h : 0)), rod = [on(-.24, 0), on(.15, 0), on(.6, .012), on(.95, 0), on(1.28, -.06)]; sc.add(S.tube(rod, [.019, .017, .013, .009, .005], { radial: 9, segs: 22, cr: 2 }), { color: LC.marble('#8a5a30', '#6b4424', 8), bone: B('fore' + n), lump: .003 });
        sc.add(S.tube([on(-.22, 0), on(-.1, 0)], .0225, { radial: 10, segs: 3, cap: .3 }), { color: '#c23a2e', bone: B('fore' + n), lump: .001 }); o.rodTip = rod[4]; continue;
      }
      const at = (f, sd, h) => [c[0] + u[0] * f + s * sd, c[1] + u[1] * f + h, c[2] + u[2] * f];
      sc.add(S.ball(14, 11), { at: at(.055, 0, 0), scale: [.056, .062, .072], color: finC, bone: B('fore' + n), lump: .003 });
      for (let q = 0; q < 3; q++) { const k = q - 1; sc.add(S.tube([at(.05, k * .03, 0), at(.12, k * .046, -.004), at(.185 - Math.abs(k) * .014, k * .058, -.03)], [.031, .033, .027], { radial: 9, segs: 6, cr: 2 }), { color: (x, yy, z, t) => LC.mix(finC, tip, smooth(.55, .95, t)), bone: B('fore' + n), lump: .002 }); }
      sc.add(S.tube([at(.03, -.03, .012), at(.075, -.075, .03), at(.12, -.082, .034)], [.028, .029, .024], { radial: 9, segs: 5, cr: 2 }), { color: (x, yy, z, t) => LC.mix(finC, tip, smooth(.55, .95, t)), bone: B('fore' + n), lump: .002 });
    }
    let hatG = null; if (o.hat) {
      const hv = .9, hs = o.hs = o.hs || 1, HX = o.hx || .28, HY = .3, c = [0, y(hv) - .12 * hs, zc(hv)];
      const G = { at: (x, yy, z) => [x * hs, c[1] + yy * hs, c[2] + z * hs], s: hs, c, HX, HY, HZ: .27, wx: () => 1, H: B('head'),
        shell: (u, v, cut, thick, tilt, g, dy, dz) => { const ct = Math.cos(tilt), st = Math.sin(tilt); return S.warp(S.dome(u, v, cut, thick), (x, yy, z) => { const Y = yy * ct - z * st, Z = yy * st + z * ct; return [x * (HX + g[0]) * hs, (Y * (HY + g[1]) + (dy || 0)) * hs, (Z * (.27 + g[2]) + (dz || 0)) * hs]; }); } }; hatG = G; LC.parts.addHat(sc, o.hatO || { hat: o.hat, hatC: o.hatC, hatC2: o.hatC2 }, G, B('head')); }
    if (o.lure) { const L = o.lure; sc.add(S.tube([[0, H - .06, .02], [0, H + .24, .1], [0, H + .3, .42], [0, H + .12, .62]], [.05, .032, .024, .02], { radial: 8, segs: 12 }), { color: o.back, bone: B('lure') }); sc.add(S.ball(14, 10), { at: [0, H + .04, .64], scale: .085, color: L, glow: 1, bone: B('lure'), lump: .003, noAO: true }); }
    if (o.extra) o.extra(sc, { y, rx, rz, zc, B, lipAt, hat: hatG });

    const mesh = LC.skinnedMesh(sc.geometry({ cell: .06, ao: .7 }), rig, o.mat || LC.mat.live), root = new THREE.Group();
    root.add(mesh); mesh.scale.setScalar(o.k || 1);
    const f = { root, mesh, rig, b: rig.by, o, talk: 0, gx: [0, 0], gy: [0, 0], lid: o.lidRest === undefined ? -.55 : o.lidRest, blink: 1, pose: 'sit', ph: o.seed * 1.7, turn: 0, nod: 0 };
    f.step = (T) => {
      const b = f.b, t = T + f.ph, br = Math.sin(t * 1.6);
      b.body.rotation.set(.015 * br, 0, .012 * Math.sin(t * .9)); b.body.scale.set(1 + .012 * br, 1, 1 + .018 * br);
      b.head.rotation.set(f.nod + .02 * Math.sin(t * 1.1) + (f.talk > 0 ? .035 * Math.sin(t * 9) : 0), f.turn, .02 * Math.sin(t * .8));
      b.jaw.position.y = b.jaw.userData.rest.y - (f.talk > 0 ? .015 + .075 * Math.abs(Math.sin(t * 12) * Math.cos(t * 5.1)) : .006 + .006 * br) - (f.gasp || 0) * .13;
      ['L', 'R'].forEach((n, i) => {
        b['eye' + n].rotation.set(-f.gy[i] * .55, f.gx[i] * .8, 0);
        let l = f.lid; const k = (t + i * .13 * (o.async ? 9 : 1)) % (3.1 + i * (o.async ? 1.3 : 0)); if (k < .14 && f.blink) l = 1.35; b['lid' + n].rotation.x = l;
      });
      if (f.poseFn) f.poseFn(b, t, f); else { for (const [n, s] of [['L', 1], ['R', -1]]) { b['arm' + n].rotation.set(-.1 + .05 * Math.sin(t * 1.3 + s), 0, s * .06); b['fore' + n].rotation.set(-.15 + .06 * Math.sin(t * 1.9 + s), 0, 0); } }
      b.lure.rotation.set(.08 * Math.sin(t * 1.7), .1 * Math.sin(t * 1.1), .06 * Math.sin(t * 2.1));
      b.tailL.rotation.y = .08 * Math.sin(t * 2.3); b.tailR.rotation.y = -.08 * Math.sin(t * 2.3 + 1);
    };
    if (o.rodTip) { const t = f.tip = new THREE.Object3D(), q = armAt(o.hold === 'L' ? 1 : -1)[1]; t.position.set(o.rodTip[0] - q[0], o.rodTip[1] - q[1], o.rodTip[2] - q[2]); f.b['fore' + o.hold].add(t); }
    f.dispose = () => { if (root.parent) root.parent.remove(root); mesh.geometry.dispose(); mesh.skeleton.dispose(); };
    return f;
  };

  LC.fishLooks = {
    gena: (smile, rod) => ({
      seed: 11, hold: rod ? 'L' : '', H: 1.42, w: .37, d: .42, back: '#7f8f4e', belly: '#f0dfb4', lip: '#cb8468', fin: '#c9653a', smile: smile, teeth: smile > .28 ? Math.round(7 + smile * 7) : 0, mouthW: 1.0 + smile * .42, eye: .145, eyeOdd: 1.1, eyeDir: .54, async: 1, lid: '#66753a',
      hat: 'panama', hatC: '#e2c48c', hs: .92, hx: .3, shirt: ['#f2ecdc', '#33507a'], coat: { c: '#8f5f36', c2: '#6d4526', top: .5, hem: .075, gap: .95, pockets: [.27, .4], sleeve: 0, collar: .036, flare: .02 },
      /* лента на шляпе и любимая блесна */
      extra: (sc, f) => {
        const G = f.hat, b = f.B('head'), s = G.s, L = []; for (let i = 0; i <= 24; i++) { const a = TAU * i / 24; L.push(G.at(Math.cos(a) * .287, .243 + .016 * Math.sin(a), -.02 + Math.sin(a) * .287)); }
        sc.add(S.tube(L, .021 * s, { radial: 8, segs: 40, flat: 1.5, up: [0, 1, 0], cap: .1 }), { color: '#a8412f', bone: b, lump: .002 });
        const p = G.at(.2, .27, .21); sc.add(S.ball(12, 9), { at: p, scale: [.026, .046, .012], rot: [0, .75, .5], color: '#d3d8da', gloss: 1, bone: b, lump: 0 }); sc.add(S.ball(9, 7), { at: [p[0] - .024, p[1] + .042, p[2] + .012], scale: .014, color: '#d8342a', gloss: .6, bone: b, lump: 0 });
        sc.add(S.tube([[p[0] + .02, p[1] - .035, p[2]], [p[0] + .034, p[1] - .07, p[2] + .01], [p[0] + .014, p[1] - .088, p[2] + .02], [p[0], p[1] - .066, p[2] + .024]], .0055, { radial: 6, segs: 10 }), { color: '#8f959a', gloss: .8, bone: b, lump: 0 });
      }
    }),
    zina: () => ({
      seed: 23, H: 1.5, w: .56, d: .56, back: '#5b3f63', belly: '#c98aa0', lip: '#d3213a', lipG: .75, lipR: .055, smile: .85, teeth: 13, fang: 1, mouthW: 1.32, mouthV: .56, eyeV: .79, eye: .135, eyeZ: .62, eyeDir: .3, eyeC: '#fff3c4', lid: '#3f8fb5', lash: 1, lidRest: -.1, dorsal: 1, fin: '#7a4f7f', arms: 1, tail: 0,
      hat: 'nurse', hs: .78, coat: { c: '#eae4d4', c2: '#c9d8e0', top: .4, hem: .02, gap: .5, sleeve: 1 },
      extra: (sc, f) => { for (const s of [1, -1]) sc.add(S.torus(.075, .014, 16, 5), { at: [s * (f.rx(.62) + .03), f.y(.55), f.zc(.6) + .1], rot: [Math.PI / 2, 0, .4 * s], color: '#e8b63a', gloss: .9, bone: f.B('head'), lump: 0 }); sc.add(S.ball(8, 6), { at: [.3, f.y(.66), f.zc(.66) + f.rz(.66) * .86], scale: .022, color: '#2c1a20', bone: f.B('head'), lump: 0 }); }
    }),
    citizen: (r) => {
      const c = r.pick([['#4f7f8f', '#dfe2c4'], ['#a8573f', '#eecfa0'], ['#7f8a94', '#e8e4d4'], ['#8a6a9a', '#ead0d4'], ['#5a8a5f', '#e8dca4'], ['#c0883a', '#f2dfae']]), k = r.pick(['#3a4a6a', '#7a3a3a', '#4a5a42', '#8a7a5a', '#5a4a6a']), h = r.pick(['top', 'beanie', 'cap', 'scarf', 'panama', null, 'ushanka']);
      return { seed: r.int(1, 9999), H: r.range(1.2, 1.55), w: r.range(.28, .4), d: r.range(.34, .44), back: c[0], belly: c[1], lip: r.pick(['#c9736a', '#b0483f', '#d99a8a']), smile: r.range(.5, 1), teeth: r.pick([0, 9, 11]), eye: r.range(.1, .16), hat: h, hatC: r.pick(['#a3363a', '#2f4f7a', '#3a3a3a', '#8a6a3a']), hs: .85, dorsal: 1, coat: { c: k, top: .52, hem: .05, gap: .3, buttons: 4, flare: .1 } };
    }
  };

  /* ------------------------------------------------------------------ */
  /* Плавники игрока: рукав жёлтого плаща и плавник, сжимающий удочку     */
  /* ------------------------------------------------------------------ */
  LC.PLAYER = { back: '#d8603a', fin: '#c24a2c', belly: '#f3c98a', coat: '#e9b51f', coat2: '#c99512' };
  /* side: 1 — правая, -1 — левая.
     fist — держит удочку, удочка идёт вдоль -z через начало координат.
     pinch — крутит катушку, в начале координат ручка катушки, она лежит вдоль x.
     Все радиусы посчитаны от толщины рукояти, чтобы пальцы лежали на ней, а не в ней. */
  LC.GRIP = { rod: .0235, crank: .0165, gap: .0036 };
  LC.makeFin = function (side, pinch) {
    const rig = LC.makeRig({ root: [null, [0, 0, 0]], hand: ['root', [0, 0, 0]] }), sc = new LC.Sculpt(71 + (side > 0 ? 1 : 0) + (pinch ? 2 : 0), { skinned: true, lump: .003, freq: 9 }), hb = rig.index.hand, P = LC.PLAYER, G = LC.GRIP;
    const tip = LC.rgb('#ffd9a0'), back = LC.rgb(P.back), dark = LC.rgb(P.fin), skin = LC.marble(P.back, '#e87a4c', 12), v = (a) => [a[0] * side, a[1], a[2]];
    const T = (pts, r, o, c) => sc.add(S.tube(pts.map(v), r, Object.assign({ radial: 12, segs: 12 }, o)), Object.assign({ bone: hb, color: back, gloss: .16 }, c));
    /* палец: у ладони тёмный, кончик светлый, чтобы было видно, где он кончается */
    const finger = (pts, r) => T(pts, [r, r, r, r * .99, r * .92], { segs: 24, radial: 16, cap: 1, cr: 4 }, { color: (x, y, z, t) => LC.mix(LC.mix(dark, back, smooth(0, .3, t)), tip, .8 * smooth(.62, .95, t)), lump: .0006 });
    const palm = (at, k, rot) => sc.add(S.ball(22, 16), { at: v(at), scale: k, rot: rot || [0, 0, 0], color: skin, bone: hb, gloss: .16, lump: .0016 }), deg = Math.PI / 180;
    let W, E, M;
    if (!pinch) {
      palm([.0745, -.006, .012], [.0445, .058, .083]);
      for (let i = 0; i < 3; i++) {
        const z = lerp(-.061, .067, i / 2), r = i === 1 ? .0284 : .027, R = G.rod + r + G.gap, q = (d, dz) => [Math.cos(d * deg) * R, Math.sin(d * deg) * R, z + (dz || 0)];
        finger([[.078, -.036, z * .9], q(-52), q(-82), q(-112), q(-142), q(-172), q(-202, .002), q(-232, .004), q(-256, .005)], r);
      }
      const r = .0272, R = G.rod + r + G.gap, q = (d, z, k) => [Math.cos(d * deg) * R * k, Math.sin(d * deg) * R * k, z];
      finger([[.08, .004, .062], [.073, .034, .034], q(44, -.004, 1.18), q(50, -.05, 1.04), q(54, -.098, 1)], r);
      W = [[.0745, -.006, .02], [.08, -.013, .07], [.1, -.031, .12], [.128, -.058, .165]]; M = [.185, -.125, .285]; E = [.5, -.48, .88];
    } else {
      palm([.018, .02, .068], [.054, .042, .046], [.25, 0, 0]);
      const ring = (r) => { const R = G.crank + r + G.gap; return (d, x) => [x, Math.sin(d * deg) * R, Math.cos(d * deg) * R]; };
      for (const [x0, x, r] of [[-.022, -.022, .0236], [.024, .029, .0248]]) { const q = ring(r); finger([[x0, .034, .07], q(58, x), q(88, x), q(118, x), q(148, x), q(178, x), q(208, x), q(232, x)], r); }
      /* мизинец оттопырен: рыба воспитанная */
      finger([[.05, .03, .07], [.078, .055, .044], [.096, .078, .012], [.108, .09, -.028], [.116, .092, -.058]], .0222);
      const q = ring(.0252); finger([[-.006, -.004, .078], q(-30, -.018), q(-60, -.012), q(-92, 0), q(-116, .008)], .0252);
      W = [[.016, .02, .06], [.028, .012, .095], [.052, -.006, .135], [.082, -.034, .18]]; M = [.14, -.105, .275]; E = [.5, -.54, .73];
    }
    T(W, [.03, .044, .044, .047], { segs: 12, radial: 16, cap: 1, cr: 2 }, { color: skin, lump: .0016 });
    /* рыбье: веер плавника у запястья */
    const last = W[3], q = W[2], ray = LC.mix(P.fin, '#ef8a55', .35);
    for (let i = 0; i < 4; i++) { const a = lerp(-.3, 1.2, i / 3), L = .1 - Math.abs(i - 1.6) * .01; T([[q[0] + .014, q[1] + .021, q[2] - .014], [q[0] + .024 + Math.cos(a) * L * .55, q[1] + .028 + Math.sin(a) * L * .45, q[2] - .014 + Math.sin(a) * .024], [q[0] + .024 + Math.cos(a) * L, q[1] + .021 + Math.sin(a) * L * .95, q[2] - .009 + Math.sin(a) * .053]], [.014, .021, .011], { radial: 8, segs: 6, flat: .42, up: [0, .5, 1], cap: .6 }, { color: i % 2 ? ray : LC.mix(P.fin, ray, .4), lump: .001 }); }
    /* рукав плаща уходит вбок, в угол экрана: с удочкой не спутать */
    const e = [M[0] - last[0], M[1] - last[1], M[2] - last[2]], el = Math.hypot(e[0], e[1], e[2]), at = (k) => [last[0] + e[0] / el * k, last[1] + e[1] / el * k, last[2] + e[2] / el * k], coat = LC.marble(P.coat, '#f2c53a', 5);
    T([at(-.014), at(.035), M, [lerp(M[0], E[0], .5), lerp(M[1], E[1], .5), lerp(M[2], E[2], .5)], E], [.068, .073, .083, .095, .108], { radial: 16, segs: 14, cap: .1 }, { color: coat, gloss: .3, lump: .007, freq: 9 });
    T([at(-.024), at(.014)], [.0755, .078], { radial: 18, segs: 3, cap: .35 }, { color: P.coat2, gloss: .25, lump: .002 });
    T([at(-.0265), at(-.024)], [.061, .061], { radial: 16, segs: 1, cap: .1 }, { color: '#5a3a14', gloss: 0, lump: 0 });
    const m = LC.skinnedMesh(sc.geometry({ cell: .016, ao: .75 }), rig, LC.mat.hand);
    m.castShadow = false; m.frustumCulled = false;
    const g = new THREE.Group(); g.add(m); g.rig = rig; g.b = rig.by; g.mesh = m;
    return g;
  };

  /* Голова игрока: для отражения в стекле аквариума */
  LC.makePlayerFish = (mat) => LC.makeFish({ seed: 77, H: 1.45, w: .33, d: .4, back: LC.PLAYER.back, belly: LC.PLAYER.belly, lip: '#e58a6a', fin: LC.PLAYER.fin, smile: .15, teeth: 9, eye: .15, hat: 'panama', hatC: LC.PLAYER.coat, hatC2: LC.PLAYER.coat2, hs: .95, hx: .28, coat: { c: LC.PLAYER.coat, c2: LC.PLAYER.coat2, top: .52, hem: .05, gap: .25, buttons: 4, bc: '#3a2a1a', gloss: .3 }, mat });

  /* ------------------------------------------------------------------ */
  /* Большая рука. Пальцы смотрят вниз (-y), ладонь к зрителю (+z)        */
  /* ------------------------------------------------------------------ */
  LC.makeBigHand = function (o) {
    o = Object.assign({ skin: '#e8b08a', nail: '#f6dccb', seed: 91, arm: 3.2, sleeve: null, dirt: 0 }, o || {});
    const D = { root: [null, [0, 0, 0]], palm: ['root', [0, 0, 0]] }, F = [], names = ['i', 'm', 'r', 'p'];
    names.forEach((n, i) => { const x = lerp(-.36, .36, i / 3), L = [.92, 1.02, .95, .74][i], y = -.52 + [.02, 0, .02, .07][i]; const J = [[x, y, 0], [x * 1.08, y - L * .45, 0], [x * 1.12, y - L * .77, 0], [x * 1.12, y - L, 0]]; F.push([n, J]); D[n + 1] = ['palm', J[0]]; D[n + 2] = [n + 1, J[1]]; D[n + 3] = [n + 2, J[2]]; });
    const T = [[-.4, .12, .05], [-.68, -.18, .16], [-.82, -.5, .22], [-.86, -.72, .24]]; D.t1 = ['palm', T[0]]; D.t2 = ['t1', T[1]]; D.t3 = ['t2', T[2]];
    const rig = LC.makeRig(D), sc = new LC.Sculpt(o.seed, { skinned: true, lump: .022, freq: 2.2 }), B = (n) => rig.index[n], sk = LC.rgb(o.skin), dark = LC.shade(sk, .72);
    const col = (x, y, z) => { let c = LC.mix(sk, '#d9705a', .18 * sat(LC.noise3(x * 2, y * 2, z * 2) * 2 + .3)); if (o.dirt) c = LC.mix(c, '#3a3128', sat(LC.noise3(x * 3 + 8, y * 3, z * 3) * 2.2) * o.dirt); return c; };
    sc.add(S.warp(S.box(.98, 1.12, .4, .19, 5), (x, y, z) => [x * (1 - .24 * smooth(.02, .56, y)), y, z * (1 + .12 * smooth(0, .5, y))]), { at: [0, -.02, 0], color: col, bone: B('palm') });
    sc.add(S.ball(12, 9), { at: [-.3, -.08, .16], scale: [.27, .42, .19], color: col, bone: B('palm') }); sc.add(S.ball(12, 9), { at: [.32, .0, .14], scale: [.18, .42, .16], color: col, bone: B('palm') });
    sc.add(S.tube([[0, .12, 0], [0, .5, 0], [0, .92, 0], [0, .92 + o.arm * .5, 0], [0, .92 + o.arm, 0]], [.36, .39, .33, .39, .45], { radial: 20, segs: 16, cap: .9, flat: .74, up: [0, 0, 1] }), { color: col, bone: B('palm') });
    const fing = (J, n, r) => {
      sc.add(S.tube([[J[0][0], J[0][1] + .12, J[0][2]], J[0], J[1], J[2], J[3]], [r * 1.08, r * 1.08, r, r * .94, r * .8], { radial: 12, segs: 18, cap: .95 }), { color: col, lump: .012, bone: (x, y, z, t) => { const k = t * 4; if (k < 1.35) return [B('palm'), B(n + 1), smooth(.55, 1.3, k)]; if (k < 2.5) return [B(n + 1), B(n + 2), smooth(1.6, 2.4, k)]; return [B(n + 2), B(n + 3), smooth(2.6, 3.4, k)]; } });
      /* ноготь обнимает палец, а не торчит дощечкой */
      const a = J[2], b = J[3], at = [0, 1, 2].map((i) => lerp(a[i], b[i], .8)), an = Math.atan2(b[0] - a[0], a[1] - b[1]);
      sc.add(S.warp(S.ball(16, 12), (x, y, z) => { const q = x * .78 * (1 - .12 * y * y), R = r * (.91 - .055 * z - .05 * Math.max(0, -y)); return [Math.sin(q) * R, y * r * .74, -Math.cos(q) * R]; }), { at, rot: [0, 0, an], color: o.nail, gloss: .5, bone: B(n + 3), lump: .001 });
      for (const q of [1, 2]) sc.add(S.tube([[J[q][0] - r * .7, J[q][1], J[q][2] + r * .72], [J[q][0], J[q][1] - .01, J[q][2] + r * 1.0], [J[q][0] + r * .7, J[q][1], J[q][2] + r * .72]], .014, { radial: 5, segs: 5 }), { color: dark, bone: B(n + q), lump: 0 });
    };
    F.forEach(([n, J], i) => fing(J, n, [.145, .15, .145, .12][i])); fing(T, 't', .165);
    if (o.sleeve) { sc.add(S.lathe([[0, 1.0], [.46, 1.0], [.52, 1.06], [.56, 1.6], [.6, 4.4], [0, 4.4]], 22), { color: o.sleeve, bone: B('palm'), lump: .04 }); sc.add(S.torus(.5, .06, 22, 8), { at: [0, 1.04, 0], color: LC.shade(LC.rgb(o.sleeve), .8), bone: B('palm') }); }
    const mesh = LC.skinnedMesh(sc.geometry({ cell: .1, ao: .6 }), rig, o.mat || LC.mat.big), root = new THREE.Group();
    root.add(mesh);
    const h = { root, mesh, b: rig.by, curl: 0, target: 0 };
    /* curl: 0 — раскрыта, 1 — щепоть, 2 — кулак, -1 — ладонь лодочкой */
    h.set = (k, spread) => {
      const b = h.b, s = spread === undefined ? .05 : spread;
      names.forEach((n, i) => {
        const a = k < 0 ? .3 * -k : k <= 1 ? lerp(.08, i === 0 ? .62 : i === 1 ? .7 : 1.05, k) : lerp(i === 0 ? .62 : i === 1 ? .7 : 1.05, 1.5, k - 1);
        b[n + 1].rotation.set(-a * .9, 0, (i - 1.5) * s); b[n + 2].rotation.set(-a * 1.05, 0, 0); b[n + 3].rotation.set(-a * .7, 0, 0);
      });
      const q = k < 0 ? .1 : Math.min(1, k); b.t1.rotation.set(-.5 * q, .75 * q, .28 * q); b.t2.rotation.set(-.35 * q, 0, .3 * q); b.t3.rotation.set(-.3 * q, 0, .3 * q);
      h.curl = k;
    };
    h.set(0);
    return h;
  };
})();
