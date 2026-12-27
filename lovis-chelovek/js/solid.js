/* Твёрдое не проходит сквозь твёрдое. Рука ложится на живот, корзина стукается об руку и о бок, лист бумаги не режет лицо,
   нога не лезет в другую ногу. Туловище, голова и сумка — стопки овалов, руки и ноги — колбаски, вещи — россыпь точек.
   Всё это меряем прямо по лепке, поэтому шуба, рюкзак и надувной круг учтены сами. Считаем в координатах куклы. */
(function () {
  'use strict';
  const LC = window.LC, { clamp, lerp } = LC, V = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), Qt = () => new THREE.Quaternion();
  const H = .07, SIDES = ['L', 'R'], OTHER = { L: 'R', R: 'L' };

  /* ------------------------------ стопка овалов вдоль кости ------------------------------ */
  class Stack {
    constructor(bone) { this.bone = bone; this.M = []; this.up = this.down = true; this.pad = 0; }
    put(y, x, z) { const i = Math.floor(y / H) + 60; let c = this.M[i]; if (!c) this.M[i] = c = [0, -9, 9]; x = Math.abs(x); if (x > c[0]) c[0] = x; if (z > c[1]) c[1] = z; if (z < c[2]) c[2] = z; }
    /* ребро: оно проходит и через те слои, где нет ни одной точки */
    edge(a, b) { const n = Math.min(12, Math.floor(Math.abs(a[1] - b[1]) / H)); for (let k = 1; k <= n; k++) { const t = k / (n + 1); this.put(lerp(a[1], b[1], t), lerp(a[0], b[0], t), lerp(a[2], b[2], t)); } }
    close() {
      const K = Object.keys(this.M).map(Number); if (!K.length) return null; const a = Math.min(...K), z = Math.max(...K), n = this.n = z - a + 1; this.A = new Float32Array(n); this.C = new Float32Array(n); this.Z = new Float32Array(n); let q = this.M[a];
      for (let i = 0; i < n; i++) { q = this.M[a + i] || q; this.A[i] = q[0]; this.C[i] = Math.max(.01, (q[1] - q[2]) / 2); this.Z[i] = (q[1] + q[2]) / 2; } this.lo = (a - 60) * H; this.hi = (z - 59) * H; this.M = null; return this;
    }
    /* p — точка в координатах кости, r — её радиус. Внутри: ответ — глубина, а в out — куда вытолкнуть */
    hit(p, r, out) {
      const lo = this.lo - (this.down ? 0 : this.pad), hi = this.hi + (this.up ? 0 : this.pad), y = p.y; if (y - r >= hi || y + r <= lo) return 0;
      const u = clamp((y - this.lo) / H - .5, 0, this.n - 1), i = Math.floor(u), j = Math.min(this.n - 1, i + 1), t = u - i, a = lerp(this.A[i], this.A[j], t) + r, c = lerp(this.C[i], this.C[j], t) + r, x = p.x, z = p.z - lerp(this.Z[i], this.Z[j], t), q2 = x * x / (a * a) + z * z / (c * c); if (q2 >= 1) return 0;
      const q = Math.sqrt(q2), gx = x / (a * a), gz = z / (c * c), g = Math.hypot(gx, gz); let d, nx, nz; if (q > .06) { d = (1 - q) * q / g; nx = gx / g; nz = gz / g; } else { d = Math.min(a, c); nx = a < c ? (x < 0 ? -1 : 1) : 0; nz = a < c ? 0 : 1; }
      if (this.up && hi + r - y < d) { d = hi + r - y; out.set(0, d, 0); } else if (this.down && y - lo + r < d) { d = y - lo + r; out.set(0, -d, 0); } else out.set(nx * d, 0, nz * d); return d;
    }
  }

  /* ------------------------------ обмерить куклу ------------------------------ */
  const restOf = (b) => { let x = 0, y = 0, z = 0; for (let o = b; o && o.isBone; o = o.parent) { x += o.userData.rest.x; y += o.userData.rest.y; z += o.userData.rest.z; } return [x, y, z]; };
  const THIN = { lamp: 1, duck: 1, tie: 1, badge: 1, tag: 1 }, LOOSE = { skirt: 1, coat: 1, vest: 1, apron: 1, veil: 1 };
  /* n точек, раскиданных по поверхности как можно дальше друг от друга */
  function spread(pos, idx, from, to, n, o) {
    const T = []; let sum = 0; const g = (i) => [pos.getX(i) - o[0], pos.getY(i) - o[1], pos.getZ(i) - o[2]]; for (let q = 0; q < idx.length; q += 3) { const i = idx[q]; if (i < from || i >= to) continue; const a = g(i), b = g(idx[q + 1]), c = g(idx[q + 2]), u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], s = Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]); if (s > 1e-9) { sum += s; T.push([sum, a, u, v]); } }
    if (!T.length) return []; const R = new LC.Rng(9), L = []; for (let k = 0; k < 220; k++) { const w = R.range(0, sum); let lo = 0, hi = T.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (T[m][0] < w) lo = m + 1; else hi = m; } let a = R.range(0, 1), b = R.range(0, 1); if (a + b > 1) { a = 1 - a; b = 1 - b; } const [, p, u, v] = T[lo]; L.push([p[0] + u[0] * a + v[0] * b, p[1] + u[1] * a + v[1] * b, p[2] + u[2] * a + v[2] * b]); }
    const out = [], D = L.map(() => 9); let k = 0; for (let i = 0; i < n; i++) { const p = L[k]; out.push(V(p[0], p[1], p[2])); let far = -1, nk = 0; for (let j = 0; j < L.length; j++) { const q = L[j], d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2; if (d < D[j]) D[j] = d; if (D[j] > far) { far = D[j]; nk = j; } } k = nk; if (far < 1e-4) break; } return out;
  }
  const m0 = (P) => P.m.headY - .18 * P.m.hs;
  function measure(P) {
    const b = P.b, geo = P.mesh.geometry, pos = geo.attributes.position, J = geo.attributes.skinIndex, W = geo.attributes.skinWeight, I = geo.index.array, parts = geo.userData.parts || {}, names = P.mesh.skeleton.bones.map((q) => q.name), N = pos.count, S = { r: {}, L: {}, R: {}, heads: [] };
    const stack = (n) => { const s = new Stack(b[n]); s.o = restOf(b[n]); return s; }, hips = stack('hips'), slim = stack('hips'), chest = stack('chest'), chest2 = stack('chest'), heads = {}; for (const n of names) if (/^head\d?$/.test(n)) heads[n] = stack(n);
    /* чья точка: 1 таз, 2 грудь, 3 голова. free — юбка и пальто, ногам они не мешают */
    const cls = new Uint8Array(N), hd = new Array(N), free = new Uint8Array(N), own = {}; for (const n of ['ring', 'backpack']) if (parts[n]) { own[n] = stack(n === 'ring' ? 'hips' : 'chest'); own[n].part = 1; cls.fill(n === 'ring' ? 4 : 5, parts[n][0], parts[n][1]); } for (const n in parts) { if (THIN[n]) cls.fill(9, parts[n][0], parts[n][1]); if (LOOSE[n]) free.fill(1, parts[n][0], parts[n][1]); }
    const sum = {}, add = (n, d) => { const q = sum[n] || (sum[n] = [0, 0]); q[0] += d; q[1]++; }, axis = {}; for (const s of SIDES) for (const [n, to] of [['arm', 'fore'], ['fore', 'hand'], ['leg', 'shin'], ['shin', 'foot']]) if (b[n + s] && b[to + s]) { const a = restOf(b[n + s]), c = restOf(b[to + s]), d = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]) || 1; axis[n + s] = [a, d.map((q) => q / l), l]; }
    /* длинные волосы мягкие: руки лежат поверх них */
    if (parts.hair && b.head) { const y0 = m0(P); for (let i = parts.hair[0]; i < parts.hair[1]; i++) if (pos.getY(i) < y0) cls[i] = 9; }
    const X = [0, 0, 0]; for (let i = 0; i < N; i++) { if (cls[i] > 3) continue; const n = names[W.getY(i) > .5 ? J.getY(i) : J.getX(i)]; if (n === 'hips' || (free[i] && n !== 'chest')) cls[i] = 1; else if (n === 'chest') cls[i] = 2; else if (n === 'neck' || heads[n]) { cls[i] = 3; hd[i] = heads[n] ? n : 'head'; } else if (axis[n]) { const [a, d, l] = axis[n]; X[0] = pos.getX(i) - a[0]; X[1] = pos.getY(i) - a[1]; X[2] = pos.getZ(i) - a[2]; const t = X[0] * d[0] + X[1] * d[1] + X[2] * d[2]; if (t > 0 && t < l) add(n, Math.sqrt(Math.max(0, X[0] * X[0] + X[1] * X[1] + X[2] * X[2] - t * t))); } }
    for (const n in sum) S.r[n] = sum[n][0] / sum[n][1] * 1.06;
    const at = (i, o) => [pos.getX(i) - o[0], pos.getY(i) - o[1], pos.getZ(i) - o[2]];
    for (let q = 0; q < I.length; q += 3) for (let e = 0; e < 3; e++) { const i = I[q + e], c = cls[i]; if (!c || c === 9) continue; const k = I[q + (e + 1) % 3], same = cls[k] === c; if (c === 3) { const s = heads[hd[i]]; if (!s) continue; const p = at(i, s.o); s.put(p[1], p[0], p[2]); if (same && hd[k] === hd[i]) s.edge(p, at(k, s.o)); continue; } for (const s of c === 4 ? [own.ring] : c === 5 ? [own.backpack] : c === 1 ? [hips, slim] : [chest, chest2]) { if ((s === slim || s === chest2) && free[i]) continue; const p = at(i, s.o); s.put(p[1], p[0], p[2]); if (same) s.edge(p, at(k, s.o)); } }
    /* у стыка таза и груди края нет: туда не вытолкнуть */
    const st = (P.stretch || 0) / 2; hips.up = slim.up = chest.down = chest2.down = false; for (const s of [hips, slim, chest, chest2]) s.pad = .05 + st; { const more = Object.values(own).map((s) => s.close()).filter(Boolean); S.body = [hips, chest].map((s) => s.close()).filter(Boolean).concat(more); S.torso = [slim, chest2].map((s) => s.close()).filter(Boolean); S.slim = S.torso.concat(more); } for (const n in heads) { const s = heads[n]; s.down = true; if (s.close()) S.heads.push(s); }
    /* кисти, вещи и сумки */
    for (const n of SIDES) {
      if (!b['hand' + n]) continue; const Q = S[n], it = parts['item' + n], held = P.m.held && P.m.held[n], hang = held && LC.ITEM[held.t].hang; Q.hand = []; let a = N, z = -1; for (let i = 0; i < N; i++) if (names[J.getX(i)] === 'hand' + n && !(it && i >= it[0] && i < it[1])) { if (i < a) a = i; if (i > z) z = i; }
      if (z > a) Q.hand = spread(pos, I, a, it && it[0] > a && it[0] <= z ? it[0] : z + 1, 9, restOf(b['hand' + n]));
      if (it) { const bn = hang ? 'it' + n : 'hand' + n; Q.item = spread(pos, I, it[0], it[1], hang ? 18 : 26, restOf(b[bn])); if (hang) { const s = new Stack(b[bn]), o = restOf(b[bn]); for (let q = 0; q < I.length; q += 3) for (let e = 0; e < 3; e++) { const i = I[q + e]; if (i < it[0] || i >= it[1]) continue; const p = at(i, o); s.put(p[1], p[0], p[2]); s.edge(p, at(I[q + (e + 1) % 3], o)); } Q.bag = s.close(); Q.balloon = held.t === 'balloon'; } }
    }
    return S;
  }

  /* ------------------------------ где сейчас кости ------------------------------ */
  const T = {}, frame = (n) => T[n] || (T[n] = { p: V(), q: Qt(), i: Qt() });
  const v0 = V(), v1 = V(), v2 = V(), v3 = V(), d0 = V(), best = V(), bp = V(), q0 = Qt(), w = V();
  const put = (b) => { const f = frame(b.name), p = b.parent; if (p && p.isBone) { const g = T[p.name]; f.q.copy(g.q).multiply(b.quaternion); f.p.copy(b.position).applyQuaternion(g.q).add(g.p); } else { f.q.copy(b.quaternion); f.p.copy(b.position); } f.i.copy(f.q).invert(); return f; };
  /* повернуть кость b вокруг её начала так, чтобы точка at сдвинулась на d. Ответ — на сколько повернули */
  function turn(b, at, d, k, max) {
    const f = T[b.name]; v1.subVectors(at, f.p); const l2 = v1.lengthSq(); if (l2 < 1e-5) return 0; w.crossVectors(v1, d).multiplyScalar(k / l2); let a = w.length(); if (a < 1e-5) return 0; w.multiplyScalar(1 / a); if (a > max) a = max; q0.setFromAxisAngle(w, a); const p = b.parent, g = p && p.isBone ? T[p.name] : null; f.q.premultiply(q0); if (g) b.quaternion.copy(g.i).multiply(f.q); else b.quaternion.copy(f.q); f.i.copy(f.q).invert(); return a;
  }
  /* точка p (в координатах куклы) против стопки s */
  const inS = (s, p, r) => { const f = T[s.bone.name]; v0.subVectors(p, f.p).applyQuaternion(f.i); const d = s.hit(v0, r, d0); if (d) d0.applyQuaternion(f.q); return d; };
  /* точка против колбаски a–b */
  const inC = (a, b, R, p, r) => { v2.subVectors(b, a); const l = v2.lengthSq(); v3.subVectors(p, a); const t = l ? clamp(v3.dot(v2) / l, 0, 1) : 0; v3.addScaledVector(v2, -t); const d = v3.length(), D = R + r - d; if (D <= 0) return 0; if (d > 1e-4) d0.copy(v3).multiplyScalar(D / d); else d0.set(0, 0, D); return D; };
  let deep = 0; const take = (d, p) => { if (d > deep) { deep = d; best.copy(d0); bp.copy(p); } };
  const pt = V(), pq = V();

  /* ------------------------------ рука, кисть и вещь ------------------------------ */
  const armTo = (b, n) => { put(b['arm' + n]); put(b['fore' + n]); if (b['hand' + n]) put(b['hand' + n]); };
  function armHits(P, S, n) {
    const b = P.b, o = OTHER[n], Q = S[n], ra = (S.r['arm' + n] || .06), rf = (S.r['fore' + n] || .055), A = T['arm' + n].p, E = T['fore' + n].p, W = T['hand' + n].p, hold = P.hold && P.hold[n] && P.grip > .3; deep = 0;
    const all = (p, r, head) => { for (const s of S.body) take(inS(s, p, r), p); if (head) for (const s of S.heads) take(inS(s, p, r), p); };
    const oth = b['fore' + o] && T['fore' + o], arm2 = (p, r) => { if (!oth) return; take(inC(T['arm' + o].p, oth.p, S.r['arm' + o] || .06, p, r) * .6, p); take(inC(oth.p, T['hand' + o].p, S.r['fore' + o] || .055, p, r) * .6, p); };
    const thigh = (p, r) => { for (const s of SIDES) { take(inC(T['leg' + s].p, T['shin' + s].p, S.r['leg' + s] || .09, p, r), p); take(inC(T['shin' + s].p, T['foot' + s].p, S.r['shin' + s] || .08, p, r), p); } };
    pt.lerpVectors(A, E, .85); all(pt, ra * .95, 1); for (const t of [.25, .55, .85]) { pt.lerpVectors(E, W, t); all(pt, rf * .95, 1); arm2(pt, rf); }
    const h = T['hand' + n]; for (const q of Q.hand) { pt.copy(q).applyQuaternion(h.q).add(h.p); all(pt, .006, 0); for (const s of S.heads) take(inS(s, pt, hold ? -.012 : .006), pt); arm2(pt, .01); if (b.legL && P.hung) thigh(pt, .01); }
    if (Q.item && !Q.bag) for (const q of Q.item) { pt.copy(q).applyQuaternion(h.q).add(h.p); all(pt, .012, 1); arm2(pt, .03); if (b.legL && P.hung) thigh(pt, .01); }
    void A; return deep;
  }

  /* ------------------------------ сумка, корзина, шарик ------------------------------ */
  function bagHits(P, S, n) {
    const Q = S[n], o = OTHER[n], f = T['it' + n], b = P.b; deep = 0;
    /* колбаски рук и ног против сумки: толкаем сумку в обратную сторону */
    const limb = (a, c, R, ts) => { for (const t of ts) { pt.lerpVectors(a, c, t); const d = inS(Q.bag, pt, R); if (d > deep) { deep = d; best.copy(d0).negate(); bp.copy(pt); } } };
    limb(T['fore' + n].p, T['hand' + n].p, S.r['fore' + n] || .055, [.05, .3, .55, .78]); limb(T['arm' + n].p, T['fore' + n].p, S.r['arm' + n] || .06, [.3, .7]);
    if (b['fore' + o]) { limb(T['fore' + o].p, T['hand' + o].p, S.r['fore' + o] || .055, [0, .35, .7, 1.1]); limb(T['arm' + o].p, T['fore' + o].p, S.r['arm' + o] || .06, [.5]); }
    if (b.legL) for (const s of SIDES) { limb(T['leg' + s].p, T['shin' + s].p, S.r['leg' + s] || .09, [.3, .65, 1]); limb(T['shin' + s].p, T['foot' + s].p, S.r['shin' + s] || .08, [.35, .7, 1.1]); }
    for (const q of Q.item) { pt.copy(q).applyQuaternion(f.q).add(f.p); for (const s of S.body) take(inS(s, pt, .012), pt); for (const s of S.heads) take(inS(s, pt, .012), pt); }
    if (Q.balloon) for (const s of S.heads) { const g = T[s.bone.name]; for (let i = 0; i < s.n; i += 2) { pt.set(0, s.lo + (i + .5) * H, s.Z[i]).applyQuaternion(g.q).add(g.p); const d = inS(Q.bag, pt, Math.min(s.A[i], s.C[i])); if (d > deep) { deep = d; best.copy(d0).negate(); bp.copy(pt); } } }
    return deep;
  }

  /* вещь не режет свою же руку: кисть чуть отворачивается */
  function ownHits(P, S, n) { const Q = S[n], h = T['hand' + n], A = T['arm' + n].p, E = T['fore' + n].p, W = h.p; deep = 0; pq.lerpVectors(E, W, .7); for (const q of Q.item) { pt.copy(q).applyQuaternion(h.q).add(h.p); take(inC(E, pq, (S.r['fore' + n] || .055) * .95, pt, .004), pt); take(inC(A, E, S.r['arm' + n] || .06, pt, .004), pt); } return deep; }

  /* ------------------------------ особые люди: у них свои кости ------------------------------ */
  /* built.hit = { armR: ['head'] } — armR со всем, что на ней, не проходит сквозь head */
  function own(P) {
    const L = P.built.hit, b = P.b; if (!P.sol) {
      const geo = P.mesh.geometry, pos = geo.attributes.position, J = geo.attributes.skinIndex, W = geo.attributes.skinWeight, I = geo.index.array, names = P.mesh.skeleton.bones.map((q) => q.name), who = (i) => names[W.getY(i) > .5 ? J.getY(i) : J.getX(i)], S = P.sol = { list: [], st: {} };
      const stack = (n) => { if (S.st[n]) return S.st[n]; const s = new Stack(b[n]), o = restOf(b[n]), at = (i) => [pos.getX(i) - o[0], pos.getY(i) - o[1], pos.getZ(i) - o[2]]; s.up = s.down = true; for (let q = 0; q < I.length; q += 3) for (let e = 0; e < 3; e++) { const i = I[q + e], k = I[q + (e + 1) % 3]; if (who(i) !== n) continue; const p = at(i); s.put(p[1], p[0], p[2]); if (who(k) === n) s.edge(p, at(k)); } return (S.st[n] = s.close()); };
      for (const n in L) { if (!b[n]) continue; const pts = []; for (const q of P.mesh.skeleton.bones) { let k = q; while (k && k !== b[n]) k = k.parent && k.parent.isBone ? k.parent : null; if (!k) continue; const o = restOf(q), all = []; for (let i = 0; i < pos.count; i++) if (who(i) === q.name) all.push(i); const N = Math.min(14, all.length), out = []; let c = all[0]; const D = all.map(() => 9); for (let i = 0; i < N; i++) { out.push(V(pos.getX(c) - o[0], pos.getY(c) - o[1], pos.getZ(c) - o[2])); let far = -1, z = c; all.forEach((a, j) => { const d = (pos.getX(a) - pos.getX(c)) ** 2 + (pos.getY(a) - pos.getY(c)) ** 2 + (pos.getZ(a) - pos.getZ(c)) ** 2; if (d < D[j]) D[j] = d; if (D[j] > far) { far = D[j]; z = a; } }); c = z; } if (out.length) pts.push([q.name, out]); } S.list.push({ n, pts, st: L[n].map(stack).filter(Boolean) }); }
    }
    for (const q of P.mesh.skeleton.bones) put(q);
    for (const j of P.sol.list) for (let i = 0; i < 4; i++) { deep = 0; for (const [m, L] of j.pts) { const f = T[m]; for (const q of L) { pt.copy(q).applyQuaternion(f.q).add(f.p); if (pt.distanceToSquared(T[j.n].p) < .006) continue; for (const s of j.st) take(inS(s, pt, .01), pt); } } if (deep < .012) break; const a = turn(b[j.n], bp, best, 1, .5); for (const [m] of j.pts) if (m !== j.n) put(b[m]); if (a > .05 && P.fl) for (const q of P.fl.list) if (q.b === b[j.n]) q.v.multiplyScalar(.5); }
  }

  /* built.upright = { s1: .3 } — сколько можно отклониться от прямого, считая вместе со всеми, за кого держишься */
  function upright(P) { for (const q of P.mesh.skeleton.bones) { const f = put(q), k = P.built.upright[q.name]; if (!k) continue; if (f.q.w < 0) f.q.set(-f.q.x, -f.q.y, -f.q.z, -f.q.w); const a = 2 * Math.acos(Math.min(1, f.q.w)); if (a <= k) continue; f.q.slerp(q0.identity(), 1 - k / a); f.i.copy(f.q).invert(); q.quaternion.copy(T[q.parent.name].i).multiply(f.q); if (P.fl) for (const j of P.fl.list) if (j.b === q) j.v.multiplyScalar(.7); } }

  const qW = Qt(), dn = V(), RT = new THREE.Quaternion();
  LC.solid = function (P) {
    const b = P.b, m = P.m; if (P.built.upright) upright(P); if (P.built.hit) own(P); if (!m || !m.neck || P.built.anim || !b.hips || !b.chest || !b.head) return; const key = P.mesh.geometry.attributes.position.version + (P.peak ? 1e6 : 0); if (!P.sol || P.solKey !== key) { P.sol = measure(P); P.solKey = key; } const S = P.sol, F = P.fl;
    for (const q of P.mesh.skeleton.bones) put(q);
    const jt = (n, a) => { if (a > .05 && F) for (const j of F.list) if (j.b.name === n) j.v.multiplyScalar(.55); };

    /* подбородок не тонет в груди: голова чуть откидывается, а дальше вытягивается шея. Сильно задирать голову нельзя — сломается */
    { const h = b.head, f = T.head, hs = m.hs; let back = 0; for (let i = 0; i < 4; i++) { deep = 0; for (const [y, z, r] of [[-.02, .13, .12], [.06, .2, .09]]) { pt.set(0, (y + .0) * hs, z * hs).applyQuaternion(f.q).add(f.p); for (const s of S.torso) { const d = inS(s, pt, r * hs) - .05; if (d > 0) take(d, pt); } } if (deep < .012) break; const a = Math.min(.14 - back, deep * 2.2 / hs); if (a > .01) { back += a; b.neck.quaternion.multiply(q0.setFromAxisAngle(w.set(1, 0, 0), -a)); } else h.position.y += Math.min(.02 * hs, deep); put(b.neck); put(h); for (const q of P.mesh.skeleton.bones) if (q.parent === h || /^head\d/.test(q.name)) put(q); } }

    /* ноги: колено и ступня не лезут в живот и в другую ногу */
    if (b.legL && b.shinL && b.footL) {
      for (let i = 0; i < 6; i++) {
        let any = 0; for (const n of SIDES) {
          const L = b['leg' + n], K = T['shin' + n].p, A = T['foot' + n].p, f = T['foot' + n], rs = S.r['shin' + n] || .08; deep = 0; const chk = (p, r) => {  for (const s of S.slim) { const d = inS(s, p, r); if (d) take(d, p); } };
          pt.lerpVectors(T['leg' + n].p, K, .7); { const d0k = deep; for (const s of S.torso) { const d = inS(s, pt, (S.r['leg' + n] || .09) * .5); if (d > .02) take(d, pt); } if (deep > d0k) { const a = turn(L, bp, best, 1, .5); put(b['shin' + n]); put(b['foot' + n]); jt('leg' + n, a); any = 1; } deep = 0; } chk(K, rs * .6);
          pt.lerpVectors(K, A, .45); chk(pt, rs * .85); chk(A, rs * .8); pt.set(0, -.045, .15).applyQuaternion(f.q).add(f.p); chk(pt, .05); if (deep > .01) { any = 1; const a = turn(b['shin' + n], bp, best, .6, .5); put(b['foot' + n]); turn(L, bp, best, .5, .4); put(b['shin' + n]); put(b['foot' + n]); jt('leg' + n, a); jt('shin' + n, a); }
        }
        /* голень о голень, ботинок о ботинок */
        deep = 0; const R = (S.r.shinL || .08) * .95, AL = T.footL, AR = T.footR; for (const t of [.1, .4, .75, 1]) { pt.lerpVectors(T.shinL.p, AL.p, t); take(inC(T.shinR.p, AR.p, R, pt, R), pt); take(inC(T.legR.p, T.shinR.p, S.r.legR || .09, pt, R), pt); pt.lerpVectors(T.shinR.p, AR.p, t); { const d = inC(T.legL.p, T.shinL.p, S.r.legL || .09, pt, R); d0.negate(); take(d, pt); } }
        for (const z of [-.02, .07, .16]) { pt.set(0, -.045, z).applyQuaternion(AL.q).add(AL.p); pq.set(0, -.045, .15).applyQuaternion(AR.q).add(AR.p); take(inC(AR.p, pq, .068, pt, .068), pt); take(inC(T.shinR.p, AR.p, R * .9, pt, .06), pt); pt.set(0, -.045, z).applyQuaternion(AR.q).add(AR.p); if (z > 0) { const d = inC(T.shinL.p, AL.p, R * .9, pt, .06); d0.negate(); take(d, pt); } }
        if (deep > .008) { any = 1; /* расходятся вбок, а не вперёд-назад */ best.x += Math.max(0, deep * .6); pq.copy(bp); const a = turn(b.legL, pq, best, .55, .35); best.negate(); turn(b.legR, pq, best, .55, .35); jt('legL', a); jt('legR', a); }
        /* оттолкнули — но сустав дальше своего предела не идёт */
        if (any) { LC.legs(b.legL.quaternion, b.legR.quaternion, P.hung ? .08 : .3); for (const n of SIDES) { LC.JOINT.shin(b['shin' + n].quaternion); put(b['leg' + n]); put(b['shin' + n]); put(b['foot' + n]); } } else break;
      }
    }

    /* руки */
    if (!b.foreL || !b.handL) return; const bag = {}; for (const n of SIDES) if (S[n].bag) bag[n] = (S[n].bagQ || (S[n].bagQ = Qt())).copy(T['it' + n].q);
    for (let i = 0; i < 7; i++) { let any = 0; for (const n of SIDES) { if (armHits(P, S, n) < .006) continue; any = 1; const s = n === 'L' ? 1 : -1, own = P.hold && P.hold[n] && P.grip > .3;
      /* за спину рука не уходит — значит, отводим её в сторону */
      if (!own) { const c = T.chest; pq.copy(best).applyQuaternion(c.i); if (pq.z < 0) { pq.x += s * -pq.z * (.6 + .15 * i); pq.z *= .25; best.copy(pq).applyQuaternion(c.q); } }
      const a = turn(b['arm' + n], bp, best, 1, .5); if (!own) LC.JOINT.arm(b['arm' + n].quaternion, s); armTo(b, n); jt('arm' + n, a); jt('fore' + n, a); } if (!any) break; }
    for (const n of SIDES) if (S[n].item && !S[n].bag) for (let i = 0; i < 3 && ownHits(P, S, n) > .012; i++) { turn(b['hand' + n], bp, best, 1, .3); put(b['hand' + n]); }
    for (const n of SIDES) {
      const Q = S[n]; if (!Q.bag) continue; const it = b['it' + n], f = T['it' + n]; let sum = 0; const hang = () => { const g = T['hand' + n]; f.q.copy(bag[n]); f.i.copy(f.q).invert(); f.p.copy(it.position).applyQuaternion(g.q).add(g.p); };
      hang(); for (let r = 0; r < 2; r++) { for (let i = 0; i < 6; i++) { if (bagHits(P, S, n) < .008) break; v1.subVectors(bp, f.p); const l2 = Math.max(.006, v1.lengthSq()); w.crossVectors(v1, best).multiplyScalar(1 / l2); let a = w.length(); if (a < 1e-5) break; w.multiplyScalar(1 / a); a = Math.min(a, .45); sum += a; f.q.premultiply(q0.setFromAxisAngle(w, a)); f.i.copy(f.q).invert(); }
        /* сумка зажата — рука тоже отходит */
        if (deep > .02 && !r) { bag[n].copy(f.q); pq.copy(T['hand' + n].p); turn(b['arm' + n], pq, best, 1, .4); armTo(b, n); hang(); } else break; }
      it.quaternion.copy(T['hand' + n].i).multiply(f.q);
      /* запомнить, куда её оттолкнули: дальше качается оттуда */
      const sw = F && F.bag[n]; if (sw && sum > .02) { RT.copy(P.root.quaternion).multiply(P.tilt.quaternion); qW.copy(RT).multiply(f.q); dn.set(0, -1, 0).applyQuaternion(qW); const k = Q.balloon ? -.8 : 1; sw.z = clamp(Math.asin(clamp(dn.x, -1, 1)) / k, -1.5, 1.5); sw.x = clamp(Math.atan2(-dn.z, -dn.y) / k, -1.5, 1.5); sw.vx *= -.3; sw.vz *= -.3; if (sum > .35 && P.hung) LC.emit('sfx', 'tok'); }
    }
  };
  LC.Stack = Stack;
})();
