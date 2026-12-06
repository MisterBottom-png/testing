import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { Kit, rnd, stone } from "./kit.ts";
import { blocked, foot, sites } from "./content.ts";
import { gravelTexture, river as riverCol } from "./art.ts";
import { texture } from "./environment.ts";

/**
 * How wet the ground is, 0 dry to 1 soaked. Ground, paving, puddles and
 * gutters read it. It follows the weather on its own (it jumps when the
 * weather changes); anything may set `wet.value` in between, for example
 * to let the street dry slowly after rain.
 */
export const wet = { value: 0 };
/** Per-frame light shared by the far land and the leaves. */
const air = {
  fog: { value: new T.Color(0xd7b590) },
  light: 1,
  tickers: [] as (() => void)[],
};
const dayLum = (() => {
  const c = new T.Color(0xd7b590);
  return c.r * 0.3 + c.g * 0.59 + c.b * 0.11;
})();

/** North–south lanes (centre x, width) and east–west cross lanes (z). */
export const lanes = [
  { x: 0, w: 6 },
  { x: -7, w: 3.4 },
  { x: 9, w: 3.4 },
  { x: 36, w: 3.4 },
  { x: -42, w: 2.6 },
];
export const crossings = [-58, -3, 44];
const crossW = 3.4,
  crossX0 = -42,
  crossX1 = 36;
/** The market square, paved with flags. */
export const square = { x0: -11.5, x1: 11, z0: -19, z1: 11 };
/** River channel and the water level below the street. */
export const riverBed = { x0: -40, x1: -30, water: -0.95, bed: -1.8 };
const laneZ0 = -84,
  laneZ1 = 71.5;

const inSquare = (x: number, z: number, m = 0) =>
  x > square.x0 - m &&
  x < square.x1 + m &&
  z > square.z0 - m &&
  z < square.z1 + m;
const inRiver = (x: number) => x > riverBed.x0 - 0.6 && x < riverBed.x1 + 0.6;

/** Small regular setts in courses, for the lanes. One tile is 2 m. */
function settTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#3e3a33";
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) {
    let x = -Math.floor(rnd() * 40);
    while (x < 512) {
      const w = 40 + Math.floor(rnd() * 22),
        v = 105 + rnd() * 55,
        warm = rnd() * 14;
      ctx.fillStyle = `rgb(${v + warm},${v + warm * 0.4},${v - 8})`;
      ctx.beginPath();
      ctx.roundRect(x + 3, y + 3, w - 5, 27, 7);
      ctx.fill();
      ctx.fillStyle = "rgba(255,244,220,.12)";
      ctx.fillRect(x + 7, y + 5, w - 14, 4);
      ctx.fillStyle = "rgba(20,16,10,.18)";
      ctx.fillRect(x + 6, y + 24, w - 12, 3);
      x += w;
    }
  }
  for (let i = 0; i < 7000; i++) {
    ctx.fillStyle = rnd() > 0.5 ? "#ffffff0c" : "#1a140c12";
    ctx.fillRect(rnd() * 512, rnd() * 512, 2, 2);
  }
  // wrap the copy seam
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/** Darkens a ground material and makes it glossy as `wet` rises. */
function wetten(m: T.MeshStandardMaterial) {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.wet = wet;
    sh.fragmentShader = sh.fragmentShader
      .replace("void main() {", "uniform float wet;\nvoid main() {")
      .replace(
        "#include <map_fragment>",
        "#include <map_fragment>\ndiffuseColor.rgb *= mix(1., .64, wet);",
      )
      .replace(
        "#include <roughnessmap_fragment>",
        "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .34, wet * .85);",
      );
  };
  m.customProgramCacheKey = () => "wet-ground";
  return m;
}

