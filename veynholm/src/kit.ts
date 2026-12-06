import * as T from "three";
import { planarUV } from "./environment.ts";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export const brick = [0x92513c, 0x904630, 0x803f30, 0x9e573d, 0x6a4438],
  oak = 0x49382d,
  trim = 0x583f30,
  slate = 0x49585a,
  stone = 0x928675,
  brass = 0xc39c56;
let seed = 3149;
export function reseed(v = 3149) {
  seed = v;
}
export function rnd() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
export function painted(mode: string) {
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
/** Texture scale (metres per repeat) for planar-mapped material types. */
/** Size of a batching cell in spatial mode, in metres. */
const cell = 48;
const uvScale: Record<string, number> = {
  wood: 1.45,
  roof: 3.1,
  plaster: 4.7,
  stone: 2.6,
  slate: 2.2,
  floor: 2,
  flags: 3.2,
};
export class Kit {
  group = new T.Group();
  batches = new Map<string, T.BufferGeometry[]>();
  /** Lantern glass centres added to this kit, in the kit's coordinates. */
  lanterns: [number, number, number][] = [];
  mats: Record<string, T.Material>;
  constructor(
    mats: Record<string, T.Material>,
    public spatial = false,
    public single = false,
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
    if (type === "plain" && c === stone && this.mats.stone) type = "stone";
    if (
      type === "plain" &&
      [0xc39b70, 0xb5805f, 0xcac0a0, 0x92725e, 0xb8a886, stone].includes(c)
    )
      type = "plaster";
    if (!this.mats[type] && !this.single)
      type = type === "stone" ? "plaster" : type === "slate" ? "roof" : "plain";
    if (uvScale[type]) planarUV(g, uvScale[type]);
    let col = new T.Color(c);
    if (type === "roof") col.lerp(new T.Color(0xffffff), 0.7);
    if (type === "slate") col.lerp(new T.Color(0x8c9496), 0.5);
    if (type === "wood") col.lerp(new T.Color(0xffffff), 0.59);
    if (type === "plaster") col.lerp(new T.Color(0xffffff), 0.27);
    if (type === "stone") col.lerp(new T.Color(0xffffff), 0.35);
    if (type === "floor") col.lerp(new T.Color(0xffffff), 0.4);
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
    const kind = this.single ? "plain" : type,
      key = this.spatial
        ? kind + ":" + Math.floor(x / cell) + ":" + Math.floor(z / cell)
        : kind;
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
      m.castShadow = t !== "ground" && t !== "sign";
      m.receiveShadow = true;
      this.group.add(m);
    }
    this.batches.clear();
    return this.group;
  }
}
export function gable(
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
export function windowKit(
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
export function barrel(k: Kit, x: number, z: number, y = 0) {
  k.cyl(x, y + 0.58, z, 0.43, 0.48, 1.05, 0x815b3b, 11);
  for (const h of [0.22, 0.88])
    k.cyl(x, y + h, z, 0.485, 0.485, 0.07, 0x414240, 11);
}
export function table(k: Kit, x: number, z: number, w = 2, d = 1) {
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
export function lantern(k: Kit, x: number, y: number, z: number) {
  k.lanterns.push([x, y, z]);
  k.box(x, y + 0.4, z, 0.51, 0.12, 0.48, 0x3f3c33);
  k.box(x, y, z, 0.34, 0.65, 0.34, 0xffcb71, 0, 0, 0, "light");
  k.box(x, y - 0.36, z, 0.45, 0.12, 0.46, oak);
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      k.box(x + a * 0.17, y, z + b * 0.17, 0.045, 0.69, 0.045, oak);
}
export function sign(k: Kit, x: number, y: number, z: number, i: number) {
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
