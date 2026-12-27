/* Пластилин: рисунок поверхности (отпечатки, вмятины), материал и лепка форм. */
(function () {
  'use strict';
  const LC = window.LC, TAU = LC.TAU;
  const { lerp, sat, smooth, clamp, Rng, noise3, tileNoise } = LC;

  /* ------------------------------------------------------------------ */
  /* 1. Поверхность. Картинка 512x512, которая бесшовно повторяется.      */
  /*    R,G — наклон поверхности, B — разводы цвета, A — высота.          */
  /* ------------------------------------------------------------------ */
  function clayPixels(N) {
    const H = new Float32Array(N * N), rng = new Rng(20250217);
    const at = (x, y) => (((y % N) + N) % N) * N + (((x % N) + N) % N);
    const k = N / 512;

    /* крупные вмятины от пальцев */
    for (let n = 0; n < 40; n++) {
      const cx = rng.range(0, N), cy = rng.range(0, N), r = rng.range(26, 74) * k, sq = rng.range(.6, 1), a = rng.range(0, TAU);
      const ca = Math.cos(a), sa = Math.sin(a), d = rng.range(1.2, 3.4) * (rng.chance(.72) ? -1 : .8);
      const R = Math.ceil(r * 1.25);
      for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
        const u = (x * ca + y * sa) / r, v = (-x * sa + y * ca) / (r * sq), q = u * u + v * v;
        if (q > 1.5) continue;
        const bump = q < 1 ? (1 - q) * (1 - q) : 0, rim = Math.exp(-Math.pow((Math.sqrt(q) - 1) * 6, 2)) * .22;
        H[at(cx + x | 0, cy + y | 0)] += d * bump - Math.sign(d) * rim;
      }
    }
    /* общая неровность */
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = x / N, v = y / N;
      H[y * N + x] += tileNoise(u * 7, v * 7, 7, 3) * 1.5 + tileNoise(u * 19, v * 19, 19, 11) * .62 + tileNoise(u * 61, v * 61, 61, 29) * .2;
    }
    /* следы стеки: тонкие царапины */
    for (let n = 0; n < 15; n++) {
      let x = rng.range(0, N), y = rng.range(0, N), a = rng.range(0, TAU);
      const len = rng.range(50, 170) * k, curl = rng.range(-.012, .012), w = rng.range(1.1, 2.3) * k, d = rng.range(.35, .9);
      for (let s = 0; s < len; s++) {
        a += curl; x += Math.cos(a); y += Math.sin(a);
        const f = Math.sin(Math.PI * s / len), R = Math.ceil(w * 2.4);
        for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
          const q = (i * i + j * j) / (w * w);
          if (q < 5) H[at(x + i | 0, y + j | 0)] -= d * f * Math.exp(-q) * .55;
        }
      }
    }
    /* отпечатки пальцев */
    const mask = new Float32Array(N * N);
    for (let n = 0; n < 13; n++) {
      const cx = rng.range(0, N), cy = rng.range(0, N), rx = rng.range(44, 58) * k, ry = rx * rng.range(1.25, 1.55);
      const a = rng.range(0, TAU), ca = Math.cos(a), sa = Math.sin(a), type = rng.int(0, 2), ph = rng.range(0, TAU);
      const period = rng.range(6.2, 7.4) * k, amp = rng.range(.5, .85), warp = rng.range(.05, .12), salt = rng.range(0, 90);
      const R = Math.ceil(ry * 1.05);
      for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
        const lx = x * ca + y * sa, ly = -x * sa + y * ca, u = lx / rx, v = ly / ry, q = Math.sqrt(u * u + v * v);
        if (q >= 1) continue;
        const wob = noise3(u * 2.2 + salt, v * 2.2, 5) * warp * rx * 2;
        let dist;
        if (type === 0) dist = Math.sqrt(lx * lx + ly * ly * .72);
        else if (type === 1) { const dy = Math.max(0, -ly + ry * .1), dy2 = Math.max(0, ly - ry * .95); dist = Math.sqrt(lx * lx + dy * dy + dy2 * dy2); }
        else dist = ly + rx * .55 * Math.exp(-u * u * 3.2);
        const ridge = Math.sin((dist + wob) / period * TAU + ph);
        const broken = .62 + .5 * sat(noise3(lx * .09 + salt, ly * .09, 9) * 1.6 + .45);
        const m = smooth(1, .72, q), id = at(cx + x | 0, cy + y | 0), over = 1 - mask[id];
        mask[id] = Math.max(mask[id], m);
        H[id] += over * m * (ridge * amp * broken - 1.15 * (1 - q * q));
      }
    }

    /* высота -> наклоны */
    const out = new Uint8Array(N * N * 4);
    let lo = 1e9, hi = -1e9;
    for (let i = 0; i < H.length; i++) { if (H[i] < lo) lo = H[i]; if (H[i] > hi) hi = H[i]; }
    const inv = 1 / (hi - lo), K = 1 / k;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x, xm = y * N + (x + N - 1) % N, xp = y * N + (x + 1) % N;
      const ym = ((y + N - 1) % N) * N + x, yp = ((y + 1) % N) * N + x;
      const sx = (H[xp] - H[xm]) * .5 * K, sy = (H[yp] - H[ym]) * .5 * K;
      const blot = tileNoise(x / N * 5, y / N * 5, 5, 71) * .62 + tileNoise(x / N * 13, y / N * 13, 13, 5) * .36 + tileNoise(x / N * 47, y / N * 47, 47, 8) * .16;
      out[i * 4] = clamp(128 + sx * 127, 0, 255);
      out[i * 4 + 1] = clamp(128 + sy * 127, 0, 255);
      out[i * 4 + 2] = clamp(128 + blot * 127, 0, 255);
      out[i * 4 + 3] = clamp((H[i] - lo) * inv * 255, 0, 255);
    }
    return out;
  }

  let px = null;
  LC.clayTexture = function (N) {
    N = N || 512;
    px = { N, d: clayPixels(N) };
    const t = new THREE.DataTexture(px.d, N, N, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  };

  /* Та же поверхность картинкой для кнопок и карточек (HTML). */
  LC.clayCssImage = function (size, power, scale) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d'), im = g.createImageData(size, size), N = px.N, s = scale || 1;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const X = Math.floor(x * s) % N, Y = Math.floor(y * s) % N, i = (Y * N + X) * 4;
      const l = ((px.d[i] - 128) * .75 + (px.d[i + 1] - 128)) / 127 * power + (px.d[i + 2] - 128) / 127 * power * .22;
      const j = (y * size + x) * 4, v = l > 0 ? 255 : 0;
      im.data[j] = im.data[j + 1] = im.data[j + 2] = v;
      im.data[j + 3] = clamp(Math.abs(l) * 255, 0, 150);
    }
    g.putImageData(im, 0, 0);
    return c.toDataURL('image/png');
  };

  /* ------------------------------------------------------------------ */
  /* 2. Материал                                                          */
  /* ------------------------------------------------------------------ */
  const col = (h) => new THREE.Color(h);
  const U = LC.U = {
    uClayTex: { value: null },
    uFogLow: { value: col('#9fb7a8') }, uFogHigh: { value: col('#e6cfa0') },
    uFogNear: { value: 10 }, uFogFar: { value: 40 }, uFogMax: { value: 1 },
    uRim: { value: col('#ffd9a8') }, uRimK: { value: .35 },
    uCaust: { value: 0 }, uSm: { value: 0 }, uBoil: { value: 0 },
    uExpo: { value: 1 }, uSat: { value: 1.08 }
  };

  LC.GLSL = `
uniform vec3 uFogLow; uniform vec3 uFogHigh; uniform float uFogNear; uniform float uFogFar; uniform float uFogMax;
uniform float uExpo; uniform float uSat;
vec3 lcFogCol(vec3 dir){ return mix(uFogLow, uFogHigh, smoothstep(-.5, .5, dir.y)); }
vec3 lcFog(vec3 c, vec3 wp){
  vec3 d = wp - cameraPosition; float L = length(d);
  float x = max(0., L - uFogNear) / uFogFar;
  return mix(c, lcFogCol(d / max(L, 1e-3)), (1. - exp(-x * sqrt(x + .02))) * uFogMax);
}
vec3 lcOut(vec3 c){
  c = max(c * uExpo, 0.);
  float l = dot(c, vec3(.2126, .7152, .0722));
  c = max(mix(vec3(l), c, uSat), 0.);
  float m = max(c.r, max(c.g, c.b));
  float t = m <= .55 ? m : .55 + (1. - exp(-(m - .55) / .45)) * .45;
  vec3 r = c * (t / max(m, 1e-4));
  r = mix(r, vec3(t), smoothstep(.9, 3.5, m) * .6);
  return pow(r, vec3(1. / 2.2));
}
float lcCaustic(vec2 p, float t){
  vec2 i = p; float c = 0.;
  for (int n = 0; n < 3; n++) {
    float a = t * (1. - .28 * float(n + 1));
    i = p + vec2(cos(a - i.x) + sin(a + i.y), sin(a - i.y) + cos(a + i.x));
    c += 1. / length(vec2(p.x / (sin(i.x + a) * 90.), p.y / (cos(i.y + a) * 90.)) + 1e-4);
  }
  c /= 3.; c = 1.17 - pow(c, 1.4) ; return pow(abs(c), 8.);
}`;

  const VERT_PARS = `
attribute vec3 aClay;
varying vec3 vCP; varying vec3 vCN; varying vec3 vCk; varying vec3 vWP;
uniform float uBoil; uniform float uBoilAmp; uniform float uTexScale; uniform float uSm;`;

  const VERT_BEGIN = `
vec3 transformed = vec3(position);
{
  float ms = length(modelMatrix[0].xyz);
  vCP = position * ms * uTexScale + aClay.x * vec3(3.17, 7.31, 5.73);
  #ifdef USE_INSTANCING
    vCP += instanceMatrix[3].xyz * vec3(1.7, 2.3, 1.1);
  #endif
  vCN = normal;
  vCk = aClay;
  /* дрожь общая на всю фигуру: соседние кусочки едут вместе и не протыкают друг друга */
  vec3 q = position * 4.6 + uBoil * vec3(1.31, 2.17, 1.73);
  transformed += uBoilAmp * vec3(sin(q.y + 1.7 * q.z), sin(q.z * 1.1 + 1.3 * q.x), sin(q.x * .9 + 1.5 * q.y));
  vCP += uBoilAmp * 3. * vec3(sin(uBoil * 2.1 + aClay.x), sin(uBoil * 3.3), cos(uBoil * 1.7 + aClay.x));
}`;

  const VERT_WORLD = `
{
  vec4 lcW = vec4(transformed, 1.);
  #ifdef USE_INSTANCING
    lcW = instanceMatrix * lcW;
  #endif
  vWP = (modelMatrix * lcW).xyz;
}`;

  const FRAG_PARS = `
varying vec3 vCP; varying vec3 vCN; varying vec3 vCk; varying vec3 vWP;
uniform sampler2D uClayTex; uniform float uBump; uniform float uGloss; uniform float uBlot;
uniform vec3 uRim; uniform float uRimK; uniform float uCaust; uniform float uSm; uniform vec3 uTint; uniform float uTintK;
${LC.GLSL}
vec3 lcPerturb(vec3 sp, vec3 sn, vec2 dh, float fd){
  vec3 sx = dFdx(sp), sy = dFdy(sp);
  vec3 r1 = cross(sy, sn), r2 = cross(sn, sx);
  float det = dot(sx, r1) * fd;
  vec3 g = sign(det) * (dh.x * r1 + dh.y * r2);
  return normalize(abs(det) * sn - g);
}`;

  const FRAG_COLOR = `
vec3 lcB = pow(abs(normalize(vCN)) + 1e-4, vec3(5.)); lcB /= (lcB.x + lcB.y + lcB.z);
vec4 lcX = texture2D(uClayTex, vCP.zy), lcY = texture2D(uClayTex, vCP.xz), lcZ = texture2D(uClayTex, vCP.xy);
float lcBl = dot(lcB, vec3(lcX.b, lcY.b, lcZ.b)) - .5;
float lcH = dot(lcB, vec3(lcX.a, lcY.a, lcZ.a));
diffuseColor.rgb *= 1. + lcBl * uBlot;
diffuseColor.rgb *= .82 + .36 * smoothstep(.15, .8, lcH);
diffuseColor.rgb = mix(diffuseColor.rgb, uTint, uTintK);`;

  const FRAG_ROUGH = `
roughnessFactor = clamp(roughness - uGloss - vCk.y * .42 + (lcH - .5) * .25, .12, 1.);`;

  const FRAG_NORMAL = `
{
  vec2 a = lcX.rg * 2. - 1., b = lcY.rg * 2. - 1., c = lcZ.rg * 2. - 1.;
  vec3 g = lcB.x * vec3(0., a.y, a.x) + lcB.y * vec3(b.x, 0., b.y) + lcB.z * vec3(c.x, c.y, 0.);
  float k = uBump * (1. - .75 * clamp(vCk.y, 0., 1.));
  normal = lcPerturb(-vViewPosition, normal, vec2(dot(g, dFdx(vCP)), dot(g, dFdy(vCP))) * k, faceDirection);
}`;

  const FRAG_LIGHT = `
{
  vec3 V = normalize(vViewPosition);
  float nv = clamp(dot(normal, V), 0., 1.);
  outgoingLight += diffuseColor.rgb * uRim * pow(1. - nv, 2.6) * uRimK;
  outgoingLight += uRim * pow(1. - nv, 4.) * vCk.y * .18;
  outgoingLight = mix(outgoingLight, diffuseColor.rgb * (1. + vCk.z * 1.6), clamp(vCk.z, 0., 1.));
  if (uCaust > .001) {
    vec3 wn = inverseTransformDirection(normal, viewMatrix);
    vec2 cp = mod(vWP.xz * 1.1 + vec2(vWP.y * .55, -vWP.y * .3), 6.2831) - 250.;
    outgoingLight += diffuseColor.rgb * uRim * lcCaustic(cp, uSm * .55 + 23.) * uCaust * smoothstep(-.2, .8, wn.y);
  }
  outgoingLight = lcFog(outgoingLight, vWP);
}`;

  /* extra: { vertPars, vertNormal, vertPos, fragColor, fragLight } — добавки для моря и особых штук */
  LC.clayMaterial = function (o) {
    o = o || {};
    const own = {
      uBoilAmp: { value: o.boil || 0 }, uTexScale: { value: o.tex || 1.1 }, uBump: { value: o.bump === undefined ? .55 : o.bump },
      uGloss: { value: o.gloss || 0 }, uBlot: { value: o.blot === undefined ? .3 : o.blot },
      uTint: { value: col(o.tint || '#000000') }, uTintK: { value: o.tintK || 0 }
    };
    if (o.uniforms) Object.assign(own, o.uniforms);
    const x = o.extra || {};
    const m = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: o.rough === undefined ? .62 : o.rough, metalness: 0,
      side: o.side || THREE.FrontSide, transparent: !!o.transparent, opacity: o.opacity === undefined ? 1 : o.opacity
    });
    m.toneMapped = false;
    m.fog = false;
    m.userData.u = own;
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U, own);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\n' + VERT_PARS + (x.vertPars || ''))
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + (x.vertNormal || ''))
        .replace('#include <begin_vertex>', VERT_BEGIN + (x.vertPos || ''))
        .replace('#include <project_vertex>', '#include <project_vertex>\n' + VERT_WORLD);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\n' + FRAG_PARS + (x.fragPars || ''))
        .replace('#include <color_fragment>', '#include <color_fragment>\n' + FRAG_COLOR + (x.fragColor || ''))
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + FRAG_ROUGH)
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + FRAG_NORMAL)
        .replace('#include <opaque_fragment>', (x.fragLight || '') + FRAG_LIGHT + '\n#include <opaque_fragment>')
        .replace('#include <tonemapping_fragment>', '')
        .replace('#include <colorspace_fragment>', 'gl_FragColor.rgb = lcOut(gl_FragColor.rgb);')
        .replace('#include <fog_fragment>', '');
    };
    const key = 'clay:' + (x.key || '');
    m.customProgramCacheKey = () => key;
    return m;
  };

  /* Простой материал без света: для лучей, пузырей, сияния. */
  LC.flatMaterial = function (o) {
    const m = new THREE.ShaderMaterial({
      uniforms: Object.assign({}, U, o.uniforms || {}),
      vertexShader: (o.vertPars || '') + '\nvarying vec2 vUv; varying vec3 vWP;\nvoid main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); ' + (o.vert || '') + ' vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'varying vec2 vUv; varying vec3 vWP; uniform sampler2D uClayTex; uniform float uSm;\n' + LC.GLSL + (o.fragPars || '') + '\nvoid main(){ ' + o.frag + ' }',
      transparent: o.transparent !== false, depthWrite: !!o.depthWrite, depthTest: o.depthTest !== false,
      blending: o.blending || THREE.NormalBlending, side: o.side || THREE.DoubleSide
    });
    m.toneMapped = false;
    return m;
  };

  LC.mats = function () {
    LC.mat = {
      still: LC.clayMaterial({ boil: 0 }),
      live: LC.clayMaterial({ boil: .0065, tex: 1.7, bump: .48 }),   /* на людях отпечатки мельче: видно, что это палец, а не доска */
      wet: LC.clayMaterial({ boil: .0065, tex: 1.7, gloss: .26, bump: .44 }),
      big: LC.clayMaterial({ boil: 0, tex: .34, bump: 1.1 }),
      sky: LC.clayMaterial({ boil: 0, tex: .34, bump: 1.1, uniforms: { uFogMax: { value: .16 } } }),
      cloud: LC.clayMaterial({ boil: 0, tex: .34, bump: 1.1, uniforms: { uFogMax: { value: .5 } } }),
      far: LC.clayMaterial({ boil: 0, tex: .2, bump: 1.6, uniforms: { uFogMax: { value: .8 } } }),
      dark: LC.clayMaterial({ boil: .0065, tint: '#2b211d', tintK: 1, gloss: 0 }),
      gold: LC.clayMaterial({ boil: .0065, tint: '#ffb81c', tintK: .74, gloss: .5 }),
      ghost: LC.clayMaterial({ boil: .0065, tint: '#bfe8e2', tintK: .55, gloss: .55, transparent: true, opacity: .46 }),
      hand: LC.clayMaterial({ boil: .0016, tex: 3.2, bump: .16, gloss: .06 })
    };
  };

  /* ------------------------------------------------------------------ */
  /* 3. Формы. Все замкнутые, без швов: {p: точки, i: треугольники, t}    */
  /* ------------------------------------------------------------------ */
  const S = LC.S = {};
  LC.Q = 1;   /* подробность лепки: 1 — вблизи, 0.6 — для тех, кто плывёт вдалеке */
  const seg = (n, min) => Math.max(min, Math.round(n * LC.Q));

  function volume(s) {
    const p = s.p, I = s.i; let v = 0;
    for (let n = 0; n < I.length; n += 3) {
      const a = I[n] * 3, b = I[n + 1] * 3, c = I[n + 2] * 3;
      v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) + p[a + 1] * (p[b + 2] * p[c] - p[b] * p[c + 2]) + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c]);
    }
    return v;
  }
  function outward(s) {
    if (volume(s) < 0) for (let n = 0; n < s.i.length; n += 3) { const q = s.i[n + 1]; s.i[n + 1] = s.i[n + 2]; s.i[n + 2] = q; }
    return s;
  }
  /* кольца точек, стянутые в поверхность; a и b — макушки с двух концов */
  function loft(rings, a, b, ts) {
    const p = [], i = [], t = [], M = rings[0].length, n = rings.length;
    for (let r = 0; r < n; r++) for (let c = 0; c < M; c++) { const q = rings[r][c]; p.push(q[0], q[1], q[2]); t.push(ts ? ts[r] : r / (n - 1)); }
    for (let r = 0; r < n - 1; r++) for (let c = 0; c < M; c++) {
      const d = (c + 1) % M, A = r * M + c, B = r * M + d, C = A + M, D = B + M;
      i.push(A, B, C, B, D, C);
    }
    if (a) { const k = p.length / 3; p.push(a[0], a[1], a[2]); t.push(ts ? ts[0] : 0); for (let c = 0; c < M; c++) i.push(k, (c + 1) % M, c); }
    if (b) { const k = p.length / 3, o = (n - 1) * M; p.push(b[0], b[1], b[2]); t.push(ts ? ts[n - 1] : 1); for (let c = 0; c < M; c++) i.push(k, o + c, o + (c + 1) % M); }
    return outward({ p, i, t });
  }
  S.loft = loft;

  S.ball = (u, v) => {
    u = seg(u || 14, 5); v = seg(v || 10, 4);
    const R = [], ts = [];
    for (let r = 1; r < v; r++) {
      const a = Math.PI * r / v, y = Math.cos(a), s = Math.sin(a), ring = [];
      for (let c = 0; c < u; c++) { const b = TAU * c / u; ring.push([s * Math.cos(b), y, s * Math.sin(b)]); }
      R.push(ring); ts.push(r / v);
    }
    return loft(R, [0, 1, 0], [0, -1, 0], ts);
  };

  /* половинка шара (веко, шапка, купол); cut — сколько шара оставить, 0.5 = половина */
  S.dome = (u, v, cut, thick) => {
    u = seg(u || 14, 7); v = seg(v || 6, 3); cut = cut || .5; thick = thick === undefined ? .12 : thick;
    const R = [];
    for (let r = 1; r <= v; r++) {
      const a = Math.PI * cut * r / v, y = Math.cos(a), s = Math.sin(a), ring = [];
      for (let c = 0; c < u; c++) { const b = TAU * c / u; ring.push([s * Math.cos(b), y, s * Math.sin(b)]); }
      R.push(ring);
    }
    const k = 1 - thick;
    for (let r = v; r >= 1; r--) {
      const a = Math.PI * cut * r / v, y = Math.cos(a) * k, s = Math.sin(a) * k, ring = [];
      for (let c = 0; c < u; c++) { const b = TAU * c / u; ring.push([s * Math.cos(b), y, s * Math.sin(b)]); }
      R.push(ring);
    }
    return loft(R, [0, 1, 0], [0, k, 0]);
  };

  /* скруглённый брусок */
  S.box = (w, h, d, r, n) => {
    const H = [w / 2, h / 2, d / 2]; r = Math.min(r === undefined ? .15 * Math.min(w, h, d) : r, H[0], H[1], H[2]); n = n || 2;
    const small = LC.Q < .8 || n === 1; if (LC.Q < .8) n = Math.max(1, n - 1);
    const axis = (k) => {
      const e = H[k], a = e - r, l = small ? [-e, -a] : [-e, -(a + r * .62), -a];
      for (let q = 1; q < n; q++) l.push(lerp(-a, a, q / n));
      if (small) l.push(a, e); else l.push(a, a + r * .62, e);
      return l;
    };
    const X = [axis(0), axis(1), axis(2)], p = [], i = [], map = new Map();
    const id = (x, y, z) => {
      const c = [clamp(x, -(H[0] - r), H[0] - r), clamp(y, -(H[1] - r), H[1] - r), clamp(z, -(H[2] - r), H[2] - r)];
      let dx = x - c[0], dy = y - c[1], dz = z - c[2]; const L = Math.hypot(dx, dy, dz) || 1;
      const q = [c[0] + dx / L * r, c[1] + dy / L * r, c[2] + dz / L * r];
      const key = Math.round(x * 4096) + ',' + Math.round(y * 4096) + ',' + Math.round(z * 4096);
      let k = map.get(key);
      if (k === undefined) { k = p.length / 3; p.push(q[0], q[1], q[2]); map.set(key, k); }
      return k;
    };
    for (let ax = 0; ax < 3; ax++) {
      const u = (ax + 1) % 3, v = (ax + 2) % 3, A = X[u], B = X[v];
      for (const sg of [-1, 1]) for (let a = 0; a < A.length - 1; a++) for (let b = 0; b < B.length - 1; b++) {
        const pt = (m, k) => { const q = [0, 0, 0]; q[ax] = sg * H[ax]; q[u] = A[m]; q[v] = B[k]; return id(q[0], q[1], q[2]); };
        const P = pt(a, b), Q = pt(a + 1, b), R2 = pt(a, b + 1), T = pt(a + 1, b + 1);
        if (sg > 0) i.push(P, Q, R2, Q, T, R2); else i.push(P, R2, Q, Q, R2, T);
      }
    }
    return { p, i, t: new Array(p.length / 3).fill(0) };
  };

  /* доска вдоль x: лёгкая замена бруску, когда их много */
  S.plank = (L, h, w, r, k) => {
    r = Math.min(r, h * .5, w * .5); k = k || 4;
    const pts = []; for (let c = 0; c < 4; c++) for (let i = 0; i < 3; i++) { const an = Math.PI / 2 * c + Math.PI / 4 * i, cy = (c === 0 || c === 3 ? 1 : -1), cz = (c < 2 ? 1 : -1); pts.push([cy * (h / 2 - r) + Math.cos(an) * r, cz * (w / 2 - r) + Math.sin(an) * r]); }
    const ring = (x, q) => pts.map(([y, z]) => [x, y * q, z > 0 ? z - r * (1 - q) * 1.2 : z + r * (1 - q) * 1.2]), R = [ring(-L / 2, .55)];
    for (let i = 0; i <= k; i++) R.push(ring(lerp(-L / 2 + r * .8, L / 2 - r * .8, i / k), 1)); R.push(ring(L / 2, .55));
    return loft(R, [-L / 2, 0, 0], [L / 2, 0, 0]);
  };

  /* тело вращения: profile = [[радиус, высота], ...] */
  S.lathe = (profile, radial) => {
    radial = seg(radial || 16, 8);
    const pr = profile.slice(); let a = null, b = null;
    if (pr[0][0] < 1e-5) a = [0, pr.shift()[1], 0]; else a = [0, pr[0][1], 0];
    if (pr[pr.length - 1][0] < 1e-5) b = [0, pr.pop()[1], 0]; else b = [0, pr[pr.length - 1][1], 0];
    const R = pr.map(([r, y]) => { const ring = []; for (let c = 0; c < radial; c++) { const q = TAU * c / radial; ring.push([r * Math.cos(q), y, r * Math.sin(q)]); } return ring; });
    return loft(R, a, b);
  };

  S.torus = (R, r, u, v) => {
    u = seg(u || 20, 8); v = seg(v || 8, 4);
    const p = [], i = [], t = [];
    for (let a = 0; a < u; a++) for (let b = 0; b < v; b++) {
      const A = TAU * a / u, B = TAU * b / v, q = R + r * Math.cos(B);
      p.push(q * Math.cos(A), r * Math.sin(B), q * Math.sin(A)); t.push(a / u);
    }
    for (let a = 0; a < u; a++) for (let b = 0; b < v; b++) {
      const a1 = (a + 1) % u, b1 = (b + 1) % v, P = a * v + b, Q = a1 * v + b, W = a * v + b1, Z = a1 * v + b1;
      i.push(P, W, Q, Q, W, Z);
    }
    return outward({ p, i, t });
  };

  const crom = (a, b, c, d, t) => {
    const t2 = t * t, t3 = t2 * t;
    return .5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  };
  S.curve = (pts, t) => {
    const n = pts.length - 1, x = sat(t) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i;
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(n, i + 2)];
    return [crom(a[0], b[0], c[0], d[0], f), crom(a[1], b[1], c[1], d[1], f), crom(a[2], b[2], c[2], d[2], f)];
  };

  /* колбаска по точкам. radius: число, массив или функция от t.
     o: { radial, segs, flat — сплющить, up — куда смотрит плоская сторона, cap — округлость концов } */
  S.tube = (pts, radius, o) => {
    o = o || {};
    const segs = seg(o.segs || Math.max(2, (pts.length - 1) * 4), Math.max(2, pts.length - 1)), M = seg(o.radial || 8, 5), flat = o.flat || 1, cap = o.cap === undefined ? .85 : o.cap;
    const rad = typeof radius === 'function' ? radius : Array.isArray(radius)
      ? (t) => { const n = radius.length - 1, x = sat(t) * n, i = Math.min(n - 1, Math.floor(x)); return lerp(radius[i], radius[i + 1], smooth(0, 1, x - i)); }
      : () => radius;
    const C = [], T = [];
    for (let s = 0; s <= segs; s++) C.push(S.curve(pts, s / segs));
    for (let s = 0; s <= segs; s++) {
      const a = C[Math.max(0, s - 1)], b = C[Math.min(segs, s + 1)], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]) || 1;
      T.push([d[0] / L, d[1] / L, d[2] / L]);
    }
    let u = o.up || (Math.abs(T[0][1]) > .9 ? [0, 0, 1] : [0, 1, 0]);
    const R = [], ts = [];
    const ringAt = (c, tan, r) => {
      let dt = u[0] * tan[0] + u[1] * tan[1] + u[2] * tan[2];
      let n = [u[0] - tan[0] * dt, u[1] - tan[1] * dt, u[2] - tan[2] * dt], L = Math.hypot(n[0], n[1], n[2]);
      if (L < 1e-4) { n = Math.abs(tan[0]) < .9 ? [1, 0, 0] : [0, 0, 1]; dt = n[0] * tan[0] + n[2] * tan[2]; n = [n[0] - tan[0] * dt, n[1] - tan[1] * dt, n[2] - tan[2] * dt]; L = Math.hypot(n[0], n[1], n[2]); }
      n = [n[0] / L, n[1] / L, n[2] / L]; u = n;
      const b = [tan[1] * n[2] - tan[2] * n[1], tan[2] * n[0] - tan[0] * n[2], tan[0] * n[1] - tan[1] * n[0]], ring = [];
      for (let k = 0; k < M; k++) {
        const a = TAU * k / M, cu = Math.cos(a) * r * flat, cv = Math.sin(a) * r;
        ring.push([c[0] + n[0] * cu + b[0] * cv, c[1] + n[1] * cu + b[1] * cv, c[2] + n[2] * cu + b[2] * cv]);
      }
      return ring;
    };
    const off = (c, tan, d) => [c[0] + tan[0] * d, c[1] + tan[1] * d, c[2] + tan[2] * d];
    const r0 = rad(0), r1 = rad(1), k0 = Math.min(1, cap) * r0 * Math.min(1, flat * 1.6), k1 = Math.min(1, cap) * r1 * Math.min(1, flat * 1.6);
    /* скруглённый кончик: cr — сколько на нём колец */
    const cr = o.cr || 1, bow = (j) => (cr === 1 ? [.72, .68] : [Math.sin(j / (cr + 1) * Math.PI / 2), Math.cos(j / (cr + 1) * Math.PI / 2)]);
    if (cap > .05) for (let j = cr; j > 0; j--) { const [a, b] = bow(j); R.push(ringAt(off(C[0], T[0], -k0 * a), T[0], r0 * b)); ts.push(0); }
    for (let s = 0; s <= segs; s++) { R.push(ringAt(C[s], T[s], rad(s / segs))); ts.push(s / segs); }
    if (cap > .05) for (let j = 1; j <= cr; j++) { const [a, b] = bow(j); R.push(ringAt(off(C[segs], T[segs], k1 * a), T[segs], r1 * b)); ts.push(1); }
    return loft(R, off(C[0], T[0], -k0), off(C[segs], T[segs], k1), ts);
  };

  /* плоская лепёшка по контуру (звезда, сердце, плавник); контур — точки вокруг центра */
  S.puff = (outline, depth, o) => {
    o = o || {};
    const d = depth / 2, mid = o.mid || [0, 0], ring = (k, z) => outline.map(([x, y]) => [mid[0] + (x - mid[0]) * k, mid[1] + (y - mid[1]) * k, z]);
    const e = o.edge === undefined ? .9 : o.edge;
    return loft([ring(.5, d), ring(e, d * .8), ring(1, d * .1), ring(1, -d * .1), ring(e, -d * .8), ring(.5, -d)], [mid[0], mid[1], d], [mid[0], mid[1], -d]);
  };
  /* лепёшка с дыркой: контур, где дырка, её радиус. Весь контур должен быть виден из дырки */
  S.plate = (outline, hx, hy, hr, depth) => {
    const d = depth / 2, hole = outline.map(([x, y]) => { const a = Math.atan2(y - hy, x - hx); return [hx + Math.cos(a) * hr, hy + Math.sin(a) * hr]; }), ring = (k, z) => outline.map(([x, y], i) => [lerp(hole[i][0], x, k), lerp(hole[i][1], y, k), z * d]);
    return loft([ring(0, .5), ring(.14, .95), ring(.5, 1), ring(.88, .88), ring(1, .34), ring(1, -.34), ring(.88, -.88), ring(.5, -1), ring(.14, -.95), ring(0, -.5), ring(0, .5)], null, null);
  };
  /* контур из углов: стороны делим на части, углы чуть скругляем */
  S.edge = (pts, n, r) => { const o = [], L = pts.length; pts.forEach((b, i) => { const a = pts[(i + L - 1) % L], c = pts[(i + 1) % L], cut = (q) => { const l = Math.hypot(q[0] - b[0], q[1] - b[1]), k = Math.min(.45, r / l); return [b[0] + (q[0] - b[0]) * k, b[1] + (q[1] - b[1]) * k]; }, p = cut(a), q = cut(c); o.push(p, [(p[0] + q[0]) / 4 + b[0] / 2, (p[1] + q[1]) / 4 + b[1] / 2], q); const l = Math.hypot(c[0] - b[0], c[1] - b[1]), k = Math.min(.45, r / l), e = [c[0] + (b[0] - c[0]) * k, c[1] + (b[1] - c[1]) * k]; for (let j = 1; j < n; j++) o.push([lerp(q[0], e[0], j / n), lerp(q[1], e[1], j / n)]); }); return o; };
  S.star = (n, R, r) => { const o = []; for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n + Math.PI / 2, q = i % 2 ? r : R; o.push([Math.cos(a) * q, Math.sin(a) * q]); } return o; };
  S.oval = (rx, ry, n) => { const o = []; n = n || 18; for (let i = 0; i < n; i++) { const a = TAU * i / n; o.push([Math.cos(a) * rx, Math.sin(a) * ry]); } return o; };
  S.heart = (s) => { const o = []; for (let i = 0; i < 26; i++) { const t = TAU * i / 26; o.push([.0625 * s * 16 * Math.pow(Math.sin(t), 3), .0625 * s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); } return o; };

  /* преобразования формы на месте */
  S.scale = (s, x, y, z) => { for (let i = 0; i < s.p.length; i += 3) { s.p[i] *= x; s.p[i + 1] *= y; s.p[i + 2] *= z; } if (x * y * z < 0) outward(s); return s; };
  S.warp = (s, fn) => { for (let i = 0; i < s.p.length; i += 3) { const q = fn(s.p[i], s.p[i + 1], s.p[i + 2], s.t[i / 3]); s.p[i] = q[0]; s.p[i + 1] = q[1]; s.p[i + 2] = q[2]; } return s; };

  function normalsOf(p, I) {
    const n = new Float32Array(p.length);
    for (let k = 0; k < I.length; k += 3) {
      const a = I[k] * 3, b = I[k + 1] * 3, c = I[k + 2] * 3;
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
      n[a] += x; n[a + 1] += y; n[a + 2] += z; n[b] += x; n[b + 1] += y; n[b + 2] += z; n[c] += x; n[c + 1] += y; n[c + 2] += z;
    }
    for (let k = 0; k < n.length; k += 3) { const L = Math.hypot(n[k], n[k + 1], n[k + 2]) || 1; n[k] /= L; n[k + 1] /= L; n[k + 2] /= L; }
    return n;
  }

  /* ------------------------------------------------------------------ */
  /* 4. Лепка: складываем части в одну фигуру                             */
  /* ------------------------------------------------------------------ */
  const colorCache = new Map();
  LC.rgb = (c) => {
    if (Array.isArray(c)) return c;
    let v = colorCache.get(c);
    if (!v) { const q = new THREE.Color(c); v = [q.r, q.g, q.b]; colorCache.set(c, v); }
    return v;
  };
  LC.mix = (a, b, t) => { a = LC.rgb(a); b = LC.rgb(b); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; };
  LC.shade = (c, k) => { c = LC.rgb(c); return [c[0] * k, c[1] * k, c[2] * k]; };
  /* недомешанный пластилин: два цвета прожилками */
  LC.marble = (a, b, freq, bias) => {
    a = LC.rgb(a); b = LC.rgb(b); freq = freq || 2; bias = bias || 0;
    return (x, y, z) => {
      const w = noise3(x * freq * .7 + 4, y * freq * .7, z * freq * .7) * 2.2;
      return LC.mix(a, b, smooth(-.12, .22, noise3(x * freq + w, y * freq * 1.6 + w, z * freq) + bias));
    };
  };

  class Sculpt {
    constructor(seed, o) {
      o = o || {};
      this.rng = new Rng(seed || 1);
      this.P = []; this.N = []; this.C = []; this.K = []; this.I = []; this.part = []; this.J = []; this.W = [];
      this.parts = 0; this.marks = {}; this.lump = o.lump === undefined ? .012 : o.lump; this.freq = o.freq || 3.2;
      this.skinned = !!o.skinned; this.bone = 0;
      this.off = [0, 0, 0]; this.mul = 1;   /* сдвиг и размер для всего, что лепится дальше */
    }
    /* o: at, rot, scale, color, lump, freq, gloss, glow, bone, noAO */
    add(shape, o) {
      o = o || {};
      const sd = this.rng.range(0, 40), base = this.P.length / 3, n = shape.p.length / 3, id = ++this.parts;
      const p = new Float32Array(shape.p), at = o.at || [0, 0, 0], sc = o.scale === undefined ? null : (Array.isArray(o.scale) ? o.scale : [o.scale, o.scale, o.scale]);
      let I = shape.i;
      if (sc) {
        for (let i = 0; i < p.length; i += 3) { p[i] *= sc[0]; p[i + 1] *= sc[1]; p[i + 2] *= sc[2]; }
        if (sc[0] * sc[1] * sc[2] < 0) { I = I.slice(); for (let q = 0; q < I.length; q += 3) { const t = I[q + 1]; I[q + 1] = I[q + 2]; I[q + 2] = t; } }
      }
      const amp = o.lump === undefined ? this.lump : o.lump, fr = o.freq || this.freq;
      if (amp > 0) {
        const nn = normalsOf(p, I);
        for (let i = 0; i < p.length; i += 3) {
          const x = p[i], y = p[i + 1], z = p[i + 2];
          const d = (noise3(x * fr + sd, y * fr + sd * .7, z * fr) * 1.5 + noise3(x * fr * 2.7, y * fr * 2.7 + sd, z * fr * 2.7 + sd) * .6) * amp;
          p[i] += nn[i] * d; p[i + 1] += nn[i + 1] * d; p[i + 2] += nn[i + 2] * d;
        }
      }
      if (o.rot) {
        const e = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(o.rot[0], o.rot[1], o.rot[2], o.order || 'XYZ')).elements;
        for (let i = 0; i < p.length; i += 3) {
          const x = p[i], y = p[i + 1], z = p[i + 2];
          p[i] = e[0] * x + e[4] * y + e[8] * z; p[i + 1] = e[1] * x + e[5] * y + e[9] * z; p[i + 2] = e[2] * x + e[6] * y + e[10] * z;
        }
      }
      for (let i = 0; i < p.length; i += 3) { p[i] += at[0]; p[i + 1] += at[1]; p[i + 2] += at[2]; }
      const N = normalsOf(p, I), fn = typeof o.color === 'function' ? o.color : null, c0 = fn ? null : LC.rgb(o.color || '#c98a5e');
      const gloss = o.gloss || 0, glow = o.glow || 0, seed = o.seed === undefined ? this.rng.range(0, 6) : o.seed, bone = o.bone === undefined ? this.bone : o.bone;
      const ml = this.mul, of = this.off;
      for (let k = 0; k < n; k++) {
        const i = k * 3, x = p[i], y = p[i + 1], z = p[i + 2];
        this.P.push(x * ml + of[0], y * ml + of[1], z * ml + of[2]); this.N.push(N[i], N[i + 1], N[i + 2]);
        const c = fn ? fn(x, y, z, shape.t[k], N[i], N[i + 1], N[i + 2], shape.p[i], shape.p[i + 1], shape.p[i + 2]) : c0;
        this.C.push(c[0], c[1], c[2]);
        this.K.push(seed, gloss, glow);
        this.part.push(o.noAO ? 0 : id);
        if (this.skinned) {
          if (typeof bone === 'function') { const b = bone(x, y, z, shape.t[k]); this.J.push(b[0], b[1], 0, 0); this.W.push(1 - b[2], b[2], 0, 0); }
          else { this.J.push(bone, 0, 0, 0); this.W.push(1, 0, 0, 0); }
        }
      }
      for (let q = 0; q < I.length; q++) this.I.push(I[q] + base);
      return this;
    }
    /* запомнить, какие точки — туловище, шапка, пальто: потом их можно задрать или перекрасить */
    note(name, fn) { const a = this.P.length / 3, q = fn(); if (!this.marks[name]) this.marks[name] = [a, this.P.length / 3]; return q; }
    /* мягкие тени в стыках: где рядом другая часть, там темнее */
    occlude(cell, power) {
      const P = this.P, N = this.N, C = this.C, I = this.I, part = this.part;
      if (!P.length) return;
      let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9];
      for (let i = 0; i < P.length; i += 3) for (let k = 0; k < 3; k++) { if (P[i + k] < a[k]) a[k] = P[i + k]; if (P[i + k] > b[k]) b[k] = P[i + k]; }
      const D = [0, 1, 2].map((k) => Math.ceil((b[k] - a[k]) / cell) + 3), sz = D[0] * D[1] * D[2];
      if (sz > 6e6) return this.occlude(cell * 1.6, power);
      const g1 = new Uint16Array(sz), g2 = new Uint16Array(sz), inv = 1 / cell;
      const id = (x, y, z) => {
        const i = Math.floor((x - a[0]) * inv) + 1, j = Math.floor((y - a[1]) * inv) + 1, k = Math.floor((z - a[2]) * inv) + 1;
        return (i < 0 || j < 0 || k < 0 || i >= D[0] || j >= D[1] || k >= D[2]) ? -1 : (k * D[1] + j) * D[0] + i;
      };
      const put = (x, y, z, q) => { const c = id(x, y, z); if (c < 0) return; if (!g1[c]) g1[c] = q; else if (g1[c] !== q) g2[c] = q; };
      for (let n = 0; n < I.length; n += 3) {
        const A = I[n] * 3, B = I[n + 1] * 3, E = I[n + 2] * 3, q = part[I[n]];
        if (!q) continue;
        const L = Math.max(Math.hypot(P[A] - P[B], P[A + 1] - P[B + 1], P[A + 2] - P[B + 2]), Math.hypot(P[A] - P[E], P[A + 1] - P[E + 1], P[A + 2] - P[E + 2]));
        const s = Math.min(9, Math.max(1, Math.ceil(L * inv)));
        for (let u = 0; u <= s; u++) for (let v = 0; v <= s - u; v++) {
          const f = u / s, h = v / s, w = 1 - f - h;
          put(P[A] * w + P[B] * f + P[E] * h, P[A + 1] * w + P[B + 1] * f + P[E + 1] * h, P[A + 2] * w + P[B + 2] * f + P[E + 2] * h, q);
        }
      }
      const steps = [[.9, .4], [1.7, .3], [2.7, .2], [4, .1]];
      for (let k = 0; k < part.length; k++) {
        const i = k * 3, q = part[k]; let o = 0;
        for (const [d, w] of steps) {
          const c = id(P[i] + N[i] * d * cell, P[i + 1] + N[i + 1] * d * cell, P[i + 2] + N[i + 2] * d * cell);
          if (c >= 0 && ((g1[c] && g1[c] !== q) || (g2[c] && g2[c] !== q))) o += w;
        }
        if (o > 0) { const m = 1 - o * power; C[i] *= m * (.94 + .06 * m); C[i + 1] *= m * m * .3 + m * .7; C[i + 2] *= m * m * .3 + m * .7; }
      }
    }
    geometry(o) {
      o = o || {};
      if (o.ao !== 0) this.occlude(o.cell || .06, o.ao || .72);
      const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n);
      g.setAttribute('position', f(this.P, 3)); g.setAttribute('normal', f(this.N, 3)); g.setAttribute('color', f(this.C, 3)); g.setAttribute('aClay', f(this.K, 3));
      if (this.skinned) { g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(this.J), 4)); g.setAttribute('skinWeight', f(this.W, 4)); }
      g.setIndex(new THREE.BufferAttribute(this.P.length / 3 > 65535 ? new Uint32Array(this.I) : new Uint16Array(this.I), 1));
      g.computeBoundingSphere(); g.computeBoundingBox(); g.userData.parts = this.marks;
      return g;
    }
    mesh(mat, o) {
      const m = new THREE.Mesh(this.geometry(o), mat || LC.mat.still);
      m.castShadow = m.receiveShadow = true;
      return m;
    }
  }
  LC.Sculpt = Sculpt;

  /* скелет из списка { имя: [родитель, [x, y, z]] } */
  LC.makeRig = function (defs) {
    const names = Object.keys(defs), index = {}, bones = [], by = {};
    names.forEach((n, i) => {
      const b = new THREE.Bone(); b.name = n; index[n] = i; bones.push(b); by[n] = b;
      const [par, pos] = defs[n];
      if (par) { const q = defs[par][1]; b.position.set(pos[0] - q[0], pos[1] - q[1], pos[2] - q[2]); by[par].add(b); } else b.position.set(pos[0], pos[1], pos[2]);
      b.userData.rest = b.position.clone();
    });
    return { index, bones, by, root: bones[0] };
  };
  LC.skinnedMesh = function (geo, rig, mat) {
    const m = new THREE.SkinnedMesh(geo, mat || LC.mat.live);
    m.add(rig.root);
    m.updateMatrixWorld(true);
    m.bind(new THREE.Skeleton(rig.bones));
    const s = geo.boundingSphere.clone(); s.radius *= 1.5;
    m.boundingSphere = s;
    m.castShadow = m.receiveShadow = true;
    m.rig = rig;
    return m;
  };
  LC.resetRig = function (rig) { for (const b of rig.bones) { b.position.copy(b.userData.rest); b.rotation.set(0, 0, 0); b.scale.set(1, 1, 1); } };

  /* ------------------------------------------------------------------ */
  /* 5. Живая колбаска: леска, удочка. Точки можно менять каждый кадр.    */
  /* ------------------------------------------------------------------ */
  class Rope {
    constructor(segs, radial, color, mat, o) {
      o = o || {};
      this.n = segs; this.m = radial;
      const V = (segs + 1) * radial, g = new THREE.BufferGeometry();
      this.pos = new Float32Array(V * 3); this.nor = new Float32Array(V * 3); this.col = new Float32Array(V * 3);
      const ck = new Float32Array(V * 3), idx = [];
      const c = LC.rgb(color);
      for (let i = 0; i < V; i++) { this.col.set(c, i * 3); ck[i * 3] = (Math.floor(i / radial) / segs) * 2; ck[i * 3 + 1] = o.gloss || 0; ck[i * 3 + 2] = o.glow || 0; }
      for (let s = 0; s < segs; s++) for (let k = 0; k < radial; k++) {
        const q = (k + 1) % radial, A = s * radial + k, B = s * radial + q, C = A + radial, D = B + radial;
        idx.push(A, B, C, B, D, C);
      }
      g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
      g.setAttribute('aClay', new THREE.BufferAttribute(ck, 3));
      g.setIndex(idx);
      this.mesh = new THREE.Mesh(g, mat || LC.mat.still);
      this.mesh.frustumCulled = false;
    }
    paint(c) { c = LC.rgb(c); for (let i = 0; i < this.col.length; i += 3) { this.col[i] = c[0]; this.col[i + 1] = c[1]; this.col[i + 2] = c[2]; } this.mesh.geometry.attributes.color.needsUpdate = true; }
    /* pts: массив [x,y,z] (ровно n+1 точек или функция t -> точка), rad: функция t -> радиус */
    set(fn, rad) {
      const n = this.n, m = this.m, P = this.pos, N = this.nor;
      let ux = 0, uy = 0, uz = 1, prev = fn(0), cur = prev;
      for (let s = 0; s <= n; s++) {
        const nx = fn(Math.min(1, (s + 1) / n));
        let tx = nx[0] - prev[0], ty = nx[1] - prev[1], tz = nx[2] - prev[2], L = Math.hypot(tx, ty, tz) || 1; tx /= L; ty /= L; tz /= L;
        let d = ux * tx + uy * ty + uz * tz, ax = ux - tx * d, ay = uy - ty * d, az = uz - tz * d; L = Math.hypot(ax, ay, az);
        if (L < 1e-3) { ax = 1 - tx * tx; ay = -ty * tx; az = -tz * tx; L = Math.hypot(ax, ay, az) || 1; }
        ax /= L; ay /= L; az /= L; ux = ax; uy = ay; uz = az;
        const bx = ty * az - tz * ay, by = tz * ax - tx * az, bz = tx * ay - ty * ax, r = rad(s / n);
        for (let k = 0; k < m; k++) {
          const a = TAU * k / m, c = Math.cos(a), e = Math.sin(a), i = (s * m + k) * 3, X = ax * c + bx * e, Y = ay * c + by * e, Z = az * c + bz * e;
          P[i] = cur[0] + X * r; P[i + 1] = cur[1] + Y * r; P[i + 2] = cur[2] + Z * r; N[i] = X; N[i + 1] = Y; N[i + 2] = Z;
        }
        prev = cur; cur = nx;
      }
      this.mesh.geometry.attributes.position.needsUpdate = true; this.mesh.geometry.attributes.normal.needsUpdate = true;
    }
  }
  LC.Rope = Rope;
})();
