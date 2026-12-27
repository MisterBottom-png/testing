/* Физика. Всё, что висит, качается по-настоящему: от рывка, от ветра, от пальца.
   Spring — пружинка, Sway — висюлька, Pend — грузик на леске, Hang — человек на крючке,
   flop — руки, ноги и сумки болтаются по инерции, jelly — вещь дрожит, если по ней стукнуть. */
(function () {
  'use strict';
  const LC = window.LC, { clamp, lerp, damp } = LC, V = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), Qt = () => new THREE.Quaternion();
  const G = LC.GRAV = 9.8, UP = V(0, 1, 0), DOWN = V(0, -1, 0), TAU = LC.TAU;
  /* Люди у нас ростом с кошку, а качаться должны тяжело, как настоящие: маленькую куклу земля тянет слабее — и она выглядит большой */
  const GM = LC.GMAN = 4.7;
  /* длинный кадр режем на короткие шаги, иначе пружины взрываются */
  const cut = (dt) => clamp(Math.ceil(dt / .0085), 1, 10);
  const cap = (v, m) => { const l = v.length(); if (l > m) v.multiplyScalar(m / l); return v; };

  /* ветер: чуть тянет, иногда порыв */
  LC.wind = (t) => .35 * Math.sin(t * .9) * Math.sin(t * .37 + 1) + 1.5 * Math.pow(Math.max(0, Math.sin(t * .23 + 2)), 10) * Math.sin(t * 2.1);

  /* пружинка: догоняет цель, проскакивает и возвращается */
  class Spring {
    constructor(k, c, x) { this.k = k; this.c = c; this.x = x || 0; this.v = 0; }
    step(dt, to) { const n = cut(dt), h = dt / n; to = to || 0; for (let i = 0; i < n; i++) { this.v += (-this.k * (this.x - to) - this.c * this.v) * h; this.x += this.v * h; } return this.x; }
    kick(v) { this.v += v; return this; }
  }
  LC.Spring = Spring;

  /* висюлька на коротком хвосте: x и z — на сколько отклонилась. L — длина, c — трение, g — тяга вниз */
  const a1 = V(), d1 = V();
  class Sway {
    constructor(L, c, g) { this.L = L; this.c = c || 1.6; this.g = g === undefined ? G : g; this.x = this.z = this.vx = this.vz = 0; this.p = V(); this.u = V(); this.on = false; }
    step(dt, p, wind) {
      if (dt <= 0) return this; if (!this.on || this.p.distanceToSquared(p) > 2) { this.p.copy(p); this.u.set(0, 0, 0); this.on = true; }
      a1.subVectors(p, this.p).multiplyScalar(1 / dt); d1.subVectors(a1, this.u); cap(d1, 2.4); this.u.copy(a1); this.p.copy(p); this.vz -= d1.x / this.L; this.vx += d1.z / this.L;
      const n = cut(dt), h = dt / n, k = this.g / this.L, w = (wind || 0) / this.L, q = Math.exp(-this.c * h);
      for (let i = 0; i < n; i++) { this.vx = (this.vx - k * Math.sin(this.x) * h) * q; this.vz = (this.vz + (w - k * Math.sin(this.z)) * h) * q; this.x += this.vx * h; this.z += this.vz * h; }
      for (const e of ['x', 'z']) if (Math.abs(this[e]) > 1.7) { this[e] = Math.sign(this[e]) * 1.7; this['v' + e] *= -.3; } return this;
    }
    push(x, z) { this.vz += x; this.vx -= z; return this; }
    set(o) { o.rotation.x = this.x; o.rotation.z = this.z; }
  }
  LC.Sway = Sway;

  /* грузик на леске. p — где он сейчас */
  const pp = V(), dd = V(), an = V();
  class Pend {
    constructor(L, c) { this.L = this.l = L; this.c = c || .5; this.p = V(); this.v = V(); this.a = V(); this.on = false; }
    take(p, at) { this.p.copy(p); this.a.copy(at); this.v.set(0, 0, 0); this.l = Math.max(.02, p.distanceTo(at)); this.on = true; return this; }
    step(dt, at, wind) {
      if (dt <= 0) return this.p; if (!this.on) this.take(pp.set(at.x, at.y - this.L, at.z), at); this.l = damp(this.l, this.L, 5, dt);
      const n = cut(dt), h = dt / n, q = Math.exp(-this.c * h), p = this.p, v = this.v;
      for (let i = 1; i <= n; i++) { an.lerpVectors(this.a, at, i / n); v.y -= G * h; v.x += (wind || 0) * h; v.multiplyScalar(q); pp.copy(p); p.addScaledVector(v, h); dd.subVectors(p, an); const m = dd.length(); if (m > this.l) p.copy(an).addScaledVector(dd, this.l / m); v.subVectors(p, pp).multiplyScalar(1 / h); cap(v, 7); }
      this.a.copy(at); return p;
    }
  }
  LC.Pend = Pend;

  /* Человек на крючке. a — верх лески, h — крючок, m — середина тела. Шапка или одежда между крючком и телом тянется, как резинка.
     line — сколько лески над крючком (0 — крючок ведут силой), g — тяга вниз, f — куда ещё тянет (течение), air — трение, face — куда лицом, w — как быстро крутится,
     front — ближе к глазам не качнётся: там удочка, side — дальше вбок мягко не пускает, чтобы не улетал с экрана, lx и lz — границы наклона вбок и к нам или от нас (1 — хоть лёжа), turnMax — дальше не повернётся (у очереди длинный хвост), tk и tc — как сильно и как спокойно поворачивается к нам лицом */
  const ha = V(), dA = V(), ph = V(), pm = V(), e = V(), qy = Qt(), qs = Qt(), HOOK = 7;
  class Hang {
    constructor(p, o) { Object.assign(this, { p, line: .6, g: GM, air: .45, face: 0, w: 0, wind: 0, grab: null, turn: false, on: false, pull: 1, front: 9, side: 9, lx: .6, lz: .3, turnMax: 0, tk: 2.2, tc: .7 }, o || {}); this.yaw = this.face; this.at = V(); this.a = V(); this.h = V(); this.m = V(); this.vh = V(); this.vm = V(); this.f = V(); this.size(); p.hg = this; }
    /* L — от крючка до середины тела, T — сколько из этого тянется */
    size() { const q = this.p.peak, k = this.p.k; this.L = Math.max(.1, (q.tip[1] - this.p.height * .45) * k); this.T = Math.max(.035, (q.tip[1] - q.base[1]) * k); /* живот, руки и ступни спереди перевешивают: висит чуть наклонившись вперёд */ this.lean = q.hard ? 0 : clamp(Math.atan2(-q.tip[2] * k, this.L) + (q.kind === 'cloth' ? .07 : .05), -.1, .22); return this; }
    reset(at) { if (at) this.at.copy(at); const t = this.at; this.a.set(t.x, t.y + this.line, t.z); this.h.copy(t); this.m.set(t.x, t.y - this.L * 1.06, t.z); this.vh.set(0, 0, 0); this.vm.set(0, 0, 0); this.on = true; this.show(); return this; }
    push(x, y, z, w) { this.vm.x += x; this.vm.y += y; this.vm.z += z; this.w += w || 0; return this; }
    /* carry — какую долю движения крючка тело повторяет сразу, без раскачки */
    step(dt, carry) {
      if (!this.on) this.reset(); if (dt <= 0) return this; const { a, h, m, vh, vm, at } = this, n = cut(dt), H = dt / n, L = this.L, stiff = !this.line, al = .06 * L / Math.max(4, this.g) / (H * H), W = stiff ? 0 : HOOK, c = Math.exp(-this.air * H), cz = Math.exp(-(this.air + 1.3) * H), ch = Math.exp(-3 * H), far = L + this.T * 1.5;
      dA.set(at.x - a.x, at.y + this.line - a.y, at.z - a.z).multiplyScalar(1 / n); if (dA.length() * n > 3) { this.reset(); return this; }
      for (let i = 0; i < n; i++) {
        a.add(dA); if (carry) { h.addScaledVector(dA, carry); m.addScaledVector(dA, carry); }
        vh.y -= this.g * H; vm.y -= this.g * H; vm.x += this.wind * H; vm.addScaledVector(this.f, H); vm.x *= c; vm.y *= c; vm.z *= cz; vh.multiplyScalar(ch); ph.copy(h); pm.copy(m); h.addScaledVector(vh, H); m.addScaledVector(vm, H);
        if (this.grab) m.lerp(this.grab, 1 - Math.exp(-34 * H)); if (m.z > at.z + this.front) m.z = at.z + this.front; else if (!this.grab && this.side < 8) { /* за край экрана не уезжает ни он, ни крючок */ for (const [p, k] of [[m, 1], [h, .55]]) { const q = p.x - at.x, s = Math.abs(q) - this.side * k; if (s > 0) p.x -= Math.sign(q) * s * Math.min(1, 45 * H); } }
        let lam = 0; for (let k = 0; k < 6; k++) {
          if (stiff) h.copy(a); else { e.subVectors(h, a); const l = e.length(); if (l > this.line) h.copy(a).addScaledVector(e, this.line / l); }
          e.subVectors(m, h); const l = Math.max(1e-4, e.length()), d = (L - l - al * lam) / (W + 1 + al); lam += d; e.multiplyScalar(d / l); m.add(e); if (!stiff) h.addScaledVector(e, -W);
        }
        e.subVectors(m, h); let l = e.length(); if (l > far) { m.copy(h).addScaledVector(e, far / l); e.multiplyScalar(far / l); l = far; } if (l < L * .55) { m.copy(h).addScaledVector(e, L * .55 / Math.max(l, 1e-4)); }
        /* границы: дальше этого угла не наклонится. Пальцем вбок можно утянуть сильнее */
        { e.subVectors(m, h); const l = e.length(), X = (this.grab ? Math.max(.9, this.lx) : this.lx) * l, Z = this.lz * l, x = clamp(e.x, -X, X), z = clamp(e.z, -Z, Z); if (x !== e.x || z !== e.z || (e.y > 0 && !this.grab && this.lx < 1)) { m.x = h.x + x; m.z = h.z + z; m.y = h.y + (this.grab && e.y > 0 ? 1 : -1) * Math.sqrt(Math.max(.04 * l * l, l * l - x * x - z * z)); } }
        vh.subVectors(h, ph).multiplyScalar(1 / H); vm.subVectors(m, pm).multiplyScalar(1 / H);
        /* резинка дрожит и успокаивается */
        e.normalize(); const r = vm.dot(e) - vh.dot(e); vm.addScaledVector(e, -r * (1 - Math.exp(-6 * H))); cap(vh, 9); cap(vm, stiff ? 14 : 4.5);
      }
      if (!this.turn) { const rest = this.face + TAU * Math.round((this.yaw - this.face) / TAU); this.w += (-this.tk * (this.yaw - rest) + this.wind * .5) * dt; } this.w = clamp(this.w * Math.exp(-(this.tc + (this.turn ? 5 : 0)) * dt), -16, 16); this.yaw += this.w * dt; const T = this.turnMax; if (T && Math.abs(this.yaw - this.face) > T) { this.yaw = this.face + T * Math.sign(this.yaw - this.face); this.w *= -.35; } this.show(); return this;
    }
    show() {
      const p = this.p, r = p.root; e.subVectors(this.m, this.h); const l = Math.max(1e-4, e.length()); e.multiplyScalar(1 / l); r.position.copy(this.h); r.quaternion.copy(qs.setFromUnitVectors(DOWN, e)).multiply(qy.setFromAxisAngle(UP, this.yaw)); p.tilt.rotation.set(this.lean, 0, 0);
      this.pull = clamp((l - this.L) / (.06 * this.L), 0, 9); if (p.peak) { if (!p.peak.hard) p.peak.s = clamp(1 + (l - this.L * 1.06) / this.T, .5, 2.5); p.cling(); }
    }
    /* куда тянет палец; не дальше, чем пускает шапка */
    drag(x, y, z) { if (!this.grab) this.grab = V(); const g = this.grab.set(x, y, z).sub(this.h); g.y = Math.min(g.y, this.L * .5); const l = g.length(), M = this.L + this.T * 1.4 + this.line * .5; if (l > M) g.multiplyScalar(M / l); g.add(this.h); return this; }
    let() { this.grab = null; return this; }
  }
  LC.Hang = Hang;

  /* бросок: летит по дуге ровно sec секунд и кувыркается. Возвращает функцию от 0 до 1 */
  LC.toss = function (p, to, sec, w, g) {
    p.drop().keep(() => p.center()); const r = p.root, a = r.position.clone(), q = r.quaternion.clone(), g1 = g === undefined ? G : g, v = V((to.x - a.x) / sec, (to.y - a.y) / sec + g1 * sec / 2, (to.z - a.z) / sec), ax = V(w[0], w[1], w[2]), l = ax.length(); if (l) ax.multiplyScalar(1 / l); p.hg = null;
    return (k) => { const t = k * sec; r.position.set(a.x + v.x * t, a.y + v.y * t - g1 * t * t / 2, a.z + v.z * t); r.quaternion.setFromAxisAngle(l ? ax : UP, l * t).multiply(q); };
  };

  /* ------------------------------------------------------------------ */
  /* Суставы как у живого человека: рука не уходит за спину, нога не      */
  /* уезжает вбок, колено гнётся только назад, локоть только вперёд.      */
  /* q — поворот кости относительно соседней, s — 1 левая, -1 правая.     */
  /* Ответ — на сколько пришлось поправить                                */
  /* ------------------------------------------------------------------ */
  const jq = Qt(), jt = Qt(), jx = Qt(), jd = V(), je = V(), jv = V(), AX = V(1, 0, 0), AZ = V(0, 0, 1), jr = new THREE.Euler(), SM = LC.smooth;
  const half = (a) => (a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a), spin = (a, w) => half(2 * Math.atan2(a, w));
  /* одну координату закрепить, остальные растянуть, чтобы длина осталась 1 */
  const fix = (v, n, x) => { const [a, b] = n === 'x' ? ['y', 'z'] : n === 'y' ? ['x', 'z'] : ['x', 'y'], r = Math.hypot(v[a], v[b]); v[n] = x; if (r < 1e-3) { v[a] = n === 'y' ? 0 : a === 'y' ? -1 : 0; v[b] = n === 'y' ? 1 : b === 'y' ? -1 : 0; const q = Math.sqrt(1 - x * x); v[a] *= q; v[b] *= q; } else { const q = Math.sqrt(1 - x * x) / r; v[a] *= q; v[b] *= q; } };
  const bend = (q) => { const m = jd.distanceTo(je); if (m > 1e-4) q.premultiply(jq.setFromUnitVectors(jd, je)); return m; };
  const JOINT = LC.JOINT = {
    /* плечо: назад чуть-чуть, вперёд, вверх и в сторону — сколько угодно */
    arm(q, s) {
      jd.copy(DOWN).applyQuaternion(q); je.copy(jd); const z0 = -(.24 - .18 * SM(-1, .1, je.y)); if (je.z < z0) fix(je, 'z', z0); const x0 = -(.1 + .6 * Math.max(0, je.z)); if (s * je.x < x0) fix(je, 'x', s * x0); let m = bend(q);
      if (je.y < .4) { jq.setFromUnitVectors(DOWN, je); jt.copy(jq).invert().multiply(q); const a = spin(jt.y, jt.w), c = s > 0 ? clamp(a, -1.4, .6) : clamp(a, -.6, 1.4); if (Math.abs(a - c) > 1e-3) { q.copy(jq).multiply(jt.setFromAxisAngle(UP, c)); m += Math.abs(a - c); } } return m;
    },
    fore(q, s) { jd.copy(DOWN).applyQuaternion(q); je.copy(jd); if (je.z < -.03) fix(je, 'z', -.03); const x1 = .08 + .75 * Math.max(0, je.z); if (s * je.x > x1) fix(je, 'x', s * x1); if (je.y > .75) fix(je, 'y', .75); return bend(q); },
    shin(q) { const a = spin(q.x, q.w), c = clamp(a, .02, 2.3), m = Math.abs(a - c) + Math.hypot(q.y, q.z); q.setFromAxisAngle(AX, c); return m; },
    foot(q) { jr.setFromQuaternion(q); const x = clamp(jr.x, -.4, .9), y = clamp(jr.y, -.12, .12), z = clamp(jr.z, -.1, .1), m = Math.abs(x - jr.x) + Math.abs(y - jr.y) + Math.abs(z - jr.z); if (m > 1e-4) q.setFromEuler(jr.set(x, y, z)); return m; },
    /* поясница и шея */
    chest(q) { jr.setFromQuaternion(q); const x = clamp(jr.x, -.22, .6), y = clamp(jr.y, -.45, .45), z = clamp(jr.z, -.2, .2), m = Math.abs(x - jr.x) + Math.abs(y - jr.y) + Math.abs(z - jr.z); if (m > 1e-4) q.setFromEuler(jr.set(x, y, z)); return m; },
    neck(q) { jr.setFromQuaternion(q); const x = clamp(jr.x, -.4, .45), y = clamp(jr.y, -.6, .6), z = clamp(jr.z, -.3, .3), m = Math.abs(x - jr.x) + Math.abs(y - jr.y) + Math.abs(z - jr.z); if (m > 1e-4) q.setFromEuler(jr.set(x, y, z)); return m; }
  };
  /* обе ноги сразу: висят рядом и качаются вместе. Врозь — только если согнуты, как у пловца */
  const LG = { L: {}, R: {} };
  LC.legs = function (qL, qR, wide) {
    for (const n of ['L', 'R']) { const q = n === 'L' ? qL : qR, s = n === 'L' ? 1 : -1, o = LG[n]; jd.copy(DOWN).applyQuaternion(q); o.a = Math.atan2(jd.z, -jd.y); o.b = Math.asin(clamp(s * jd.x, -1, 1)); if (o.a < -2.4) o.a += TAU; jq.setFromAxisAngle(AX, -o.a).multiply(jt.setFromAxisAngle(AZ, s * o.b)); jt.copy(jq).invert().multiply(q); o.t = spin(jt.y, jt.w); }
    const l = LG.L, r = LG.R, al = clamp(l.a, -.26, 2), ar = clamp(r.a, -.26, 2), f = SM(.55, 1.3, Math.max(al, ar)), sp = clamp((l.b + r.b) / 2, 0, .1 + (wide === undefined ? .3 : wide) * f), sw = clamp((l.b - r.b) / 2, -.15, .15); let m = 0;
    for (const n of ['L', 'R']) { const q = n === 'L' ? qL : qR, s = n === 'L' ? 1 : -1, o = LG[n], a = n === 'L' ? al : ar, b = sp + s * sw, t = clamp(o.t, -.2, .2); o.m = Math.abs(a - o.a) + Math.abs(b - o.b) + Math.abs(t - o.t); m += o.m; if (o.m > 1e-3) q.setFromAxisAngle(AX, -a).multiply(jt.setFromAxisAngle(AZ, s * b)).multiply(jx.setFromAxisAngle(UP, t)); }
    return m;
  };
  /* поворот -> вектор */
  const logq = (v, q) => { if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w); const s = Math.hypot(q.x, q.y, q.z); if (s < 1e-6) return v.set(0, 0, 0); return v.set(q.x, q.y, q.z).multiplyScalar(2 * Math.atan2(s, q.w) / s); };
  void jv;

  /* ------------------------------------------------------------------ */
  /* Руки, ноги, шея и поясница отстают от тела и болтаются               */
  /* ------------------------------------------------------------------ */
  /* to — следующая кость или dir — куда смотрит; k — как крепко держат мышцы, c — трение, max — предел, bend — сгиб только в одну сторону */
  const LIMBS = {
    armL: { to: 'foreL', k: 20, c: 3.2, max: .9 }, armR: { to: 'foreR', k: 20, c: 3.2, max: .9 }, foreL: { to: 'handL', k: 16, c: 3, max: 1 }, foreR: { to: 'handR', k: 16, c: 3, max: 1 },
    legL: { to: 'shinL', k: 6, c: 2.4, max: .9 }, legR: { to: 'shinR', k: 6, c: 2.4, max: .9 }, shinL: { to: 'footL', k: 7, c: 2.4, max: 1.1 }, shinR: { to: 'footR', k: 7, c: 2.4, max: 1.1 },
    footL: { dir: [0, -.05, .14], k: 34, c: 4, max: .6 }, footR: { dir: [0, -.05, .14], k: 34, c: 4, max: .6 }
  };
  const Z3 = V(), qb = Qt(), qi = Qt(), qq = Qt(), qe = Qt(), qB = Qt(), v1 = V(), dv = V(), w1 = V(), dw = V(), gr = V(), g0 = V(), im = V(), vb = V(), om = V(), dm = V(), D = V(), D0 = V(), f = V(), t0 = V(), rr = V(), r0 = V();
  const restOf = (b) => { const q = V(); for (let o = b; o && o.isBone; o = o.parent) q.add(o.userData.rest); return q; };
  const exp = (q, w) => { const l = w.length(); return l < 1e-6 ? q.set(0, 0, 0, 1) : q.setFromAxisAngle(t0.copy(w).multiplyScalar(1 / l), l); };
  const joint = (b, dir, o, k) => { const l = dir.length() || .1; return Object.assign({ len: Math.max(.04, l * k * .75) }, o, { b, dir: dir.clone().multiplyScalar(1 / l), pos: restOf(b), x: V(), v: V(), q: Qt(), s: b.name.slice(-1) === 'L' ? 1 : -1 }); };
  function setup(P) {
    const b = P.b, k = P.k, F = { list: [], o: {}, n: 0, id: { O: Qt(), Z: Qt() }, p: V(), q: Qt(), v: V(), w: V(), hot: 0, on: false, bag: {} }, L = P.built.flop || (P.built.anim ? null : LIMBS);
    if (L) for (const n in L) { const o = L[n], q = b[n]; if (!q) continue; const dir = o.dir ? V(o.dir[0], o.dir[1], o.dir[2]) : b[o.to] ? b[o.to].userData.rest : null; if (!dir) continue; const j = joint(q, dir, o, k); F.list.push(j); if (j.axis) continue; if (!P.built.anim) j.lim = JOINT[n.slice(0, -1)]; else if (/^shin/.test(n)) j.lim = JOINT.shin; }
    if (!P.built.anim && P.m && P.m.neck && b.hips && b.chest && b.neck && b.head) { const m = P.m, dn = (y) => V(0, -y, 0), fat = LC.smooth(1.2, 1.7, m.f); F.waist = joint(b.chest, dn(m.chest - m.hip * .35), { k: 30 + 30 * fat, c: 3.4 + fat, max: .55 - .33 * fat }, k); F.neck = joint(b.neck, dn(m.neck - m.hip), { k: 44, c: 4.4, max: .4 }, k); F.head = joint(b.neck, V(0, .3 * m.hs, 0), { k: 170, c: 11, max: .3 }, k); }
    F.clear = F.list.map((j) => j.b); if (b.neck && F.waist) F.clear.push(b.neck); return F;
  }
  /* куда смотрит кость: O — на самом деле, Z — по позе */
  const ori = (F, b) => { if (!b || !b.isBone) return F.id; const c = F.o[b.name] || (F.o[b.name] = { O: Qt(), Z: Qt(), n: -1 }); if (c.n !== F.n) { const p = ori(F, b.parent); c.O.copy(p.O).multiply(b.quaternion); c.Z.copy(p.Z).multiply(b.quaternion); c.n = F.n; } return c; };
  const N = 5;
  /* один сустав: base — куда смотрит вместе с телом, Z — куда по позе. Считает отклонение j.x */
  function swing(P, F, j, base, Z, air, h) {
    const x = j.x, v = j.v, k = lerp(j.wet || 70, j.k, air), c = lerp(9, j.c, air); r0.copy(P.mesh.position).addScaledVector(j.pos, P.k); D0.copy(j.dir).applyQuaternion(Z);
    for (let i = 0; i < N; i++) {
      D.copy(j.dir).applyQuaternion(base).applyQuaternion(exp(qe, x)); rr.copy(r0).addScaledVector(D, j.len);
      /* тяга вниз, центробежная сила, раскрутка, толчок, вода */
      f.copy(gr).add(im); t0.crossVectors(om, rr); t0.cross(om); f.add(t0); t0.crossVectors(rr, dm); f.add(t0); if (air < 1) f.addScaledVector(vb, -2.2 * (1 - air));
      f.cross(D).negate(); t0.crossVectors(D0, g0); f.sub(t0).multiplyScalar(1 / j.len); cap(f, 260); f.addScaledVector(x, -k).addScaledVector(v, -c); v.addScaledVector(f, h); if (j.axis) { v.x = 0; v.z = 0; } cap(v, 26); x.addScaledVector(v, h);
      if (j.axis) { const lo = j.lo - j.now, hi = j.hi - j.now; if (x.y < lo || x.y > hi) { x.y = clamp(x.y, lo, hi); if (Math.abs(v.y) > 3.5) j.hit = 1; v.y *= -.45; } } else { const l = x.length(); if (l > j.max) { x.multiplyScalar(j.max / l); v.multiplyScalar(-.2); } }
    }
  }
  /* сустав упёрся в предел: запомнить, где он теперь, и погасить скорость */
  const held = (j, c, m) => { if (m < .003) return; c.O.copy(j.p.O).multiply(j.b.quaternion); logq(j.x, jq.copy(j.q).invert().premultiply(c.O)); j.v.multiplyScalar(m > .12 ? .2 : .65); };
  /* перед позой: вернуть кости как были, иначе отклонения копятся */
  LC.unflop = (P) => { if (P.fl) for (const b of P.fl.clear) b.quaternion.set(0, 0, 0, 1); };
  LC.flop = function (P) {
    const F = P.fl || (P.fl = setup(P)), b = P.b, dt = 1 / LC.time.fps, h = dt / N, air = P.air || 0; F.n++;
    /* как дёрнули и крутанули тело с прошлого кадра */
    qb.copy(P.root.quaternion).multiply(P.tilt.quaternion); v1.subVectors(P.root.position, F.p); if (!F.on || v1.lengthSq() > .8) { F.on = true; F.p.copy(P.root.position); F.q.copy(qb); F.v.set(0, 0, 0); F.w.set(0, 0, 0); v1.set(0, 0, 0); }
    v1.multiplyScalar(1 / dt); cap(dv.subVectors(v1, F.v), 3.2); qq.copy(F.q).invert().premultiply(qb); if (qq.w < 0) qq.set(-qq.x, -qq.y, -qq.z, -qq.w); const s = Math.sqrt(Math.max(0, 1 - qq.w * qq.w)); w1.set(qq.x, qq.y, qq.z); if (s > 1e-5) w1.multiplyScalar(2 * Math.acos(Math.min(1, qq.w)) / s / dt); else w1.set(0, 0, 0); cap(w1, 13); cap(dw.subVectors(w1, F.w), 10);
    F.p.copy(P.root.position); F.q.copy(qb); F.v.copy(v1); F.w.copy(w1); F.hot = Math.max(F.hot * .86, dv.length() * .4 + w1.length() * .07); qi.copy(qb).invert();
    im.copy(dv).applyQuaternion(qi).multiplyScalar(-1 / dt); vb.copy(v1).applyQuaternion(qi); om.copy(w1).applyQuaternion(qi); dm.copy(dw).applyQuaternion(qi).multiplyScalar(1 / dt); g0.set(0, -GM * air, 0); gr.copy(g0).applyQuaternion(qi);
    /* висит: таз тянет поясницу, шея гнётся. То, за что держат, стоит ровно */
    if (P.hung && F.waist) {
      const H = b.hips, C = b.chest, K = b.neck, oh = ori(F, H), oc = ori(F, C), ok = ori(F, K); swing(P, F, F.waist, oh.O, oh.Z, air, h); exp(qe, F.waist.x); oh.O.premultiply(qe);
      if (P.hung === 'cloth') { swing(P, F, F.head, ok.O, ok.Z, air, h); ok.O.premultiply(exp(qe, F.head.x)); } else { swing(P, F, F.neck, oc.O, oc.Z, air, h); exp(qe, F.neck.x); oc.O.premultiply(qe); oh.O.premultiply(qe); }
      H.quaternion.copy(oh.O); C.quaternion.copy(oh.O).invert().multiply(oc.O); K.quaternion.copy(oc.O).invert().multiply(ok.O); if (JOINT.chest(C.quaternion) > .02) F.waist.v.multiplyScalar(.5); oc.O.copy(oh.O).multiply(C.quaternion); if (JOINT.neck(K.quaternion) > .02) { F.head.v.multiplyScalar(.5); F.neck.v.multiplyScalar(.5); } ok.O.copy(oc.O).multiply(K.quaternion);
    }
    for (const j of F.list) {
      const p = ori(F, j.b.parent), c = F.o[j.b.name] || (F.o[j.b.name] = { O: Qt(), Z: Qt(), n: -1 }); c.Z.copy(p.Z).multiply(j.b.quaternion); qB.copy(p.O).multiply(j.b.quaternion); if (j.axis) j.now = j.b.rotation.y;
      swing(P, F, j, qB, c.Z, air, h); j.q.copy(qB); j.p = p; c.O.copy(qB).premultiply(exp(qe, j.x)); c.n = F.n; j.b.quaternion.copy(qB.copy(p.O).invert()).multiply(c.O); if (j.lim) held(j, c, j.lim(j.b.quaternion, j.s)); if (j.hit) { j.hit = 0; if (P.hung) LC.emit('sfx', 'bonk'); }
      if (j.b.name === 'legR' && b.legL) { LC.legs(b.legL.quaternion, b.legR.quaternion, P.hung ? .06 : .3); for (const q of F.list) if (q.b === b.legL || q.b === b.legR) held(q, F.o[q.b.name], LG[q.s > 0 ? 'L' : 'R'].m); }
    }
  };
  /* сумка, корзина, ключи и шарик в руке: висят вниз (шарик — вверх) и качаются */
  const hp = V(), eu = new THREE.Euler();
  LC.bag = function (P, n, up, out) {
    const F = P.fl, air = P.air || 0, s = F.bag[n] || (F.bag[n] = new Sway(up ? .42 : .13, 1.5)); s.g = lerp(up ? 5 : 3, up ? G : 6.5, air); s.c = lerp(3.2, up ? 2.2 : 1.1, air);
    P.b['hand' + n].updateWorldMatrix(true, false); hp.setFromMatrixPosition(P.b['hand' + n].matrixWorld); s.step(1 / LC.time.fps, hp, air ? P.wind || 0 : .12 * Math.sin(LC.time.sm * 1.7 + P.ph)); const k = up ? -.8 : 1, r = P.root.quaternion, l = Math.hypot(r.y, r.w) || 1; out.setFromEuler(eu.set(s.x * k, 0, s.z * k)); return out.multiply(qq.set(0, r.y / l, 0, r.w / l));
  };

  /* ------------------------------------------------------------------ */
  /* Стукнули — дрожит, как холодец                                       */
  /* ------------------------------------------------------------------ */
  const J = [];
  LC.jelly = (o, k) => { if (!o) return; let q = J.find((x) => x.o === o); if (!q) J.push(q = { o, s: o.scale.clone(), y: new Spring(330, 8) }); q.y.kick(-(k || 1) * 3); };
  LC.jellyStep = (dt) => { for (let i = J.length - 1; i >= 0; i--) { const q = J[i], y = clamp(q.y.step(dt), -.35, .35); q.o.scale.set(q.s.x * (1 - y * .5), q.s.y * (1 + y), q.s.z * (1 - y * .5)); if (Math.abs(y) < .002 && Math.abs(q.y.v) < .03) { q.o.scale.copy(q.s); J.splice(i, 1); } } };
  void Z3;
})();
