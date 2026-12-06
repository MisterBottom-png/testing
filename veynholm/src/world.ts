import * as T from "three";
import {
  skyDome,
  texture,
  planarUV,
  flattenStatic,
  leafSpray,
  faceSurface,
  contactShadow,
} from "./environment.ts";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { cast, sites, site, town, type Site } from "./content.ts";
import { views } from "./reconstruction.ts";
import { hour, day, residentPlace, journey, type State } from "./sim.ts";
const brick = [0x92513c, 0x904630, 0x803f30, 0x9e573d, 0x6a4438],
  oak = 0x49382d,
  trim = 0x583f30,
  slate = 0x49585a,
  stone = 0x928675,
  brass = 0xc39c56;
let seed = 3149;
function rnd() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
function painted(mode: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#ccc4b9";
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    for (let x = -32; x < 256; x += 32) {
      const dx = x + (y % 32 ? 16 : 0),
        v = Math.floor(152 + rnd() * 58);
      ctx.fillStyle = "rgb(" + v + "," + (v - 4) + "," + (v - 11) + ")";
      ctx.beginPath();
      ctx.roundRect(dx + 1, y + 1, 30, 14, mode === "roof" ? 2 : 5);
      ctx.fill();
      ctx.fillStyle = "rgba(255,244,218,.26)";
      ctx.fillRect(dx + 4, y + 2, 23, 1);
    }
  }
  for (let i = 0; i < 6200; i++) {
    ctx.fillStyle = rnd() > 0.5 ? "#ffffff10" : "#39291f0e";
    ctx.fillRect(rnd() * 256, rnd() * 256, 2, 1);
  }
  const tx = new T.CanvasTexture(c);
  tx.wrapS = tx.wrapT = T.RepeatWrapping;
  tx.colorSpace = T.SRGBColorSpace;
  return tx;
}
class Kit {
  group = new T.Group();
  batches = new Map<string, T.BufferGeometry[]>();
  mats: Record<string, T.Material>;
  constructor(
    mats: Record<string, T.Material>,
    public spatial = false,
  ) {
    this.mats = mats;
  }
  add(
    g: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
    c: number,
    rx = 0,
    ry = 0,
    rz = 0,
    type = "plain",
  ) {
    const mat = new T.Matrix4().compose(
      new T.Vector3(x, y, z),
      new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)),
      new T.Vector3(1, 1, 1),
    );
    g.applyMatrix4(mat);
    if (
      type === "plain" &&
      [
        oak,
        trim,
        0x84603f,
        0x815b3b,
        0x826b4c,
        0x765034,
        0x896a4b,
        0x705238,
      ].includes(c)
    )
      type = "wood";
    if (
      type === "plain" &&
      [0xc39b70, 0xb5805f, 0xcac0a0, 0x92725e, 0xb8a886, stone].includes(c)
    )
      type = "plaster";
    if (["wood", "plaster", "roof"].includes(type))
      planarUV(g, type === "wood" ? 1.45 : type === "roof" ? 3.1 : 4.7);
    let col = new T.Color(c);
    if (type === "roof") col.lerp(new T.Color(0xffffff), 0.7);
    if (type === "wood") col.lerp(new T.Color(0xffffff), 0.59);
    if (type === "plaster") col.lerp(new T.Color(0xffffff), 0.27);
    const a = g.getAttribute("position"),
      colors = [];
    for (let i = 0; i < a.count; i++) {
      const f = 0.96 + 0.04 * Math.sin(a.getY(i) * 3 + x);
      colors.push(col.r * f, col.g * f, col.b * f);
    }
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    if (!g.getAttribute("uv"))
      g.setAttribute(
        "uv",
        new T.Float32BufferAttribute(new Float32Array(a.count * 2), 2),
      );
    const flat = g.index ? g.toNonIndexed() : g;
    if (flat !== g) g.dispose();
    const key = this.spatial
      ? type + ":" + Math.floor(x / 32) + ":" + Math.floor(z / 32)
      : type;
    const arr = this.batches.get(key) || [];
    arr.push(flat);
    this.batches.set(key, arr);
  }
  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    rx = 0,
    ry = 0,
    rz = 0,
    type = "plain",
  ) {
    this.add(new T.BoxGeometry(w, h, d), x, y, z, c, rx, ry, rz, type);
  }
  cyl(
    x: number,
    y: number,
    z: number,
    r1: number,
    r2: number,
    h: number,
    c: number,
    n = 10,
    rz = 0,
    rx = 0,
  ) {
    this.add(new T.CylinderGeometry(r1, r2, h, n), x, y, z, c, rx, 0, rz);
  }
  beam(a: number[], b: number[], th: number, c = oak) {
    const v = new T.Vector3(...a),
      d = new T.Vector3(...b).sub(v),
      g = new T.BoxGeometry(th, d.length(), th);
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        d.clone().normalize(),
      ),
    );
    v.addScaledVector(d, 0.5);
    this.add(g, v.x, v.y, v.z, c);
  }
  done() {
    for (const [t, arr] of this.batches) {
      const m = new T.Mesh(mergeGeometries(arr), this.mats[t.split(":")[0]]);
      arr.forEach((g) => g.dispose());
      m.castShadow = t !== "ground";
      m.receiveShadow = true;
      this.group.add(m);
    }
    this.batches.clear();
    return this.group;
  }
}
function gable(
  k: Kit,
  x: number,
  z: number,
  w: number,
  d: number,
  h: number,
  r: number,
  c: number,
) {
  const geo = new T.BufferGeometry();
  const v: number[] = [];
  function tri(a: number[], b: number[], c: number[]) {
    v.push(...a, ...b, ...c);
  }
  const a = [-w / 2, 0, -d / 2],
    b = [w / 2, 0, -d / 2],
    t = [0, r, -d / 2],
    aa = [-w / 2, 0, d / 2],
    bb = [w / 2, 0, d / 2],
    tt = [0, r, d / 2];
  tri(a, t, b);
  tri(aa, bb, tt);
  geo.setAttribute("position", new T.Float32BufferAttribute(v, 3));
  geo.computeVertexNormals();
  k.add(geo, x, h, z, c);
  const ang = Math.atan2(r, w / 2),
    len = Math.hypot(w / 2, r);
  for (const sign of [-1, 1])
    k.box(
      x + (sign * w) / 4,
      h + r / 2,
      z,
      len + 0.7,
      0.22,
      d + 1,
      brick[Math.floor(rnd() * 5)],
      0,
      0,
      -ang * sign,
      "roof",
    );
  k.box(x, h + r + 0.08, z, 0.27, 0.25, d + 1, 0x693f30);
}
function windowKit(
  k: Kit,
  x: number,
  y: number,
  z: number,
  side: number,
  lit: boolean,
) {
  k.box(x, y, z, 0.17, 1.52, 1.1, trim);
  k.box(
    x + side * 0.1,
    y,
    z,
    0.12,
    1.25,
    0.84,
    lit ? 0xe7aa57 : 0x496061,
    0,
    0,
    0,
    lit ? "light" : "plain",
  );
  k.box(x + side * 0.18, y, z, 0.09, 0.11, 1.08, oak);
  k.box(x + side * 0.18, y, z, 0.09, 1.4, 0.08, oak);
  k.box(x + side * 0.13, y - 0.78, z, 0.35, 0.13, 1.32, trim);
  for (const a of [-1, 1]) k.box(x, y, z + a * 0.69, 0.13, 1.4, 0.25, 0x48615a);
}
function barrel(k: Kit, x: number, z: number, y = 0) {
  k.cyl(x, y + 0.58, z, 0.43, 0.48, 1.05, 0x815b3b, 11);
  for (const h of [0.22, 0.88])
    k.cyl(x, y + h, z, 0.485, 0.485, 0.07, 0x414240, 11);
}
function table(k: Kit, x: number, z: number, w = 2, d = 1) {
  k.box(x, 1, z, w, 0.16, d, 0x84603f);
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      k.box(
        x + a * (w / 2 - 0.14),
        0.48,
        z + b * (d / 2 - 0.12),
        0.15,
        0.96,
        0.15,
        oak,
      );
}
function lantern(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.4, z, 0.51, 0.12, 0.48, 0x3f3c33);
  k.box(x, y, z, 0.34, 0.65, 0.34, 0xffcb71, 0, 0, 0, "light");
  k.box(x, y - 0.36, z, 0.45, 0.12, 0.46, oak);
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      k.box(x + a * 0.17, y, z + b * 0.17, 0.045, 0.69, 0.045, oak);
}
function sign(k: Kit, x: number, y: number, z: number, i: number) {
  k.beam([x, y + 0.75, z], [x, y + 0.75, z + 0.92], 0.14);
  k.box(x, y, z + 0.7, 0.12, 1.03, 1.06, [0x485e55, 0x723e31, 0x415656][i % 3]);
  k.cyl(
    x + 0.09,
    y,
    z + 0.7,
    0.29,
    0.29,
    0.08,
    brass,
    i % 2 ? 8 : 4,
    Math.PI / 2,
  );
  k.cyl(x - 0.09, y, z + 0.7, 0.21, 0.21, 0.08, brass, 6, Math.PI / 2);
}
function building(k: Kit, s: Site, i: number) {
  const { x, z, door } = s,
    w = 9,
    d = s.id === "cathedral" ? 18 : 10 + (i % 3),
    h = s.id === "cathedral" ? 13 : 5.7 + (i % 3),
    r = s.id === "cathedral" ? 6 : 4.2 + (i % 3) * 0.55,
    c = s.colour;
  k.box(x, 0.45, z, w + 0.25, 0.9, d + 0.2, stone);
  k.box(x, h / 2 + 0.5, z, w, h - 1, d, c);
  k.box(x, h * 0.72, z, w + 0.35, h * 0.51, d + 0.35, c);
  gable(k, x, z, w + 0.3, d + 0.4, h, r, c);
  for (const sx of [-1, 1]) {
    const xx = x + sx * (w / 2 + 0.22);
    for (let zi = -d / 2; zi <= d / 2 + 0.2; zi += d / 4) {
      k.box(xx, h / 2, z + zi, 0.2, h, 0.17, oak);
      if (zi < d / 2)
        k.beam([xx, h * 0.52, z + zi], [xx, h - 0.18, z + zi + d / 4], 0.17);
    }
    for (const yy of [1, h * 0.49, h - 0.2])
      k.box(xx, yy, z, 0.18, 0.21, d + 0.4, oak);
    for (const dz of [-d * 0.3, 0, d * 0.3])
      windowKit(k, xx, h * 0.72, z + dz, sx, (i + dz) % 2 < 1);
    for (const dz of [-d * 0.32, d * 0.32])
      windowKit(k, xx, 2.1, z + dz, sx, false);
  }
  for (const zz of [z - d / 2 - 0.18, z + d / 2 + 0.18]) {
    for (const yy of [h * 0.5, h]) k.box(x, yy, zz, w + 0.3, 0.2, 0.17, oak);
    for (const dx of [-3, -1.5, 0, 1.5, 3]) {
      const ht = r * (1 - Math.abs(dx) / (w / 2));
      k.box(x + dx, h + ht / 2, zz, 0.17, ht + 0.08, 0.16, oak);
    }
    k.box(x, h + 1.4, zz, 0.98, 1.15, 0.22, 0x394444);
  }
  const dx = x + door * 4.78;
  k.box(dx, 1.4, z, 0.22, 2.8, 1.65, 0x41392f);
  for (let j = 0; j < 5; j++)
    k.box(
      dx + door * 0.14,
      1.36,
      z - 0.6 + j * 0.3,
      0.13,
      2.56,
      0.265,
      0x765034,
    );
  for (const yy of [0.67, 2.03])
    k.box(dx + door * 0.25, yy, z, 0.08, 0.105, 1.48, 0x383c37);
  k.box(dx + door * 0.34, 1.32, z + 0.45, 0.15, 0.13, 0.16, brass);
  k.box(dx + door * 0.4, 0.12, z, 1.1, 0.24, 2.3, stone);
  lantern(k, dx + door * 0.4, 2.75, z + 1.35);
  sign(k, dx + door * 0.65, 3.8, z - 1.6, i);
  barrel(k, dx + door * 0.72, z + d * 0.35);
  k.box(x + 2, h + r * 0.8, z - 2, 0.94, 3.6, 0.89, 0x976e54);
  k.box(x + 2, h + r * 0.8 + 1.8, z - 2, 1.13, 0.25, 1.05, 0x705543);
  for (const sign of [-1, 1]) {
    const zz = z + sign * (d / 2 + 0.24);
    k.box(
      x,
      h + 1.4,
      zz + sign * 0.04,
      0.76,
      1.01,
      0.12,
      0x966f40,
      0,
      0,
      0,
      "light",
    );
    k.box(x, h + 1.4, zz + sign * 0.13, 0.09, 1.14, 0.11, oak);
    k.box(x, h + 1.36, zz + sign * 0.11, 0.95, 0.095, 0.13, oak);
    for (const off of [-2.45, 2.45]) {
      k.box(x + off, h * 0.7, zz, 1.14, 1.4, 0.15, trim);
      k.box(x + off, h * 0.7, zz + sign * 0.095, 0.88, 1.13, 0.09, 0x677873);
      k.box(x + off, h * 0.7, zz + sign * 0.17, 0.08, 1.2, 0.1, oak);
      k.box(x + off, h * 0.7, zz + sign * 0.17, 0.9, 0.09, 0.1, oak);
    }
  }
  if (["inn", "hall", "guild", "apothecary"].includes(s.id)) {
    const a = x + door * 6;
    for (const z1 of [-3.6, 0, 3.6]) {
      k.box(a, 0.18, z + z1, 0.6, 0.35, 0.6, stone);
      k.box(a, 1.75, z + z1, 0.24, 3.1, 0.24, trim);
      k.beam([a, 2.65, z + z1], [a, 3.4, z + z1 + 0.65], 0.13);
    }
    k.box(
      a - door * 0.7,
      3.55,
      z,
      2.5,
      0.18,
      8.2,
      s.id === "inn" ? 0x8e4632 : slate,
      0,
      0,
      -door * 0.15,
    );
    k.box(a, 3.28, z, 0.19, 0.23, 8, oak);
  }
  if (s.id === "inn") {
    for (const dz of [-2.7, 2.5]) {
      lantern(k, x + door * 6.2, 2.65, z + dz);
      k.box(
        x + door * 6.2,
        2.65,
        z + dz,
        0.42,
        0.55,
        0.42,
        0xba4f32,
        0,
        0,
        0,
        "light",
      );
    }
  }
  if (s.id === "bakery" || s.id === "bath") {
    k.cyl(x + 2, h + r - 0.2, z + 2, 0.65, 0.83, 3.6, 0x987357, 9);
    k.cyl(x + 2, h + r + 1.6, z + 2, 0.82, 0.78, 0.28, trim, 9);
  }
  if (["scribe", "weaver", "lodgings", "widow"].includes(s.id)) {
    const a = x + door * 4.85;
    for (const z1 of [-2.5, 2.5])
      k.beam([a, 3.2, z + z1], [a + door * 1.1, 4.14, z + z1], 0.18);
    k.box(a + door * 0.5, 4.05, z, 1.4, 0.2, 6.1, oak);
    k.box(a + door * 1.14, 4.73, z, 0.12, 0.14, 6, trim);
    for (let z1 = -2.8; z1 < 3; z1 += 0.66)
      k.box(a + door * 1.14, 4.42, z + z1, 0.095, 0.65, 0.095, trim);
  }
  if (s.id === "cathedral") {
    for (const dx of [-3.6, 3.6]) {
      k.box(x + dx, 9, z + 8, 4.2, 18, 4.2, 0xab9d80);
      k.box(x + dx, 17, z + 8, 4.7, 0.45, 4.7, slate);
      k.cyl(x + dx, 22.4, z + 8, 0.01, 3.3, 10.7, slate, 4);
      k.beam([x + dx, 27, z + 8], [x + dx, 29, z + 8], 0.12, brass);
      k.beam(
        [x + dx - 0.5, 28.5, z + 8],
        [x + dx + 0.5, 28.5, z + 8],
        0.12,
        brass,
      );
      k.box(x + dx, 15, z + 10.1, 0.9, 2.1, 0.15, 0x414741);
    }
  }
}
const palettes = [
  0x65443f, 0x657173, 0x6c423c, 0x8c653a, 0x455b52, 0x4c6764, 0x73704a,
  0x685663, 0x776046,
];
function person(id: number) {
  const g = new T.Group(),
    skin = [0xb88163, 0xcb9b78, 0xb1856c, 0xd3a47e][id % 4],
    cloth = palettes[id % palettes.length],
    hair = [0x473b32, 0x584638, 0x947b4e, 0x817566, 0x867b65, 0x9a5433][id % 6];
  function shape(
    geo: T.BufferGeometry,
    c: number,
    x: number,
    y: number,
    z: number,
    p = g,
  ) {
    const m = new T.Mesh(
      geo,
      new T.MeshStandardMaterial({
        color: c,
        roughness: 0.94,
        flatShading: true,
      }),
    );
    m.position.set(x, y, z);
    p.add(m);
    return m;
  }
  const ball = (r: number, c: number, x: number, y: number, z: number, p = g) =>
    shape(new T.SphereGeometry(r, 9, 7), c, x, y, z, p);
  const body = shape(
    new T.CylinderGeometry(0.235, 0.34, 0.87, 10),
    cloth,
    0,
    1.01,
    0,
  );
  body.scale.z = 0.72;
  shape(
    new T.CylinderGeometry(0.25, 0.24, 0.065, 10),
    0x554331,
    0,
    1.08,
    0,
  ).scale.z = 0.8;
  const head = ball(id < 6 ? 0.155 : 0.206, skin, 0, 1.66, 0);
  head.scale.set(0.84, 1.12, 0.88);
  const hood = ball(
    0.213,
    id === 0 || id === 3 ? 0xb7a586 : hair,
    0,
    1.76,
    -0.028,
  );
  hood.scale.set(0.86, 0.74, 0.92);
  for (const si of [-1, 1]) {
    if (id < 6) continue;
    ball(0.025, 0x302a25, si * 0.071, 1.68, 0.145);
    const brow = shape(
      new T.BoxGeometry(0.061, 0.014, 0.025),
      hair,
      si * 0.072,
      1.709,
      0.151,
    );
    brow.rotation.z = si * 0.12;
    ball(0.043, skin, si * 0.157, 1.65, -0.01);
  }
  if (id >= 6) {
    ball(0.032, skin, 0, 1.637, 0.161);
    shape(new T.BoxGeometry(0.055, 0.009, 0.012), 0x895647, 0, 1.576, 0.149);
  }
  shape(new T.CylinderGeometry(0.16, 0.27, 0.22, 9), cloth, 0, 1.47, -0.01);
  const limbs: T.Group[] = [];
  for (const si of [-1, 1]) {
    const arm = new T.Group();
    arm.position.set(si * 0.231, 1.41, 0);
    g.add(arm);
    shape(
      new T.CylinderGeometry(0.089, 0.065, 0.37, 7),
      cloth,
      0,
      -0.165,
      0,
      arm,
    );
    ball(0.067, skin, 0, -0.37, 0.02, arm);
    limbs.push(arm);
    const leg = new T.Group();
    leg.position.set(si * 0.115, 0.63, 0);
    g.add(leg);
    shape(
      new T.CylinderGeometry(0.079, 0.067, 0.47, 7),
      0x47483f,
      0,
      -0.2,
      0,
      leg,
    );
    const boot = ball(0.112, 0x413831, 0, -0.47, 0.048, leg);
    boot.scale.set(0.75, 0.8, 1.4);
    limbs.push(leg);
  }
  for (const si of [-1, 1]) {
    const lapel = shape(
      new T.BoxGeometry(0.046, 0.37, 0.025),
      0x89724d,
      si * 0.075,
      1.25,
      0.182,
    );
    lapel.rotation.z = -si * 0.23;
    const strand = ball(0.088, hair, si * 0.134, 1.67, -0.034);
    strand.scale.set(0.6, 1.43, 0.93);
    for (let finger = 0; finger < 3; finger++)
      shape(
        new T.CapsuleGeometry(0.013, 0.035, 2, 4),
        skin,
        si * 0.017 + finger * 0.019 - 0.015,
        -0.427,
        0.02,
        limbs[si < 0 ? 0 : 2],
      );
    shape(new T.BoxGeometry(0.019, 0.3, 0.02), cloth, si * 0.15, 0.78, 0.2);
  }
  if (id === 5) {
    const bag = shape(
      new T.BoxGeometry(0.29, 0.3, 0.16),
      0x87633c,
      0.2,
      0.88,
      0.17,
    );
    bag.rotation.z = 0.13;
    const strap = shape(
      new T.BoxGeometry(0.049, 0.77, 0.033),
      0x765737,
      0,
      1.16,
      0.19,
    );
    strap.rotation.z = 0.57;
  }
  if (id === 19) {
    const fiddle = ball(0.18, 0x9b5932, 0.21, 1.31, 0.24);
    fiddle.scale.set(0.65, 1.2, 0.36);
    shape(new T.BoxGeometry(0.065, 0.29, 0.07), trim, 0.22, 1.53, 0.24);
  }
  for (const child of limbs) flattenStatic(child);
  flattenStatic(g);
  if (id < 6) g.add(faceSurface(id));
  g.scale.setScalar(0.91 + (id % 7) * 0.035);
  g.scale.x *= 0.88 + (id % 4) * 0.09;
  return { g, limbs };
}
export class World {
  renderer: T.WebGLRenderer;
  scene = new T.Scene();
  exterior = new T.Group();
  room = new T.Group();
  camera = new T.PerspectiveCamera(64, 1, 0.08, 280);
  mats: Record<string, T.Material>;
  floorTex: T.Texture;
  sky = skyDome();
  cart = new T.Group();
  awning = new T.Group();
  dog = new T.Group();
  stool = new T.Group();
  boat = new T.Group();
  actors: ReturnType<typeof person>[] = [];
  wheel = new T.Group();
  rain: T.LineSegments;
  sun: T.DirectionalLight;
  last = "";
  lastResident = "";
  state: State;
  frame = 0;
  distance = 0;
  move = { x: 0, z: 0 };
  keys = new Set<string>();
  paused = true;
  motion = true;
  quality = 1;
  sensitivity = 1;
  onPlace: () => void = () => {};
  onStep: () => void = () => {};
  disposing = false;
  indoor = "";
  walkPhase = 0;
  private windowView = new T.WebGLRenderTarget(240, 192);
  private windowMaterial = new T.MeshBasicMaterial({
    map: this.windowView.texture,
  });
  private tunnelRoom = new T.Group();
  private roomAssets: T.Group | null = null;
  private ro: ResizeObserver | null = null;
  constructor(
    public host: HTMLElement,
    s: State,
  ) {
    this.state = s;
    seed = 3149;
    this.renderer = new T.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.outputColorSpace = T.SRGBColorSpace;
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = T.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
    host.append(this.renderer.domElement);
    this.renderer.domElement.setAttribute("aria-label", "Veynholm");
    const rtex = painted("roof"),
      ctex = painted("stone");
    this.floorTex = texture("/art/material-3.webp");
    this.mats = {
      plain: new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.91,
        side: T.DoubleSide,
      }),
      roof: new T.MeshStandardMaterial({
        map: texture("/art/material-2.webp"),
        vertexColors: true,
        roughness: 0.78,
      }),
      ground: new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.85,
      }),
      light: new T.MeshStandardMaterial({
        vertexColors: true,
        emissive: 0xd2913b,
        emissiveIntensity: 0.42,
      }),
    };
    this.mats.wood = new T.MeshStandardMaterial({
      map: texture("/art/material-1.webp"),
      vertexColors: true,
      roughness: 0.87,
    });
    this.mats.plaster = new T.MeshStandardMaterial({
      map: texture("/art/material-0.webp"),
      vertexColors: true,
      roughness: 0.96,
      side: T.DoubleSide,
    });
    this.mats.foliage = new T.MeshStandardMaterial({
      map: leafSpray(),
      vertexColors: true,
      side: T.DoubleSide,
      alphaTest: 0.39,
      roughness: 0.96,
    });
    this.scene.add(this.sky.g);
    this.scene.background = new T.Color(0xd0aa85);
    this.scene.fog = new T.FogExp2(0xc3ac91, 0.0085);
    this.scene.add(new T.HemisphereLight(0xffe6c6, 0x718480, 1.75));
    this.sun = new T.DirectionalLight(0xffcf90, 2.25);
    this.sun.position.set(-75, 47, -48);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, {
      left: -95,
      right: 95,
      top: 98,
      bottom: -99,
      near: 0.5,
      far: 260,
    });
    this.sun.shadow.normalBias = 0.065;
    this.sun.shadow.bias = -0.00015;
    this.scene.add(this.sun, this.exterior, this.room);
    this.makeTown();
    const cellar = new Kit(this.mats);
    cellar.box(0, -0.12, 0, 3.8, 0.24, 22, stone);
    cellar.box(0, 3.24, 0, 4, 0.34, 22, trim);
    for (const sign of [-1, 1]) {
      cellar.box(sign * 1.95, 1.56, 0, 0.26, 3.2, 22, stone);
      cellar.box(0, 1.52, sign * 10.8, 3.85, 3.1, 0.2, stone);
      for (let z = -9; z < 10; z += 3) {
        cellar.box(sign * 1.73, 1.49, z, 0.24, 3, 0.26, oak);
        cellar.beam([sign * 1.74, 2.4, z], [sign * 0.97, 3.1, z], 0.18, oak);
        if (sign === 1) cellar.box(0, 3.05, z, 3.55, 0.23, 0.26, trim);
      }
    }
    for (const sign of [-1, 1]) {
      for (let j = 0; j < 4; j++)
        cellar.box(
          0,
          0.1 + j * 0.105,
          sign * (8.7 + j * 0.44),
          1.85,
          0.2 + j * 0.21,
          0.48,
          stone,
        );
      cellar.box(0, 1.35, sign * 10.62, 1.78, 2.55, 0.15, oak);
      lantern(cellar, -1.69, 2.06, sign * 6.4);
    }
    barrel(cellar, 1.2, 2.45);
    barrel(cellar, 1.15, 3.52);
    this.tunnelRoom.add(cellar.done());
    this.scene.add(this.tunnelRoom);
    this.tunnelRoom.visible = false;
    const pts = new Float32Array(360 * 6);
    for (let i = 0; i < pts.length; i += 6) {
      let x = (rnd() - 0.5) * 38,
        y = rnd() * 19,
        z = (rnd() - 0.5) * 38;
      pts.set([x, y, z, x - 0.045, y + 0.43, z], i);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(pts, 3));
    this.rain = new T.LineSegments(
      geo,
      new T.LineBasicMaterial({
        color: 0xe9ded2,
        transparent: true,
        opacity: 0.26,
        depthWrite: false,
      }),
    );
    this.scene.add(this.rain);
    this.actors = cast.map((c) => person(c.id));
    this.actors.forEach((a) => {
      const sh = new T.Mesh(
        new T.PlaneGeometry(1.05, 1.1),
        new T.MeshBasicMaterial({
          map: contactShadow(),
          transparent: true,
          depthWrite: false,
        }),
      );
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.038;
      a.g.add(sh);
      this.scene.add(a.g);
    });
    this.resize();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(host);
    this.renderer.domElement.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.disposing = true;
    });
    this.renderer.domElement.addEventListener("webglcontextrestored", () => {
      this.disposing = false;
      this.draw(0);
    });
    this.sync(true);
    this.draw(0);
  }
  resize() {
    const w = this.host.clientWidth || innerWidth,
      h = this.host.clientHeight || innerHeight;
    this.renderer.shadowMap.enabled = this.quality !== 0;
    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, this.quality === 0 ? 0.68 : 1.4),
    );
    this.renderer.setSize(w, h, false);
    this.camera.far = this.quality === 0 ? 135 : 280;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
  makeTown() {
    const k = new Kit(this.mats, true);
    this.exterior.add(k.group);
    const tex = this.floorTex.clone();
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(82, 92);
    const ground = new T.Mesh(
      new T.PlaneGeometry(185, 210),
      new T.MeshStandardMaterial({
        color: 0xc2bdb0,
        map: tex,
        roughness: 0.72,
      }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.exterior.add(ground);
    const shmat = new T.MeshBasicMaterial({
      map: contactShadow(),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    for (const b of sites) {
      const shadow = new T.Mesh(new T.PlaneGeometry(19, 22), shmat);
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(b.x + 0.6, 0.029, b.z + 1);
      this.exterior.add(shadow);
    }
    for (let i = 0; i < 17; i++) {
      const xx = -140 + i * 18,
        h = 6 + rnd() * 16;
      const hill = new T.IcosahedronGeometry(1, 2);
      hill.scale(27, h, 17);
      k.add(hill, xx, 0, -103 - rnd() * 19, 0x819080);
    }
    for (const s of sites) building(k, s, sites.indexOf(s));
    for (let i = 0; i < 26; i++) {
      let x = i % 2 ? -72 : 70,
        z = -78 + Math.floor(i / 2) * 13;
      building(
        k,
        { ...sites[i % 18], x, z, id: "outer", door: x < 0 ? 1 : -1 },
        i,
      );
    }
    for (let i = 0; i < 15; i++) {
      const x = -87 + i * 12;
      k.box(x, 3, -90, 12, 6, 2.5, stone);
      for (let j = 0; j < 5; j++)
        k.box(x - 5 + j * 2.4, 6.45, -90, 1.3, 1, 2.6, stone);
    }
    for (const sx of [-1, 1]) {
      k.cyl(sx * 6, 5, 75, 3, 3.7, 10, stone, 10);
      k.cyl(sx * 6, 12.5, 75, 0.05, 4, 5.5, slate, 10);
      k.box(sx * 35, 3.5, 76, 54, 7, 2.6, stone);
    }
    k.box(0, 8.2, 75, 10, 2.8, 3.4, stone);
    k.box(-35, -0.02, 0, 9, 0.07, 198, 0x315d62);
    for (let i = 0; i < 330; i++)
      k.box(
        -39 + rnd() * 8,
        0.022,
        -90 + rnd() * 180,
        0.1 + rnd() * 2,
        0.014,
        0.035,
        0x879a91,
      );
    for (const z of [-3, 44, -58]) {
      for (let i = 0; i < 22; i++)
        k.box(
          -41 + i * 0.55,
          0.26 + Math.sin((i / 21) * Math.PI) * 0.32,
          z,
          0.54,
          0.33,
          5.2,
          0x826b4c,
        );
      for (const b of [-1, 1]) {
        k.beam([-41, 1.3, z + b * 2.4], [-29, 1.3, z + b * 2.4], 0.15);
        for (let i = 0; i < 5; i++)
          k.box(-41 + i * 3, 0.84, z + b * 2.4, 0.18, 1.6, 0.18, oak);
      }
    }
    for (let i = 0; i < 6; i++) {
      const x = i < 3 ? -8 : 7,
        z = -12 + (i % 3) * 10;
      k.box(x, 0.86, z, 3.8, 0.18, 2, 0x876640);
      for (const a of [-1, 1])
        for (const b of [-1, 1])
          k.box(x + a * 1.82, 1.55, z + b * 0.88, 0.12, 3, 0.12, oak);
      for (let j = 0; j < 7; j++)
        k.box(
          x - 1.72 + j * 0.57,
          3.1,
          z,
          0.59,
          0.09,
          2.8,
          j % 2 ? 0xb6a481 : [0x786353, 0x915a40, 0x637b71][i % 3],
          0.09,
        );
      for (let j = 0; j < 8; j++)
        k.cyl(
          x - 1.45 + j * 0.42,
          1.12,
          z,
          0.13,
          0.17,
          0.28,
          [0xa37e33, 0x976642, 0x7d4838][j % 3],
          8,
        );
    }
    for (let i = 0; i < 12; i++) {
      const z = -68 + i * 11,
        x = i % 2 ? 6.2 : -6.2;
      k.beam([x, 0, z], [x, 4.2, z], 0.17);
      k.beam([x, 4, z], [x + 0.8, 4, z], 0.14);
      lantern(k, x + 0.7, 3.5, z);
    }
    for (let i = 0; i < 100; i++) {
      const x = (rnd() > 0.5 ? 1 : -1) * (55 + rnd() * 45),
        z = -93 + rnd() * 168;
      this.tree(k, x, z, 3 + rnd() * 4);
    }
    for (let i = 0; i < 23; i++) {
      const x = -31 + rnd() * 11,
        z = -82 + rnd() * 11;
      k.box(x, 0.53, z, 0.48, 0.97, 0.22, stone, 0, rnd() * 0.4);
      k.cyl(x, 1.04, z, 0.25, 0.25, 0.22, stone, 8, Math.PI / 2, Math.PI / 2);
    }
    for (const [x, z, h] of [
      [-5.8, 58, 5.1],
      [9, 52, 6],
      [-8, 31, 5.8],
      [11, 8, 4.7],
      [-19, -10, 6],
      [9, -44, 5.3],
      [-34, -70, 5.7],
      [29, 60, 4.8],
      [-18, 56, 4.3],
    ])
      this.tree(k, x, z, h);
    for (let i = 0; i < 165; i++) {
      const x = rnd() * 55 - 22,
        z = rnd() * 135 - 69;
      if (Math.abs(x) < 4 && rnd() > 0.22) continue;
      k.add(
        new T.CircleGeometry(0.039 + rnd() * 0.061, 5),
        x,
        0.022,
        z,
        [0xc08c4b, 0x82693d, 0xaf7039][i % 3],
        -Math.PI / 2,
        0,
        rnd() * 6,
      );
    }
    for (const z of [54, 33, -26]) {
      const x = -5.3;
      table(k, x, z, 1.85, 0.86);
      for (let i = 0; i < 3; i++) {
        k.cyl(x - 0.6 + i * 0.49, 1.21, z, 0.17, 0.22, 0.35, 0x986c45, 10);
      }
      barrel(k, x + 1.5, z + 0.4);
      k.box(x, 0.26, z + 1.8, 2.4, 0.51, 0.46, trim);
    }
    const cg = new Kit(this.mats);
    cg.box(0, 0.82, 0, 1.48, 0.21, 2.6, trim);
    for (const d of [-1, 1]) {
      cg.box(d * 0.78, 1.18, 0, 0.1, 0.7, 2.6, 0x896a4b);
      cg.cyl(d * 0.91, 0.59, 0.22, 0.57, 0.57, 0.14, trim, 15, Math.PI / 2);
      cg.cyl(d * 1.01, 0.59, 0.22, 0.4, 0.4, 0.055, 0x8e7960, 12, Math.PI / 2);
      cg.beam([d * 0.53, 0.72, -1], [d * 0.63, 0.9, -3], 0.13);
    }
    barrel(cg, 0, 0.55, 1);
    cg.box(0, 1.12, -0.55, 1, 0.42, 0.9, 0xa38c69);
    this.cart.add(cg.done());
    this.exterior.add(this.cart);
    const ak = new Kit(this.mats);
    const measured = views[0];
    ak.box(
      0,
      (measured.top + measured.bottom) / 2,
      0,
      3.8,
      measured.top - measured.bottom,
      0.045,
      0x977659,
    );
    for (let j = 0; j < 7; j++)
      ak.box(
        -1.72 + j * 0.57,
        2.7,
        0,
        0.58,
        0.055,
        2.6,
        j % 2 ? 0xa35e45 : 0xc7ab83,
        0.17,
      );
    ak.beam([-1.9, 0, -1.1], [-1.9, 2.95, -1.1], 0.1);
    ak.beam([1.9, 0, -1.1], [1.9, 2.95, -1.1], 0.1);
    this.awning.add(ak.done());
    this.awning.position.set(views[0].x, 0, views[0].z);
    this.exterior.add(this.awning);
    k.box(1.4, 0.57, -7.2, 3.8, 0.18, 0.7, oak);
    for (const a of [-1, 1])
      k.box(1.4 + a * 1.4, 0.3, -7.2, 0.22, 0.6, 0.6, oak);
    k.cyl(3.9, 0.35, -6.8, 0.51, 0.39, 0.66, 0x815b3b, 12);
    const sk = new Kit(this.mats);
    sk.box(0, 0.7, 0, 0.72, 0.15, 0.68, 0x84603f);
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        sk.beam([a * 0.32, 0.02, b * 0.3], [a * 0.25, 0.69, b * 0.24], 0.1);
    this.stool.add(sk.done());
    this.stool.position.set(-11.8, 0, 21);
    this.exterior.add(this.stool);
    const bk = new Kit(this.mats);
    bk.cyl(0, 0.1, 0, 0.22, 0.13, 0.12, 0xa17c4d, 3);
    bk.beam([0, 0.14, 0], [0, 0.44, 0], 0.022);
    this.boat.add(bk.done());
    this.exterior.add(this.boat);
    const dk = new Kit(this.mats);
    const dg = new T.IcosahedronGeometry(0.28, 1);
    dg.scale(0.69, 0.86, 1.55);
    dk.add(dg, 0, 0.44, 0, 0x87644b);
    dk.add(new T.IcosahedronGeometry(0.19, 1), 0, 0.68, 0.34, 0x98704e);
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        dk.beam(
          [a * 0.11, 0.05, b * 0.21],
          [a * 0.13, 0.43, b * 0.21],
          0.08,
          0x70533b,
        );
    dk.beam([0, 0.46, -0.36], [0, 0.7, -0.58], 0.065, 0x70533b);
    this.dog.add(dk.done());
    this.exterior.add(this.dog);
    const wk = new Kit(this.mats);
    for (const xx of [-0.54, 0.54]) {
      for (let a = 0; a < 20; a++) {
        const t = (a * Math.PI) / 10,
          next = ((a + 1) * Math.PI) / 10;
        wk.beam(
          [xx, 2.6 * Math.cos(t), 2.6 * Math.sin(t)],
          [xx, 2.6 * Math.cos(next), 2.6 * Math.sin(next)],
          0.19,
        );
        if (a % 2 === 0)
          wk.beam([xx, 0, 0], [xx, 2.6 * Math.cos(t), 2.6 * Math.sin(t)], 0.13);
        if (xx > 0)
          wk.box(
            0,
            2.65 * Math.cos(t),
            2.65 * Math.sin(t),
            1.5,
            0.42,
            0.18,
            0x705238,
            t,
          );
      }
    }
    this.wheel.add(wk.done());
    this.wheel.position.set(-41.4, 2.6, -7.2);
    this.exterior.add(this.wheel);
    k.done();
  }
  tree(k: Kit, x: number, z: number, h: number) {
    const far = Math.abs(x) > 43;
    k.cyl(x, h * 0.34, z, 0.08, h * 0.046, h * 0.68, 0x665342, 7);
    for (let i = 0; i < (far ? 5 : 12); i++) {
      const angle = i * 2.39,
        dist = h * (0.12 + rnd() * 0.23),
        xx = x + Math.cos(angle) * dist,
        zz = z + Math.sin(angle) * dist,
        yy = h * (0.57 + rnd() * 0.35);
      k.beam([x, h * 0.36, z], [xx, yy, zz], far ? 0.09 : 0.12, 0x665342);
      for (let j = 0; j < (far ? 3 : 7); j++) {
        const size = h * (0.3 + rnd() * 0.23);
        k.add(
          new T.PlaneGeometry(size, size),
          xx + (rnd() - 0.5) * 0.8,
          yy + h * 0.035 + (rnd() - 0.5) * 0.7,
          zz + (rnd() - 0.5) * 0.8,
          0xf5ebca,
          (rnd() - 0.5) * 1.8,
          rnd() * Math.PI,
          (rnd() - 0.5) * 0.7,
          "foliage",
        );
      }
    }
  }
  makeRoom(s: Site) {
    if (this.roomAssets) {
      this.room.remove(this.roomAssets);
      this.roomAssets.traverse((o) => {
        if (o instanceof T.Mesh) o.geometry.dispose();
      });
    }
    const k = new Kit(this.mats),
      w = 5,
      d = 5;
    for (let i = 0; i < 15; i++)
      k.box(-4.75 + i * 0.68, -0.08, 0, 0.66, 0.15, 10, 0x896a4b);
    for (const n of [-1, 1]) {
      k.box(n * w, 2.2, 0, 0.25, 4.4, 10, s.colour);
      k.box(0, 2.2, n * d, 10, 4.4, 0.25, s.colour);
      for (let i = -4; i <= 4; i += 2) {
        k.box(n * 4.82, 2.2, i, 0.24, 4.4, 0.18, trim);
        k.box(i, 2.2, n * 4.82, 0.18, 4.4, 0.24, trim);
      }
    }
    k.box(0, 4.48, 0, 10, 0.2, 10, oak);
    for (let i = -4; i <= 4; i += 2) k.box(i, 4.25, 0, 0.27, 0.31, 10, oak);
    table(k, 0, -2.6, 3.5, 1.4);
    table(k, 2.9, 0.8, 1.7, 0.8);
    k.box(0, 2.4, -4.8, 2.2, 2, 0.1, 0xbdb6a0, 0, 0, 0, "light");
    for (const xx of [-1, 0, 1]) k.box(xx, 2.4, -4.7, 0.12, 2.1, 0.12, trim);
    k.box(0, 2.4, -4.69, 2.15, 0.12, 0.1, trim);
    k.box(-3.1, 0.55, -1, 1.7, 0.16, 0.58, trim);
    k.box(-3.1, 0.27, -1, 0.85, 0.53, 0.35, oak);
    lantern(k, -1.5, 1.55, -2.7);
    barrel(k, 3.8, 3.5);
    barrel(k, 3.8, 2.4);
    k.box(0, 1.43, 4.78, 1.65, 2.8, 0.17, trim);
    if (s.kind === "cloth" || s.kind === "bath") {
      k.box(-2.6, 1.77, -2.8, 0.075, 2.85, 3.1, 0xb6aa88);
      k.cyl(0.55, 1.2, -2.65, 0.43, 0.26, 0.23, 0xa59c79, 14);
    } else if (["desk", "keys", "weights"].includes(s.kind)) {
      for (let i = 0; i < 6; i++)
        k.box(
          -0.8 + i * 0.27,
          1.12 + (i % 2) * 0.04,
          -2.6,
          0.54,
          0.065,
          0.72,
          i % 2 ? 0xd4c196 : 0x8b6a45,
          0,
          i * 0.16,
        );
      k.cyl(0.96, 1.23, -2.8, 0.12, 0.15, 0.3, 0x423e31, 9);
    } else if (s.kind === "wheel" || s.kind === "barrels") {
      for (let i = 0; i < 4; i++) {
        barrel(k, -3.9, -3 + i * 1.3);
        k.cyl(0.6, 1.16, -2.5, 0.4, 0.4, 0.12, stone, 16);
      }
    } else
      for (let j = 0; j < 9; j++) {
        const h = 0.22 + (j % 3) * 0.1;
        k.cyl(
          -1.25 + j * 0.31,
          1.1 + h / 2,
          -2.55,
          0.105,
          0.17,
          h,
          [0x80613b, 0x9c7048, 0x536e62][j % 3],
          9,
        );
      }
    if (s.kind === "oven") {
      k.add(
        new T.SphereGeometry(1.15, 14, 9, 0, Math.PI * 2, 0, Math.PI / 2),
        -2.55,
        1.08,
        -3.3,
        0x96714d,
      );
      k.box(-2.55, 0.61, -3.3, 2.45, 1.2, 2.3, stone);
      k.box(-2.55, 0.89, -2.14, 0.95, 0.61, 0.09, 0x594332);
      for (let j = 0; j < 4; j++) {
        const loaf = new T.IcosahedronGeometry(0.26, 1);
        loaf.scale(1.19, 0.71, 0.9);
        k.add(loaf, -0.9 + j * 0.63, 1.25, -2.5, 0xb18449);
      }
    }
    if (s.kind === "bell") {
      k.cyl(-2.8, 2.23, -2, 0.2, 0.65, 0.75, 0x95814f, 14);
      k.box(-2.8, 2.85, -2, 2.1, 0.2, 0.24, oak);
      for (const a of [-1, 1])
        k.box(-2.8 + a * 0.86, 1.36, -2, 0.2, 2.72, 0.2, oak);
      k.cyl(-1.6, 2.1, -2, 0.03, 0.03, 2.35, 0x8e714d, 7);
    }
    if (s.kind === "jars") {
      for (let level = 0; level < 3; level++) {
        k.box(3.9, 1.3 + level * 0.76, -2, 1.4, 0.12, 4.1, oak);
        for (let j = 0; j < 6; j++) {
          k.cyl(
            3.73,
            1.59 + level * 0.76,
            -3.45 + j * 0.54,
            0.125,
            0.195,
            0.45,
            [0x777e56, 0x977744, 0x75634d][(j + level) % 3],
            10,
          );
          k.cyl(
            3.73,
            1.84 + level * 0.76,
            -3.45 + j * 0.54,
            0.1,
            0.11,
            0.08,
            0xb19c6e,
            8,
          );
        }
      }
    }
    if (s.kind === "bath") {
      k.cyl(-2.7, 0.58, 1.2, 1.08, 0.88, 1.12, 0x896a4b, 16);
      k.cyl(-2.7, 1.15, 1.2, 0.95, 0.95, 0.02, 0x68877e, 16);
      k.box(-1.2, 1.2, 1.1, 0.09, 2.4, 3.6, 0xc3b497);
    }
    if (s.kind === "weights") {
      k.box(0, 1.94, -2.6, 0.1, 1.64, 0.1, brass);
      k.box(0, 2.65, -2.6, 2.05, 0.07, 0.07, brass);
      for (const a of [-1, 1]) {
        k.beam(
          [a * 0.94, 2.65, -2.6],
          [a * 0.94 - 0.29, 1.82, -2.6],
          0.027,
          brass,
        );
        k.beam(
          [a * 0.94, 2.65, -2.6],
          [a * 0.94 + 0.29, 1.82, -2.6],
          0.027,
          brass,
        );
        k.cyl(a * 0.94, 1.8, -2.6, 0.33, 0.13, 0.09, brass, 12);
      }
    }
    if (s.kind === "keys") {
      for (let j = 0; j < 7; j++) {
        const geo = new T.TorusGeometry(0.09, 0.025, 5, 10);
        k.add(geo, -1.7 + j * 0.44, 2.05, -4.76, brass);
        k.box(-1.7 + j * 0.44, 1.88, -4.74, 0.043, 0.19, 0.035, brass);
        k.box(-1.66 + j * 0.44, 1.8, -4.74, 0.1, 0.04, 0.034, brass);
      }
    }
    if (s.id === "weaver") {
      k.box(-2.6, 1.24, -1.6, 2.45, 0.12, 2.4, oak);
      for (let j = 0; j < 20; j++)
        k.beam(
          [-3.65 + j * 0.11, 1.39, -0.52],
          [-3.65 + j * 0.11, 2.43, -2.65],
          0.03,
          j % 3 ? 0x728a87 : 0xb39a76,
        );
      k.box(-2.6, 2.48, -2.65, 2.65, 0.17, 0.18, trim);
    }
    if (s.id === "carver" || s.id === "cooper") {
      for (let j = 0; j < 6; j++)
        k.box(
          -3.3,
          1.26,
          -3.55 + j * 0.27,
          0.17,
          2.7,
          0.13,
          0x896a4b,
          0.08,
          j * 0.09,
          0.24,
        );
      for (let j = 0; j < 4; j++)
        k.box(-0.92 + j * 0.36, 1.18, -2.7, 0.075, 0.09, 0.65, 0x7d8171);
    }
    if (s.id === "lodgings" || s.id === "widow" || s.id === "inn") {
      k.box(-3, 0.5, 1.5, 1.64, 0.8, 2.93, oak);
      k.box(-3, 1.0, 1.5, 1.6, 0.25, 2.82, 0xaf9e7f);
      k.box(-3, 1.15, 2.45, 1.45, 0.21, 0.56, 0xc5bca4);
      k.box(-3, 1.16, 0.93, 1.65, 0.12, 1.67, 0x76685a);
    }
    if (s.id === "mortuary") {
      k.box(0.3, 0.85, -0.2, 1.1, 0.15, 2.6, oak);
      const g = new T.SphereGeometry(1, 14, 9);
      g.scale(0.45, 0.27, 1.15);
      k.add(g, 0.3, 1, -0.2, 0xc0b89d);
    }
    const outsideCamera = new T.PerspectiveCamera(67, 1.25, 0.1, 180);
    outsideCamera.position.set(
      s.x,
      2.4,
      s.z - (s.id === "cathedral" ? 10 : 6.7),
    );
    outsideCamera.lookAt(s.x - 0.9, 3.8, outsideCamera.position.z - 21);
    const previous = this.renderer.getRenderTarget(),
      outsideVisible = this.exterior.visible,
      skyVisible = this.sky.g.visible;
    this.room.visible = false;
    this.exterior.visible = true;
    this.sky.g.visible = true;
    this.renderer.setRenderTarget(this.windowView);
    this.renderer.render(this.scene, outsideCamera);
    this.renderer.setRenderTarget(previous);
    this.exterior.visible = outsideVisible;
    this.sky.g.visible = skyVisible;
    this.room.visible = true;
    const window = new T.Mesh(
      new T.PlaneGeometry(2.05, 1.88),
      this.windowMaterial,
    );
    window.position.set(0, 2.4, -4.731);
    this.roomAssets = k.done();
    this.roomAssets.add(window);
    this.room.add(this.roomAssets);
    this.room.position.set(s.x, 0, s.z);
  }
  sync(force = false) {
    const s = this.state;
    const key = s.flags.tunnel ? "tunnel" : s.inside ? s.place : "outside";
    if (key !== this.last || force) {
      if (s.inside && !s.flags.tunnel) {
        const loc = sites.find((p) => p.id === s.place)!;
        this.makeRoom(loc);
        if (Math.abs(s.x - loc.x) > 4.4 || Math.abs(s.z - loc.z) > 4.4) {
          s.x = loc.x;
          s.z = loc.z + 3.4;
          s.yaw = 0;
          s.pitch = 0;
        }
      }
      this.exterior.visible = !s.inside;
      this.sky.g.visible = !s.inside;
      this.room.visible = s.inside && !s.flags.tunnel;
      this.tunnelRoom.visible = !!s.flags.tunnel;
      this.last = key;
      this.lastResident = "";
      this.renderer.shadowMap.needsUpdate = true;
    }
    const actorsKey =
      key +
      "-" +
      Math.floor(s.time / 2) +
      "-" +
      s.flags.fees +
      "-" +
      s.flags.leena;
    if (actorsKey !== this.lastResident) {
      this.lastResident = actorsKey;
      for (let id = 0; id < cast.length; id++) {
        const p = residentPlace(s, id),
          loc = site(p),
          a = this.actors[id],
          building = sites.find((b) => b.id === p);
        a.g.visible = !s.flags.tunnel && (s.inside ? p === s.place : true);
        if (!a.g.visible) continue;
        const peers = cast.filter((c) => residentPlace(s, c.id) === p),
          j = peers.findIndex((c) => c.id === id);
        if (s.inside)
          a.g.position.set(loc.x - 1.5 + j * 1.3, 0, loc.z - 0.1 - j * 0.5);
        else
          a.g.position.set(
            loc.x + (building ? building.door * 6.6 : 2.5) + j * 1.08,
            0,
            loc.z + (building ? 2.7 : -4.8) - j * 0.7,
          );
        a.g.rotation.y = building ? building.door * 1.1 : 2.6;
        if (
          !s.inside &&
          p === "market" &&
          id === 19 &&
          hour(s) >= 1047 &&
          hour(s) < 1095
        ) {
          a.g.position.set(
            s.flags.room ? 2.45 : 4.85,
            0.29,
            s.flags.room ? -7.15 : -5,
          );
          a.g.rotation.y = -0.2;
        }
        if (!s.inside && p === "market" && id === 20) {
          a.g.position.set(-6.3, 0, -10.65);
          a.g.rotation.y = 1.4;
        }
        if (!s.inside && p === "market" && id === 5)
          a.g.position.set(4.5, 0, -4.3);
      }
    }
  }
  look(dx: number, dy: number) {
    if (this.paused) return;
    this.state.yaw -= dx * 0.004 * this.sensitivity;
    this.state.pitch = T.MathUtils.clamp(
      this.state.pitch - dy * 0.003 * this.sensitivity,
      -1.13,
      1.13,
    );
  }
  allowed(x: number, z: number) {
    if (this.state.flags.tunnel)
      return Math.abs(x) < 1.52 && Math.abs(z) < 10.3;
    if (this.state.inside) {
      const b = site(this.state.place);
      return Math.abs(x - b.x) < 4.45 && Math.abs(z - b.z) < 4.45;
    }
    if (Math.abs(x) > 64 || z > 72 || z < -85) return false;
    if (
      x > -40 &&
      x < -30 &&
      [-3, 44, -58].every((b) => Math.abs(z - b) > 2.35)
    )
      return false;
    return !sites.some(
      (s) =>
        Math.abs(s.x - x) < 4.98 &&
        Math.abs(s.z - z) <
          (s.id === "cathedral" ? 9.5 : 5.6 + (sites.indexOf(s) % 3) / 2),
    );
  }
  draw(dt: number) {
    if (this.disposing) return;
    const s = this.state;
    this.sync();
    const t = s.time * 0.17,
      h = hour(s),
      rain = s.weather === "rain";
    this.sky.g.visible = !s.inside && this.quality !== 0;
    this.sky.g.position.set(s.x, 0, s.z);
    this.sky.uniforms.time.value = s.time;
    this.sky.uniforms.zenith.value.set(
      h > 1140 || h < 380 ? 0x243b4a : rain ? 0x718189 : 0x81a8bc,
    );
    this.sky.uniforms.haze.value.set(h > 1140 || h < 380 ? 0x384e58 : 0xc7b598);
    this.cart.position.set(h >= 1095 ? -11.6 : 4.9, 0, h >= 1095 ? 39 : -5);
    this.cart.rotation.y = h >= 1095 ? 0.6 : 0.18;
    this.awning.rotation.x =
      rain && h >= 1059 && h < 1095 && !s.flags.pole ? 0.12 : 0;
    this.dog.position.set(h >= 1059 ? 4.8 : -4, 0, h >= 1059 ? -6.5 : 5.4);
    this.dog.rotation.y = h >= 1059 ? -0.8 : 1;
    this.stool.rotation.z = Math.floor(s.time / 1440) === 0 ? -0.08 : 0;
    this.boat.visible = Math.floor(s.time / 1440) > 0;
    this.boat.position.set(
      Math.floor(s.time / 1440) > 1 ? -34 : -11.5,
      0.04,
      Math.floor(s.time / 1440) > 1 ? 18 : 21.3,
    );
    let mx =
        this.move.x +
        (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) -
        (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0),
      mz =
        this.move.z +
        (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) -
        (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0);
    if (!this.paused && !s.chair && (mx || mz)) {
      const l = Math.max(1, Math.hypot(mx, mz)),
        d = (dt * 2.05) / l,
        dx = (Math.cos(s.yaw) * mx - Math.sin(s.yaw) * mz) * d,
        dz = (-Math.sin(s.yaw) * mx - Math.cos(s.yaw) * mz) * d;
      if (this.allowed(s.x + dx, s.z)) s.x += dx;
      if (this.allowed(s.x, s.z + dz)) s.z += dz;
      this.distance += d;
      if (this.distance > 0.95) {
        this.distance = 0;
        this.onStep();
      }
      if (!s.inside) {
        const near = this.nearest();
        if (near !== s.place) {
          s.place = near;
          if (!s.visited.includes(near)) s.visited.push(near);
          this.onPlace();
        }
      }
    }
    this.camera.position.set(s.x, s.chair ? 1.12 : 1.68, s.z);
    this.camera.rotation.order = "YXZ";
    this.camera.rotation.set(s.pitch, s.yaw, 0, "YXZ");
    this.wheel.rotation.x = hour(s) < 1090 ? t * 3.1 : t * 0.65;
    this.rain.visible =
      !s.inside && s.weather === "rain" && this.quality !== 0 && this.motion;
    if (this.rain.visible)
      this.rain.position.set(s.x, 4 - ((s.time * 15) % 8), s.z);
    this.actors.forEach((a, i) => {
      if (!a.g.visible) return;
      const walking = !s.inside ? journey(s, i) : null;
      if (walking) {
        a.g.position.set(walking.x, 0, walking.z);
        a.g.rotation.y = walking.yaw;
        if (this.motion) {
          a.limbs[1].rotation.x = 0.47 * Math.sin(t * 90 + i);
          a.limbs[3].rotation.x = -a.limbs[1].rotation.x;
        }
      } else {
        a.limbs[1].rotation.x = 0;
        a.limbs[3].rotation.x = 0;
      }
      const close = a.g.position.distanceTo(this.camera.position) < 4;
      if (close)
        a.g.rotation.y = Math.atan2(s.x - a.g.position.x, s.z - a.g.position.z);
      if (this.motion)
        a.limbs[0].rotation.x = -0.42 + 0.32 * Math.sin(t * 5 + i);
      if (this.motion)
        a.limbs[2].rotation.z = 0.15 + 0.11 * Math.cos(t * 2 + i);
    });
    const night = hour(s) > 1140 || hour(s) < 390;
    this.sun.intensity = s.inside ? 0.66 : night ? 0.24 : 2.25;
    (this.scene.background as T.Color).set(
      s.inside
        ? 0x695846
        : night
          ? 0x344953
          : s.weather === "rain"
            ? 0xbcae97
            : 0xd7b590,
    );
    (this.scene.fog as T.FogExp2).color.copy(this.scene.background as T.Color);
    this.renderer.render(this.scene, this.camera);
  }
  sketch() {
    this.draw(0);
    const c = document.createElement("canvas");
    c.width = 300;
    c.height = 160;
    const ctx = c.getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(this.renderer.domElement, 0, 0, c.width, c.height);
    const frame = ctx.getImageData(0, 0, c.width, c.height),
      p = frame.data,
      lum = new Float32Array(c.width * c.height);
    for (let n = 0; n < lum.length; n++)
      lum[n] = 0.28 * p[n * 4] + 0.55 * p[n * 4 + 1] + 0.17 * p[n * 4 + 2];
    for (let y = 0; y < c.height; y++)
      for (let x = 0; x < c.width; x++) {
        const i = y * c.width + x,
          edge =
            Math.abs(lum[i] - lum[Math.max(0, i - 1)]) +
            Math.abs(lum[i] - lum[Math.max(0, i - c.width)]);
        const ink = Math.min(
          1,
          edge / 65 + (lum[i] < 115 && (x + y) % 6 === 0 ? 0.34 : 0),
        );
        p[i * 4] = 229 - 136 * ink;
        p[i * 4 + 1] = 211 - 135 * ink;
        p[i * 4 + 2] = 170 - 115 * ink;
      }
    ctx.putImageData(frame, 0, 0);
    return c.toDataURL("image/webp", 0.68);
  }
  frameResident(id: number) {
    this.sync();
    const actor = this.actors[id];
    if (!actor?.g.visible) return;
    const close = this.camera.clone(),
      pos = actor.g.position,
      portrait = this.host.clientWidth < 700,
      scale = actor.g.scale.y;
    close.fov = portrait ? 54 : 49;
    close.aspect = this.camera.aspect;
    close.position.set(
      pos.x + 0.26,
      1.57 * scale,
      pos.z + (portrait ? 2.16 : 2.43),
    );
    actor.g.rotation.y = Math.atan2(
      close.position.x - pos.x,
      close.position.z - pos.z,
    );
    close.lookAt(
      pos.x + (portrait ? 0 : 0.65),
      pos.y + (portrait ? 1.13 : 1.41) * scale,
      pos.z,
    );
    close.updateProjectionMatrix();
    this.renderer.render(this.scene, close);
  }
  dispose() {
    this.disposing = true;
    this.ro?.disconnect();
    this.windowView.dispose();
    this.windowMaterial.dispose();
    const geos = new Set<T.BufferGeometry>(),
      mats = new Set<T.Material>(),
      textures = new Set<T.Texture>();
    this.scene.traverse((o) => {
      if (o instanceof T.Mesh || o instanceof T.LineSegments) {
        geos.add(o.geometry);
        for (const mat of Array.isArray(o.material)
          ? o.material
          : [o.material]) {
          mats.add(mat);
          for (const value of Object.values(mat))
            if (value instanceof T.Texture) textures.add(value);
        }
      }
    });
    for (const g of geos) g.dispose();
    for (const m of mats) m.dispose();
    for (const t of textures) t.dispose();
    this.sun.shadow.map?.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
  nearest() {
    let best = "market",
      dist = Infinity;
    for (const p of town) {
      const x = p.x + ("door" in p ? (p.door as number) * 5.5 : 0),
        d = Math.hypot(this.state.x - x, this.state.z - p.z);
      if (d < dist) {
        dist = d;
        best = p.id;
      }
    }
    return best;
  }
  doorRange() {
    const p = sites.find((x) => x.id === this.state.place);
    return (
      !!p &&
      Math.hypot(this.state.x - (p.x + p.door * 5.7), this.state.z - p.z) < 4.6
    );
  }
}
