/* Под водой: ведём крючок, смотрим, кто подплыл. */
(function () {
  'use strict';
  const LC = window.LC, S = LC.S, TAU = LC.TAU;
  const { lerp, sat, clamp, smooth, damp, Rng, noise3 } = LC;
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const habits = LC.habits;
  const under = LC.under = { live: false, list: [], pool: [], drops: [], waves: 0 };

  /* ------------------------------------------------------------------ */
  /* Глубина в метрах и высота в сцене                                    */
  /* ------------------------------------------------------------------ */
  const ZH = 18, DEP = [0, 20, 60, 150, 400, 666], BOT = -90, SKYH = 108, HOLE = BOT - 1.93; /* HOLE — низ «неба» под люком */
  under.BOT = BOT; under.ZH = ZH;
  under.depthOf = (y) => { const q = Math.max(0, -y); if (q >= 90) return 666 + (q - 90) * 6000 / SKYH; const i = Math.floor(q / ZH); return lerp(DEP[i], DEP[i + 1], q / ZH - i); };
  under.yOf = (d) => { if (d >= 666) return BOT - (d - 666) * SKYH / 6000; for (let i = 0; i < 5; i++) if (d <= DEP[i + 1]) return -(i + (d - DEP[i]) / (DEP[i + 1] - DEP[i])) * ZH; return BOT; };
  under.zoneAt = (y) => clamp(Math.floor(-y / ZH), 0, 5);

  const MOOD = [
    { hi: '#8fe0cf', lo: '#1a7f8c', fn: 3.2, ff: 9.5, key: '#fff3cc', kI: 2.7, sky: '#c4f2e2', gnd: '#2f7473', hI: 1.75, rim: '#dcfff0', cau: .85, expo: 1.02, lamp: 0 },
    { hi: '#3f9ba6', lo: '#113c4e', fn: 3, ff: 9.5, key: '#c4ead8', kI: 1.75, sky: '#86c8ce', gnd: '#1c4250', hI: 1.3, rim: '#a4e6e4', cau: .3, expo: 1.05, lamp: .5 },
    { hi: '#33699c', lo: '#10294a', fn: 2.9, ff: 9, key: '#8fb8e0', kI: 1.0, sky: '#6a9acb', gnd: '#1b3654', hI: 1.15, rim: '#8cc0f0', cau: 0, expo: 1.1, lamp: 1 },
    { hi: '#5d3b7c', lo: '#1c102c', fn: 2.8, ff: 11, key: '#c08ac8', kI: .85, sky: '#9a70b6', gnd: '#382148', hI: 1.3, rim: '#c88ad8', cau: 0, expo: 1.15, lamp: 1.15 },
    { hi: '#4b3c27', lo: '#150f0a', fn: 2.6, ff: 10, key: '#d8b888', kI: .6, sky: '#a08660', gnd: '#33261a', hI: 1.1, rim: '#d8b070', cau: 0, expo: 1.18, lamp: 1.3 },
    { hi: '#8fd0dc', lo: '#ffd6ae', fn: 9, ff: 40, key: '#fff0d0', kI: 2.6, sky: '#ffe8d0', gnd: '#c8a0a0', hI: 1.9, rim: '#fff2dc', cau: 0, expo: 1.02, lamp: 0 }
  ];
  const COLK = ['hi', 'lo', 'key', 'sky', 'gnd', 'rim'], NUMK = ['fn', 'ff', 'kI', 'hI', 'cau', 'expo', 'lamp'];
  for (const m of MOOD) for (const k of COLK) m[k] = new THREE.Color(m[k]);
  const now = {}; for (const k of COLK) now[k] = new THREE.Color(); under.mood = now;
  function mood(y) {
    const q = clamp(-y / ZH, 0, 5.99), i = Math.floor(q), f = q - i, a = MOOD[i], hard = i === 5 || (i === 4 && f > .5);
    let b = a, t = 0; if (!hard && f > .7 && i < 4) { b = MOOD[i + 1]; t = smooth(.7, 1.3, f); } else if (!hard && f < .3 && i > 0) { b = MOOD[i - 1]; t = 1 - smooth(-.3, .3, f); }
    for (const k of COLK) now[k].copy(a[k]).lerp(b[k], t); for (const k of NUMK) now[k] = lerp(a[k], b[k], t);
  }

  /* ------------------------------------------------------------------ */
  /* Стена и всё, что на ней стоит                                        */
  /* ------------------------------------------------------------------ */
  const CH = 9, NW = 10;                       /* высота куска, кусков со стеной */
  const wallZ = (x, y) => -4.3 + 1.15 * noise3(x * .21, y * .19, 3.3) + .5 * noise3(x * .62, y * .55, 9.1) + .16 * noise3(x * 1.7, y * 1.6, 5.2) + Math.pow(Math.max(0, Math.abs(x) - 6), 2) * .05;
  function wallShape(w, y0, y1, nx, ny) {
    const p = [], t = [], I = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = lerp(-w, w, i / nx), y = lerp(y0, y1, j / ny); p.push(x, y, wallZ(x, y)); t.push(j / ny); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; if ((i + j) % 2) I.push(a, b, d, a, d, c); else I.push(a, b, c, b, d, c); }
    return { p, t, i: I };
  }
  function wallColor(z, z2, k) {
    const a = LC.rgb(z.a), b = LC.rgb(z.b), a2 = LC.rgb(z2.a), b2 = LC.rgb(z2.b);
    return (x, y, Z, t) => { const n = noise3(x * .35, y * .9, 1.7) + .5 * noise3(x * 1.3, y * 2.4, 4.4), q = sat(.5 + n * .9), m = k ? smooth(.55, 1, 1 - t + noise3(x * .4, 7, 1) * .2) : 0, st = smooth(.3, .42, Math.abs(noise3(x * .12, y * 1.15, 8.8)) * 2) * .82 + .18; void Z; const c = [0, 0, 0]; for (let i = 0; i < 3; i++) c[i] = lerp(lerp(b[i], a[i], q), lerp(b2[i], a2[i], q), m) * (.62 + .38 * st); return c; };
  }
  const chunks = under.chunks = [];
  function buildChunk(n) {
    const g = new THREE.Group(), zi = n < NW ? Math.floor(n / 2) : 5, half = n % 2, kit = LC.zoneKit[zi], y1 = -n * CH, y0 = y1 - CH, sc = new LC.Sculpt(900 + n * 13, { lump: .012, freq: 2 }), r = sc.rng;
    const put = (id, x, y, o) => { const P = LC.PROPS[id]; if (P) P(sc, x, y, (o && o.z !== undefined ? o.z : wallZ(x, y) + .62), r, o && o.w, o && o.h); };
    if (n < NW) {
      sc.add(wallShape(15, y0 - .5, y1 + .5, 46, 15), { color: wallColor(kit, LC.zoneKit[Math.min(4, zi + 1)], half), lump: 0 });
      /* бугры, чтобы стена не была плоской */
      for (let i = 0; i < 7; i++) { const x = r.range(-11, 11), y = r.range(y0, y1); sc.add(S.ball(13, 9), { at: [x, y, wallZ(x, y) - .15], scale: [r.range(.7, 1.7), r.range(.35, .8), r.range(.4, .75)], color: LC.marble(kit.a, kit.b, 1.2), lump: .09, freq: 1.5 }); }
    }
    let taken = [];
    if (zi === 1) { const s = half ? -1 : 1; put('house', s * 5.6, y0 + .7, { z: -3.5, w: 5.2, h: 7.6 }); taken.push(s > 0 ? 2 : 0, s > 0 ? 5 : 3); }
    if (zi === 2 && half) { put('lift', -4.6, y0 + 4, { z: -3.1 }); taken.push(0, 3); }
    if (zi === 5 && half) { put('sunDown', r.range(-4, 4), y0 + 3, { z: -9 }); }
    if (zi === 3 && half) { taken.push(1, 4); }
    /* шесть мест: три столбца в два ряда */
    const slots = r.shuffle([0, 1, 2, 3, 4, 5].filter((q) => !taken.includes(q))), items = r.shuffle(kit.items), N = zi === 4 && half ? 2 : Math.min(slots.length, kit.n + (r.chance(.4) ? 1 : 0));
    for (let i = 0; i < N; i++) { const q = slots[i], x = [-4.4, 0, 4.4][q % 3] + r.range(-1.1, 1.1), y = y0 + (q > 2 ? 5.6 : 1.3) + r.range(-.5, .8); if (zi === 4 && half && q < 3) continue; put(items[i % items.length], x, y, zi === 5 ? { z: r.range(-7, -2.6) } : null); }
    for (let i = 0; i < (kit.weed || 0); i++) { const x = r.range(-8, 8), y = r.range(y0 + .5, y1 - 1.5); LC.PROPS.weed(sc, x, y, wallZ(x, y) + .3, r); }
    /* по бокам, подальше: силуэты, чтобы было куда всматриваться */
    if (n === NW - 1) floor(sc, r);
    if (n === NW) otherSide(sc, r, g);
    const m = sc.mesh(LC.mat.big2 || (LC.mat.big2 = LC.clayMaterial({ boil: 0, tex: .62, bump: .95 })), { cell: .16, ao: .7 }); m.castShadow = false; m.receiveShadow = true; g.add(m); g.rel = LC.relief(m.geometry, -9, 9, y0 - .7, y1 + .7);
    if (zi === 3 && half) sleeper(g, y0 + 4.4);
    g.visible = false; under.scene.add(g); chunks[n] = g; return g;
  }
  const need = () => { const a = []; const y = under.cam.position.y; for (let n = Math.max(0, Math.floor((-y - 7) / CH)); n <= Math.floor((-y + 9.5) / CH); n++) if (under.passed || n < NW) a.push(n); return under.passed && y < BOT - 1 ? a.filter((n) => n >= NW) : a; };
  function showChunks() { const w = need(); for (const n of w) if (!chunks[n]) buildChunk(n); for (const k in chunks) if (chunks[k]) { chunks[k].visible = w.includes(+k); if (+k > NW && w.length && Math.abs(+k - w[0]) > 5) { const g = chunks[k]; under.scene.remove(g); g.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); delete chunks[k]; } } }
  /* лепит следующий кусок заранее, пока игрок на пирсе; maxDepth — докуда леска */
  under.prebuild = (maxDepth) => { const last = Math.min(NW + 1, Math.floor(-under.yOf(maxDepth) / CH)); for (let n = 0; n <= last; n++) if (!chunks[n] && (n < NW || maxDepth > 666)) { buildChunk(n); return true; } return false; };

  /* спящий великан в скале: это он дышит */
  function sleeper(g, y) {
    const sc = new LC.Sculpt(1201, { lump: .03 }); LC.PROPS.sleeper(sc, 0, 0, 0, sc.rng); const m = sc.mesh(LC.mat.big2, { cell: .12 }); m.castShadow = false; m.position.set(0, y, -3.3); g.add(m); under.sleeper = m;
  }
  /* дно и люк */
  function floor(sc, r) {
    const c = LC.marble('#54462f', '#33291c', .8), y = BOT; sc.add(S.box(32, 1.2, 12, .3, 16), { at: [0, y - .9, -.5], color: c, lump: .14, freq: .7 });
    for (let i = 0; i < 16; i++) { const x = r.range(-9, 9); sc.add(S.ball(10, 7), { at: [x, y - .28, r.range(-3.6, .1)], scale: [r.range(.3, .9), r.range(.1, .25), r.range(.3, .7)], color: c, lump: .06 }); }
    for (const [id, x] of [['boat', -4.6], ['shoes', 4.7], ['grave', -1.6], ['hands', 6.6], ['grave', 5.8]]) LC.PROPS[id](sc, x, y - .2, -2.7 + r.range(-.3, .3), r);
  }
  function hatch() {
    const g = new THREE.Group(), sc = new LC.Sculpt(1301, { lump: .01 }), c = LC.marble('#6a4a2c', '#4d351f', 3);
    sc.add(S.box(1.5, .12, 1.1, .04, 3), { at: [0, 0, 0], color: '#2f2417' }); const l = new LC.Sculpt(1302, { lump: .012 });
    for (let i = 0; i < 5; i++) l.add(S.box(.25, .08, .96, .025, 2), { at: [-.52 + i * .26, 0, .48], color: c }); for (const z of [.18, .78]) l.add(S.box(1.3, .05, .09, .015, 2), { at: [0, .055, z], color: '#3a3a3c', gloss: .4 });
    l.add(S.torus(.1, .022, 18, 7), { at: [0, .1, .62], rot: [.35, 0, 0], color: '#8a6a3a', gloss: .6 }); l.add(S.ball(10, 5), { at: [.3, .055, .5], scale: [.05, .012, .06], color: '#120d0c', lump: 0 });
    sc.add(S.ball(16, 9), { at: [0, -.42, -.1], scale: [1.15, .42, .8], color: LC.marble('#54462f', '#33291c', .8), lump: .05 }); const s = new LC.Sculpt(1303, { lump: 0 }); /* под крышкой не земля, а небо: светит в щели, а когда открыто — столбом */
    s.add(S.box(1.24, .02, .9, .004, 6), { at: [0, .076, 0], color: (x, y, z) => LC.mix(LC.rgb('#fff3c4'), LC.rgb('#8fd3dc'), smooth(.2, .75, Math.hypot(x, z * 1.3))), glow: 1 });
    const bm = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 1, 6), LC.flatMaterial({ blending: THREE.AdditiveBlending, frag: 'float e = smoothstep(0., .3, vUv.x) * smoothstep(1., .7, vUv.x) * pow(1. - vUv.y, 1.4) * smoothstep(0., .3, vUv.y); float n = texture2D(uClayTex, vec2(vWP.x * .2 + uSm * .03, vWP.y * .12)).b; gl_FragColor = vec4(vec3(1., .93, .7) * e * (.55 + n * .7) * .62, 1.);' })), bp = bm.geometry.attributes.position; for (let i = 0; i < bp.count; i++) { const v = bp.getY(i) + .5; bp.setXYZ(i, bp.getX(i) * lerp(1.2, 2.5, v), v * 3.1, 0); } bm.position.set(1.7, BOT - .3, -.3); bm.visible = false; under.scene.add(bm);
    g.add(sc.mesh(LC.mat.still, { cell: .05 })); const li = l.mesh(LC.mat.still, { cell: .05 }), lt = s.mesh(LC.mat.still, { ao: 0 }); li.position.set(0, .085, -.48); lt.castShadow = false; g.add(li, lt); g.position.set(1.7, BOT + .12, -.75); g.rotation.x = .82; g.userData = { li, lt, bm }; under.scene.add(g); return g;
  }
  /* по ту сторону сосед сидит прямо на ладони */
  function otherSide(sc, r, g) {
    const y = BOT - 7.2, z = -1.9, wood = LC.marble('#8a5f42', '#6d4630', 3); sc.add(S.box(40, .6, 14, .2, 10), { at: [0, BOT - 1.6, -4], color: LC.marble('#9fd8dc', '#6fb8c4', .5), lump: .16, freq: .5 });
    const hand = under.perch = LC.makeBigHand({ arm: 9, skin: '#bd8b75', sleeve: '#537979', dirt: .32 });
    hand.root.position.set(2.78, y + .17, z - .12);
    hand.root.rotation.set(.05, -.14, .09);
    hand.mesh.frustumCulled = false;
    hand.set(.15, .12);
    g.add(hand.root);
    const q = LC.Q; LC.Q = .8; const p = under.him = new LC.Person({ sp: 'you', seed: 3, v: '' }); LC.Q = q; p.k *= 1.45; p.mesh.scale.setScalar(p.k); p.pivot([0, p.m.hip, 0]); p.setPose('sit'); p.root.position.set(2.35, y - .22, z + .41); p.root.rotation.set(0, -.55, Math.PI); g.add(p.root); p.step(0);
    const rod = new LC.Sculpt(1311, { lump: .003 }); rod.add(S.tube([[0, 0, 0], [-.5, -.42, .35], [-1.35, -.66, .85]], [.03, .02, .008], { radial: 7, segs: 10 }), { color: wood }); const m = rod.mesh(LC.mat.still, { ao: 0 }); m.position.set(2.2, y - .42, z + .75); g.add(m); under.himTip = V3(.85, y - 1.08, z + 1.6);
    const ho = new LC.Sculpt(1312, { lump: .02, freq: 7 }); ho.add(S.torus(.13, .045, 20, 8), { color: '#eefaf4' }); const hm = under.hole = ho.mesh(LC.mat.still, { ao: 0 }); hm.castShadow = false; hm.position.y = HOLE; g.add(hm);
    void r;
  }

  /* ------------------------------------------------------------------ */
  /* Поверхность снизу, лучи, взвесь                                      */
  /* ------------------------------------------------------------------ */
  function buildTop() {
    const g = new THREE.Group(), sc = new LC.Sculpt(1001, { lump: .015 }), w = LC.marble('#6b4732', '#4d3224', 3);
    for (const [x, z, h] of [[-1.3, -1.5, 4.6], [1.4, -1.6, 5.4], [-1.1, -3.0, 6.4], [1.7, -3.1, 6]]) { sc.add(S.tube([[x, .6, z], [x + .05, -h * .5, z], [x - .03, -h + .72, z - .19]], [.15, .14, .16], { radial: 10, segs: 9 }), { color: w }); for (let i = 0; i < 7; i++) { const a = r01() * TAU; sc.add(S.lathe([[0, .06], [.025, .055], [.055, 0], [0, 0]], 7), { at: [x + Math.cos(a) * .15, -r01() * h, z + Math.sin(a) * .15], rot: [Math.PI / 2, 0, -a - Math.PI / 2], order: 'ZYX', color: '#d8d0bc' }); } }
    /* мостик стоит на ногах. На чужих */
    const skin = '#d9a07c', FEET = [[-1.3, -1.5, 4.6, 'boot', '#3f6a3a', '#3f6a3a'], [1.4, -1.6, 5.4, 'bare', skin, skin], [-1.1, -3.0, 6.4, 'sandal', '#6a4527', '#ece6d6'], [1.7, -3.1, 6, 'polish', '#2a2024', '#33343c']];
    for (const [x, z, h, shoe, c, leg] of FEET) {
      const X = x - .03, Z = z - .2, y = -h - .62, back = wallZ(X, y), K = 2.9;
      sc.add(S.tube([[X, y + .3, Z], [X, y + .72, Z + .01], [X, y + 1.25, Z]], [.15, .19, .2], { radial: 14, segs: 9, cr: 2 }), { color: leg, lump: .01 }); sc.add(S.torus(.2, .035, 20, 7), { at: [X, y + 1.27, Z], color: leg === skin ? '#8a5f42' : LC.shade(LC.rgb(leg), .8), lump: .006 });
      const o0 = sc.off, m0 = sc.mul; sc.off = [X, y, Z]; sc.mul = K; LC.parts.addShoe(sc, { shoe, shoeC: c, sock: '#ece6d6' }, x < 0 ? -1 : 1, [0, 0, 0], 0, skin, .062); sc.off = o0; sc.mul = m0;
      sc.add(S.ball(18, 11), { at: [X, y - .3, (Z + back) / 2 + .25], scale: [.85, .34, (Z - back) / 2 + .75], color: LC.marble('#c9a268', '#a37d48', 1.4), lump: .08, freq: 1.6 });
    }
    for (let i = 0; i < 9; i++) sc.add(S.plank(3.6, .1, .22, .03, 5), { at: [.1, .55, -3.2 + i * .24], color: w });
    const m = sc.mesh(LC.mat.still, { cell: .1 }); m.castShadow = false; g.add(m);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(60, 40, 1, 1), LC.flatMaterial({ transparent: false, depthWrite: true, uniforms: { uSkyC: { value: new THREE.Color('#f3ffe2') } }, fragPars: 'uniform vec3 uSkyC;', frag: `
      vec2 q = vWP.xz; float a = texture2D(uClayTex, q * .09 + vec2(uSm * .012, 0.)).b, b = texture2D(uClayTex, q * .17 - vec2(0., uSm * .017)).b; float c = lcCaustic(mod(q * 1.1, 6.2831) - 250., uSm * .6 + 11.);
      vec3 col = mix(uFogHigh * .8, uSkyC, smoothstep(.88, 1.42, a + b * .5 + c * .42)); gl_FragColor = vec4(lcOut(lcFog(col, vWP)), 1.);` })); s.rotation.x = Math.PI / 2; s.position.set(0, .05, -6); s.frustumCulled = false; g.add(s);
    under.scene.add(g); return g;
  }
  let rs = 5; const r01 = () => { rs = (rs * 16807) % 2147483647; return rs / 2147483647; };
  function buildRays() {
    const g = new THREE.Group(), m = LC.flatMaterial({ blending: THREE.AdditiveBlending, uniforms: { uK: { value: 1 } }, fragPars: 'uniform float uK; uniform vec3 uRim;', frag: `
      float e = smoothstep(0., .35, vUv.x) * smoothstep(1., .65, vUv.x) * smoothstep(0., .5, vUv.y); float n = texture2D(uClayTex, vec2(vWP.x * .13 + uSm * .02, vUv.y * .2)).b; gl_FragColor = vec4(uRim * e * (.35 + n) * uK * .17, 1.);` });
    for (let i = 0; i < 6; i++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(.9 + (i % 3) * .5, 16), m); q.position.set(-5 + i * 2.1, -7.4, -2.6 + (i % 2) * 1.6); q.rotation.z = -.2 + (i % 3) * .05; g.add(q); }
    g.userData.m = m; under.scene.add(g); return g;
  }
  /* небо под водой: просто цвет тумана с мазками */
  function buildBack() {
    const m = LC.flatMaterial({ side: THREE.BackSide, transparent: false, frag: 'vec3 d = normalize(vWP - cameraPosition); vec4 a = texture2D(uClayTex, vec2(d.x * 1.1, d.y * 1.6)); gl_FragColor = vec4(lcOut(lcFogCol(d) * (.92 + .16 * a.b)), 1.);' }); m.depthWrite = false;
    const s = new THREE.Mesh(new THREE.SphereGeometry(60, 20, 14), m); s.renderOrder = -10; s.frustumCulled = false; under.scene.add(s); return s;
  }
  const specks = { n: 90, p: [] };
  function buildSpecks() {
    const sc = new LC.Sculpt(1101, { lump: .15, freq: 4 }); sc.add(S.ball(6, 5), { color: '#f0ead2', glow: .25 }); const m = specks.m = new THREE.InstancedMesh(sc.geometry({ ao: 0 }), LC.mat.still, specks.n); m.frustumCulled = false; m.castShadow = m.receiveShadow = false;
    for (let i = 0; i < specks.n; i++) specks.p.push([r01(), r01(), r01() * 4.6 - 3.4, .006 + r01() * r01() * .02, r01() * 6]); under.scene.add(m);
  }
  const M4 = new THREE.Matrix4();
  function stepSpecks(T) {
    const c = under.cam.position, W = 9, H = 8, e = M4.elements; e.fill(0); e[15] = 1; const up = under.zoneAt(c.y) === 5 ? -1 : 1;
    for (let i = 0; i < specks.n; i++) { const q = specks.p[i]; let x = (q[0] * W + Math.sin(T * .3 + q[4]) * .2 - c.x) % W, y = (q[1] * H - T * .11 * up * (.5 + q[0]) - c.y) % H; x = (x + W) % W - W / 2; y = (y + H) % H - H / 2; e[0] = e[5] = e[10] = q[3]; e[12] = c.x + x; e[13] = Math.min(-.05, c.y + y); e[14] = q[2]; specks.m.setMatrixAt(i, M4); }
    specks.m.instanceMatrix.needsUpdate = true;
  }

  /* ------------------------------------------------------------------ */
  /* Сборка                                                               */
  /* ------------------------------------------------------------------ */
  const glyphGeo = {};
  under.build = function () {
    const sc = under.scene = new THREE.Scene(); under.cam = new THREE.PerspectiveCamera(60, 1, .05, 90);
    const key = under.key = new THREE.DirectionalLight('#fff', 2.5); key.castShadow = true; key.shadow.mapSize.set(LC.lowEnd ? 1024 : 2048, LC.lowEnd ? 1024 : 2048); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 26 }); key.shadow.bias = -.0008; key.shadow.normalBias = .02; sc.add(key, key.target);
    under.hemi = new THREE.HemisphereLight('#fff', '#888', 1.5); sc.add(under.hemi); under.fill = new THREE.DirectionalLight('#9cc', .6); under.fill.position.set(-4, -2, 5); sc.add(under.fill); under.lamp = new THREE.PointLight('#ffd48a', 0, 7, 1.1); sc.add(under.lamp);
    under.back = buildBack(); under.top = buildTop(); under.rays = buildRays(); buildSpecks();
    under.hook = LC.makeHook(); under.hook.base = 1.12; under.hook.bare(false); sc.add(under.hook); under.hook.traverse((o) => { o.castShadow = true; });
    under.line = new LC.Rope(18, 5, '#f7f0dc', LC.mat.still, { glow: .4 }); sc.add(under.line.mesh); under.line2 = new LC.Rope(18, 5, '#f7f0dc', LC.mat.still, { glow: .4 }); under.line2.mesh.visible = false; sc.add(under.line2.mesh);
    under.bub = new LC.Splash(sc, 60, '#dff6f0', { g: 1.1, drag: 1.4, ceil: -.02, glow: .15 }); under.dust = new LC.Splash(sc, 40, '#c8b48a', { g: -.25, drag: 3, floor: -1e9 });
    for (const [k, c] of [['?', '#f2c53a'], ['!', '#e0452f']]) { const q = new LC.Sculpt(1400, { lump: .004 }); LC.text3d(q, k, { at: [0, 0, 0], h: .24, r: .034, color: c, wob: .4, gloss: .3 }); glyphGeo[k] = q.geometry({ ao: 0 }); }
    const h = new LC.Sculpt(1401, { lump: .004 }); h.add(S.puff(S.heart(.11), .07), { color: '#e0452f', gloss: .4 }); glyphGeo.love = h.geometry({ ao: 0 });
    const b = new LC.Sculpt(1402, { lump: .004 }); b.add(S.ball(12, 9), { scale: .05, color: '#ffffff', glow: .5 }); glyphGeo.dot = b.geometry({ ao: 0 }); under.dotMat = LC.rare.map((q) => LC.clayMaterial({ tint: q.c, tintK: 1 }));
    under.hatch = hatch(); under.stand = null; under.cam.position.set(0, -2, 5);
  };

  /* ------------------------------------------------------------------ */
  /* Люди                                                                 */
  /* ------------------------------------------------------------------ */
  const K = 1.3;           /* под водой люди чуть крупнее */
  const vh = new THREE.Vector3(), vb = new THREE.Vector3(), vl = new THREE.Vector3();
  let gid = 0;
  class Swimmer {
    constructor(info, x, y, z) {
      const Q = LC.Q; LC.Q = LC.lowEnd ? .5 : .62; const p = this.p = new LC.Person(info); LC.Q = Q; p.k *= K; p.mesh.scale.setScalar(p.k); p.center(); this.info = info; this.sp = LC.species[info.sp]; this.id = ++gid; p.mesh.castShadow = true; p.mesh.receiveShadow = true;
      this.h = p.height * p.k; this.roll = new LC.Spring(16, 2.1); this.glyph = new THREE.Mesh(glyphGeo['?'], LC.mat.still); this.glyph.visible = false; this.dot = new THREE.Mesh(glyphGeo.dot, under.dotMat[this.sp.rar]); this.dot.visible = false; this.reset(x, y, z);
    }
    reset(x, y, z) { habits.reset(this); this.x = x; this.y = y; this.z = z; this.vx = this.vy = 0; this.yaw = r01() * 3 - 1.5; this.tx = this.tilt0(); this.st = 'roam'; this.t = 0; this.int = 0; this.cool = .6 + r01(); this.goal = null; this.gt = 0; this.talkT = 0; this.muteT = 2 + r01() * 5; this.asked = false; this.near = 0; this.boss = this.prey = this.wasFriend = null; this.mark(null); this.side = r01() < .5 ? 1 : -1; this.seen = 0; this.dead = false; this.friend = null; this.hg = null; this.roll.x = this.roll.v = 0; this.hitT = 0; const s = under.scene; s.add(this.p.root, this.glyph, this.dot); this.p.scare = 0; this.p.mood = 0; this.p.setPose(this.sp.swim); this.put(1); }
    tilt0() { const t = this.sp.tilt; return t === 2 ? 0 : t < 0 ? -1.3 : t * 1.22; }
    /* расположить тело: a — насколько быстро повернуть */
    put(a) {
      const p = this.p, sp = this.sp, v = Math.hypot(this.vx, this.vy), close = this.st === 'sniff' || this.st === 'notice' || this.st === 'lunge' || this.st === 'gift' || (this.st === 'come' && Math.abs(under.hook.position.x - this.x) < .9);
      let yw = this.yaw, tx = this.tilt0();
      if (close) { const d = under.hook.position.x - this.x; yw = (d > 0 ? 1 : -1) * .85; if (tx > 0) tx = .3; else if (tx < 0) tx = -.25; } else if (this.sp.stare) { yw = .12 * this.side; } else if (v > .04) { yw = Math.atan2(this.vx, .28) * (sp.tilt < 0 ? -1 : 1); if (tx > 0) tx -= Math.asin(clamp(this.vy / Math.max(v, .15), -1, 1)) * .8; } else yw = this.yaw * .96;
      this.yaw += LC.angDiff(this.yaw, yw) * a; this.tx += (tx - this.tx) * a; const flip = this.down = (sp.tilt === 2) !== (under.zoneAt(this.y) === 5); /* вверх ногами */
      p.root.position.set(this.x, this.y + .02 * Math.sin(LC.time.sm * 1.9 + this.id), this.z); p.root.rotation.set(0, this.yaw, 0); p.tilt.rotation.set(this.tx, 0, (flip ? Math.PI : .05 * Math.sin(LC.time.sm * .9 + this.id)) + clamp(this.roll.step(1 / LC.time.fps), -2.4, 2.4));
    }
    /* стукнули: отлетел и закрутился */
    knock(vx, vy, w) { this.vx = clamp(this.vx + vx, -3, 3); this.vy = clamp(this.vy + vy, -3, 3); this.roll.kick(clamp(w, -9, 9)); }
    /* подсекли: крючок зацепил за одежду, и тело дёрнулось следом */
    snag() {
      const p = this.p, hk = under.hook, c = p.root.position.clone(), yaw = this.yaw; hk.bare(true); this.go('hooked'); this.mark(null); p.setPose('struggle'); p.mood = 0; p.scare = 1; p.hang(hk.hangW());
      const g = this.hg = new LC.Hang(p, { line: 0, g: 4.4, air: 2.7, lx: 1, lz: .7, face: this.side * .35 }); hk.hangAt(g.at); g.reset(); g.yaw = yaw; g.m.copy(c).lerp(g.at, .15); g.show();
    }
    head(v) { const p = this.p, b = p.b.head || p.b.neck || p.b.hips; if (b) { b.getWorldPosition(v); v.y += this.h * .16; } else v.set(this.x, this.y + this.h * .4, this.z); return v; }
    say(t, kind, force) { if (!t || (this.muteT > 0 && !force)) return; this.muteT = 5 + r01() * 7; this.talkT = Math.min(1.6, .4 + t.length * .045); LC.emit('say', this, t, kind || ''); }
    mark(k) { if (!k) { this.glyph.visible = false; return; } this.glyph.geometry = glyphGeo[k]; this.glyph.visible = true; this.gk = k; this.gs = 0; }
    go(st) { this.st = st; this.t = 0; }
    dispose() { const s = under.scene; s.remove(this.p.root, this.glyph, this.dot); this.p.dispose(); }
    park() { under.scene.remove(this.p.root, this.glyph, this.dot); }
    /* плыть к точке */
    swim(x, y, z, sp, dt) { const dx = x - this.x, dy = y - this.y, d = Math.hypot(dx, dy) || 1e-3, k = Math.min(1, d / .35) * sp; this.vx = lerp(this.vx, dx / d * k, .3); this.vy = lerp(this.vy, dy / d * k, .3); this.x += this.vx * dt; this.y = Math.min(-this.h * .55, this.y + this.vy * dt); this.z += (z - this.z) * Math.min(1, dt * 1.6); return d; }
    love() { return !!this.sp.legend || this.sp.bait.includes(under.bait) || under.bait === 'hope'; }

    step(T, dt) {
      const H = under.hook.position, hv = under.hv, sp = this.sp, p = this.p, dx = H.x - this.x, dy = H.y - .24 - this.y, d = Math.hypot(dx, dy), v = sp.v; this.t += dt; this.cool -= dt; this.muteT -= dt;
      const busy = under.biter && under.biter !== this, calm = under.calm, open = !busy && under.open;
      p.scare = 0;
      if (this.st === 'roam') {
        /* начальник ищет планктон */
        if (sp.hunts && this.cool < 0 && !busy) { let best = null, bd = 4.2; for (const o of under.list) if (o.info.sp === sp.hunts && o.st !== 'bite' && o.st !== 'hooked' && o.st !== 'eaten') { const q = Math.hypot(o.x - this.x, o.y - this.y); if (q < bd) { bd = q; best = o; } } if (best) { this.prey = best; this.go('hunt'); } }
        if (!this.goal || (this.gt -= dt) < 0) { const L = under.lead(this); this.goal = L || [clamp(under.cam.position.x + (r01() * 2 - 1) * under.rx, -6.4, 6.4), clamp(this.y + (r01() * 2.4 - 1.2), under.cam.position.y - under.vh * .95, under.cam.position.y + under.vh * .9), -1.7 + r01() * 1.7]; this.gt = 2.5 + r01() * 4; this.rest = !L && r01() < .22; }
        const special = habits.swim(this, T, dt, under);
        if (!special) {
        if (sp.stare) { this.vx = this.vy = 0; this.z += (-1.3 - this.z) * .1; } else if (this.rest) { this.vx *= .8; this.vy *= .8; this.x += this.vx * dt; this.y += this.vy * dt; } else if (this.swim(this.goal[0], this.goal[1], this.goal[2], v * .62 + .1, dt) < .3) this.goal = null;
        p.setPose(this.rest && sp.tilt > 0 ? 'float' : sp.swim); p.look(this.gazeX || 0, 0);
        }
        if (this.muteT < 0 && under.near(this, 3.2)) this.say(fresh(LC.TXT.own(this.info, 'under')), 'mumble');
        const R = habits.range(this, (this.love() ? 3.65 : 2.4) + under.up.lamp * .16 + (this.friend ? 3 : 0), under);
        if (open && this.cool < 0 && d < R && under.suitors() < 3 && hv < 3.2 && !under.route) { this.detail = 0; this.go(this.friend ? 'gift' : 'notice'); this.mark(this.friend === 'bad' ? '!' : this.friend ? 'love' : '?'); LC.emit('sfx', 'notice'); if (this.sp.legend) this.say(pick(LC.TXT.own(this.info,'under')), '', true);
          else if (r01() < .52 && !this.friend) this.say(LC.TXT.by(this.love() ? 'love' : 'notice', this.info), '', true); }
      } else if (this.st === 'notice') {
        this.vx *= .6; this.vy *= .6; p.look(sign(dx) * .5, clamp(dy, -1, 1)); habits.notice(this, under); if (this.t > habits.pause(this)) this.go('come');
      } else if (this.st === 'come') {
        if (busy) return this.flee(false);
        const R = .2 + this.h * .3, tx = H.x - this.side * R * (sp.tilt > 0 ? 1.1 : .95), ty = H.y - .3 - this.h * .16; if (d > 5.5 && !sp.legend) return this.flee(false);
        if (sp.stare) { /* эти двигаются, когда не видишь: рывком между кадрами */
          this.vx = this.vy = 0; if (this.t > 1.05) { this.t = 0; const k = Math.min(1, .75 / Math.max(.01, Math.hypot(tx - this.x, ty - this.y))); this.x += (tx - this.x) * k; this.y += (ty - this.y) * k; this.z += (-.12 - this.z) * k; LC.emit('sfx', 'creep'); if (k >= 1 || Math.hypot(tx - this.x, ty - this.y) < .12) this.go('sniff'); }
        } else { if (this.x < H.x - .3) this.side = 1; else if (this.x > H.x + .3) this.side = -1; if (habits.approach(this, tx, ty, d, dt, under) < (this.jam ? .5 : .17)) this.go('sniff'); }
        p.look(sign(dx) * .6, 0); this.fear(d, calm);
      } else if (this.st === 'sniff') {
        if (busy) return this.flee(false);
        const R = .2 + this.h * .3, tx = H.x - this.side * R * (sp.tilt > 0 ? 1.0 : .9), ty = H.y - .3 - this.h * .16; if (!sp.stare) this.swim(tx, ty, -.05, 1.6, dt); else { this.x += (tx - this.x) * .5; this.y += (ty - this.y) * .5; this.z += (-.1 - this.z) * .5; } if (d > 1.7) return this.go('come');
        const love = this.love(), nd = (love ? 1.1 : 2.35) / under.up.hook * (under.o.weather === 'rain' ? .64 : 1); p.setPose(sp.stare ? 'stand' : 'float'); p.look(sign(dx) * .8, -.15); this.int = clamp(this.int + (hv < 1.0 ? dt / nd : -dt * .55), 0, 1); habits.sniff(this, under); if (!this.near) { this.near = 1; LC.emit('sfx', 'sniff'); }
        if (love && this.gk !== 'love' && this.int > .25) this.mark('love');
        if (!love && !this.asked && this.int > .42) { this.asked = true; if (r01() < (LC.st.tut && !this.lured ? .18 : 0)) { this.say(LC.TXT.by('no', this.info, under.bait), '', true); LC.emit('sfx', 'nope'); this.mark(null); this.leave(); return; } }
        if (this.int >= 1 && open) { this.go('lunge'); this.mark('!'); LC.emit('sfx', 'lunge'); } else this.fear(d, calm);
      } else if (this.st === 'lunge') {
        if (busy) return this.flee(false); /* опоздал: печенька уже занята */
        this.x += (H.x - this.side * (.1 + this.h * .12) - this.x) * .5; this.y += (H.y - .3 - this.h * .22 - this.y) * .5; this.z += (.02 - this.z) * .5; p.scare = 1; if (this.t > .17 && under.open && !under.biter) { this.go('bite'); under.biter = this; this.mark(null); p.scare = 1; LC.emit('bite', this); }
      } else if (this.st === 'bite') {
        /* присосался к наживке ртом, жуёт и тянет её на себя */
        const s = this.side; p.setPose('float'); p.scare = 0; p.mood = 1; p.talk = 1; p.look(s * .45, -.2); this.yaw += LC.angDiff(this.yaw, s * .85) * .5; this.tx += ((sp.tilt > 0 && sp.tilt < 2 ? .3 : 0) - this.tx) * .5;
        p.root.position.set(this.x, this.y, this.z); p.root.rotation.set(0, this.yaw, .07 * Math.sin(T * 12)); p.tilt.rotation.set(this.tx + .06 * Math.sin(T * 15), 0, this.down ? Math.PI : 0); p.step(T);
        const r = under.hook.baitAt(vb), k = this.t < .2 ? .7 : .85; p.root.updateMatrixWorld(true); p.lips(vl); this.x += (vb.x - s * r * .86 - vl.x) * k; this.y += (vb.y - r * .1 - vl.y) * k; this.z += (vb.z + .01 - vl.z) * k; p.root.position.set(this.x, this.y, this.z); this.glyphs(T); return;
      } else if (this.st === 'hooked') {
        /* висит на крючке: телом занимается физика, см. under.update */
        const g = this.hg; p.scare = 1; p.talk = this.t < .5 || r01() < .4 ? 1 : 0; g.push(Math.sin(T * 13) * .5, 0, Math.cos(T * 9) * .2, Math.sin(T * 11) * 1.5); p.step(T); if (r01() < .3) { p.lips(vl); under.bub.puff(vl.x + this.side * .05, vl.y - .02, vl.z + .04, 1, .35, .02, 1.1); } this.glyphs(T); return;
      } else if (this.st === 'hunt') {
        const o = this.prey; if (!o || o.dead || this.t > 7 || busy) { this.prey = null; this.cool = 5; return this.go('roam'); }
        const q = this.swim(o.x, o.y, o.z, v * 1.35 + .5, dt); p.setPose('crawl'); p.talk = q < 1.4 ? 1 : 0; if (q < 1.7 && o.st !== 'flee' && o.st !== 'eaten') { o.go('flee'); o.from = this; o.say('Он идёт!', '', true); }
        if (q < .42) { o.dead = true; o.eaten = true; LC.emit('sfx', 'chomp'); under.bub.puff(o.x, o.y, o.z, 9, .7, .05, 1); this.say(pick(LC.TXT.eat), '', true); this.info.ate = (this.info.ate || 0) + 1; this.info.kg = Math.round((this.info.kg + o.info.kg) * 10) / 10; p.k *= 1.045; p.mesh.scale.setScalar(p.k); p.center(); this.h = p.height * p.k; this.prey = null; this.cool = 4 + r01() * 3; this.go('roam'); }
      } else if (this.st === 'flee') {
        const a = this.from ? this.from : H, ax = this.x - a.x, ay = this.y - a.y, q = Math.hypot(ax, ay) || 1; this.swim(this.x + ax / q * 2 + this.side * .01, this.y + ay / q * 1.2, -2.1, (this.fast ? 2.6 : 1.1) + v * .5, dt); this.x = clamp(this.x, -7.5, 7.5); p.scare = this.fast && this.t < .8 ? 1 : 0; p.setPose(this.fast ? 'crawl' : sp.swim); if (this.t > (this.fast ? 1.7 : 1.6)) { this.from = null; this.cool = 3.5 + r01() * 2.5; this.int = 0; this.asked = false; this.mark(null); this.go('roam'); this.goal = null; }
      } else if (this.st === 'gift') {
        const R = .2 + this.h * .3, q = this.swim(H.x - this.side * R, H.y - .3 - this.h * .1, -.02, 1.5 + v * .5, dt); p.setPose(q < .3 ? 'give' : sp.swim); p.look(sign(dx) * .7, 0);
        if (q < .22 && !this.gave && open) { this.gave = 1; this.t = 0; LC.emit('friend', this); } if (this.gave && this.t > 1.9) { this.friend = null; this.mark(null); this.leave(); }
      }
      this.talkT -= dt; p.talk = this.talkT > 0 ? 1 : p.talk && this.st === 'hunt' ? 1 : 0; if (p.talk && r01() < .3) { this.head(vh); under.bub.puff(vh.x, vh.y - .1, vh.z + .1, 1, .15, .022, 1.4); }
      this.put(this.sp.stare && this.st === 'roam' ? .1 : .3); p.step(T); this.glyphs(T);
    }
    glyphs(T) { const g = this.glyph, on = under.up.charm === 'eye' && this.st !== 'bite' && this.st !== 'hooked'; if (g.visible || on) { this.head(vh); if (g.visible) { this.gs = Math.min(1, (this.gs || 0) + .34); const k = this.gs * (this.st === 'sniff' ? .8 + this.int * .55 : .85); g.scale.setScalar(k); g.position.set(vh.x, vh.y + .24 + .015 * Math.sin(T * 7), vh.z + .12); g.rotation.set(0, .25 * Math.sin(T * 3), .12 * Math.sin(T * 5)); } } this.dot.visible = on; if (on) { this.dot.position.set(vh.x + (g.visible ? .2 : 0), vh.y + .2, vh.z + .1); this.dot.scale.setScalar(.8 + this.sp.rar * .18); } }
    fear(d, calm) { if (d < 1.9 && !calm && under.shock > habits.fear(this, under)) this.flee(true); }
    flee(fast) { if (this.st === 'flee') return; this.fast = !!fast; this.lured = false; this.go('flee'); this.near = 0; this.side = this.x > under.hook.position.x ? 1 : -1; if (fast) { this.mark('!'); this.say(LC.TXT.by('scared', this.info), '', true); LC.emit('sfx', 'scare'); LC.emit('scared', this); } else this.mark(null); }
    leave() { this.fast = false; this.near = 0; this.go('flee'); }
  }
  const sign = Math.sign, pick = (a) => a[Math.floor(r01() * a.length) % a.length];
  under.Swimmer = Swimmer;
  under.near = (o, r) => Math.abs(o.x - under.cam.position.x) < Math.min(r, under.vw * .9) && Math.abs(o.y - under.cam.position.y) < Math.min(r, under.vh * .85);
  under.suitors = () => { let n = 0; for (const o of under.list) if (o.st === 'notice' || o.st === 'come' || o.st === 'sniff') n++; return n; };
  /* планктон плавает за вожаком */
  under.lead = (o) => { if (!o.boss || o.boss.dead || o.boss === o) return null; const b = o.boss; return [b.x + o.ox, b.y + o.oy, b.z + o.oz]; };

  /* одну и ту же фразу двое подряд не бормочут */
  const said = new Map(); function fresh(L) { const q = L.filter((t) => !(said.get(t) > LC.time.t)); if (!q.length) return null; const t = pick(q); said.set(t, LC.time.t + 14); return t; }
  /* кого пустить: roll(зона) возвращает запись о человеке, задаёт игра */
  under.roll = (z) => { const L = LC.speciesIds.filter((i) => !LC.species[i].legend && LC.species[i].zone === Math.min(4, z)), sp = L[Math.floor(r01() * L.length)]; return { sp, seed: LC.newSeed(), v: '', kg: 60 }; };
  const wish = () => (under.o.weather === 'shoal' ? 1 : 0) + (LC.lowEnd ? 4 : 5) + (under.vw > 2.6 ? 2 : 0) + (under.up.feeder ? 2 : 0);
  /* Сигнал даёт отдельный спуск с того же пирса. По пути нельзя зацепить
     случайного прохожего. Самого гостя не отдаём в пул обычных пловцов. */
  function signalStep() {
    if (under.route || under.list.length) return;
    const h = under.hook.position, s = under.signal;
    const x = h.x + Math.min(1.7, under.vw * .72) * (h.x > 0 ? -1 : 1);
    const o = new Swimmer(LC.mkRec(s.sp, LC.newSeed(), ''), x, h.y - .48, -1.26);
    o.cool = .32; o.side = x > h.x ? -1 : 1;
    under.list.push(o);
    under.bub.puff(x, h.y - .4, -1, 15, 1.2, .04, 1.6);
    LC.emit('signal', s);
  }
  function spawnStep(dt) {
    if (under.signal) return signalStep();
    habits.invite(under, dt);
    under.spT -= dt; const L = under.list, cy = under.hook.position.y;
    for (let i = L.length - 1; i >= 0; i--) { const o = L[i]; if (o.dead || (Math.abs(o.y - cy) > under.vh + 3.6 && o.st !== 'bite' && o.st !== 'hooked')) { L.splice(i, 1); if (o.dead || o.wasFriend || o.info.mem || o.sp.legend || under.pool.length > 11) o.dispose(); else { o.park(); under.pool.push(o); } } }
    let here = 0; for (const o of L) if (Math.abs(o.y - cy) < under.vh + .4 || (o.y - cy) * under.vy > 0) here++; if (under.spT > 0 || here >= wish() || L.length > 10) return; under.spT = LC.lowEnd ? .5 : .3;
    const dn = under.vy < -.4 ? 1 : under.vy > .6 ? -1 : 0, z = under.zoneAt(cy - dn * 5), low = z < 5 ? -z * ZH - ZH + .6 : -1e9, maxY = -under.maxY;
    let y = dn ? cy - dn * (under.vh + .7 + r01() * 2.4) : cy + (r01() * 2 - 1) * (under.vh * .8), x = under.cam.position.x + (r01() * 2 - 1) * under.rx; if (!dn) x = under.cam.position.x + (r01() < .5 ? -1 : 1) * (under.vw + .7 + r01() * .8); x = clamp(x, -6.4, 6.4);
    void maxY; y = clamp(y, Math.max(low, z === 4 ? BOT + .5 : low), -.7); y = Math.max(y, under.minY + .15, under.passT ? -1e9 : BOT + .55); const zz = under.zoneAt(y); let q = null;
    const pi = under.pool.findIndex((o) => under.fits(o.info, zz) && !LC.st.recent.includes(o.info.sp) && !L.some((a) => a.info.sp === o.info.sp)); if (under.friendNext && L.some((o) => o.info.id === under.friendNext.info.id)) under.friendNext = null;
    if (under.friendNext) { const f = under.friendNext; under.friendNext = null; q = new Swimmer(f.info, x, y, -2.6); q.friend = f.kind; q.wasFriend = f; q.cool = 0; L.push(q); return; }
    if (under.follow && under.follow.n > 0 && L.includes(under.follow.b) && !under.follow.b.dead && (under.follow.b.info.z === 5) === (zz === 5)) { const f = under.follow; f.n--; q = new Swimmer(under.mate(f.b.info), clamp(f.b.x + (r01() - .5) * 1.4, -6.8, 6.8), f.b.y - .5 + r01(), -2.2); q.boss = f.b; q.ox = (r01() - .5) * 1.7; q.oy = (r01() - .5) * 1.2; q.oz = (r01() - .5) * .8; L.push(q); return; }
    if (pi >= 0 && r01() < .32) { q = under.pool.splice(pi, 1)[0]; if (zz === 5) q.info.dep = Math.round(under.depthOf(cy)); q.reset(x, y, -2.8); } else q = new Swimmer(under.roll(zz), x, y, -2.8 - r01());
    if (!q.boss && (q.sp.school || (under.o.weather === 'shoal' && !q.sp.wish && !q.sp.stare && r01() < .38)))
      under.follow = { b: q, n: 1 + Math.floor(r01() * (q.sp.school ? 2 : 1.5)) }; L.push(q);
  }
  under.fits = (info, z) => { const s = LC.species[info.sp]; return !s.legend && (info.z === 5) === (z === 5) && (s.zone === z || (z === 5 && s.zone >= 2)); };
  under.mate = (info) => {
    const rec = LC.mkRec(info.sp, LC.newSeed(), '', info.z);
    if (info.z === 5) rec.dep = info.dep;
    return rec;
  };

  /* пузыри с чешуёй и бутылки с записками */
  class Drop {
    constructor(kind, x, y) { this.kind = kind; this.x = x; this.y = y; const find = LC.tide.curios[kind];
      this.m = LC.model(find ? find[1] : kind === 'note' ? 'bottle' : kind === 'gold' ? 'star' : 'scale');
      this.m.scale.setScalar(find ? ['palm', 'bell', 'clock'].includes(find[1]) ? 3.1 : 1.5 : kind === 'note' ? 1.5 : 1.15);
      if (find) {
        this.m.position.y = this.m.scale.x > 2 ? .14 : 0;
        this.halo = new THREE.Mesh(under.findGeo || (under.findGeo = new THREE.TorusGeometry(.298, .014, 6, 30)), under.findMat || (under.findMat = new THREE.MeshBasicMaterial({ color: '#ffc85b' })));
      } this.m.castShadow = true; this.ph = r01() * 6; this.g = new THREE.Group(); this.g.add(this.m); if (this.halo) this.g.add(this.halo); this.shell = new THREE.Mesh(under.shellGeo || (under.shellGeo = new THREE.SphereGeometry(.27, 20, 14)), under.shellMat || (under.shellMat = LC.flatMaterial({ side: THREE.FrontSide, uniforms: {}, vertPars: 'varying vec3 vN;', vert: 'vN = normalize(mat3(modelMatrix) * normal);', fragPars: 'varying vec3 vN;', frag: 'vec3 V = normalize(cameraPosition - vWP); float f = pow(1. - max(dot(normalize(vN), V), 0.), 2.2); float s = smoothstep(.93, .97, dot(normalize(vN), normalize(vec3(-.5, .7, .6)))); gl_FragColor = vec4(lcOut(mix(uFogHigh, vec3(1.), .55)), clamp(f * .8 + s * .8 + .07, 0., 1.));' }))); this.g.add(this.shell); under.scene.add(this.g); this.g.position.set(x, y, 0); }
    step(T, dt) { this.y += dt * (this.halo ? .12 : .22) * (under.zoneAt(this.y) === 5 ? -1 : 1); if (this.y > -.4) this.dead = true; this.g.position.set(this.x + .12 * Math.sin(T * .8 + this.ph), this.y, .02); this.m.rotation.y = this.halo ? .52 * Math.sin(T * 2) : T * 1.1 + this.ph; if (this.halo) this.halo.rotation.y = .32 * Math.sin(T * 4); const s = .04 * Math.sin(T * 3 + this.ph); this.shell.scale.set(1 + s, 1 - s, 1 + s); if (Math.abs(this.y - under.hook.position.y) > 9) this.dead = true; if (!this.dead && under.open && Math.hypot(this.g.position.x - under.hook.position.x, this.y - under.hook.position.y + .12) < (this.halo ? .57 : .42)) { this.dead = true; under.bub.puff(this.g.position.x, this.y, 0, 10, .8, .045, 1); LC.emit('drop', this.kind, this.g.position.clone(), under.depthOf(this.y)); } if (this.dead) under.scene.remove(this.g); return !this.dead; }
  }
  function dropStep(T, dt) {
    const H = under.hook.position, weather = under.o.weather, z = under.zoneAt(H.y);
    // Вещица в медном ободке появляется сбоку и чуть ниже. Можно пропустить.
    if (LC.st.tut && !under.sentFind && under.age > 1.25 && under.drops.length < 3) {
      const id = LC.tide.bubble(z, weather);
      if (id && (z > 0 || under.hv < 1.35)) {
        const x = H.x + (H.x > 0 ? -1 : 1) * Math.min(1.34, under.vw * .57);
        const y = Math.max(under.minY, H.y - Math.min(1.4, under.vh * .49));
        under.drops.push(new Drop(id, x, y));
        under.sentFind = id;
        if (!LC.st.flags.seenFind) {
          LC.st.flags.seenFind = 1;
          LC.emit('findHint');
        }
      }
    }
    under.dropT -= dt;
    if (under.dropT < 0 && under.drops.length < 3) {
      under.dropT = (weather === 'mail' ? 2 : 3.2) + r01() * 3.3;
      const mail = weather === 'mail';
      const kind = under.noteReady && under.noteReady(z) && r01() < (mail ? .7 : .32) ? 'note' : r01() < .05 ? 'gold' : 'scale';
      const dn = under.vy <= .3 ? -1 : 1, off = kind === 'note' || under.calm ? under.vh * .64 : under.vh + .6 + r01() * 2;
      const y = H.y + dn * off;
      if (y < -1 && !(H.y > BOT && y < BOT + .6)) {
        const x = clamp(H.x + (r01() * 2 - 1) * Math.min(3.2, under.vw * .84), -6, 6);
        under.drops.push(new Drop(kind, x, Math.max(under.minY, y)));
      }
    }
    under.drops = under.drops.filter((q) => q.step(T, dt));
  }

  /* «Стоящий»: видно вдалеке, подплываешь — никого */
  function standStep(T, dt) {
    const s = under.stand || (under.stand = { t: 14 + r01() * 20, p: null, on: false }), z = under.zoneAt(under.cam.position.y);
    if (!s.on) { s.t -= dt; if (s.t < 0 && z >= 1 && z < 5 && under.vy < -.5 && !under.biter) { if (!s.p) { const Q = LC.Q; LC.Q = .5; s.p = new LC.Person({ sp: 'you', seed: 3, v: '' }); LC.Q = Q; s.p.mat(LC.mat.dark); s.p.k *= 1.7; s.p.mesh.scale.setScalar(s.p.k); s.p.center(); s.p.mesh.castShadow = false; s.p.setPose('stand'); } s.on = true; s.see = 0; s.p.root.position.set(clamp(under.cam.position.x + (r01() < .5 ? -1 : 1) * under.vw * .7, -6, 6), under.cam.position.y - under.vh - 3.2, -2.7); under.scene.add(s.p.root); s.p.step(T); } return; }
    const d = Math.abs(s.p.root.position.y - under.cam.position.y); if (d < under.vh * .5) s.see += dt; if (s.see > .55 || d > under.vh + 6) { under.scene.remove(s.p.root); s.on = false; s.t = 26 + r01() * 30; if (s.see > .5) LC.emit('sfx', 'gone'); }
  }

  /* ------------------------------------------------------------------ */
  /* Заход и выход                                                        */
  /* ------------------------------------------------------------------ */
  /* o: up {hook,sink,lamp,line…}, bait, maxDepth, nerve */
  under.start = function (o) {
    under.o = o; under.signal = o.signal || null; under.route = !!o.signal; under.stillTime = 0; under.sentFind = false; under.up = { hook: o.hookVal || 1, sink: o.sinkVal || 1, lamp: o.lampVal || 0, feeder: o.feeder, charm: o.charm }; under.bait = o.bait || 'cookie'; under.hook.setGear(o.up || {}); under.hook.setBait(under.bait); if (o.lineC) { under.line.paint(o.lineC); under.hook.setLine(o.lineC); }
    under.maxDepth = o.maxDepth || 20; under.minY = Math.max(under.yOf(under.maxDepth), under.passed ? -1e9 : BOT + .42) + .1; under.maxY = -under.minY; under.nerve = 2.7 * (o.brave || 1); under.night = !!o.night;
    under.hook.position.set(o.x || 0, .4, 0); under.vx = 0; under.vy = -3; under.hv = 0; under.shock = 0; under.calm = true; under.ptr = null; under.keys = [0, 0]; under.biter = null; under.open = true; under.spT = 0; under.dropT = 2.5; under.zoom = 0; under.lock = null; under.live = true; under.endT = 0; under.swing = 0; under.anchor = null; for (const q of [sw, lag, jx, jy]) q.x = q.v = 0; baitS.on = false; under.hook.bare(false); under.age = 0; under.zone = -1; under.follow = null; under.passT = 0; under.atHatch = false;
    const c = under.cam; under.fit(c.aspect); c.position.set(under.hook.position.x, -1.2, under.D); if (under.bones) under.bones();
    showChunks(); under.step(); LC.emit('zone', 0);
  };
  under.stop = function () { under.live = false; under.route = false; under.signal = null; for (const o of under.list) { if (o.dead || o.sp.legend || o.wasFriend || o.info.mem || o === under.biter || under.pool.length > 9) { if (o !== under.keep) o.dispose(); } else { o.park(); under.pool.push(o); } } under.list = []; under.drops.forEach((d) => under.scene.remove(d.g)); under.drops = []; under.biter = null; if (under.stand && under.stand.on) { under.scene.remove(under.stand.p.root); under.stand.on = false; } under.friendNext = null; };
  under.fit = (a) => { const c = under.cam; c.aspect = a; under.fov = a < 1 ? 62 : 50; under.D = a < 1 ? lerp(5.9, 5.0, sat((a - .45) / .55)) : 4.7; c.fov = under.fov; c.updateProjectionMatrix(); under.vh = Math.tan(under.fov * Math.PI / 360) * under.D; under.vw = under.vh * a; under.rx = Math.max(1.9, under.vw * .95); };
  /* палец в координатах экрана −1..1 → точка в воде */
  under.point = (nx, ny) => { under.ptr = nx === null ? null : { x: nx, y: ny }; };

  /* ------------------------------------------------------------------ */
  /* Каждый кадр: крючок, леска, камера                                   */
  /* ------------------------------------------------------------------ */
  /* крючок в воде качается с запозданием, наживка болтается под ним, леска догоняет последней. jx и jy — когда за крючок дёргают */
  const sw = new LC.Spring(30, 2.7), lag = new LC.Spring(20, 3), jx = new LC.Spring(95, 6.5), jy = new LC.Spring(95, 6.5), baitS = new LC.Sway(.17, 1.9, 6), qS = new THREE.Quaternion(), eS = new THREE.Euler();
  under.tug = (x, y) => { jx.kick(x); jy.kick(y); sw.kick(x * -1.6); };
  under.update = function (dt) {
    const c = under.cam, h = under.hook, p = h.position, T = LC.time; under.age += dt;
    let ax = 0, ay = 0; const vmax = 2.75 * under.up.sink;
    if (under.open && !under.lock) {
      if (under.ptr) { const x = c.position.x + under.ptr.x * under.vw, y = c.position.y + under.ptr.y * under.vh, dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy), k = Math.min(vmax, d * 2.6); if (d > .06) { ax = dx / d * k; ay = dy / d * k; } }
      if (under.keys[0] || under.keys[1]) { const d = Math.hypot(under.keys[0], under.keys[1]); ax = under.keys[0] / d * vmax * .9; ay = under.keys[1] / d * vmax * .9; }
      if (under.age < .7) { ay = -3.4; ax = 0; }
      if (under.signal) {
        const to = under.yOf(under.signal.depth), dy = to - p.y;
        if (under.route && dy > -.24) { under.route = false; under.vy *= .25; }
        ay = clamp(dy * (under.route ? 3.4 : 2), -(4.5 + under.signal.depth ** .55 * .28 + 2 * under.up.sink), 3);
        ax = clamp(ax, -1.6, 1.6);
      }
    }
    const drift = under.open && !under.signal && !ax && !ay ? -.05 : 0, ox = under.vx, oy = under.vy; under.vx = damp(under.vx, ax, 5, dt); under.vy = damp(under.vy, ay + drift, 5, dt);
    if (!under.lock) { p.x = clamp(p.x + under.vx * dt, -6.2, 6.2); p.y += under.vy * dt; }
    if (under.passT && !under.lock && p.y > BOT - 2.45) {
      p.y = BOT - 2.45; under.vy = Math.min(0, under.vy);
    }
    if (p.y > -.55 && under.age > .8) { p.y = -.55; under.vy = Math.min(0, under.vy); }
    if (p.y < under.minY) { p.y = under.minY; if (under.vy < -.3 && under.endT <= 0) { under.endT = 6; LC.emit('lineEnd', under.depthOf(under.minY - .1)); } under.vy = Math.max(0, under.vy); } under.endT -= dt;
    under.hv = Math.hypot(under.vx, under.vy); const jerk = Math.hypot(under.vx - ox, under.vy - oy) / Math.max(dt, 1e-3); under.shock = damp(under.shock, under.hv + Math.min(2, jerk * .035), 9, dt); under.calm = under.hv < .9;
    if (under.anchor) { p.x = under.anchor.x + jx.step(dt); p.y = under.anchor.y + jy.step(dt); }
    sw.kick((ox - under.vx) * .85); under.swing = clamp(sw.step(dt, clamp(-under.vx * .16, -.6, .6)), -1, 1); h.rotation.set(.06 * Math.sin(T.t * 1.3), .22 * Math.sin(T.t * .55), under.swing + .05 * Math.sin(T.t * 1.7));
    if (!h.bared) { baitS.step(dt, p, -under.vx * 2.6 + .5 * Math.sin(T.t * 1.9)); h.userData.bait.quaternion.copy(h.quaternion).invert().multiply(qS.setFromEuler(eS.set(baitS.x, .2 * Math.sin(T.t * .8), baitS.z))); }
    /* попался: висит на крючке и болтается */
    const hb = under.biter; if (hb && hb.hg) { h.hangAt(hb.hg.at); hb.hg.step(dt); hb.x = hb.hg.m.x; hb.y = hb.hg.m.y; }
    const sx = -lag.step(dt, under.vx) * .22, up = (h.top - .03) * h.scale.x, lineAt = (t) => { const q = 1 - t; return [p.x - Math.sin(h.rotation.z) * up * (1 - q) + sx * q * q * 3 + .05 * Math.sin(q * 4 + T.t * 1.4) * q, p.y + up + q * 9, -.002 - q * .4]; }; under.line.set(lineAt, () => .0085);
    if (under.hole) { const q = (HOLE - p.y - up) / 9, a = lineAt(1 - clamp(q, 0, 1)); under.hole.visible = q > 0 && q < 1; under.hole.position.set(a[0], HOLE, a[2]); }
    /* камера */
    const z = under.zoom, b = under.biter; let cx = p.x * .92, cy = p.y - .3 + clamp(under.vy * .16, -.9, .5), D = under.D; if (b && z > 0) { const tg = Math.tan(under.fov * Math.PI / 360), H = b.hg ? b.h + b.p.peakH + .5 : b.h * 1.3 + .45; cx = lerp(cx, b.hg ? b.x : lerp(b.x, p.x, .4), z); cy = lerp(cy, b.hg ? b.y + (b.p.peakH + .4) / 2 : lerp(b.y, p.y, .35), z); D = lerp(D, clamp(Math.max(H * .62 / tg, b.h * .62 / (tg * Math.min(1, c.aspect))), 2.1, 5.6), z); } if (under.view) { cx = under.view.x; cy = under.view.y; D = under.view.d; }
    const k = z > 0 || under.view ? 5 : 4.2; c.position.x = damp(c.position.x, cx, k, dt); c.position.y = damp(c.position.y, cy, k, dt); c.position.z = damp(c.position.z, D, k, dt); under.cz = c.position.z;
    const sh = under.shake || 0; if (sh) under.shake = Math.max(0, sh - dt * 1.8); c.rotation.set(-.03 + .012 * Math.sin(T.t * .5) + (Math.random() - .5) * sh * .03, .016 * Math.sin(T.t * .37), .014 * Math.sin(T.t * .43) + (Math.random() - .5) * sh * .03, 'YXZ');
    under.back.position.copy(c.position); under.lamp.position.set(p.x, p.y + .3, 1.25);
    const zi = under.zoneAt(p.y); if (zi !== under.zone && under.age > .1) { const old = under.zone; under.zone = zi; if (old >= 0 || zi) LC.emit('zone', zi, old); }
    if (!under.passed && p.y < BOT + 1.2 && Math.abs(p.x - 1.7) < .95 && !under.atHatch) { under.atHatch = true; LC.emit('hatch', true); } else if (under.atHatch && (p.y > BOT + 2 || Math.abs(p.x - 1.7) > 1.3)) { under.atHatch = false; LC.emit('hatch', false); }
    if (under.passed && p.y < BOT + .5 && !under.passT && p.y > BOT - 1) { if (Math.abs(p.x - 1.7) < 1.0) { under.passT = 1; LC.emit('pass', 1); } else { p.y = BOT + .5; under.vy = Math.max(0, under.vy); if (under.endT <= 0) { under.endT = 7; LC.emit('floor'); } } }
  };
  /* проскочить в люк на ту сторону */
  under.through = function () { const p = under.hook.position; p.set(.9, BOT - 3.0, 0); under.vy = -2; under.cam.position.set(p.x, p.y, under.D); for (const o of under.list) o.dead = true; spawnStep(0); under.drops.forEach((d) => under.scene.remove(d.g)); under.drops = []; showChunks(); under.spT = 1.2; under.passT = 2; under.zone = 5; };

  /* в воде тесно: расталкивают друг друга, а быстрый крючок стукает по лбу */
  const firm = (o) => o.st === 'bite' || o.st === 'hooked' || o.st === 'lunge' || o.st === 'gift';
  function bumps(dt) {
    const L = under.list, h = under.hook.position; for (const o of L) o.hitT -= dt;
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const a = L[i], b = L[j]; if (a.dead || b.dead || a.prey === b || b.prey === a) continue; const fa = firm(a) || a.st === 'sniff', fb = firm(b) || b.st === 'sniff'; if (fa && fb) continue;
      const dx = b.x - a.x, dy = b.y - a.y, dz = (b.z - a.z) * .9, d = Math.hypot(dx, dy, dz) || .01, R = (a.h + b.h) * .33; if (d >= R) continue; const q = (R - d) * .22, ka = fa ? 0 : fb ? 1 : .5, kb = 1 - ka, nx = dx / d, ny = dy / d; a.x -= nx * q * ka; a.y -= ny * q * ka; b.x += nx * q * kb; b.y += ny * q * kb;
      const v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny; if (v > .25) { if (ka && !a.sp.stare) a.knock(-nx * v * ka, -ny * v * ka, ny * v * 5 * (dx > 0 ? 1 : -1) + v); if (kb && !b.sp.stare) b.knock(nx * v * kb, ny * v * kb, -ny * v * 5 * (dx > 0 ? 1 : -1) - v); if (v > .7 && a.hitT < 0 && b.hitT < 0) { a.hitT = b.hitT = 1.2; LC.emit('sfx', 'tok'); } }
    }
    if (under.open && !under.biter && under.hv > 2.1) for (const o of L) {
      if (o.hitT > 0 || o.dead || o.sp.stare || o.friend || firm(o) || o.z < -.75) continue; const dx = o.x - h.x, dy = o.y - h.y + .2; if (Math.abs(dx) > o.h * .26 || Math.abs(dy) > o.h * .5) continue;
      o.hitT = 1.4; o.knock(under.vx * .7, under.vy * .6, (dy > 0 ? 1 : -1) * under.vx * 2.4 - (dx > 0 ? 1 : -1) * under.vy * 2); sw.kick(under.vx * 2.4); lag.kick(-under.vx * 3); under.bub.puff(o.x, o.y + o.h * .3, o.z + .2, 7, 1, .035, .9); LC.emit('sfx', 'bonk'); if (o.st !== 'flee') o.flee(true);
    }
  }

  /* теснота: друг сквозь друга, сквозь скалы и дома никто не плывёт */
  const nw = V3(), shift = (o, x, y, z) => { o.ax += x; o.ay += y; o.az += z; LC.shove(o.B, x, y, z); };
  function crowd() {
    const L = under.list.filter((o) => !o.dead), n = L.length; for (const o of L) { o.p.root.updateMatrixWorld(true); o.B = LC.blobs(o.p); o.ax = o.ay = o.az = 0; o.fix = firm(o); o.jam = Math.max(0, (o.jam || 0) - .1); }
    for (let it = 0; it < 3; it++) {
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const a = L[i], b = L[j]; if (a.fix && b.fix || a.prey === b || b.prey === a || Math.hypot(b.x - a.x, b.y - a.y) > (a.h + b.h) * (a.sp.long || b.sp.long ? 1.2 : .75)) continue; const D = LC.apart(a.B, b.B, nw); if (!D) continue; const ka = a.fix ? 0 : b.fix ? 1 : .5, kb = 1 - ka, q = D * .75; shift(a, -nw.x * q * ka, -nw.y * q * ka, -nw.z * q * ka); shift(b, nw.x * q * kb, nw.y * q * kb, nw.z * q * kb); if (ka) a.jam = 1; if (kb) b.jam = 1;
      }
      for (const o of L) { if (o.fix) continue; let dz = 0, zm = 0; for (const s of o.B) { const c = chunks[Math.floor(-s.y / CH)]; if (c && c.rel) { const f = c.rel.front(s.x, s.y, s.r * .9); if (f - s.z > dz) dz = f - s.z; } if (s.z > zm) zm = s.z; } if (zm + dz > .8) dz = Math.max(0, .8 - zm); if (dz) shift(o, 0, 0, dz); }
    }
    for (const o of L) { const l = Math.hypot(o.ax, o.ay, o.az); if (!l) continue; const k = l > .13 ? .13 / l : 1, r = o.p.root.position; o.x += o.ax * k; o.y += o.ay * k; o.z += o.az * k; r.x += o.ax * k; r.y += o.ay * k; r.z += o.az * k; }
  }

  /* кукольный кадр */
  under.step = function () {
    const T = LC.time.sm, dt = 1 / LC.time.fps; LC.U.uSm.value = T; LC.U.uBoil.value = Math.floor(T * 6) * .37; const t0 = under.slow || 1;
    showChunks(); if (under.live && under.open) { spawnStep(dt); if (!under.signal) { dropStep(T, dt); standStep(T, dt); } }
    bumps(dt * t0); for (const o of under.list.slice()) o.step(T, dt * t0); crowd();
    if (under.hv > .8 && r01() < .5) under.bub.puff(under.hook.position.x, under.hook.position.y + .1, 0, 1, .12, .018, 1.3); if (under.zone < 5 && r01() < .06) under.bub.puff(under.cam.position.x + (r01() * 2 - 1) * under.vw, under.cam.position.y - under.vh * .9, -1.5 + r01(), 3, .2, .04, 3);
    if (under.sleeper && under.sleeper.parent.visible) { const q = Math.sin(T * .9); under.sleeper.scale.set(1 + .02 * q, 1 + .03 * q, 1 + .1 * q); if (q > .55 && r01() < .5) for (const s of [1, -1]) under.bub.puff(s * .34, under.sleeper.position.y - .5, -2.2, 1, .3, .06, 2.4); LC.breath = q; }
    if (under.him && chunks[NW] && chunks[NW].visible) { const p = under.him; under.perch.set((p.pose === 'wave' ? .5 : .16) + .05 * Math.sin(T * 1.15), .12); p.step(T); p.look(-.4, .3); under.line2.mesh.visible = !!under.linked; if (under.linked) { const a = under.himTip, h = under.hook.position; under.line2.set((t) => [lerp(a.x, h.x, t), lerp(a.y, h.y + .3, t) + .5 * Math.sin(t * Math.PI), lerp(a.z, 0, t)], () => .009); } } else under.line2.mesh.visible = false;
    const H = under.hatch.userData; H.li.rotation.x = damp(H.li.rotation.x, under.passed ? -1.9 : under.knock ? -.05 * Math.abs(Math.sin(T * 19)) : 0, 6, dt); H.lt.visible = !!under.passed || under.knock || under.atHatch; H.bm.visible = !!under.passed && H.li.rotation.x < -.6 && under.cam.position.y > BOT - 1; under.hatch.visible = under.cam.position.y < BOT + 12 && under.cam.position.y > BOT - 1;
    under.bub.step(dt); under.dust.step(dt); stepSpecks(T); LC.needShadow = true;
  };

  /* краски перед рисованием */
  under.apply = function () {
    const U = LC.U, c = under.cam.position; mood(c.y); const L = under.up ? under.up.lamp : 0, n = now, nt = under.night ? lerp(.42, 1, sat(-c.y / 30)) : 1, lit = n.lamp;
    U.uFogHigh.value.copy(n.hi).multiplyScalar(nt); U.uFogLow.value.copy(n.lo).multiplyScalar(nt); U.uFogNear.value = n.fn + (c.z - under.D) + L * .18 * lit + 1.4; U.uFogFar.value = n.ff + (c.z - under.D) + L * 1.15 * lit; U.uFogMax.value = 1; U.uRim.value.copy(n.rim); U.uRimK.value = .5; U.uCaust.value = n.cau * nt; U.uExpo.value = n.expo; U.uSat.value = 1.2;
    under.key.color.copy(n.key); under.key.intensity = n.kI * nt; under.key.position.set(c.x - 3.2, c.y + 9, c.z + 3.2); under.key.target.position.set(c.x, c.y, -1); under.key.target.updateMatrixWorld();
    under.hemi.color.copy(n.sky); under.hemi.groundColor.copy(n.gnd); under.hemi.intensity = n.hI * (nt * .5 + .5) * (1 + L * .05 * lit); under.fill.color.copy(n.hi); under.fill.intensity = n.kI * .4 * nt; under.lamp.intensity = (.7 + L * .62) * (.35 + lit); under.lamp.distance = 5 + L * 1.4; under.lamp.color.set(L >= 5 ? '#fff6e0' : L === 4 ? '#dff0ff' : '#ffcf86');
    under.top.visible = c.y > -13; under.rays.visible = c.y > -17; under.rays.position.x = c.x * .5; under.rays.userData.m.uniforms.uK.value = nt * smooth(-17, -6, c.y);
  };
})();
