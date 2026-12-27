/* Дом. Аквариум, в котором живут пойманные. Ты стоишь перед стеклом. */
(function () {
  'use strict';
  const LC = window.LC, S = LC.S, TAU = LC.TAU;
  const { lerp, sat, clamp, smooth, damp, Rng } = LC;
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const room = LC.room = { folk: [], queue: [], lv: -1, x: 0, tx: 0, on: false, idle: 0 };
  let rs = 77; const rnd = () => { rs = (rs * 16807) % 2147483647; return rs / 2147483647; }, rr = (a, b) => a + (b - a) * rnd(), pick = (a) => a[Math.floor(rnd() * a.length) % a.length];

  /* размеры внутри: в человеческом росте */
  const LV = room.LV = [
    { W: 4.3, H: 4.5, D: 3.6, jar: 1 }, { W: 7.2, H: 4.2, D: 2.8 }, { W: 9.6, H: 5, D: 3.2 }, { W: 13, H: 7.4, D: 3.3 }, { W: 19, H: 8.8, D: 4.4 }
  ];

  room.build = function () {
    const sc = room.scene = new THREE.Scene(); room.cam = new THREE.PerspectiveCamera(56, 1, .05, 120);
    const key = room.key = new THREE.DirectionalLight('#ffe6c0', 2.4); key.castShadow = true; key.shadow.mapSize.set(LC.lowEnd ? 1024 : 2048, LC.lowEnd ? 1024 : 2048); key.shadow.bias = -.0008; key.shadow.normalBias = .02; sc.add(key, key.target);
    room.hemi = new THREE.HemisphereLight('#cfeee0', '#5a4038', 1.4); sc.add(room.hemi); room.fill = new THREE.DirectionalLight('#9cd0dc', .7); room.fill.position.set(-4, 2, 5); sc.add(room.fill); room.lamp = new THREE.PointLight('#dffbe6', 6, 20, 1.2); sc.add(room.lamp);
    room.mat = LC.clayMaterial({ boil: 0, tex: .8, bump: .7, uniforms: { uFogMax: { value: 0 } } });
    room.bub = new LC.Splash(sc, 60, '#e6fbf4', { g: 1.2, drag: 1.5, ceil: 4, glow: .25 }); room.crumb = new LC.Splash(sc, 60, '#dba35c', { g: -1.1, drag: 2.4, floor: .1 });
    buildMe();
  };

  /* ------------------------------------------------------------------ */
  /* Отражение: твоё лицо в стекле. Иногда улыбается само                 */
  /* ------------------------------------------------------------------ */
  function buildMe() {
    const glass = LC.clayMaterial({ boil: 0, tex: 1, bump: .5, transparent: true, opacity: .2, uniforms: { uFogMax: { value: 0 } } }), hole = new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true }); glass.depthWrite = false;
    room.me = new THREE.Group(); room.faces = [.12, 1].map((sm) => {
      const f = LC.makeFish({ seed: 77, H: 1.45, w: .33, d: .4, back: LC.PLAYER.back, belly: LC.PLAYER.belly, lip: '#e58a6a', fin: LC.PLAYER.fin, smile: sm, teeth: sm > .5 ? 15 : 0, mouthW: sm > .5 ? 1.45 : 1.1, eye: .15, hat: 'panama', hatC: LC.PLAYER.coat, hatC2: LC.PLAYER.coat2, hs: .95, hx: .28, arms: 0, tail: 0, coat: { c: LC.PLAYER.coat, c2: LC.PLAYER.coat2, top: .52, hem: .05, gap: .25, buttons: 4, bc: '#3a2a1a', gloss: .3 }, mat: glass });
      f.mesh.material = glass; f.mesh.castShadow = f.mesh.receiveShadow = false; f.mesh.renderOrder = 21; const h = new THREE.SkinnedMesh(f.mesh.geometry, hole); h.bind(f.mesh.skeleton, f.mesh.bindMatrix); h.renderOrder = 20; h.frustumCulled = f.mesh.frustumCulled = false; f.root.add(h); room.me.add(f.root); return f;
    });
    room.faces[1].root.visible = false; room.glassMat = glass; room.scene.add(room.me);
  }

  /* ------------------------------------------------------------------ */
  /* Аквариум и комната вокруг                                            */
  /* ------------------------------------------------------------------ */
  const box = (sc, x, y, z, w, h, d, c, o) => sc.add(S.box(w, h, d, Math.min(w, h, d) * .2, 2), Object.assign({ at: [x, y, z], color: c, lump: .012 }, o || {}));
  const ball = (sc, x, y, z, a, b, c, col, o) => sc.add(S.ball(12, 9), Object.assign({ at: [x, y, z], scale: [a, b, c], color: col, lump: .012 }, o || {}));
  const tube = (sc, p, r, c, o) => sc.add(S.tube(p, r, { radial: 8, segs: (o && o.segs) || p.length * 3 }), Object.assign({ color: c, lump: .008 }, o || {}));
  const say = (sc, str, x, y, z, h, c, w, o) => { if (w) { const q = LC.textWidth(str, h / 6); if (q > w) h *= w / q; } LC.text3d(sc, str, Object.assign({ at: [x, y, z], h, r: h * .11, color: c, radial: 6 }, o || {})); };
  const sofa = (sc, x, y, z, c) => { box(sc, x, y + .3, z, 2.7, .42, .95, c); box(sc, x, y + .78, z - .4, 2.7, .8, .28, LC.shade(LC.rgb(c), .9)); for (const s of [-1.4, 1.4]) box(sc, x + s, y + .5, z, .3, .72, 1.0, LC.shade(LC.rgb(c), .85)); for (const s of [-.66, .66]) box(sc, x + s, y + .56, z + .06, 1.24, .16, .8, LC.shade(LC.rgb(c), 1.12), { lump: .03 }); };
  const tv = (sc, x, y, z, k) => { box(sc, x, y + .24 * k, z, .9 * k, .48 * k, .5 * k, '#7a5138'); box(sc, x, y + .86 * k, z, 1.15 * k, .8 * k, .6 * k, '#3a2c2a'); box(sc, x - .1 * k, y + .88 * k, z + .3 * k, .78 * k, .6 * k, .04, '#a9e0ee', { glow: .9, lump: 0 }); for (const s of [-.16, .16]) tube(sc, [[x, y + 1.24 * k, z], [x + s * 2.2 * k, y + 1.75 * k, z]], .015 * k, '#c9ccd0', { segs: 2 }); };
  const flamp = (sc, x, y, z) => { tube(sc, [[x, y, z], [x, y + 1.9, z]], .035, '#6a4a34'); ball(sc, x, y + .04, z, .26, .06, .26, '#6a4a34'); sc.add(S.lathe([[.18, .42], [.36, 0], [.33, 0], [.16, .4]], 16), { at: [x, y + 1.72, z], color: '#ffcf7a', glow: .55 }); };

  /* внутренности по уровням. Возвращает места, где можно сидеть, стоять, танцевать */
  const INSIDE = [
    (sc, r, L) => { for (let i = 0; i < 3; i++) { const a = r.range(0, TAU), x = Math.cos(a) * 1.1, z = -1.8 + Math.sin(a) * .9; tube(sc, [[x, .2, z], [x + .1, 1.4, z], [x - .1, 2.6, z]], [.03, .025, .01], '#5f7f35'); for (let k = 0; k < 12; k++) { const q = r.range(0, TAU), y = 1.5 + k * .1; tube(sc, [[x, y, z], [x + Math.cos(q) * .3, y + .22, z + Math.sin(q) * .3]], [.02, .006], '#7f9f42', { segs: 2 }); } } for (let i = 0; i < 5; i++) { const a = r.range(0, TAU); ball(sc, Math.cos(a) * 1.2, .3, -1.8 + Math.sin(a) * 1.0, .2, .26, .2, '#efe4cc'); } const c = [.75, .42, -1.3]; ball(sc, c[0], c[1], c[2], .34, .3, .75, LC.marble('#6f8f3a', '#4f6f2a', 4), { rot: [0, .8, 0] }); void L; return [{ x: .55, y: .72, z: -1.45, p: 'sit', w: .3 }, { x: -.7, y: 0, z: -1.2, p: 'stand' }]; },
    (sc, r, L) => { LC.PROPS.castle(sc, 2.1, .1, -1.7, r); for (const x of [-3, -2.4, 1, 3.2]) LC.PROPS.weed(sc, x, .1, -2.2, r); LC.PROPS.bench(sc, -1.5, .1, -1.6, r); LC.PROPS.noSwim(sc, .4, .05, -2.3, r); void L; return [{ x: -1.8, y: .43, z: -1.5, p: 'sit', w: .1 }, { x: -1.15, y: .43, z: -1.5, p: 'sit', w: -.1 }, { x: .8, y: 0, z: -1.2, p: 'dance' }, { x: 3, y: 0, z: -1, p: 'wave' }]; },
    (sc, r, L) => { sofa(sc, -2.4, .1, -2.0, '#a3444a'); tv(sc, 1.5, .1, -2.3, 1.15); flamp(sc, -4.2, .1, -2.4); LC.PROPS.weed(sc, 4.2, .1, -2.2, r); LC.PROPS.weed(sc, 3.7, .1, -2.5, r); LC.PROPS.cooler(sc, 3.0, .1, -2.4, r); sc.add(S.ball(22, 6), { at: [-1, .1, -1.3], scale: [2.6, .05, .9], color: (x, y, z) => LC.rgb(Math.floor(Math.hypot((x + 1) / 2.6, (z + 1.3) / .9) * 5) % 2 ? '#c9a23a' : '#7a3a5a') }); void L; return [{ x: -3.05, y: .74, z: -1.85, p: 'sit', w: .55 }, { x: -2.4, y: .74, z: -1.85, p: 'sit', w: .6 }, { x: -1.75, y: .74, z: -1.85, p: 'sit', w: .65 }, { x: -.2, y: .12, z: -1.3, p: 'sit', w: .9 }, { x: .6, y: 0, z: -1.0, p: 'dance' }, { x: 3.4, y: 0, z: -1.2, p: 'idle' }]; },
    (sc, r, L) => {
      const f2 = 3.7, wall = (x0, x1, y0, y1, a, b, k) => sc.add(S.box(x1 - x0, y1 - y0, .14, .04, 6), { at: [(x0 + x1) / 2, (y0 + y1) / 2, -L.D + .12], color: (x, y) => LC.rgb(Math.floor((k ? x + y : x) * 2.2 + 99) % 2 ? a : b), lump: .015 }); wall(-6.4, -.1, .1, f2, '#d9b98a', '#cda877'); wall(.1, 6.4, .1, f2, '#8fb8b4', '#7fa8a6', 1); wall(-6.4, -2.1, f2 + .1, 7, '#c99aa8', '#bb8b9a'); wall(-1.9, 6.4, f2 + .1, 7, '#a9b87a', '#9aaa6c');
      box(sc, 0, f2, -2.15, 13, .2, 2.2, '#8a6440'); box(sc, 0, f2 / 2, -2.0, .2, f2, 2.3, '#e0d3b4'); box(sc, -2, f2 + 1.75, -2.0, .2, 3.3, 2.3, '#e0d3b4'); sofa(sc, -4.0, .1, -2.2, '#3f7f88'); tv(sc, -1.2, .1, -2.4, 1); flamp(sc, -6, .1, -2.5);
      sc.add(S.lathe([[0, 0], [.7, .02], [.86, .5], [.94, .52], [.8, .1], [0, .12]], 20), { at: [2.0, .12, -2.0], scale: [1.35, 1.2, .85], color: '#f0ece2', gloss: .6 }); tube(sc, [[3.3, .1, -2.4], [3.3, 2.5, -2.4], [2.9, 2.62, -2.2]], .04, '#c9ccd0', { gloss: .6 }); box(sc, 5.2, .75, -2.4, 1.7, 1.4, .8, '#dfe2d8'); for (const s of [-.4, .4]) ball(sc, 5.2 + s, 1.48, -2.3, .26, .04, .24, '#33302c'); ball(sc, 4.8, 1.68, -2.3, .26, .2, .26, '#c23a32', { gloss: .5 }); say(sc, 'СУП', 4.8, 1.68, -2.02, .13, '#fff2d8', .4);
      box(sc, -4.4, f2 + .5, -2.1, 2.6, .4, 1.2, '#7a5138'); box(sc, -4.4, f2 + .76, -2.1, 2.5, .2, 1.15, '#d8d0e0', { lump: .04 }); box(sc, -5.4, f2 + .95, -2.1, .5, .2, .8, '#f4efe2'); box(sc, .2, f2 + .95, -2.3, 1.7, .1, .8, '#a3764a'); for (const s of [-.6, .6]) box(sc, .2 + s, f2 + .5, -2.3, .12, .8, .6, '#8a6440'); box(sc, .2, f2 + 1.35, -2.5, .8, .6, .08, '#2a2e34'); box(sc, .2, f2 + 1.35, -2.45, .7, .5, .03, '#8fdcff', { glow: .8, lump: 0 }); for (let i = 0; i < 8; i++) box(sc, 4.9, .3 + i * .45, -.9, .8, .09, .1, '#c9a23a'); for (const s of [-.4, .4]) tube(sc, [[4.9 + s, .1, -.9], [4.9 + s, f2 + .7, -.9]], .05, '#c9a23a', { segs: 2 }); say(sc, 'ТИХИЙ ЧАС', -4.3, 6.3, -L.D + .24, .32, '#7a3a5a', 3.4); LC.PROPS.clock(sc, 3.4, 5.9, -L.D + .3, r); LC.PROPS.weed(sc, 6, f2 + .1, -2.4, r);
      return [{ x: -4.65, y: .74, z: -2.05, p: 'sit', w: .5 }, { x: -4.0, y: .74, z: -2.05, p: 'sit', w: .55 }, { x: -3.35, y: .74, z: -2.05, p: 'sit', w: .6 }, { x: 1.75, y: .5, z: -1.9, p: 'sit', w: .2 }, { x: 2.4, y: .5, z: -1.9, p: 'sit', w: -.3 }, { x: 5.1, y: 0.1, z: -1.5, p: 'idle' }, { x: -4.6, y: f2 + .84, z: -1.8, p: 'sit', w: .1 }, { x: -3.6, y: f2 + .84, z: -1.8, p: 'sit', w: -.1 }, { x: .2, y: f2 + .1, z: -1.5, p: 'idle', back: 1 }, { x: 2.6, y: f2 + .1, z: -1.4, p: 'dance' }, { x: 4, y: f2 + .1, z: -1.2, p: 'dance' }, { x: -1.0, y: f2 + .1, z: -1.2, p: 'stand' }];
    },
    (sc, r, L) => {
      LC.PROPS.house(sc, -6.2, .1, -3.4, r, 4.6, 6.6); LC.PROPS.house(sc, 5.9, .1, -3.6, r, 5.4, 5.4); LC.PROPS.house(sc, -.4, .1, -4.0, r, 4.2, 4.2); LC.PROPS.busStop(sc, -2.6, .1, -1.6, r); LC.PROPS.car(sc, 2.2, .1, -2.0, r); LC.PROPS.streetLamp(sc, .1, .1, -1.4, r); LC.PROPS.streetLamp(sc, 8.4, .1, -1.7, r); LC.PROPS.bench(sc, 5.0, .1, -1.6, r); LC.PROPS.weed(sc, -8.8, .1, -2.5, r); LC.PROPS.weed(sc, 3.9, .1, -2.8, r);
      tube(sc, [[-8.4, .1, -1.6], [-8.4, 1.7, -1.6]], .05, '#c23a32'); box(sc, -7.5, .95, -1.6, 2.2, .06, .5, '#e8b63a', { rot: [0, 0, -.7] }); box(sc, 0, 7.4, -L.D + .3, 6.4, .9, .1, '#a3262a'); say(sc, 'МКР. МОКРЫЙ', 0, 7.4, -L.D + .4, .5, '#ffe9b8', 5.8); void L;
      return [{ x: -3.0, y: .44, z: -1.5, p: 'sit', w: .2 }, { x: -2.3, y: .44, z: -1.5, p: 'sit', w: -.1 }, { x: 4.6, y: .43, z: -1.5, p: 'sit', w: .2 }, { x: 5.4, y: .43, z: -1.5, p: 'sit', w: -.2 }, { x: -7, y: .1, z: -.9, p: 'wave' }, { x: 1.4, y: .1, z: -1.0, p: 'idle' }, { x: 7.4, y: .1, z: -1, p: 'dance' }, { x: 6.6, y: .1, z: -.8, p: 'dance' }, { x: -5, y: .1, z: -1, p: 'stand' }, { x: -1, y: .1, z: -.8, p: 'idle' }];
    }
  ];

  room.setLevel = function (lv) {
    lv = clamp(lv, 0, 4); if (room.lv === lv) return; room.lv = lv; if (room.g) { room.scene.remove(room.g); room.g.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
    const L = room.L = LV[lv], g = room.g = new THREE.Group(), r = new Rng(400 + lv), W = L.W, H = L.H, D = L.D, q = room.q = H / 2.4; room.scene.add(g);
    /* внутри */
    const sc = new LC.Sculpt(410 + lv, { lump: .01 }), sand = LC.marble('#d8b87e', '#b98f57', 2.2);
    if (L.jar) { sc.add(S.lathe([[0, 0], [1.95, .02], [2.0, .14], [1.2, .2], [0, .16]], 26), { at: [0, 0, -1.8], scale: [1, 1, .9], color: sand, lump: .04 }); } else { sc.add(S.box(W - .1, .3, D - .1, .08, 10), { at: [0, -.05, -D / 2], color: sand, lump: .06, freq: 1.4 }); sc.add(S.box(W - .1, H, .1, .03, 8), { at: [0, H / 2, -D], color: LC.marble('#2f8f94', '#1c6470', .5), lump: .03 }); for (let i = 0; i < W * 3; i++) ball(sc, r.range(-W / 2 + .2, W / 2 - .2), .12, r.range(-D + .3, -.15), r.range(.05, .14), r.range(.04, .08), r.range(.05, .12), r.pick(['#e8d8b8', '#a89a8a', '#c98a6a', '#7f9a94'])); }
    room.spots = INSIDE[lv](sc, r, L).map((s) => Object.assign({ who: null }, s)); const m = sc.mesh(LC.mat.still, { cell: .1, ao: .7 }); m.castShadow = true; g.add(m); room.rel = LC.relief(m.geometry, -W / 2, W / 2, 0, H, (y, z) => y < .36 || z < -D + .2);
    /* рама, тумба, стена, лампа, сапог в рамке */
    const f = new LC.Sculpt(430 + lv, { lump: .012 }), wood = LC.marble('#7a4c36', '#5c3626', 2.2 / q);
    if (L.jar) { f.add(S.lathe([[0, 0], [1.72, 0], [1.76, .1], [1.76, .42], [1.6, .5], [0, .52]], 28), { at: [0, H - .12, -1.8], scale: [1, 1, .9], color: '#c9a23a', gloss: .5 }); for (let i = 0; i < 6; i++) { const a = TAU * i / 6; ball(f, Math.cos(a) * .9, H + .41, -1.8 + Math.sin(a) * .8, .13, .03, .13, '#2a1c14'); } /* этикетка низко: ноги прячет, лица — нет */ f.add(S.box(1.5, .62, .05, .02, 6), { at: [.1, .5, .17], color: '#efe2c2', lump: .008 }); say(f, 'ОГУРЦЫ', .1, .64, .22, .2, '#5f7f35', 1.2); tube(f, [[-.57, .6, .25], [.02, .69, .26], [.77, .64, .25]], .02, '#c23a32'); say(f, 'ЛЮДИ', .1, .37, .22, .19, '#c23a32', 1); }
    else { const t = .14 * q; for (const y of [0, H]) { box(f, 0, y - (y ? 0 : .08 * q), 0, W + t * 2, t * 1.3, t, '#33302e'); box(f, 0, y - (y ? 0 : .08 * q), -D, W + t * 2, t * 1.3, t, '#33302e'); } for (const s of [-1, 1]) { box(f, s * (W / 2 + t / 2), H / 2, 0, t, H, t, '#33302e'); box(f, s * (W / 2 + t / 2), H / 2, -D / 2, t * .5, H, D, '#24474a'); } box(f, 0, H + t * 1.4, -D * .5, W * .7, t * 1.6, D * .5, '#3f3a38'); box(f, 0, H + t * .6, -D * .5, W * .62, t * .3, D * .3, '#eafff0', { glow: 1, lump: 0 }); box(f, W * .33, .34 * q, .1 * q, 1.0 * q, .24 * q, .03 * q, '#efe2c2', { rot: [0, 0, -.04] }); say(f, 'НЕ СТУЧАТЬ', W * .33, .38 * q, .13 * q, .1 * q, '#a3262a', .85 * q, { rot: [0, 0, -.04] }); say(f, 'ОНИ ОТВЕЧАЮТ', W * .33, .28 * q, .13 * q, .06 * q, '#33302c', .85 * q, { rot: [0, 0, -.04] }); }
    const ty = L.jar ? 0 : -.18 * q; box(f, 0, ty - .12 * q, -D / 2, Math.max(W * 1.12, 2.4 * q), .24 * q, D + .9 * q, wood, { lump: .03 * q }); box(f, 0, ty - 1.3 * q, -D / 2 - .1 * q, Math.max(W * 1.05, 2.2 * q), 2.2 * q, D + .5 * q, LC.marble('#6a4130', '#4f2d20', 1.8 / q), { lump: .03 * q }); for (const s of [-1, 1]) { const w = Math.max(W * 1.05, 2.2 * q) / 2; box(f, s * w / 2, ty - 1.2 * q, .3 * q, w * .9, 1.7 * q, .06 * q, '#7f5038'); ball(f, s * .12 * q, ty - 1.1 * q, .38 * q, .06 * q, .06 * q, .06 * q, '#d9b04a', { gloss: .7 }); }
    const wz = -D - 1.5 * q, ww = Math.max(W * 2.2, 11 * q); f.add(S.box(ww, 9 * q, .3, .05, 30), { at: [0, 1.4 * q, wz], color: (x, y) => { const a = x / q * 1.6, b = Math.floor(a), u = a - b - .5; let c = LC.rgb(b % 2 ? '#6d3f4e' : '#633848'); const yy = (y / q * 1.3 + (b % 2) * .5) % 1 - .5; if (Math.hypot(u * 1.3, (yy < -.5 ? yy + 1 : yy) * 2.2) < .27) c = LC.rgb('#a3606a'); return c; }, lump: .02 * q });
    /* картинки на стене */
    const pic = (x, y, w, h, fn) => { box(f, x, y, wz + .22 * q, w, h, .1 * q, '#b88a3a', { gloss: .3 }); box(f, x, y, wz + .27 * q, w * .84, h * .84, .06 * q, '#efe2c2'); fn(x, y, wz + .33 * q); }; const px = L.jar ? 1.5 * q : W / 2 + .75 * q;
    pic(-px, 2.0 * q, 1.0 * q, 1.2 * q, (x, y, z) => { ball(f, x, y - .3 * q, z, .3 * q, .1 * q, .05 * q, '#3a2a20'); f.add(S.tube([[x - .06 * q, y - .26 * q, z], [x - .08 * q, y + .34 * q, z]], [.15 * q, .13 * q], { radial: 9, segs: 4, flat: .4, up: [0, 0, 1] }), { color: '#3a2a20', gloss: .4 }); say(f, '43 РАЗМЕР', x, y - .47 * q, z, .07 * q, '#7a3a2a', .6 * q); });
    pic(px, 2.15 * q, 1.2 * q, .8 * q, (x, y, z) => { say(f, 'ЛЮДИ ЛЮБЯТ', x, y + .11 * q, z - .02 * q, .11 * q, '#a3262a', .9 * q); say(f, 'ТИШИНУ', x, y - .11 * q, z - .02 * q, .13 * q, '#a3262a', .8 * q); });
    /* торшер в комнате */
    const lx = -Math.max(W * .5 + .7 * q, 1.75 * q); tube(f, [[lx, -3 * q, .2 * q], [lx, 1.5 * q, .2 * q]], .05 * q, '#3a2a24'); f.add(S.lathe([[.24 * q, .62 * q], [.52 * q, 0], [.48 * q, 0], [.2 * q, .6 * q]], 18), { at: [lx, 1.4 * q, .2 * q], color: '#ffc061', glow: .7 });
    const fm = f.mesh(room.mat, { cell: .1 * q, ao: .7 }); fm.castShadow = false; fm.receiveShadow = true; g.add(fm);
    /* стекло и вода */
    const gm = room.pane || (room.pane = LC.flatMaterial({ frag: 'vec2 q = vWP.xy * uS; float s = smoothstep(.02, .0, abs(fract(q.x * .22 - q.y * .16 + .1) - .5) - .16) * .07 + smoothstep(.02, .0, abs(fract(q.x * .22 - q.y * .16 - .13) - .5) - .025) * .09; float n = texture2D(uClayTex, vWP.xy * .06).b; gl_FragColor = vec4(lcOut(mix(vec3(.32, .72, .7), vec3(1.), .4 + s * 3.)), .07 + s * (.7 + n));', fragPars: 'uniform float uS;', uniforms: { uS: { value: 1 } } })), shell = room.shell || (room.shell = LC.flatMaterial({ side: THREE.DoubleSide, vertPars: 'varying vec3 vN;', vert: 'vN = normalize(mat3(modelMatrix) * normal);', fragPars: 'varying vec3 vN;', frag: 'vec3 V = normalize(cameraPosition - vWP); float f = pow(1. - abs(dot(normalize(vN), V)), 2.6); float s = smoothstep(.1, .0, abs(vN.x + .62)) * .5; gl_FragColor = vec4(lcOut(mix(vec3(.6, .85, .78), vec3(1.), f)), clamp(f * .75 + s + .05, 0., 1.));' }));
    gm.uniforms.uS.value = 1 / q * 1.6;
    if (L.jar) { const p = [[0, 0], [1.9, 0], [2.05, .15], [2.08, 1], [2.08, 3.2], [1.95, 3.7], [1.6, 4.05], [1.58, 4.45]].map((v) => new THREE.Vector2(v[0], v[1])), j = new THREE.Mesh(new THREE.LatheGeometry(p, 40), shell); j.position.set(0, 0, -1.8); j.scale.z = .96; j.renderOrder = 15; g.add(j); } else { const j = new THREE.Mesh(new THREE.PlaneGeometry(W, H), gm); j.position.set(0, H / 2, .02); j.renderOrder = 15; g.add(j); }
    const top = new THREE.Mesh(L.jar ? new THREE.CircleGeometry(1.98, 30) : new THREE.PlaneGeometry(W - .1, D - .1), room.wat || (room.wat = LC.flatMaterial({ frag: 'float c = lcCaustic(mod(vWP.xz * 1.6, 6.2831) - 250., uSm * .7); gl_FragColor = vec4(lcOut(vec3(.75, .95, .9)), .16 + c * .3);' }))); top.rotation.x = -Math.PI / 2; room.wl = L.jar ? H * .8 : H - .32; top.position.set(0, room.wl, L.jar ? -1.8 : -D / 2); top.renderOrder = 14; g.add(top);
    /* следы губ от гостей */
    if (!L.jar) for (let i = 0; i < 3; i++) { const k = new THREE.Mesh(room.kiss || (room.kiss = new THREE.TorusGeometry(.2, .055, 7, 18)), room.kissM || (room.kissM = LC.flatMaterial({ frag: 'float n = texture2D(uClayTex, vWP.xy * .7).b; gl_FragColor = vec4(lcOut(vec3(.9, .45, .42)), .2 * smoothstep(.25, .6, n));' }))); k.position.set(rr(-W * .4, W * .4), H * rr(.25, .6), .05); k.scale.set(q * .8, q * .5, .05); k.rotation.z = rr(-.5, .5); k.renderOrder = 16; g.add(k); }
    room.bub.ceil = room.wl;
    const s = room.key.shadow.camera, R = Math.max(W, H) * .62 + 1; Object.assign(s, { left: -R, right: R, top: R, bottom: -R, near: .5, far: R * 5 }); s.updateProjectionMatrix(); room.key.position.set(-R * .7, H * .5 + R * 1.5, R * 1.6); room.key.target.position.set(0, H * .45, -D / 2); room.key.target.updateMatrixWorld(); room.lamp.position.set(0, H * .96, -D * .4); room.lamp.distance = Math.max(W, H) * 1.5; room.lamp.intensity = 2.5 + H * H * .22;
    room.fit(room.cam.aspect); room.x = room.tx = 0;
  };

  room.fit = function (a) {
    const c = room.cam, L = room.L || LV[0]; c.aspect = a; const p = a < 1; c.fov = p ? 58 : 46; const vh = L.H * .5 * (p ? 1.62 : 1.36), T = Math.tan(c.fov * Math.PI / 360); room.D = vh / T + .1; room.vh = vh; room.vw = vh * a; room.lim = Math.max(0, L.W / 2 + .5 - room.vw); room.cy = L.H * .5 - vh * (p ? .2 : .06); c.updateProjectionMatrix();
    const k = vh * (p ? .62 : .86); room.me.userData.k = k; room.me.scale.set(-k, k, k * .02);
  };
  room.pan = function (dx) { room.tx = clamp(room.tx - dx * room.vw, -room.lim, room.lim); room.idle = 0; };

  /* ------------------------------------------------------------------ */
  /* Жильцы                                                               */
  /* ------------------------------------------------------------------ */
  const v3 = V3();
  class Guest {
    constructor(rec) {
      const Q = LC.Q; LC.Q = LC.lowEnd ? .4 : .5; const p = this.p = new LC.Person(rec); LC.Q = Q; this.rec = rec; this.sp = LC.species[rec.sp]; p.k *= 1.85; p.mesh.scale.setScalar(p.k); p.center(); this.h = p.height * p.k; p.mesh.castShadow = true; p.mesh.receiveShadow = true;
      const b = p.b.hips; this.hip = b && b.userData.rest && !p.built.anim ? b.userData.rest.y * p.k : this.h * .5; this.x = rr(-1, 1) * (room.L.W / 2 - .7) * (room.L.jar ? .6 : 1); this.y = room.wl + .6; this.z = -room.L.D * rr(.3, .7); this.vx = 0; this.vy = -2.4; this.st = 'drop'; this.t = 0; this.tilt = 0; this.yaw = rr(-1, 1); this.ph = rr(0, 6); this.say = rr(3, 16); this.talk = 0; this.scare = 0; this.spot = null; p.setPose('struggle'); room.scene.add(p.root); this.o = V3(); this.ov = V3(); this.rl = new LC.Spring(9, 1.2); this.tw = new LC.Spring(6, 1.1); this.fright = 0;
      /* новенький падает сверху, а кто давно живёт — уже на месте */
      if (rec.in) { this.go(); this.x = this.gx; this.y = this.gy; this.z = this.gz; this.st = 'do'; this.vy = 0; this.t = rr(0, 5); this.fresh = 8; } else rec.in = 1;
    }
    get X() { return this.x + this.o.x; }
    get Y() { return this.y + this.o.y; }
    get Z() { return this.z + this.o.z; }
    /* толкнули: отлетает, крутится в воде и медленно плывёт обратно. Кто сидит — только качнётся */
    push(x, y, w) { const v = this.ov; v.x += x; v.y += y; const l = Math.hypot(v.x, v.y); if (l > 3.4) v.multiplyScalar(3.4 / l); this.rl.kick(w || 0); this.tw.kick((w || 0) * .8); if (l > .9) this.fright = Math.max(this.fright, .5); return this; }
    drift(dt) {
      const o = this.o, v = this.ov, k = this.st === 'do' && this.to && this.to.y !== null && !this.to.glass ? 30 : 2.4, n = 3, h = dt / n; this.fright -= dt; for (let i = 0; i < n; i++) { v.x += (-k * o.x - 1.7 * v.x) * h; v.y += (-k * o.y - 1.7 * v.y) * h; o.addScaledVector(v, h); } v.z = 0; o.z *= 1 - Math.min(1, 1.6 * dt);
      /* вытолкнули — тут и обживаемся, а не лезем обратно в толпу */
      if (this.st === 'do' && !this.spot && this.to && !this.to.glass) { const q = .12; this.gx += o.x * q; this.x += o.x * q; o.x -= o.x * q; this.gz += o.z * q; this.z += o.z * q; o.z -= o.z * q; if (this.to.y === null) { this.gy += o.y * q; this.y += o.y * q; o.y -= o.y * q; } }
      const X = room.L.jar ? 1.25 : room.L.W / 2 - .35, a = this.h * .3, lim = (q, lo, hi) => { if (this[q] + o[q] < lo) { o[q] = lo - this[q]; v[q] = Math.abs(v[q]) * .5; } else if (this[q] + o[q] > hi) { o[q] = hi - this[q]; v[q] = -Math.abs(v[q]) * .5; } }; if (this.st !== 'drop') { lim('x', -X, X); lim('y', a, room.wl - a); } this.rl.step(dt); this.tw.step(dt);
    }
    free() { if (this.spot) { this.spot.who = null; this.spot = null; } }
    go() {
      this.free(); this.t = 0; const L = room.L, m = this.h * .5, X = L.jar ? 1.15 : L.W / 2 - .5, r = rnd(); let s = null;
      if (this.sp.long || this.p.built.anim) { s = { x: rr(-X, X) * .8, y: rnd() < .5 ? .1 : null, z: -L.D * .5, p: 'idle' }; } else if (r < .45) { const w = this.p.wide(), F = room.spots.filter((q) => !q.who && room.spots.every((e) => !e.who || Math.abs(e.y - q.y) > 1 || Math.hypot(e.x - q.x, e.z - q.z) > (e.who.p.wide() + w) * .98)); if (F.length) { s = pick(F); s.who = this; this.spot = s; } }
      if (!s && r < .66) s = { x: rr(-X, X), y: rnd() < .5 ? .1 : null, z: L.jar ? -.55 : -.36, p: pick(['glass', 'knock', 'wave', 'glass']), glass: 1 };
      if (!s) s = { x: rr(-X, X), y: null, z: -L.D * rr(.25, .75), p: 'float' };
      const Y = () => (s.y === null ? rr(m + .4, Math.max(m + .5, room.wl - m - .25)) : s.p === 'sit' ? s.y - this.hip + m + .1 * this.p.k : s.y + m); let ty = Y();
      /* толпиться некрасиво: из нескольких мест берём то, где свободнее */
      if (!this.spot) { const B = room.folk.filter((q) => q !== this && q.to), free = (x, y) => B.reduce((d, q) => Math.min(d, Math.hypot(q.gx - x, (q.gy - y) * 1.2)), 9); let bx = s.x, by = ty, bd = free(bx, by); for (let i = 0; i < 7; i++) { const x = rr(-X, X), y = Y(), d = free(x, y); if (d > bd) { bx = x; by = y; bd = d; } } s.x = bx; ty = by; }
      this.to = s; this.gx = s.x; this.gz = s.z; if (L.jar) { const q = Math.hypot(this.gx / 1.3, (this.gz + 1.8) / 1.35); if (q > 1) { this.gx /= q; this.gz = -1.8 + (this.gz + 1.8) / q; } } this.gy = ty; this.st = 'swim'; this.left = rr(6, 15);
    }
    step(T, dt) {
      const p = this.p, sp = this.sp; this.t += dt; this.say -= dt; this.talk -= dt; this.scare -= dt; let want = 0, tw = this.yaw, a = .28;
      if (this.st === 'drop') { this.vy *= .9; this.y += this.vy * dt; if (this.t > .9) this.go(); }
      else if (this.st === 'swim') {
        const dx = this.gx - this.x, dy = this.gy - this.y, d = Math.hypot(dx, dy), v = (this.scare > 0 ? 3 : .7 + sp.v * .4) * Math.min(1, d / .4); this.vx = lerp(this.vx, dx / (d || 1) * v, .3); this.vy = lerp(this.vy, dy / (d || 1) * v, .3); this.x += this.vx * dt; this.y += this.vy * dt; this.z += (this.gz - this.z) * Math.min(1, dt * 1.4);
        const t = sp.tilt; want = d < .8 ? 0 : t === 2 ? 0 : t < 0 ? -1.2 : t * 1.1; if (d > .5) tw = Math.atan2(this.vx, .3) * (t < 0 ? -1 : 1); p.setPose(d < .5 ? 'float' : sp.swim); if (d < .09 || this.t > 14) { this.st = 'do'; this.t = 0; }
      } else if (this.st === 'do') { const near = (q) => clamp(q * .3, -.14, .14); this.x += near(this.gx - this.x); this.y += near(this.gy - this.y); this.z += near(this.gz - this.z); tw = this.to.back ? 2.7 : (this.to.w || 0) * 1.3 + (this.to.glass ? 0 : .15 * Math.sin(T * .3 + this.ph)); p.setPose(this.to.p); if (this.t > this.left) this.go(); }
      else if (this.st === 'eat' && !room.food) this.go(); /* крошки кончились */
      else if (this.st === 'eat') { const q = room.food, dx = q.x + Math.sin(this.ph * 9) * Math.min(1.1 + room.folk.length * .05, room.L.jar ? .8 : 2.4) - this.x, dy = q.y + Math.cos(this.ph * 7) * .8 - this.y; this.x += clamp(dx, -2.2, 2.2) * dt * 1.6; this.y += clamp(dy, -2, 2) * dt * 1.6; this.z += (-room.L.D * .45 - this.z) * .1; tw = dx > 0 ? .8 : -.8; p.setPose(Math.abs(dx) > .5 ? 'crawl' : 'float'); want = Math.abs(dx) > .5 && sp.tilt > 0 ? .7 : 0; this.talk = .2; if (this.t > 5 + this.ph * .3) this.go(); }
      else if (this.st === 'stare') { this.x += (this.gx - this.x) * .16; this.y += (this.gy - this.y) * .16; this.z += (this.gz - this.z) * .16; tw = Math.atan2(room.cam.position.x - this.x, room.cam.position.z - this.z); p.setPose('stand'); a = .2; }
      if (room.pick === this) { tw = Math.atan2(room.cam.position.x - this.x, room.cam.position.z - this.z); if (!this.spot) want = 0; }
      if (this.fright > 0 && this.st !== 'stare') p.setPose('struggle'); this.y = clamp(this.y, this.h * .3, this.st === 'drop' ? 99 : room.wl - this.h * .3); this.drift(dt); this.yaw += LC.angDiff(this.yaw, tw) * a; this.tilt += (want - this.tilt) * .25; p.talk = this.talk > 0 ? 1 : 0; p.scare = this.scare > 0 || this.fright > 0 || this.st === 'drop' ? 1 : 0;
      const see = room.pick === this || this.st === 'stare' || this.to && this.to.glass; p.look(see ? 0 : .7 * Math.sin(T * .37 + this.ph), 0);
      const fl = this.st === 'do' && this.to.y !== null ? 0 : .04 * Math.sin(T * 1.4 + this.ph); p.root.position.set(this.X, this.Y + fl, this.Z); p.root.rotation.set(0, this.yaw + this.tw.x, 0); p.tilt.rotation.set(this.tilt, 0, (sp.tilt === 2 && this.st === 'swim' ? Math.PI : .03 * Math.sin(T + this.ph)) + this.rl.x); p.step(T);
      if (this.say < 0 && !room.stare && !room.pick) { this.say = rr(9, 26); if (Math.abs(this.x - room.x) < room.vw * .85 && room.quiet <= 0) { room.quiet = 2.6; const L = LC.TXT.own(this.rec, 'live'); if (L && L.length) this.speak(pick(L)); } }
    }
    speak(t) { this.talk = Math.min(1.8, .4 + t.length * .045); LC.emit('live', this, t); }
    head(v) { const b = this.p.b.head || this.p.b.neck || this.p.b.hips; if (b) { b.getWorldPosition(v); v.y += this.h * .17; } else v.set(this.x, this.y + this.h * .4, this.z); return v; }
    dispose() { this.free(); this.p.dispose(); }
  }

  /* зайти: list — кто живёт, night — ночью они смотрят */
  room.enter = function (list, lv, night) {
    room.setLevel(lv); room.on = true; room.night = !!night; room.stare = false; room.story = false; room.pick = null; room.quiet = 2; room.idle = 0; room.x = room.tx = 0; room.zoom = 0; room.food = null; room.smile = 0;
    const have = new Map(room.folk.map((g) => [g.rec.id, g])); room.folk.filter((g) => !list.includes(g.rec)).forEach((g) => g.dispose()); room.folk = list.map((r) => have.get(r.id)).filter((g) => g && list.includes(g.rec)); room.queue = list.filter((r) => !have.has(r.id) || !list.includes(have.get(r.id).rec));
    room.folk.forEach((g) => { g.x = clamp(g.x, -room.L.W / 2 + .5, room.L.W / 2 - .5); if (g.st === 'stare') g.go(); else if (room.lv !== g.lv) g.go(); g.lv = room.lv; }); for (let i = 0; i < 2 && room.queue.length; i++) room.one(); room.cam.position.set(0, room.cy, room.D);
  };
  room.one = function () { const r = room.queue.shift(); if (!r) return; const g = new Guest(r); g.lv = room.lv; room.folk.push(g); if (g.st === 'drop') { room.bub.puff(g.x, room.wl - .3, g.z, 6, .6, .06, 1.2); LC.emit('sfx', 'splish'); } };
  room.leave = function () { room.on = false; room.pick = null; };
  room.remove = function (rec) { const i = room.folk.findIndex((g) => g.rec === rec); if (i >= 0) { const g = room.folk[i]; room.bub.puff(g.x, g.y, g.z, 12, .8, .06, 1.4); g.dispose(); room.folk.splice(i, 1); } room.queue = room.queue.filter((r) => r !== rec); room.pick = null; };
  /* все к стеклу. Молча */
  room.look = function () { if (room.stare || room.folk.length < 2) return; room.stare = true; const n = room.folk.length, L = room.L, per = L.jar ? 3 : Math.max(4, Math.ceil(n / 2)); room.folk.forEach((g, i) => { g.free(); g.st = 'stare'; g.t = 0; const row = Math.floor(i / per), k = Math.min(per, n - row * per), u = k > 1 ? (i % per) / (k - 1) * 2 - 1 : 0, w = L.jar ? 1.05 : Math.min(L.W / 2 - .6, k * .42); g.gx = u * w + row * .2; g.gz = (L.jar ? -.7 : -.35) - row * .6; g.gy = g.h * .5 + .12 + row * .45; }); LC.emit('stare', true); };
  room.wake = function () { if (!room.stare) return; room.stare = false; room.folk.forEach((g) => { g.scare = .6; g.go(); }); LC.emit('stare', false); };
  room.feed = function () { const c = room.cam.position, y = room.wl; room.food = { x: room.x, y: y - 1.2 }; for (let i = 0; i < 4; i++) LC.after(i * .16, () => room.crumb.burst(room.x + rr(-.6, .6), y - .1, -room.L.D * .45, 9, 1.1, .055)); void c; room.wake(); room.folk.forEach((g) => { g.free(); g.st = 'eat'; g.t = 0; }); };

  /* провёл пальцем — закрутил воду, а с ней и жильцов */
  room.stir = function (nx, ny, dx, dy) {
    if (room.stare) return; const c = room.cam, f = Math.tan(c.fov * Math.PI / 360); let hit = 0;
    for (const g of room.folk) { v3.set(g.X, g.Y, g.Z).project(c); const T = 1 / ((c.position.z - g.Z) * f), qx = (v3.x - nx) * c.aspect, qy = v3.y - ny, d = Math.hypot(qx, qy) / Math.max(.1, g.h * .7 * T); if (d > 1.3) continue; const k = (1.3 - d) * 3.4 / T; g.push(dx * c.aspect * k, dy * k, (dx * c.aspect * qy - dy * qx) * T * k * 5); hit = Math.max(hit, Math.hypot(dx * c.aspect, dy) * k); if (rnd() < .12) room.bub.puff(g.X, g.Y, g.Z, 2, .3, .04, 1); }
    if (hit > .35 && (room.st = room.st || 0) < LC.time.t) { room.st = LC.time.t + .35; LC.emit('sfx', 'splish'); }
  };
  /* теснота: друг сквозь друга, сквозь мебель и сквозь стекло никто не проходит */
  const N = V3(), move = (g, x, y, z) => { g.dx += x; g.dy += y; g.dz += z; LC.shove(g.B, x, y, z); };
  function walls(g) {
    const L = room.L, seat = g.home; let dz = 0, zmax = 0, dy = 0, px = 0, pz = 0;
    for (const s of g.B) {
      if (L.jar) { const q = Math.hypot(s.x, (s.z + 1.8) / .96), R = 1.93 - s.r; if (q > R && q > .01) { const k = (R - q) / q; if (Math.abs(s.x * k) > Math.abs(px)) px = s.x * k; if (Math.abs((s.z + 1.8) * k) > Math.abs(pz)) pz = (s.z + 1.8) * k; } }
      else { const X = L.W / 2 - .06 - s.r; if (s.x > X && X - s.x < px) px = X - s.x; if (s.x < -X && -X - s.x > px) px = -X - s.x; const over = s.z + s.r + .05; if (over > zmax && !/^hand/.test(s.name)) zmax = over; if (s.z - s.r < -L.D + .1) dz = Math.max(dz, -L.D + .1 - s.z + s.r); }
      if (!seat && room.rel) { let f = room.rel.front(s.x, s.y, s.r * .9); if (g.st === 'swim' || g.st === 'eat') f = Math.max(f, room.rel.front(s.x + g.vx * .6, s.y + g.vy * .6, s.r * .9)); if (f > s.z) dz = Math.max(dz, f - s.z); } if (!seat && s.y - s.r < .05) dy = Math.max(dy, .05 - s.y + s.r); else if (s.y + s.r > L.H - .12) dy = Math.min(dy, L.H - .12 - s.y - s.r);
    }
    if (zmax > 0) dz = -zmax; if (px || dy || dz || pz) move(g, px, dy, dz + pz);
  }
  function crowd() {
    const F = room.folk, n = F.length; let loud = 0;
    for (const g of F) { g.p.root.updateMatrixWorld(true); g.B = LC.blobs(g.p); g.dx = g.dy = g.dz = 0; g.home = !!g.spot && (g.st === 'do' || Math.hypot(g.gx - g.x, g.gy - g.y) < .9); g.hard = g.home && g.st === 'do' && g.to.y !== null; }
    for (let it = 0; it < 4; it++) {
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const a = F[i], b = F[j]; if (Math.hypot(b.X - a.X, b.Y - a.Y) > (a.h + b.h) * (a.sp.long || b.sp.long ? 1.2 : .72)) continue; const D = LC.apart(a.B, b.B, N); if (!D) continue;
        /* оба сидят рядом — чуть отодвигаются вдоль лавки */
        if (a.hard && b.hard) { const s = (b.X >= a.X ? 1 : -1) * D * .4; if (Math.abs(a.o.x + a.dx - s) < .2) move(a, -s, 0, 0); if (Math.abs(b.o.x + b.dx + s) < .2) move(b, s, 0, 0); continue; } const ka = a.hard ? 0 : b.hard ? 1 : .5, kb = 1 - ka, q = D * .75;
        move(a, -N.x * q * ka, -N.y * q * ka, -N.z * q * ka); move(b, N.x * q * kb, N.y * q * kb, N.z * q * kb); if (it) continue; const v = (a.ov.x - b.ov.x) * N.x + (a.ov.y - b.ov.y) * N.y; if (v > 0) { a.ov.x -= N.x * v * ka; a.ov.y -= N.y * v * ka; b.ov.x += N.x * v * kb; b.ov.y += N.y * v * kb; if (v > .6) { a.rl.kick(-v * 2); b.rl.kick(v * 2); a.fright = b.fright = .4; loud = 1; } }
      }
      for (const g of F) if (g.st !== 'drop') walls(g);
    }
    for (const g of F) { g.fresh--; if (!g.dx && !g.dy && !g.dz) continue; const l = Math.hypot(g.dx, g.dy, g.dz), k = l > .17 && !(g.fresh > 0) ? .17 / l : 1; g.o.x += g.dx * k; g.o.y += g.dy * k; g.o.z += g.dz * k; const r = g.p.root; r.position.x += g.dx * k; r.position.y += g.dy * k; r.position.z += g.dz * k; }
    if (loud && (room.bt || 0) < LC.time.t) { room.bt = LC.time.t + .2; LC.emit('sfx', 'bonk'); }
  }

  /* палец на экране (−1..1): кого тронули */
  room.tap = function (nx, ny) {
    const k = LC.post.sceneScale(nx, ny, room.cam.aspect);
    nx *= k; ny *= k;
    room.idle = 0; if (room.stare) { room.wake(); return null; } let best = null, bd = 1; const a = room.cam.aspect;
    for (const g of room.folk) { v3.set(g.X, g.Y, g.Z).project(room.cam); const T = 1 / ((room.cam.position.z - g.Z) * Math.tan(room.cam.fov * Math.PI / 360)), dx = (v3.x - nx) / Math.max(.09, g.h * .34 * T / a * (g.sp.long ? 2.4 : 1)), dy = (v3.y - ny) / Math.max(.08, g.h * .6 * T), d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = g; } }
    if (best) { room.pick = best; best.t = 0; best.push(rr(-.25, .25), .35, rr(-1.4, 1.4)); return best; }
    /* постучал по стеклу */
    const x = room.cam.position.x + nx * room.vw; for (const g of room.folk) if (Math.abs(g.X - x) < 2.2) { g.scare = 1; g.push(clamp((g.X - x) * 1.2, -1.1, 1.1), rr(-.2, .5), rr(-1.6, 1.6)); if (rnd() < .6) g.go(); } return null;
  };

  /* ------------------------------------------------------------------ */
  room.update = function (dt) {
    const c = room.cam, T = LC.time.t, L = room.L; if (room.story) { room.idle = 0; room.quiet = 3; } else { room.idle += dt; room.quiet -= dt; } if (room.queue.length && (room.qt = (room.qt || 0) - dt) < 0) { room.qt = LC.lowEnd ? .22 : .13; room.one(); }
    room.x = damp(room.x, room.tx, 7, dt); let x = room.x, y = room.cy, D = room.D; const g = room.pick; room.zoom = damp(room.zoom, g ? 1 : 0, 4.5, dt);
    if (g) { room.zx = g.X; room.zy = g.Y; room.zz = g.Z; room.zh = g.h; } if (room.zoom > .01 && room.zh) { const p = c.aspect < 1, low = !p && LC.game.h < 480, d = (room.zh * (p ? 1.35 : low ? 1.2 : 1.05)) / Math.tan(c.fov * Math.PI / 360) + room.zz; x = lerp(x, room.zx + (p ? 0 : room.zh * .75), room.zoom); y = lerp(y, room.zy + room.zh * (p ? -.36 : low ? .1 : -.05), room.zoom); D = lerp(D, Math.max(.7, d), room.zoom); }
    c.position.set(x + Math.sin(T * .5) * .02, y + Math.sin(T * .8) * .02, D); c.rotation.set(.004 * Math.sin(T * .7), .006 * Math.sin(T * .4), .004 * Math.sin(T * .43));
    /* отражение едет вместе с тобой, но чуть отстаёт */
    const k = room.me.userData.k || 1; room.me.position.set(damp(room.me.position.x, x * .5 + (c.aspect < 1 ? 0 : -room.vw * .28), 3, dt), y - k * (c.aspect < 1 ? .5 : .8), .06); room.glassMat.opacity = (room.night ? .22 : .13) * (1 - room.zoom); room.me.visible = room.glassMat.opacity > .01;
    if (!room.stare && room.night && room.idle > 9 && !g && room.folk.length > 1 && !room.queue.length) room.look(); void L;
  };
  room.step = function () {
    const T = LC.time.sm, dt = 1 / LC.time.fps, U = LC.U; U.uSm.value = T; U.uBoil.value = Math.floor(T * 6) * .37; for (const g of room.folk) g.step(T, dt); crowd();
    /* улыбается, если долго стоять */
    const sm = room.idle > 14 && Math.sin(T * .35) > -.2; if (sm !== room.sm) { room.sm = sm; room.faces[0].root.visible = !sm; room.faces[1].root.visible = sm; } const f = room.faces[sm ? 1 : 0]; f.gx = sm ? [0, 0] : [.3 * Math.sin(T * .5), .3 * Math.sin(T * .5 + .4)]; f.gy = [0, 0]; f.step(T);
    if (rnd() < .3) { const x = pick([-.3, .34]) * room.L.W * (room.L.jar ? .4 : 1); room.bub.puff(x, .3, -room.L.D * .8, 2, .3, .04, 3); } room.bub.step(dt); room.crumb.step(dt); LC.needShadow = true;
  };
  room.apply = function () {
    const U = LC.U, n = room.night, D = room.cam.position.z; U.uFogHigh.value.set(n ? '#1f6a78' : '#4fb0b0'); U.uFogLow.value.set(n ? '#123f52' : '#2f8a8c'); U.uFogNear.value = D - .1; U.uFogFar.value = D + room.L.D * 2.6; U.uFogMax.value = .75; U.uRim.value.set(n ? '#a8e8f0' : '#e8fff0'); U.uRimK.value = .42; U.uCaust.value = .5; U.uExpo.value = n ? .96 : 1.05; U.uSat.value = 1.14;
    room.key.color.set(n ? '#a9c4e8' : '#ffe9c8'); room.key.intensity = n ? 1.05 : 2.2; room.hemi.color.set(n ? '#7fa8c8' : '#d8f0e4'); room.hemi.groundColor.set('#6a4a44'); room.hemi.intensity = n ? .85 : 1.35; room.fill.color.set('#ffb468'); room.fill.intensity = .55; room.fill.position.set(-6, 1, 4); room.lamp.color.set(n ? '#bfeaff' : '#e8fff0');
  };
})();