/** Flat quads on the ground with world-space UVs (one unit = `scale` m). */
function quads(rects: number[][], y: number, scale: number) {
  const pos: number[] = [],
    uv: number[] = [],
    nor: number[] = [],
    idx: number[] = [];
  for (const [x0, z0, x1, z1] of rects) {
    const n = pos.length / 3;
    for (const [x, z] of [
      [x0, z0],
      [x0, z1],
      [x1, z1],
      [x1, z0],
    ]) {
      pos.push(x, y, z);
      uv.push(x / scale, -z / scale);
      nor.push(0, 1, 0);
    }
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}
function overlay(
  rects: number[][],
  y: number,
  scale: number,
  map: T.Texture,
  color: number,
) {
  const m = wetten(
    new T.MeshStandardMaterial({
      map,
      color,
      roughness: 0.86,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    }),
  );
  const mesh = new T.Mesh(quads(rects, y, scale), m);
  mesh.receiveShadow = true;
  return mesh;
}

const fogChunks = {
  vp: "\n#include <fog_pars_vertex>\n",
  v: "\n#include <fog_vertex>\n",
  fp: "\n#include <fog_pars_fragment>\n",
  f: "\n#include <fog_fragment>\n",
};
/**
 * Moving water that takes its colour from the sky (the scene's fog colour)
 * at grazing angles. `alpha` > 0 makes soft-edged puddles that show only
 * when the ground is wet.
 */
function water(o: { flow: number; puddle?: boolean }) {
  const time = { value: 0 },
    sky = { value: new T.Color(0xd7b590) },
    deep = { value: new T.Color(riverCol) },
    m = new T.ShaderMaterial({
      fog: true,
      transparent: !!o.puddle,
      depthWrite: !o.puddle,
      polygonOffset: !!o.puddle,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
      uniforms: {
        ...T.UniformsUtils.clone(T.UniformsLib.fog),
        time,
        sky,
        deep,
        wet,
        flow: { value: o.flow },
      },
      vertexShader: `varying vec3 wp,vp;varying vec2 vUv;${fogChunks.vp}
void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;vec4 mvPosition=viewMatrix*w;vp=mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;${fogChunks.v}}`,
      fragmentShader: `varying vec3 wp,vp;varying vec2 vUv;uniform float time,wet,flow;uniform vec3 sky,deep;${fogChunks.fp}
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
void main(){
vec2 p=wp.xz;float t=time;
float hx=cos(p.x*1.9+sin(p.y*.7)+t*.7)*.5+cos((p.x+p.y)*3.1-t*1.3)*.25;
float hz=cos((p.y+t*flow)*2.4+sin(p.x*1.3))*.6+cos((p.y*1.7-p.x*.6)+t*flow*1.6)*.3;
vec3 n=normalize(vec3(hx*.12,1.,hz*.12));
vec2 cell=floor(p/1.1);vec2 f=fract(p/1.1)-.5;float ph=fract(t*.9+hash(cell));
float ring=smoothstep(.05,0.,abs(length(f)-ph*.45))*(1.-ph)*wet;
n.xz+=normalize(f+.001)*ring*.35;n=normalize(n);
vec3 v=normalize(-vp);vec3 nw=n;n=normalize((viewMatrix*vec4(nw,0.)).xyz);
float fr=pow(1.-max(dot(n,v),0.),5.);
vec3 c=mix(deep,sky*.85,.015+.55*fr);
float streak=smoothstep(.93,1.,sin(p.x*4.+sin(p.y*.35+t*.2)*3.)*cos((p.y+t*flow*1.2)*.9));
c+=sky*streak*.05;
c+=vec3(1.,.93,.8)*pow(max(dot(reflect(-v,n),normalize((viewMatrix*vec4(-.72,.42,-.64,0.)).xyz)),0.),120.)*.35*(.5+.5*hx);
float a=1.;
${o.puddle ? "float r=length(vUv-.5)*2.;a=wet*smoothstep(1.,.62,r)*.92;c=mix(c,sky*.75,.3);" : ""}
gl_FragColor=vec4(c,a);
${fogChunks.f}
#include <colorspace_fragment>
}`,
    });
  return { m, time, sky };
}
function keepWater(
  mesh: T.Mesh,
  u: { time: { value: number }; sky: { value: T.Color } },
  still: () => boolean,
) {
  mesh.onBeforeRender = (_r, scene) => {
    if (!still()) u.time.value = performance.now() / 1000;
    if (scene.fog) u.sky.value.copy(scene.fog.color);
  };
}

function cathedralMist() {
  const t = new T.TextureLoader().load("/art/backdrops/backdrop-cathedral-mist.webp");
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = T.RepeatWrapping;
  return t;
}
/**
 * Three flat hill layers round the town, fading into the mist. Each is a
 * ring carrying a painted backdrop strip (public/art/backdrops); the ridge
 * line comes from the picture's transparency.
 */
function hills(group: T.Group) {
  const layers = [
    { r: 175, h: 46, rep: 8, file: "hills-far", fade: 0.6, shift: 0 },
    { r: 142, h: 38, rep: 7, file: "hills-near", fade: 0.42, shift: 0.37 },
    { r: 112, h: 30, rep: 6, file: "hills-near", fade: 0.22, shift: 0.71 },
  ];
  const fogc = air.fog,
    light = { value: 1 };
  for (const L of layers) {
    const pos: number[] = [],
      uv: number[] = [],
      idx: number[] = [],
      n = 160;
    for (let j = 0; j <= n; j++) {
      const a = (j / n) * Math.PI * 2,
        x = Math.sin(a) * L.r,
        z = -5 - Math.cos(a) * L.r,
        u = (j / n) * L.rep + L.shift;
      pos.push(x, -2, z, x, L.h - 2, z);
      uv.push(u, 0, u, 1);
      if (j) {
        const p = j * 2 - 2;
        idx.push(p, p + 1, p + 3, p, p + 3, p + 2);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    const map = new T.TextureLoader().load(`/art/backdrops/backdrop-${L.file}.webp`);
    map.colorSpace = T.SRGBColorSpace;
    map.wrapS = T.RepeatWrapping;
    const m = new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: { fogc, light, map: { value: map }, fade: { value: L.fade } },
      vertexShader:
        "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 vUv;uniform vec3 fogc;uniform float light;uniform float fade;uniform sampler2D map;
void main(){vec4 t=texture2D(map,vUv);if(t.a<.4)discard;
float f=fade+(1.-fade)*.7*(1.-smoothstep(.0,.45,vUv.y));
gl_FragColor=vec4(mix(t.rgb*light,fogc,f),1.);
#include <colorspace_fragment>
}`,
    });
    const mesh = new T.Mesh(g, m);
    mesh.renderOrder = -1;
    mesh.frustumCulled = false;
    group.add(mesh);
  }
  air.tickers.push(() => (light.value = Math.min(1.1, air.light)));
  // a low ring of painted mist in front of the nearest hills
  {
    const pos: number[] = [],
      uv: number[] = [],
      idx: number[] = [],
      n = 96,
      r = 104;
    for (let j = 0; j <= n; j++) {
      const a = (j / n) * Math.PI * 2,
        x = Math.sin(a) * r,
        z = -5 - Math.cos(a) * r,
        u = (j / n) * 6;
      pos.push(x, -1, z, x, 11, z);
      uv.push(u, 0, u, 1);
      if (j) {
        const p = j * 2 - 2;
        idx.push(p, p + 1, p + 3, p, p + 3, p + 2);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    const map = new T.TextureLoader().load("/art/backdrops/backdrop-mist.webp");
    map.colorSpace = T.SRGBColorSpace;
    map.wrapS = T.RepeatWrapping;
    const band = new T.Mesh(
      g,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        uniforms: { fogc, map: { value: map } },
        vertexShader:
          "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `varying vec2 vUv;uniform vec3 fogc;uniform sampler2D map;
void main(){vec4 t=texture2D(map,vUv);
gl_FragColor=vec4(mix(t.rgb,fogc,.6),t.a*.7);
#include <colorspace_fragment>
}`,
      }),
    );
    band.renderOrder = 2;
    band.frustumCulled = false;
    group.add(band);
  }
  const pos: number[] = [],
    uv: number[] = [],
    tint: number[] = [],
    idx: number[] = [],
    c = new T.Color();
  const vert = (x: number, y: number, z: number, v: number, fade: number) => {
    pos.push(x, y, z);
    uv.push(fade, v);
    tint.push(c.r, c.g, c.b);
    return pos.length / 3 - 1;
  };
  // the low land between the town's edge and the first hills
  c.set(0x565c48);
  const n = 96;
  let prev: number[] = [];
  for (let j = 0; j <= n; j++) {
    const a = (j / n) * Math.PI * 2,
      sx = Math.sin(a),
      cz = -Math.cos(a),
      now = [
        vert(sx * 88, -0.35, -5 + cz * 88, 1, 0.3),
        vert(sx * 114, -0.35, -5 + cz * 114, 1, 0.8),
      ];
    if (j) idx.push(prev[0], now[0], now[1], prev[0], now[1], prev[1]);
    prev = now;
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setAttribute("tint", new T.Float32BufferAttribute(tint, 3));
  g.setIndex(idx);
  const m = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { fogc, light },
    vertexShader:
      "attribute vec3 tint;varying vec2 vUv;varying vec3 vTint;void main(){vUv=uv;vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 vUv;varying vec3 vTint;uniform vec3 fogc;uniform float light;
void main(){float fade=vUv.x;float f=fade+(1.-fade)*.85*(1.-smoothstep(.0,.6,vUv.y));
gl_FragColor=vec4(mix(vTint*light,fogc,f),1.);
#include <colorspace_fragment>
}`,
  });
  const mesh = new T.Mesh(g, m);
  mesh.renderOrder = -1;
  mesh.frustumCulled = false;
  group.add(mesh);
  // a low band of mist behind the cathedral and the north wall
  const mist = new T.Mesh(
    new T.PlaneGeometry(240, 16),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { fogc, map: { value: cathedralMist() } },
      vertexShader:
        "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 vUv;uniform vec3 fogc;uniform sampler2D map;
void main(){vec4 t=texture2D(map,vec2(vUv.x*2.,vUv.y));
float a=t.a*.85*smoothstep(0.,.25,vUv.x)*smoothstep(1.,.75,vUv.x);
gl_FragColor=vec4(mix(t.rgb,fogc*1.04,.55),a);
#include <colorspace_fragment>
}`,
    }),
  );
  mist.position.set(-3, 6.5, -97);
  mist.renderOrder = 3;
  group.add(mist);
}

/** Leaves falling in the wind round the viewer; some lie and skitter. */
function leaves(group: T.Group, still: () => boolean) {
  const n = 320,
    seed = new Float32Array(n * 4),
    pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++)
    seed.set([rnd(), rnd(), rnd(), 0.5 + rnd()], i * 4);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(pos, 3));
  g.setAttribute("seed", new T.BufferAttribute(seed, 4));
  const time = { value: 0 },
    centre = { value: new T.Vector3() },
    scale = { value: 400 },
    light = { value: 1 };
  const m = new T.ShaderMaterial({
    fog: true,
    transparent: true,
    depthWrite: false,
    uniforms: {
      ...T.UniformsUtils.clone(T.UniformsLib.fog),
      time,
      centre,
      scale,
      light,
    },
    vertexShader: `attribute vec4 seed;uniform float time,scale;uniform vec3 centre;varying float vSpin;varying vec3 vCol;${fogChunks.vp}
void main(){const float S=34.,H=11.;
float ph=fract(seed.z+time*seed.w*.035);
float y=H*(1.-ph*1.3);float ground=step(y,.03);y=max(y,.03);
vec2 wind=vec2(.9,.35)*(1.+.6*sin(time*.23+seed.z*3.));
vec2 sway=vec2(sin(time*1.3+seed.z*20.),cos(time*1.1+seed.x*9.))*.7*(1.-ground);
vec2 p=seed.xy*S+wind*time*(.5+seed.w*.3)*(1.-ground*.6)+sway;
p=centre.xz+mod(p-centre.xz+S*.5,S)-S*.5;
vec4 mvPosition=viewMatrix*vec4(p.x,y,p.y,1.);
gl_Position=projectionMatrix*mvPosition;
gl_PointSize=.16*scale/max(.5,-mvPosition.z);
vSpin=time*(2.+seed.w*2.)*(1.-ground*.9)+seed.x*6.;
vCol=mix(vec3(.86,.5,.16),vec3(.95,.74,.3),seed.y)*mix(1.,.7,seed.x);
${fogChunks.v}}`,
    fragmentShader: `uniform float light;varying float vSpin;varying vec3 vCol;${fogChunks.fp}
void main(){vec2 q=gl_PointCoord-.5;float c=cos(vSpin),s=sin(vSpin);q=mat2(c,-s,s,c)*q;
q.x*=1.+.6*abs(sin(vSpin*.7));
if(length(q*vec2(1.,2.3))>.48)discard;
gl_FragColor=vec4(vCol*light,1.);
${fogChunks.f}
#include <colorspace_fragment>
}`,
  });
  const pts = new T.Points(g, m);
  pts.frustumCulled = false;
  pts.onBeforeRender = (r, _scene, cam) => {
    if (!still()) time.value = performance.now() / 1000;
    centre.value.copy(cam.position);
    scale.value = r.domElement.height * 0.5;
    light.value = Math.min(1.05, air.light);
  };
  group.add(pts);
}

/**
 * Ground of the town: rough cobbles everywhere, setts in the lanes, flags
 * in the square, gravel at the wall foot; gutters, kerbs, puddles; the river
 * below street level with its banks; hills and mist; falling leaves.
 */
export function buildGround(
  k: Kit,
  group: T.Group,
  floorTex: T.Texture,
  rainy: () => boolean,
  still: () => boolean,
) {
  // base ground with holes for the river and the mill race
  const mill = sites.find((s) => s.id === "mill")!,
    mf = foot("mill"),
    raceU0 = mf.d / 2 + 0.2,
    raceU1 = mf.d / 2 + 2.6,
    race = [
      mill.x + mill.door * raceU0,
      mill.z - mf.w / 2 - 1.2,
      mill.x + mill.door * raceU1,
      mill.z - 1.4,
    ];
  const holes = [
    [riverBed.x0, -105, riverBed.x1, 105],
    [Math.min(race[0], race[2]), race[1], Math.max(race[0], race[2]), race[3]],
  ];
  const xs = [...new Set([-92.5, 92.5, ...holes.flatMap((h) => [h[0], h[2]])])]
      .filter((x) => x >= -92.5 && x <= 92.5)
      .sort((a, b) => a - b),
    zs = [...new Set([-105, 105, ...holes.flatMap((h) => [h[1], h[3]])])]
      .filter((z) => z >= -105 && z <= 105)
      .sort((a, b) => a - b);
  const baseRects: number[][] = [];
  for (let i = 0; i + 1 < xs.length; i++)
    for (let j = 0; j + 1 < zs.length; j++) {
      const cx = (xs[i] + xs[i + 1]) / 2,
        cz = (zs[j] + zs[j + 1]) / 2;
      if (
        holes.some(
          ([x0, z0, x1, z1]) => cx > x0 && cx < x1 && cz > z0 && cz < z1,
        )
      )
        continue;
      baseRects.push([xs[i], zs[j], xs[i + 1], zs[j + 1]]);
    }
  const tex = floorTex.clone();
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  const base = new T.Mesh(
    quads(baseRects, 0, 2.25),
    wetten(
      new T.MeshStandardMaterial({ color: 0xa9a394, map: tex, roughness: 0.8 }),
    ),
  );
  base.receiveShadow = true;
  group.add(base);

  // lanes (setts), square (flags), wall foot (gravel)
  const step = 1.6,
    sett: number[][] = [],
    flag: number[][] = [],
    grav: number[][] = [];
  const laneAt = (x: number, z: number) =>
    lanes.some((l) => Math.abs(x - l.x) < l.w / 2) && z > laneZ0 && z < laneZ1;
  const crossAt = (x: number, z: number) =>
    crossings.some((c) => Math.abs(z - c) < crossW / 2) &&
    x > crossX0 - 1.3 &&
    x < crossX1 + 1.7;
  for (const l of lanes)
    for (let z = laneZ0; z < laneZ1; z += step) {
      const cz = z + step / 2;
      if (inSquare(l.x, cz) || blocked(l.x, cz)) continue;
      sett.push([l.x - l.w / 2, z, l.x + l.w / 2, Math.min(laneZ1, z + step)]);
    }
  for (const c of crossings)
    for (let x = crossX0; x < crossX1; x += step) {
      const cx = x + step / 2;
      if (inRiver(cx) || inSquare(cx, c) || blocked(cx, c)) continue;
      if (lanes.some((l) => Math.abs(cx - l.x) < l.w / 2)) continue;
      sett.push([x, c - crossW / 2, x + step, c + crossW / 2]);
    }
  for (let x = square.x0; x < square.x1; x += 1) {
    const x1 = Math.min(square.x1, x + 1);
    for (let z = square.z0; z < square.z1; z += 1) {
      const z1 = Math.min(square.z1, z + 1);
      if (blocked((x + x1) / 2, (z + z1) / 2)) continue;
      flag.push([x, z, x1, z1]);
    }
  }
  // wall foot: inside the north wall and the south wall
  for (let x = -64; x < 64; x += 2) {
    if (inRiver(x + 1)) continue;
    grav.push([x, -88.75, x + 2, -84.2]);
    if (Math.abs(x + 1) > 3) grav.push([x, 72, x + 2, 74.7]);
  }
  group.add(overlay(sett, 0.006, 2, settTexture(), 0xd8d2c4));
  group.add(overlay(flag, 0.007, 6.4, texture("/art/textures/tex-paving.webp"), 0xe0d8c8));
  group.add(overlay(grav, 0.006, 3, gravelTexture(), 0xd0c8b0));

  // gutters down the middle of every lane and cross lane, kerbs at the edges
  const runs = (
    from: number,
    to: number,
    ok: (t: number) => boolean,
    emit: (a: number, b: number) => void,
  ) => {
    let start: number | null = null;
    for (let t = from; t <= to; t += 0.4) {
      const good = t < to && ok(t);
      if (good && start === null) start = t;
      if (!good && start !== null) {
        if (t - start > 0.8) emit(start, t);
        start = null;
      }
    }
  };
  const gutterWater: number[][] = [];
  const gutter = (a: number, b: number, c: number, along: "z" | "x") => {
    const len = b - a,
      mid = (a + b) / 2,
      put = (
        off: number,
        w: number,
        h: number,
        y: number,
        col: number,
        type: string,
      ) =>
        along === "z"
          ? k.box(c + off, y, mid, w, h, len, col, 0, 0, 0, type)
          : k.box(mid, y, c + off, len, h, w, col, 0, 0, 0, type);
    put(0, 0.26, 0.012, 0.012, 0x34302a, "plain");
    put(-0.19, 0.12, 0.02, 0.014, 0x6a6256, "stone");
    put(0.19, 0.12, 0.02, 0.014, 0x6a6256, "stone");
    gutterWater.push(
      along === "z" ? [c - 0.13, a, c + 0.13, b] : [a, c - 0.13, b, c + 0.13],
    );
  };
  const kerb = (a: number, b: number, c: number, along: "z" | "x") => {
    let t = a;
    while (t < b - 0.3) {
      const len = Math.min(b - t, 0.8 + rnd() * 0.6),
        v = 0.85 + rnd() * 0.25,
        col = new T.Color(stone).multiplyScalar(v).getHex(),
        mid = t + len / 2;
      if (along === "z")
        k.box(c, 0.055, mid, 0.26, 0.11, len - 0.05, col, 0, 0, 0, "stone");
      else k.box(mid, 0.055, c, len - 0.05, 0.11, 0.26, col, 0, 0, 0, "stone");
      t += len;
    }
  };
  for (const l of lanes) {
    const free = (x: number) => (z: number) =>
      !inSquare(x, z, 0.3) && !blocked(x, z) && !crossAt(x, z);
    runs(laneZ0, laneZ1, free(l.x), (a, b) => gutter(a, b, l.x, "z"));
    for (const e of [-1, 1]) {
      const x = l.x + e * (l.w / 2 - 0.13);
      runs(laneZ0, laneZ1, free(x), (a, b) => kerb(a, b, x, "z"));
    }
  }
  for (const c of crossings) {
    const free = (z: number) => (x: number) =>
      !inRiver(x) && !inSquare(x, z, 0.3) && !blocked(x, z) && !laneAt(x, z);
    runs(crossX0, crossX1, free(c), (a, b) => gutter(a, b, c, "x"));
    for (const e of [-1, 1]) {
      const z = c + e * (crossW / 2 - 0.13);
      runs(crossX0, crossX1, free(z), (a, b) => kerb(a, b, z, "x"));
    }
  }
  // the square's edge: kerbs where no lane comes in, a drain where gutters end
  for (const z of [square.z0, square.z1])
    runs(
      square.x0,
      square.x1,
      (x) =>
        !lanes.some((l) => Math.abs(x - l.x) < l.w / 2 + 0.2) && !blocked(x, z),
      (a, b) => kerb(a, b, z, "x"),
    );
  for (const x of [square.x0, square.x1])
    runs(
      square.z0,
      square.z1,
      (z) =>
        !crossings.some((c) => Math.abs(z - c) < crossW / 2 + 0.2) &&
        !blocked(x, z),
      (a, b) => kerb(a, b, x, "z"),
    );
  for (const l of lanes)
    for (const z of [square.z0 - 0.5, square.z1 + 0.5])
      if (l.x > square.x0 && l.x < square.x1) {
        k.box(l.x, 0.016, z, 0.7, 0.02, 0.5, 0x24211d);
        for (let i = 0; i < 4; i++)
          k.box(l.x - 0.27 + i * 0.18, 0.028, z, 0.05, 0.02, 0.48, 0x4a4640);
      }

  // puddles in the lanes and the square, plus the water in the gutters
  const puddleGeo: T.BufferGeometry[] = [];
  let tries = 0,
    made = 0;
  while (made < 64 && tries++ < 4000) {
    const inSq = rnd() < 0.3,
      l = lanes[Math.floor(rnd() * lanes.length)],
      x = inSq
        ? square.x0 + rnd() * (square.x1 - square.x0)
        : l.x + (rnd() - 0.5) * (l.w - 0.8),
      z = inSq
        ? square.z0 + rnd() * (square.z1 - square.z0)
        : laneZ0 + rnd() * (laneZ1 - laneZ0);
    if (blocked(x, z) || inRiver(x)) continue;
    const rx = 0.35 + rnd() * 1.1,
      rz = 0.3 + rnd() * 0.8,
      g = new T.CircleGeometry(1, 18);
    g.rotateX(-Math.PI / 2);
    g.scale(rx, 1, rz);
    g.rotateY(rnd() * Math.PI);
    g.translate(x, 0.031, z);
    puddleGeo.push(g);
    made++;
  }
  for (const [x0, z0, x1, z1] of gutterWater) {
    const g = new T.PlaneGeometry(x1 - x0, z1 - z0);
    g.rotateX(-Math.PI / 2);
    g.translate((x0 + x1) / 2, 0.024, (z0 + z1) / 2);
    // across the channel u runs 0..1; keep v at the middle for a soft edge
    const uv = g.getAttribute("uv") as T.BufferAttribute,
      across = x1 - x0 < z1 - z0;
    for (let i = 0; i < uv.count; i++) {
      const u = across ? uv.getX(i) : uv.getY(i);
      uv.setXY(i, u, 0.5);
    }
    puddleGeo.push(g);
  }
  const merged = mergeFlat(puddleGeo);
  const pw = water({ flow: 0.4, puddle: true }),
    puddles = new T.Mesh(merged, pw.m);
  puddles.renderOrder = 1;
  keepWater(puddles, pw, still);
  group.add(puddles);
  decals(group, rainy);
  let lastRain: boolean | null = null;
  air.tickers.push(() => {
    const r = rainy();
    if (r !== lastRain) {
      wet.value = r ? 1 : 0;
      lastRain = r;
    }
  });

  // the river: lowered channel, stone banks, moving water; the mill race
  // shares the same water mesh
  const { x0, x1, water: wl, bed } = riverBed,
    rw = water({ flow: 1.1 }),
    riverGeo = new T.PlaneGeometry(x1 - x0 - 0.8, 210),
    raceGeo = new T.PlaneGeometry(
      Math.abs(race[2] - race[0]) - 0.3,
      race[3] - race[1] - 0.3,
    );
  riverGeo.rotateX(-Math.PI / 2);
  riverGeo.translate((x0 + x1) / 2, wl, 0);
  raceGeo.rotateX(-Math.PI / 2);
  raceGeo.translate((race[0] + race[2]) / 2, -0.45, (race[1] + race[3]) / 2);
  const river = new T.Mesh(mergeFlat([riverGeo, raceGeo]), rw.m);
  keepWater(river, rw, still);
  group.add(river);
  k.box((x0 + x1) / 2, bed, 0, x1 - x0, 0.1, 210, 0x1e2b28);
  for (const [bx, s] of [
    [x0 + 0.2, 1],
    [x1 - 0.2, -1],
  ]) {
    k.box(
      bx,
      (bed + 0.05) / 2,
      0,
      0.4,
      0.05 - bed,
      210,
      stone,
      0,
      0,
      0,
      "stone",
    );
    // weed line at the water's edge
    k.box(bx + s * 0.21, wl + 0.12, 0, 0.02, 0.3, 210, 0x3c4a32);
    // coping stones along the top of the bank
    for (let z = -104; z < 104; ) {
      const len = 1 + rnd() * 0.7,
        col = new T.Color(0xa49884)
          .multiplyScalar(0.85 + rnd() * 0.25)
          .getHex();
      if (!crossings.some((c) => Math.abs(z + len / 2 - c) < 2.6))
        k.box(
          bx + s * 0.05,
          0.07,
          z + len / 2,
          0.55,
          0.14,
          len - 0.04,
          col,
          0,
          0,
          0,
          "stone",
        );
      z += len;
    }
  }
  // the river leaves the town under the walls through low arches
  for (const [wz, depth] of [
    [-90, 2.5],
    [76, 2.6],
  ]) {
    k.box(
      (x0 + x1) / 2,
      (bed - 0.2) / 2 + 0.05,
      wz,
      x1 - x0,
      -bed + 0.3,
      depth,
      stone,
      0,
      0,
      0,
      "stone",
    );
    const arch = new T.Shape();
    arch.moveTo(-3, 0);
    arch.lineTo(3, 0);
    arch.lineTo(3, 0.2);
    arch.absarc(0, 0.2, 3, 0, Math.PI, false);
    arch.lineTo(-3, 0);
    const ag = new T.ShapeGeometry(arch, 10);
    ag.scale(1, 0.25, 1);
    for (const sd of [-1, 1])
      k.add(
        ag.clone(),
        (x0 + x1) / 2,
        wl - 0.05,
        wz + sd * (depth / 2 + 0.02),
        0x0e1514,
        0,
        sd < 0 ? Math.PI : 0,
        0,
      );
  }

  hills(group);
  leaves(group, still);
  return groundTick;
}
/**
 * Call once per frame before rendering (the world hangs it on the scene's
 * onBeforeRender): reads the weather and the sky colour for the far land.
 */
export function groundTick(_r?: unknown, scene?: T.Scene) {
  if (scene?.fog) {
    const c = scene.fog.color;
    air.fog.value.copy(c);
    air.light = Math.max(0.28, (c.r * 0.3 + c.g * 0.59 + c.b * 0.11) / dayLum);
  }
  for (const t of air.tickers) t();
}

/** Merge non-indexed-compatible flat geometries (position, normal, uv). */
function mergeFlat(list: T.BufferGeometry[]) {
  const pos: number[] = [],
    nor: number[] = [],
    uv: number[] = [],
    idx: number[] = [];
  for (const g of list) {
    const base = pos.length / 3,
      p = g.getAttribute("position"),
      n = g.getAttribute("normal"),
      u = g.getAttribute("uv");
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      nor.push(n.getX(i), n.getY(i), n.getZ(i));
      uv.push(u.getX(i), u.getY(i));
    }
    const index = g.getIndex();
    if (index)
      for (let i = 0; i < index.count; i++) idx.push(base + index.getX(i));
    else for (let i = 0; i < p.count; i++) idx.push(base + i);
  }
  const out = new T.BufferGeometry();
  out.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  out.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
  out.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  out.setIndex(idx);
  return out;
}

/**
 * Painted decals (public/art/decals): wheel ruts down the gate road, rain
 * stains in the square, moss at the front corners of buildings, damp low on
 * their side walls, and painted hands on the wall the gate route leads to.
 * One mesh per picture.
 */
function decals(group: T.Group, rainy: () => boolean) {
  const sets: Record<string, T.BufferGeometry[]> = {
    ruts: [],
    puddle: [],
    moss: [],
    damp: [],
    hands: [],
  };
  const ground = (name: string, x: number, z: number, size: number, turn: number, y: number) => {
    const g = new T.PlaneGeometry(size, size);
    g.rotateX(-Math.PI / 2);
    g.rotateY(turn);
    g.translate(x, y, z);
    sets[name].push(g);
  };
  // Ruts: the picture runs corner to corner, so turn it to run along the road.
  // Pieces overlap end to end so the track reads as one pair of ruts.
  for (let z = 66; z > -82; z -= 3.6) {
    if (inSquare(0, z, 1) || blocked(0, z)) continue;
    ground("ruts", 0.9, z, 3.4, Math.PI / 4, 0.016);
  }
  for (let i = 0; i < 7; i++) {
    const x = square.x0 + 2 + rnd() * (square.x1 - square.x0 - 4),
      z = square.z0 + 2 + rnd() * (square.z1 - square.z0 - 4);
    if (blocked(x, z)) continue;
    ground("puddle", x, z, 1.6 + rnd() * 1.2, rnd() * Math.PI, 0.02);
  }
  const wall = (
    name: string,
    s: { id: string; x: number; z: number; door: number },
    face: "front" | "side",
    along: number,
    y: number,
    w: number,
    h: number,
    mirror = false,
  ) => {
    const f = foot(s.id),
      g = new T.PlaneGeometry(w, h);
    if (mirror) g.scale(-1, 1, 1);
    if (face === "front") {
      // Faces the street; the picture's right is the viewer's right.
      g.rotateY((s.door * Math.PI) / 2);
      g.translate(s.x + s.door * (f.d / 2 + 0.03), y + h / 2, s.z + along);
    } else {
      // The +z side wall.
      g.translate(s.x + along, y + h / 2, s.z + f.w / 2 + 0.03);
    }
    sets[name].push(g);
  };
  for (const s of sites) {
    const f = foot(s.id),
      m = 1.1,
      edge = f.w / 2 - m / 2;
    // moss in the lower corners of the front (picture: lower right corner)
    wall("moss", s, "front", -s.door * edge, 0.02, m, m);
    wall("moss", s, "front", s.door * edge, 0.02, m, m, true);
    wall("damp", s, "side", (rnd() - 0.5) * (f.d - 3), 0.05, 2.4, 1.5);
  }
  const end = sites.find((s) => s.id === "mortuary");
  if (end) wall("hands", end, "side", 0, 1.1, 1.4, 1.4);
  for (const [name, list] of Object.entries(sets)) {
    if (!list.length) continue;
    const map = texture(`/art/decals/decal-${name}.webp`);
    map.wrapS = map.wrapT = T.ClampToEdgeWrapping;
    const mesh = new T.Mesh(
      mergeGeometries(list),
      new T.MeshStandardMaterial({
        map,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        roughness: name === "puddle" ? 0.2 : 0.9,
        opacity: name === "ruts" ? 0.5 : name === "puddle" ? 0.55 : 1,
        // Rain stains read as darker wet stone, not a pale patch.
        color: name === "puddle" ? 0x4a5358 : 0xffffff,
      }),
    );
    mesh.renderOrder = 1;
    mesh.receiveShadow = true;
    if (name === "puddle") air.tickers.push(() => (mesh.visible = rainy()));
    group.add(mesh);
  }
}
