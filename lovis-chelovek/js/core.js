/* Ловись, человек. Общие мелочи: числа, случайность, шум, плавность. */
(function () {
  'use strict';
  const LC = window.LC = window.LC || {};

  const TAU = LC.TAU = Math.PI * 2;
  LC.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  LC.sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  LC.lerp = (a, b, t) => a + (b - a) * t;
  LC.smooth = (a, b, x) => { const t = LC.sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  LC.damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  LC.angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };

  LC.ease = {
    inOut: (t) => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
    out: (t) => 1 - Math.pow(1 - t, 3),
    in: (t) => t * t * t,
    back: (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
    bounce: (t) => {
      const n = 7.5625, d = 2.75;
      if (t < 1 / d) return n * t * t;
      if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75;
      if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375;
      return n * (t -= 2.625 / d) * t + .984375;
    }
  };

  /* Случайность с зерном: одно и то же зерно всегда даёт одного и того же человека. */
  class Rng {
    constructor(seed) { this.s = (seed >>> 0) || 1; for (let i = 0; i < 3; i++) this.next(); }
    next() {
      let t = (this.s = (this.s + 0x6D2B79F5) >>> 0);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    range(a, b) { return a + (b - a) * this.next(); }
    int(a, b) { return Math.floor(a + (b - a + 1) * this.next()); }
    pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
    chance(p) { return this.next() < p; }
    sign() { return this.next() < .5 ? -1 : 1; }
    gauss() { return (this.next() + this.next() + this.next() - 1.5) / 1.5; }
    /* выбор по весам: [[что, вес], ...] */
    weighted(list) {
      let sum = 0;
      for (const it of list) sum += it[1];
      let r = this.next() * sum;
      for (const it of list) { r -= it[1]; if (r <= 0) return it[0]; }
      return list[list.length - 1][0];
    }
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) { const j = this.int(0, i); const t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    }
  }
  LC.Rng = Rng;
  LC.rnd = new Rng((Date.now() ^ (Math.random() * 1e9)) >>> 0);
  LC.newSeed = () => (LC.rnd.next() * 4294967295) >>> 0;

  /* Шум Перлина, трёхмерный и плоский с повтором. */
  const perm = new Uint8Array(512);
  {
    const r = new Rng(7331), p = [];
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) { const j = r.int(0, i); const t = p[i]; p[i] = p[j]; p[j] = t; }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  }
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const grad3 = (h, x, y, z) => {
    h &= 15;
    const u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z);
    return ((h & 1) ? -u : u) + ((h & 2) ? -v : v);
  };
  LC.noise3 = (x, y, z) => {
    const xf = Math.floor(x), yf = Math.floor(y), zf = Math.floor(z);
    const X = xf & 255, Y = yf & 255, Z = zf & 255;
    x -= xf; y -= yf; z -= zf;
    const u = fade(x), v = fade(y), w = fade(z);
    const A = perm[X] + Y, AA = perm[A] + Z, AB = perm[A + 1] + Z;
    const B = perm[X + 1] + Y, BA = perm[B] + Z, BB = perm[B + 1] + Z;
    const L = LC.lerp;
    return L(
      L(L(grad3(perm[AA], x, y, z), grad3(perm[BA], x - 1, y, z), u),
        L(grad3(perm[AB], x, y - 1, z), grad3(perm[BB], x - 1, y - 1, z), u), v),
      L(L(grad3(perm[AA + 1], x, y, z - 1), grad3(perm[BA + 1], x - 1, y, z - 1), u),
        L(grad3(perm[AB + 1], x, y - 1, z - 1), grad3(perm[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  };
  /* плоский шум, который бесшовно повторяется через period клеток */
  LC.tileNoise = (x, y, period, salt) => {
    const xf = Math.floor(x), yf = Math.floor(y);
    const m = (n) => ((n % period) + period) % period;
    const x0 = m(xf), x1 = m(xf + 1), y0 = m(yf), y1 = m(yf + 1);
    const fx = x - xf, fy = y - yf, u = fade(fx), v = fade(fy), s = salt & 255;
    const g = (ix, iy, dx, dy) => {
      const a = perm[(perm[(ix + s) & 255] + iy) & 511] / 256 * TAU;
      return Math.cos(a) * dx + Math.sin(a) * dy;
    };
    return LC.lerp(LC.lerp(g(x0, y0, fx, fy), g(x1, y0, fx - 1, fy), u),
      LC.lerp(g(x0, y1, fx, fy - 1), g(x1, y1, fx - 1, fy - 1), u), v) * 1.4;
  };

  /* События: LC.on('money', fn), LC.emit('money', 5) */
  const subs = {};
  LC.on = (name, fn) => { (subs[name] = subs[name] || []).push(fn); };
  LC.emit = (name, a, b, c) => { const l = subs[name]; if (l) for (const f of l) f(a, b, c); };

  /* Небольшие анимации по времени. Живут в общем списке, обновляются из main. */
  const tweens = [];
  LC.tween = (dur, fn, done, ease) => {
    const t = { t: 0, dur: Math.max(dur, 1e-4), fn, done, ease: ease || LC.ease.inOut, dead: false, stop() { this.dead = true; } };
    tweens.push(t);
    fn(t.ease(0), 0);
    return t;
  };
  LC.after = (sec, fn) => LC.tween(sec, () => {}, fn);
  LC.tweenStep = (dt) => {
    for (let i = 0; i < tweens.length; i++) {
      const t = tweens[i];
      if (t.dead) continue;
      t.t += dt;
      const k = Math.min(1, t.t / t.dur);
      t.fn(t.ease(k), k);
      if (k >= 1) { t.dead = true; if (t.done) t.done(); }
    }
    for (let i = tweens.length - 1; i >= 0; i--) if (tweens[i].dead) tweens.splice(i, 1);
  };
  LC.tweenClear = () => { for (const t of tweens) t.dead = true; };

  /* Кукольное время: мир живёт на 12 кадрах в секунду, как в пластилиновом мультике. */
  LC.time = { t: 0, sm: 0, frame: 0, tick: false, fps: 12 };
  LC.timeStep = (dt) => {
    const T = LC.time;
    T.t += dt;
    const f = Math.floor(T.t * T.fps);
    T.tick = f !== T.frame;
    T.frame = f;
    T.sm = f / T.fps;
  };

  /* Русские числа: 1 рыба, 2 рыбы, 5 рыб */
  LC.plural = (n, one, few, many) => {
    n = Math.abs(Math.floor(n)); const a = n % 100, b = n % 10;
    if (a > 10 && a < 20) return many;
    if (b === 1) return one;
    if (b > 1 && b < 5) return few;
    return many;
  };
  LC.num = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
})();
