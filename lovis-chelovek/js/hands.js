/* Руки и вещи в них. Пальцы гнутся вокруг вещи, а рука держит её так, как держат в жизни:
   кружку перед собой, микрофон у рта, сумку на весу. */
(function () {
  'use strict';
  const LC = window.LC, S = LC.S, TAU = LC.TAU;
  const { lerp, clamp, sat, smooth } = LC;
  const sin = Math.sin, cos = Math.cos;

  /* ------------------------------------------------------------------ */
  /* Система координат кисти. Начало в запястье.                          */
  /* n — от ладони к вещи, u — вдоль пальцев, w — в сторону большого пальца */
  /* Рука просто висит: n — к телу, u — вниз, w — вперёд                  */
  /* ------------------------------------------------------------------ */
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  function frame(s, o, U, W) {
    U = norm(U || [0, -1, 0]); W = W || [0, 0, 1]; const d = dot(W, U); W = norm([W[0] - U[0] * d, W[1] - U[1] * d, W[2] - U[2] * d]);
    const c = cross(U, W); return { s, o, U, W, N: s > 0 ? c : [-c[0], -c[1], -c[2]] };
  }
  /* фигуру из координат кисти (n, u, w) — в координаты тела */
  function place(F, shape, c) {
    const a = shape.p, p = new Array(a.length), o = F.o, { N, U, W } = F, t = c || [0, 0, 0]; let I = shape.i;
    for (let i = 0; i < a.length; i += 3) { const n = a[i] + t[0], u = a[i + 1] + t[1], w = a[i + 2] + t[2]; for (let k = 0; k < 3; k++) p[i + k] = o[k] + N[k] * n + U[k] * u + W[k] * w; }
    if (F.s < 0) { I = Array.from(I); for (let q = 0; q < I.length; q += 3) { const x = I[q + 1]; I[q + 1] = I[q + 2]; I[q + 2] = x; } }
    return { p, i: I, t: shape.t };
  }
  /* тело вращения вдоль w (вверх, когда рука держит вещь перед собой) и вдоль n */
  const alongW = (sh) => S.warp(sh, (x, y, z) => [x, -z, y]);
  const alongN = (sh) => S.warp(sh, (x, y, z) => [y, -x, z]);
  const turnN = (sh, a) => { const c = cos(a), q = sin(a); return S.warp(sh, (x, y, z) => [x, y * c - z * q, y * q + z * c]); };

  /* ------------------------------------------------------------------ */
  /* Пальцы                                                               */
  /* ------------------------------------------------------------------ */
  const FR = [.0178, .019, .0186, .0165], FL = [.138, .15, .144, .118];
  const fr = (i, n) => FR[Math.round(i * 3 / Math.max(1, n - 1))], fl = (i, n) => FL[Math.round(i * 3 / Math.max(1, n - 1))];

  /* h: { sc, F, k, c (цвет), bone, f1, f2, n (сколько пальцев) } */
  function base(h) {
    const { sc, F, k, c, bone } = h;
    sc.add(place(F, S.warp(S.ball(12, 9), (x, y, z) => [x * .036 * k, y * .066 * k, z * .061 * k * (1 + .12 * y)]), [0, .047 * k, 0]), { color: c, bone, lump: .004 * k });
    sc.add(place(F, S.warp(S.ball(9, 7), (x, y, z) => [x * .038 * k, y * .038 * k, z * .042 * k])), { color: c, bone, lump: .002 * k, noAO: true });
    sc.add(place(F, S.warp(S.ball(9, 7), (x, y, z) => [x * .026 * k, y * .042 * k, z * .026 * k]), [.008 * k, .04 * k, .042 * k]), { color: c, bone, lump: .002 * k, noAO: true });
  }
  function stick(h, pts, r, bone, segs) {
    h.sc.add(place(h.F, S.tube(pts, [r * .98, r * 1.04, r, r * .97, r * .82], { radial: 7, segs: segs || 11 })), { color: h.c, bone: bone === undefined ? h.bone : bone, lump: .0012 * h.k, noAO: false });
  }
  const wOf = (i, n) => lerp(.045, -.045, n > 1 ? i / (n - 1) : .5);

  const GRIP = {
    /* пустая рука: пальцы чуть согнуты, есть два сустава */
    loose(h) {
      const { k, bone } = h, n = h.n || 4, f1 = h.f1 === undefined ? bone : h.f1, f2 = h.f2 === undefined ? bone : h.f2;
      for (let i = 0; i < n; i++) {
        const q = n > 1 ? i / (n - 1) : 0, w = wOf(i, n) * k, L = fl(i, n) * k * .92, a1 = .2 + .16 * q, a2 = a1 + .42 + .16 * q, a3 = a2 + .34, sp = lerp(.16, -.2, q);
        const K = [0, .09 * k, w], A = [K[0] + sin(a1) * L * .42, K[1] + cos(a1) * L * .42, w + sp * L * .42], C = [A[0] + sin(a2) * L * .33, A[1] + cos(a2) * L * .33, A[2] + sp * L * .2], D = [C[0] + sin(a3) * L * .25, C[1] + cos(a3) * L * .25, C[2] + sp * L * .08];
        stick(h, [[0, .055 * k, w * .9], K, A, C, D], fr(i, n) * k, (x, y, z, t) => (t < .38 ? [bone, f1, smooth(.16, .34, t)] : [f1, f2, smooth(.42, .6, t)]), 12);
      }
      stick(h, [[.004 * k, .022 * k, .036 * k], [.01 * k, .052 * k, .066 * k], [.022 * k, .086 * k, .08 * k], [.036 * k, .115 * k, .078 * k]], .0205 * k, (x, y, z, t) => [bone, f1, smooth(.5, 1, t) * .5], 9);
      return { n: .03 * k, u: .09 * k, w: 0, out: 0 };
    },
    /* кулак вокруг круглой палки, rc — её толщина */
    fist(h, o) {
      const { k } = h, rc = o.r || .014, C = { n: .03 * k + rc, u: .088 * k, w: 0 };
      for (let i = 0; i < 4; i++) {
        const w = wOf(i, 4) * k, r = FR[i] * k, R = rc + r * .94, L = FL[i] * k * 1.12, a0 = 1.3, p0 = [C.n - R * cos(a0), C.u + R * sin(a0), w], K = [-.003 * k, .1 * k, w];
        const d = Math.hypot(p0[0] - K[0], p0[1] - K[1]), a1 = a0 + clamp((L - d) / R, .5, 3.25), pts = [[0, .058 * k, w * .9], K];
        for (let q = 0; q <= 4; q++) { const a = lerp(a0, a1, q / 4); pts.push([C.n - R * cos(a), C.u + R * sin(a), w]); }
        stick(h, pts, r, undefined, 14);
      }
      const r = .0205 * k, R2 = rc + r * .95, R3 = rc + r * 2.55, at = (a, R, w) => [C.n - R * cos(a), C.u + R * sin(a), w * k];
      stick(h, [[.003 * k, .02 * k, .036 * k], [.012 * k, .044 * k, .066 * k], at(-1.35, R2 * 1.05, .073), at(-2.25, R2 * 1.12, .068), at(-3.0, lerp(R2, R3, .72), .052), at(-3.5, R3, .034)], r, undefined, 14);
      C.out = rc + FR[1] * k * 1.9; return C;
    },
    /* плоская вещь в ладони: пальцы зацепились за дальний край, большой палец за ближний */
    flat(h, o) {
      const { k } = h, d = o.d, b = o.b, n0 = .031 * k, u0 = .045 * k, u1 = u0 + b, C = { n: n0 + d / 2, u: u0 + b / 2, w: 0, out: d / 2 };
      for (let i = 0; i < 4; i++) {
        const w = wOf(i, 4) * k, r = FR[i] * k, R = d / 2 + r * .9, L = FL[i] * k * 1.1, e = u1 - r * .25, pts = [[0, .058 * k, w * .9], [-.002 * k, .1 * k, w]];
        if (e > .125 * k) pts.push([n0 - r * .8, lerp(.1 * k, e, .6), w]);
        for (const a of [.5, 1.35, 2.2, 2.9]) pts.push([C.n - R * cos(a), e + R * sin(a), w]);
        const rest = clamp(L - (e - .1 * k) - R * 2.6, .004, .045 * k); pts.push([C.n + R * .98, e - rest, w]);
        stick(h, pts, r, undefined, 15);
      }
      const r = .0205 * k; stick(h, [[.003 * k, .02 * k, .036 * k], [.016 * k, .03 * k, .064 * k], [C.n, u0 - r * .72, .066 * k], [n0 + d + r * .72, u0 + .018 * k, .056 * k], [n0 + d + r * .86, u0 + .06 * k, .034 * k]], r, undefined, 13);
      return C;
    },
    /* лист бумаги: четыре пальца сзади, большой спереди */
    pinch(h, o) {
      const { k } = h, d = o.d || .014, n0 = .034 * k, C = { n: n0 + d / 2, u: .074 * k, w: 0, out: d / 2 };
      for (let i = 0; i < 4; i++) { const w = wOf(i, 4) * k, r = FR[i] * k, L = FL[i] * k; stick(h, [[0, .058 * k, w * .9], [.002 * k, .1 * k, w], [n0 - r * 1.25, .1 * k + L * .42, w * 1.16], [n0 - r * .9, .1 * k + L * .8, w * 1.26]], r, undefined, 10); }
      const r = .0205 * k; stick(h, [[.003 * k, .02 * k, .036 * k], [.022 * k, .034 * k, .066 * k], [n0 + d + r * .8, .068 * k, .06 * k], [n0 + d + r * .92, .118 * k, .036 * k]], r, undefined, 11);
      return C;
    },
    /* шар на ладони */
    cup(h, o) {
      const { k } = h, rb = o.r, C = { n: .034 * k + rb, u: .086 * k, w: 0, out: rb };
      for (let i = 0; i < 4; i++) {
        const w = wOf(i, 4) * k * 1.45, r = FR[i] * k, R = Math.sqrt(Math.pow(rb + r * .85, 2) - w * w), L = FL[i] * k * 1.15, a0 = .55, p = (a) => [C.n - R * cos(a), C.u + R * sin(a), w], q0 = p(a0), K = [-.002 * k, .1 * k, w * .78], dd = Math.hypot(q0[0] - K[0], q0[1] - K[1]), a1 = a0 + clamp((L - dd) / R, .3, 1.7);
        stick(h, [[0, .058 * k, w * .6], K, q0, p(lerp(a0, a1, .5)), p(a1)], r, undefined, 12);
      }
      const r = .0205 * k, w = .062 * k, R = Math.sqrt(Math.pow(rb + r * .85, 2) - w * w), p = (a) => [C.n - R * cos(a), C.u + R * sin(a), w];
      stick(h, [[.003 * k, .02 * k, .036 * k], [.012 * k, .03 * k, .064 * k], p(-.75), p(-1.15), p(-1.55)], r, undefined, 11);
      return C;
    }
  };

  /* ------------------------------------------------------------------ */
  /* Вещи. Центр хвата в нуле: A(фигура, [n, u, w], {цвет…})              */
  /* ------------------------------------------------------------------ */
  const metal = '#a8adb3', dark = '#26272b';
  const ITEM = {
    mug: { grip: 'fist', r: .013, make({ A, T, C, o }) {
      const c = o.c || '#e9e1cf', M = C.out + .058, sc = o.c2 || (o.c ? '#f4ead4' : '#c8503a');
      A(alongW(S.lathe([[0, -.1], [.06, -.1], [.069, -.088], [.071, .092], [.066, .1], [.056, .098], [.053, -.06], [0, -.06]], 18)), [M, 0, 0], { color: c, gloss: .5 });
      A(alongW(S.warp(S.ball(12, 5), (x, y, z) => [x * .054, y * .008, z * .054])), [M, 0, .062], { color: '#3a1f12', gloss: .8, lump: 0 });
      T([[M - .058, 0, .076], [.022, 0, .1], [0, 0, .08], [0, 0, 0], [0, 0, -.08], [.022, 0, -.1], [M - .058, 0, -.076]], .0135, { radial: 7, segs: 18 }, { color: c, gloss: .5 });
      const star = S.warp(S.puff(S.star(5, .036, .017), .02), (x, y, z) => [x, z, y]); A(star, [M, .07, 0], { color: sc, gloss: .4, lump: .001 });
    } },
    phone: { grip: 'flat', d: .024, b: .104, make({ A, o, sc }) {
      const c = o.c || sc.rng.pick(['#1b1c22', '#d8d3c7', '#b5486a', '#2f5f7a']);
      A(S.box(.024, .104, .21, .011, 2), [0, 0, .045], { color: c, gloss: .5, lump: .001 });
      A(S.box(.006, .088, .186, .003, 1), [.0105, 0, .045], { color: '#9fdcff', glow: .85, lump: 0 });
      A(S.box(.01, .036, .05, .005, 1), [-.0135, -.024, .112], { color: '#101116', gloss: .7, lump: 0 });
      for (const q of [-1, 1]) A(S.warp(S.ball(8, 5), (x, y, z) => [x * .006, y * .011, z * .011]), [-.019, -.024, .112 + q * .0125], { color: '#5d6a80', gloss: 1, lump: 0, noAO: true });
    } },
    calc: { grip: 'flat', d: .032, b: .15, make({ A }) {
      A(S.box(.032, .15, .3, .014, 2), [0, 0, .085], { color: '#3a3f3a', lump: .002 });
      A(S.box(.01, .122, .056, .004, 1), [-.0155, 0, .19], { color: '#c3df98', glow: .6, lump: 0 });
      for (let i = 0; i < 4; i++) A(S.box(.004, .015, .034, .002, 1), [-.0215, -.042 + i * .026, .19], { color: '#2b3322', lump: 0, noAO: true });
      for (let y = 0; y < 5; y++) for (let x = 0; x < 4; x++) A(S.box(.014, .024, .022, .005, 1), [-.0185, (x - 1.5) * .033, .138 - y * .033], { color: x === 3 ? (y === 4 ? '#d5452c' : '#c98a2b') : '#e9e1cf', gloss: .3, lump: 0 });
    } },
    papers: { grip: 'pinch', d: .018, make({ A }) {
      [[.005, -.05], [0, .02], [-.006, -.01]].forEach(([n, a], i) => A(turnN(S.box(.0055, .25, .34, .002, 1), a), [n, .125, .075], { color: ['#e6dfcb', '#efe8d6', '#f7f2e6'][i], lump: .0015 }));
      A(S.box(.003, .12, .016, .001, 1), [-.0105, .12, .215], { color: '#3b3a38', lump: 0, noAO: true });
      for (let i = 0; i < 6; i++) A(S.box(.003, i === 5 ? .1 : .19, .008, .001, 1), [-.0105, i === 5 ? .08 : .125, .178 - i * .026], { color: '#8a857c', lump: 0, noAO: true });
      A(alongN(S.warp(S.torus(.026, .005, 16, 5), (x, y, z) => [x, y * .6, z])), [-.011, .195, -.035], { color: '#5a5fb8', lump: 0, noAO: true });
    } },
    newspaper: { grip: 'pinch', d: .02, make({ A }) {
      A(turnN(S.box(.01, .37, .47, .004, 1), .02), [.004, .185, .1], { color: '#d6cdb6', lump: .004 }); A(S.box(.009, .37, .47, .004, 1), [-.005, .185, .1], { color: '#e9e1cd', lump: .003 });
      A(S.box(.004, .31, .05, .001, 1), [-.0115, .185, .29], { color: '#24211f', lump: 0, noAO: true }); A(S.box(.004, .15, .13, .001, 1), [-.0115, .265, .18], { color: '#8d887e', lump: 0, noAO: true });
      A(S.warp(S.ball(8, 6), (x, y, z) => [x * .004, y * .03, z * .038]), [-.0135, .265, .185], { color: '#c9c2b2', lump: 0, noAO: true });
      for (let c = 0; c < 2; c++) for (let i = 0; i < (c ? 6 : 10); i++) A(S.box(.004, .14, .007, .001, 1), [-.0115, .105 + c * .16, (c ? .095 : .24) - i * .025], { color: '#7d776c', lump: 0, noAO: true });
    } },
    selfie: { grip: 'fist', r: .017, make({ A, T }) {
      T([[0, 0, -.12], [0, 0, .1]], [.017, .019, .018], { radial: 8, segs: 4, cap: .5 }, { color: dark });
      T([[0, 0, .09], [0, .03, .19], [0, .13, .32], [0, .27, .41]], .0095, { radial: 6, segs: 9 }, { color: '#d9d5cf', gloss: .5 });
      const tilt = (sh) => turnN(sh, .32);
      A(tilt(S.box(.115, .022, .21, .01, 2)), [0, .29, .47], { color: '#1b1c22', gloss: .5, lump: 0 }); A(tilt(S.box(.098, .006, .185, .003, 1)), [0, .278, .467], { color: '#ffd1e8', glow: .9, lump: 0 });
      A(tilt(S.box(.05, .03, .06, .01, 1)), [0, .3, .43], { color: '#d9d5cf', lump: 0 });
    } },
    dumbbell: { grip: 'fist', r: .02, make({ A, T }) {
      T([[0, 0, -.24], [0, 0, .24]], .02, { radial: 8, segs: 4, cap: .2 }, { color: metal, gloss: .6 });
      for (const q of [-1, 1]) { A(alongW(S.lathe([[0, -.04], [.09, -.04], [.108, -.026], [.108, .026], [.09, .04], [0, .04]], 18)), [0, 0, q * .15], { color: dark, gloss: .4, lump: .003 }); A(alongW(S.lathe([[0, -.022], [.062, -.022], [.074, -.01], [.074, .01], [.062, .022], [0, .022]], 16)), [0, 0, q * .212], { color: '#c0392b', gloss: .4, lump: .002 }); }
    } },
    wrench: { grip: 'fist', r: .022, make({ T }) {
      T([[0, 0, -.13], [0, 0, 0], [0, 0, .25]], [.024, .021, .024], { radial: 8, segs: 5, flat: .62, up: [1, 0, 0], cap: .4 }, { color: metal, gloss: .6 });
      const P = []; for (let i = 0; i <= 8; i++) { const a = lerp(.75, TAU - .75, i / 8); P.push([0, sin(a) * .058, .31 + cos(a) * .058]); } T(P, [.026, .03, .036, .03, .026], { radial: 8, segs: 16, flat: .62, up: [1, 0, 0], cap: .3 }, { color: metal, gloss: .6 });
    } },
    plunger: { grip: 'fist', r: .019, make({ A, T }) {
      T([[0, 0, -.2], [0, 0, .36]], [.019, .0185, .019], { radial: 8, segs: 4, cap: .8 }, { color: '#c08a4c' });
      A(alongW(S.lathe([[0, -.09], [.032, -.085], [.046, -.045], [.105, .0], [.122, .04], [.118, .055], [.102, .05], [.088, .015], [.03, -.02], [0, -.025]], 20)), [0, 0, .43], { color: '#b03a2c', gloss: .35 });
    } },
    shovel: { grip: 'fist', r: .02, make({ T }) {
      T([[0, 0, -.52], [0, 0, 0], [0, 0, .36]], [.0205, .02, .0205], { radial: 8, segs: 7, cap: .3 }, { color: '#b98a52' });
      T([[0, -.075, .375], [0, 0, .38], [0, .075, .375]], [.021, .024, .021], { radial: 7, segs: 4 }, { color: '#8a5a2c' });
      T([[0, 0, -.46], [0, .004, -.56], [0, .012, -.7], [0, .0, -.9]], [.05, .105, .115, .03], { radial: 12, segs: 9, flat: .16, up: [0, 1, 0], cap: .5 }, { color: '#8d939a', gloss: .5 });
    } },
    cucumber: { grip: 'fist', r: .034, make({ A, T }) {
      T([[0, .012, -.13], [0, 0, 0], [0, -.004, .1], [0, .02, .2]], [.028, .037, .04, .036, .026], { radial: 10, segs: 9 }, { color: LC.marble('#4d7f2f', '#7ba83f', 9), lump: .006 });
      for (let i = 0; i < 7; i++) { const a = i * 2.4; A(S.ball(6, 5), [cos(a) * .034, sin(a) * .034 + .004, .085 + i * .015], { color: '#a4cc5c', lump: 0, noAO: true, scale: .0075 }); }
    } },
    bouquet: { grip: 'fist', r: .024, make({ A, T, o }) {
      T([[0, 0, -.14], [0, 0, 0], [0, 0, .1]], [.034, .023, .024, .03], { radial: 8, segs: 5, cap: .3 }, { color: '#5f8f42', lump: .006 });
      A(alongW(S.lathe([[.026, .055], [.034, .055], [.07, .12], [.135, .2], [.128, .207], [.06, .135], [.02, .08]], 16)), [0, 0, 0], { color: o.wrap || '#ead9ae', lump: .01 });
      for (let i = 0; i < 13; i++) { const a = i * 2.4, q = Math.sqrt((i + .4) / 13) * .105, z = .225 + Math.sqrt(Math.max(0, .0135 - q * q)) * .7; A(S.warp(S.ball(9, 7), (x, y, w) => [x * .043, y * .043, w * .04]), [cos(a) * q, sin(a) * q, z], { color: ['#e58f9d', '#f3e8d6', '#d8485c', '#f3c94f'][i % 4], lump: .011, freq: 14 }); }
      for (let i = 0; i < 4; i++) { const a = i * 1.57 + .5; T([[cos(a) * .08, sin(a) * .08, .17], [cos(a) * .135, sin(a) * .135, .22], [cos(a) * .165, sin(a) * .165, .215]], [.016, .024, .006], { radial: 6, segs: 4, flat: .4, up: [0, 0, 1] }, { color: '#5f8f42' }); }
    } },
    stamp: { grip: 'fist', r: .021, make({ A }) {
      A(alongW(S.lathe([[0, .13], [.03, .126], [.043, .1], [.03, .078], [.02, .05], [.02, -.05], [.03, -.085], [.068, -.1], [.07, -.14], [0, -.14]], 16)), [0, 0, 0], { color: '#6b3d22', gloss: .4 }); A(alongW(S.lathe([[0, -.012], [.064, -.012], [.064, .012], [0, .012]], 16)), [0, 0, -.15], { color: '#3b4fb0', lump: 0 });
    } },
    drill: { grip: 'fist', r: .027, make({ A, T }) {
      A(S.box(.05, .058, .22, .02, 2), [0, 0, .01], { color: dark, lump: .002 }); A(S.box(.08, .12, .06, .018, 2), [0, .012, -.13], { color: '#3a3b40', lump: .002 });
      T([[0, -.085, .15], [0, .02, .152], [0, .14, .15]], [.05, .06, .062, .05], { radial: 12, segs: 6, cap: .4 }, { color: '#d98b2b' }); T([[0, .13, .15], [0, .215, .15]], [.042, .036, .022], { radial: 10, segs: 4, cap: .2 }, { color: '#55585e', gloss: .5 });
      T([[0, .2, .15], [0, .43, .15]], (t) => .0135 * (1 - .55 * t) * (1 + .22 * sin(t * 40)), { radial: 7, segs: 18, cap: .8 }, { color: '#b9bec4', gloss: .7, lump: 0 });
    } },
    mic: { grip: 'fist', r: .02, make({ A, T }) {
      T([[0, 0, -.14], [0, 0, 0], [0, 0, .1]], [.015, .019, .024], { radial: 8, segs: 5, cap: .4 }, { color: dark, gloss: .3 }); A(alongW(S.torus(.032, .012, 16, 6)), [0, 0, .105], { color: '#d9b04a', gloss: .8, lump: 0 });
      A(S.ball(14, 11), [0, 0, .148], { color: '#9ea3a9', gloss: .4, lump: .004, freq: 26, scale: .05 });
    } },
    rod: { grip: 'fist', r: .02, make({ A, T }) {
      T([[0, .0, -.24], [0, 0, 0], [0, 0, .11]], [.024, .02, .022], { radial: 8, segs: 5, cap: .6 }, { color: LC.marble('#c99a5c', '#a8743a', 16) });
      T([[0, 0, .1], [0, -.006, .5], [0, .02, .95], [0, .09, 1.32]], [.0145, .011, .008, .004], { radial: 7, segs: 12 }, { color: '#9c6a30' });
      A(alongN(S.lathe([[0, -.032], [.044, -.032], [.044, -.02], [.026, -.016], [.026, .016], [.044, .02], [.044, .032], [0, .032]], 16)), [0, .062, .135], { color: dark, gloss: .5, lump: .001 }); T([[0, .015, .13], [0, .045, .135]], .01, { radial: 6, segs: 2 }, { color: metal, gloss: .6 });
      T([[.035, .062, .135], [.055, .062, .135], [.055, .1, .15]], .0075, { radial: 6, segs: 5 }, { color: metal, gloss: .6 });
    } },
    guide: { grip: 'fist', r: .014, make({ A, T, o }) {
      T([[0, 0, -.18], [0, 0, .66]], .014, { radial: 7, segs: 4 }, { color: '#c9c1ad' }); A(S.warp(S.puff([[-.02, -.09], [.26, -.02], [.24, .06], [-.02, .1]], .02, { mid: [.1, .01] }), (x, y, z) => [z, x, y]), [0, 0, .56], { color: o.c || '#e2642a' });
    } },
    ball: { grip: 'cup', r: .105, make({ A, o }) { A(S.ball(18, 14), [0, 0, 0], { color: o.c || '#9fd8e8', glow: .5, gloss: 1, lump: 0, scale: .105 }); A(S.ball(7, 5), [.045, -.045, .055], { color: '#ffffff', glow: 1, lump: 0, noAO: true, scale: .014 }); } },
    /* эти висят и качаются: они на своей кости, поэтому всегда смотрят вниз (а шарик — вверх) */
    keys: { grip: 'fist', r: .009, hang: 1, make({ A, T }) {
      A(alongN(S.torus(.066, .0085, 20, 6)), [0, .064, 0], { color: '#b9bcc0', gloss: .8, lump: 0 });
      for (let i = 0; i < 5; i++) { const a = lerp(-1, 1, i / 4), c = i % 2 ? '#d9b04a' : metal, z = a * .05, u = .064 + Math.sqrt(.066 * .066 - z * z), q = a * .42, n = (i % 2 ? 1 : -1) * .008, e = (d, k) => [n, u + cos(q) * d + sin(q) * -(k || 0), z + sin(q) * d + cos(q) * (k || 0)]; A(alongN(S.torus(.018, .0085, 12, 5)), e(.018), { color: c, gloss: .7, lump: 0 }); T([e(.036), e(.13)], .009, { radial: 6, segs: 2, cap: .3 }, { color: c, gloss: .7, lump: 0 }); for (const d of [.1, .122]) T([e(d), e(d, .024)], .0065, { radial: 5, segs: 2, cap: .2 }, { color: c, gloss: .7, lump: 0 }); }
    } },
    balloon: { grip: 'fist', r: .008, hang: 1, make({ A, T, o }) {
      const c = o.c || '#d7352b'; T([[0, .02, 0], [-.02, -.3, .03], [-.1, -.65, -.02], [-.1, -.98, 0]], .0055, { radial: 5, segs: 12 }, { color: '#e9e1cf', lump: 0 });
      A(S.warp(S.ball(18, 14), (x, y, z) => [x * .175 * (1 - .12 * y), y * .215, z * .175 * (1 - .12 * y)]), [-.1, -1.19, 0], { color: c, gloss: .8, lump: .005 }); A(S.lathe([[0, 0], [.014, .004], [.03, .034], [0, .03]].map(([a, b]) => [a, b]), 8), [-.1, -.985, 0], { color: LC.shade(LC.rgb(c), .8), gloss: .5, lump: 0 });
    } },
    bag: { grip: 'fist', r: .021, hang: 1, make({ A, T, o }) {
      const c = o.c || '#7a4a88', d = LC.shade(LC.rgb(c), .7);
      A(S.warp(S.box(.16, .3, .34, .06, 3), (x, y, z) => [x * (1 + .5 * (y + .15)), y, z * (1 + .35 * (y + .15))]), [0, .31, 0], { color: o.fn || c, lump: .016 }); A(S.warp(S.torus(1, .06, 18, 6), (x, y, z) => [x * .066, y * .2, z * .155]), [0, .165, 0], { color: d, lump: .003 });
      for (const q of [-1, 1]) T([[q * .055, .2, -.11], [q * .03, .06, -.09], [q * .009, 0, -.03], [q * .009, 0, .03], [q * .03, .06, .09], [q * .055, .2, .11]], .0125, { radial: 6, segs: 12 }, { color: d, lump: .001 });
      if (o.leek) for (let i = 0; i < 3; i++) { const g = i === 1 ? '#7fae3a' : '#5d9437'; T([[(i - 1) * .02, .22, .085], [(i - 1) * .03, .02, .14 + i * .014], [(i - 1) * .05, -.1, .17 + i * .05]], [.022, .021, .007], { radial: 7, segs: 6 }, { color: (x, y, z, t) => LC.mix('#f1ecd8', g, smooth(.1, .4, t)), lump: .003 }); }
    } },
    case: { grip: 'fist', r: .015, hang: 1, make({ A, T, o }) {
      A(S.box(.12, .29, .42, .03, 3), [0, .245, 0], { color: o.c || '#5a3521', gloss: .25 }); T([[0, .11, -.1], [0, .02, -.092], [0, 0, -.05], [0, 0, .05], [0, .02, .092], [0, .11, .1]], .0145, { radial: 7, segs: 12 }, { color: '#2c1a12' });
      for (const q of [-1, 1]) A(S.box(.13, .05, .05, .008, 1), [0, .16, q * .12], { color: '#d9b04a', gloss: .7, lump: 0 });
    } },
    basket: { grip: 'fist', r: .015, hang: 1, make({ A, T }) {
      const c = LC.marble('#a8743a', '#7c4f22', 14);
      A(S.warp(S.lathe([[0, .12], [.12, .12], [.135, .1], [.175, -.05], [.19, -.07], [.185, -.085], [.16, -.075], [.115, .07], [0, .07]].reverse(), 20), (x, y, z) => [x * .82, y, z]), [0, .36, 0], { color: c, lump: .01, freq: 16 });
      T([[0, .3, -.172], [0, .14, -.15], [0, .015, -.085], [0, 0, 0], [0, .015, .085], [0, .14, .15], [0, .3, .172]], .0145, { radial: 7, segs: 16 }, { color: '#7c4f22', lump: .002 });
      for (let i = 0; i < 6; i++) { const a = i * 1.15, q = i ? .085 : 0, x = cos(a) * q * .8, z = sin(a) * q, k = i % 2 ? '#c4402c' : '#a8693a'; T([[x, .33, z], [x, .27, z]], .022, { radial: 7, segs: 2 }, { color: '#efe6d0' }); A(S.warp(S.dome(12, 5, .55, .2), (X, Y, Z) => [X * .058, -Y * .046, Z * .058]), [x, .275, z], { color: k, gloss: .35, lump: .004 }); }
    } }
  };
  LC.ITEM = ITEM;

  /* Вылепить кисть. F — система координат, held — что в руке или null */
  function hand(sc, F, k, color, bones, held, o) {
    const h = Object.assign({ sc, F, k, c: LC.rgb(color), n: 4 }, bones, o || {}); base(h);
    const it = held && ITEM[held.t]; if (!it) return GRIP.loose(h);
    const C = GRIP[it.grip](h, it), bone = it.hang && h.it !== undefined ? h.it : h.bone, at = (q) => [C.n + q[0], C.u + q[1], C.w + q[2]];
    const A = (sh, q, p) => { if (p.scale) { const m = p.scale; sh = S.warp(sh, (x, y, z) => [x * m, y * m, z * m]); } const P = Object.assign({ bone, lump: .004 }, p); delete P.scale; sc.add(place(F, sh, at(q)), P); };
    const T = (pts, r, p, q) => sc.add(place(F, S.tube(pts, r, p), at([0, 0, 0])), Object.assign({ bone, lump: .0025 }, q));
    sc.note('item' + (F.s > 0 ? 'L' : 'R'), () => it.make({ A, T, C, o: held, k, sc })); return C;
  }

  /* ------------------------------------------------------------------ */
  /* Как держат. arm: плечо [вперёд, внутрь, наружу], fore: локоть,        */
  /* U — куда смотрят пальцы, W — куда большой палец (x > 0 наружу)        */
  /* swim — в воде плывут на одной руке, а вещь несут перед собой          */
  /* ------------------------------------------------------------------ */
  const HOLD = {
    mug: { arm: [-.3, .28, .1], fore: -1.25, U: [-.38, -.05, .92], W: [0, 1, 0], swim: 1, up: 1 },
    phone: { arm: [-.5, .55, .12], fore: -1.45, U: [-.72, .16, .66], W: [.06, .86, .5], swim: 1 },
    calc: { arm: [-.42, .5, .12], fore: -1.35, U: [-.8, .04, .6], W: [0, .97, .22], swim: 1 },
    papers: { arm: [-.36, .5, .12], fore: -1.35, U: [-.8, .02, .6], W: [0, .97, .22], swim: 1 },
    newspaper: { arm: [-.46, .45, .14], fore: -1.16, U: [-.86, .02, .5], W: [0, .97, .24] },
    selfie: { arm: [-1.2, -.15, .22], fore: -.3, U: [.1, -.08, 1], W: [0, 1, .05], swim: 1 },
    mic: { arm: [-1.02, .5, .12], fore: -1.05, U: [-.42, .42, .8], W: [-.12, .74, -.66] },
    bouquet: { arm: [-.4, .32, .1], fore: -1.12, U: [-.35, -.2, .9], W: [0, .95, .3] },
    cucumber: { arm: [-.4, .35, .1], fore: -1.2, U: [-.4, -.1, .9], W: [0, .96, .26] },
    balloon: { arm: [-.25, .05, .16], fore: -1.1, U: [0, -.1, 1], W: [0, 1, .1] },
    drill: { arm: [-.35, .16, .12], fore: -1.12, U: [-.1, .05, 1], W: [0, 1, 0] },
    stamp: { arm: [-.35, .2, .1], fore: -1.15, U: [-.2, -.1, .95], W: [0, 1, 0] },
    rod: { arm: [-.3, .1, .12], fore: -.95, U: [0, -.42, .9], W: [0, .9, .42] },
    guide: { arm: [-.5, 0, .14], fore: -1.3, U: [0, .1, 1], W: [0, 1, 0] },
    plunger: { arm: [-.4, .02, .18], fore: -1.15, U: [.1, -.05, 1], W: [.1, 1, 0] },
    shovel: { arm: [-.3, -.1, .26], fore: -1.15, U: [.05, 0, 1], W: [0, 1, 0], bend: { U: [0, -.72, -.4], W: [0, .5, -.86] } },
    wrench: { arm: [-.2, .06, .14], fore: -.75, U: [0, -.62, .78], W: [0, .78, .62] },
    dumbbell: { arm: [-.08, .02, .1], fore: -.95, curl: .8, tw: 1.35 },
    ball: { arm: [-.45, .3, .12], fore: -1.12, U: [-.35, .02, .94], N: [0, 1, 0] },
    keys: { arm: [0, 0, .12], fore: -.16, k: .7 }, bag: { arm: [0, 0, .12], fore: -.12, k: .65 }, case: { arm: [0, 0, .12], fore: -.12, k: .65 }, basket: { arm: [0, 0, .13], fore: -.16, k: .65 }
  };
  /* в каких позах вещь держат спокойно (1), несут вплавь (2), а в каких не до неё (0) */
  const CALM = { stand: 1, idle: 1, walk: 1, float: .95, sit: 1, sitfloat: 1, belly: .95, jelly: 1, dance: .92, dangle: .85, glass: 1, wave: 1, knock: 1, fist: 1, crawl: 2, frog: 2, eel: 2 };
  const BUSY = { wave: 1, knock: 1, fist: 1 };
  /* пустая рука: -1 ладонь раскрыта, 0 как висит, 1 кулак */
  const CURL = { crawl: -.55, frog: -.75, dog: -.1, eel: -.2, float: -.15, belly: -.5, struggle: -.9, wave: -1, glass: -1, give: -.6, dance: -.4, jelly: -.5, fist: 1, knock: 1 };

  /* плечо и локоть под вещь. Зовётся сразу после позы */
  function arms(P, b, t) {
    const H = P.m && P.m.held; if (!H || !b.foreL) return;
    for (const n of ['L', 'R']) {
      const h = H[n] && HOLD[H[n].t]; if (!h) continue; const s = n === 'L' ? 1 : -1; let w = CALM[P.pose] || 0; if (s < 0 && BUSY[P.pose]) w = 0; if (P.pose === 'belly' && h.up) w = 0;
      const a = b['arm' + n].rotation, f = b['fore' + n].rotation;
      if (w === 2) { if (h.swim) { a.set(-2.72 + .07 * sin(t * 2.2), 0, s * .2); f.set(-.32, 0, 0); } continue; }
      if (!w) continue; w *= h.k || 1; const inn = h.arm[1] * (1 - sat((P.m.out || 0) * 1.7)), low = P.rec.low || 0; /* low — над руками ещё головы, вещь держат ниже */
      a.set(lerp(a.x, h.arm[0] + .035 * sin(t * 1.6 + s), w), lerp(a.y, -s * inn, w), lerp(a.z, s * h.arm[2], w)); f.set(lerp(f.x, h.fore * (1 - low) + (h.curl ? h.curl * sin(t * 2.4) : 0), w), lerp(f.y, 0, w), lerp(f.z, 0, w));
    }
  }

  const V = () => new THREE.Vector3(), Qt = () => new THREE.Quaternion(), qP = Qt(), qD = Qt(), qI = Qt(), qT = Qt(), M = new THREE.Matrix4(), vx = V(), vy = V(), vz = V(), eu = new THREE.Euler();
  /* повернуть кисть так, чтобы пальцы смотрели по U, а большой палец по W (или ладонь по N) */
  function lock(b, n, s, U, W, N, k) {
    const hb = b['hand' + n]; qP.copy(b['fore' + n].quaternion); let p = b['fore' + n].parent; while (p && p.isBone) { qP.premultiply(p.quaternion); p = p.parent; }
    if (U) U = norm([U[0] * s, U[1], U[2]]); else { vx.set(0, -1, 0).applyQuaternion(qP); U = [vx.x, vx.y, vx.z]; }
    if (N) { N = [N[0] * s, N[1], N[2]]; W = s > 0 ? cross(N, U) : cross(U, N); } else W = [W[0] * s, W[1], W[2]];
    const d = dot(W, U); W = norm([W[0] - U[0] * d, W[1] - U[1] * d, W[2] - U[2] * d]); const X = cross(W, U);
    M.makeBasis(vx.set(X[0], X[1], X[2]), vy.set(-U[0], -U[1], -U[2]), vz.set(W[0], W[1], W[2])); qD.setFromRotationMatrix(M); qD.premultiply(qI.copy(qP).invert());
    if (qD.w < 0) qD.set(-qD.x, -qD.y, -qD.z, -qD.w); hb.quaternion.identity().slerp(qD, k === undefined ? 1 : k);
  }

  /* кисть, пальцы и то, что висит. Зовётся, когда плечи и локти уже на месте */
  function wrists(P, b, t) {
    const H = P.m && P.m.held; if (!H || !b.handL) return;
    for (const n of ['L', 'R']) {
      const s = n === 'L' ? 1 : -1, it = H[n], h = it && HOLD[it.t], hb = b['hand' + n], w = CALM[P.pose] || 0, busy = s < 0 && BUSY[P.pose]; hb.rotation.set(0, 0, 0);
      if (h) {
        if (h[P.pose]) lock(b, n, s, h[P.pose].U, h[P.pose].W);
        else if (w === 2 && h.swim) lock(b, n, s, [-.1, .96, .22], [0, .22, -.97]);
        else if (h.tw) hb.rotation.y = s * h.tw;
        else if (h.U && w && w < 2 && !busy && !(P.pose === 'belly' && h.up)) lock(b, n, s, h.U, h.W, h.N, w);
        if (b['it' + n] && ITEM[it.t].hang) {
          /* сумка висит вниз, как ни крути руку */
          qP.copy(hb.quaternion).premultiply(b['fore' + n].quaternion); let p = b['fore' + n].parent; while (p && p.isBone) { qP.premultiply(p.quaternion); p = p.parent; } if (P.tilt) qP.premultiply(P.tilt.quaternion); qP.premultiply(P.root.quaternion);
          LC.bag(P, n, it.t === 'balloon', qT); b['it' + n].quaternion.copy(qP.invert()).multiply(qT);
        }
        continue;
      }
      const G = P.hung === 'hat' && P.hold && P.hold[n], gk = G ? (P.grip === undefined ? 1 : P.grip) : 0;
      if (G) lock(b, n, s, [G[0] - .12, G[1], G[2] + .06], null, [-1, -.12, .1], gk); else if (P.pose === 'glass') lock(b, n, s, [.12, .98, .16], null, [0, .1, 1]); else if (P.pose === 'give') lock(b, n, s, [-.3, .1, .95], null, [0, 1, 0]); else if (P.pose === 'wave' && s < 0) lock(b, n, s, null, null, [0, 0, 1]); else if (P.pose === 'float') hb.rotation.set(.12 * sin(t * 1.3 + s), 0, s * .18 * sin(t * 1.1));
      if (b['f1' + n]) { let c = CURL[P.pose] || 0; if (s > 0 && (P.pose === 'fist' || P.pose === 'knock')) c *= .35; if (P.pose === 'struggle') c = -.2 + .8 * sin(t * 13 + s); c += .1 * sin(t * 1.3 + s * 2); if (G) c = lerp(c, G[3], gk); const q = (g) => -s * (c < 0 ? c * g[0] : c * g[1]); b['f1' + n].rotation.set(0, 0, q([.34, 1.15])); b['f2' + n].rotation.set(0, 0, q([.55, 1.35])); }
    }
  }

  LC.hands = { frame, place, hand, arms, wrists, lock, HOLD, ITEM, SIZE: 1.2 };
})();
