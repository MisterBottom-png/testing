/* Поверхность: пирс, море, небо, сосед, ларёк, дом. Отсюда смотрит игрок. */
(function () {
  'use strict';
  const LC = window.LC, S = LC.S, TAU = LC.TAU;
  const { lerp, sat, clamp, smooth, damp, Rng } = LC;
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const pier = LC.pier = { EYE: 1.72, EYEZ: .5, DECK: .55 };

  /* ------------------------------------------------------------------ */
  /* Время суток                                                          */
  /* ------------------------------------------------------------------ */
  const MOODS = LC.MOODS = {
    morning: { top: '#7fbdb8', mid: '#f0b99a', hi: '#f8dcae', lo: '#d8ab8c', sea: '#256f74', crest: '#8ccbb0', key: '#ffd39c', kI: 2.7, sky: '#f4e0cc', gnd: '#94706a', hI: 1.75, rim: '#ffd9b0', fn: 16, ff: 46, lamp: 0, expo: 1.02, star: 0 },
    day: { top: '#3f9fae', mid: '#edcf78', hi: '#f8e8b4', lo: '#c7c08c', sea: '#17807f', crest: '#94d9b8', key: '#fff0cc', kI: 3.0, sky: '#eaf2e2', gnd: '#98805c', hI: 1.9, rim: '#fff0c4', fn: 18, ff: 52, lamp: 0, expo: 1.02, star: 0 },
    evening: { top: '#51386a', mid: '#dc6238', hi: '#f7a94e', lo: '#93484a', sea: '#43365c', crest: '#e58c58', key: '#ff9450', kI: 2.9, sky: '#d2908c', gnd: '#5e3a4a', hI: 1.35, rim: '#ffae70', fn: 14, ff: 44, lamp: .6, expo: 1.0, star: .15 },
    night: { top: '#091326', mid: '#15314a', hi: '#2f5866', lo: '#102833', sea: '#0a2536', crest: '#3d8088', key: '#a4d6ea', kI: 1.35, sky: '#4c7098', gnd: '#1e1c30', hI: 1.0, rim: '#7fc0d8', fn: 9, ff: 34, lamp: 1, expo: 1.12, star: 1 },
    fog: { top: '#a9a2ae', mid: '#bbb1b6', hi: '#cbc1c0', lo: '#a59ca1', sea: '#5c6e76', crest: '#aab8b6', key: '#efe4e2', kI: 1.5, sky: '#e2dbe0', gnd: '#8a8288', hI: 1.9, rim: '#e8dfe2', fn: 2.4, ff: 11, lamp: .5, expo: 1.0, star: 0 }
  };
  const COLK = ['top', 'mid', 'hi', 'lo', 'sea', 'crest', 'key', 'sky', 'gnd', 'rim'], NUMK = ['kI', 'hI', 'fn', 'ff', 'lamp', 'expo', 'star'];
  const parse = (m) => { const o = {}; for (const k of COLK) o[k] = new THREE.Color(m[k]); for (const k of NUMK) o[k] = m[k]; return o; };
  const now = parse(MOODS.morning); let from = parse(MOODS.morning), to = from, mixT = 1, mixDur = 1;
  pier.mood = now; pier.moodName = 'morning';
  pier.setMood = (name, dur) => { pier.moodName = name; from = parse(MOODS.morning); for (const k of COLK) from[k].copy(now[k]); for (const k of NUMK) from[k] = now[k]; to = parse(MOODS[name]); mixT = 0; mixDur = dur || .001; if (!dur) moodStep(1); };
  function moodStep(dt) {
    if (mixT < 1) { mixT = Math.min(1, mixT + dt / mixDur); const t = smooth(0, 1, mixT); for (const k of COLK) now[k].copy(from[k]).lerp(to[k], t); for (const k of NUMK) now[k] = lerp(from[k], to[k], t); }
  }

  /* ------------------------------------------------------------------ */
  /* Волны. Одна и та же формула в шейдере и здесь                        */
  /* ------------------------------------------------------------------ */
  const WV = [[.92, .34, 1.15, 0, .2], [-.46, 1.12, 1.45, 1.7, .17], [1.9, -1.45, 2.1, 4.1, .075], [.35, 2.7, 2.6, 2.2, .06]];
  LC.wave = (x, z, t) => { let h = -.12; for (const [a, b, w, p, k] of WV) h += k * Math.pow(.5 + .5 * Math.sin(x * a + z * b + t * w + p), 2.2); return h * (pier.waveA || 1) / (1 + (x * x + z * z) / 520); };
  const WGLSL = `
uniform float uWaveT; uniform float uWaveA; varying float vCrest;
vec3 lcWave(vec2 p){
  float h = -.12; vec2 d = vec2(0.); float s, u, q;
  ${WV.map(([a, b, w, p, k]) => `s = p.x * ${a.toFixed(3)} + p.y * ${b.toFixed(3)} + uWaveT * ${w.toFixed(3)} + ${p.toFixed(3)}; u = .5 + .5 * sin(s); h += ${k.toFixed(3)} * pow(u, 2.2); q = ${(k * 1.1).toFixed(4)} * pow(u, 1.2) * cos(s); d += q * vec2(${a.toFixed(3)}, ${b.toFixed(3)});`).join('\n  ')}
  float f = uWaveA / (1. + dot(p, p) / 520.); return vec3(h, d) * f;
}`;
  const seaU = { uWaveT: { value: 0 }, uWaveA: { value: 1 }, uSeaA: { value: now.sea }, uSeaB: { value: now.crest }, uSkyMid: { value: now.mid }, uFoam: { value: new THREE.Vector4(0, 0, 0, 0) }, uBig: { value: new THREE.Vector4(0, -40, 0, 1) }, uBigK: { value: 0 }, uSun2: { value: V3(.2, .3, -1).normalize() }, uSunC: { value: now.key } };
  seaU.uWake = { value: new THREE.Vector4() };
  pier.seaU = seaU;

  function seaMesh() {
    const p = [], idx = [], R = 62, A = 88, n = [], c = [], k = []; let r = .5; const rs = [0];
    for (let i = 0; i < R; i++) { rs.push(r); r *= 1.089; }
    p.push(0, 0, 0);
    for (let i = 1; i <= R; i++) for (let a = 0; a < A; a++) { const q = TAU * (a + (i % 2) * .5) / A; p.push(Math.cos(q) * rs[i], 0, Math.sin(q) * rs[i]); }
    for (let a = 0; a < A; a++) idx.push(0, 1 + (a + 1) % A, 1 + a);
    for (let i = 1; i < R; i++) for (let a = 0; a < A; a++) { const b = (a + 1) % A, P = 1 + (i - 1) * A + a, Q = 1 + (i - 1) * A + b, X = 1 + i * A + a, Y = 1 + i * A + b; if (i % 2) idx.push(P, Q, X, Q, Y, X); else idx.push(P, Y, X, P, Q, Y); }
    for (let i = 0; i < p.length; i += 3) { n.push(0, 1, 0); c.push(1, 1, 1); k.push(0, .55, 0); }
    const g = new THREE.BufferGeometry(), f = (a) => new THREE.BufferAttribute(new Float32Array(a), 3);
    g.setAttribute('position', f(p)); g.setAttribute('normal', f(n)); g.setAttribute('color', f(c)); g.setAttribute('aClay', f(k)); g.setIndex(idx);
    const mat = LC.clayMaterial({
      tex: .36, bump: 2.0, rough: .5, blot: .35, uniforms: seaU,
      extra: {
        key: 'sea', vertPars: WGLSL,
        vertNormal: 'vec3 lw = lcWave(position.xz); objectNormal = normalize(vec3(-lw.y, 1., -lw.z));',
        vertPos: '\ntransformed.y += lw.x; vCrest = lw.x; vCN = vec3(0., 1., 0.); vCP += vec3(sin(uSm * 3.1), 0., cos(uSm * 2.3)) * .02;',
        fragPars: `
varying float vCrest; uniform vec3 uSeaA; uniform vec3 uSeaB; uniform vec3 uSkyMid; uniform vec4 uFoam; uniform vec4 uBig; uniform float uBigK; uniform vec3 uSun2; uniform vec3 uSunC;
uniform vec4 uWake;
float lcBig = 0.;
float cap(vec2 p, vec2 a, vec2 b, float r){ vec2 q = p - a, e = b - a; return length(q - e * clamp(dot(q, e) / dot(e, e), 0., 1.)) - r; }
float bigMan(vec2 p, float t){
  float s = sin(t), c = cos(t); float d = length(p * vec2(1., .85) - vec2(0., 3.05)) - .62;
  d = min(d, cap(p, vec2(0., 2.2), vec2(0., .4), .55)); d = min(d, cap(p, vec2(.5, 2.1), vec2(1.7 + .3 * s, 2.1 + 1. * s), .2)); d = min(d, cap(p, vec2(1.7 + .3 * s, 2.1 + 1. * s), vec2(2.2, 2.9 + 1.4 * s), .17));
  d = min(d, cap(p, vec2(-.5, 2.1), vec2(-1.7 - .3 * s, 2.1 + 1. * s), .2)); d = min(d, cap(p, vec2(-1.7 - .3 * s, 2.1 + 1. * s), vec2(-2.2, 2.9 + 1.4 * s), .17));
  d = min(d, cap(p, vec2(.28, .1), vec2(.6 + .25 * c, -1.6), .27)); d = min(d, cap(p, vec2(.6 + .25 * c, -1.6), vec2(.5 + .5 * c, -3.1), .2));
  return min(min(d, cap(p, vec2(-.28, .1), vec2(-.6 - .25 * c, -1.6), .27)), cap(p, vec2(-.6 - .25 * c, -1.6), vec2(-.5 - .5 * c, -3.1), .2));
}`,
        fragColor: `
{
  float cr = smoothstep(-.08, .24, vCrest + lcBl * .14);
  diffuseColor.rgb = mix(uSeaA, uSeaB, cr * .85) * (1. + lcBl * .4);
  float st = smoothstep(.15, .2, vCrest + lcBl * .1 + (lcH - .5) * .1); diffuseColor.rgb = mix(diffuseColor.rgb, uSeaB * 1.25 + .1, st * .75);
  if (uWake.z > .001) {
    vec2 delta = (vWP.xz - uWake.xy) / uWake.zw;
    float d = length(delta) + lcBl * .19;
    float ring = abs(d - 1.18 - .09 * sin(uSm * 2.8 + delta.x * 2.));
    diffuseColor.rgb *= .66 + .34 * smoothstep(.66, 1.35, d);
    diffuseColor.rgb = mix(diffuseColor.rgb, uSeaB * 1.55 + .15, (1. - smoothstep(.026, .115, ring)) * (.49 + lcBl));
  }
  if (uFoam.w > .001) { float d = length(vWP.xz - uFoam.xy) + lcBl * .5; float rg = smoothstep(uFoam.z * .55, uFoam.z * .8, d) * smoothstep(uFoam.z * 1.15, uFoam.z, d); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.92, .95, .88), rg * uFoam.w); }
  if (uBigK > .001) { vec2 q = vWP.xz - uBig.xy; float a = uBig.z; q = mat2(cos(a), -sin(a), sin(a), cos(a)) * q / uBig.w; float d = bigMan(q, uSm * .9) + lcBl * .12; lcBig = uBigK * smoothstep(.22, -.12, d); diffuseColor.rgb = mix(diffuseColor.rgb, uSeaA * vec3(.12, .2, .26), lcBig * .9); }
}`,
        fragLight: `
{
  vec3 Vw = normalize(cameraPosition - vWP), Nw = inverseTransformDirection(normal, viewMatrix), Rw = reflect(-Vw, Nw);
  float fr = pow(1. - max(dot(Nw, Vw), 0.), 3.5);
  outgoingLight -= diffuseColor.rgb * uRim * pow(1. - clamp(dot(Nw, Vw), 0., 1.), 2.6) * uRimK * .85;
  outgoingLight = mix(outgoingLight, mix(uFogHigh, uSkyMid, smoothstep(0., .6, Rw.y)), clamp(fr * .42, 0., .4) * (1. - lcBig * .8));
  float sp = pow(max(dot(Rw, uSun2), 0.), 42.); outgoingLight += uSunC * sp * .9;
}`
      }
    });
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.receiveShadow = true;
    return m;
  }

  /* ------------------------------------------------------------------ */
  /* Небо, размазанное пальцами                                           */
  /* ------------------------------------------------------------------ */
  const skyU = { uTop: { value: now.top }, uMid: { value: now.mid }, uSunD: { value: V3(.2, .3, -1).normalize() }, uSunC: { value: now.key }, uSunK: { value: 1 } };
  function skyMesh() {
    const m = LC.flatMaterial({
      side: THREE.BackSide, transparent: false, depthTest: true, uniforms: skyU, fragPars: 'uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uSunD; uniform vec3 uSunC; uniform float uSunK;',
      frag: `
  vec3 d = normalize(vWP - cameraPosition); float h = d.y, az = atan(d.x, -d.z);
  vec2 uv = vec2(az * .8, h * 1.9);
  vec4 a = texture2D(uClayTex, uv * vec2(.5, 1.5)), b = texture2D(uClayTex, uv * vec2(.21, .62) + .37), e = texture2D(uClayTex, uv * vec2(1.7, 2.6) + .11);
  float n = (a.b - .5) * .55 + (b.b - .5) * 1.1;
  vec3 c = mix(uFogHigh, uMid, smoothstep(.0, .3, h + n * .16)); c = mix(c, uTop, smoothstep(.2, .78, h + n * .3));
  vec2 g = (a.rg * 2. - 1.) * .7 + (b.rg * 2. - 1.) * .8 + (e.rg * 2. - 1.) * .45;
  c *= 1. + dot(g, vec2(.55, .8)) * .17; c *= .93 + .16 * a.a;
  float s = max(dot(d, uSunD), 0.); c += uSunC * (pow(s, 60.) * .28 + pow(s, 7.) * .1) * uSunK;
  c = mix(c, lcFogCol(d), smoothstep(.05, -.03, h));
  gl_FragColor = vec4(lcOut(c), 1.);`
    });
    m.depthWrite = false;
    const s = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 20), m); s.renderOrder = -10; s.frustumCulled = false;
    return s;
  }

  const wood = (a, b, f) => LC.marble(a, b, f || 4, .04);
  const add = (scene, sc, o) => { const m = sc.mesh((o && o.mat) || LC.mat.still, o); scene.add(m); return m; };

  /* ------------------------------------------------------------------ */
  /* Сам пирс                                                             */
  /* ------------------------------------------------------------------ */
  function buildDeck(scene) {
    const sc = new LC.Sculpt(101, { lump: .012, freq: 2.4 }), r = sc.rng, D = pier.DECK, cs = [['#8a5f42', '#6d4630'], ['#966a48', '#7a5138'], ['#7d5540', '#643f2e'], ['#a0744f', '#84593c']];
    const plank = (x0, x1, z, w) => { const c = r.pick(cs), L = x1 - x0; sc.add(S.plank(L + r.range(-.04, .08), .075, w - r.range(.02, .045), .028, Math.max(4, Math.round(L * 2.4))), { at: [(x0 + x1) / 2 + r.range(-.03, .03), D - .037 + r.range(-.012, .008), z], rot: [r.range(-.02, .02), r.range(-.016, .016), r.range(-.008, .008)], color: wood(c[0], c[1], 3 + r.next() * 2) }); for (const s of [x0 + .1, x1 - .1]) sc.add(S.ball(7, 4), { at: [s, D + .005, z + r.range(-.04, .04)], scale: [.022, .012, .022], color: '#4a4a4c', gloss: .4, lump: 0 }); };
    for (let z = -1.12; z < 7; z += .235) plank(-1.5, 1.5, z, .235);
    for (let z = -2.1; z < 1.4; z += .24) plank(1.54, 3.2, z, .24);
    for (let z = .95; z < 5.6; z += .24) plank(-5.2, -1.54, z, .24);
    for (let z = 2.6; z < 6; z += .24) plank(1.54, 6.6, z, .24);
    const post = (x, z, h, c) => { sc.add(S.tube([[x, -1.6, z], [x + .02, .1, z], [x - .01, h, z]], [.12, .115, .105], { radial: 10, segs: 8, cap: .4 }), { color: wood('#6b4732', '#4d3224', 3), lump: .018 }); sc.add(S.torus(.125, .03, 14, 6), { at: [x, h - .16, z], color: c || '#c8a468', lump: .006 }); sc.add(S.torus(.128, .028, 14, 6), { at: [x + .004, h - .105, z], rot: [.06, 0, .05], color: c || '#b9955a', lump: .006 }); for (let i = 0; i < 4; i++) { const a = r.range(0, TAU); sc.add(S.lathe([[0, .05], [.02, .045], [.045, 0], [0, 0]], 7), { at: [x + Math.cos(a) * .11, r.range(-.05, .3), z + Math.sin(a) * .11], rot: [Math.PI / 2, 0, -a - Math.PI / 2], order: 'ZYX', color: '#d8d0bc', lump: .004 }); } };
    post(-1.52, -1.22, 1.02); post(1.6, -2.18, .98); post(3.2, -2.18, 1.1); post(3.25, 1.3, .9); post(-1.55, .92, .86); post(-5.2, .9, 1.0); post(-3.3, .86, .8); post(1.52, 1.45, .75); post(6.6, 2.55, 1.0);
    for (const [a, b] of [[[1.6, .86, -2.18], [3.2, .95, -2.18]], [[-5.2, .86, .9], [-3.3, .7, .86]]]) sc.add(S.tube([a, [(a[0] + b[0]) / 2, a[1] - .2, a[2] - .03], b], .024, { radial: 7, segs: 12 }), { color: '#c8a468', lump: .005 });
    /* ящик-стол, спасательный круг, мелочи */
    const bx = (x, y, z, w, h, d, ry, c) => { sc.add(S.box(w, h, d, .03, 3), { at: [x, y + h / 2, z], rot: [0, ry, 0], color: wood(c[0], c[1], 4) }); };
    bx(.95, D, -.42, .56, .36, .46, .25, ['#a87a4a', '#855a34']);
    for (let i = 0; i < 3; i++) sc.add(S.box(.58, .028, .48, .01, 1), { at: [.95, D + .07 + i * .12, -.42], rot: [0, .25, 0], color: '#6b4527', lump: .004 });
    bx(2.72, D, -.35, .5, .42, .5, -.3, ['#8f6a45', '#6f4c30']);
    /* термос и кружка соседа */
    sc.add(S.lathe([[0, 0], [.075, 0], [.08, .02], [.08, .26], [.055, .3], [.06, .31], [.06, .37], [0, .375]], 14), { at: [2.62, D + .42, -.42], color: (x, y) => LC.rgb(y > D + .72 ? '#c9ccd0' : Math.floor(y * 24) % 5 === 0 ? '#d9b04a' : '#a3363a'), gloss: .4 });
    return add(scene, sc, { cell: .08, ao: .75 });
  }

  /* Знак в воде */
  function buildSign(scene) {
    const sc = new LC.Sculpt(131, { lump: .012 });
    /* столб с правого края, чтобы не торчал из-за катушки */
    sc.add(S.tube([[.66, -2.2, 0], [.68, .3, 0], [.64, 1.3, 0], [.66, 1.93, 0]], [.08, .075, .07, .06], { radial: 9, segs: 9 }), { color: wood('#7a5138', '#5c3a28') });
    sc.add(S.box(1.5, .92, .09, .04, 5), { at: [0, 1.34, .06], rot: [0, 0, -.05], color: wood('#e9dcb8', '#d3bf90', 3), lump: .02 });
    LC.text3d(sc, 'ЛЮДЕЙ', { at: [.0, 1.61, .125], h: .2, r: .024, color: '#a3262a', rot: [0, 0, -.05] }); LC.text3d(sc, 'НЕ КОРМИТЬ', { at: [0, 1.32, .125], h: .165, r: .02, color: '#33302c', rot: [0, 0, -.05] }); LC.text3d(sc, 'САМИ ПРИДУТ', { at: [0, 1.07, .125], h: .1, r: .0125, color: '#33302c', rot: [0, 0, -.05] });
    for (const [x, y] of [[.66, 1.68], [.64, 1.02]]) sc.add(S.ball(8, 6), { at: [x, y, .115], scale: .026, color: '#4a4a4c', gloss: .5, lump: 0 });
    const g = new THREE.Group(); g.add(sc.mesh(LC.mat.still, { cell: .05 })); g.rotation.y = -.22; scene.add(g);
    /* на узком экране табличка дальше, чтобы влезла целиком */
    g.fit = (a) => { const k = sat((a - .45) / .6); g.position.set(lerp(1.17, 2.5, k), lerp(.62, .55, k), lerp(-6.9, -7.2, k)); };
    return g;
  }

  /* Остров. Если присмотреться, это чьё-то лицо */
  function buildIsland(scene) {
    const g = new THREE.Group(), sc = new LC.Sculpt(151, { lump: .28, freq: .5 }), earth = LC.marble('#8d8a5a', '#b08a68', .35), r = sc.rng;
    const hump = (x, y, z, a, b, c, col) => sc.add(S.ball(20, 14), { at: [x, y, z], scale: [a, b, c], color: col || earth });
    hump(-9.5, -.5, 0, 6, 5.2, 6); hump(-4.6, 1.3, 0, 3.2, 3.6, 4.4); hump(0, .8, 0, 2.8, 5.4, 2.6); hump(1.1, 1.6, 0, 1.6, 3.3, 2); hump(4.2, .5, 0, 1.7, 2.7, 3.4, '#a8705c'); hump(6.0, .2, 0, 1.6, 2.4, 3.2, '#a8705c'); hump(9.4, .1, 0, 3.0, 3.5, 4); hump(14, -2.4, 0, 5, 3.6, 5); hump(24, -2, 0, 9, 7.6, 7);
    for (let i = 0; i < 46; i++) { const a = r.range(0, TAU), q = r.range(.2, 1), x = -10.5 + Math.cos(a) * q * 5.4, z = Math.sin(a) * q * 5, y = 4.4 - q * q * 3.4; sc.add(S.lathe([[0, 1.5], [.28, .9], [.2, .85], [.46, .35], [.32, .3], [.5, 0], [0, 0]], 8), { at: [x - 1, y, z], scale: r.range(.8, 1.5), color: r.pick(['#4f6b3f', '#5f7a44', '#3f5a3c']), lump: .1, freq: 1.4 }); }
    const m = sc.mesh(LC.mat.far, { cell: .6, ao: .5 }); m.castShadow = m.receiveShadow = false; g.add(m);
    /* веко и глаз */
    const e = new LC.Sculpt(152, { lump: .04, freq: 1 }); e.add(S.ball(18, 12), { at: [0, 0, 0], scale: [1.5, .95, 1.5], color: '#efe7cd', gloss: .7 }); e.add(S.ball(16, 9), { at: [0, .04, 1.16], scale: [.68, .62, .4], color: '#c98a2a', gloss: .6 }); e.add(S.ball(12, 9), { at: [0, .04, 1.36], scale: [.34, .42, .28], color: '#17110f', gloss: 1 }); e.add(S.ball(8, 6), { at: [.16, .2, 1.58], scale: .085, color: '#ffffff', glow: 1, lump: 0 });
    const eye = e.mesh(LC.mat.far, { ao: 0 }); eye.position.set(-2.9, 3.35, 2.3); eye.castShadow = false; g.add(eye);
    const l = new LC.Sculpt(153, { lump: .06, freq: 1 }); l.add(S.dome(18, 7, .5, .06), { scale: [1.75, 1.2, 1.75], color: LC.marble('#8d8a5a', '#a08060', .6) }); const lid = l.mesh(LC.mat.far, { ao: 0 }); lid.position.copy(eye.position); lid.castShadow = false; g.add(lid);
    g.userData = { eye, lid }; scene.add(g);
    return g;
  }

  /* Ларёк Зинаиды */
  function buildKiosk(scene) {
    const g = new THREE.Group(), sc = new LC.Sculpt(171, { lump: .012 }), w1 = wood('#5f8f86', '#4a7570', 3), w2 = wood('#d8c08a', '#bfa062', 3), dk = '#2a2028';
    const b = (w, h, d, x, y, z, c, o) => sc.add(S.box(w, h, d, .035, 4), Object.assign({ at: [x, y, z], color: c }, o || {}));
    b(2.5, .92, .1, 0, .46, 0, w1); b(.34, 1.36, .1, -1.08, 1.58, 0, w1); b(.34, 1.36, .1, 1.08, 1.58, 0, w1); b(2.5, .36, .1, 0, 2.3, 0, w1); b(.1, 2.46, 1.5, -1.2, 1.24, -.75, w1); b(.1, 2.46, 1.5, 1.2, 1.24, -.75, w1); b(2.5, 2.46, .08, 0, 1.24, -1.5, wood('#8a5a52', '#6e443f', 3)); b(2.5, .06, 1.5, 0, .02, -.75, dk); b(2.7, .1, 1.9, 0, 2.52, -.65, w2, { rot: [.06, 0, 0] });
    b(2.2, .09, .5, 0, .96, .14, w2);
    /* полосатый навес */
    for (let i = 0; i < 9; i++) { const x = lerp(-1.24, 1.24, (i + .5) / 9); sc.add(S.tube([[x, 2.5, .05], [x, 2.36, .42], [x, 2.12, .66]], .15, { radial: 9, segs: 6, flat: .3, up: [0, 1, .5] }), { color: i % 2 ? '#f0e6cc' : '#c23a32', lump: .008 }); sc.add(S.ball(9, 7), { at: [x, 2.08, .67], scale: [.14, .09, .045], color: i % 2 ? '#f0e6cc' : '#c23a32', lump: .008 }); }
    b(2.0, .5, .1, 0, 2.86, .3, wood('#3a2a3a', '#2c2030'), { rot: [-.06, 0, .02], lump: .016 }); LC.text3d(sc, 'СКУПКА', { at: [0, 2.86, .39], h: .3, r: .037, color: '#f2c53a', gloss: .4 }); for (const s of [-.8, .8]) sc.add(S.tube([[s, 2.5, .2], [s, 2.65, .28]], .03, { radial: 6, segs: 2 }), { color: '#4a4a4c' });
    /* полки с банками «человек в томате» */
    b(2.2, .05, .26, 0, 1.62, -1.34, w2); b(2.2, .05, .26, 0, 2.04, -1.34, w2);
    for (let row = 0; row < 2; row++) for (let i = 0; i < 8; i++) { const x = lerp(-.98, .98, i / 7), y = 1.65 + row * .42, c = ['#c23a32', '#d9a03a', '#4a7f8f', '#8a4a6a'][(i + row) % 4]; sc.add(S.lathe([[0, 0], [.09, 0], [.095, .012], [.088, .03], [.088, .21], [.095, .225], [0, .235]], 12), { at: [x, y, -1.32], color: (X, Y) => LC.rgb(Y - y > .035 && Y - y < .2 ? c : '#c9ccd0'), gloss: .5, lump: .004 }); sc.add(S.ball(9, 7), { at: [x, y + .125, -1.24], scale: [.04, .048, .02], color: '#f1c09c', lump: .002 }); for (const s of [1, -1]) sc.add(S.ball(5, 4), { at: [x + s * .014, y + .135, -1.222], scale: .007, color: '#17110f', lump: 0, noAO: true }); sc.add(S.tube([[x - .015, y + .105, -1.22], [x, y + .11 + (i % 2 ? -.008 : .006), -1.219], [x + .015, y + .105, -1.22]], .004, { radial: 4, segs: 3 }), { color: '#7a1f22', lump: 0, noAO: true }); }
    /* весы и ценник */
    sc.add(S.lathe([[0, 0], [.17, 0], [.16, .06], [.05, .1], [.05, .16], [.2, .19], [.21, .22], [0, .21]], 18), { at: [.72, 1.0, .14], color: '#b9bcc0', gloss: .5 }); { const R = [-.3, 0, 0], c = Math.cos(.3), q = Math.sin(.3), on = (x, y, z) => [.72 + x, 1.09 + y * c + z * q, .3 - y * q + z * c]; sc.add(S.ball(18, 8), { at: [.72, 1.09, .3], scale: [.082, .082, .022], rot: R, color: '#f4efe2', lump: 0 }); sc.add(S.torus(.082, .011, 22, 6), { at: [.72, 1.09, .3], rot: [Math.PI / 2 - .3, 0, 0], color: '#c23a32', gloss: .5, lump: 0 }); for (let i = 0; i < 9; i++) { const a = lerp(-2.3, 2.3, i / 8); sc.add(S.tube([on(Math.sin(a) * .052, Math.cos(a) * .052, .019), on(Math.sin(a) * .067, Math.cos(a) * .067, .016)], .0036, { radial: 4, segs: 1 }), { color: '#2a2328', lump: 0, noAO: true }); } sc.add(S.tube([on(0, 0, .025), on(-.028, .04, .022)], [.007, .003], { radial: 5, segs: 2 }), { color: '#c23a32', lump: 0, noAO: true }); sc.add(S.ball(7, 5), { at: on(0, 0, .024), scale: .011, color: '#2a2328', lump: 0, noAO: true }); }
    b(.62, .46, .05, -.8, .5, .09, '#33302c', { rot: [0, 0, .05] }); LC.text3d(sc, 'ЖИВЫЕ', { at: [-.8, .62, .125], h: .09, r: .012, color: '#f0e6cc', rot: [0, 0, .05] }); LC.text3d(sc, 'И НЕ ОЧЕНЬ', { at: [-.8, .47, .125], h: .065, r: .009, color: '#f0e6cc', rot: [0, 0, .05] }); LC.text3d(sc, 'ДОРОГО', { at: [-.8, .345, .125], h: .07, r: .01, color: '#f2c53a', rot: [0, 0, .05] });
    const m = sc.mesh(LC.mat.still, { cell: .08, ao: .7 }); g.add(m);
    /* бельевая верёвка: вяленые люди. Живые, просто плоские */
    const dr = []; const rope = new LC.Sculpt(172, { lump: .003 }); rope.add(S.tube([[-1.3, 2.02, .72], [0, 1.88, .78], [1.3, 2.02, .72]], .012, { radial: 6, segs: 14 }), { color: '#d8c08a' }); g.add(rope.mesh(LC.mat.still, { ao: 0 }));
    [-1.12, -.93, .94, 1.13].forEach((x, i) => {
      const q = new LC.Sculpt(180 + i, { lump: .004 }), c = ['#e8b08a', '#c08160', '#f1c09c', '#d99a74'][i], t = ['#5f7a9a', '#a8573f', '#6a8a5a', '#8a5a7a'][i];
      q.add(S.puff(S.oval(.062, .07, 14), .03), { at: [0, -.43, 0], color: c }); q.add(S.puff(S.oval(.06, .1, 14), .03), { at: [0, -.28, 0], color: t }); for (const s of [1, -1]) { q.add(S.tube([[s * .03, -.2, 0], [s * .035, -.05, 0], [s * .03, .01, 0]], .024, { radial: 7, segs: 4, flat: .6, up: [0, 0, 1] }), { color: '#4a4a5a' }); q.add(S.tube([[s * .05, -.34, 0], [s * .08, -.45, .01], [s * .085, -.55, .005]], .016, { radial: 6, segs: 4 }), { color: c }); q.add(S.ball(6, 5), { at: [s * .022, -.44, .018], scale: .014, color: '#f4efe2', gloss: .6, lump: 0 }); q.add(S.ball(5, 4), { at: [s * .022, -.443, .03], scale: .006, color: '#120d0c', lump: 0, noAO: true }); q.add(S.box(.018, .06, .03, .006, 1), { at: [s * .03, .0, 0], color: '#e9c98a' }); }
      q.add(S.tube([[-.02, -.4, .022], [0, -.393, .024], [.02, -.4, .022]], .005, { radial: 4, segs: 3 }), { color: '#7a1f22', lump: 0, noAO: true });
      const mm = q.mesh(LC.mat.live, { cell: .03 }); mm.position.set(x, 1.98 - .1 * (1 - x * x / 1.7), .74); g.add(mm); dr.push(mm);
    });
    /* лампочка на проводе */
    const lp = new LC.Sculpt(190, { lump: .001 }); lp.add(S.lathe([[0, -.105], [.035, -.1], [.062, -.07], [.07, -.035], [.058, .01], [.032, .045], [.028, .06], [0, .06]], 14), { color: (x, y) => LC.mix(LC.rgb('#fff2b8'), LC.rgb('#e8a13c'), LC.sat((y + .04) / .1)), glow: .75, lump: 0 }); lp.add(S.lathe([[0, .05], [.034, .05], [.036, .1], [.022, .125], [0, .13]], 12), { color: '#2a2328', gloss: .5 }); lp.add(S.tube([[0, .12, 0], [.012, .3, 0], [0, .52, 0]], .008, { radial: 6, segs: 6 }), { color: '#2a2328', lump: 0 }); const lm = lp.mesh(LC.mat.still, { ao: 0 }); lm.position.set(.7, 2.0, -.25); lm.castShadow = false; g.add(lm);
    const z = LC.makeFish(LC.fishLooks.zina()); z.root.position.set(0, .3, -.72); z.root.scale.setScalar(1.04); g.add(z.root);
    g.position.set(-3.5, pier.DECK, 2.7); g.rotation.y = Math.atan2(3.5, -2.7); scene.add(g);
    return { g, zina: z, dried: dr, lamp: lm };
  }

  /* Домик игрока */
  function buildHome(scene) {
    const g = new THREE.Group(), sc = new LC.Sculpt(201, { lump: .016 }), wall = wood('#c9836a', '#b06a54', 2.4);
    sc.add(S.warp(S.box(2.6, 2.2, 2.2, .3, 5), (x, y, z) => [x * (1 - .06 * y), y, z * (1 - .06 * y)]), { at: [0, 1.1, -1.1], color: wall, lump: .03, freq: 1.2 });
    for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) { const y = 2.12 + r * .19, k = 1 - r * .165, x = lerp(-1.5, 1.5, (i + (r % 2) * .5) / 8.5) * k; for (const s of [1, -1]) sc.add(S.ball(8, 6), { at: [x, y, -1.1 + s * 1.36 * k], scale: [.24 * k + .06, .17, .075], rot: [s * .75, 0, 0], color: (i + r) % 3 ? '#4f6f8a' : '#5f84a0', lump: .01 }); }
    sc.add(S.box(2.7, .12, 2.5, .05, 2), { at: [0, 2.12, -1.1], color: '#3f5a72' }); sc.add(S.warp(S.box(2.6, 1.1, 2.3, .1, 3), (x, y, z) => { const k = 1 - .92 * smooth(-.55, .55, y); return [x * lerp(1, .5, smooth(-.55, .55, y)), y, z * k]; }), { at: [0, 2.68, -1.1], color: '#46657f' });
    sc.add(S.puff(S.oval(.42, .72, 24), .12), { at: [-.42, .74, .03], color: wood('#7a4a34', '#5e3626') }); sc.add(S.torus(.5, .07, 26, 8), { at: [-.42, .76, .02], rot: [Math.PI / 2, 0, 0], scale: [.94, 1, 1.52], color: '#e9dcb8' }); sc.add(S.ball(9, 7), { at: [-.14, .72, .13], scale: .045, color: '#e2b23a', gloss: .9, lump: 0 });
    sc.add(S.ball(18, 6), { at: [.66, 1.2, .03], scale: [.33, .33, .05], color: '#ffe2a0', glow: .75, lump: 0 }); sc.add(S.torus(.35, .06, 22, 8), { at: [.66, 1.2, .05], rot: [Math.PI / 2, 0, 0], color: '#e9dcb8' }); sc.add(S.tube([[.33, 1.2, .09], [.99, 1.2, .09]], .025, { radial: 6, segs: 2 }), { color: '#e9dcb8' }); sc.add(S.tube([[.66, .87, .09], [.66, 1.53, .09]], .025, { radial: 6, segs: 3 }), { color: '#e9dcb8' });
    /* силуэт в окне */
    sc.add(S.ball(10, 8), { at: [.74, 1.13, .07], scale: [.09, .11, .02], color: '#6a4a2a', lump: 0 }); sc.add(S.tube([[.74, 1.05, .07], [.74, .92, .07]], [.05, .1], { radial: 8, segs: 3, flat: .3, up: [0, 0, 1] }), { color: '#6a4a2a', lump: 0 });
    sc.add(S.tube([[.8, 2.6, -1.5], [.82, 3.6, -1.5]], [.17, .15], { radial: 10, segs: 4, cap: .2 }), { color: wood('#a8573f', '#8a4433') }); sc.add(S.box(.95, .28, .06, .03, 3), { at: [-.42, 1.78, .06], rot: [0, 0, .04], color: '#e9dcb8' }); LC.text3d(sc, 'МОЙ ДОМ', { at: [-.42, 1.78, .1], h: .13, r: .017, color: '#7a3a2a', rot: [0, 0, .04] });
    g.add(sc.mesh(LC.mat.still, { cell: .09, ao: .65 }));
    const smoke = []; for (let i = 0; i < 5; i++) { const q = new LC.Sculpt(210 + i, { lump: .03, freq: 5 }); q.add(S.ball(9, 7), { scale: .12 + i * .035, color: '#e8dfd2' }); const m = q.mesh(LC.mat.live, { ao: 0 }); m.castShadow = false; g.add(m); smoke.push(m); }
    g.position.set(4.7, pier.DECK, 4.5); g.rotation.y = Math.atan2(-4.7, -4.5); scene.add(g);
    return { g, smoke };
  }

  /* Берег и рыбий город */
  function buildTown(scene) {
    const sc = new LC.Sculpt(221, { lump: .05, freq: .8 }), r = sc.rng, ground = LC.marble('#b59a68', '#94804f', .5), g = new THREE.Group();
    sc.add(S.box(130, 3, 34, 1.2, 14), { at: [0, -.95, 25], color: ground, lump: .22, freq: .28 });
    const cols = ['#c98a6a', '#8fa88a', '#d9b46a', '#9a7f9a', '#7f9fb0', '#c97a7a', '#d8cba8'];
    for (let i = 0; i < 17; i++) {
      const x = lerp(-46, 46, i / 16) + r.range(-1.2, 1.2), z = r.range(17, 27), w = r.range(3, 5), h = r.range(3.2, 8.5), c = cols[i % 7], y0 = .5;
      sc.add(S.warp(S.box(w, h, w * .8, .4, 3), (X, Y, Z) => [X * (1 + .05 * Math.sin(Y)), Y, Z]), { at: [x, y0 + h / 2, z], rot: [0, r.range(-.15, .15), r.range(-.04, .04)], color: LC.marble(c, LC.shade(LC.rgb(c), .8), .7), lump: .09, freq: .7 });
      if (r.chance(.6)) sc.add(S.lathe([[0, 2.2], [.3, 1.7], [w * .75, .1], [w * .72, 0], [0, 0]], 12), { at: [x, y0 + h - .1, z], color: r.pick(['#7a3f3a', '#3f5a72', '#5a4a3a']), lump: .08 });
      for (let q = 0; 1.7 + q * 1.35 < h; q++) for (const s of [-1, 0, 1]) if (r.chance(.75)) sc.add(S.ball(10, 5), { at: [x + s * w * .27, y0 + 1 + q * 1.35, z - w * .4 - .02], scale: [.34, .38, .1], color: r.chance(.45) ? '#ffd98a' : '#4a4a52', glow: r.chance(.45) ? .55 : 0, lump: .01 });
    }
    for (let i = 0; i < 9; i++) { const x = lerp(-30, 30, i / 8) + 1.7; sc.add(S.tube([[x, .4, 12.4], [x, 2.6, 12.4], [x + .1, 2.9, 12], [x + .1, 2.8, 11.7]], .06, { radial: 7, segs: 8 }), { color: '#3a3a42', lump: .008 }); sc.add(S.ball(9, 7), { at: [x + .1, 2.68, 11.7], scale: .17, color: '#ffe2a0', glow: .9, lump: 0 }); }
    const m = sc.mesh(LC.mat.big, { cell: .5, ao: .5 }); m.castShadow = false; g.add(m); scene.add(g);
    const folk = []; const rr = new Rng(77);
    for (let i = 0; i < 4; i++) { const Q = LC.Q; LC.Q = Q * .62; const f = LC.makeFish(LC.fishLooks.citizen(rr)); LC.Q = Q; f.mesh.castShadow = false; f.root.scale.setScalar(1.25); f.root.position.set(lerp(-9, 9, i / 3), .62, 9.6 + (i % 2) * 1.2); f.vx = (i % 2 ? 1 : -1) * rr.range(.35, .7); g.add(f.root); folk.push(f); }
    return { g, folk };
  }

  /* Облака на верёвочках */
  function buildClouds(scene) {
    const list = [], r = new Rng(31);
    for (let i = 0; i < 8; i++) {
      const sc = new LC.Sculpt(240 + i, { lump: .16, freq: .9 }), n = r.int(4, 6);
      for (let k = 0; k < n; k++) { const u = k / (n - 1) * 2 - 1; sc.add(S.ball(12, 9), { at: [u * 2.1, .5 * (1 - u * u) + r.range(-.15, .15), r.range(-.3, .3)], scale: [r.range(.9, 1.3), r.range(.65, 1.0) * (1.15 - .4 * Math.abs(u)), .8], color: LC.marble('#f6eee0', '#dfd3c9', .8) }); }
      for (const s of [-1.3, 1.3]) sc.add(S.tube([[s, .8, 0], [s * .98, 14, 0], [s * .97, 40, 0]], .025, { radial: 5, segs: 8 }), { color: '#efe2c4', lump: 0, noAO: true });
      const m = sc.mesh(LC.mat.cloud, { cell: .3, ao: .45 }), a = [-.62, -.3, .05, .33, .66, 1.3, 2.2, -1.4][i], d = [44, 36, 50, 40, 46, 40, 42, 40][i], y = [15, 11.5, 19, 13, 17, 14, 15, 13][i];
      m.castShadow = m.receiveShadow = false; m.position.set(Math.sin(a) * d, y, -Math.cos(a) * d); m.rotation.y = -a; m.scale.setScalar(1.25); m.userData = { x: m.position.x, z: m.position.z, y, a }; scene.add(m); list.push(m);
    }
    return list;
  }

  function buildSun(scene) {
    const g = new THREE.Group(), s = new LC.Sculpt(261, { lump: .05, freq: 1.1 });
    s.add(S.warp(S.ball(24, 14), (x, y, z) => [x * 2.1, y * 2.1, z * .55]), { color: LC.marble('#ffc928', '#f7a51c', 1.1), glow: .55 });
    for (let i = 0; i < 14; i++) { const a = TAU * i / 14, k = i % 2 ? 3.4 : 3.9; s.add(S.tube([[Math.cos(a) * 2.25, Math.sin(a) * 2.25, 0], [Math.cos(a + .06) * 2.8, Math.sin(a + .06) * 2.8, .05], [Math.cos(a) * k, Math.sin(a) * k, 0]], [.24, .2, .07], { radial: 8, segs: 5 }), { color: '#f7a51c', glow: .5 }); }
    const sun = s.mesh(LC.mat.sky, { ao: 0 });
    const q = new LC.Sculpt(262, { lump: .05, freq: 1.1 }); q.add(S.warp(S.ball(26, 16), (x, y, z) => [x * 2.2, y * 2.2, z * .7]), { color: LC.marble('#eef0dc', '#cdd6cc', .9), glow: .6 });
    for (const [x, y, k] of [[-.9, .9, .42], [.95, -.9, .34], [.2, 1.45, .24], [-1.25, -.6, .26]]) q.add(S.ball(12, 6), { at: [x, y, .52], scale: [k, k, .1], color: '#b3bfb8', glow: .45 });
    /* сонное лицо луны */
    for (const e of [1, -1]) q.add(S.tube([[e * .3, .18, .7], [e * .62, .04, .7], [e * .92, .2, .64]], .06, { radial: 6, segs: 6 }), { color: '#5a6a70', glow: .3 }); q.add(S.tube([[-.45, -.72, .68], [0, -.92, .7], [.5, -.66, .68]], .055, { radial: 6, segs: 6 }), { color: '#5a6a70', glow: .3 });
    const moon = q.mesh(LC.mat.sky, { ao: 0 });
    for (const m of [sun, moon]) { m.castShadow = m.receiveShadow = false; g.add(m); }
    g.userData = { sun, moon }; scene.add(g);
    /* звёзды прилеплены шариками */
    const st = new LC.Sculpt(263, { lump: .02 }), r = st.rng; for (let i = 0; i < 90; i++) { const a = r.range(-1.9, 1.9), e = r.range(.14, 1.25), d = 118, k = r.range(.22, .55); st.add(S.ball(6, 5), { at: [Math.sin(a) * Math.cos(e) * d, Math.sin(e) * d, -Math.cos(a) * Math.cos(e) * d], scale: k, color: '#fff6d8', glow: 1 }); }
    const stars = st.mesh(LC.clayMaterial({ transparent: true, opacity: 0, uniforms: { uFogMax: { value: 0 } } }), { ao: 0 }); stars.castShadow = stars.receiveShadow = false; stars.frustumCulled = false; scene.add(stars);
    return { g, sun, moon, stars };
  }

  /* Телефон на столбе */
  function buildPhone(scene) {
    const g = new THREE.Group(), sc = new LC.Sculpt(271, { lump: .008 });
    /* столб стоит в воде рядом с настилом */
    sc.add(S.tube([[0, -2.1, 0], [.01, -.6, 0], [0, .9, 0], [.02, 1.5, 0]], [.1, .09, .07, .06], { radial: 9, segs: 9 }), { color: wood('#6b4732', '#4d3224') });
    sc.add(S.box(.42, .56, .2, .05, 3), { at: [0, 1.18, .1], color: '#b3261e', gloss: .4 }); sc.add(S.ball(16, 6), { at: [.03, 1.22, .21], scale: [.13, .13, .03], color: '#efe6d0', lump: 0 }); for (let i = 0; i < 10; i++) { const a = -.6 + i * .52; sc.add(S.ball(6, 4), { at: [.03 + Math.cos(a) * .088, 1.22 + Math.sin(a) * .088, .235], scale: [.02, .02, .01], color: '#1c1413', lump: 0 }); }
    sc.add(S.box(.5, .06, .34, .02, 2), { at: [0, 1.52, .1], rot: [.14, 0, 0], color: '#8a1b15' }); LC.text3d(sc, 'ТЕЛЕФОН', { at: [0, 1.0, .212], h: .055, r: .008, color: '#f0e6cc' });
    g.add(sc.mesh(LC.mat.still, { cell: .05 }));
    const h = new LC.Sculpt(272, { lump: .004 }); h.add(S.tube([[0, -.15, 0], [-.05, 0, 0], [0, .15, 0]], [.035, .028, .035], { radial: 8, segs: 7 }), { color: '#7a1712', gloss: .5 }); for (const s of [1, -1]) h.add(S.tube([[0, s * .15, 0], [.06, s * .16, 0]], [.05, .062], { radial: 10, segs: 2, cap: .3 }), { color: '#7a1712', gloss: .5 });
    const hs = h.mesh(LC.mat.still, { cell: .03 }); hs.position.set(-.27, 1.2, .14); g.add(hs);
    g.position.set(-1.78, pier.DECK, .2); g.rotation.y = Math.atan2(1.78, -.2); scene.add(g); g.userData = { hs };
    return g;
  }

  /* Ведро. Внутри торчат те, кого поймали */
  function buildBucket(scene) {
    const g = new THREE.Group(), in_ = new THREE.Group(); g.add(in_); g.position.set(-.7, pier.DECK, -.72); g.rotation.y = .35; scene.add(g);
    g.userData = { m: null, in_, folk: [], lv: -1 }; return g;
  }
  const BUCK = [{ r: [.13, .13], y: .3, n: 3 }, { r: [.2, .2], y: .23, n: 5 }, { r: [.27, .15], y: .21, n: 6 }, { r: [.33, .17], y: .37, n: 7 }, { r: [.27, .13], y: .43, n: 7 }];
  pier.setBucket = (lv) => { const u = pier.bucket.userData; lv = Math.min(4, lv || 0); if (u.lv === lv) return; u.lv = lv; if (u.m) pier.bucket.remove(u.m); u.m = LC.model('bucket' + lv); u.m.castShadow = true; pier.bucket.add(u.m); pier.bucket.position.x = [-.7, -.76, -.82, -.86, -.84][lv]; };
  /* list — последние пойманные; лепим по одному, чтобы не дёргалось */
  pier.fillBucket = (list) => {
    const u = pier.bucket.userData, B = BUCK[u.lv < 0 ? 0 : u.lv], want = list.slice(-B.n), key = (r) => r.sp + r.seed + (r.v || '');
    u.folk = u.folk.filter((p) => { if (want.some((r) => key(r) === p.key)) return true; p.dispose(); return false; });
    u.todo = want.filter((r) => !u.folk.some((p) => p.key === key(r))); u.want = want; u.key = key; u.place = () => {
      u.folk.sort((a, b) => want.findIndex((r) => key(r) === a.key) - want.findIndex((r) => key(r) === b.key));
      /* много народу — сидят плотнее и мельче */
      let sum = 0; for (const p of u.folk) sum += Math.pow(Math.min(.15, p.wideR * p.k0), 2); const fit = Math.max(.55, Math.min(1, Math.sqrt(.66 * (B.r[0] + .1) * (B.r[1] + .1) / (sum || 1)))); for (const p of u.folk) { p.k = p.k0 * fit; p.mesh.scale.setScalar(p.k); p.pivot([0, p.dip, 0]); }
      const P = u.folk.map((p, i) => { const n = u.folk.length, a = i * 2.4 + .6, k = n === 1 ? 0 : i === 0 && n > 4 ? 0 : 1; return [Math.cos(a) * B.r[0] * k, Math.sin(a) * B.r[1] * k, Math.min(.15, p.wideR * p.k)]; });
      /* раздвинуть, чтобы не сидели друг в друге и не лезли в стенку */
      for (let q = 0; q < 24; q++) { for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], x = b[0] - a[0], z = b[1] - a[1], d = Math.hypot(x, z) || .001, s = (a[2] + b[2]) * .92 - d; if (s > 0) { const k = s / d * .5; a[0] -= x * k; a[1] -= z * k; b[0] += x * k; b[1] += z * k; } } for (const a of P) { const X = Math.max(.02, B.r[0] + .1 - a[2]), Z = Math.max(.02, B.r[1] + .1 - a[2]), e = Math.hypot(a[0] / X, a[1] / Z); if (e > 1) { a[0] /= e; a[1] /= e; } } }
      u.folk.forEach((p, i) => { p.root.position.set(P[i][0], B.y, P[i][1]); p.root.rotation.y = .35 * Math.sin(i * 1.9) - .1; });
    };
    u.place();
  };
  /* ведро качается, если в него что-то упало или его пнули, а люди в нём подпрыгивают */
  const rock = { x: new LC.Spring(120, 4.2), z: new LC.Spring(120, 4.2) };
  pier.bucketKick = (k) => { rock.x.kick((Math.random() < .5 ? -1 : 1) * k * 1.1); rock.z.kick(k * (Math.random() * 1.6 - .8)); for (const p of pier.bucket.userData.folk) p.jump = (p.jump || new LC.Spring(150, 4.5)).kick(k * (.5 + Math.random() * .6)); };
  function bucketRock(dt) { const b = pier.bucket; b.rotation.x = clamp(rock.x.step(dt), -.3, .3); b.rotation.z = clamp(rock.z.step(dt), -.3, .3); for (const p of b.userData.folk) if (p.jump) p.jump.step(dt); }
  /* В ведре видно только головы. Тело под водой маленькое, а всё, что ниже воды — косы, фата, ящики шкафа, — поджато внутрь: сквозь стенку ничего не торчит */
  const SMALL = .1, soak = (p) => {
    const m = p.m, many = !!p.b.s0, hum = !many && m && m.neck, hs = (m && m.hs) || 1, F = p.built.face, cut = hum || many ? m.headY - .2 * hs : F ? F[1] - F[3] * .28 : p.height * .55, g = p.mesh.geometry, q = g.attributes.position, J = g.attributes.skinIndex, L = p.mesh.skeleton.bones, N = L.map((b) => !hum || /^(head|neck|eye|lid|brow|mouth|lips)/.test(b.name)); let R = 0;
    /* очередь: трое сбились в кучку, остальные ждут под водой */
    if (many) {
      const at = [[0, .1], [-.39, -.2], [.39, -.24]], id = L.map((b) => +b.name.slice(1) || 0), low = [9, 9, 9, 9, 9]; for (let i = 0; i < q.count; i++) { const b = J.getX(i); if (L[b].name[0] === 'q') low[id[b]] = Math.min(low[id[b]], q.getY(i)); }
      for (let i = 0; i < q.count; i++) { const n = id[J.getX(i)]; if (n > 2) continue; const y = q.getY(i), c = low[n] - .1, d = c - .03 - y, k = Math.max(.3, 1 / (1 + d * 5)), o = .43 * n, x = q.getX(i), z = q.getZ(i) + o; if (d > 0) q.setXYZ(i, x * k, c - .03 - d * .25, z * k - o); else if (y < c + .5) R = Math.max(R, Math.hypot(x + at[n][0], z + at[n][1])); }
      for (let n = 1; n < 4; n++) { const a = at[n] || at[2], b = at[n - 1]; p.b['s' + n].userData.rest.set(a[0] - b[0], n < 3 ? low[n - 1] - low[n] : 0, a[1] - b[1]); } q.needsUpdate = true; g.computeVertexNormals(); p.dip = low[0] - .1; p.wideR = R; p.side = []; p.many = 1; return;
    }
    for (let i = 0; i < q.count; i++) { if (!N[J.getX(i)]) continue; const x = q.getX(i), y = q.getY(i), z = q.getZ(i), d = cut - .03 - y; if (d > 0) { const k = 1 / (1 + d * 5); q.setXYZ(i, x * Math.max(.3, k), cut - .03 - d * .25, z * Math.max(.3, k)); } else if (y < cut + .5) R = Math.max(R, Math.hypot(x, z)); } q.needsUpdate = true; g.computeVertexNormals();
    p.dip = hum ? m.hip + SMALL * (m.neck - .02 - m.hip) + cut - m.neck + .02 : cut; p.wideR = R; p.side = hum ? ['head1', 'head2'].filter((n) => p.b[n]) : [];
  };
  pier.bucketAdd = () => {
    const u = pier.bucket.userData, r = u.todo && u.todo.shift(); if (!r) return; const q = LC.Q; LC.Q = .8; const p = new LC.Person(r); LC.Q = q; p.key = u.key(r); soak(p); const k = Math.min(.3, .62 / p.height * .8, .15 / p.wideR + .02); p.k = p.k0 = k; p.setPose('float'); p.mesh.castShadow = false; p.tilt.rotation.x = -.45; u.in_.add(p.root); u.folk.push(p); u.place();
  };
  pier.bucketStep = (T) => {
    const u = pier.bucket.userData; if (u.todo && u.todo.length && LC.time.frame % 5 === 0) pier.bucketAdd();
    if (Math.abs(look.pitch) < .3 && look.spot !== 'bucket') return;
    u.folk.forEach((p, i) => { p.root.position.y = BUCK[u.lv].y + .016 + .01 * Math.sin(T * 1.7 + i * 2) + (p.jump ? Math.max(-.05, p.jump.x) : 0); if (p.jump && Math.random() < .008) p.jump.kick(.5); p.look(.5 * Math.sin(T * .3 + i), .5); p.step(T); const b = p.b; if (p.many) { for (let n = 0; n < 4; n++) b['s' + n].rotation.set(0, 0, 0); b.s3.scale.setScalar(.001); } if (b.hips && b.neck) { b.hips.scale.setScalar(SMALL); b.neck.scale.setScalar(1 / SMALL); for (const n of p.side) { const h = b[n], a = h.userData.rest, c = b.neck.userData.rest, e = b.head.userData.rest; h.scale.setScalar(1 / SMALL); h.position.set(c.x + (a.x - c.x) / SMALL, c.y + (a.y - c.y) / SMALL, c.z + (a.z - c.z) / SMALL); void e; } } });
  };

  /* Альбом на ящике, радио у соседа */
  function buildProps(scene) {
    const sc = new LC.Sculpt(291, { lump: .006 }), D = pier.DECK + .36;
    sc.add(S.box(.26, .05, .34, .014, 2), { at: [.95, D + .03, -.42], rot: [0, -.75, 0], color: '#8a2f3a' }); sc.add(S.box(.245, .036, .32, .008, 1), { at: [.952, D + .06, -.42], rot: [0, -.75, 0], color: '#f0e6cc' }); sc.add(S.box(.26, .02, .34, .01, 2), { at: [.95, D + .086, -.42], rot: [0, -.75, .02], color: '#a3363f' }); LC.text3d(sc, 'ЛЮДИ', { at: [.99, D + .1, -.465], h: .062, r: .008, color: '#f2c53a', rot: [-Math.PI / 2, 0, -.75] }); sc.add(S.ball(11, 7), { at: [.92, D + .1, -.39], scale: [.045, .016, .05], rot: [0, -.75, 0], color: '#f1c09c' }); for (const q of [1, -1]) sc.add(S.ball(5, 4), { at: [.925 + q * .013, D + .114, -.403 + q * .012], scale: [.006, .004, .006], color: '#17110f', lump: 0, noAO: true });
    const y = pier.DECK + .42; sc.add(S.box(.36, .23, .13, .035, 3), { at: [2.86, y + .12, -.2], rot: [0, -.9, 0], color: wood('#7a4a34', '#5e3626') });
    const m = sc.mesh(LC.mat.still, { cell: .04 }); scene.add(m);
    const g = new THREE.Group(), q = new LC.Sculpt(292, { lump: .003 }); q.add(S.ball(14, 6), { at: [-.08, .12, .066], scale: [.075, .075, .012], color: '#d9c49a', lump: 0 }); for (let i = 0; i < 4; i++) q.add(S.box(.11, .008, .008, .003, 1), { at: [-.08, .09 + i * .02, .08], color: '#6a4a2a', lump: 0 }); q.add(S.ball(10, 6), { at: [.09, .15, .07], scale: [.032, .032, .014], color: '#e2b23a', gloss: .6, lump: 0 }); q.add(S.ball(10, 6), { at: [.09, .075, .07], scale: [.022, .022, .014], color: '#c23a32', gloss: .6, lump: 0 }); q.add(S.tube([[.13, .22, 0], [.24, .62, -.02]], .007, { radial: 5, segs: 3 }), { color: '#c9ccd0', gloss: .7 }); q.add(S.ball(6, 5), { at: [.24, .63, -.02], scale: .015, color: '#c23a32', lump: 0 });
    g.add(q.mesh(LC.mat.live, { cell: .03 })); g.position.set(2.86, y, -.2); g.rotation.y = -.9; scene.add(g);
    return { radio: g };
  }

  /* Поплавок-буй и лампа на столбе */
  function buildLamp(scene) {
    const sc = new LC.Sculpt(301, { lump: .008 }); sc.add(S.tube([[3.22, 1.0, 1.12], [3.2, 2.7, 1.12], [3.0, 3.0, 1.05], [2.6, 2.98, .9]], [.05, .045, .04, .035], { radial: 8, segs: 12 }), { color: '#3a3a42' }); sc.add(S.tube([[3.22, .5, 1.12], [3.22, 1.05, 1.12]], [.075, .06], { radial: 9, segs: 3 }), { color: '#3a3a42' }); sc.add(S.lathe([[0, .12], [.03, .11], [.14, 0], [.13, -.01], [0, .03]], 14), { at: [2.6, 2.88, .9], color: '#5a6a5a' });
    scene.add(sc.mesh(LC.mat.still, { cell: .05 }));
    const b = new LC.Sculpt(302, { lump: 0 }); b.add(S.ball(12, 10), { scale: [.075, .09, .075], color: '#fff0b8', glow: 1 }); const m = b.mesh(LC.clayMaterial({}), { ao: 0 }); m.position.set(2.6, 2.84, .9); m.castShadow = false; scene.add(m);
    return m;
  }
  function buildBuoy(scene) {
    const sc = new LC.Sculpt(311, { lump: .02 }); sc.add(S.ball(16, 12), { scale: [.42, .4, .42], color: (x, y) => LC.rgb(y > .06 ? '#d7452f' : '#f0e6cc'), gloss: .3 }); sc.add(S.tube([[0, .3, 0], [0, .85, 0]], [.09, .04], { radial: 8, segs: 3 }), { color: '#3a3a42' }); sc.add(S.ball(9, 7), { at: [0, .95, 0], scale: .1, color: '#ff6a4a', glow: .8, lump: 0 });
    const m = sc.mesh(LC.mat.still, { cell: .08 }); m.position.set(-4.6, .1, -11.5); scene.add(m); return m;
  }

  /* ------------------------------------------------------------------ */
  /* Удочка и плавники                                                    */
  /* ------------------------------------------------------------------ */
  function buildRod(scene) {
    const g = new THREE.Group(); scene.add(g);
    const line = new LC.Rope(30, 6, '#cf3f2c', LC.mat.still, { glow: .12 }), run = new LC.Rope(22, 5, '#cf3f2c', LC.mat.still, { glow: .12 }); g.add(line.mesh, run.mesh);
    const reel = new THREE.Group(), body = new THREE.Group(), crank = LC.model('crank'); reel.add(body, crank); g.add(reel);
    const charm = new THREE.Group(); charm.scale.setScalar(1.15); g.add(charm);
    const fr = LC.makeFin(1), fl = LC.makeFin(-1), fp = LC.makeFin(1, true); g.add(fr, fl, fp);
    /* тень. Её забыли переделать */
    const q = LC.Q; LC.Q = .6; const sh = new LC.Person({ sp: 'you', seed: 3, v: '' }); LC.Q = q;
    sh.mesh.material = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); sh.mesh.receiveShadow = false; sh.mesh.renderOrder = -20; sh.k = .78; sh.mesh.scale.setScalar(.78); sh.feet(); sh.root.position.set(.05, pier.DECK, .62); sh.root.rotation.y = Math.PI; sh.setPose('stand'); scene.add(sh.root); sh.step(0);
    return { g, view: null, line, run, reel, body, crank, charm, fr, fl, fp, shadow: sh, lv: {} };
  }
  /* надеть купленное: up — ступени прокачки, bait — наживка, charm — талисман */
  pier.setGear = function (up, bait, charm) {
    const r = pier.rig, L = r.lv, set = (k, v) => { if (L[k] === v) return false; L[k] = v; return true; };
    if (set('rod', up.rod || 0)) { if (r.view) r.view.dispose(); r.view = new LC.RodView(up.rod || 0); r.view.g.traverse((o) => { if (o.isMesh) o.castShadow = o === r.view.rope.mesh; }); r.g.add(r.view.g); }
    if (set('reel', up.reel || 0)) { while (r.body.children.length) r.body.remove(r.body.children[0]); r.body.add(LC.model('reel' + Math.min(5, up.reel || 0))); }
    if (set('line', up.line || 0)) { const c = LC.LINEC[Math.min(4, up.line || 0)][0]; r.line.paint(c); r.run.paint(c); pier.hook.setLine(c); }
    if (set('hk', [up.hook, up.sink, up.lamp].join())) pier.hook.setGear(up);
    if (set('bait', bait || '')) pier.hook.setBait(bait);
    if (set('charm', charm || '')) { while (r.charm.children.length) r.charm.remove(r.charm.children[0]); if (charm) r.charm.add(LC.model(charm)); }
    pier.setBucket(up.bucket || 0);
  };

  /* ------------------------------------------------------------------ */
  /* Обстановка пирса: всё, что куплено, видно                            */
  /* ------------------------------------------------------------------ */
  const DEC = pier.dec = {};
  /* где стоит садовый человек: каждый день ближе к воде, потом в воде по пояс, на табличке, на буе — и вдруг опять за спиной. Ведро и ванна с ним не пересекаются */
  const GN = [[-1.18, .55, .4, .4], [-1.24, .55, .04, .2], [-1.98, -.12, -.55, .5], [-1.7, -.16, -3.5, .3], [.08, 1.8, .03, -.3], [-4.6, .32, -11.5, 0], [.82, .55, .52, -2.1], [-1.2, .55, .22, 1.95]];
  pier.setDecor = function (have) {
    const D = pier.DECK, put = (id, x, y, z, ry, k) => { const m = LC.model(id); m.castShadow = true; m.position.set(x, y, z); m.rotation.y = ry || 0; if (k) m.scale.setScalar(k); pier.scene.add(m); return m; };
    for (const id of Object.keys(have)) {
      if (!have[id] || DEC[id]) continue;
      if (id === 'mat') DEC.mat = put('mat', .3, D, -.74, 0, .78);
      else if (id === 'umbrella') DEC.umbrella = put('umbrella', 2.88, D, -1.78, .2, .98);
      else if (id === 'chair') DEC.chair = put('chair', -1.0, D, 1.5, 2.75, .95);
      else if (id === 'feeder') DEC.feeder = put('feeder', -2.35, -.35, -2.5, .3, 1.15);
      else if (id === 'gnome') { DEC.gnome = put('gnome', 0, 0, 0, 0, .92); pier.gnomeAt(pier.gnomeN || 0); }
      else if (id === 'beacon') { const m = DEC.beacon = put('beacon', 3.4, .18, -7.2, -.3, 1.7); const sc = new LC.Sculpt(371, { lump: .06, freq: 2 }); for (const [x, z, k] of [[0, 0, .7], [.55, .2, .4], [-.5, .25, .38], [.1, -.4, .45]]) sc.add(S.ball(11, 8), { at: [x, -.1, z], scale: [k, k * .55, k], color: LC.marble('#7a7f7a', '#5f655f', 3) }); const q = sc.mesh(LC.mat.still, { cell: .08 }); q.position.set(3.4, .05, -7.2); q.castShadow = false; pier.scene.add(q); m.castShadow = false; }
      else if (id === 'garland') {
        const sc = new LC.Sculpt(372, { lump: .003 }), cs = ['#e0301f', '#f2c53a', '#4fae6a', '#4a90d9', '#e070b0']; sc.add(S.tube([[-1.52, .7, -1.24], [-1.5, 1.8, -1.24], [-1.54, 2.86, -1.24]], [.045, .038, .03], { radial: 8, segs: 6 }), { color: wood('#6b4732', '#4d3224') });
        const P = []; for (let i = 0; i <= 12; i++) { const t = i / 12; P.push([lerp(-1.54, 3.17, t), lerp(2.82, 2.78, t) - .5 * (1 - Math.pow(t * 2 - 1, 2)) + .02 * Math.sin(i * 2.3), lerp(-1.24, -2, t)]); } sc.add(S.tube(P, .008, { radial: 5, segs: 40 }), { color: '#2f4a38' });
        for (let i = 0; i < 19; i++) { const p = S.curve(P, (i + .6) / 19.2); sc.add(S.tube([[p[0], p[1], p[2]], [p[0], p[1] - .03, p[2]]], .016, { radial: 6, segs: 1 }), { color: '#2f4a38' }); sc.add(S.ball(9, 8), { at: [p[0], p[1] - .075, p[2]], scale: [.034, .05, .034], color: cs[i % 5], glow: .85, lump: 0 }); }
        const m = DEC.garland = sc.mesh(LC.mat.still, { cell: .04 }); m.castShadow = false; pier.scene.add(m);
      } else if (id === 'gena2') { const f = DEC.gena2 = LC.makeFish(LC.fishLooks.gena(.12, 1)); f.root.position.set(-2.55, D, 1.3); f.root.rotation.y = 2.75; f.mesh.castShadow = false; pier.scene.add(f.root); }
    }
  };
  pier.gnomeAt = (n) => { pier.gnomeN = n; const m = DEC.gnome; if (!m) return; const q = GN[n % GN.length]; m.position.set(q[0], q[1], q[2]); if (n % GN.length === 4) m.position.add(pier.sign.position); m.rotation.y = q[3] + Math.PI * (n % 8 < 6 ? 1 : 0); };

  /* ------------------------------------------------------------------ */
  /* Сборка сцены                                                         */
  /* ------------------------------------------------------------------ */
  pier.build = function () {
    const sc = pier.scene = new THREE.Scene();
    pier.cam = new THREE.PerspectiveCamera(60, 1, .05, 220);
    const key = pier.key = new THREE.DirectionalLight('#ffffff', 3); key.castShadow = true; key.shadow.mapSize.set(LC.lowEnd ? 1024 : 2048, LC.lowEnd ? 1024 : 2048);
    Object.assign(key.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5.5, near: 1, far: 30 }); key.shadow.bias = -.0008; key.shadow.normalBias = .02; key.position.set(-8.5, 11, -5); key.target.position.set(-.3, .5, .9); sc.add(key, key.target);
    pier.hemi = new THREE.HemisphereLight('#ffffff', '#888888', 1.7); sc.add(pier.hemi);
    pier.fill = new THREE.DirectionalLight('#9cc4dc', .9); pier.fill.position.set(4, 3, 6); sc.add(pier.fill);
    pier.lamp = new THREE.PointLight('#ffb765', 0, 9, 1.6); pier.lamp.position.set(2.4, 2.6, -.1); sc.add(pier.lamp);
  };
  /* по кускам, чтобы загрузка показывала движение */
  pier.parts = [
    () => { pier.build(); pier.scene.add(pier.sky = skyMesh()); pier.scene.add(pier.sea = seaMesh()); },
    () => { pier.deck = buildDeck(pier.scene); pier.sign = buildSign(pier.scene); },
    () => { pier.island = buildIsland(pier.scene); pier.clouds = buildClouds(pier.scene); },
    () => { pier.sun = buildSun(pier.scene); },
    () => { pier.kiosk = buildKiosk(pier.scene); },
    () => { pier.home = buildHome(pier.scene); pier.town = buildTown(pier.scene); },
    () => { pier.phone = buildPhone(pier.scene); pier.bucket = buildBucket(pier.scene); pier.props = buildProps(pier.scene); pier.bulb = buildLamp(pier.scene); pier.buoy = buildBuoy(pier.scene); },
    () => { pier.rig = buildRod(pier.scene); pier.hook = LC.makeHook(); pier.scene.add(pier.hook); pier.splash = new LC.Splash(pier.scene, 70, '#e4f2e6'); pier.setGear({}, 'cookie'); },
    () => { pier.makeGena(.12); pier.setMood('morning'); pier.placeSun(1); }
  ];
  pier.makeGena = (smile) => {
    if (pier.gena) pier.gena.dispose();
    const g = pier.gena = LC.makeFish(LC.fishLooks.gena(smile, 1)); g.root.position.set(1.98, pier.DECK, -1.2); g.root.rotation.y = -2.3; g.mesh.castShadow = false; pier.scene.add(g.root); g.step(LC.time.sm);
    if (!pier.genaShadow) {
      const q = LC.Q; LC.Q = .5; const p = pier.genaShadow = new LC.Person({ sp: 'fisher', seed: 9, v: '' }); LC.Q = q; p.mesh.material = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); p.mesh.receiveShadow = false; p.k = .72; p.mesh.scale.setScalar(.72); p.feet(); p.root.position.copy(g.root.position); p.root.rotation.y = g.root.rotation.y; p.setPose('idle'); p.step(0); pier.scene.add(p.root);
    }
  };

  /* ------------------------------------------------------------------ */
  /* Камера и взгляд                                                      */
  /* ------------------------------------------------------------------ */
  const look = pier.look = { yaw: 0, pitch: -.1, ty: 0, tp: -.1, x: 0, y: 1.72, z: .5, tx: 0, ty2: 1.72, tz: .5, k: 5, free: true, fovK: 1, tfov: 1 };
  pier.SPOT = {
    sea: { yaw: 0, pitch: -.1 }, gena: { yaw: -.98, pitch: -.12, x: .3, z: .02, fov: .84 }, bucket: { yaw: .55, pitch: -.8, x: -.1, z: .12, fov: .84 }, kiosk: { yaw: 2.26, pitch: -.03, x: -1.35, z: 1.02, fov: .95 }, phone: { yaw: 1.62, pitch: -.12, x: -.1, z: .28, fov: .84 },
    home: { yaw: -2.33, pitch: .02, x: .6, z: .6 }, album: { yaw: -1.16, pitch: -.72 }, below: { yaw: -.32, pitch: -1.02, fov: .9 }, sky: { yaw: -.12, pitch: .34 }, isle: { yaw: .25, pitch: .03, fov: .46 }, town: { yaw: 3.0, pitch: .02 }, shadow: { yaw: -2.2, pitch: -.78 }, back: { yaw: 0, pitch: -.1 }
  };
  /* на узком экране эти двое иначе не влезают */
  const NARROW = { gena: { yaw: -.93, pitch: -.13, x: -.34, z: .3, fov: 1.04 }, album: { yaw: -.95, pitch: -.82, x: .1, z: .4, fov: 1 }, phone: { yaw: 1.5, pitch: -.1, x: .1, z: .28, fov: 1.0 }, isle: { yaw: .25, pitch: .035, fov: .36 } };
  /* чем больше ведро, тем дальше отходим: влезть должно целиком */
  const SIZE = [[.3, .4], [.41, .34], [.5, .36], [.62, .54], [.56, .6]];
  pier.bucketSpot = (v) => { v = v || 1; /* v — сколько ширины экрана видно слева от окна */ const lv = Math.max(0, pier.bucket.userData.lv), a = pier.cam.aspect, nar = a < 1, S = SIZE[lv], b = pier.bucket.position, c = V3(b.x, b.y + S[1] * .55, b.z), d = V3(-.1, pier.EYE, .12).sub(c), k = lv > 1 ? .96 : .86, t = Math.tan(pier.baseFov() * k * Math.PI / 360), l = Math.max(d.length(), S[0] * (v < 1 ? 1.1 : 1.26) / (t * a * v), S[1] * .95 / (t * .7)); d.normalize(); return { yaw: Math.atan2(d.x, d.z) - Math.atan((1 - v) * t * a), pitch: -Math.asin(d.y) - (nar ? .09 : .12), x: c.x + d.x * l, y: c.y + d.y * l, z: c.z + d.z * l, fov: k }; };
  pier.lookAt = (name, k) => { const s = name === 'bucket' ? pier.bucketSpot() : typeof name === 'string' ? (pier.cam.aspect < 1 && NARROW[name]) || pier.SPOT[name] : name; look.ty = s.yaw; look.tp = s.pitch; look.tx = s.x || 0; look.tz = s.z === undefined ? pier.EYEZ : s.z; look.ty2 = s.y || pier.EYE; look.tfov = s.fov || 1; look.k = k || 4.2; look.spot = typeof name === 'string' ? name : ''; };
  pier.pan = (dx, dy) => { if (!look.free) return; look.ty = clamp(look.ty + dx, -3.1, 3.1); look.tp = clamp(look.tp + dy, -1.0, .75); look.k = 12; look.spot = ''; };

  pier.baseFov = () => { const a = pier.cam.aspect; return a < 1 ? lerp(73, 60, sat((a - .45) / .55)) : lerp(56, 50, sat(a - 1)); };

  /* удочка: куда смотрит, куда тянет */
  const rod = pier.rod = { swing: 0, lean: 0, lift: 0, bend: 0, crank: 0, sway: 0, end: V3(0, 1.1, -2.4), tip: V3(0, 2, -2.4), slack: .3, hidden: false, down: 0, low: 0, tw: new LC.Spring(150, 5), vib: 0 };
  /* точки вдоль удочки, для проверок */
  pier.rodPts = (n) => Array.from({ length: n + 1 }, (_, i) => V3(...rod.f(i / n)));
  /* дёрнуть удочку: кончик пружинит, леска звенит */
  rod.twang = (v) => { rod.tw.kick(v); rod.vib = Math.min(1, rod.vib + Math.abs(v) * .12); };
  const vA = V3(), vB = V3(), vC = V3(), vD = V3(), vE = V3(), vF = V3(), vG = V3(), UP = V3(0, 1, 0);
  /* наживка болтается на крючке, талисман на удочке, а сам крючок с наживкой — грузик на леске */
  const pend = pier.pend = new LC.Pend(.64, .5), baitS = new LC.Sway(.15, 1.3), charmS = new LC.Sway(.09, 1.0), qH = new THREE.Quaternion(), qS = new THREE.Quaternion(), eS = new THREE.Euler(); pier.wind = 0; pier.load = null;
  /* леска порвалась: на удочке остаётся кудрявый хвостик, крючок уплывает с человеком. Потом на хвостик вяжут новый */
  pier.tear = (on) => { const h = pier.hook; pier.hookFree = !!on; rod.torn = on ? 1 : 0; pend.L = on ? .3 : .64; if (!on) { pend.take(vF.set(rod.tip.x, rod.tip.y - .3, rod.tip.z), rod.tip); h.position.copy(vF); h.visible = true; LC.tween(.35, (t) => h.scale.setScalar(h.base * Math.max(.01, t)), null, LC.ease.back); } };
  pier.still = () => { pend.on = baitS.on = charmS.on = false; rod.tw.x = rod.tw.v = rod.vib = 0; };
  function rodStep(dt) {
    /* k: 0 — удочка в одной руке, 1 — в двух, крутим катушку. Тогда всё опускается вниз, чтобы не закрывать человека */
    /* человек висит перед лицом: катушку вниз, чтобы не закрывала его */
    rod.low = damp(rod.low, rod.show ? 1 : 0, 6, dt || 1 / 60);
    const k = rod.hold = damp(rod.hold || 0, rod.both ? 1 : 0, 10, dt || 1 / 60), nar = pier.cam.aspect < 1;
    const g = pier.rig, sw = rod.swing, wl = nar ? .35 + .95 * clamp(pier.cam.aspect - .46, 0, .5) : 0, w = nar ? lerp(.15 + .02 * k, wl, rod.low) : .26, B = vA.set(w + rod.lean * .05, 1.26 + rod.lift * .16 + pier.bob - rod.down * .7 - rod.low * (nar ? .3 : .06) - k * (nar ? .23 : .1), -.26 + sw * -.05);
    const pit = .42 + rod.lift * .55 - sw * .85, yaw = (nar ? lerp(.18, Math.asin(clamp((wl + .05) / 1.27, 0, .6)), rod.low) : .07) - rod.lean * .55, L = 2.25, aw = smooth(.42, .7, -look.pitch) * (1 - smooth(0, .35, look.yaw)), D = vB.set(-Math.sin(yaw) * Math.cos(pit), Math.sin(pit), -Math.cos(yaw) * Math.cos(pit));
    /* смотрим под ноги — удочку отводим в сторону, чтобы рукав не лежал поперёк экрана */
    if (aw > 0) { B.x -= 1.5 * aw; B.z -= 1.1 * aw; B.y -= .35 * aw; }
    /* на крючке человек: кончик удочки ровно над ним, а вся удочка — ближе к глазам, чем он. Тогда он качается за ней и не проходит насквозь */
    const ov = rod.ov = damp(rod.ov || 0, rod.over ? 1 : 0, rod.over ? 9 : 6, dt || 1 / 60); if (rod.over) (rod.ot || (rod.ot = V3())).copy(rod.over);
    if (ov > .002 && rod.ot) { const x = rod.ot.x + .04 - B.x, z = rod.ot.z + .12 - B.z; D.lerp(vG.set(x, Math.sqrt(Math.max(.6, L * L - x * x - z * z)), z).normalize(), ov).normalize(); }
    const tx = B.x + D.x * L, ty = B.y + D.y * L, tz = B.z + D.z * L, P = vC.set(rod.end.x - tx, rod.end.y - ty, rod.end.z - tz).normalize(), dp = P.dot(D); P.addScaledVector(D, -dp * .75);
    const bk = (.05 + (rod.bend + clamp(rod.tw.step(dt || 1 / 60), -.7, .9)) * .62) * (g.view.d.soft || 1), f0 = (t) => { const q = Math.pow(t, 2.3) * bk * L * .62; return [B.x + D.x * L * t + P.x * q, B.y + D.y * L * t + P.y * q - .03 * t * t, B.z + D.z * L * t + P.z * q]; };
    const f = g.view.set(f0), T = f(1); rod.tip.set(T[0], T[1], T[2]); rod.f = f;
    const a = rod.tip, b = rod.end, sag = rod.slack * (.25 + a.distanceTo(b) * .16); rod.vib *= Math.exp(-4.5 * (dt || 1 / 60)); const vb = rod.vib * .016 * Math.min(1, a.distanceTo(b)) * Math.sin(LC.time.t * 63);
    const cl = (rod.torn || 0) * .034; g.line.set((t) => [lerp(a.x, b.x, t) + vb * Math.sin(t * Math.PI) + cl * t * Math.sin(t * 15), lerp(a.y, b.y, t) - sag * 4 * t * (1 - t) * .5, lerp(a.z, b.z, t) + cl * t * Math.cos(t * 15)], () => .0052 + .0012 * (1 - rod.bend));
    /* руки сидят точно на удочке, даже если палка кривая */
    const cs = Math.cos(-rod.crank), sn = Math.sin(-rod.crank); LC.placeOn(g.fr, f, .1); LC.placeOn(g.reel, f, .24, [0, .052, 0]); g.crank.rotation.x = -rod.crank;
    /* леска по удочке: с катушки до самого кончика */
    vF.set(0, 1, 0).applyQuaternion(g.reel.quaternion); g.run.set((t) => { const q = lerp(.24, 1, t), p = f(q), h = lerp(.08, g.view.d.rad(q) + .011 * (1 - .8 * smooth(.88, 1, t)), smooth(0, .24, t)); return [p[0] + vF.x * h, p[1] + vF.y * h, p[2] + vF.z * h]; }, () => .0042);
    /* правая рука переходит с рукояти на ручку катушки, левая подхватывает удочку */
    g.fr.visible = k < .5; g.fp.visible = !g.fr.visible; g.fl.visible = k > .02;
    if (k > .02) {
      const h = 1 - k; vE.set(.115, .072 * cs, .072 * sn).applyQuaternion(g.reel.quaternion).add(g.reel.position); vD.copy(g.fr.position); g.fl.position.set(vD.x - h * .4, vD.y - h * .55, vD.z + h * .3); g.fl.quaternion.copy(g.fr.quaternion);
      g.fr.position.lerp(vE, k); g.fp.position.copy(g.fr.position); g.fp.quaternion.copy(g.reel.quaternion);
    }
    const c = f(.36), w2 = LC.time.t; g.charm.position.set(c[0], c[1] - .022, c[2]); charmS.step(dt || 1 / 60, g.charm.position, pier.wind * .8); g.charm.rotation.set(charmS.x, .5 + .5 * Math.sin(w2 * .6), charmS.z);
  }

  /* ------------------------------------------------------------------ */
  /* Каждый кадр                                                          */
  /* ------------------------------------------------------------------ */
  pier.bob = 0; pier.day = 0; pier.isleEye = 0;
  pier.update = function (dt) {
    const T = LC.time, c = pier.cam, l = look;
    moodStep(dt);
    l.yaw += LC.angDiff(l.yaw, l.ty) * (1 - Math.exp(-l.k * dt)); l.pitch = damp(l.pitch, l.tp, l.k, dt); l.x = damp(l.x, l.tx, l.k * .8, dt); l.y = damp(l.y, l.ty2, l.k * .8, dt); l.z = damp(l.z, l.tz, l.k * .8, dt); l.fovK = damp(l.fovK, l.tfov, l.k * .8, dt);
    pier.bob = Math.sin(T.t * 1.15) * .008;
    const sh = pier.shake || 0; if (sh) pier.shake = Math.max(0, sh - dt * 1.6);
    c.position.set(l.x + Math.sin(T.t * .5) * .008 + (Math.random() - .5) * sh * .05, l.y + pier.bob + (Math.random() - .5) * sh * .05, l.z);
    c.rotation.set(l.pitch + Math.sin(T.t * .7) * .004 + (pier.pitchAdd || 0), l.yaw + (pier.yawAdd || 0), Math.sin(T.t * .43) * .005 + (pier.roll || 0), 'YXZ');
    const fov = pier.baseFov() * l.fovK; if (Math.abs(c.fov - fov) > .01) { c.fov = fov; c.updateProjectionMatrix(); }
    pier.wind = LC.wind(T.t);
    /* на крючке человек — крючок там, где тот висит. Пусто — качается под кончиком удочки */
    if (pier.load) { vF.subVectors(rod.tip, pier.load); qH.setFromUnitVectors(UP, vF.lengthSq() > 1e-6 ? vF.normalize() : UP); rod.end.copy(pier.load).sub(pier.hook.hangOff(vE).applyQuaternion(qH)); }
    else if (!pier.hookHeld) { rod.end.copy(pend.step(dt, rod.tip, pier.wind)); rod.slack = 0; }
    if (pier.load || pier.hookHeld) pend.take(rod.end, rod.tip);
    rodStep(dt); pier.rig.g.visible = !rod.hidden;
    if (!pier.hookFree) { const h = pier.hook; h.position.copy(rod.end); h.visible = !rod.hidden; if (!pier.load) { vF.subVectors(rod.tip, rod.end); if (vF.lengthSq() > 1e-6) qH.setFromUnitVectors(UP, vF.normalize()); } h.quaternion.copy(qH); if (!h.bared) { baitS.step(dt, rod.end, pier.wind * .7); h.userData.bait.quaternion.copy(qH).invert().multiply(qS.setFromEuler(eS.set(baitS.x, .16 * Math.sin(T.t * .7), baitS.z))); } }
    bucketRock(dt);
  };

  /* леска от кончика удочки Геннадия до воды */
  const LINES = {}, fishLine = (id, f, T) => {
    if (!f.tip) return; const r = LINES[id] || (LINES[id] = new LC.Rope(8, 4, '#f0e6cc', LC.mat.still, { glow: .25 })); if (!r.mesh.parent) pier.scene.add(r.mesh);
    f.root.updateMatrixWorld(true); const a = f.tip.getWorldPosition(vD); r.set((t) => [a.x + .03 * Math.sin(T * .9 + t * 2) * t, lerp(a.y, -.9, t), a.z + .02 * Math.sin(T * .7) * t], () => .0042);
  };
  pier.step = function () {
    const T = LC.time.sm, dt = 1 / LC.time.fps, n = now, U = LC.U;
    U.uSm.value = T; U.uBoil.value = Math.floor(T * 6) * .37; seaU.uWaveT.value = T; seaU.uWaveA.value = pier.waveA || 1;
    pier.gena.step(T); fishLine('gena', pier.gena, T); pier.kiosk.zina.step(T);
    pier.kiosk.dried.forEach((m, i) => { const s = m.userData.sw || (m.userData.sw = new LC.Sway(.3 + i * .05, .5)); s.step(dt, m.position, LC.wind(T - i * .22) * 1.5); m.rotation.set(s.x, .35 * Math.sin(T * .9 + i * 2), s.z); });
    pier.home.smoke.forEach((m, i) => { const q = ((T * .16 + i / 5) % 1); m.position.set(.82 + Math.sin(q * 5 + i) * .12 + q * .5, 3.7 + q * 2.2, -1.5); m.scale.setScalar(.5 + q * 1.3 * (1 - smooth(.8, 1, q))); });
    pier.clouds.forEach((m, i) => { const D = m.userData, s = D.sw ? D.sw.step(dt) : 0; m.position.x = D.x + Math.sin(T * .05 + i) * 1.6 + s * Math.cos(D.a); m.position.z = D.z + s * Math.sin(D.a); m.position.y = D.y + Math.sin(T * .8 + i * 2) * .14 + s * s * .05; m.rotation.z = .025 * Math.sin(T * .6 + i) + s * .07; });
    if (Math.abs(look.yaw) > 1.4) for (const f of pier.town.folk) { f.root.position.x += f.vx * dt; if (Math.abs(f.root.position.x) > 13) f.vx *= -1; const st = pier.townStare; f.root.rotation.y = st ? Math.atan2(-f.root.position.x, -f.root.position.z) : (f.vx > 0 ? Math.PI / 2 : -Math.PI / 2); if (st) f.root.position.x -= f.vx * dt; f.root.position.y = .62 + (st ? 0 : .09 * Math.abs(Math.sin(T * 5 + f.ph))); f.step(T); }
    const b = pier.buoy; b.position.y = LC.wave(b.position.x, b.position.z, T) - .02; const bs = b.userData.sw ? b.userData.sw.step(dt) : 0; b.position.y -= Math.abs(bs) * .12; b.rotation.set(.14 * Math.sin(T * 1.3), T * .1, .16 * Math.sin(T * 1.1 + 1) + bs); const sg = pier.sign, ss = sg.userData.sw ? sg.userData.sw.step(dt) : 0; sg.rotation.z = (sg.userData.rz === undefined ? sg.userData.rz = sg.rotation.z : sg.userData.rz) + ss;
    const s = pier.sun; for (const m of [s.sun, s.moon]) m.rotation.z = m === s.sun ? T * .06 : .06 * Math.sin(T * .5);
    s.stars.material.opacity = n.star; s.stars.visible = n.star > .02;
    /* остров с каждым днём ближе */
    const near = Math.min(1, pier.day / 26), I = pier.island, dist = lerp(74, 47, near), a = -.235; I.position.set(Math.sin(a) * dist, -.7 + .06 * Math.sin(T * .35), -Math.cos(a) * dist); I.rotation.y = -a + .04; I.userData.lid.rotation.x = lerp(1.25, .05, pier.isleEye); I.userData.eye.rotation.y = .25 * Math.sin(T * .3);
    pier.bucketStep(T); if (DEC.gena2) { DEC.gena2.gx = pier.gena.gx; DEC.gena2.gy = pier.gena.gy; DEC.gena2.step(T); fishLine('gena2', DEC.gena2, T + 3); }
    { const f = pier.phone, D = f.userData, s = D.sw || (D.sw = new LC.Spring(130, 4.5)); if (pier.ringing) { D.hs.rotation.z = .16 * Math.sin(T * 60); f.rotation.z = .02 * Math.sin(T * 47); s.x = .12; } else { s.step(dt); D.hs.rotation.z = clamp(s.x * 1.5, -.3, .3); f.rotation.z = clamp(s.x * .25, -.06, .06); } }
    if (pier.radioOn && LC.time.frame % 5 === 0) LC.jelly(pier.props.radio, .22); /* пляшет в такт */
    pier.splash.step(dt);
    if (pier.onStep) for (const f of pier.onStep) f(T, dt);
    LC.needShadow = true;
  };
  pier.onStep = [];

  /* перед рисованием: краски сцены */
  pier.apply = function () {
    const U = LC.U, n = LC.weather ? LC.weather.colour(now) : now;
    // У неба, отражения и света одна палитра. Время суток меняется независимо.
    skyU.uTop.value = n.top; skyU.uMid.value = seaU.uSkyMid.value = n.mid;
    skyU.uSunC.value = seaU.uSunC.value = n.key; skyU.uSunK.value = n.sun ?? 1;
    seaU.uSeaA.value = n.sea; seaU.uSeaB.value = n.crest;
    U.uFogHigh.value.copy(n.hi); U.uFogLow.value.copy(n.lo); U.uFogNear.value = n.fn; U.uFogFar.value = n.ff; U.uFogMax.value = 1; U.uRim.value.copy(n.rim); U.uRimK.value = .34; U.uCaust.value = 0; U.uExpo.value = n.expo; U.uSat.value = 1.06;
    pier.key.color.copy(n.key); pier.key.intensity = n.kI; pier.hemi.color.copy(n.sky); pier.hemi.groundColor.copy(n.gnd); pier.hemi.intensity = n.hI; pier.fill.color.copy(n.mid); pier.fill.intensity = n.kI * .3; pier.lamp.intensity = n.lamp * 7; pier.bulb.material.userData.u.uTintK.value = 1 - n.lamp; pier.bulb.material.userData.u.uTint.value.set('#d8cfae');
  };

  /* ------------------------------------------------------------------ */
  /* Солнце и луна: их перевешивает рука                                  */
  /* ------------------------------------------------------------------ */
  const SUNP = V3(9.5, 17.5, -52), HID = V3(12, 62, -52);
  pier.placeSun = (day) => { const s = pier.sun; s.sun.visible = !!day; s.moon.visible = !day; s.sun.position.copy(SUNP); s.moon.position.copy(SUNP); const d = SUNP.clone().normalize(); skyU.uSunD.value.copy(d); seaU.uSun2.value.set(d.x, d.y * .8, d.z).normalize(); };
  /* рука снимает одно светило и лепит другое; mood меняется в середине */
  pier.swapSun = function (day, mood, done) {
    if (!pier.hand) { const h = pier.hand = LC.makeBigHand({ arm: 6, mat: LC.mat.sky }); h.root.scale.setScalar(4.6); h.mesh.castShadow = h.mesh.receiveShadow = false; h.mesh.frustumCulled = false; pier.scene.add(h.root); }
    const h = pier.hand, s = pier.sun, a = day ? s.moon : s.sun, b = day ? s.sun : s.moon, off = V3(.7, 6.7, 1.7), P = V3(); h.root.visible = true; h.root.rotation.set(.12, .5, .06);
    const put = (p) => h.root.position.set(p.x + off.x, p.y + off.y, p.z + off.z);
    LC.emit('hand', 0);
    LC.tween(1.25, (t) => { P.lerpVectors(HID, SUNP, t); put(P); h.set(.15 + .1 * t); }, () => {
      LC.tween(.3, (t) => h.set(lerp(.25, 1, t)), () => {
        LC.emit('hand', 1); if (mood) pier.setMood(mood, 1.7);
        LC.tween(.85, (t) => { P.lerpVectors(SUNP, HID, t); a.position.copy(P); a.rotation.z += .02; put(P); }, () => {
          a.visible = false; b.visible = true; b.position.copy(HID);
          LC.tween(1.0, (t) => { P.lerpVectors(HID, SUNP, t); b.position.copy(P); put(P); }, () => {
            LC.emit('hand', 2); pier.shake = .5;
            LC.tween(.35, (t) => h.set(lerp(1, .1, t)), () => { LC.tween(.9, (t) => { P.lerpVectors(SUNP, HID, t); put(P); }, () => { h.root.visible = false; if (done) done(); }, LC.ease.in); });
          }, LC.ease.out);
        }, LC.ease.in);
      });
    }, LC.ease.out);
  };
  /* рука мелькнула в кадре, будто забыли убрать */
  pier.handGlitch = function () { pier.swapReady = true; const h = pier.hand || (pier.hand = (() => { const q = LC.makeBigHand({ arm: 6, mat: LC.mat.sky }); q.root.scale.setScalar(4.6); q.mesh.castShadow = q.mesh.receiveShadow = false; q.mesh.frustumCulled = false; pier.scene.add(q.root); return q; })()); if (h.root.visible && h.busy) return; h.root.visible = true; h.root.rotation.set(.1, -.4, -.5); h.set(.3); h.root.position.set(-15, 23, -46); LC.after(.19, () => { h.root.visible = false; }); };

  /* большая тень под водой */
  pier.bigShadow = function (done) { const x0 = -15, x1 = 14; LC.tween(9, (t, k) => { seaU.uBig.value.set(lerp(x0, x1, k), -5.4 - 1.2 * Math.sin(k * 3), -Math.PI / 2, 1.3); seaU.uBigK.value = smooth(0, .12, k) * smooth(1, .88, k); }, done, (t) => t); };
})();
