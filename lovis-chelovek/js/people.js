/* Конструктор людей: скелет, лицо, одежда, вещи, движения. */
(function () {
  'use strict';
  const LC = window.LC, S = LC.S, TAU = LC.TAU;
  const { lerp, clamp, sat, smooth, Rng } = LC;

  /* ------------------------------------------------------------------ */
  /* Размеры тела по рецепту                                              */
  /* ------------------------------------------------------------------ */
  function measure(r) {
    const leg = r.leg || 1, tor = r.tor || 1, hs = r.hs || 1, f = r.fat || 1, w = r.wide || 1, nk = r.neck || 0;
    const hip = .72 * leg, sh = hip + .47 * tor, neck = hip + .57 * tor, headY = neck + .285 * hs + nk;
    const sx = (.165 + .05 * f) * w, m = { hip, chest: hip + .34 * tor, sh, neck, headY, hs, f, tor, sx, leg, nk };
    m.arm = r.arm || 1;
    m.belly = r.belly === undefined ? Math.max(0, (f - .95) * .26) : r.belly;
    /* профиль туловища: высота 0..1 -> полуширина */
    const pot = r.shape === 'pot', P = pot ? [[0, .13], [.07, .19], [.17, .208], [.26, .22], [.36, .252], [.47, .266], [.58, .256], [.72, .226], [.87, .192], [.95, .145], [1, .1]] : [[0, .17], [.1, .225], [.28, .24], [.5, .234], [.72, .232], [.87, .205], [.95, .15], [1, .1]];
    m.rx = (v) => {
      let i = 0; while (i < P.length - 2 && v > P[i + 1][0]) i++;
      const a = P[i], b = P[i + 1], q = sat((v - a[0]) / (b[0] - a[0]));
      /* толстый — бочонок, а не конус: шире всего живот, к ногам опять уже */
      const base = lerp(a[1], b[1], q), low = pot ? smooth(.95, .2, v) : lerp(smooth(.95, .2, v), 1.02 * Math.exp(-Math.pow((v - .37) / (v < .37 ? .3 : .36), 2)), smooth(1.05, 1.4, f));
      return base * lerp(w, f, low * .8) * (1 + (f - 1) * .25);
    };
    m.y = (v) => hip - .08 + v * (.67 * tor);
    m.v = (y) => sat((y - hip + .08) / (.67 * tor));
    m.push = pot ? (v) => m.belly * .85 * Math.exp(-Math.pow((v - .42) / (v < .42 ? .24 : .36), 2)) : (v) => { const a = Math.exp(-Math.pow((v - .32) / .26, 2)); return m.belly * (f > 1.3 ? lerp(a, Math.exp(-Math.pow(Math.abs(v - .38) / (v < .38 ? .38 : .34), 3)), smooth(1.3, 1.8, f)) : a); }; /* у толстого живот круглый, без острия */
    m.rz = (v) => m.rx(v) * .82;
    m.front = (y, x) => { const v = m.v(y), a = m.rx(v), k = Math.sqrt(Math.max(.05, 1 - Math.pow((x || 0) / a, 2))); return m.rz(v) * k + m.push(v); };
    m.back = (y) => -m.rz(m.v(y));
    m.top = headY + .36 * hs;
    m.ax = sx + .02;
    return m;
  }

  /* ткань: верх идёт за грудью, а полы лежат на коленях — нога их поднимает, а не протыкает. y1 — где подол */
  const drape = (B, m, y1, k) => { const h = B('hips'), c = B('chest'), L = B('legL'), R = B('legR'); return (x, y) => (y < m.hip && L !== undefined ? [h, x > 0 ? L : R, smooth(m.hip + .02, Math.min(y1, m.hip - .2), y) * smooth(0, .1, Math.abs(x)) * (k || .85)] : [h, c, smooth(m.hip + .06, m.chest + .06, y)]); };

  /* толстым, одетым и с кругом на поясе руки надо отвести в стороны, иначе они тонут в боках */
  function armOut(m, r) {
    const has = (n) => (r.acc || []).some((a) => a[0] === n), coat = has('coat') || has('vest'), ring = has('ring'), ar = .068 * (r.armR || 1) * (1 + (m.f - 1) * .35); let out = 0;
    for (let q = .14; q <= .46; q += .04) {
      const y = m.sh - q * m.arm, v = m.v(y), W = Math.max(ring && v < .32 ? m.rx(.15) + .2 : 0, m.rx(v) * (coat ? 1.18 : 1.02)), own = q < .235 ? q * .362 : .085 + (q - .235) * .18;
      out = Math.max(out, Math.atan2(W + ar * .92 - m.ax, q * m.arm) - Math.atan2(own, q));
    }
    return clamp(out, 0, .85);
  }

  function humanRig(m) {
    const h = m.hs, y = m.headY, a = m.arm, X = m.ax;
    const d = {
      root: [null, [0, 0, 0]], hips: ['root', [0, m.hip, 0]], chest: ['hips', [0, m.chest, 0]],
      neck: ['chest', [0, m.neck - .02, 0]], head: ['neck', [0, y - .26 * h, 0]],
      mouth: ['head', [0, y - .15 * h, .2 * h]], lips: ['head', [0, y - .15 * h, .2 * h]],
      eyeL: ['head', [.098 * h, y + .075 * h, .225 * h]], eyeR: ['head', [-.098 * h, y + .075 * h, .225 * h]],
      lidL: ['head', [.098 * h, y + .075 * h, .225 * h]], lidR: ['head', [-.098 * h, y + .075 * h, .225 * h]],
      browL: ['head', [.1 * h, y + .21 * h, .25 * h]], browR: ['head', [-.1 * h, y + .21 * h, .25 * h]]
    };
    for (const s of [1, -1]) {
      const n = s > 0 ? 'L' : 'R';
      d['arm' + n] = ['chest', [s * X, m.sh, 0]];
      d['fore' + n] = ['arm' + n, [s * (X + .085 * a), m.sh - .235 * a, .015]];
      const hx = X + .125 * a, hy = m.sh - .455 * a; d['hand' + n] = ['fore' + n, [s * hx, hy, .05]];
      /* два сустава пальцев и крючок, на котором висят сумки */
      d['f1' + n] = ['hand' + n, [s * hx, hy - .108, .05]]; d['f2' + n] = ['f1' + n, [s * (hx - .02), hy - .172, .05]]; d['it' + n] = ['hand' + n, [s * (hx - .05), hy - .106, .05]];
      d['leg' + n] = ['hips', [s * .115 * Math.max(1, m.f * .95), m.hip - .01, 0]];
      d['shin' + n] = ['leg' + n, [s * .13 * Math.max(1, m.f * .92), m.hip * .55, .015]];
      d['foot' + n] = ['shin' + n, [s * .14 * Math.max(1, m.f * .92), .1, 0]];
    }
    return LC.makeRig(d);
  }

  /* ------------------------------------------------------------------ */
  /* Голова. c — центр, s — размер, B(имя) — номер кости                  */
  /* ------------------------------------------------------------------ */
  function addHead(sc, r, c, s, B) {
    const rng = sc.rng, skin = r.skin, HX = .3 * (r.hw || 1), HY = .345 * (r.hl || 1), HZ = .29;
    const jaw = r.jaw === undefined ? .12 : r.jaw, brow = r.cran || 0;
    const wx = (y) => 1 + jaw * smooth(.12, -.22, y) + brow * smooth(0, .25, y);
    const at = (x, y, z) => [c[0] + x * s, c[1] + y * s, c[2] + z * s];
    const face = (x, y) => { const k = wx(y); return HZ * (1 + jaw * .35 * smooth(.12, -.22, y)) * Math.sqrt(Math.max(.02, 1 - Math.pow(x / (HX * k), 2) - Math.pow(y / HY, 2))); };
    const bend = (shape, dz) => S.warp(shape, (x, y, z) => [x * s, y * s, (face(x, y) + z + (dz || 0)) * s]);
    const H = B('head');
    /* скорлупка по форме черепа: волосы, платок, кепка. g — на сколько толще черепа по осям */
    const shell = (u, v, cut, thick, tilt, g, dy, dz) => { const ct = Math.cos(tilt), st = Math.sin(tilt); return S.warp(S.dome(u, v, cut, thick), (x, y, z) => { const Y = y * ct - z * st, Z = y * st + z * ct; return [x * (HX * wx(Y * HY) + g[0]) * s, (Y * (HY + g[1]) + (dy || 0)) * s, (Z * (HZ * (1 + jaw * .35 * smooth(.12, -.22, Y * HY)) + g[2]) + (dz || 0)) * s]; }); };
    const G = { at, face, bend, shell, HX, HY, HZ, wx, s, c, H };

    /* череп */
    if (skin) {
      const cheek = LC.mix(skin, r.blushC || '#e0604f', .5 * (r.blush === undefined ? .55 : r.blush)), dirt = r.dirt;
      sc.add(S.warp(S.ball(18, 14), (x, y, z) => [x * HX * wx(y * HY) * s, y * HY * s, z * HZ * (1 + jaw * .35 * smooth(.12, -.22, y * HY)) * s]), {
        at: c, bone: H, lump: .011 * s, freq: 3.4 / s,
        color: (x, y, z, t, nx, ny, nz, ox, oy, oz) => {
          const X = ox / s, Y = oy / s, Z = oz / s;
          let q = LC.rgb(skin);
          const b = Math.exp(-(Math.pow(Math.abs(X) - .16, 2) + Math.pow(Y + .06, 2)) / .0048) * (Z > 0 ? 1 : 0);
          q = LC.mix(q, cheek, b);
          if (r.stubble && Z > -.05) q = LC.mix(q, '#5b5148', smooth(-.02, -.16, Y) * .42);
          if (dirt) q = LC.mix(q, '#2a2320', sat(LC.noise3(X * 5 + 3, Y * 5, Z * 5) * 2.4 + .1) * .75);
          return q;
        }
      });
      /* уши */
      if (r.ears !== 0 && r.hat !== 'scarf') for (const k of [1, -1]) {
        const e = r.ears || 1;
        sc.add(S.ball(9, 7), { at: at(k * HX * wx(0) * 1.0, .01, -.01), scale: [.036 * s * e, .078 * s * e, .058 * s * e], rot: [0, k * .5, k * -.12], color: LC.mix(skin, '#c9553f', .22), bone: H, lump: .006 * s });
      }
      /* нос */
      const n = r.nose || 'ball', nc = LC.mix(skin, r.noseC || '#d9543c', r.noseR === undefined ? .3 : r.noseR);
      if (n === 'ball') sc.add(S.ball(10, 8), { at: at(0, -.025, face(0, -.02) + .028), scale: [.056 * s, .062 * s, .062 * s], color: nc, bone: H, lump: .005 * s });
      else if (n === 'big') sc.add(S.ball(11, 9), { at: at(0, -.045, face(0, -.02) + .045), scale: [.085 * s, .1 * s, .088 * s], color: nc, bone: H, lump: .008 * s });
      else if (n === 'long') sc.add(S.tube([at(0, .05, face(0, .05)), at(0, -.01, face(0, 0) + .07), at(0, -.05, face(0, 0) + .15)], [.03 * s, .042 * s, .05 * s], { radial: 8, segs: 5 }), { color: nc, bone: H, lump: .005 * s });
      else if (n === 'hook') sc.add(S.tube([at(0, .07, face(0, .07)), at(0, .02, face(0, 0) + .055), at(0, -.055, face(0, -.05) + .045)], [.026 * s, .04 * s, .048 * s], { radial: 8, segs: 5 }), { color: nc, bone: H, lump: .004 * s });
      else if (n === 'button') sc.add(S.ball(9, 7), { at: at(0, -.02, face(0, -.02) + .012), scale: [.036 * s, .034 * s, .036 * s], color: nc, bone: H, lump: .003 * s });
      else if (n === 'clown') sc.add(S.ball(12, 9), { at: at(0, -.02, face(0, -.02) + .06), scale: .085 * s, color: '#e0251b', gloss: .7, bone: H, lump: .004 * s });
      if (r.chin2) sc.add(S.ball(12, 8), { at: at(0, -HY * .93, .04), scale: [.2 * s, .085 * s, .17 * s], color: LC.shade(skin, .96), bone: H, lump: .01 * s });
    }

    if (r.face !== 0 && skin) {
      /* глаза */
      const er = .087 * (r.eye || 1), ex = r.ex === undefined ? .098 : r.ex, lidC = r.lidC || LC.mix(skin, '#8a4a3a', .18);
      for (const k of [1, -1]) {
        const n = k > 0 ? 'L' : 'R', E = at(k * ex, .075, .225), rr = er * (r.eyeOdd && k > 0 ? 1.28 : 1);
        addEye(sc, E, rr * s, { eyeC: r.eyeC, pupC: r.pupC, pup: r.pup, lidC, eye: B('eye' + n), lid: B('lid' + n), lash: r.lash ? k : 0 });
        /* мешки под глазами: складка вдоль нижнего края глаза */
        if (r.bags) { const P = []; for (let q = 0; q <= 6; q++) { const a = -Math.PI / 2 + lerp(-1.05, 1.05, q / 6), x = k * ex + Math.cos(a) * (rr + .016), y = .075 + Math.sin(a) * (rr + .016); P.push(at(x, y, face(x, y) + .003)); } sc.add(S.tube(P, [.004 * s, .011 * s, .0135 * s, .011 * s, .004 * s], { radial: 7, segs: 12 }), { color: LC.mix(skin, '#6d4a72', .42), bone: H, lump: 0 }); }
        /* брови */
        if (r.brow !== 0) {
          const bw = .07 * (r.browW || 1), by = /^(cap|beanie|helmet|ushanka)$/.test(r.hat || '') ? .19 : .212, th = .02 * (r.brow || 1), bz = face(k * .1, by) + .022;
          sc.add(S.tube([at(k * (.1 - bw), by - .012, face(.1 - bw, by) + .018), at(k * .1, by + .014, bz), at(k * (.1 + bw), by - .01, face(.1 + bw, by) + .012)], [th * s * .8, th * s, th * s * .55], { radial: 6, segs: 5 }), { color: r.browC || r.hairC || '#4a3020', bone: B('brow' + n), lump: .004 * s });
        }
      }
      /* рот */
      addMouth(sc, r, G, B('mouth'), B('lips'));
      if (r.glasses) addGlasses(sc, r, G, H);
      if (r.beard) addBeard(sc, r, G, H);
    }
    sc.note('hair', () => addHair(sc, r, G, H, rng));
    if (r.hat) sc.note('hat', () => addHat(sc, r, G, H));
    return G;
  }

  /* глаз: шар, зрачок лепёшкой прямо по шару, блик и веко снаружи, чтобы ничего не протыкалось.
     o.face — куда смотрит глаз на голове, o.fix — веко прибито (не моргает) */
  function addEye(sc, E, rr, o) {
    const p = clamp(o.pup || .4, .14, .6), a = Math.asin(p) / Math.PI, f = o.face || 0, dir = (x, y, z) => { const c = Math.cos(f), q = Math.sin(f); return [E[0] + (x * c + z * q) * rr, E[1] + y * rr, E[2] + (z * c - x * q) * rr]; };
    const n = o.n || 13; sc.add(S.ball(n + 1, Math.round(n * .8)), { at: E, scale: rr, color: o.eyeC || '#f4efe2', gloss: .85, bone: o.eye, lump: 0, noAO: false });
    sc.add(S.dome(n, 3, a, .06), { at: E, scale: rr * 1.03, rot: [Math.PI / 2, 0, -f], color: o.pupC || '#120d0c', gloss: 1, bone: o.eye, lump: 0, noAO: true });
    const hx = p * .42, hy = p * .5; sc.add(S.ball(n > 13 ? 11 : 6, n > 13 ? 8 : 5), { at: dir(hx, hy, Math.sqrt(1 - hx * hx - hy * hy) * 1.03), scale: rr * (.035 + p * .13), color: '#ffffff', glow: .8, bone: o.eye, lump: 0, noAO: true });
    if (o.lidC) sc.add(S.dome(16, 7, .5, .05), { at: E, scale: rr * 1.17, rot: o.fix ? [o.fix, 0, 0] : undefined, color: o.lidC, bone: o.lid, lump: 0, noAO: true });
    /* ресницы растут из края века */
    if (o.lash) for (let q = -1; q <= 1; q++) { const x = q * .52 + o.lash * .2, z = Math.sqrt(1 - x * x) * 1.17; sc.add(S.tube([[E[0] + x * rr * 1.12, E[1] + .03 * rr, E[2] + z * rr], [E[0] + x * rr * 1.36, E[1] + .13 * rr, E[2] + (z + .26) * rr], [E[0] + x * rr * 1.58, E[1] + .33 * rr, E[2] + (z + .36) * rr]], [.075 * rr, .06 * rr, .02 * rr], { radial: 5, segs: 4 }), { color: '#1c1413', bone: o.lid, lump: 0, noAO: true }); }
  }

  /* рот меняем целиком, как в кукольном кино: закрытый (губы) и открытый (зубы, язык) */
  LC.setMouth = function (open, shut, o, w) {
    if (!open) return; if (!shut) { open.scale.set(w || 1, o, 1); return; }
    if (o > .42) { open.scale.set(w || 1, clamp(o, .52, 1.3), 1); shut.scale.setScalar(.001); } else { open.scale.setScalar(.001); shut.scale.setScalar(1); }
  };

  function addMouth(sc, r, G, bone, shut) {
    const { at, face, s } = G, w = .122 * (r.mw || 1), sm = r.smile || 0, op = .1 * (r.mo || 1), y0 = -.15;
    const cv = (x) => sm * .08 * (x / w) * (x / w), hump = (x) => 1 - (x / w) * (x / w), o = [], n = 8;
    for (let i = 0; i <= n; i++) { const x = -w + 2 * w * i / n; o.push([x, y0 + cv(x) + .014 * hump(x)]); }
    for (let i = n - 1; i > 0; i--) { const x = -w + 2 * w * i / n; o.push([x, y0 + cv(x) - op * hump(x)]); }
    const mid = [0, y0 - op * .42 + sm * .012];
    sc.add(G.bend(S.puff(o, .02, { mid }), .012), { at: G.c, color: r.mouthC || '#3d0f14', gloss: .5, bone, lump: 0 });
    if (r.teeth) {
      const k = r.teeth, tw = w * 1.62 / k;
      for (let i = 0; i < k; i++) {
        const x = -w * .81 + tw * (i + .5); if (r.gap && i === (k >> 1)) continue;
        sc.add(S.box(tw * .9 * s, .038 * s * (r.teethL || 1), .022 * s, .008 * s, 1), { at: at(x, y0 + cv(x) - .012 * (r.teethL || 1), face(x, y0) + .022), color: r.teethC || '#efe6c9', gloss: .5, bone, lump: .001 * s, noAO: true });
      }
    } else sc.add(G.bend(S.puff(S.oval(w * .66, .014, 10), .02), .02), { at: [G.c[0], G.c[1] + (y0 + .001) * s, G.c[2] + (face(0, y0) - face(0, 0)) * s], color: '#efe6c9', gloss: .4, bone, lump: 0, noAO: true });
    sc.add(S.ball(8, 6), { at: at(0, y0 - op * .72, face(0, y0 - op * .6) + .013), scale: [w * .5 * s, op * .3 * s, .018 * s], color: '#c4505a', gloss: .6, bone, lump: .002 * s, noAO: true });
    const lip = r.lipC || LC.mix(r.skin, '#a8322c', .42), lt = .015 * (r.lip || 1), ring = o.concat([o[0], o[1]]).map(([x, y]) => at(x, y, face(x, y) + .017));
    sc.add(S.tube(ring, lt * s, { radial: 6, segs: 26, cap: .2 }), { color: lip, gloss: r.lipG || .15, bone, lump: .002 * s, noAO: true });
    if (shut !== undefined) {
      const L = Math.min(1.7, r.lip || .85), line = (k, dy, dz) => { const q = []; for (let i = 0; i <= 6; i++) { const x = (-1 + i / 3) * w * k, y = y0 - .004 + cv(x) + dy * hump(x / k); q.push(at(x, y, face(x, y) + dz)); } return q; }, R3 = (a) => a.map((q) => q * s);
      sc.add(S.tube(line(1.03, 0, .013), R3([.003, .008, .01, .008, .003]), { radial: 7, segs: 16 }), { color: r.mouthC || '#4a161a', gloss: .3, bone: shut, lump: 0, noAO: true });
      sc.add(S.tube(line(.98, .015 * L, .012), R3([.003, .012 * L, .013 * L, .012 * L, .003]), { radial: 7, segs: 16 }), { color: lip, gloss: r.lipG || .15, bone: shut, lump: .001 * s, noAO: true });
      sc.add(S.tube(line(.94, -.018 * L, .012), R3([.003, .013 * L, .017 * L, .013 * L, .003]), { radial: 7, segs: 16 }), { color: lip, gloss: r.lipG || .15, bone: shut, lump: .001 * s, noAO: true });
      if (Math.abs(sm) > .35) for (const k of [1, -1]) { const x = k * w * 1.06, y = y0 + cv(w); sc.add(S.tube([at(x, y + .026, face(x, y + .026) + .003), at(x + k * .014, y, face(x + k * .014, y) + .005), at(x, y - .026, face(x, y - .026) + .003)], R3([.003, .008, .003]), { radial: 6, segs: 6 }), { color: LC.mix(r.skin, '#7a2f26', .3), bone: shut, lump: 0, noAO: true }); }
    }
    if (r.mustache) {
      const c = r.mustC || r.hairC || '#3a2a20', l = r.mustache;
      for (const k of [1, -1]) sc.add(S.tube([at(k * .008, y0 + .055, face(0, y0 + .05) + .034), at(k * .075 * l, y0 + .06, face(.07, y0 + .05) + .032), at(k * .15 * l, y0 + .02 + (r.mustUp || 0), face(Math.min(.24, .15 * l), y0) + .022)], [.03 * s, .028 * s, .009 * s], { radial: 7, segs: 6 }), { color: c, bone: G.H, lump: .004 * s });
    }
  }

  function addGlasses(sc, r, G, H) {
    const { at, s, face } = G, c = r.glassC || '#1c1a1a', k = r.glasses, R = .105 * (typeof k === 'number' ? k : 1), ex = Math.max(.1, R + .006);
    for (const q of [1, -1]) {
      sc.add(S.torus(R * s, .013 * s, 18, 6), { at: at(q * ex, .072, .325), rot: [Math.PI / 2, 0, 0], color: c, gloss: .5, bone: H, lump: .002 * s, noAO: true });
      sc.add(S.tube([at(q * (ex + R), .08, .32), at(q * (G.HX * 1.08), .07, .16), at(q * (G.HX * 1.04), .04, -.02)], .009 * s, { radial: 5, segs: 5 }), { color: c, bone: H, lump: 0, noAO: true });
      if (r.shades) sc.add(S.ball(12, 6), { at: at(q * ex, .072, .326), scale: [R * s, R * s, .012 * s], color: '#15161a', gloss: 1, bone: H, lump: 0 });
    }
    sc.add(S.tube([at(-ex + R, .085, .327), at(0, .1, .34), at(ex - R, .085, .327)], .011 * s, { radial: 5, segs: 3 }), { color: c, bone: H, lump: 0, noAO: true });
  }

  function addBeard(sc, r, G, H) {
    const { at, s, face } = G, c = r.beardC || r.hairC || '#5a4030', n = r.beard === 'long' ? 11 : 9, L = r.beard === 'long' ? .3 : .1, rng = sc.rng;
    for (let i = 0; i < n; i++) {
      const a = lerp(-1.25, 1.25, i / (n - 1)), x = Math.sin(a) * .27, y = -.13 - .17 * Math.cos(a), z = Math.max(.06, face(x * .85, y * .8)) * .95;
      sc.add(S.tube([at(x, y + .03, z), at(x * 1.02, y - L * .4, z + .02), at(x * .75, y - L * (.7 + .3 * Math.cos(a)) - rng.range(0, .04), z)], [.05 * s, .048 * s, .018 * s], { radial: 7, segs: 5 }), { color: c, bone: H, lump: .008 * s });
    }
  }

  function addHair(sc, r, G, H, rng) {
    const { at, s, HX, HY } = G, c = r.hairC || '#4b3324'; let st = r.hair;
    if (r.hat === 'ushanka' || r.hat === 'scarf') return; const hatted = /^(cap|beanie|helmet|uniform|panama|straw|crown)$/.test(r.hat || '');
    if (hatted && /^(short|comb|spike|emo|curly|perm|tuft|bun|pony)$/.test(st || '')) st = 'sides';
    if (!st || (!r.skin && !r.hairAlone)) return;
    const col = LC.marble(c, LC.shade(c, .72), 7 / s, 0);
    const cap = (cut, tilt, g) => sc.add(G.shell(18, 8, cut, .1, tilt, g || [.024, .032, .034], .004, -.006), { at: G.c, color: col, bone: H, lump: .014 * s, freq: 7 / s });
    const strand = (pts, rad, o) => sc.add(S.tube(pts.map((p) => at(p[0], p[1], p[2])), rad.map((q) => q * s), Object.assign({ radial: 7, segs: 7 }, o || {})), { color: col, bone: H, lump: .007 * s, freq: 8 / s });
    /* веночек вокруг лысины: короткие пряди от уха до уха */
    const wreath = (y, th) => { const N = 13; for (let i = 0; i < N; i++) { const a = lerp(.06, Math.PI - .06, i / (N - 1)), e = Math.sin(a), pt = (yy, g) => { const k = Math.sqrt(Math.max(.2, 1 - Math.pow(yy / HY, 2))); return [Math.cos(a) * (HX * G.wx(yy) * k + g), yy, -Math.sin(a) * (.29 * k + g) - .012]; }, w = rng.range(-.012, .012); strand([pt(y + .075 + w, .004), pt(y + .01, .024), pt(y - .07 - .05 * e + w, .012)], [.034 * th, .052 * th, .02 * th], { radial: 7, segs: 5 }); } };
    if (st === 'short') { cap(.45, -.62); for (let i = 0; i < 7; i++) { const x = lerp(-.17, .17, i / 6), y = .25 - 1.6 * x * x + rng.range(-.02, .02); strand([[x * .55, .345, .0], [x * .9, .325, .15], [x * 1.05 + .015, y, G.face(x, y) + .022]], [.045, .048, .014]); } }
    else if (st === 'sides') wreath(hatted ? .025 : .05, hatted ? .92 : 1.05);
    else if (st === 'comb') { wreath(.05, 1);
      for (let i = 0; i < 6; i++) { const z = .15 - i * .062, k = Math.sqrt(Math.max(.1, 1 - Math.pow(z / .3, 2))); strand([[HX * .95, .13, z * .7], [HX * .6 * k + .02, .3 * k + .01, z], [0, .352 * k + .008, z + .01], [-HX * .55 * k, .3 * k + .008, z], [-HX * .86, .17, z * .8]], [.022, .02, .018, .016, .006], { radial: 5, segs: 10, flat: .7 }); } }
    else if (st === 'bun') { cap(.5, -.8); sc.add(S.ball(12, 9), { at: at(0, .33, -.2), scale: [.13 * s, .12 * s, .13 * s], color: col, bone: H, lump: .014 * s, freq: 9 / s }); }
    else if (st === 'long' || st === 'longer') { cap(.5, -.74); const L = st === 'longer' ? .85 : .5;
      for (let i = 0; i < 11; i++) { const a = lerp(-1.95, 1.95, i / 10) + Math.PI, x = Math.sin(a) * (HX + .02), z = Math.cos(a) * .28; strand([[x * .9, .16, z * .9], [x * 1.1, -.1, z * 1.1 - .01], [x * 1.12 + rng.range(-.04, .04), -.1 - L * .6, z * 1.15], [x * 1.0 + rng.range(-.05, .05), -.12 - L, z * 1.1]], [.07, .078, .066, .02]); } }
    else if (st === 'bob') { cap(.5, -.7); for (let i = 0; i < 12; i++) { const a = lerp(-2.15, 2.15, i / 11) + Math.PI, x = Math.sin(a) * (HX + .03), z = Math.cos(a) * .29; strand([[x * .9, .15, z * .9], [x * 1.08, -.05, z * 1.08], [x * .98, -.24, z * 1.0]], [.07, .078, .05]); } }
    else if (st === 'curly') { cap(.46, -.72); for (let i = 0; i < 36; i++) { const u = (i + .5) / 36, y = lerp(1, -.08, u), a = i * 2.399, q = Math.sqrt(Math.max(0, 1 - y * y)), z = Math.sin(a) * q; if (z > .5 && y < .62) continue; sc.add(S.ball(8, 6), { at: at(Math.cos(a) * q * (HX + .02), .02 + y * (HY + .02), z * .3 - .01), scale: rng.range(.07, .095) * s * (r.curl || 1), color: col, bone: H, lump: .012 * s }); } }
    else if (st === 'spike') { cap(.42, -.6, [.014, .02, .02]); for (let i = 0; i < 18; i++) { const u = (i + .5) / 18, y = lerp(1, .2, u), a = i * 2.399, q = Math.sqrt(1 - y * y), x = Math.cos(a) * q, z = Math.sin(a) * q - .1; if (z > .42) continue; strand([[x * HX * .9, y * HY * .92, z * .27], [x * HX * 1.15, y * HY * 1.12 + .03, z * .32], [x * HX * 1.32 + rng.range(-.03, .03), y * HY * 1.34 + .06, z * .38]], [.062, .046, .008], { radial: 6, segs: 4 }); } }
    else if (st === 'emo') { cap(.5, -.62); for (let i = 0; i < 6; i++) { const x = lerp(.2, -.16, i / 5); strand([[x * .3 + .06, .345, .05], [x * .9, .31, .21], [x * 1.05 - .06, .17, .325], [x - .13, .08 - i * .008, .335]], [.06, .058, .045, .01]); } }
    else if (st === 'pony') { cap(.5, -.8); sc.note('pony', () => strand([[0, .22, -.26], [0, .25, -.42], [.03, .05, -.5], [-.02, -.2, -.46]], [.05, .075, .07, .015])); }
    else if (st === 'perm') { cap(.5, -.7, [.012, .018, .018]); for (let i = 0; i < 40; i++) { const u = (i + .5) / 40, y = lerp(1, -.22, u), a = i * 2.399, q = Math.sqrt(Math.max(0, 1 - y * y)), z = Math.sin(a) * q, x = Math.cos(a) * q; if (z > .58 && y < .6) continue; if (z > .1 && y < .1) continue; sc.add(S.torus(.045 * s, .032 * s, 9, 6), { at: at(x * (HX + .03), .02 + y * (HY + .02), z * .31 - .012), rot: [Math.PI / 2 * (1 - Math.abs(y)) * (z >= 0 ? 1 : -1), 0, -x * 1.5], color: col, bone: H, lump: .006 * s }); } }
    else if (st === 'tuft') { for (let i = 0; i < 4; i++) strand([[-.03 + i * .02, .33, 0], [-.05 + i * .035, .42, .02], [-.09 + i * .07, .47, .05]], [.02, .016, .005], { radial: 5, segs: 4 }); }
    if (r.hairC2) sc.add(S.ball(9, 7), { at: at(.1, .3, .12), scale: [.09 * s, .06 * s, .1 * s], color: r.hairC2, bone: H, lump: .01 * s });
  }

  /* кошачье ушко на обруче. n — куда торчит */
  LC.catEar = function (sc, p, n, s, c, o) { const q = (k, z) => [p[0] + n[0] * k * s, p[1] + n[1] * k * s, p[2] + z * s]; sc.add(S.tube([q(-.01, 0), q(.07, 0), q(.17, .012)], [.085 * s, .07 * s, .012 * s], { radial: 9, segs: 6, flat: .5, up: [0, 0, 1] }), Object.assign({ color: c, gloss: .3, lump: .003 * s }, o)); sc.add(S.tube([q(.015, .034), q(.065, .034), q(.125, .026)], [.05 * s, .042 * s, .008 * s], { radial: 8, segs: 5, flat: .3, up: [0, 0, 1] }), Object.assign({ color: '#ee8fab', lump: .002 * s, noAO: true }, o)); };

  function addHat(sc, r, G, H) {
    const { at, s, HX, HY } = G, h = r.hat, c = r.hatC || '#b5482f', c2 = r.hatC2 || LC.shade(c, .7), A = (shape, o) => sc.add(shape, Object.assign({ bone: H, lump: .009 * s }, o));
    const P = (list) => list.map(([a, b]) => [a * s, b * s]);
    if (h === 'panama') A(S.lathe(P([[0, .47], [.16, .465], [.235, .42], [.275, .24], [.3, .2], [.44, .13], [.455, .11], [.43, .1], [.3, .165], [.26, .19], [0, .2]]), 20), { at: at(0, .03, -.02), rot: [-.1, 0, .05], color: c });
    else if (h === 'straw') { A(S.lathe(P([[0, .45], [.17, .44], [.23, .38], [.27, .21], [.56, .185], [.575, .165], [.55, .15], [.28, .165], [0, .18]]), 22), { at: at(0, .03, -.02), rot: [-.12, 0, -.06], color: LC.marble('#d9a93f', '#b98328', 9 / s) }); A(S.torus(.262 * s, .024 * s, 20, 6), { at: at(0, .25, -.045), rot: [-.12, 0, -.06], color: c }); }
    else if (h === 'scarf') {
      /* платок: скорлупа вокруг всей головы с круглым окном для лица */
      A(G.shell(24, 10, .62, .08, -1.24, [.045, .05, .05], 0, -.004), { at: G.c, color: r.hatFn || LC.marble(c, c2, 5 / s, .05), lump: .01 * s });
      A(S.ball(10, 8), { at: at(0, -HY - .045, .15), scale: [.062 * s, .05 * s, .055 * s], color: c2 });
      for (const k of [1, -1]) A(S.tube([at(k * .02, -HY - .045, .16), at(k * .1, -HY - .1, .215), at(k * .15, -HY - .19, .26)], [.03 * s, .06 * s, .045 * s], { radial: 8, segs: 5, flat: .4, up: [0, 0, 1] }), { color: c });
    }
    else if (h === 'cap') { A(G.shell(18, 8, .47, .08, -.2, [.036, .04, .04], .085, -.005), { at: G.c, color: c }); A(S.puff(S.oval(.21 * s, .15 * s, 16), .035 * s), { at: at(0, .205, .36), rot: [Math.PI / 2 - .2, 0, 0], color: c2 }); A(S.ball(8, 6), { at: at(0, .465, -.06), scale: .028 * s, color: c2 }); }
    else if (h === 'beanie') { A(G.shell(18, 8, .47, .06, -.2, [.042, .07, .045], .09, -.01), { at: G.c, color: c, lump: .014 * s }); A(S.torus(1, .15, 22, 7), { at: at(0, .15, -.005), rot: [-.14, 0, 0], scale: [(HX * G.wx(.15) * .92 + .04) * s, .27 * s, .315 * s], color: c2 }); A(S.ball(10, 8), { at: at(0, .54, -.11), scale: .085 * s, color: r.pomC || '#eee3cd', lump: .02 * s, freq: 12 / s }); }
    else if (h === 'helmet') { A(G.shell(20, 8, .5, .07, -.1, [.058, .045, .07], .13, -.005), { at: G.c, color: c, gloss: .5, lump: .006 * s }); A(S.torus(1, .07, 24, 6), { at: at(0, .135, -.005), rot: [-.1, 0, 0], scale: [(HX * G.wx(.1) + .065) * s, .32 * s, .37 * s], color: c, gloss: .4 }); A(S.tube([at(0, .5, -.19), at(0, .525, 0), at(0, .42, .27)], .03 * s, { radial: 7, segs: 6 }), { color: LC.shade(c, .85), gloss: .4 }); }
    else if (h === 'uniform') { A(S.lathe(P([[0, .52], [.24, .5], [.37, .42], [.37, .39], [.29, .3], [.29, .18], [0, .17]]), 20), { at: at(0, .03, -.02), rot: [-.12, 0, 0], color: c }); A(S.torus(.293 * s, .026 * s, 20, 6), { at: at(0, .24, -.04), rot: [-.12, 0, 0], color: c2 }); A(S.puff(S.oval(.2 * s, .12 * s, 14), .025 * s), { at: at(0, .19, .3), rot: [Math.PI / 2 + .35, 0, 0], color: '#17171a', gloss: .7 }); A(S.puff(S.star(5, .05 * s, .024 * s), .03 * s), { at: at(0, .33, .29), rot: [-.3, 0, 0], color: '#e2b23a', gloss: .6 }); }
    else if (h === 'crown') { A(S.lathe(P([[0, .2], [.25, .2], [.27, .22], [.28, .33], [.255, .34], [.24, .25], [0, .24]]), 20), { at: at(0, .01, -.02), rot: [-.12, 0, 0], color: c, gloss: .8 }); for (let i = 0; i < 6; i++) { const a = TAU * i / 6; A(S.tube([at(Math.cos(a) * .265, .33 + .03 * Math.sin(a), Math.sin(a) * .265 - .06), at(Math.cos(a) * .29, .44 + .03 * Math.sin(a), Math.sin(a) * .29 - .07)], [.05 * s, .014 * s], { radial: 6, segs: 3 }), { color: c, gloss: .8 }); A(S.ball(7, 6), { at: at(Math.cos(a) * .293, .47 + .03 * Math.sin(a), Math.sin(a) * .293 - .072), scale: .026 * s, color: c2, gloss: .9 }); } }
    else if (h === 'headband') { const k = Math.sqrt(1 - Math.pow(.2 / HY, 2)), hx = HX * G.wx(.2) * k + .03, hz = .29 * k + .034; A(S.torus(1, .13, 24, 7), { at: at(0, .2, -.004), rot: [-.12, 0, 0], scale: [hx * s, .33 * s, hz * s], color: c }); }
    else if (h === 'hoop') { const u = /^(curly|perm|spike)$/.test(r.hair || '') ? .075 : .012, L = [[HX + .03, .0, .0], [HX * 1.02 + .022, .17, .0], [HX * .74 + .02, .315 + u * .7, -.005], [HX * .36, .385 + u, -.01], [0, .402 + u, -.01]]; A(S.tube(L.concat(L.slice(0, 4).reverse().map((p) => [-p[0], p[1], p[2]])).map((p) => at(p[0], p[1], p[2])), .026 * s, { radial: 8, segs: 30 }), { color: c, gloss: .5, lump: .002 * s }); for (const k of [1, -1]) LC.catEar(sc, at(k * .155, .385 + u, -.01), [k * .42, .9], s, c, { bone: H }); }
    else if (h === 'phones') { A(S.tube([at(HX + .03, .02, 0), at(HX * .8, .33, 0), at(0, .42, 0), at(-HX * .8, .33, 0), at(-HX - .03, .02, 0)], .022 * s, { radial: 6, segs: 12 }), { color: c }); for (const k of [1, -1]) A(S.ball(11, 8), { at: at(k * (HX + .035), 0, 0), scale: [.055 * s, .1 * s, .1 * s], color: c2 }); }
    else if (h === 'top') A(S.lathe(P([[0, .7], [.24, .7], [.25, .68], [.225, .3], [.4, .27], [.4, .245], [.22, .24], [0, .25]]), 20), { at: at(0, .03, -.02), rot: [-.12, 0, .1], color: c });
    else if (h === 'ushanka') { A(G.shell(18, 9, .56, .08, -.34, [.062, .07, .06], .06, -.01), { at: G.c, color: c, lump: .02 * s }); A(S.box(.42 * s, .18 * s, .08 * s, .035 * s), { at: at(0, .3, .3), rot: [-.3, 0, 0], color: c2, lump: .02 * s }); for (const k of [1, -1]) A(S.tube([at(k * (HX + .04), .1, 0), at(k * (HX + .09), -.08, .01), at(k * (HX + .1), -.25, .03)], [.08 * s, .1 * s, .06 * s], { radial: 8, segs: 5, flat: .5 }), { color: c2, lump: .02 * s }); }
    else if (h === 'veil') { A(G.shell(18, 8, .5, .07, -.86, [.05, .06, .06], .012, -.012), { at: G.c, color: '#f2ece2' }); A(S.ball(12, 9), { at: at(0, .34, -.2), scale: [.165 * s, .15 * s, .165 * s], color: '#f2ece2', lump: .014 * s }); for (let i = 0; i < 7; i++) { const a = lerp(-1.3, 1.3, i / 6) + Math.PI, x = Math.sin(a) * .34, z = Math.cos(a) * .3; A(S.tube([at(x * .8, .2, z * .9), at(x * 1.25, -.1, z * 1.3), at(x * 1.5, -.5, z * 1.6), at(x * 1.75, -.85, z * 1.9)], [.07 * s, .1 * s, .11 * s, .05 * s], { radial: 7, segs: 7, flat: .35 }), { color: '#efe8dd' }); } for (let i = 0; i < 6; i++) { const a = lerp(-1.1, 1.1, i / 5); A(S.ball(7, 6), { at: at(Math.sin(a) * .31, .25, Math.cos(a) * .22), scale: .05 * s, color: i % 2 ? '#e58f9d' : '#f7f0e4', lump: .012 * s }); } }
    else if (h === 'nurse' || h === 'chef') A(S.lathe(P([[0, .68], [.2, .67], [.3, .58], [.27, .44], [.24, .38], [.24, .2], [0, .2]]), 18), { at: at(0, .05, -.03), rot: [-.15, 0, .06], color: '#f3eee4', lump: .018 * s });
    else if (h === 'space') {
      const w = (HX + .13) * s, W1 = HX + .13, H1 = HY + .1, zz = (x, y) => W1 * Math.sqrt(Math.max(.02, 1 - Math.pow(x / W1, 2) - Math.pow(y / H1, 2))), O = []; for (let i = 0; i < 30; i++) { const a = TAU * i / 30, q = Math.cos(a), p = Math.sin(a), k = Math.pow(Math.pow(Math.abs(q), 3.4) + Math.pow(Math.abs(p), 3.4), -1 / 3.4); O.push([q * k * .285, .035 + p * k * .2]); }
      A(S.torus(w * .8, .05 * s, 22, 8), { at: at(0, -.31, 0), color: '#c9ccd0', gloss: .3 });
      A(S.warp(S.ball(20, 14), (x, y, z) => [x * w, y * (HY + .1) * s, z * w]), { at: at(0, .02, 0), color: '#ece8df', gloss: .45, lump: .006 * s });
      /* стекло: чёрное, в нём звёзды. Снаружи звёзд нет */
      const V = (x, y, d) => at(x, .02 + y, zz(x, y) + d); A(S.warp(S.puff(O, .03, { mid: [0, .035] }), (x, y, q) => [x * s, y * s, (zz(x, y) + q + .008) * s]), { at: at(0, .02, 0), color: '#121a29', gloss: 1, lump: 0 });
      A(S.tube(O.concat([O[0], O[1]]).map(([x, y]) => V(x, y, .01)), .02 * s, { radial: 7, segs: 44, cap: .2 }), { color: '#c9ccd0', gloss: .5, lump: .002 * s });
      for (let i = 0; i < 13; i++) { const a = i * 2.399, q = Math.sqrt((i + .5) / 13), x = Math.cos(a) * q * .23, y = .035 + Math.sin(a) * q * .15; A(S.ball(5, 4), { at: V(x, y, .026), scale: (i % 4 === 0 ? .0085 : .0048) * s, color: i % 5 === 2 ? '#ffd9a0' : '#ffffff', glow: 1, lump: 0, noAO: true }); }
      for (const k of [1, -1]) A(S.ball(10, 7), { at: at(k * (W1 - .01), .02, 0), scale: [.05 * s, .085 * s, .085 * s], color: '#d5452c' });
      A(S.tube([V(-.2, .29, .01), V(0, .32, .012), V(.2, .29, .01)], .02 * s, { radial: 6, segs: 6 }), { color: '#d5452c' });
    }
    else if (h === 'jester') { const cs = ['#d7352b', '#2f62a8', '#e8b32f']; for (let i = 0; i < 3; i++) { const a = [-.95, 0, .95][i]; A(S.tube([at(Math.sin(a) * .1, .28, -.03), at(Math.sin(a) * .34, .5, 0), at(Math.sin(a) * .55, .42, .06)], [.17 * s, .1 * s, .03 * s], { radial: 9, segs: 7 }), { color: cs[i] }); A(S.ball(8, 7), { at: at(Math.sin(a) * .58, .36, .07), scale: .045 * s, color: '#e9c04a', gloss: .7 }); } }
  }

  /* ------------------------------------------------------------------ */
  /* Тело                                                                 */
  /* ------------------------------------------------------------------ */
  function addBody(sc, r, m, B) {
    const skin = r.skin || '#111111', top = r.top || '#e9e4d8', bot = r.bottom || '#3b4660', sleeve = r.sleeve === undefined ? 1 : r.sleeve, pants = r.pants === undefined ? 1 : r.pants;
    const belt = r.belt === undefined ? .2 : r.belt, stripe = r.stripe;
    const topFn = typeof top === 'function' ? top : (stripe ? (x, y) => LC.rgb(Math.floor(y * (r.stripeF || 17)) % 2 ? top : stripe) : () => LC.rgb(top));
    const armFn = r.sleeveC ? () => LC.rgb(r.sleeveC) : topFn;
    const chest = B('chest'), hips = B('hips'); m.out = armOut(m, r); m.held = { L: null, R: null }; for (const a of (r.acc || [])) if (a[0] === 'hand') m.held[(a[1].s || 1) > 0 ? 'L' : 'R'] = a[1]; m.under = (r.acc || []).some((a) => a[0] === 'coat');

    /* туловище */
    const prof = [], NP = r.bare ? 22 : 12; for (let i = 0; i <= NP; i++) { const v = i / NP; prof.push([Math.max(.02, m.rx(v)), m.y(v)]); }
    m.topFn = topFn; m.belt = belt; sc.note('torso', () => sc.add(S.warp(S.lathe(prof, r.bare ? 30 : 18), (x, y, z) => { const v = m.v(y); return [x, y, z * .82 + (z > 0 ? 1 : .0) * m.push(v) * Math.min(1, z / (m.rx(v) * .5))]; }), {
      bone: (x, y) => [hips, chest, smooth(m.hip + .06, m.chest + .06, y)], lump: r.bare ? .004 : .012,
      color: (x, y, z) => { const v = m.v(y); if (r.bare && v > belt) return LC.rgb(skin); if (r.neckline && z > 0 && v > 1 - r.neckline && Math.abs(x) < .1) return LC.rgb(skin); return v < belt ? LC.rgb(bot) : topFn(x, y, z); }
    }));
    /* шея */
    if (r.skin && r.noNeck !== 1) sc.add(S.tube([[0, m.neck - .05, 0], [0, m.neck + .02 + m.nk * .5, m.nk ? .03 : 0], [0, m.headY - .22 * m.hs, 0]], [.095, .08, .088], { radial: 10, segs: m.nk ? 12 : 3 }), { color: skin, bone: (x, y, z, t) => [B('neck'), B('head'), smooth(.4, .95, t)], lump: .004 });

    for (const s of [1, -1]) {
      const n = s > 0 ? 'L' : 'R', a = m.arm, X = m.ax, A = B('arm' + n), F = B('fore' + n), HD = B('hand' + n);
      const sh = [s * (X - .015), m.sh, 0], el = [s * (X + .085 * a), m.sh - .235 * a, .015], wr = [s * (X + .125 * a), m.sh - .455 * a, .05];
      const ar = .068 * (r.armR || 1) * (1 + (m.f - 1) * .35);
      const muscle = r.muscle ? (t) => ar * (1 + r.muscle * (Math.exp(-Math.pow((t - .27) / .13, 2)) + .55 * Math.exp(-Math.pow((t - .66) / .11, 2)))) : [ar * 1.18, ar, ar * .92, ar * .82, ar * .72];
      if (r.armless !== n && r.armless !== 'B') {
        /* длинный рукав кончается манжетой, дальше голое запястье: рука гнётся и ничего не рвётся */
        const has = r.gloves || r.skin, long = sleeve >= .95, on = (k) => [lerp(el[0], wr[0], k), lerp(el[1], wr[1], k), lerp(el[2], wr[2], k)], hc = r.gloves || skin, cloth = armFn;
        sc.add(S.tube([sh, el, long && has ? on(.78) : wr], muscle, { radial: 10, segs: 12 }), { bone: (x, y, z, t) => [A, F, smooth(.4, .62, t)], lump: .006, color: long ? cloth : skin });
        sc.add(S.ball(12, 9), { at: [sh[0] - s * .012, sh[1] - .012, 0], scale: ar * (r.muscle ? 1.3 : 1.2), color: sleeve > 0 ? cloth(0, 1, 0) : skin, bone: A, lump: .004 });
        if (long) {
          if (has) sc.add(S.tube([on(.66), wr], .042 * LC.hands.SIZE * (r.gloves ? 1.08 : r.handS || 1), { radial: 9, segs: 4 }), { color: hc, bone: F, lump: .002 });
          sc.add(S.tube([on(has ? .7 : .86), on(has ? .82 : .98)], [ar * .83, ar * .87], { radial: 14, segs: 2, cap: .28 }), { color: r.cuff || cloth(0, 1, 0), bone: F, lump: .002 });
          if (!has) sc.add(S.tube([on(.99), on(1.005)], ar * .7, { radial: 12, segs: 1, cap: .1 }), { color: '#16131a', gloss: 0, bone: F, lump: 0 });
        } else if (sleeve > .1) {
          const k = Math.min(.68, sleeve * 2), e = [lerp(sh[0], el[0], k), lerp(sh[1], el[1], k), lerp(sh[2], el[2], k)];
          sc.add(S.tube([sh, e], [ar * 1.24, ar * 1.17], { radial: 12, segs: 4, cap: .3 }), { color: cloth, bone: A, lump: .004 }); sc.add(S.torus(ar * 1.12, .018, 14, 6), { at: e, rot: [0, 0, s * .35], color: r.cuff || cloth(0, 1, 0), bone: A, lump: .003 });
        }
        if (r.gloves || r.skin) LC.hands.hand(sc, LC.hands.frame(s, wr), LC.hands.SIZE * (r.gloves ? 1.08 : r.handS || 1), r.gloves || skin, { bone: HD, f1: B('f1' + n), f2: B('f2' + n), it: B('it' + n) }, m.held[n], { n: r.fingers || 4 });
      }
      /* ноги */
      if (!r.legless) {
        const k = Math.max(1, m.f * .93), lr = .098 * (r.legR || 1) * (1 + (m.f - 1) * .3), hp = [s * .115 * Math.max(1, m.f * .95), m.hip - .01, 0], kn = [s * .13 * k, m.hip * .55, .015], an = [s * .14 * k, .1, 0];
        const L = B('leg' + n), SH = B('shin' + n), FT = B('foot' + n);
        sc.add(S.tube([hp, kn, an], [lr * 1.12, lr, lr * .9, lr * .82, lr * .74], { radial: 10, segs: 12, cap: .4 }), { bone: (x, y, z, t) => [L, SH, smooth(.4, .6, t)], lump: .007, color: (x, y, z, t) => (t <= pants ? LC.rgb(bot) : LC.rgb(r.sock && t > .78 ? r.sock : skin)) });
        if (pants < .95 && pants > .1) sc.add(S.torus(lr * 1.06, .022, 12, 6), { at: [lerp(hp[0], an[0], pants), lerp(hp[1], an[1], pants), .01], color: bot, bone: pants < .5 ? L : SH, lump: .005 });
        addShoe(sc, r, s, an, FT, skin, lr, SH);
      }
    }
    if (r.collar) { for (const s of [1, -1]) sc.add(S.tube([[s * .012, m.neck - .075, m.front(m.neck - .1) + .02], [s * .075, m.neck - .02, .09], [s * .1, m.neck + .01, 0], [s * .06, m.neck + .012, -.085]], [.02, .034, .03, .022], { radial: 7, segs: 6, flat: .5 }), { color: r.collar === 1 ? topFn(0, 1, 0) : r.collar, bone: chest, lump: .004 }); }
  }

  function addShoe(sc, r, s, an, bone, skin, lr, shin) {
    const st = r.shoe || 'shoe', c = r.shoeC || '#2a211d', x = an[0];
    if (st === 'bare') { sc.add(S.ball(10, 7), { at: [x, .045, .06], scale: [.062, .045, .125], color: skin, bone, lump: .006 }); for (let i = 0; i < 5; i++) sc.add(S.ball(6, 5), { at: [x + s * lerp(-.045, .05, i / 4), .038, .175 - Math.abs(i - 1) * .012], scale: i === 0 ? .023 : .016, color: skin, bone, lump: 0 }); }
    else if (st === 'boot') { const q = Math.max(.1, (lr || .09) * 1.14); sc.add(S.tube([[x - s * .004, .36, .004], [x, .2, .002], [x, .09, .005]], [q, q * .95, .088], { radial: 10, segs: 5, cap: .15 }), { color: c, gloss: .45, bone: (X, Y) => [bone, shin, smooth(.08, .19, Y)], lump: .007 }); sc.add(S.ball(11, 8), { at: [x, .058, .07], scale: [.085, .06, .15], color: c, gloss: .45, bone, lump: .007 }); }
    else if (st === 'sandal') { sc.add(S.ball(10, 7), { at: [x, .05, .055], scale: [.062, .042, .12], color: r.sock || skin, bone, lump: .006 }); sc.add(S.puff(S.oval(.075, .15, 14), .03), { at: [x, .012, .055], rot: [Math.PI / 2, 0, 0], color: c, bone, lump: .003 }); for (const z of [.03, .11]) sc.add(S.tube([[x - .07, .02, z], [x, .1, z], [x + .07, .02, z]], .014, { radial: 5, segs: 6, flat: 1 }), { color: c, bone, lump: .001 }); }
    else if (st === 'slipper') { sc.add(S.ball(10, 7), { at: [x, .045, .05], scale: [.075, .045, .14], color: c, bone, lump: .012 }); sc.add(S.ball(8, 6), { at: [x, .1, .13], scale: .035, color: '#f1e8d4', bone, lump: .012 }); }
    else if (st === 'heel') { sc.add(S.ball(10, 7), { at: [x, .06, .08], scale: [.055, .045, .115], color: c, gloss: .6, bone, lump: .003 }); sc.add(S.tube([[x, .09, -.03], [x, .0, -.045]], [.03, .012], { radial: 6, segs: 3, cap: .2 }), { color: c, gloss: .6, bone, lump: 0 }); }
    else if (st === 'clown') { sc.add(S.ball(12, 8), { at: [x + s * .03, .065, .17], scale: [.1, .07, .15], color: c, gloss: .5, bone, lump: .008 }); sc.add(S.ball(10, 7), { at: [x, .05, .02], scale: [.075, .055, .13], color: r.shoeC2 || '#e8c22f', gloss: .4, bone, lump: .006 }); }
    else { sc.add(S.ball(11, 8), { at: [x, .056, .055], scale: [.074, .056, .145], color: c, gloss: st === 'polish' ? .7 : .2, bone, lump: .006 }); sc.add(S.puff(S.oval(.08, .152, 14), .028), { at: [x, .014, .055], rot: [Math.PI / 2, 0, 0], color: r.soleC || LC.shade(c, .5), bone, lump: .002 }); }
  }

  /* ------------------------------------------------------------------ */
  /* Вещи. Каждая знает, куда ей лепиться                                 */
  /* ------------------------------------------------------------------ */
  const ACC = LC.ACC = {
    tie(sc, r, m, B, o) {
      const c = o.c || '#a3262a', b = B('chest'), y1 = m.neck - .085, y2 = lerp(m.neck, m.hip, o.len || .68), z = (y) => m.front(y) + .018;
      sc.add(S.ball(8, 6), { at: [0, y1, z(y1) + .012], scale: [.036, .032, .028], color: c, bone: b, lump: .003 });
      sc.add(S.tube([[0, y1 - .02, z(y1 - .02)], [0, lerp(y1, y2, .5), z(lerp(y1, y2, .5))], [0, y2, z(y2)]], [.022, .038, .054], { radial: 8, segs: 7, flat: .32, up: [0, 0, 1] }), { color: o.c2 ? ((x, y) => LC.rgb(Math.floor((y + x * .8) * 26) % 2 ? c : o.c2)) : c, bone: (x, y) => [B('hips'), b, smooth(m.hip + .02, m.chest, y)], lump: .004 });
    },
    bow(sc, r, m, B, o) { const y = m.neck - .07, z = m.front(y) + .03, c = o.c || '#b32530', b = B('chest'); for (const s of [1, -1]) sc.add(S.tube([[s * .012, y, z], [s * .085, y + .005, z]], [.018, .052], { radial: 8, segs: 3, flat: .5, up: [0, 0, 1] }), { color: c, bone: b, lump: .004 }); sc.add(S.ball(7, 6), { at: [0, y, z + .012], scale: .024, color: LC.shade(LC.rgb(c), .8), bone: b, lump: 0 }); },
    buttons(sc, r, m, B, o) { const n = o.n || 4; for (let i = 0; i < n; i++) { const y = lerp(m.neck - .14, m.hip + .06, i / Math.max(1, n - 1)); sc.add(S.ball(7, 5), { at: [o.x || 0, y, m.front(y, o.x || 0) + .008], scale: [.02, .02, .012], color: o.c || '#e8dcc0', gloss: .4, bone: B(y > m.chest - .04 ? 'chest' : 'hips'), lump: 0 }); } },
    badge(sc, r, m, B, o) { const y = m.chest - .02, z = m.front(y, .06) + .018, b = B('chest'); for (const s of [1, -1]) sc.add(S.tube([[s * .085, m.neck - .01, .06], [s * .05 + .03, lerp(m.neck, y, .5), m.front(lerp(m.neck, y, .5)) + .012], [.05, y + .06, z]], .008, { radial: 5, segs: 6 }), { color: o.c || '#2d6fb5', bone: b, lump: 0 }); sc.add(S.box(.1, .13, .018, .008), { at: [.05, y, z], color: '#f4efe4', bone: b, lump: .001 }); sc.add(S.box(.045, .05, .01, .004, 1), { at: [.035, y + .015, z + .011], color: '#d09a7a', bone: b, lump: 0 }); for (let i = 0; i < 3; i++) sc.add(S.box(.07, .008, .006, .002, 1), { at: [.05, y - .028 - i * .015, z + .011], color: '#6b7a8c', bone: b, lump: 0, noAO: true }); },
    belt(sc, r, m, B, o) { const v = r.belt === undefined ? .2 : r.belt, y = m.y(v), R = (m.rx(v) + .01) * (m.under ? .95 : 1); sc.add(S.warp(S.torus(1, .1, 22, 6), (x, yy, z) => [x * R, y + yy * .28, z * R * .84 + (z > 0 ? m.push(v) * Math.min(1, z * 2) : 0)]), { color: o.c || '#2c1c14', bone: B('hips'), lump: .003 }); sc.add(S.box(.07, .055, .02, .008), { at: [0, y, m.front(y) + .028], color: '#d9b04a', gloss: .7, bone: B('hips'), lump: 0 }); },
    skirt(sc, r, m, B, o) {
      const y0 = m.y(.24), y1 = o.hem === undefined ? .3 : o.hem, R0 = (m.rx(.24) + .012) * (m.under ? .92 : 1), R1 = R0 * (o.flare || 1.45), N = o.n || 9;
      const pr = [[0, y0 + .02], [R0 * .9, y0 + .02], [R0, y0], [lerp(R0, R1, .45), lerp(y0, y1, .4)], [lerp(R0, R1, .8), lerp(y0, y1, .78)], [R1, y1], [R1 * .93, y1 - .012], [R1 * .7, y1 + .12], [0, y1 + .2]];
      sc.add(S.warp(S.lathe(pr, 26), (x, y, z) => { const a = Math.atan2(z, x), k = 1 + .055 * Math.sin(a * N) * sat((y0 - y) / (y0 - y1)); return [x * k, y, z * k * .86 + (z > 0 ? m.push(m.v(y)) * .8 : 0)]; }), { color: o.fn || o.c || r.bottom || '#7c3f58', bone: B('hips'), lump: .01 });
    },
    coat(sc, r, m, B, o) {
      const y1 = o.hem === undefined ? .34 : o.hem, fold = drape(B, m, y1), c = o.c || '#6b5b45', gap = o.gap === undefined ? .4 : o.gap, U = 20, R = [];
      const fl = o.flare || (m.f > 1.5 ? 1.2 : 1.38), prof = [[m.neck - .012, 1.16], [m.y(.87), 1.1], [m.y(.74), 1.12], [m.y(.62), 1.13], [m.y(.52), 1.14], [m.y(.43), 1.15], [m.y(.34), 1.155], [m.y(.26), 1.16], [m.y(.18), 1.17], [lerp(m.y(.18), y1, .34), lerp(1.17, fl, .4)], [lerp(m.y(.18), y1, .7), lerp(1.17, fl, .75)], [y1, fl]];
      /* у толстого пиджак ниже живота висит с живота, а не облегает ноги; короткий ещё и подбирается к поясу, а полы спереди скруглены */
      const fatK = smooth(1.3, 1.7, m.f), wY = m.y(.37), wR = m.rx(.37) * 1.155, wP = m.push(.32) * 1.05, short = fatK * smooth(.3, .14, m.hip - y1);
      const ringAt = (y, k, inn) => { const v = m.v(Math.max(y, m.hip - .03)), dn = fatK * smooth(0, .06, wY - y), hq = sat((wY - y) / .3), hc = Math.pow(hq, 1.5), a = Math.max(m.rx(v) * lerp(k, 1.1, short * hq), wR * dn * lerp(1, lerp(.93, .7, short), hc)) * (inn ? .92 : 1), pu = Math.max(m.push(v) * lerp(1.05, 1, fatK), wP / 1.05 * dn * lerp(1, lerp(.8, .3, short), hc)), /* спереди полы лежат прямо на животе */ zf = lerp(a * .86, Math.max(m.rz(v) * 1.07, m.rz(.37) * 1.07 * dn * lerp(1, lerp(.93, .7, short), hc)) * (inn ? .94 : 1), fatK), gp = gap + short * .7 * hq * hq, ring = []; for (let i = 0; i < U; i++) { const q = Math.PI / 2 + gp / 2 + (TAU - gp) * i / (U - 1), z = Math.sin(q); ring.push([Math.cos(q) * a, y, z > 0 ? z * lerp(a * .86, zf, z) + pu * Math.min(1, z * 2) : z * a * .86]); } return ring; };
      const outer = prof.map(([y, k]) => ringAt(y, k)), inner = prof.map(([y, k]) => ringAt(y, k, 1)), P = [], I = [], T = [];
      for (const L of [outer, inner]) L.forEach((g, gi) => g.forEach((q) => { P.push(q[0], q[1], q[2]); T.push(gi / (prof.length - 1)); }));
      const n = prof.length, id = (l, a, b) => (l * n + a) * U + b; m.coatN = n * U;
      for (let a = 0; a < n - 1; a++) for (let b = 0; b < U - 1; b++) { I.push(id(0, a, b), id(0, a, b + 1), id(0, a + 1, b), id(0, a, b + 1), id(0, a + 1, b + 1), id(0, a + 1, b)); I.push(id(1, a, b), id(1, a + 1, b), id(1, a, b + 1), id(1, a, b + 1), id(1, a + 1, b), id(1, a + 1, b + 1)); }
      for (let b = 0; b < U - 1; b++) { I.push(id(0, 0, b), id(1, 0, b), id(0, 0, b + 1), id(0, 0, b + 1), id(1, 0, b), id(1, 0, b + 1)); I.push(id(0, n - 1, b), id(0, n - 1, b + 1), id(1, n - 1, b), id(0, n - 1, b + 1), id(1, n - 1, b + 1), id(1, n - 1, b)); }
      for (let a = 0; a < n - 1; a++) { I.push(id(0, a, 0), id(0, a + 1, 0), id(1, a, 0), id(1, a, 0), id(0, a + 1, 0), id(1, a + 1, 0)); I.push(id(0, a, U - 1), id(1, a, U - 1), id(0, a + 1, U - 1), id(1, a, U - 1), id(1, a + 1, U - 1), id(0, a + 1, U - 1)); }
      sc.add({ p: P, i: I, t: T }, { color: o.fn || c, bone: fold, lump: .01, gloss: o.gloss || 0 });
      if (o.dots) sc.note('dots', () => { m.dots = 0; const top = m.neck - .012, kAt = (y) => { let i = 0; while (i < prof.length - 2 && y < prof[i + 1][0]) i++; const a = prof[i], b = prof[i + 1]; return lerp(a[1], b[1], sat((a[0] - y) / (a[0] - b[0]))); }; for (let j = 1; top - j * .1 > y1 + .03; j++) { const y = top - j * .1, g = ringAt(y, kAt(y)), n = Math.max(6, Math.round(m.rx(m.v(y)) * kAt(y) * (TAU - gap) / .115)); for (let i = 0; i < n; i++) { const x = (i + .5 + (j % 2 ? .22 : -.22)) / n * (U - 1), a = Math.min(U - 2, Math.floor(x)), f = x - a; sc.add(S.ball(6, 4), { at: [lerp(g[a][0], g[a + 1][0], f), y, lerp(g[a][2], g[a + 1][2], f)], scale: .024, color: o.dots, gloss: .8, bone: fold, lump: 0, noAO: true }); m.dots++; } } });
      for (const s of [1, -1]) sc.add(S.tube([[s * .05, m.neck - .16, m.front(m.neck - .16) + .035], [s * .11, m.neck - .03, .1], [s * .09, m.neck + .02, -.02]], [.022, .045, .03], { radial: 7, segs: 6, flat: .45 }), { color: o.c2 || LC.shade(LC.rgb(c), .82), bone: B('chest'), lump: .004 });
    },
    ring(sc, r, m, B, o) { const v = .15, y = m.y(v), T = .1, X = m.rx(v) + T * .72, F = m.rz(v) + m.push(v + .08) + T * .72, K = m.rz(v) + T * .72, R = F, cs = [LC.rgb(o.c || '#e2442f'), LC.rgb(o.c2 || '#f4ead4')], hp = B('hips');
      const P = (a) => [Math.cos(a) * X, 0, Math.sin(a) * (Math.sin(a) > 0 ? F : K)]; for (let i = 0; i < 8; i++) { const L = []; for (let j = 0; j <= 6; j++) L.push(P((i + j / 6) / 8 * TAU)); sc.add(S.tube(L, T, { radial: 12, segs: 7, cap: .04 }), { at: [0, y, 0], color: cs[i % 2], gloss: .5, bone: hp, lump: .005 }); }
      /* ниппель сбоку: круг-то надувной */
      { const q = P(TAU * .43), l = Math.hypot(q[0], q[2]); sc.add(S.tube([[q[0], y + T * .85, q[2]], [q[0] * (1 + .02 / l), y + T * 1.22, q[2] * (1 + .02 / l)]], [.02, .024], { radial: 8, segs: 2, cap: .4 }), { color: '#f4ead4', gloss: .4, bone: hp, lump: .001 }); }
      if (o.duck) sc.note('duck', () => { sc.add(S.tube([[0, y + .04, R + .04], [0, y + .17, R + .1], [0, y + .25, R + .12]], [.075, .06, .06], { radial: 9, segs: 4 }), { color: '#f0c12e', gloss: .4, bone: B('hips'), lump: .005 }); sc.add(S.ball(12, 9), { at: [0, y + .31, R + .14], scale: .1, color: '#f0c12e', gloss: .4, bone: B('hips'), lump: .006 }); sc.add(S.ball(9, 6), { at: [0, y + .29, R + .245], scale: [.055, .025, .055], color: '#e2642a', bone: B('hips'), lump: .003 }); for (const s of [1, -1]) sc.add(S.ball(7, 6), { at: [s * .055, y + .345, R + .21], scale: .02, color: '#17110f', gloss: .9, bone: B('hips'), lump: 0 }); }); },
    /* сгорел в майке: сам красный, а на животе и спине осталась белая майка. Плюс пупок и три волосины */
    tan(sc, r, m, B, o) {
      const c = o.c || LC.mix(r.skin, '#ffeddc', .8), hp = B('hips'), ch = B('chest'), bone = (x, y) => [hp, ch, smooth(m.hip + .06, m.chest + .06, y)], V0 = .2, V1 = .945, NR = 22, NC = 9;
      for (const f of [1, -1]) for (const s of [1, -1]) {
        const P = [], I = [], T = [];
        for (let i = 0; i <= NR; i++) { const v = lerp(V0, V1, i / NR), a = m.rx(v), xo = lerp(a, Math.min(a, .168), smooth(.56, .74, v)), xi = .098 * smooth(f > 0 ? .7 : .78, f > 0 ? .82 : .86, v), A = Math.acos(sat(xi / a)), Z = Math.acos(sat(xo / a));
          for (let j = 0; j <= NC; j++) { const q = lerp(A, Z, j / NC), sn = Math.sin(q), rim = (j === 0 && xi > .004) || (j === NC && xo < a - .004) || i === NR ? -.006 : .011, k = 1 + rim / a, z = a * sn; P.push(s * Math.cos(q) * a * k, m.y(v), f * (z * .82 * k + (f > 0 ? m.push(v) * Math.min(1, z / (a * .5)) : 0)) + (f > 0 ? rim * .6 : 0)); T.push(v); } }
        for (let i = 0; i < NR; i++) for (let j = 0; j < NC; j++) { const a = i * (NC + 1) + j, b = a + 1, d = a + NC + 1, e = d + 1; if (s * f > 0) I.push(a, b, d, b, e, d); else I.push(a, d, b, b, d, e); }
        sc.add({ p: P, i: I, t: T }, { color: c, bone, lump: .002 });
      }
      const y = m.y(.4), z = m.front(y); sc.add(S.torus(.021, .011, 12, 6), { at: [0, y, z + .014], rot: [Math.PI / 2, 0, 0], color: LC.mix(c, r.skin, .55), bone, lump: .001 }); sc.add(S.ball(8, 6), { at: [0, y, z + .009], scale: [.018, .018, .008], color: LC.mix(r.skin, '#5a1f1a', .55), bone, lump: 0 });
      for (const [x, h, k] of [[-.052, .845, 1], [-.02, .8, -1], [.012, .85, 1], [.04, .79, 1], [.058, .855, -1]]) { const Y = m.y(h), Z = m.front(Y, x) + .002; sc.add(S.tube([[x, Y, Z], [x + .016 * k, Y - .014, Z + .022], [x + .004 * k, Y - .036, Z + .02], [x - .012 * k, Y - .028, Z + .026]], [.0055, .005, .004, .003], { radial: 5, segs: 8 }), { color: r.hairC || '#4a3020', bone: ch, lump: 0, noAO: true }); }
    },
    /* плавки-шорты: круглый зад и две широкие штанины с белым краем */
    trunks(sc, r, m, B, o) {
      const c = r.bottom, c2 = o.c2 || '#f4ead4', hp = B('hips'), k = r.pants || .34, F = Math.max(1, m.f * .93), lr = .098 * (r.legR || 1) * (1 + (m.f - 1) * .3);
      sc.add(S.ball(18, 12), { at: [0, m.y(.07), m.push(.12) * .35], scale: [m.rx(.09) * 1.03, .125, m.rz(.09) * 1.04 + m.push(.12) * .35], color: c, bone: hp, lump: .006 });
      for (const s of [1, -1]) { const L = B('leg' + (s > 0 ? 'L' : 'R')), a = [s * .115 * Math.max(1, m.f * .95), m.hip - .01, 0], n = [s * .13 * F, m.hip * .55, .015], e = a.map((q, i) => lerp(q, n[i], k * 2)), at = (t, w) => { const g = lr * lerp(1.22, 1.42, t) + .004; return [lerp(a[0], e[0], t) + s * Math.cos(w) * g, lerp(a[1], e[1], t), lerp(a[2], e[2], t) + Math.sin(w) * g]; };
        sc.add(S.tube([a, e], [lr * 1.22, lr * 1.32, lr * 1.42], { radial: 14, segs: 5, cap: .06 }), { color: c, bone: L, lump: .006 });
        sc.add(S.torus(lr * 1.38, .02, 20, 7), { at: [e[0], e[1] + .004, e[2]], color: c2, bone: L, lump: .003 });
        for (const [t, w] of [[.42, 1.25], [.72, .55], [.5, -.25], [.74, 1.9], [.66, -1.1], [.38, -1.9]]) { const q = at(t, w); for (let i = 0; i < 5; i++) { const g = TAU * i / 5, u = [-Math.sin(w) * s, 0, Math.cos(w)]; sc.add(S.ball(6, 4), { at: [q[0] + u[0] * Math.cos(g) * .017, q[1] + Math.sin(g) * .017, q[2] + u[2] * Math.cos(g) * .017], scale: .0125, color: c2, bone: L, lump: 0, noAO: true }); } sc.add(S.ball(6, 4), { at: q, scale: .0125, color: '#e9b52e', bone: L, lump: 0, noAO: true }); }
      }
    },
    backpack(sc, r, m, B, o) { const y = m.chest + .02, w = o.w || .34, h = o.h || .4, d = o.d || .2; sc.add(S.box(w, h, d, o.r || .05, 3), { at: [0, y, m.back(y) - d / 2 - .01], color: o.c || '#3f6b4e', bone: B('chest'), lump: .01 }); if (o.logo) { sc.add(S.puff(S.star(o.logo, h * .2, h * .1), .03), { at: [0, y + .02, m.back(y) - d - .02], rot: [0, Math.PI, 0], color: o.c2 || '#f3ead6', bone: B('chest'), lump: .003 }); } else sc.add(S.box(w * .7, h * .4, .05, .02), { at: [0, y - h * .2, m.back(y) - d - .02], color: o.c2 || LC.shade(LC.rgb(o.c || '#3f6b4e'), .8), bone: B('chest'), lump: .006 });
      for (const s of [1, -1]) sc.add(S.tube([[s * .12, m.sh + .06, m.back(y) - .02], [s * .14, m.sh + .085, .02], [s * .135, m.sh - .05, m.front(m.sh - .05, .1) + .02], [s * .13, m.chest - .05, m.front(m.chest, .12) + .012]], .022, { radial: 6, segs: 8, flat: .6 }), { color: o.c3 || LC.shade(LC.rgb(o.c || '#3f6b4e'), .65), bone: B('chest'), lump: .002 }); },
    /* вещь в руке лепится вместе с кистью, см. hands.js. s = 1 левая, -1 правая */
    hand() {},
    vest(sc, r, m, B, o) { ACC.coat(sc, r, m, B, { c: o.c, hem: m.y(.16), gap: o.gap || .9, c2: o.c2 }); },
    apron(sc, r, m, B, o) { const c = o.c || '#e9e1cf', y0 = m.y(.62), y1 = m.y(-.35); const P = []; for (let i = 0; i <= 6; i++) { const y = lerp(y0, y1, i / 6); P.push([0, y, m.front(Math.max(y, m.y(.08))) + .02]); } sc.add(S.warp(S.tube(P, [.1, .16, .19, .2, .2], { radial: 14, segs: 10, flat: .14, up: [0, 0, 1], cap: .1 }), (x, y, z) => [x, y, z - Math.pow(Math.abs(x) / .2, 2) * .075 - smooth(m.y(.1), y1, y) * .07]), { color: o.fn || c, bone: drape(B, m, y1, (r.acc || []).some((a) => a[0] === 'skirt') ? .001 : .95), lump: .008 }); },
    scarf(sc, r, m, B, o) { const y = m.neck - .01, R = .125; sc.add(S.torus(R, .052, 20, 8), { at: [0, y, .01], rot: [.12, 0, 0], color: o.fn || o.c || '#b5482f', bone: B('chest'), lump: .008 }); sc.add(S.tube([[.06, y - .02, .13], [.09, y - .16, m.front(y - .16) + .03], [.08, y - .34, m.front(y - .34) + .03]], [.045, .05, .045], { radial: 8, segs: 6, flat: .45, up: [0, 0, 1] }), { color: o.fn || o.c || '#b5482f', bone: B('chest'), lump: .006 }); },
    beads(sc, r, m, B, o) { for (let i = 0; i < 11; i++) { const a = lerp(-1.2, 1.2, i / 10), y = m.neck - .05 - .09 * Math.cos(a); sc.add(S.ball(7, 6), { at: [Math.sin(a) * .12, y, m.front(y, Math.sin(a) * .1) * Math.cos(a * .55) + .02], scale: .021, color: o.c || '#d8485c', gloss: .8, bone: B('chest'), lump: 0 }); } },
    tag(sc, r, m, B, o) { const y = m.chest + .06, a = m.rx(m.v(y)); sc.add(S.box(.1, .04, .02, .008, 1), { at: [-.095, y, m.front(y, .095) + .02], rot: [0, -Math.atan2(.095 / (a * a), m.front(y, .095) / (a * a * .67)), 0], color: o.c || '#f4efe4', bone: B('chest'), lump: 0 }); },
    towel(sc, r, m, B, o) { sc.add(S.tube([[.12, m.chest - .04, m.front(m.chest, .1) + .06], [.13, m.sh - .02, m.front(m.sh - .02, .1) + .06], [.12, m.sh + .09, .05], [.06, m.neck + .02, -.09], [-.06, m.neck + .02, -.09], [-.12, m.sh + .09, .05], [-.13, m.sh - .02, m.front(m.sh - .02, .1) + .06], [-.12, m.chest - .09, m.front(m.chest, .1) + .06]], .05, { radial: 8, segs: 14, flat: .55, up: [0, 0, 1] }), { color: o.c || '#ede6d6', bone: B('chest'), lump: .008 }); },
    lamp(sc, r, m, B, o) { const h = m.hs, y = m.headY; sc.add(S.tube([[0, y + .37 * h, .05], [0, y + .62 * h, .22], [0, y + .56 * h, .5], [0, y + .42 * h, .58]], [.03, .022, .018, .014], { radial: 7, segs: 10 }), { color: '#c98a3a', bone: B('head'), lump: .003 }); sc.add(S.ball(12, 9), { at: [0, y + .36 * h, .585], scale: .072, color: '#fff2a8', glow: 1, bone: B('head'), lump: .002, noAO: true }); }
  };

  /* ------------------------------------------------------------------ */
  /* Сборка обычного человека                                             */
  /* ------------------------------------------------------------------ */
  LC.parts = { addHead, addBody, addShoe, measure, humanRig, addMouth, addHat, addEye };

  function buildHuman(r, seed) {
    const m = measure(r), rig = humanRig(m), sc = new LC.Sculpt(seed, { skinned: true, lump: .01 });
    const B = (n) => rig.index[n];
    addBody(sc, r, m, B);
    if (r.head !== 0) addHead(sc, r, [0, m.headY, 0], m.hs, B);
    for (const a of (r.acc || [])) sc.note(a[0], () => ACC[a[0]](sc, r, m, B, a[1] || {}));
    if (r.extra) r.extra(sc, m, B, rig);
    const geo = sc.geometry({ cell: .055, ao: .7 });
    return { geo, rig, m, height: m.top, hook: r.hook || [0, m.neck + .02, m.back(m.neck - .1) * .75] };
  }

  /* ------------------------------------------------------------------ */
  /* Движения. b — кости по именам, t — кукольное время, k — сила         */
  /* ------------------------------------------------------------------ */
  const sin = Math.sin, cos = Math.cos;
  const R = (b, x, y, z) => { if (b) b.rotation.set(x, y || 0, z || 0); };
  /* точки по кругу 0..1: плавно от одной к другой */
  const key = (u, L) => { for (let i = 1; i < L.length; i++) if (u <= L[i][0]) return lerp(L[i - 1][1], L[i][1], smooth(0, 1, (u - L[i - 1][0]) / (L[i][0] - L[i - 1][0]))); return L[L.length - 1][1]; };
  /* дрыгает ногой: бедро пошло вверх — колено согнулось, бедро вниз — нога распрямилась. k = 0 — просто висит */
  const kick = LC.kick = (b, n, s, w, k) => { const a = sin(w), c = cos(w - .35); R(b['leg' + n], -(.1 + (s > 0 ? .05 : -.02) + k * (.3 + .38 * a)), 0, s * .03); R(b['shin' + n], .2 + (s > 0 ? .1 : 0) + k * (.42 + .48 * c), 0, 0); R(b['foot' + n], .5 - .15 * k * a, 0, 0); };
  const POSE = LC.POSE = {
    /* стоит и смотрит. Совсем не шевелится */
    stand(b) { R(b.armL, .02, 0, .08); R(b.armR, .02, 0, -.08); R(b.foreL, -.08, 0, 0); R(b.foreR, -.08, 0, 0); },
    idle(b, t, k) { R(b.chest, .02 * sin(t * 2), 0, .02 * sin(t * 1.3)); R(b.armL, .06 * sin(t * 1.7), 0, .12 + .03 * sin(t * 2)); R(b.armR, -.06 * sin(t * 1.7), 0, -.12 - .03 * sin(t * 2)); R(b.foreL, -.25, 0, 0); R(b.foreR, -.25, 0, 0); R(b.head, .03 * sin(t * 1.1), .16 * sin(t * .6), .04 * sin(t * .9)); },
    /* шаг: нога вперёд — колено согнуто, нога назад — почти прямая, ступня стелется по полу */
    walk(b, t) { const w = t * 4.6, s = sin(w), c = cos(w); R(b.hips, .05, .07 * s, .03 * s); R(b.chest, .04, -.12 * s, 0); for (const [n, q] of [['L', 1], ['R', -1]]) { const a = -.2 - .44 * s * q, k = .14 + .78 * Math.pow(Math.max(0, c * q), 1.2); R(b['leg' + n], a, 0, q * .02); R(b['shin' + n], k, 0, 0); R(b['foot' + n], clamp(-(a + k) * .8, -.35, .5), 0, 0); R(b['arm' + n], -.12 + .36 * s * q, 0, q * .1); R(b['fore' + n], -.38 + .16 * s * q, 0, 0); } R(b.head, .02 * c, .05 * s, .02 * s); },
    /* кроль: гребок под телом с согнутым локтем, потом рука возвращается вперёд сбоку. Ноги бьют мелко и часто */
    crawl(b, t) {
      const w = t * 3.5; R(b.hips, .03 * sin(w), .1 * sin(w), .03 * sin(w)); R(b.chest, .06, .26 * sin(w), 0); R(b.head, -.62, .24 * sin(w * .5), 0);
      for (const [n, s] of [['L', 1], ['R', -1]]) {
        const u = ((w / TAU + (s > 0 ? 0 : .5)) % 1 + 1) % 1, A = b['arm' + n], F = b['fore' + n], k = .26 * sin(w * 3) * s;
        if (u < .56) { const q = smooth(0, 1, u / .56), e = sin(Math.PI * q); R(A, -lerp(2.7, .06, q), 0, s * .16); R(F, -.12 - 1.05 * e, 0, -s * .3 * e); }
        else { const q = smooth(0, 1, (u - .56) / .44), e = sin(Math.PI * q); R(A, -(q < .5 ? lerp(.06, .55, q * 2) : lerp(.55, 2.7, smooth(0, 1, q * 2 - 1))), 0, s * (.16 + 1.15 * e)); R(F, -.12 - 1.2 * e, 0, 0); }
        R(b['leg' + n], -.04 - k, 0, s * .03); R(b['shin' + n], .14 + .3 * Math.max(0, sin(w * 3 - .9) * -s), 0, 0); R(b['foot' + n], .7, 0, 0);
      }
    },
    /* брасс: руки разводят воду, ноги подтянулись и толкнули, потом едет прямой */
    frog(b, t) {
      const u = (t * .56) % 1, K = (L) => key(u, L), al = K([[0, 2.62], [.2, 2.05], [.36, .95], [.54, 2.5], [.66, 2.62], [1, 2.62]]), be = K([[0, .12], [.2, .85], [.36, .36], [.54, .1], [1, .12]]), el = K([[0, .08], [.2, .35], [.36, 1.9], [.54, .5], [.66, .08], [1, .08]]);
      const lg = K([[0, 0], [.3, .05], [.5, 1.05], [.6, .75], [.74, .02], [1, 0]]), op = K([[0, .02], [.34, .04], [.5, .3], [.6, .42], [.74, .05], [1, .02]]), kn = K([[0, .06], [.3, .2], [.5, 2.05], [.6, 1.1], [.74, .08], [1, .06]]);
      R(b.hips, .05 * lg, 0, 0); R(b.chest, .02 - .16 * K([[0, 0], [.36, 1], [.6, 0], [1, 0]]), 0, 0); for (const [n, s] of [['L', 1], ['R', -1]]) { R(b['arm' + n], -al, 0, s * be); R(b['fore' + n], -el, 0, -s * el * .28); R(b['leg' + n], -lg, 0, s * op); R(b['shin' + n], kn, 0, 0); R(b['foot' + n], lerp(.65, -.2, sat(kn - .4)), 0, 0); } R(b.head, -.62, 0, 0);
    },
    /* по-собачьи: руки часто загребают перед грудью, ноги идут под водой */
    dog(b, t) { const w = t * 7, s = sin(w); R(b.hips, .02 * s, .06 * s, 0); R(b.chest, .02, -.1 * s, 0); for (const [n, q] of [['L', 1], ['R', -1]]) { R(b['arm' + n], -1.42 + .42 * s * q, 0, q * .12); R(b['fore' + n], -.8 - .45 * cos(w) * q, 0, 0); R(b['leg' + n], -.32 + .34 * s * q, 0, q * .04); R(b['shin' + n], .62 + .32 * cos(w) * q, 0, 0); R(b['foot' + n], .35, 0, 0); } R(b.head, -.42, .1 * sin(t * 2), .06 * sin(t * 3)); },
    /* висит в воде: руки сами чуть всплыли в стороны, колени мягкие, ногами чуть перебирает */
    float(b, t) { R(b.hips, .07 * sin(t * .9), 0, .05 * sin(t * .7)); R(b.chest, .04 + .05 * sin(t * .9 + 1), 0, 0); for (const [n, s] of [['L', 1], ['R', -1]]) { const p = s > 0 ? 0 : 1.3; R(b['arm' + n], -.42 + .14 * sin(t * 1.1 + p), 0, s * (.62 + .12 * sin(t * .8 + p))); R(b['fore' + n], -.6 + .12 * sin(t * 1.1 + p - .6), 0, -s * .16); R(b['leg' + n], -.2 + .17 * sin(t * 1.15 + p * 1.8), 0, s * .05); R(b['shin' + n], .42 + .18 * sin(t * 1.15 + p * 1.8 - .9), 0, 0); R(b['foot' + n], .45, 0, 0); } R(b.head, .06 * sin(t * .8), .18 * sin(t * .5), .06 * sin(t * .6)); },
    /* рыбий ход: руки по швам, всё тело волной */
    /* дельфин: руки по швам, волна идёт от груди к носкам, колени гнутся только назад */
    eel(b, t) { const w = t * 5.4; R(b.chest, .1 * sin(w), 0, 0); R(b.hips, .14 * sin(w - .8), 0, 0); for (const [n, s] of [['L', 1], ['R', -1]]) { R(b['arm' + n], -.04 + .05 * sin(w), 0, s * .03); R(b['fore' + n], -.06, 0, 0); R(b['leg' + n], -.12 + .3 * sin(w - 1.6), 0, s * .01); R(b['shin' + n], .2 + .42 * Math.max(0, sin(w - 2.5)), 0, 0); R(b['foot' + n], .75, 0, 0); } R(b.head, -.62 - .08 * sin(w), 0, 0); },
    dangle(b, t, k) { k = k === undefined ? .4 : k; const w = t * 5; R(b.hips, .05 + .04 * sin(t * 1.4), 0, .03 * sin(t * 1.1)); R(b.chest, .08, 0, .03 * sin(t * 1.3)); for (const [n, s] of [['L', 1], ['R', -1]]) { const p = s > 0 ? 0 : Math.PI; R(b['arm' + n], -.3 - .3 * k * sin(w + p), 0, s * .5); R(b['fore' + n], -.5 - .25 * k * sin(w + p + 1), 0, -s * .1); kick(b, n, s, w + p, k); } R(b.head, .08 + .03 * sin(t * 2), .12 * sin(t * .7), .04 * sin(t * 1.6)); },
    /* бьётся: руки мечутся перед собой и над головой, ноги бегут */
    struggle(b, t) { const w = t * 9.5; R(b.hips, .08 * sin(w * .5), .16 * sin(w * .4), .08 * sin(w * .45)); R(b.chest, .1, .16 * sin(w * .5), 0); for (const [n, s] of [['L', 1], ['R', -1]]) { const p = s > 0 ? 0 : Math.PI; R(b['arm' + n], -1.75 + .62 * sin(w + p), 0, s * (.42 + .22 * sin(w * .7 + p))); R(b['fore' + n], -.75 + .5 * sin(w + p + 1), 0, 0); kick(b, n, s, w * .9 + p, 1.1); } R(b.head, -.12, .24 * sin(w * .6), .06 * sin(w)); },
    sit(b, t) { R(b.hips, -.05, 0, 0); R(b.chest, .08 + .02 * sin(t * 1.6), 0, 0); R(b.legL, -1.5, 0, .16); R(b.legR, -1.5, 0, -.16); R(b.shinL, 1.45, 0, 0); R(b.shinR, 1.45, 0, 0); R(b.armL, -.55, 0, .12); R(b.armR, -.55, 0, -.12); R(b.foreL, -.65, 0, -.1); R(b.foreR, -.65, 0, .1); R(b.head, .04 * sin(t * 1.2), .22 * sin(t * .5), .04 * sin(t)); },
    wave(b, t) { POSE.idle(b, t); R(b.armR, -.2, 0, -2.5 + .28 * sin(t * 8)); R(b.foreR, -.2, 0, -.3 + .35 * sin(t * 8)); },
    knock(b, t) { POSE.idle(b, t); const w = Math.max(0, sin(t * 9)); R(b.armR, -1.5 - .15 * w, 0, -.1); R(b.foreR, -.6 - .35 * w, 0, 0); R(b.head, .05, 0, 0); },
    glass(b, t) { R(b.armL, -1.75, 0, .35); R(b.armR, -1.75, 0, -.35); R(b.foreL, -.35, 0, 0); R(b.foreR, -.35, 0, 0); R(b.legL, .05 * sin(t), 0, .08); R(b.legR, -.05 * sin(t), 0, -.08); R(b.head, .06, .1 * sin(t * .7), 0); },
    dance(b, t) { const w = t * 6, s = sin(w); R(b.hips, 0, .26 * s, .12 * s); R(b.chest, .05, -.34 * s, -.08 * s); for (const [n, q] of [['L', 1], ['R', -1]]) { R(b['arm' + n], -1.15 + .62 * s * q, 0, q * .5); R(b['fore' + n], -1.15, 0, 0); R(b['leg' + n], -.24 + .24 * s * q, 0, q * .08); R(b['shin' + n], .42 - .2 * s * q, 0, 0); R(b['foot' + n], -.1, 0, 0); } R(b.head, 0, .18 * s, .1 * s); },
    /* держит обеими руками подарок перед собой */
    give(b, t) { POSE.idle(b, t); R(b.armL, -1.25, 0, -.12); R(b.armR, -1.25, 0, .12); R(b.foreL, -.35, 0, -.15); R(b.foreR, -.35, 0, .15); R(b.head, .1, 0, .05 * sin(t * 2)); },
    fist(b, t) { POSE.idle(b, t); const s = sin(t * 10); R(b.armR, -2.2 + .3 * s, 0, -.3); R(b.foreR, -.9 - .35 * s, 0, 0); R(b.armL, .1, 0, .6); R(b.foreL, -1.3, 0, -.6); R(b.head, .12, 0, .05 * s); }
  };

  /* ------------------------------------------------------------------ */
  /* Живой человек на сцене                                               */
  /* ------------------------------------------------------------------ */
  const geoCache = new Map();

  const EASE = ['hips', 'chest', 'neck', 'head', 'armL', 'armR', 'foreL', 'foreR', 'legL', 'legR', 'shinL', 'shinR', 'footL', 'footR'];
  class Person {
    constructor(info) {
      this.info = info;
      const sp = LC.species[info.sp], key = info.sp + ':' + info.seed + ':' + (info.v || '');
      let g = geoCache.get(key);
      const rec = this.rec = LC.recipe(info);
      const built = sp.build ? sp.build(rec, info.seed) : buildHuman(rec, info.seed);
      void g;
      this.built = built; this.rig = built.rig; this.b = built.rig.by; this.m = built.m; this.height = built.height; this.hook = built.hook;
      { const b = this.b.head || this.b.neck || this.b.hips; let y = 0; for (let o = b; o && o.isBone; o = o.parent) y += o.position.y; this.up = built.height - y; } /* от шеи до макушки, пока он стоит ровно */
      const V = info.v ? LC.variants[info.v] : null;
      this.mesh = LC.skinnedMesh(built.geo, built.rig, V && V.tint ? LC.mat.gold : V && V.ghost ? LC.mat.ghost : LC.mat.live);
      this.root = new THREE.Group();        /* место и поворот */
      this.tilt = new THREE.Group();        /* наклон тела */
      this.root.add(this.tilt); this.tilt.add(this.mesh);
      this.k = (sp.size || .5) * (info.k || 1) * (V && V.k || 1) / Math.max(1.2, built.height);
      this.mesh.scale.setScalar(this.k);
      this.pose = 'float'; this.power = undefined; this.ph = (info.seed % 1000) / 37;
      this.talk = 0; this.gazeX = 0; this.gazeY = 0; this.gx = 0; this.gy = 0; this.lid = rec.lid === undefined ? -.42 : rec.lid; this.lidNow = this.lid; this.blinkAt = 1 + (info.seed % 77) / 20; this.mood = 0; this.scare = 0;
      this.speed = rec.speed || 1; this.sp = sp; const sk = (rec.acc || []).find((a) => a[0] === 'skirt'); const ct = (rec.acc || []).find((a) => a[0] === 'coat'); this.skirt = rec.skirtK ? rec.skirtK : sk && (sk[1].hem === undefined || sk[1].hem < .4) ? .2 : ct && ct[1].hem < .45 ? .55 : 0; this.rest = rec.rest === undefined ? (rec.teeth ? .62 : .3) : rec.rest;
    }
    mat(m) { this.mesh.material = m; return this; }
    /* точку тела поставить в начало координат (крючок держит за воротник) */
    pivot(p) { this.mesh.position.set(-p[0] * this.k, -p[1] * this.k, -p[2] * this.k); return this; }
    center() { return this.pivot([0, this.height * .5, 0]); }
    /* где сейчас рот */
    lips(v) { const b = this.b['mouth' + (this.turn3 || '')] || this.b.m0; if (!b) return this.over(v); b.updateWorldMatrix(true, false); return v.set(0, 0, this.built.anim ? .04 : .13 * (this.m.hs || 1)).applyMatrix4(b.matrixWorld); }
    /* голова: где её середина, и на сколько она торчит вбок (ответ) */
    face(v) {
      const B = this.b, b = B.head || B.h0 || B.skull || B.palm || B.neck || B.hips, F = this.built.face, c = F || [0, this.m.headY || this.height * .8, 0, .37 * (this.m.hs || 1)]; if (!b) { this.root.getWorldPosition(v); return .3 * this.k; }
      v.set(c[0], c[1], c[2]); for (let o = b; o && o.isBone; o = o.parent) v.sub(o.userData.rest); b.updateWorldMatrix(true, false); v.applyMatrix4(b.matrixWorld); return c[3] * this.k;
    }
    feet() { return this.pivot([0, 0, 0]); }
    /* на сколько тело торчит вбок от середины, руки не в счёт */
    wide() { if (this.wid === undefined) { const g = this.mesh.geometry.attributes, P = g.position, J = g.skinIndex, N = this.mesh.skeleton.bones.map((b) => /^(arm|fore|hand)/.test(b.name)); let w = 0; for (let i = 0; i < P.count; i += 2) if (!N[J.getX(i)]) w = Math.max(w, Math.abs(P.getX(i))); this.wid = w; } return this.wid * this.k; }
    /* на сколько тело торчит от середины в любую сторону. У очереди считаем только первого */
    round() { if (this.rnd === undefined) { const g = this.mesh.geometry.attributes, P = g.position, J = g.skinIndex, N = this.mesh.skeleton.bones.map((b) => /^(arm|fore|hand|ring|pinky|thumb|s[1-9]|h[1-9]|m[1-9]|q[1-9])/.test(b.name)); let w = 0; for (let i = 0; i < P.count; i += 3) if (!N[J.getX(i)]) w = Math.max(w, Math.hypot(P.getX(i), P.getZ(i))); this.rnd = w; } return this.rnd * this.k; }
    /* где сейчас макушка, даже если он кувыркается */
    crown(v) { const b = this.b.head || this.b.neck || this.b.hips; if (!b) return this.root.getWorldPosition(v); b.updateWorldMatrix(true, false); return v.set(0, this.up, 0).applyMatrix4(b.matrixWorld); }
    /* куда вешать пузырь с речью: над головой, а у перевёрнутого — под ней */
    over(v, down) { const b = this.b.head || this.b.neck || this.b.hips, r = this.height * this.k * .16; this.crown(v); if (b) { const e = b.matrixWorld.elements; v.x = (v.x + e[12]) / 2; v.y = down ? Math.min(v.y, e[13] - r) : Math.max(v.y, e[13] + r); } return v; }
    setPose(n, power) { this.pose = n; this.power = power; return this; }
    look(x, y) { this.gazeX = clamp(x, -1, 1); this.gazeY = clamp(y, -1, 1); }
    /* мышцы не щёлкают: из одной позы в другую тело переходит за полсекунды */
    ease(b) {
      const Q = this.easeQ || (this.easeQ = {}); if (this.pose !== this.easeP) { this.easeP = this.pose; this.easeT = this.easeOn ? 0 : 1; this.easeOn = 1; } const a = lerp(.3, 1, this.easeT = Math.min(1, this.easeT + .15));
      for (const n of EASE) { const q = b[n]; if (!q) continue; const o = Q[n]; if (!o) { Q[n] = q.quaternion.clone(); continue; } if (a < 1) q.quaternion.copy(o.slerp(q.quaternion, a)); else o.copy(q.quaternion); }
    }
    /* один кукольный кадр */
    step(T) {
      LC.unflop(this); const b = this.b, t = (T + this.ph) * this.speed, rec = this.rec;
      const fn = (this.built.poses && this.built.poses[this.pose]) || (this.built.anim ? null : (this.hung && LC.POSE_HUNG[this.pose]) || POSE[this.pose]);
      if (this.built.anim) this.built.anim(b, t, this.pose, this.power, this); else if (fn) fn(b, t, this.power);
      if (!this.built.anim) { LC.hands.arms(this, b, t); this.ease(b); if (b.chest && b.hips) b.chest.position.y = b.chest.userData.rest.y + (this.stretch || 0); }
      if (b.armL && this.m && this.m.out && !this.built.anim) {
        const o = this.m.out; for (const n of ['L', 'R']) { const q = n === 'L' ? 1 : -1, a = b['arm' + n].rotation, f = .4 + .6 * Math.max(0, cos(a.x)); a.z += q * o * f; const e = b['fore' + n]; if (e) e.rotation.z -= q * o * .42 * f; }
      }
      if (this.skirt && b.legL) for (const n of ['L', 'R']) { const l = b['leg' + n].rotation, h = b['shin' + n]; l.x *= this.skirt; l.z *= .5; if (h) h.rotation.x *= this.skirt + .15; }
      LC.flop(this);
      /* висит за шиворот: голова ушла в плечи. Висит за шапку: вытянулась шея, рука держится за край */
      if (b.head && this.m && this.m.neck && !this.built.anim) { const h = b.head.userData.rest, q = this.hung, k = this.m.hs * (q === 'cloth' ? 1 : q === 'hat' ? -.9 : 0); b.head.position.set(h.x, h.y - (k > 0 ? .03 : .055) * k, h.z + (k > 0 ? .05 * k : 0)); if (k > 0) b.head.rotation.x -= .06; if (q === 'hat') { b.head.rotation.x *= .4; b.head.rotation.y *= .5; b.head.rotation.z *= .4;
        /* сильно дёрнули — рука сорвалась с шапки, через миг схватилась опять */
        if (this.fl && this.fl.hot > 1.05) this.slip = 9 + (this.ph * 7 % 5); else if (this.slip > 0) this.slip--; this.grip = lerp(this.grip === undefined ? 1 : this.grip, this.slip > 0 ? 0 : 1, .5); this.gripHat(t); } }
      if (!this.built.anim) LC.hands.wrists(this, b, t); LC.solid(this);
      /* глаза, веки, рот */
      this.gx = lerp(this.gx, this.gazeX, .5); this.gy = lerp(this.gy, this.gazeY, .5);
      if (b.eyeL) { b.eyeL.rotation.set(-this.gy * .6, this.gx * .7, 0); b.eyeR.rotation.set(-this.gy * .6, this.gx * .7 - (rec.squint || 0), 0); }
      if (b.lidL) {
        let l = this.lid;
        if (T + this.ph > this.blinkAt) { l = 1.45; if (T + this.ph > this.blinkAt + .16) this.blinkAt = T + this.ph + 1.4 + ((this.ph * 7.3 + T) % 3.4); }
        if (this.scare) l = -.75;
        this.lidNow = lerp(this.lidNow, l, .75);
        b.lidL.rotation.x = this.lidNow; b.lidR.rotation.x = rec.wink ? 1.35 : this.lidNow + (rec.lidOdd || 0);
      }
      if (b.browL && b.browL.userData.rest) {
        const u = (this.scare ? .035 : 0) + this.mood * .012, a = -this.mood * .35 + (this.scare ? .35 : 0) + (rec.browA || 0);
        b.browL.position.y = b.browL.userData.rest.y + u; b.browR.position.y = b.browR.userData.rest.y + u;
        b.browL.rotation.z = a; b.browR.rotation.z = -a;
      }
      if (b.mouth && !this.sp.ownMouth) {
        const o = this.talk > 0 ? .35 + .75 * Math.abs(sin(T * 21 + this.ph) * cos(T * 8.7)) : this.scare ? 1.15 : this.rest;
        LC.setMouth(b.mouth, b.lips, o, this.scare ? .85 : 1);
      }
      if (this.built.after) this.built.after(b, t, this);
      if (this.peak) this.cling();
    }
    dispose() { if (this.peak) for (const o of this.peak.all) o.geometry.dispose(); if (this.root.parent) this.root.parent.remove(this.root); this.mesh.geometry.dispose(); this.mesh.skeleton.dispose(); }
  }
  LC.Person = Person;
  LC.buildHuman = buildHuman;
})();
