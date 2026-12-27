/* Последний проход: рыбий глаз, мягкий фокус, зерно плёнки, тёмные края. */
(function () {
  'use strict';
  const LC = window.LC;
  const post = LC.post = { scale: 1, k: { fish: .16, blur: 1, vig: .85, wob: 0, black: 0, flash: 0, water: 0, focus: .5, band: .3 }, flashC: new THREE.Color('#fff4dc') };

  // Шейдер берёт цвет сцены из точки q, а игрок видит её в p.
  // Переводим нажатия p → q и проекции для субтитров q → p.
  post.sceneScale = (x, y, aspect) => {
    const a = Math.min(1, aspect), b = Math.min(1, 1 / aspect), f = post.k.fish;
    return (1 + f * (a * a * x * x + b * b * y * y)) / (1 + f * (a * a + b * b));
  };
  post.toScreen = (v, aspect) => {
    const a = Math.min(1, aspect), b = Math.min(1, 1 / aspect), f = post.k.fish;
    const c = 1 + f * (a * a + b * b);
    const r = f * (a * a * v.x * v.x + b * b * v.y * v.y);
    let k = 1;
    for (let i = 0; i < 3; i++) {
      const t = r * k * k;
      k -= (k * (1 + t) - c) / (1 + 3 * t);
    }
    v.x *= k; v.y *= k;
    return k;
  };

  post.init = function (renderer) {
    post.r = renderer;
    post.scene = new THREE.Scene(); post.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    post.u = {
      tScene: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uT: { value: 0 }, uFish: { value: .16 }, uBlur: { value: 1 }, uVig: { value: 1 }, uWob: { value: 0 },
      uBlack: { value: 0 }, uFlash: { value: 0 }, uFlashC: { value: post.flashC }, uFocus: { value: new THREE.Vector2(.5, .3) }, uDrop: { value: 0 }, uSeed: { value: 0 }, uLids: { value: 0 }
    };
    const m = new THREE.ShaderMaterial({
      uniforms: post.u, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `
varying vec2 vUv; uniform sampler2D tScene; uniform vec2 uRes; uniform float uT, uFish, uBlur, uVig, uWob, uBlack, uFlash, uDrop, uSeed, uLids; uniform vec3 uFlashC; uniform vec2 uFocus;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main(){
  vec2 p = vUv * 2. - 1.; float asp = uRes.x / uRes.y; vec2 A = asp > 1. ? vec2(1., 1. / asp) : vec2(asp, 1.);
  float r2 = dot(p * A, p * A), R2 = dot(A, A);
  vec2 q = p * (1. + uFish * r2) / (1. + uFish * R2);
  if (uWob > 0.) q += uWob * vec2(sin(p.y * 7. + uT * 2.3) * .012 + sin(p.y * 15. - uT * 3.1) * .004, cos(p.x * 6. + uT * 1.9) * .009);
  if (uDrop > 0.) { vec2 g = p * A * 5.; vec2 c = floor(g + vec2(0., uDrop * 3.)); float n = h21(c + uSeed); vec2 f = fract(g + vec2(0., uDrop * 3.)) - .5 - (vec2(h21(c + 3.), h21(c + 7.)) - .5) * .5; float d = length(f * vec2(1.3, 1.)), rr = .1 + .26 * n; if (n > .55 - .3 * uDrop + 1.2 * (1. - smoothstep(.46, .74, length(p * vec2(1.25, 1.))))) q -= f / A * .34 * smoothstep(rr, rr * .3, d) * min(1., uDrop * 2.); }
  vec2 uv = q * .5 + .5;
  float f = max(0., abs(vUv.y - uFocus.x) - uFocus.y) * 1.6 + max(0., sqrt(r2 / R2) - .72) * .8;
  float b = clamp(f, 0., 1.) * uBlur;
  vec3 c;
  if (b < .02) c = textureLod(tScene, uv, 0.).rgb;
  else {
    float lod = clamp(log2(1. + b * uRes.y * .0075), 0., 3.2), s = b * .0075; vec2 e = vec2(s / asp, s);
    c = textureLod(tScene, uv, lod * .75).rgb * .22;
    c += textureLod(tScene, uv + e * vec2(.95, .3), lod).rgb * .13; c += textureLod(tScene, uv + e * vec2(-.3, .95), lod).rgb * .13; c += textureLod(tScene, uv + e * vec2(-.95, -.3), lod).rgb * .13; c += textureLod(tScene, uv + e * vec2(.3, -.95), lod).rgb * .13;
    c += textureLod(tScene, uv + e * vec2(1.5, -1.3), lod).rgb * .065; c += textureLod(tScene, uv + e * vec2(-1.5, 1.3), lod).rgb * .065; c += textureLod(tScene, uv + e * vec2(1.3, 1.5), lod).rgb * .065; c += textureLod(tScene, uv + e * vec2(-1.3, -1.5), lod).rgb * .065;
  }
  float v = smoothstep(.45, 1.25, sqrt(r2 / R2) * 1.05); c *= mix(vec3(1.), vec3(.42, .34, .38), v * uVig);
  float t = floor(uT * 12.); float g = h21(vUv * uRes * .5 + t * 7.13) - .5; c += g * .045 * (1.15 - dot(c, vec3(.33)));
  c *= 1. + .012 * sin(t * 2.39);
  c = mix(c, uFlashC, uFlash);
  if (uLids > 0.) { float y = abs(p.y + .06 * cos(p.x * 1.6)), e = 1.12 - uLids * 1.16; float k = smoothstep(e, e + .04, y); vec3 lid = vec3(.62, .24, .13) * (.72 + .5 * (y - e)) + g * .03; c = mix(c, lid, k); }
  c *= 1. - uBlack;
  gl_FragColor = vec4(c, 1.);
}` });
    m.toneMapped = false;
    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); tri.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
    const q = new THREE.Mesh(tri, m); q.frustumCulled = false; post.scene.add(q);
  };

  post.resize = function (w, h, samples) {
    post.w = w; post.h = h; post.samples = samples === undefined ? (post.samples === undefined ? 4 : post.samples) : samples;
    const W = Math.max(2, Math.round(w * post.scale)), H = Math.max(2, Math.round(h * post.scale));
    if (post.rt && post.rt.width === W && post.rt.height === H && post.rt.samples === post.samples) return;
    if (post.rt) post.rt.dispose();
    post.rt = new THREE.WebGLRenderTarget(W, H, { samples: post.samples, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: true, stencilBuffer: false });
    post.u.tScene.value = post.rt.texture; post.u.uRes.value.set(W, H);
  };

  post.render = function (scene, cam) {
    const k = post.k, u = post.u;
    u.uT.value = LC.time.t; u.uFish.value = k.fish; u.uBlur.value = k.blur; u.uVig.value = k.vig; u.uWob.value = k.wob; u.uBlack.value = LC.sat(k.black); u.uFlash.value = LC.sat(k.flash); u.uFocus.value.set(k.focus, k.band); u.uDrop.value = LC.sat(k.water); u.uSeed.value = k.seed || 0; u.uLids.value = LC.sat(k.lids || 0);
    post.r.setRenderTarget(post.rt); post.r.clear(); post.r.render(scene, cam);
    post.r.setRenderTarget(null); post.r.render(post.scene, post.cam);
  };
})();
