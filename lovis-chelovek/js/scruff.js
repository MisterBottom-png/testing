/* Как человек висит на крючке. Крючок не лезет ему в голову, а держит то, за что и правда удобно схватить.
   Шапку, длинные волосы, пучок и парик — за середину: макушка тянется, как тесто. Повязку и обруч — за резинку. Рюкзак — за петлю.
   Ничего такого нет — держит одежду сзади. Она задралась: спина и живот голые, видно край трусов. */
(function () {
  'use strict';
  const LC = window.LC, S = LC.S, TAU = LC.TAU, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const { lerp, clamp, sat, smooth } = LC;

  const acc = (rec, n) => { const a = (rec.acc || []).find((q) => q[0] === n); return a && a[1]; };
  /* из чего тянется: пальто, жилет, рубашка */
  function cloth(rec) {
    const c = acc(rec, 'coat') || acc(rec, 'vest'); if (c) return { color: c.fn || c.c, gloss: c.gloss || 0 };
    if (rec.bare) return { color: rec.skin };
    const top = rec.top || '#e9e4d8'; if (typeof top === 'function') return { color: top };
    if (rec.stripe) { const a = LC.rgb(top), b = LC.rgb(rec.stripe), f = rec.stripeF || 17; return { color: (x, y) => (Math.floor(y * f) % 2 ? a : b) }; }
    return { color: top };
  }
  /* шапки, которые можно взять за середину, и их цвет */
  const HATS = {
    panama: (r) => r.hatC, straw: (r, s) => LC.marble('#d9a93f', '#b98328', 9 / s), scarf: (r, s) => r.hatFn || LC.marble(r.hatC, r.hatC2 || LC.shade(r.hatC, .7), 5 / s, .05), cap: (r) => r.hatC, beanie: (r) => r.pomC || '#eee3cd',
    helmet: (r) => r.hatC, uniform: (r) => r.hatC, crown: (r) => r.hatC, top: (r) => r.hatC, ushanka: (r) => r.hatC, veil: () => '#f2ece2', nurse: () => '#f3eee4', chef: () => '#f3eee4', space: () => '#ece8df', air: () => '#4a4038', hair: (r, s) => LC.marble(r.hairC, LC.shade(r.hairC, .72), 7 / s, 0)
  }, SHINE = { helmet: .5, crown: .8, space: .45 };
  HATS.wig = HATS.hair;

  /* Язык пластилина. L — кольца снизу вверх: [высота, глубина по z, полуширина, полутолщина]; n — складок */
  function tongue(sc, L, o) {
    const N = L.length - 1, at = (t, k) => { const x = sat(t) * N, i = Math.min(N - 1, Math.floor(x)), q = x - i, a = L[Math.max(0, i - 1)][k], b = L[i][k], c = L[i + 1][k], d = L[Math.min(N, i + 2)][k]; return b + .5 * q * (c - a + q * (2 * a - 5 * b + 4 * c - d + q * (3 * (b - c) + d - a))); };
    const n = o.n || 9, ph = o.ph || 0, U = 34, V = 26, rings = [], ts = [];
    for (let j = 0; j <= V; j++) {
      const t = j / V, y = at(t, 0), z = at(t, 1), w = Math.max(.008, at(t, 2)), d = Math.max(.008, at(t, 3)), ring = [], fold = (o.fold || .13) * smooth(o.f0 || 0, .35, t) * (1 - .55 * smooth(.8, 1, t));
      for (let i = 0; i < U; i++) { const a = TAU * i / U, k = 1 + fold * (sin(a * n + ph + t * 1.1) * .75 + .35 * sin(a * (n * 2 - 3) + ph * 2 - t)); ring.push([cos(a) * w * k, y, z + sin(a) * d * k]); }
      rings.push(ring); ts.push(t);
    }
    const a = L[0], b = L[N]; sc.add(S.loft(rings.reverse(), [0, b[0] + b[3] * .9, b[1]], [0, a[0], a[1]], ts.reverse()), Object.assign({ lump: .006, freq: 5 }, o));
  }

  /* ------------------------------------------------------------------ */
  /* Сзади: что выпирает и как поверх этого ложится ткань                 */
  /* ------------------------------------------------------------------ */
  /* сетка: в каждой ячейке самая дальняя назад точка. Руки не считаем */
  function rear(P, y0, y1, X) {
    const g = P.mesh.geometry.attributes, q = g.position, J = g.skinIndex, ix = P.rig.index, no = new Set(); for (const n of ['arm', 'fore', 'hand', 'f1', 'f2', 'it']) for (const s of ['L', 'R']) no.add(ix[n + s]);
    const d = .028, cx = Math.ceil(X / d) + 1, nx = cx * 2 + 1, ny = Math.ceil((y1 - y0) / d) + 4, D = new Float32Array(nx * ny).fill(9);
    for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), a = Math.round(x / d) + cx, b = Math.round((y - y0) / d) + 1; if (a < 0 || b < 0 || a >= nx || b >= ny || no.has(J.getX(i))) continue; for (let u = Math.max(0, a - 1); u <= Math.min(nx - 1, a + 1); u++) for (let v = Math.max(0, b - 1); v <= Math.min(ny - 1, b + 1); v++) if (z < D[v * nx + u]) D[v * nx + u] = z; }
    return (x, y) => D[clamp(Math.round((y - y0) / d) + 1, 0, ny - 1) * nx + clamp(Math.round(x / d) + cx, 0, nx - 1)];
  }
  /* натянутая верёвка по точкам [высота, z]: идёт по прямой и гнётся только там, где что-то выпирает назад */
  function taut(pt) {
    const H = []; for (const p of pt) { while (H.length > 1) { const a = H[H.length - 2], b = H[H.length - 1]; if ((b[1] - a[1]) * (p[0] - a[0]) >= (p[1] - a[1]) * (b[0] - a[0])) H.pop(); else break; } H.push(p); }
    return (y) => { let i = 0; while (i < H.length - 2 && y > H[i + 1][0]) i++; const a = H[i], b = H[i + 1]; return lerp(a[1], b[1], sat((y - a[0]) / (b[0] - a[0] || 1))); };
  }
  /* путь снизу вверх по спине и затылку до крючка. x(t) — где идёт, gap — на сколько отстоит от волос */
  function climb(D, x, y0, z0, tip, gap) {
    const pt = [[y0, z0]], K = 30; for (let k = 1; k < K; k++) { const y = lerp(y0, tip[1], k / K), d = D(x(k / K), y); if (d < 8) pt.push([y, d - gap]); } pt.push([tip[1], tip[2]]);
    const f = taut(pt); return (t) => { const y = lerp(y0, tip[1], t), X = x(t); let z = 0, w = 0; for (let k = -2; k <= 2; k++) { const g = Math.exp(-k * k / 2.5); z += f(clamp(y + k * .03, y0, tip[1])) * g; w += g; } const d = D(X, y); return [X, y, d < 8 ? Math.min(z / w, d - gap * .5) : z / w]; };
  }
  /* полотнище: c(u, t) — точка, u от -1 до 1 поперёк, t снизу вверх; th(t) — полутолщина */
  function sheet(sc, c, th, top, o) {
    const n = 22, V = 28, rings = [], ts = [], col = []; for (let i = 0; i <= n; i++) col.push(c(cos(PI * i / n)));
    const fold = (i, t) => { const u = cos(PI * i / n); return Math.pow(.5 + .5 * sin(u * 9.2 + o.ph + t * .8), 1.5) + .35 * Math.pow(.5 + .5 * sin(u * 16 - o.ph * 2), 2) * t; };
    const ring = (t, h, k, dy) => { const L = [], q = col.map((f) => f(t)), m = q[n >> 1]; for (let i = 0; i <= n; i++) L.push([q[i][0] * k, q[i][1] + dy, lerp(m[2], q[i][2], k) - k * sin(PI * i / n) * (h + (h ? lerp(.013, .026, t) * fold(i, t) * smooth(0, .12, t) : 0))]); for (let i = n - 1; i > 0; i--) L.push([q[i][0] * k, q[i][1] + dy, lerp(m[2], q[i][2], k) + k * h * .8 * sin(PI * i / n)]); rings.push(L); ts.push(t); };
    for (let j = -1; j <= V; j++) ring(Math.max(0, j) / V, j < 0 ? 0 : th(Math.max(0, j) / V), 1, 0); const e = top[1] - c(0)(1)[1]; ring(1, th(1), .9, e * .5); ring(1, th(1), .58, e * .86);
    sc.add(S.loft(rings, null, top, ts), Object.assign({ lump: .004, freq: 5 }, o)); return col;
  }

  /* ------------------------------------------------------------------ */
  /* Одежда задралась                                                     */
  /* ------------------------------------------------------------------ */
  /* точка на туловище: a — угол от живота (0) к спине (PI), v — высота от 0 до 1, off — на сколько отступить от тела */
  const onBody = (m, a, v, off) => { const R = m.rx(v) + off, z = cos(a) * R; return [sin(a) * R, m.y(v), z * .82 + (z > 0 ? m.push(v) * Math.min(1, z / (R * .5)) : 0)]; };
  /* толстого подвесили — пузо вытянулось в бочонок и лежит на поясе штанов. Возвращает новые мерки */
  function sag(P) {
    const m = P.m, k = smooth(1.35, 1.8, m.f); if (k < .02) return m; const w0 = m.belt === undefined ? .2 : m.belt;
    const top = m.rx(.28) * .84, keg = (v, c, h, p, q) => Math.pow(Math.max(.02, 1 - Math.pow(Math.abs(v - c) / h, p)), q), rx = (v) => lerp(m.rx(v), v < w0 ? top * lerp(.86, .97, smooth(0, w0, v)) : top * Math.max(.74, keg(v, .36, .36, 2.6, .4)), k * smooth(.72, .56, v)), push = (v) => lerp(m.push(v), lerp(m.push(v) * .35, m.belly * .8 * keg(v, .36, .42, 2.4, .5), smooth(.02, w0 + .06, v)), k * smooth(.75, .5, v)), g = P.mesh.geometry, pos = g.attributes.position, parts = g.userData.parts;
    const fit = (n) => { const c = parts[n]; if (c) for (let i = c[0]; i < c[1]; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), v = m.v(y), q = (rx(v) + .004) / (m.rx(v) + .004), f = z > 0 ? Math.min(1, z / (m.rx(v) * .5)) : 0; pos.setXYZ(i, x * q, y, z > 0 ? (z - m.push(v) * f) * q + push(v) * f : z * q); } };
    fit('torso'); fit('belt'); return Object.assign({}, m, { rx, push, rz: (v) => rx(v) * .82, front: (y, x) => { const v = m.v(y), a = rx(v); return a * .82 * Math.sqrt(Math.max(.05, 1 - Math.pow((x || 0) / a, 2))) + push(v); }, keg: k });
  }
  /* где теперь край: спереди под грудью, сзади под лопатками */
  const hemAt = (a) => lerp(.53, .8, smooth(1, 3, Math.abs(a)));
  const PANTS = [['#f3eee2', '#d8303f'], ['#d8303f', '#fff3d8'], ['#3f78c4', '#fff3d8'], ['#e8c23a', '#c8402f'], ['#4f9a5a', '#f6e7b0'], ['#e58fa8', '#fff3d8']];

  /* пиджак сжался в короткую курточку, блёстки и пуговицы уехали вместе с ним */
  function squash(P, r, m) {
    const g = P.mesh.geometry, pos = g.attributes.position, parts = g.userData.parts, c = parts.coat || parts.vest, a = acc(r, 'coat') || acc(r, 'vest'), top = m.neck - .012;
    if (c) {
      const n = 140, hem = parts.coat ? (a.hem === undefined ? .34 : a.hem) : m.y(.16), to = (x, y, z) => { const q = Math.atan2(x, z / .86), v = lerp(m.v(top), hemAt(q) - .015, sat((top - y) / (top - hem))); return [q, v]; };
      for (let i = c[0]; i < Math.min(c[1], c[0] + n * 2); i++) { const [q, v] = to(pos.getX(i), pos.getY(i), pos.getZ(i)), p = onBody(m, q, v, (i < c[0] + n ? .042 : .016) + .02 * smooth(1, .4, (v - .5) * 2)); pos.setXYZ(i, p[0], p[1], p[2]); }
      const d = parts.dots; if (d) { const N = (d[1] - d[0]) / m.dots; for (let s = d[0]; s < d[1]; s += N) { let x = 0, y = 0, z = 0; for (let i = s; i < s + N; i++) { x += pos.getX(i) / N; y += pos.getY(i) / N; z += pos.getZ(i) / N; } const [q, v] = to(x, y, z), off = Math.abs(q) > 1.7 || Math.round((top - y) / .1) % 2, p = off ? [0, m.chest, 0] : onBody(m, q, v, .05); for (let i = s; i < s + N; i++) pos.setXYZ(i, pos.getX(i) + p[0] - x, pos.getY(i) + p[1] - y, pos.getZ(i) + p[2] - z); } }
    }
    const b = parts.buttons; if (b) { const y0 = m.y(m.belt), y1 = m.neck, e = m.y(.53) + .05, N = Math.round((b[1] - b[0]) / (acc(r, 'buttons').n || 4)); for (let s = b[0]; s < b[1]; s += N) { let y = 0; for (let i = s; i < s + N; i++) y += pos.getY(i) / N; const y2 = y1 - (y1 - y) * (y1 - e) / (y1 - y0), dz = m.front(y2) - m.front(y); for (let i = s; i < s + N; i++) { pos.setY(i, pos.getY(i) + y2 - y); pos.setZ(i, pos.getZ(i) + dz); } } }
    /* галстук и пропуск лежат поверх голого живота */
    { const t = parts.tie; if (t) {
      let a = 9, b = -9; for (let i = t[0]; i < t[1]; i++) { const y = pos.getY(i); a = Math.min(a, y); b = Math.max(b, y); }
      const K = 30, pt = [], lo = new Array(K + 1).fill(9), hi = new Array(K + 1).fill(-9), at = (y) => clamp((y - a) / (b - a) * K, 0, K); for (let i = t[0]; i < t[1]; i++) { const k = at(pos.getY(i)), z = pos.getZ(i); for (let e = Math.max(0, Math.floor(k) - 1); e <= Math.min(K, Math.ceil(k) + 1); e++) { lo[e] = Math.min(lo[e], z); hi[e] = Math.max(hi[e], z); } }
      for (let i = 0; i <= K; i++) { const y = lerp(a, b, i / K); pt.push([y, -m.front(y, 0) - lerp(.042, .02, smooth(.5, .66, m.v(y)))]); } const F = taut(pt), mid = (y) => { const k = at(y), e = Math.min(K - 1, Math.floor(k)), c = (q) => (lo[q] > hi[q] ? 0 : (lo[q] + hi[q]) / 2); return lerp(c(e), c(e + 1), k - e); };
      for (let i = t[0]; i < t[1]; i++) { const y = pos.getY(i), x = pos.getX(i); pos.setZ(i, (pos.getZ(i) - mid(y)) - F(y) + (m.front(y, x) - m.front(y, 0)) * .6); }
    } }
    for (const n of ['badge', 'tag']) { const t = parts[n]; if (!t) continue; let lo = .02; for (let i = t[0]; i < t[1]; i++) { const y = pos.getY(i); if (m.v(y) < .58) lo = Math.min(lo, pos.getZ(i) - P.m.front(y, pos.getX(i))); } const up = .017 + (m.keg ? 0 : clamp((m.f - 1.15) * .1, 0, .03)) - Math.min(0, lo); for (let i = t[0]; i < t[1]; i++) { const x = pos.getX(i), y = pos.getY(i), v = m.v(y); pos.setZ(i, pos.getZ(i) + (m.front(y, x) - P.m.front(y, x)) + smooth(.62, .53, v) * up); } }
    { const ix = P.rig.index, J = g.attributes.skinIndex, W = g.attributes.skinWeight; for (const n of ['coat', 'vest', 'dots', 'buttons', 'tie']) { const t = parts[n]; if (t) for (let i = t[0]; i < t[1]; i++) { const w = smooth(m.hip + .06, m.chest + .06, pos.getY(i)); J.setXYZW(i, ix.hips, ix.chest, 0, 0); W.setXYZW(i, 1 - w, w, 0, 0); } } J.needsUpdate = W.needsUpdate = true; }
    pos.needsUpdate = true; g.computeVertexNormals();
  }

  /* голая спина и живот, резинка трусов и скатанный край рубашки спереди. E — где начинается ткань на спине */
  function bare(P, r, E, m) {
    const ix = P.rig.index, sc = new LC.Sculpt(5 + P.info.seed % 60, { skinned: true, lump: .003 }), rng = sc.rng, belt = m.belt, U = 32, V = 10, rings = [], ts = [], bone = (x, y) => [ix.hips, ix.chest, smooth(m.hip + .06, m.chest + .06, y)], ang = (x) => PI - Math.asin(clamp(x / m.rx(.6), -1, 1)), fat = m.keg ? 0 : clamp((m.f - 1.15) * .1, 0, .03);
    for (let j = 0; j <= V; j++) { const t = j / V, ring = []; for (let i = 0; i < U; i++) { const a = TAU * i / U, q = a > PI ? a - TAU : a, v = lerp(belt - .02, hemAt(q) + .015, t), b = PI - Math.abs(q), x = b * m.rx(v); ring.push(onBody(m, a, v, .016 + fat * Math.exp(-Math.pow((v - .37) / .13, 2)) - .013 * Math.exp(-x * x / .0011) + (b < 1.2 ? .013 * Math.exp(-Math.pow((x - .1) / .05, 2) - Math.pow((v - .63) / .07, 2)) : 0))); } rings.push(ring); ts.push(t); }
    const skin = r.skin, dark = LC.mix(skin, '#7a2f22', .62), under = LC.rgb(skin), g = P.mesh.geometry, tr = g.userData.parts.torso, at0 = g.attributes; if (tr) { for (let i = tr[0]; i < tr[1]; i++) { const x = at0.position.getX(i), z = at0.position.getZ(i), h = m.v(at0.position.getY(i)); if (h > belt - .01 && h < hemAt(Math.atan2(x, z)) + .02) at0.color.setXYZ(i, under[0], under[1], under[2]); } at0.color.needsUpdate = true; }
    sc.add(S.loft(rings, null, null, ts), { bone, color: (x, y, z, t) => LC.mix(skin, dark, sat((z < 0 ? .9 : .5) * smooth(.84, 1, t) + .5 * smooth(.16, .04, t) + (z < -.05 ? .3 * Math.exp(-x * x / .0009) * smooth(1, .8, t) : 0))) });
    const yn = lerp(belt, .53, .55), at = onBody(m, 0, yn, .018 + fat * .9); sc.add(S.ball(9, 6), { at, scale: [.015, .021, .012], color: LC.mix(skin, '#6a2a20', .55), lump: 0, bone });
    for (let i = 0; i < 3; i++) { const p = onBody(m, PI + rng.range(.25, .95) * (i % 2 ? 1 : -1), rng.range(belt + .13, .6), .017 + fat * .6); sc.add(S.ball(6, 5), { at: p, scale: rng.range(.007, .012), color: LC.mix(skin, '#3a170f', .7), lump: 0, bone, noAO: true }); }
    {
      const pc = PANTS[P.info.seed % PANTS.length], v = belt + (acc(r, 'skirt') ? .075 : .045), R = m.rx(v) + .018, ln = []; for (let i = 0; i <= 26; i++) ln.push(onBody(m, TAU * i / 26, v, .016)); sc.add(S.tube(ln, .026, { radial: 8, segs: 40, flat: .8, up: [0, 0, 1], cap: 0 }), { color: pc[0], bone, lump: .002 });
      const n = Math.round(TAU * R / .125); for (let i = 0; i < n; i++) { const p = onBody(m, TAU * (i + .5) / n + rng.range(-.05, .05), v, .036); sc.add(S.ball(7, 5), { at: [p[0], p[1] + rng.range(-.008, .008), p[2]], scale: .0165, color: pc[1], lump: 0, bone }); }
    }
    /* край спереди: у рубашки до самой спины, под пиджаком только в вырезе */
    const c = acc(r, 'coat') || acc(r, 'vest'), A = c ? (c.gap || .4) / 2 + .3 : ang(E) + .06, ln = []; for (let i = 0; i <= 18; i++) { const a = lerp(-A, A, i / 18); ln.push(onBody(m, a, hemAt(a), .012 - (c ? .055 * smooth(A - .34, A - .06, Math.abs(a)) : 0))); }
    sc.add(S.tube(ln, .02, { radial: 7, segs: 34 }), { color: cloth(Object.assign({}, r, { acc: [] })).color, bone, lump: .004 }); return sc;
  }

  /* ------------------------------------------------------------------ */
  /* Кто за что держится. Возвращает лепку, кончик и к каким костям она привязана */
  /* ------------------------------------------------------------------ */
  function build(P, wire) {
    const rec = P.rec, own = P.built.scruff, look = own && own.rec || rec, m = P.m, sc = new LC.Sculpt(77 + (P.info.seed % 91), { skinned: true, lump: .006 }), r = clamp(wire, .02, .09), T = r * 1.25 + .026, g = P.mesh.geometry, parts = g.userData.parts || {}, q = g.attributes.position, ph = P.info.seed % 6, hs = m.hs, headB = own && own.head || 'head';
    if (own && own.make) { const g = own.make(sc, r, P); return Object.assign(g, { kind: 'own', bones: [g.bone] }); }
    /* кончик: крючок проткнул его чуть ниже верха. Чем выше точка, тем сильнее она едет за крючком */
    const pull = (y0, y1) => (x, y) => [0, 1, sat((y - y0) / (y1 - y0))], end = (L, tip, o) => { const y0 = L[0][0]; L.push([tip[1], tip[2], T, T * .8], [tip[1] + r + .022, tip[2], T * .82, T * .62]); tongue(sc, L, Object.assign({ ph, bone: pull(y0, tip[1]) }, o)); };
    const move = (n, fn) => { const c = parts[n]; if (c) { for (let i = c[0]; i < c[1]; i++) fn(i, c); q.needsUpdate = true; } };
    if (own && own.path) { const L = own.path(T), tip = own.tip.slice(), base = [0, L[0][0], L[0][1]]; end(L, tip, { color: own.look.color, gloss: own.look.gloss, n: own.n || 9, fold: own.fold, f0: own.f0 }); return { kind: 'own', sc, tip, base, bones: [own.bone] }; }
    const hat = look.wig ? 'wig' : /^(headband|hoop)$/.test(look.hat) ? 'loop' : !look.skin ? 'air' : HATS[look.hat] ? look.hat : /^(long|bun)/.test(look.hair) ? 'hair' : '';
    if (!hat) move('pony', (i) => q.setXYZ(i, 0, m.headY + .1, -.1 * hs));   /* хвостик спрятан под рубашкой, а то топорщит её */
    /* макушка вместе с волосами */
    let Y = m.neck + .1; for (let i = 0; i < q.count; i++) { const y = q.getY(i); if (y > Y && Math.abs(q.getX(i)) < .2 * hs && Math.abs(q.getZ(i)) < .24 * hs) Y = y; }

    /* повязка и обруч: резинка вытянулась вверх, края прижаты к вискам */
    if (hat === 'loop' && parts.hat) {
      const hp = parts.hat, band = look.hat === 'headband', C = look.hatC; let X = 0, Z = 0, y0 = 0, lo = 9; for (let i = hp[0]; i < hp[1]; i++) { X = Math.max(X, Math.abs(q.getX(i))); Z = Math.max(Z, q.getZ(i)); y0 += q.getY(i) / (hp[1] - hp[0]); lo = Math.min(lo, q.getY(i)); }
      const rb = (band ? .041 : .026) * hs, Y0 = band ? y0 : lo + .03 * hs, zs = -.02 * hs, tip = [0, Y + .22 * hs + r, -.05 * hs], K = 16, side = new Array(K + 1).fill(0), yk = (k) => lerp(Y0, tip[1], k / K);
      for (let i = 0; i < q.count; i++) { if (i >= hp[0] && i < hp[1]) continue; const y = q.getY(i), x = Math.abs(q.getX(i)); if (y < Y0 || y > tip[1] || Math.abs(q.getZ(i) - zs) > .09 * hs || x > .6 * hs) continue; const k = Math.round((y - Y0) / (tip[1] - Y0) * K); for (let a = Math.max(0, k - 1); a <= Math.min(K, k + 1); a++) if (x > side[a]) side[a] = x; }
      const ends = tip[1] - .1 * hs, f = taut([[Y0, -(X - rb * .4)]].concat(side.map((x, k) => [yk(k), -x]).slice(1).filter((p) => p[1] < 0 && p[0] < ends), [[ends, -.012]])), up = []; for (let k = 0; k <= 10; k++) { const y = lerp(Y0 + (band ? .06 * hs : 0), ends, k / 10); up.push([-f(y) + rb * .75, y, lerp(zs, tip[2], k / 10)]); }
      const L = up.slice().reverse().map((p) => [-p[0], p[1], p[2]]), F = []; if (band) for (let i = 1; i < 12; i++) { const a = PI - PI * i / 12, z = sin(a) * (Z - rb); F.push([cos(a) * (X - rb), Y0 + .12 * z + .02 * hs * (1 - sin(a)), z - .01]); }
      const y9 = Y0 + .16 * hs, bone = pull(y9, tip[1]), thin = (y) => lerp(rb, rb * .62, smooth(y9, ends, y));
      if (band) { const all = L.concat(F, up), n = all.length - 1; sc.add(S.tube(all, (t) => { const x = t * n, i = Math.min(n - 1, Math.floor(x)); return thin(lerp(all[i][1], all[i + 1][1], x - i)); }, { radial: 9, segs: 74 }), { color: C, bone, lump: .003 }); }
      else for (const s of [L, up.slice().reverse()]) sc.add(S.tube(s, (t) => thin(lerp(ends, Y0, t)), { radial: 9, segs: 24 }), { color: C, bone, gloss: .5, lump: .002 });
      if (!band) for (const s of [1, -1]) { const p = up[5], a = up[4], b = up[6], dx = b[1] - a[1], dy = a[0] - b[0], l = Math.hypot(dx, dy); LC.catEar(sc, [s * p[0], p[1], p[2]], [s * dx / l, dy / l], hs, C, { bone }); }
      end([[ends - .05 * hs, tip[2], .035 * hs, rb * .8], [ends, tip[2], .05 * hs + rb * .3, rb * .95], [lerp(ends, tip[1], .55), tip[2], lerp(.05 * hs, T, .6), T * .85]], tip, { color: C, gloss: band ? 0 : .5, n: 7, fold: .16, bone });
      move('hat', (i) => q.setXYZ(i, 0, m.headY, 0)); { const y = Y0 + .2 * hs; m.brim = [-f(y) + rb, y]; } return { kind: 'hat', sc, tip, base: [0, y9, zs], bones: [headB] };
    }

    /* за шапку, за волосы, за парик: середина макушки вытянулась */
    const hp = hat === 'hair' || hat === 'wig' ? parts.hair : parts.hat;
    if (hat && hp) {
      if (hat === 'wig') { move('hair', (i) => { q.setY(i, q.getY(i) + .13 * hs); q.setZ(i, q.getZ(i) - .02 * hs); }); m.brim = [.36 * hs, m.headY + .26 * hs]; }
      let Y = -9, x0 = 0, z0 = 0, n = 0, R = 0, k = 0; for (let i = hp[0]; i < hp[1]; i++) Y = Math.max(Y, q.getY(i));
      if (hat === 'crown') Y -= .2 * hs; if (hat === 'helmet') Y -= .03 * hs;
      for (let i = hp[0]; i < hp[1]; i++) if (Math.abs(q.getY(i) - Y) < .04 * hs) { x0 += q.getX(i); z0 += q.getZ(i); n++; } x0 /= n || 1; z0 /= n || 1; if (/^(crown|helmet|wig)$/.test(hat)) { x0 = 0; z0 = -.05 * hs; }
      for (let i = hp[0]; i < hp[1]; i++) if (Math.abs(q.getY(i) - (Y - .09 * hs)) < .04 * hs) { R += Math.hypot(q.getX(i) - x0, q.getZ(i) - z0); k++; } R = clamp((k ? R / k : .2 * hs) * 1.02, .07 * hs, .215 * hs);
      const tip = [x0, Y + .25 * hs + r, z0 * .7], C = HATS[hat](look, hs), L = [[Y - .13 * hs, z0, R, R], [Y - .035 * hs, z0, R * .92, R * .92], [Y + .035 * hs, z0, R * .62, R * .62], [Y + .11 * hs, z0 * .9, R * .32 + T * .35, R * .32 + T * .35], [Y + .18 * hs, z0 * .8, T * 1.02, T]];
      end(L, tip, { color: C, gloss: SHINE[hat] || 0, n: 10, fold: .15, f0: .12, at: [x0, 0, 0] });
      /* у парика тянутся и кудри */
      if (hat === 'wig') for (let i = 0; i < 13; i++) { const t = (i + .5) / 13, y = lerp(Y - .09 * hs, tip[1] - .05 * hs, t), a = i * 2.4, w = lerp(R * .95, T * .8, Math.pow(t, .55)); sc.add(S.ball(8, 6), { at: [x0 + cos(a) * w, y, lerp(z0, tip[2], t) + sin(a) * w], scale: lerp(.085, .036, t) * hs, color: C, lump: .01, bone: pull(Y - .13 * hs, tip[1]) }); }
      return { kind: 'hat', sc, tip, base: [x0, Y - .13 * hs, z0], bones: [headB] };
    }

    /* сзади. Низ держится за спину, середина едет за головой, верх за крючком */
    const tip = [0, Y + .2, -.12 * hs], y1 = m.neck - .05, y2 = m.headY - .1 * hs, y3 = m.headY + .2 * hs, bone = (x, y) => (y < y2 ? [0, 1, smooth(y1, y2, y)] : [1, 2, sat((y - y3) / (tip[1] - y3))]), top = [0, tip[1] + r + .03 + T * .3, tip[2]], out = { kind: 'cloth', sc, tip, base: [0, y3, tip[2]], bones: ['chest', headB] };

    /* рюкзак держат за петлю. Он приподнялся, лямки натянулись */
    const bag = acc(look, 'backpack'); if (bag && parts.backpack) {
      const c = parts.backpack, C = bag.c3 || LC.shade(LC.rgb(bag.c || '#3f6b4e'), .65); let yb = -9, zb = 0, n = 0; move('backpack', (i) => { if (q.getZ(i) < -.12) { q.setY(i, q.getY(i) + .06); q.setZ(i, q.getZ(i) - .02); } }); for (let i = c[0]; i < c[1]; i++) if (q.getZ(i) < -.2) yb = Math.max(yb, q.getY(i)); for (let i = c[0]; i < c[1]; i++) if (q.getY(i) > yb - .03 && q.getZ(i) < -.2) { zb += q.getZ(i); n++; } zb /= n || 1;
      const D = rear(P, yb - .02, tip[1], .12); for (const s of [1, -1]) { const f = climb(D, (t) => s * lerp(.06, .016, Math.pow(t, .8)), yb - .03, zb, tip, .034), L = []; for (let i = 0; i <= 16; i++) L.push(f(i / 16)); sc.add(S.tube(L, (t) => lerp(.024, .02, t), { radial: 8, segs: 34, flat: .75, up: [0, 0, 1] }), { color: C, bone, lump: .002 }); }
      sc.add(S.tube([[-.075, yb - .012, zb], [0, yb + .004, zb], [.075, yb - .012, zb]], .026, { radial: 8, segs: 8 }), { color: C, bone, lump: .002 }); g.computeVertexNormals();
      end([[tip[1] - .13 * hs, tip[2] - .02, .045, .034], [tip[1] - .07 * hs, tip[2] - .008, T * .95, T * .75]], tip, { color: C, n: 6, fold: .14, bone }); return out;
    }

    /* за одежду */
    const mm = sag(P); squash(P, look, mm); const c = acc(look, 'coat') || acc(look, 'vest'), C = cloth(look), R = mm.rx(.7), Wb = Math.min(R * .84, .25), off = c ? .07 : .03, W = (t) => lerp(Wb, T * 1.02, Math.pow(t, .74)), yb = (x) => m.y(hemAt(PI - Math.asin(clamp(x / R, -1, 1)))), D0 = rear(P, m.y(.55), tip[1], .34), D = (x, y) => { const d = D0(x, y); return Math.abs(x) > .11 && Math.abs(y - m.sh) < .085 ? Math.min(d, -.075) : d; };
    const col = (u) => { const x = u * Wb, y = yb(x); return climb(D, (t) => u * W(t), y, -.82 * Math.sqrt(R * R - x * x) - off, tip, .03); };
    sheet(sc, col, (t) => lerp(.017, T * .72, Math.pow(t, 1.4)), top, { color: C.color, gloss: C.gloss || 0, bone, ph });
    const E = []; for (let i = 0; i <= 14; i++) { const p = col(lerp(-1, 1, i / 14))(0); E.push([p[0], p[1], p[2] - .004]); } sc.add(S.tube(E, .023, { radial: 8, segs: 28 }), { color: C.color, gloss: C.gloss || 0, bone, lump: .004 });
    if (c && c.dots) for (let j = 0; j < 8; j++) { const t = .07 + j * .105, n = Math.max(1, Math.round(W(t) * 2 / .115)); for (let i = 0; i < n; i++) { const p = col(((i + .5 + (j % 2 ? .25 : -.25)) / n * 2 - 1) * .86)(t); sc.add(S.ball(6, 4), { at: [p[0], p[1], p[2] - lerp(.024, T * .9, Math.pow(t, 1.4))], scale: .023 * (1 - .4 * t), color: c.dots, gloss: .8, bone, lump: 0, noAO: true }); } }
    out.more = [bare(P, look, Wb, mm)]; return out;
  }

  const Per = LC.Person.prototype, v = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion();
  const restOf = (b) => { const q = [0, 0, 0]; for (let o = b; o && o.isBone; o = o.parent) { q[0] += o.userData.rest.x; q[1] += o.userData.rest.y; q[2] += o.userData.rest.z; } return q; };
  /* подвесить на крючок толщиной w (в мире сцены) или снять: hang(0). Снятый выглядит как раньше: одежда опустилась */
  Per.hang = function (w) {
    const q = this.peak, geo = this.mesh.geometry, at = geo.attributes; if (q) { for (const o of q.all) { this.mesh.remove(o); o.geometry.dispose(); } q.skel.dispose(); q.top.removeFromParent(); at.position.array.set(q.bak[0]); at.normal.array.set(q.bak[1]); at.color.array.set(q.bak[2]); at.skinIndex.array.set(q.bak[3]); at.skinWeight.array.set(q.bak[4]); at.skinIndex.needsUpdate = at.skinWeight.needsUpdate = true; at.position.needsUpdate = at.normal.needsUpdate = at.color.needsUpdate = true; this.peak = null; }
    this.hung = ''; this.stretch = 0; if (!w) return this;
    const bak = [at.position.array.slice(), at.normal.array.slice(), at.color.array.slice(), at.skinIndex.array.slice(), at.skinWeight.array.slice()], g = build(this, w / this.k), sk = this.mesh.skeleton, ix = this.rig.index, bones = g.bones.map((n) => this.b[n]), all = [], e = restOf(bones[0]), rel = [g.tip[0] - e[0], g.tip[1] - e[1], g.tip[2] - e[2]], top = new THREE.Bone(); top.position.set(rel[0], rel[1], rel[2]); bones[0].add(top); at.normal.needsUpdate = true;
    const skel = new THREE.Skeleton(bones.concat([top]), bones.map((b) => sk.boneInverses[ix[b.name]].clone()).concat([new THREE.Matrix4().makeTranslation(-g.tip[0], -g.tip[1], -g.tip[2])]));
    const wear = (sc, s) => { const o = new THREE.SkinnedMesh(sc.geometry({ cell: .05, ao: .4 }), this.mesh.material); o.bind(s, this.mesh.bindMatrix); o.boundingSphere = this.mesh.boundingSphere; o.frustumCulled = false; o.castShadow = this.mesh.castShadow; o.receiveShadow = this.mesh.receiveShadow; this.mesh.add(o); all.push(o); };
    wear(g.sc, skel); for (const sc of g.more || []) wear(sc, sk);
    this.hung = g.kind; if (g.kind === 'cloth' && !this.built.anim) this.stretch = .03 + .2 * smooth(1.2, 1.75, this.m.f); this.peak = { all, bak, skel, top, rel, bone: bones[0], tip: g.tip, base: g.base, T: g.tip[1] - g.base[1], hard: g.hard, s: 1 }; this.peakH = (g.tip[1] - this.height) * this.k; return this.cling();
  };
  /* сорвался или отпустили: тело остаётся где было, а держать его больше не за что */
  Per.drop = function () { return this.peak ? this.keep(() => this.hang(0).pivot(this.hook)) : this; };
  /* поменять, за что держим, а тело чтоб не сдвинулось */
  Per.keep = function (fn) { const p = this.mesh.position.clone(); fn(); this.root.position.add(p.sub(this.mesh.position).applyQuaternion(this.tilt.quaternion).applyQuaternion(this.root.quaternion)); return this; };
  /* кончик всегда ровно на крючке, тело качается под ним. s — насколько растянуто */
  Per.cling = function () {
    const q = this.peak; if (!q) return this; const s = q.s, x = 1 / Math.sqrt(Math.max(.3, s)), o = q.top; o.position.set(q.rel[0], q.rel[1] + (s - 1) * q.T, q.rel[2]); o.scale.set(x, 1, x); v.copy(o.position); Q.identity();
    for (let e = q.bone; e && e.isBone; e = e.parent) { e.updateMatrix(); v.applyMatrix4(e.matrix); Q.premultiply(e.quaternion); } o.quaternion.copy(Q).invert(); this.mesh.position.copy(v).multiplyScalar(-this.k); return this;
  };

  /* свободная рука держится за край шапки или за резинку. grip: 1 — вцепилась, 0 — сорвалась */
  const W = new THREE.Vector3(), E = new THREE.Vector3();
  Per.gripHat = function (T) {
    const b = this.b, m = this.m, held = m && m.held, g = this.grip === undefined ? 1 : this.grip; this.hold = null; if (!held || !b.foreL) return; for (const n of ['L', 'R']) b['arm' + n].position.copy(b['arm' + n].userData.rest); if (g < .02) return;
    /* где край: самое широкое место чуть выше ушей */
    if (!m.brim) { const q = this.mesh.geometry.attributes.position, J = this.mesh.geometry.attributes.skinIndex, h = this.rig.index.head, hs = m.hs; let w = .3 * hs, y1 = m.headY + .1 * hs; for (let i = 0; i < q.count; i++) { if (J.getX(i) !== h) continue; const y = q.getY(i), x = Math.abs(q.getX(i)); if (y > m.headY + .06 * hs && y < m.headY + .22 * hs && x > w) { w = x; y1 = y; } } m.brim = [w, y1]; }
    b.neck.updateMatrix(); b.head.updateMatrix(); const rn = restOf(b.head), fat = .03 + (this.rec.armR || 1) * .012 + (this.rec.muscle || 0) * .05; this.hold = {};
    for (const n of ['L', 'R']) {
      if (held[n]) continue; const s = n === 'L' ? 1 : -1, jig = this.pose === 'struggle' ? .03 : .008, arm = b['arm' + n], fore = b['fore' + n], hd = b['hand' + n], l1 = fore.position.length(), l2 = hd.position.length();
      /* точка на шапке и запястье чуть ниже и снаружи: из головы в грудь */
      const y = m.brim[1] + jig * sin(T * 9 + s); E.set(s * (m.brim[0] + .012) - rn[0], y - rn[1], .03 - rn[2]).applyMatrix4(b.head.matrix).applyMatrix4(b.neck.matrix); W.copy(E); W.x += s * fat; W.y -= .115;
      A.copy(W).sub(arm.position); const far = sat((A.length() - l1 - l2) / .09); if (far > 0) { arm.position.y += .055 * far * g; arm.position.x -= s * .012 * far * g; A.copy(W).sub(arm.position); } const d = clamp(A.length(), .06, (l1 + l2) * .995); A.normalize(); W.copy(A).multiplyScalar(d).add(arm.position);
      /* локоть в сторону */
      const c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), h = Math.sqrt(1 - c * c); B.set(s, -.15, .3); B.addScaledVector(A, -B.dot(A)).normalize(); const e = B.multiplyScalar(h * l1).addScaledVector(A, c * l1);
      Q.setFromUnitVectors(v.copy(fore.position).normalize(), e.clone().normalize()); A.multiplyScalar(d).sub(e).normalize(); Q2.setFromUnitVectors(v.copy(hd.position).normalize(), A); Q2.premultiply(Q.clone().invert()); arm.quaternion.slerp(Q, g); fore.quaternion.slerp(Q2, g);
      /* пальцы тянутся к краю, ладонь к голове */
      E.sub(W).normalize(); this.hold[n] = [E.x * s, E.y, E.z, lerp(.55, .12, far)];
    }
  };

  /* повисшее тело: руки в стороны и вниз, ноги болтаются, носки смотрят в пол */
  const R = (b, x, y, z) => { if (b) b.rotation.set(x, y || 0, z || 0); };
  LC.POSE_HUNG = {
    dangle(b, t, k) {
      k = k === undefined ? .4 : k; const w = t * 6.4; R(b.hips, -.05 + .06 * sin(t * 1.4), .06 * sin(t * .9), .05 * sin(t * 1.1)); R(b.chest, .06, 0, .03 * sin(t * 1.3));
      R(b.armL, -.2 - .4 * k * sin(w), 0, 1.02 + .25 * k * sin(w * .8)); R(b.armR, -.2 + .4 * k * sin(w), 0, -1.02 - .25 * k * sin(w * .8 + 1)); R(b.foreL, -.3 - .3 * k * sin(w + 1), 0, -.72 + .3 * k * sin(w * .7)); R(b.foreR, -.3 + .3 * k * sin(w + 1), 0, .72 + .3 * k * sin(w * .7 + 2));
      R(b.legL, -.12 + .75 * k * sin(w * .9), 0, .07); R(b.legR, -.12 - .75 * k * sin(w * .9), 0, -.07); R(b.shinL, .4 + .5 * k * sin(w * .9 + 1), 0, 0); R(b.shinR, .4 - .5 * k * sin(w * .9 + 1), 0, 0); R(b.footL, .5, 0, 0); R(b.footR, .5, 0, 0); R(b.head, .1 + .04 * sin(t * 2), .14 * sin(t * .7), .07 * sin(t * 1.6));
    },
    struggle(b, t) {
      const w = t * 14; R(b.hips, .12 * sin(w * .5), .16 * sin(w * .4), .14 * sin(w * .45)); R(b.chest, .06, .16 * sin(w * .5), 0);
      R(b.armL, -.5 + .9 * sin(w), 0, 1.25 + .4 * sin(w * .7)); R(b.armR, -.5 - .9 * sin(w), 0, -1.25 - .4 * sin(w * .7 + 1)); R(b.foreL, -.5 + .4 * sin(w + 1), 0, -.35); R(b.foreR, -.5 - .4 * sin(w + 1), 0, .35);
      R(b.legL, -.25 + .85 * sin(w * .9), 0, .12); R(b.legR, -.25 - .85 * sin(w * .9), 0, -.12); R(b.shinL, .75 + .55 * sin(w), 0, 0); R(b.shinR, .75 - .55 * sin(w), 0, 0); R(b.footL, .4, 0, 0); R(b.footR, .4, 0, 0); R(b.head, .02, .28 * sin(w * .6), .1 * sin(w));
    }
  };
})();
