/**
 * Resident figures: one rigged, skinned body per resident with a painted
 * face, built in code from the look table in looks.ts.
 *
 * Bones (bind pose, figure faces +z, +x is the figure's left):
 * hips, chest, head, upper/fore arm left and right, thigh/shin left and right.
 */
import * as T from "three";
import {
  hairShell,
  styleShape,
  hairCurtain,
  sideLock,
  bunGeometry,
  braidPieces,
  hairTexture,
} from "./hair.ts";
import { looks, cloth, type Look, type Prop, type Work } from "./looks.ts";
import {
  paintFace,
  faceArt,
  paintFaceArt,
  FACE_W,
  FACE_H,
  FACE_LON,
  FACE_TOP,
  FACE_BOTTOM,
  type Eyes,
  type Mouth,
} from "./faces.ts";
import type { Pose } from "./stands.ts";
import { loft, refine, thin as thinRows, joints, torsoSections, armSections, legSections, type Section } from "./anatomy.ts";
import type { Lod } from "./lod.ts";

const HIPS = 0,
  CHEST = 1,
  HEAD = 2,
  UL = 3,
  FL = 4,
  UR = 5,
  FR = 6,
  TL = 7,
  SL = 8,
  TR = 9,
  SR = 10;
const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};
/** Head size, centre height and neck base, shared by the whole cast. */
const HR = 0.126,
  HEAD_Y = 1.63,
  NECK_Y = 1.455,
  HS = V(0.86, 1.13, 0.96);

type Weights = (p: T.Vector3) => [number[], number[]];
const rigid =
  (b: number): Weights =>
  () => [[b], [1]];
/** Blend between two bones by height (lo bone below y0, hi bone above y1). */
const byHeight =
  (lo: number, hi: number, y0: number, y1: number): Weights =>
  (p) => {
    const a = smooth((p.y - y0) / (y1 - y0));
    return [
      [lo, hi],
      [1 - a, a],
    ];
  };

/** Collects coloured, skinned parts and merges them into one geometry. */
class Builder {
  pos: number[] = [];
  uvs: number[] = [];
  nor: number[] = [];
  col: number[] = [];
  idx: number[] = [];
  si: number[] = [];
  sw: number[] = [];
  private seed: number;
  /** Hair goes into its own mesh with the painted strand texture. */
  hair?: Builder;
  dust: boolean;
  /** Detail level being built (0 finest .. 3 coarsest). */
  lod: Lod = 1;
  constructor(seed: number, dust = false) {
    this.seed = seed;
    this.dust = dust;
  }
  rnd() {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }
  add(
    geo: T.BufferGeometry,
    colour: number,
    w: Weights,
    opts: { m?: T.Matrix4; dust?: boolean; flat?: number; folds?: number; uv?: boolean } = {},
  ) {
    if (opts.m) geo.applyMatrix4(opts.m);
    // The farthest level leaves out anything smaller than a hand: it would
    // cover less than a pixel.
    if (this.lod === 3) {
      geo.computeBoundingBox();
      const size = geo.boundingBox!.getSize(new T.Vector3());
      if (Math.max(size.x, size.y, size.z) < 0.07) {
        geo.dispose();
        return;
      }
    }
    const ownUv = opts.uv ? geo.getAttribute("uv") : undefined;
    const p = geo.getAttribute("position"),
      n = geo.getAttribute("normal"),
      base = this.pos.length / 3,
      c = new T.Color(colour),
      v = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      this.pos.push(v.x, v.y, v.z);
      // Cylindrical UV for the shared brush-stroke cloth texture.
      if (ownUv) this.uvs.push(ownUv.getX(i), ownUv.getY(i));
      else this.uvs.push(Math.atan2(v.x, v.z) * 0.32, v.y * 1.25);
      this.nor.push(n.getX(i), n.getY(i), n.getZ(i));
      // Painterly modelling: darker low down, lighter on the shoulders,
      // plus a slight per-vertex brush variation.
      // Painterly layering: darker and cooler low down, warmer towards the
      // shoulders, soft vertical folds on skirts and capes.
      const up = clamp01((v.y - 0.05) / 1.45),
        k =
          (opts.flat ?? 0.7 + 0.36 * up) *
          (1 + 0.03 * Math.sin(v.x * 41 + v.y * 23 + v.z * 37)),
        fold = opts.folds
          ? 1 -
            opts.folds *
              (0.5 + 0.5 * Math.cos(Math.atan2(v.x, v.z) * 7 + 0.6 + v.y * 2))
          : 1,
        warm = opts.flat === undefined ? up - 0.5 : 0;
      let r = c.r * k * fold * (1 + 0.07 * warm),
        g = c.g * k * fold,
        b = c.b * k * fold * (1 - 0.09 * warm);
      if ((opts.dust ?? this.dust) && this.rnd() < 0.12) {
        r = r * 0.8 + 0.16;
        g = g * 0.8 + 0.15;
        b = b * 0.8 + 0.13;
      }
      this.col.push(r, g, b);
      // Keep the four strongest influences and renormalise.
      const [bi, bw] = w(v),
        order = bw
          .map((x, j) => [x, bi[j]])
          .sort((a, b) => b[0] - a[0])
          .slice(0, 4),
        sum = order.reduce((t, o) => t + o[0], 0) || 1;
      for (let j = 0; j < 4; j++) {
        this.si.push(order[j]?.[1] ?? 0);
        this.sw.push((order[j]?.[0] ?? 0) / sum);
      }
    }
    if (geo.index) for (const i of geo.index.array) this.idx.push(base + i);
    else for (let i = 0; i < p.count; i++) this.idx.push(base + i);
    geo.dispose();
  }
  build() {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(this.uvs, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(this.col, 3));
    g.setAttribute("skinIndex", new T.Uint16BufferAttribute(this.si, 4));
    g.setAttribute("skinWeight", new T.Float32BufferAttribute(this.sw, 4));
    g.setIndex(this.idx);
    return g;
  }
  get triangles() {
    return this.idx.length / 3;
  }
}

/** Cylinder from a to b. */
function tube(a: T.Vector3, b: T.Vector3, r1: number, r2: number, seg: number) {
  const len = a.distanceTo(b),
    g = new T.CylinderGeometry(r2, r1, len, seg, 1, true);
  const dir = b.clone().sub(a).normalize(),
    q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), dir);
  g.applyMatrix4(
    new T.Matrix4().compose(
      a.clone().add(b).multiplyScalar(0.5),
      q,
      V(1, 1, 1),
    ),
  );
  return g;
}
/**
 * A cloth strip through the points, `w` wide across `across` (default: the
 * figure's left-right), with `sub` steps between points. Ends slightly
 * wider, as cut cloth falls.
 */
function ribbon(
  pts: T.Vector3[],
  w: number,
  sub = 4,
  across = V(0, 0, 1),
  folds = 0,
  depth = 0,
) {
  const curve = new T.CatmullRomCurve3(pts),
    n = (pts.length - 1) * Math.max(1, sub),
    m = folds ? folds * 4 : 1,
    pos: number[] = [],
    idx: number[] = [],
    tan = new T.Vector3(),
    side = new T.Vector3(),
    nor = new T.Vector3();
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      p = curve.getPoint(t);
    curve.getTangent(t, tan);
    side.crossVectors(tan, across).normalize();
    nor.crossVectors(side, tan).normalize();
    const half = (w * (0.9 + 0.15 * t)) / 2;
    for (let k = 0; k <= m; k++) {
      const u = k / m,
        // Folds deepen as the cloth falls away from where it is held.
        d = folds ? depth * Math.sin(u * folds * Math.PI * 2 + t * 1.3) * (0.3 + 0.7 * t) : 0;
      pos.push(
        p.x + side.x * half * (2 * u - 1) + nor.x * d,
        p.y + side.y * half * (2 * u - 1) + nor.y * d,
        p.z + side.z * half * (2 * u - 1) + nor.z * d,
      );
    }
    if (i < n)
      for (let k = 0; k < m; k++) {
        const a = i * (m + 1) + k,
          b = a + m + 1;
        idx.push(a, b, a + 1, a + 1, b, b + 1);
      }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function blob(
  c: T.Vector3,
  r: T.Vector3,
  ws = 8,
  hs = 6,
  rot?: T.Euler,
): T.BufferGeometry {
  const g = new T.SphereGeometry(1, ws, hs);
  g.applyMatrix4(
    new T.Matrix4().compose(
      c,
      new T.Quaternion().setFromEuler(rot ?? new T.Euler()),
      r,
    ),
  );
  return g;
}
function box(c: T.Vector3, s: T.Vector3, rot?: T.Euler): T.BufferGeometry {
  const g = new T.BoxGeometry(s.x, s.y, s.z);
  g.applyMatrix4(
    new T.Matrix4().compose(
      c,
      new T.Quaternion().setFromEuler(rot ?? new T.Euler()),
      V(1, 1, 1),
    ),
  );
  return g;
}
function lathe(
  pts: [number, number][],
  seg: number,
  sx = 1,
  sz = 1,
  phiStart = 0,
  phiLen = Math.PI * 2,
) {
  const g = new T.LatheGeometry(
    pts.map(([r, y]) => new T.Vector2(r, y)),
    seg,
    phiStart,
    phiLen,
  );
  g.scale(sx, 1, sz);
  return g;
}
function ring(
  c: T.Vector3,
  r: number,
  tubeR: number,
  rot: T.Euler,
  seg = 12,
  arc = Math.PI * 2,
  scale = V(1, 1, 1),
) {
  const g = new T.TorusGeometry(r, tubeR, 4, seg, arc);
  g.applyMatrix4(
    new T.Matrix4().compose(c, new T.Quaternion().setFromEuler(rot), scale),
  );
  return g;
}

/** Head mesh with nose, brow and jaw shaped into one surface, UV for the face canvas. */
export function headGeometry(look: Look, level: Lod | boolean) {
  const lod: Lod = level === true ? 1 : level === false ? 2 : level,
    fine = lod <= 1,
    hero = lod === 0;
  let lons = fine
      ? [-180, -120, -78, -50, -32, -19, -8, 0, 8, 19, 32, 50, 78, 120, 180]
      : lod === 3
        ? [-180, -110, -50, -15, 0, 15, 50, 110, 180]
        : [-180, -120, -70, -35, -12, 0, 12, 35, 70, 120, 180],
    cols = fine
      ? [0, 24, 46, 64, 78, 89, 99, 107, 115, 123, 133, 146, 162, 180]
      : lod === 3
        ? [0, 45, 85, 110, 145, 180]
        : [0, 30, 60, 85, 105, 125, 150, 180];
  // The close-up head: three times the lattice, so the nose, cheeks, lips and
  // chin below are carried by real shape rather than paint alone.
  if (hero) {
    const dense = (a: number[], k: number) =>
      a.flatMap((v, i) => (i ? Array.from({ length: k }, (_, j) => a[i - 1] + ((v - a[i - 1]) * (j + 1)) / k) : [v]));
    lons = dense(lons, 3);
    cols = dense(cols, 3);
  }
  const fc = look.face,
    aged = clamp01((look.age - 1) / 2),
    pos: number[] = [],
    uv: number[] = [],
    idx: number[] = [];
  const g2 = (a: number, w: number) => Math.exp(-((a / w) ** 2));
  for (const colat of cols)
    for (const lon of lons) {
      const th = (colat * Math.PI) / 180,
        ph = (lon * Math.PI) / 180,
        al = Math.abs(lon);
      let r =
        1 +
        0.11 * g2(lon, 6) * g2(colat - 104, 7) +
        0.045 * g2(lon, 6) * g2(colat - 94, 9) +
        0.04 * g2(colat - 80, 7) * g2(lon, 38) -
        0.03 * g2(al - fc.gap - 3, 9) * g2(colat - 90, 7) +
        fc.round * 0.06 * g2(al - 32, 15) * g2(colat - 112, 13) +
        0.06 * g2(lon, 15) * g2(colat - 150, 11);
      if (hero) {
        const e = fc.gap;
        r +=
          // Cheekbones and soft cheeks.
          (0.02 + 0.035 * fc.cheeks) * g2(al - 38, 14) * g2(colat - 108, 11) +
          // Nose wings beside the tip, and the bridge between the eyes.
          0.022 * g2(al - 8, 4) * g2(colat - 106, 4) +
          0.012 * g2(lon, 5) * g2(colat - 92, 6) -
          // Deeper eye sockets under the brow, lids just above the eye line.
          0.018 * g2(al - e, 7) * g2(colat - 94, 4) +
          0.01 * g2(al - e, 8) * g2(colat - 90, 2.5) -
          // Lines from the nose to the mouth corners, deeper with age.
          (0.006 + 0.012 * aged) * g2(al - 17 - 3 * fc.round, 3) * g2(colat - 117, 7) +
          // Lips, the mouth line between them and the chin below.
          0.022 * g2(lon, 13) * g2(colat - 122, 3.5) -
          0.012 * g2(lon, 12) * g2(colat - 125.5, 1.4) +
          0.016 * g2(lon, 14) * g2(colat - 137, 6) -
          0.008 * g2(lon, 10) * g2(colat - 131, 2.5) +
          // Fuller faces carry a soft second chin.
          0.03 * fc.round * g2(lon, 32) * g2(colat - 152, 8);
      }
      const jaw =
        1 - (0.17 - fc.round * 0.07) * smooth((colat - 100) / 60) * g2(lon, 90);
      const back =
        Math.cos(ph) < 0 ? 1 + 0.07 * -Math.cos(ph) * Math.sin(th) : 1;
      pos.push(
        Math.sin(th) * Math.sin(ph) * r * HR * HS.x * jaw,
        Math.cos(th) * r * HR * HS.y + HEAD_Y,
        Math.sin(th) * Math.cos(ph) * r * HR * HS.z * back,
      );
      uv.push(
        clamp01(0.5 + lon / (2 * FACE_LON)),
        clamp01(1 - (colat - FACE_TOP) / (FACE_BOTTOM - FACE_TOP)),
      );
    }
  const n = lons.length;
  for (let j = 0; j < cols.length - 1; j++)
    for (let i = 0; i < n - 1; i++) {
      const a = j * n + i;
      if (j > 0) idx.push(a, a + n, a + 1);
      if (j < cols.length - 2) idx.push(a + 1, a + n, a + n + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Arm hold for props: [upper arm x, elbow x, outward z, inward twist]. */
type Hold = [number, number, number, number];
const HOLD: Record<string, Hold> = {
  front: [-0.2, -1.3, 0.04, 0.5],
  pole: [-0.12, -1.15, 0.12, 0.12],
  down: [0.02, -0.12, 0.12, 0],
  tuck: [-0.1, -0.9, 0.05, 0.35],
  lamp: [-0.35, -0.55, 0.1, 0],
  hip: [0.05, -1.55, 0.45, 0],
  raise: [-0.65, -0.95, 0.05, 0.2],
  /** The free arm supporting something carried in front by the other. */
  cradle: [-0.22, -1.25, 0.02, 0.55],
  /** A jug hugged to the belly: one palm under it (left), one steadying its front. */
  hug: [-0.7, -0.55, 0.05, 1.6],
  steady: [-0.35, -0.8, 0.5, 1.2],
  /** Both palms on the sides of something held flat against the chest. */
  clasp: [0.15, -1.65, 0.35, 0.5],
  /** Both hands on the rim of a hoop held in front, elbows out. */
  rim: [0.15, -1.4, 0.25, 0.4],
  /** Hands together in front of the waist. */
  waist: [0.15, -1.3, 0.3, 0.7],
  /** A long roll carried on a diagonal: lower hand and upper hand. */
  rollLow: [0.15, -1.4, 0.4, 0.5],
  rollHigh: [0.15, -1.9, 0.5, 0.5],
};
/** Which hand holds what: [left hold, right hold] (undefined = free). */
const holds: Partial<Record<Prop, [string?, string?]>> = {
  linen: ["front", "cradle"],
  ledger: ["clasp", "clasp"],
  jug: ["hug", "steady"],
  lantern: [undefined, "lamp"],
  mortar: ["front", "front"],
  bucket: [undefined, "down"],
  hoop: ["rim", "rim"],
  peel: [undefined, "pole"],
  shuttle: ["waist", "waist"],
  loaves: ["front", "cradle"],
  board: ["front", "front"],
  scales: [undefined, "raise"],
  tape: ["waist", "waist"],
  pole: [undefined, "pole"],
  saw: [undefined, "down"],
  keys: [undefined, "tuck"],
  broom: [undefined, "pole"],
  fiddle: ["down", "down"],
  bolt: ["rollLow", "rollHigh"],
  whip: [undefined, "pole"],
  candles: [undefined, "down"],
  scroll: [undefined, "front"],
  spade: [undefined, "pole"],
  laundry: ["hip"],
  herbs: ["front", "cradle"],
  staff: [undefined, "pole"],
  bell: ["down", "down"],
  book: ["clasp", "clasp"],
  rope: ["clasp", "clasp"],
};

const wood = 0x7a5636,
  darkWood = 0x4f3a28,
  iron = 0x4a4b4a,
  brass = 0xb08a45,
  boot = 0x3f3229,
  hemp = 0xa58b5e,
  linenWhite = 0xe6dccb;

/**
 * One resident's body at a level of detail. Level 1 is the everyday near
 * figure and level 2 the distant one; level 0 is the close-up, with smooth
 * curves, deep cloth folds, fingers and layered clothes; level 3 is the
 * far-away silhouette. Hair is built into `b.hair`.
 */
export function buildBody(look: Look, id: number, level: Lod | boolean) {
  const lod: Lod = level === true ? 1 : level === false ? 2 : level,
    fine = lod <= 1,
    hero = lod === 0,
    tiny = lod === 3,
    /** Pick a count by level: close-up, near, far, farthest. */
    q = (h: number, f: number, c: number, t: number) => [h, f, c, t][lod];
  const b = new Builder(id * 131 + (fine ? 7 : 3), false);
  b.lod = lod;
  b.hair = new Builder(id * 17 + 5, false);
  b.hair.lod = lod;
  const
    // Garments drawn around the chest scale to its width (0.19 m reference).
    w = torsoSections(look, 0.008)[5][3] / 0.19,
    seg = q(16, 10, 7, 5),
    lim = q(12, 7, 5, 4),
    J = joints(look),
    sx = J.sx,
    female = look.sex === "f",
    g = look.garment,
    inner = g === "cloak" ? (look.under ?? look.main) : look.main,
    sleeve = look.sleeve ?? inner,
    waistY = 0.98,
    hem =
      g === "coat"
        ? (look.hem ?? 0.3)
        : g === "tunic"
          ? 0.6
          : g === "dress" || (g === "cloak" && female && !look.short)
            ? (look.hem ?? 0.12)
            : 0.6,
    skirtLong = hem < 0.25,
    skirtR = skirtLong ? 0.3 : g === "coat" ? 0.27 : 0.215;
  // Torso: one smooth body from the hips to the neck. The shoulders share
  // their weight with the upper arms so they move together.
  const torsoW: Weights = (p) => {
    const a = smooth((p.y - 0.98) / 0.16),
      side = Math.abs(p.x),
      arm = smooth((side - 0.1) / 0.07) * smooth((p.y - 1.27) / 0.1) * 0.45;
    return [
      [HIPS, CHEST, p.x > 0 ? UL : UR],
      [(1 - a) * (1 - arm), a * (1 - arm), arm],
    ];
  };
  const torso = torsoSections(look, 0.008);
  b.add(
    loft(hero ? refine(torso, 3) : tiny ? thinRows(torso) : torso, q(32, 12, 8, 5), {
      // Rounder for heavy builds; leaner bodies keep squarer shoulders.
      round: 2.3 - 0.15 * Math.min(1, Math.max(0, look.body?.mass ?? 0)),
      capTop: true,
      // Close up, a knitted bodice gathers softly at the waist.
      wobble: hero ? (a, t) => 1 + 0.008 * Math.sin(a * 22) * (1 - t) ** 2 : undefined,
    }),
    inner,
    torsoW,
  );
  // Skirt (coat tails, tunic skirt or dress) moves with the thighs below the waist.
  // Skirts follow the thighs (more at the front); long skirts also follow
  // the shin on their side low down, so they drape over the knees when sitting.
  const skirtW: Weights = (p) => {
    const h = clamp01((waistY - p.y) / (waistY - hem)),
      side = clamp01(0.5 + p.x / 0.4),
      front = clamp01(0.5 + p.z / 0.3),
      follow = h * (skirtLong ? 0.45 + 0.55 * front : 0.85),
      shin = skirtLong ? clamp01((h - 0.5) / 0.4) * (0.25 + 0.75 * front) : 0,
      thigh = follow * (1 - shin);
    return [
      [HIPS, TL, TR, SL, SR],
      [
        1 - follow,
        thigh * side,
        thigh * (1 - side),
        follow * shin * side,
        follow * shin * (1 - side),
      ],
    ];
  };
  // Skirt: flares from the hips to the hem with soft folds.
  const T0 = torsoSections(look, 0.008),
    hipW = T0[1][3],
    hipD = T0[1][4],
    flare = (skirtLong ? 0.12 : g === "coat" ? 0.06 : 0.045) * (1 + 0.25 * Math.max(0, look.body?.mass ?? 0)),
    skirtRows: [number, number, number, number, number][] = [],
    rowsN = q(16, 5, 5, 2);
  for (let i = 0; i <= rowsN; i++) {
    const t = i / rowsN,
      y = waistY + 0.02 + (hem - waistY - 0.02) * t,
      // Long skirts swing out over the hips and then fall (a bell); short
      // ones flare evenly.
      k = skirtLong ? 0.3 * t ** 1.35 + 0.7 * (1 - (1 - t) ** 2.2) : t ** 1.35;
    skirtRows.push([0, y, 0.006 * t, hipW + 0.004 + flare * k, hipD + 0.006 + flare * 0.8 * k]);
  }
  // A long skirt's waistband sits tucked under the bodice, so no ledge shows.
  if (skirtLong) {
    const [, , wz, wx, wd] = T0[2];
    skirtRows.unshift([0, waistY + 0.07, wz * 0.6, wx * 0.97, wd * 0.97]);
  }
  // Close up the folds are real: irregular pleats that open towards the hem,
  // gathered tight under the waistband.
  const folds = hero
    ? (a: number, t: number) =>
        1 +
        t ** 0.85 *
          (0.05 * Math.sin(a * 11 + 0.6 + 0.5 * Math.sin(a * 3)) +
            0.025 * Math.sin(a * 5 + 1.3) +
            0.012 * Math.sin(a * 23 + t * 3)) +
        0.012 * (1 - t) ** 4 * Math.sin(a * 30)
    : (a: number, t: number) =>
        1 + t * (0.055 * Math.sin(a * 9 + 0.6) + 0.025 * Math.sin(a * 4 + 1.3));
  const skirtC = look.skirt ?? inner,
    hemRow = skirtRows[skirtRows.length - 1];
  b.add(loft(skirtRows, q(72, 16, 10, 7), { round: 2.1, wobble: folds }), skirtC, skirtW, {
    folds: hero ? 0.06 : 0.12,
  });
  // An under-skirt in a second colour, its gathered frill just below the hem.
  if (look.petticoat !== undefined && !tiny) {
    const [, hy, hz, hx, hd] = hemRow;
    b.add(
      loft(
        [
          [0, hy + 0.04, hz, hx * 0.96, hd * 0.96],
          [0, hy - 0.01, hz, hx * 1.0, hd * 1.0],
          [0, hy - 0.035, hz, hx * 1.03, hd * 1.03],
        ],
        q(96, 28, 12, 0),
        { wobble: (a, t) => folds(a, 1) * (1 + 0.025 * t * Math.sin(a * 34)) },
      ),
      look.petticoat,
      skirtW,
      { folds: 0.05 },
    );
  }
  if (fine) {
    const [, hy, hz, hx, hd] = hemRow;
    b.add(
      loft(
        [
          [0, hy + 0.001, hz, hx * 0.99, hd * 0.99],
          [0, hy + 0.05, hz, hx * 0.75, hd * 0.75],
        ],
        q(72, 20, 0, 0),
        { wobble: (a) => folds(a, 1) },
      ),
      skirtC,
      skirtW,
      { flat: 0.5 },
    );
  }
  // Belt.
  if (!tiny)
  b.add(
    ring(V(0, waistY + 0.015, 0), 0.155, 0.013, new T.Euler(Math.PI / 2, 0, 0), seg),
    look.garment === "dress" ? look.second : cloth.leather,
    rigid(HIPS),
    { m: new T.Matrix4().makeScale((hipW + 0.004) / 0.155, 1, (hipD + 0.006) / 0.155) },
  );
  // Coat: placket, collar and cuffs in the second colour.
  if (g === "coat") {
    b.add(
      lathe(
        [
          [0.17, 1.38],
          [0.193, 1.25],
          [0.174, 1.02],
          [0.18, 0.9],
          [skirtR * 0.83, 0.62],
          [skirtR + 0.004, hem],
        ],
        2,
        w * 1.03,
        0.73,
        -0.12,
        0.24,
      ),
      look.second,
      skirtW,
    );
    b.add(
      ring(
        V(0, 1.43, -0.005),
        0.12,
        0.035,
        new T.Euler(Math.PI / 2 + 0.25, 0, 0),
        seg,
      ),
      look.second,
      rigid(CHEST),
      { m: new T.Matrix4().makeScale(w, 1, 0.8) },
    );
  }
  // Apron: a front panel over the skirt and a bib on the chest, both
  // following the body underneath so nothing cuts through.
  if (look.apron !== undefined) {
    const bottom = g === "dress" ? 0.2 : 0.5,
      bibTop = g === "dress" ? 1.27 : 1.33,
      front = { phiStart: -0.78, phiLen: 1.56 },
      panel: Section[] = skirtRows
        .filter(([, y]) => y >= bottom - 0.001)
        .map(([x, y, z, rx, rz]) => [x, y, z, rx + 0.01, rz + 0.012] as Section);
    if (panel[panel.length - 1][1] > bottom + 0.01) {
      const [x, , z, rx, rz] = skirtRows.find(([, y]) => y < bottom) ?? hemRow;
      panel.push([x, bottom, z, rx + 0.01, rz + 0.012]);
    }
    b.add(loft(panel, q(28, 8, 4, 3), { ...front, wobble: (a, t) => folds(a, t * 0.6) }), look.apron, skirtW, {
      folds: 0.08,
    });
    // Close up: a turned hem along the apron's foot.
    if (hero) {
      const last = panel[panel.length - 1];
      b.add(
        loft(
          [
            [last[0], last[1] + 0.035, last[2], last[3] + 0.004, last[4] + 0.005],
            [last[0], last[1] + 0.001, last[2], last[3] + 0.004, last[4] + 0.005],
          ],
          28,
          { ...front, wobble: (a) => folds(a, 0.6) },
        ),
        look.apron,
        skirtW,
        { flat: 0.82 },
      );
    }
    const bib = torsoSections(look, 0.016).filter(([, y]) => y >= 0.98 && y <= bibTop + 0.001);
    b.add(loft(hero ? refine(bib, 2) : bib, q(12, 6, 3, 2), { phiStart: -0.62, phiLen: 1.24 }), look.apron, torsoW);
    // Strings tied in a bow at the small of the back.
    if (look.bow && !tiny) {
      const bz = -(hipD + 0.02),
        by = waistY + 0.015,
        ribbonSeg = q(8, 4, 2, 0);
      b.add(blob(V(0, by, bz - 0.012), V(0.032, 0.028, 0.02), q(10, 6, 4, 4), q(6, 4, 3, 3)), look.apron, rigid(HIPS));
      if (lod <= 2)
        for (const s of [-1, 1]) {
          // Loops.
          b.add(
            ring(V(s * 0.065, by + 0.012, bz - 0.016), 0.06, 0.016, new T.Euler(0, 0, s * 0.3), q(16, 8, 5, 0), Math.PI * 2, V(1, 0.62, 0.4)),
            look.apron,
            rigid(HIPS),
          );
          // Tails falling over the skirt.
          b.add(
            ribbon(
              [V(s * 0.012, by - 0.01, bz - 0.016), V(s * 0.03, by - 0.13, bz - 0.04), V(s * 0.04, by - 0.3, bz - 0.06), V(s * 0.05, by - 0.46, bz - 0.075)],
              0.06,
              ribbonSeg,
            ),
            look.apron,
            skirtW,
          );
        }
    }
    if (fine)
      for (const s of [-1, 1])
        b.add(
          tube(V(s * 0.075, bibTop, 0.1), V(s * 0.06, 1.45, 0.02), 0.008, 0.008, 3),
          look.apron,
          rigid(CHEST),
        );
  }
  // A laced bodice: a cord crossing up the front between eyelet edges.
  if (look.lacing !== undefined && lod <= 1) {
    const rows = torsoSections(look, 0.012).filter(([, y]) => y >= 1.04 && y <= 1.33),
      front = (y: number) => {
        const r = rows.reduce((best, x) => (Math.abs(x[1] - y) < Math.abs(best[1] - y) ? x : best));
        return r[2] + r[4];
      },
      n = hero ? 6 : 4,
      w = 0.024;
    for (let i = 0; i < n; i++) {
      const y0 = 1.06 + (i * 0.24) / n,
        y1 = 1.06 + ((i + 1) * 0.24) / n;
      for (const s of [-1, 1])
        b.add(
          tube(V(s * w, y0, front(y0) + 0.004), V(-s * w, y1, front(y1) + 0.004), 0.0035, 0.0035, hero ? 5 : 3),
          look.lacing,
          torsoW,
        );
    }
  }
  // Cloak: open in front, falling from the shoulders to its hem; it always
  // stands clear of the skirt or coat under it. Long cloaks (cloakHem) are
  // built from sections so their folds can deepen towards the hem.
  if (g === "cloak") {
    const ch = look.cloakHem;
    if (ch !== undefined) {
      const rows: Section[] = [],
        n = q(14, 7, 5, 3),
        under = (y: number) => {
          const r = skirtRows.reduce((best, x) => (Math.abs(x[1] - y) < Math.abs(best[1] - y) ? x : best));
          return y < waistY + 0.05 ? [r[3], r[4]] : [0, 0];
        };
      for (let i = 0; i <= n; i++) {
        const t = i / n,
          y = 1.44 + (ch - 1.44) * t,
          [ux, uz] = under(y),
          sh = 0.2 + 0.1 * smooth(t * 3);
        rows.push([0, y, -0.01, Math.max(sh * w + 0.06 * t, ux + 0.035), Math.max(sh * 0.85 + 0.05 * t, uz + 0.035)]);
      }
      b.add(
        loft(rows, q(56, 20, 10, 5), {
          phiStart: Math.PI * 0.2,
          phiLen: Math.PI * 1.6,
          wobble: (a, t) =>
            1 + t * (0.05 * Math.sin(a * 7 + 0.4 + 0.6 * Math.sin(a * 2)) + (hero ? 0.02 * Math.sin(a * 17 + t * 2) : 0)),
        }),
        look.main,
        (p) => {
          // Over the shoulders it moves with the chest, lower down with the hips.
          const k = smooth((p.y - 0.95) / 0.35);
          return [
            [HIPS, CHEST],
            [1 - k, k],
          ];
        },
        { folds: 0.12 },
      );
      // A warm edging down both front edges and round the hem.
      if (look.edging !== undefined && lod <= 1)
        for (const s of [-1, 1]) {
          const a = s > 0 ? Math.PI * 0.2 : Math.PI * 1.8;
          b.add(
            tube(
              V(Math.sin(a) * rows[1][3], rows[1][1], Math.cos(a) * rows[1][4] - 0.01),
              V(Math.sin(a) * rows[n][3] * 1.05, rows[n][1], Math.cos(a) * rows[n][4] * 1.05 - 0.01),
              0.008,
              0.01,
              4,
            ),
            look.edging,
            byHeight(HIPS, CHEST, 0.95, 1.3),
          );
        }
    } else
    b.add(
      lathe(
        [
          [0.2, 1.42],
          [0.235, 1.3],
          [0.27, 1.0],
          [0.3, 0.62],
        ],
        q(24, 10, 6, 5),
        w,
        0.85,
        Math.PI * 0.55,
        Math.PI * 0.9,
      ),
      look.main,
      byHeight(HIPS, CHEST, 0.75, 1.15),
      { folds: 0.22 },
    );
    if (!look.cowl)
      b.add(
        lathe(
          [
            [0.08, 1.48],
            [0.2, 1.42],
            [0.25, 1.3],
            [0.27, 1.16],
          ],
          q(28, 14, 8, 6),
          w,
          0.82,
        ),
        look.main,
        rigid(CHEST),
      );
    // Clasp.
    if (fine)
      b.add(
        blob(V(0, 1.42, 0.16), V(0.025, 0.025, 0.012)),
        brass,
        rigid(CHEST),
      );
  }
  // A hood worn down: a soft rolled collar round the neck, a short mantle
  // over the shoulders, and the empty hood lying in folds on the back.
  if (look.cowl) {
    const hc = look.hoodColour ?? (g === "cloak" ? look.main : look.hat);
    if (!tiny)
    b.add(
      loft(
        [
          [0, 1.53, 0.0, 0.075, 0.072],
          [0, 1.5, -0.005, 0.105, 0.1],
          [0, 1.455, -0.01, 0.14, 0.13],
        ],
        q(32, 14, 8, 6),
        { wobble: (a, t) => 1 + 0.05 * t * Math.sin(a * 9) },
      ),
      hc,
      byHeight(CHEST, HEAD, 1.46, 1.53),
      { flat: 0.9 },
    );
    const mantleAll = torsoSections(look, 0.03)
        .filter(([, y]) => y >= 1.2)
        .reverse(),
      mantle = tiny ? thinRows(mantleAll) : mantleAll;
    b.add(
      loft(
        [[0, 1.47, -0.01, 0.13, 0.12] as Section, ...mantle.map(([x, y, z, rx, rz]) => [x, y, z - 0.005, rx * (1 + 0.15 * (1.45 - y)), rz] as Section)].concat(
          [[0, 1.13, -0.01, mantle[mantle.length - 1][3] * 1.22, mantle[mantle.length - 1][4] * 1.15]],
        ),
        q(48, 18, 10, 6),
        { wobble: (a, t) => 1 + t * t * (0.07 * Math.sin(a * 8 + 0.5) + (hero ? 0.02 * Math.sin(a * 19) : 0)) },
      ),
      hc,
      rigid(CHEST),
      { folds: 0.14 },
    );
    // The hood itself, empty, hanging behind the neck.
    if (!tiny)
      b.add(
        loft(
          [
            [0, 1.56, -0.13, 0.08, 0.04],
            [0, 1.5, -0.165, 0.12, 0.075],
            [0, 1.42, -0.19, 0.13, 0.08],
            [0, 1.33, -0.19, 0.1, 0.06],
            [0, 1.26, -0.175, 0.04, 0.025],
          ],
          q(24, 10, 6, 0),
          { capBottom: true, phiStart: Math.PI * 0.5, phiLen: Math.PI, wobble: (a, t) => 1 + 0.06 * Math.sin(a * 5 + t * 3) },
        ),
        hc,
        rigid(CHEST),
        { folds: 0.2 },
      );
  }
  // Neck.
  b.add(
    loft(
      [
        [0, 1.43, -0.006, 0.056, 0.052],
        [0, 1.5, 0, 0.05, 0.048],
        [0, 1.565, 0.006, 0.047, 0.046],
      ],
      lim + 1,
    ),
    skinTone(look),
    byHeight(CHEST, HEAD, 1.43, 1.5),
  );
  // A frilled shift showing at the neckline.
  // A scoop neck: bare skin above a frilled linen edge across the front.
  if (look.neckline !== undefined && lod <= 2) {
    const front = { phiStart: -1.15, phiLen: 2.3 },
      skinRows = torsoSections(look, 0.011).filter(([, y]) => y >= 1.36),
      edge = torsoSections(look, 0.016).filter(([, y]) => y >= 1.33 && y <= 1.41);
    b.add(loft(hero ? refine(skinRows, 2) : skinRows, q(20, 10, 6, 0), front), skinTone(look), torsoW, { flat: 0.92 });
    b.add(
      loft(
        [
          [0, 1.385, edge[edge.length - 1][2] + 0.004, edge[edge.length - 1][3] + 0.004, edge[edge.length - 1][4] + 0.01],
          [0, 1.36, edge[0][2] + 0.006, edge[0][3] + 0.01, edge[0][4] + 0.016],
        ],
        q(56, 20, 8, 0),
        { ...front, wobble: (a, t) => 1 + 0.06 * t * Math.sin(a * 30) },
      ),
      look.neckline,
      torsoW,
      { flat: 0.98 },
    );
  }
  // Arms: sleeve to the elbow, forearm (sleeve or bare when rolled), mitten hand.
  const armSeg = q(14, 7, 5, 4),
    blobSeg = q(10, 6, 4, 4);
  for (const s of [1, -1]) {
    const up = s > 0 ? UL : UR,
      fo = s > 0 ? FL : FR,
      armW: Weights = (p) => {
        const a = smooth((J.elbowY + 0.035 - p.y) / 0.07),
          sh = smooth((p.y - (J.shoulderY - 0.03)) / 0.06) * 0.35;
        return [
          [CHEST, up, fo],
          [sh, (1 - a) * (1 - sh), a * (1 - sh)],
        ];
      },
      secs = armSections(look, s, 0.012, look.rolled ? 0 : 0.006),
      fore = look.rolled ? skinTone(look) : sleeve;
    // Rounded shoulder cap over the joint.
    if (!tiny)
      b.add(
        blob(
          V(s * (J.sx - 0.006), J.shoulderY - 0.035, -0.004),
          V(0.062, 0.06, 0.064),
          q(12, 6, 6, 0),
          q(8, 4, 4, 0),
        ),
        sleeve,
        armW,
      );
    // Puffed sleeves swell between shoulder and elbow and gather in fine
    // pleats; close up the pleats are shaped, further off only the swell.
    const upper = secs.slice(0, 5),
      puffed = look.puff
        ? (a: number, t: number) =>
            1 + 0.24 * Math.sin(Math.PI * t) ** 1.6 + (hero ? 0.03 * Math.sin(a * 14 + t * 2) * Math.sin(Math.PI * t) : 0)
        : undefined;
    b.add(loft(hero ? refine(upper, 3) : upper, armSeg, { round: look.puff ? 2 : 2.1, wobble: puffed }), sleeve, armW);
    const foreSecs = look.rolled ? armSections(look, s, 0).slice(4) : secs.slice(4);
    b.add(
      loft(hero ? refine(foreSecs, 2) : foreSecs, armSeg, { round: 2.1, capBottom: true }),
      fore,
      armW,
    );
    const ex = secs[6][0];
    if (look.rolled && look.undersleeve !== undefined && !tiny)
      // A full linen cuff rolled up below the elbow.
      b.add(
        loft(
          [
            [ex + s * 0.004, J.elbowY - 0.0, 0.01, 0.05, 0.05],
            [ex + s * 0.004, J.elbowY - 0.04, 0.012, 0.062, 0.06],
            [ex + s * 0.003, J.elbowY - 0.085, 0.014, 0.055, 0.053],
            [ex + s * 0.002, J.elbowY - 0.11, 0.015, 0.04, 0.038],
          ],
          q(28, 10, 6, 0),
          { round: 2.1, wobble: (a, t) => 1 + 0.06 * Math.sin(a * 12 + t * 2) * Math.sin(Math.PI * t) },
        ),
        look.undersleeve,
        armW,
        { flat: 0.95 },
      );
    else if (look.rolled && !tiny)
      b.add(
        ring(V(ex, 1.07, 0.01), 0.048, 0.015, new T.Euler(Math.PI / 2, 0, 0), lim),
        sleeve,
        rigid(fo),
      );
    else if (fine && g === "coat")
      b.add(
        loft(
          [
            [ex, 0.97, 0.016, 0.048, 0.046],
            [ex, J.wristY + 0.02, 0.018, 0.05, 0.048],
          ],
          armSeg,
        ),
        look.second,
        rigid(fo),
      );
    // Close up: a palm, four jointed fingers and a thumb. Otherwise a
    // mitten hand (palm towards the thigh) and thumb.
    if (hero) hand(b, look, V(ex - s * 0.004, J.wristY, 0.022), s, rigid(fo));
    else
      b.add(
        blob(V(ex - s * 0.004, J.wristY - 0.062, 0.022), V(0.022, 0.06, 0.04), blobSeg, q(0, 5, 5, 3)),
        skinTone(look),
        rigid(fo),
      );
    if (lod === 1)
      b.add(
        blob(
          V(ex - s * 0.012, J.wristY - 0.04, 0.05),
          V(0.012, 0.03, 0.013),
          5,
          3,
          new T.Euler(0.4, 0, s * 0.3),
        ),
        skinTone(look),
        rigid(fo),
      );
  }
  // Legs and boots.
  for (const s of [1, -1]) {
    const th = s > 0 ? TL : TR,
      sh = s > 0 ? SL : SR,
      x = s * J.lx,
      legW: Weights = (p) => {
        const a = smooth((J.kneeY + 0.04 - p.y) / 0.08);
        return [
          [th, sh],
          [1 - a, a],
        ];
      };
    // Under a long skirt the legs barely show, so they take fewer sides.
    const legs = legSections(look, s, 0.006);
    b.add(
      loft(
        hero && !skirtLong ? refine(legs, 2) : tiny ? thinRows(legs) : legs,
        skirtLong ? (tiny ? 4 : 5) : hero ? 14 : lim,
        { round: 2.1 },
      ),
      look.legs,
      legW,
    );
    // Full breeches gathered below the knee, over the leg.
    if (look.breeches && !tiny) {
      const top = legs.filter(([, y]) => y >= J.kneeY - 0.09),
        n = top.length;
      b.add(
        loft(hero ? refine(top, 2) : top, hero ? 16 : lim + 1, {
          round: 2,
          wobble: (a, t) =>
            1 + 0.32 * Math.sin(Math.PI * Math.min(1, (1 - t) * 1.05 + 0.15)) * smooth((1 - t) * 3) * (n ? 1 : 1) +
            (hero ? 0.025 * Math.sin(a * 9 + t * 3) : 0),
        }),
        look.legs,
        legW,
        { folds: 0.08 },
      );
    }
    // Cloth wrapped round the shin from the boot to under the knee.
    if (look.wraps !== undefined && lod <= 2) {
      const shin: Section[] = legs
        .filter(([, y]) => y <= J.kneeY - 0.04 && y >= 0.14)
        .map(([xx, y, z, rx, rz]) => [xx, y, z, rx + 0.012, rz + 0.012]);
      const wraps = hero ? refine(shin, 5) : fine ? refine(shin, 2) : shin;
      b.add(
        loft(wraps, q(14, 7, 5, 4), {
          round: 2,
          // The overlapping turns of the wrap.
          wobble: fine ? (a, t) => 1 + 0.06 * Math.abs(Math.sin(t * Math.PI * (hero ? 7 : 4) + a * 0.16)) : undefined,
        }),
        look.wraps,
        legW,
        { flat: 0.9 },
      );
    }
    // Boot shaft and foot.
    b.add(
      loft(
        [
          [x, 0.22, -0.004, 0.045, 0.047],
          [x, 0.12, -0.004, 0.042, 0.045],
          [x, 0.05, 0.0, 0.045, 0.05],
        ],
        skirtLong ? (tiny ? 4 : hero ? 12 : 6) : lim + 1,
        { capTop: false },
      ),
      boot,
      rigid(sh),
      { flat: 0.82 },
    );
    b.add(
      blob(V(x, 0.045, 0.05), V(0.05 + 0.008 * Math.max(0, look.body?.mass ?? 0), 0.048, 0.125), blobSeg + 2, q(9, 5, 5, 3)),
      boot,
      rigid(sh),
      { flat: 0.8 },
    );
    // A turned-down cuff at the top of a tall boot.
    if (look.cuffs && lod <= 2)
      b.add(
        loft(
          [
            [x, 0.27, -0.004, 0.056, 0.058],
            [x, 0.215, -0.004, 0.058, 0.06],
          ],
          q(14, 8, 6, 0),
          { wobble: hero ? (a) => 1 + 0.04 * Math.sin(a * 5) : undefined },
        ),
        boot,
        rigid(sh),
        { flat: 0.9 },
      );
    // Close up: a stitched sole under the shoe.
    if (hero)
      b.add(
        blob(V(x, 0.012, 0.05), V(0.054, 0.014, 0.13), 14, 4),
        darkWood,
        rigid(sh),
        { flat: 0.7 },
      );
  }
  // A drawstring purse at the hip.
  if (look.pouch !== undefined && !tiny) {
    const py = waistY - 0.17,
      row = skirtRows.reduce((best, r) => (Math.abs(r[1] - py) < Math.abs(best[1] - py) ? r : best)),
      side = 0.62,
      px = Math.sin(side) * (row[3] + 0.04),
      pz = Math.cos(side) * (row[4] + 0.045),
      n = q(16, 8, 5, 0);
    b.add(
      lathe(
        [
          [0.0, -0.1],
          [0.055, -0.093],
          [0.075, -0.05],
          [0.066, 0.0],
          [0.03, 0.038],
          [0.038, 0.055],
        ],
        n,
        1,
        0.62,
      ).translate(px, py, pz),
      look.pouch,
      skirtW,
      { flat: 0.85 },
    );
    if (fine) {
      b.add(tube(V(px - 0.01, py + 0.04, pz), V(hipW * 0.7, waistY + 0.01, hipD * 0.75), 0.004, 0.004, 4), look.pouch, rigid(HIPS));
      // Drawstring ends with knots.
      if (hero)
        for (const k of [-1, 1]) {
          b.add(tube(V(px, py + 0.038, pz + 0.02), V(px + k * 0.012, py - 0.02, pz + 0.04), 0.0025, 0.0025, 4), look.pouch, skirtW);
          b.add(blob(V(px + k * 0.012, py - 0.022, pz + 0.04), V(0.006, 0.006, 0.006), 6, 4), look.pouch, skirtW);
        }
    }
  }
  hairAndHeadwear(b, look, fine, id);
  props(b, look, fine, sx);
  return b;
}

/**
 * A close-up hand hanging from the wrist at `w`: a palm facing the thigh,
 * four fingers in two joints that curl gently in, and a thumb in front.
 */
function hand(b: Builder, look: Look, w: T.Vector3, s: number, wt: Weights) {
  const skin = skinTone(look),
    k = 1 + 0.12 * Math.max(0, look.body?.mass ?? 0);
  // Palm and back of the hand, a little wider at the knuckles.
  b.add(
    lathe(
      [
        [0.0, 0.0],
        [0.016, -0.004],
        [0.021, -0.03],
        [0.022, -0.06],
        [0.018, -0.075],
        [0.0, -0.08],
      ],
      12,
      0.62 * k,
      1.05 * k,
    ).translate(w.x, w.y - 0.005, w.z),
    skin,
    wt,
  );
  const base = w.y - 0.072;
  for (let f = 0; f < 4; f++) {
    const z = w.z + (-0.016 + f * 0.011) * k,
      len = [0.034, 0.04, 0.038, 0.03][f],
      r = 0.0062 * k * (f === 3 ? 0.85 : 1),
      a = V(w.x, base, z),
      m = V(w.x - s * 0.004, base - len * 0.55, z + 0.002),
      e = V(w.x - s * 0.011, base - len, z + 0.004);
    b.add(tube(a, m, r, r * 0.95, 6), skin, wt);
    b.add(tube(m, e, r * 0.95, r * 0.82, 6), skin, wt);
    b.add(blob(e, V(r * 0.82, r * 0.9, r * 0.82), 6, 4), skin, wt);
    // Knuckle.
    b.add(blob(a, V(r * 1.05, r * 1.05, r * 1.05), 6, 4), skin, wt);
  }
  // Thumb from the heel of the palm, forward and in.
  const t0 = V(w.x - s * 0.006, w.y - 0.03, w.z + 0.024 * k),
    t1 = V(w.x - s * 0.012, w.y - 0.055, w.z + 0.036 * k),
    t2 = V(w.x - s * 0.016, w.y - 0.075, w.z + 0.04 * k);
  b.add(tube(t0, t1, 0.009 * k, 0.0075 * k, 6), skin, wt);
  b.add(tube(t1, t2, 0.0075 * k, 0.0065 * k, 6), skin, wt);
  b.add(blob(t2, V(0.0065 * k, 0.0068 * k, 0.0065 * k), 6, 4), skin, wt);
}

/**
 * Cloth that falls from around the neck over the shoulders and follows the
 * body down to `bottom` (wimples, hood capes). `neck` is its top radius.
 */
function drape(look: Look, bottom: number, pad: number, neck: number): Section[] {
  const rows = torsoSections(look, pad)
    .filter(([, y]) => y <= 1.43 && y >= bottom - 0.001)
    .reverse();
  return [
    [0, 1.545, 0.01, neck * 0.82, neck * 0.86],
    [0, 1.49, 0.0, neck, neck * 1.02],
    [0, 1.455, -0.005, rows[0][3] * 0.82, rows[0][4] * 1.05],
    ...rows,
  ];
}

/** Head covering with a face opening: a lat-long shell minus the hole. */
function cutShell(
  scale: V3,
  hole: (lon: number, colat: number) => boolean,
  colMax: number,
  lod: Lod,
) {
  const nl = [24, 12, 9, 7][lod],
    nc = [14, 8, 5, 4][lod],
    pos: number[] = [],
    idx: number[] = [];
  for (let j = 0; j <= nc; j++)
    for (let i = 0; i <= nl; i++) {
      const lon = -180 + (360 * i) / nl,
        colat = (colMax * j) / nc,
        th = (colat * Math.PI) / 180,
        ph = (lon * Math.PI) / 180;
      pos.push(
        Math.sin(th) * Math.sin(ph) * HR * scale.x,
        Math.cos(th) * HR * scale.y + HEAD_Y,
        Math.sin(th) * Math.cos(ph) * HR * scale.z,
      );
    }
  for (let j = 0; j < nc; j++)
    for (let i = 0; i < nl; i++) {
      const lon = -180 + (360 * (i + 0.5)) / nl,
        colat = (colMax * (j + 0.5)) / nc;
      if (hole(lon, colat)) continue;
      const a = j * (nl + 1) + i,
        n = nl + 1;
      idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
type V3 = T.Vector3;

function hairAndHeadwear(b: Builder, look: Look, fine: boolean, id = 0) {
  const hw = look.headwear,
    hairC = look.hair,
    hatC = look.hat,
    head = rigid(HEAD),
    hc = V(0, HEAD_Y, 0),
    lod = b.lod,
    hero = lod === 0,
    q = (h: number, f: number, c: number, t: number) => [h, f, c, t][lod],
    seg = q(28, 12, 8, 6);
  const shell = (
    scale: number,
    thetaLen: number,
    tilt: number,
    colour: number,
    phiGap = 0,
    lift = 0,
    back = 0,
  ) => {
    const g = new T.SphereGeometry(
      HR * scale,
      seg,
      q(14, 7, 5, 4),
      phiGap ? Math.PI / 2 + phiGap : 0,
      phiGap ? Math.PI * 2 - 2 * phiGap : Math.PI * 2,
      0,
      thetaLen,
    );
    // A kerchief is pulled tight to a knot at the back: creases run from
    // the brow and temples towards the knot, deepest near it.
    if (hw === "kerchief" && lod <= 1) {
      const p = g.getAttribute("position"),
        d = V(0, 0.45, -1).normalize(),
        e1 = V(1, 0, 0),
        e2 = new T.Vector3().crossVectors(d, e1),
        v = new T.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const r = v.length(),
          u = v.clone().normalize(),
          phi = Math.atan2(u.dot(e2), u.dot(e1)),
          near = clamp01((u.dot(d) + 0.5) / 1.4),
          crease = (Math.abs(Math.sin(phi * 3.5 + 0.7)) ** 0.4 - 0.7) * (hero ? 0.16 : 0.1) * near;
        v.multiplyScalar((r * (1 + crease)) / r);
        p.setXYZ(i, v.x, v.y, v.z);
      }
      g.computeVertexNormals();
    } else if (hero && hw !== "hat") {
      const p = g.getAttribute("position");
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          y = p.getY(i),
          z = p.getZ(i),
          a = Math.atan2(x, z),
          k = 1 + 0.018 * Math.sin(a * 9 + y * 40) * (1 - Math.abs(y) / (HR * scale));
        p.setXYZ(i, x * k, y, z * k);
      }
      g.computeVertexNormals();
    }
    g.scale(HS.x, HS.y, HS.z);
    g.rotateX(tilt);
    g.translate(0, HEAD_Y + lift, back);
    b.add(g, colour, head, { flat: 0.95 });
  };
  // Ears show only where the hair is short; curls and long hair cover them.
  const ears =
    (hw === "bare" || hw === "cap" || hw === "hat") &&
    (["short", "crop", "bald"].includes(look.hairStyle) ||
      (look.hairStyle === "curly" && look.sex === "m"));
  if (ears)
    for (const s of [-1, 1])
      b.add(
        blob(
          V(s * HR * HS.x * 0.97, HEAD_Y - 0.008, -0.008),
          V(0.012, 0.025, 0.017),
          5,
          4,
        ),
        skinTone(look),
        head,
        { flat: 0.95 },
      );
  // Hair: its own mesh with a painted strand texture (src/hair.ts).
  const hb = b.hair ?? b,
    st = look.hairStyle,
    curly = st === "curly",
    covered = hw === "coif" || hw === "hood" || hw === "kerchief",
    topped = hw === "cap" || hw === "hat",
    seed = (look.hair % 97) + id * 0.37,
    hairO = { uv: true, flat: 0.95 },
    size = V(HR * HS.x, HR * HS.y, HR * HS.z),
    white = 0xffffff;
  if (!covered && st !== "bald") {
    const shape = styleShape(st, seed, {
      fine,
      curly,
      long: st === "long",
      fringe: look.hairFront === "fringe",
      // Men's curls are cut short, above the collar.
      close: curly && look.sex === "m",
    });
    hb.add(
      hairShell({
        centre: hc,
        size,
        edge: shape.edge,
        radius: shape.radius,
        // Under a cap only the band below it shows.
        start: topped ? 46 : 0,
        lonSeg: q(28, 16, 8, 6),
        rows: topped ? q(4, 3, 1, 1) : q(10, 6, 3, 2),
      }),
      white,
      head,
      hairO,
    );
    if (st === "long")
      hb.add(
        hairCurtain(hc, size, shape.edge, fine),
        white,
        byHeight(CHEST, HEAD, 1.44, 1.5),
        hairO,
      );
    if (look.hairFront === "locks")
      for (const s of [-1, 1])
        hb.add(sideLock(hc, size, s, 34, fine), white, head, hairO);
  }
  // Close and near: separate small coiled curls escaping at the temples,
  // before the ears and along the brow under the kerchief's edge.
  if (curly && hw === "kerchief" && lod <= 1) {
    const n = hero ? 34 : 14,
      rnd = (k: number) => {
        const x = Math.sin(k * 127.1 + id * 3.7) * 43758.5453;
        return x - Math.floor(x);
      };
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1,
        brow = i % 5 === 0,
        lon = side * (brow ? 24 + 22 * rnd(i) : 58 + 52 * rnd(i)),
        colat = brow ? 64 + 8 * rnd(i + 9) : 84 + 36 * rnd(i + 9),
        th = (colat * Math.PI) / 180,
        ph = (lon * Math.PI) / 180,
        k = 1.06 + 0.04 * rnd(i + 17),
        c = V(
          Math.sin(th) * Math.sin(ph) * HR * HS.x * k,
          Math.cos(th) * HR * HS.y * k + HEAD_Y,
          Math.sin(th) * Math.cos(ph) * HR * HS.z * k,
        ),
        r = 0.009 + 0.008 * rnd(i + 31),
        g = new T.TorusGeometry(r, r * 0.42, hero ? 5 : 3, hero ? 9 : 6, Math.PI * (1.4 + 0.5 * rnd(i + 5)));
      g.rotateX(rnd(i + 41) * Math.PI);
      g.rotateY(rnd(i + 43) * Math.PI);
      g.rotateZ(rnd(i + 47) * Math.PI);
      g.translate(c.x, c.y, c.z);
      hb.add(g, white, head, hairO);
    }
  } else if (curly && hw === "kerchief")
    for (const span of [
      [48, 112],
      [-112, -48],
    ] as [number, number][])
      hb.add(
        hairShell({
          centre: hc,
          size,
          edge: (lon) => 104 + 6 * Math.abs(Math.sin(lon * 0.2)),
          radius: (lon, colat) =>
            1.08 + 0.05 * Math.abs(Math.sin(lon * 0.12) * Math.sin(colat * 0.15)),
          start: 66,
          span,
          lonSeg: q(8, 4, 2, 2),
          rows: q(3, 2, 1, 1),
          repeat: 2,
        }),
        white,
        head,
        hairO,
      );
  if (st === "bald")
    // A fringe of hair round the back and sides.
    hb.add(
      hairShell({
        centre: hc,
        size,
        // Lower at the back, ragged, and sunk into the scalp at its top so
        // no hard band shows.
        edge: (lon) =>
          100 + 10 * Math.max(0, -Math.cos((lon * Math.PI) / 180)) + 4 * Math.sin(lon * 0.37),
        radius: (lon, colat) =>
          0.99 +
          0.05 * smooth((colat - 78) / 14) +
          0.03 * Math.max(0, -Math.cos((lon * Math.PI) / 180)),
        start: 76,
        span: [42, 318],
        lonSeg: q(21, 12, 6, 4),
        rows: q(4, 2, 1, 3),
        repeat: 3,
      }),
      white,
      head,
      hairO,
    );
  // A coiled bun; hidden under a coif, hood or kerchief.
  if (st === "bun" && !covered)
    for (const g of bunGeometry(
      hw === "cap"
        ? V(0, HEAD_Y - 0.035, -0.125)
        : V(0, HEAD_Y + 0.035, -0.13),
      0.03,
      fine,
      new T.Euler(hw === "cap" ? 0.2 : -0.35, 0, 0),
    ))
      hb.add(g, white, head, hairO);
  if (st === "braid") {
    // Braid over the right shoulder, or down the back.
    const { pieces, tie } = look.braidBack
      ? braidPieces(
          V(0, HEAD_Y - 0.085, -0.125),
          V(0.005, 1.17, -0.175),
          V(0, 1.43, -0.19),
          q(12, 7, 3, 2),
          0.036,
        )
      : braidPieces(
          V(-0.085, HEAD_Y - 0.1, -0.03),
          V(-0.135, 1.19, 0.15),
          V(-0.14, 1.43, 0.05),
          q(12, 7, 3, 2),
          0.034,
        );
    pieces.forEach((g, k) =>
      hb.add(g, white, k < 1 ? head : rigid(CHEST), hairO),
    );
    b.add(tie, look.second, rigid(CHEST), { flat: 0.8 });
  }
  // Beard volume.
  if (look.face.beard === "full")
    b.add(
      blob(
        V(0, HEAD_Y - 0.11, 0.045),
        V(0.08, 0.07, 0.06),
        q(16, 9, 5, 3),
        q(10, 6, 4, 3),
      ),
      hairC,
      head,
      { flat: 0.92 },
    );
  // Headwear.
  if (hw === "hood") {
    b.add(
      cutShell(
        V(HS.x * 1.42, HS.y * 1.26, HS.z * 1.3),
        (lon, colat) => Math.abs(lon) < 50 && colat > 48,
        150,
        lod,
      ),
      hatC,
      head,
      { flat: 0.92, m: new T.Matrix4().makeTranslation(0, 0, -0.012) },
    );
    b.add(
      blob(
        V(0, HEAD_Y + 0.04, -0.17),
        V(0.05, 0.1, 0.06),
        6,
        4,
        new T.Euler(-1.1, 0, 0),
      ),
      hatC,
      head,
    );
    if (fine)
      b.add(
        ring(
          V(0, HEAD_Y - 0.01, 0.085),
          0.105,
          0.026,
          new T.Euler(-0.12, 0, 0),
          10,
          Math.PI * 2,
          V(0.95, 1.25, 1),
        ),
        hatC,
        head,
        { flat: 0.88 },
      );
    b.add(loft(lod === 3 ? thinRows(drape(look, 1.2, 0.03, 0.11)) : drape(look, 1.2, 0.03, 0.11), q(21, 12, 8, 5), { wobble: (a, t) => 1 + 0.04 * t * Math.sin(a * 7) }), hatC, byHeight(CHEST, HEAD, 1.45, 1.52), { folds: 0.1 });
  }
  if (hw === "coif") {
    b.add(
      cutShell(
        V(HS.x * 1.1, HS.y * 1.07, HS.z * 1.08),
        (lon, colat) => Math.abs(lon) < 48 && colat > 52 && colat < 150,
        165,
        lod,
      ),
      hatC,
      head,
      { flat: 0.95 },
    );
    b.add(loft(drape(look, 1.3, 0.018, 0.085), q(21, 12, 8, 5), { wobble: (a, t) => 1 + 0.035 * t * Math.sin(a * 6 + 1) }), hatC, byHeight(CHEST, HEAD, 1.44, 1.52), { folds: 0.08 });
  }
  if (hw === "kerchief" && lod <= 1) {
    // The cloth wrapped full over the crown and down behind the ears, a
    // bulky knot high at the back of the head, and its loose ends falling
    // in broad folds onto the upper back.
    const k = 0.006,
      thetaLen = Math.PI * 0.6,
      tilt = -0.7;
    shell(1.15, thetaLen, tilt, hatC, 0, k, -0.012);
    // The folded front edge rolled over the brow, from ear to ear.
    {
      const r = HR * 1.17,
        pts: T.Vector3[] = [];
      for (let i = 0; i <= 12; i++) {
        const phi = Math.PI * (0.08 + (0.84 * i) / 12),
          th = thetaLen - 0.04;
        pts.push(
          V(-r * Math.cos(phi) * Math.sin(th) * HS.x, r * Math.cos(th) * HS.y, r * Math.sin(phi) * Math.sin(th) * HS.z)
            .applyAxisAngle(V(1, 0, 0), tilt)
            .add(V(0, HEAD_Y + k, -0.012)),
        );
      }
      b.add(
        new T.TubeGeometry(new T.CatmullRomCurve3(pts), q(28, 14, 8, 6), 0.016, q(8, 5, 4, 3)),
        hatC,
        head,
        { flat: 0.88 },
      );
    }
    // Gathered bulk over the nape, under the knot.
    b.add(blob(V(0, HEAD_Y - 0.02, -0.105), V(0.1, 0.085, 0.07), q(16, 10, 6, 4), q(10, 6, 4, 3)), hatC, head, { flat: 0.92 });
    // The knot: two lobes and a twist.
    for (const s of [-1, 1])
      b.add(
        blob(V(s * 0.035, HEAD_Y + 0.035, -0.15), V(0.05, 0.038, 0.034), q(14, 8, 6, 4), q(8, 6, 4, 3), new T.Euler(0.4, 0, s * 0.6)),
        hatC,
        head,
        { flat: 0.95 },
      );
    b.add(blob(V(0, HEAD_Y + 0.02, -0.165), V(0.03, 0.03, 0.026), q(10, 6, 4, 4), q(6, 4, 3, 3)), hatC, head, { flat: 0.85 });
    // Loose ends: one broad falling panel and a narrower tail beside it.
    for (const [x, len, wd, f] of [
      [-0.03, 0.26, 0.2, 1],
      [0.07, 0.19, 0.12, 1],
    ] as const)
      b.add(
        ribbon(
          [
            V(x, HEAD_Y + 0.0, -0.16),
            V(x * 1.2, HEAD_Y - len * 0.4, -0.19),
            V(x * 1.4 + 0.01, HEAD_Y - len * 0.75, -0.215),
            V(x * 1.6, HEAD_Y - len, -0.225),
          ],
          wd,
          q(10, 4, 2, 2),
          V(0, 0, 1),
          hero ? f : 0,
          0.03,
        ),
        hatC,
        byHeight(CHEST, HEAD, 1.44, 1.52),
        { folds: 0.18 },
      );
  } else if (hw === "kerchief") {
    shell(1.11, Math.PI * 0.55, -0.75, hatC, 0, 0.006, -0.006);
    b.add(
      blob(V(0, HEAD_Y - 0.06, -0.12), V(0.05, 0.04, 0.035), 6, 4),
      hatC,
      head,
    );
    if (lod < 3)
    for (const s of [-1, 1])
      b.add(
        box(
          V(s * 0.03, HEAD_Y - 0.13, -0.135),
          V(0.05, 0.13, 0.012),
          new T.Euler(0.2, 0, s * 0.25),
        ),
        hatC,
        byHeight(CHEST, HEAD, 1.46, 1.5),
      );
  }
  if (hw === "cap") {
    if (look.sex === "f") {
      shell(1.13, Math.PI * 0.5, -0.55, hatC, 0, 0.006, -0.005);
      if (fine)
        for (const s of [-1, 1])
          b.add(
            tube(
              V(s * 0.1, HEAD_Y - 0.01, 0.01),
              V(s * 0.05, HEAD_Y - 0.12, 0.08),
              0.007,
              0.007,
              4,
            ),
            hatC,
            head,
          );
    } else {
      shell(1.12, Math.PI * 0.36, -0.28, hatC, 0, 0.01, -0.006);
      b.add(
        tube(
          V(0, HEAD_Y + 0.075, 0.005),
          V(0, HEAD_Y + 0.11, -0.01),
          0.128,
          0.12,
          q(21, 12, 6, 4),
        ),
        hatC,
        head,
      );
      b.add(
        box(
          V(0, HEAD_Y + 0.07, 0.11),
          V(0.15, 0.012, 0.07),
          new T.Euler(0.25, 0, 0),
        ),
        hatC,
        head,
        { flat: 0.7 },
      );
    }
  }
  if (hw === "hat") {
    const tallHat = look.prop === "staff",
      wideHat = look.prop === "herbs" || look.prop === "pole",
      brim = wideHat ? 0.25 : 0.19,
      crown = tallHat ? 0.2 : 0.12,
      y0 = HEAD_Y + 0.075;
    b.add(
      tube(
        V(0, y0, -0.01),
        V(0, y0 + 0.016, -0.01),
        brim,
        brim * 0.97,
        q(28, 16, 8, 5),
      ),
      hatC,
      head,
      { flat: 0.85 },
    );
    b.add(
      tube(
        V(0, y0 + 0.01, -0.01),
        V(0, y0 + crown, -0.015),
        0.118,
        tallHat ? 0.1 : 0.098,
        q(21, 12, 6, 4),
      ),
      hatC,
      head,
      { flat: 0.95 },
    );
    if (fine)
      b.add(
        tube(
          V(0, y0 + 0.02, -0.01),
          V(0, y0 + 0.045, -0.011),
          0.121,
          0.117,
          12,
        ),
        look.prop === "fiddle" ? cloth.flame : look.second,
        head,
      );
    if (look.prop === "fiddle")
      b.add(
        box(
          V(0.08, y0 + 0.1, -0.06),
          V(0.015, 0.18, 0.04),
          new T.Euler(-0.5, 0, -0.5),
        ),
        cloth.flame,
        head,
      );
  }
}

/**
 * Skin on the body (neck, arms, hands, ears): a little warmer and deeper
 * than the base tone, as the painted face carries its own shading and
 * cheek colour; this keeps face, neck and hands one skin.
 */
function skinTone(look: Look) {
  return new T.Color(look.skin).lerp(new T.Color(0xa8644c), 0.2).multiplyScalar(0.92).getHex();
}

/** Hand frame helper: place geometry authored around the hand of a held arm. */
function handFrame(sx: number, side: 1 | -1, hold: Hold) {
  const elbow = V(side * (sx + 0.008), 1.11, 0),
    held = new T.Matrix4()
      .makeRotationFromEuler(
        new T.Euler(hold[0], -side * hold[3], side * hold[2], "XYZ"),
      )
      .multiply(new T.Matrix4().makeRotationX(hold[1]));
  // Bind-space point = elbow + hand offset + R^-1 * p, so that once the arm
  // takes the hold pose (rotation R), p is measured from the hand in body axes.
  return new T.Matrix4()
    .makeTranslation(elbow.x, elbow.y - 0.285, elbow.z + 0.01)
    .multiply(held.transpose());
}

function props(b: Builder, look: Look, fine: boolean, sx: number) {
  const p = look.prop,
    h = holds[p] ?? [],
    L = h[0] ? handFrame(sx, 1, HOLD[h[0]]) : null,
    R = h[1] ? handFrame(sx, -1, HOLD[h[1]]) : null,
    inL = rigid(FL),
    inR = rigid(FR),
    chest = rigid(CHEST),
    hips = rigid(HIPS),
    hero = b.lod === 0,
    q = (h: number, f: number, c: number, t: number) => [h, f, c, t][b.lod],
    lim = q(16, 8, 5, 4);
  const at = (m: T.Matrix4 | null) => (g: T.BufferGeometry) => {
    if (m) g.applyMatrix4(m);
    return g;
  };
  const l = at(L),
    r = at(R);
  /** A long pole through the right hand, vertical when held. */
  const shaft = (lo: number, hi: number, rad: number, c: number) =>
    b.add(
      r(tube(V(0, lo, 0.02), V(0, hi, 0.02), rad, rad * 0.9, lim)),
      c,
      inR,
      { flat: 0.9 },
    );
  switch (p) {
    case "linen":
      b.add(l(box(V(0.0, 0.02, -0.05), V(0.17, 0.03, 0.2))), linenWhite, inL, {
        flat: 0.95,
      });
      b.add(
        l(
          box(
            V(0.095, -0.07, -0.05),
            V(0.012, 0.18, 0.19),
            new T.Euler(0, 0, 0.12),
          ),
        ),
        linenWhite,
        inL,
        { flat: 0.85 },
      );
      break;
    case "sack":
      b.add(
        blob(
          V(-0.16, 1.47, -0.13),
          V(0.13, 0.18, 0.11),
          lim,
          6,
          new T.Euler(0.3, 0, -0.6),
        ),
        0xb39a70,
        chest,
        { dust: true, flat: 0.9 },
      );
      b.add(
        blob(V(-0.05, 1.62, -0.1), V(0.04, 0.05, 0.04), 6, 4),
        0xa48a62,
        chest,
      );
      break;
    case "ledger": {
      // A tall ledger held up against the chest in both hands (HOLD.clasp).
      const at = (g: T.BufferGeometry) => g.rotateX(-0.18).translate(0, 1.13, 0.27);
      b.add(at(box(V(0, 0, 0), V(0.22, 0.3, 0.05))), 0x6b2e22, chest, { flat: 0.9 });
      b.add(at(box(V(0.014, 0, 0), V(0.2, 0.285, 0.042))), 0xd8c9a4, chest, { flat: 1 });
      if (hero) b.add(at(box(V(0, 0.07, 0.027), V(0.12, 0.05, 0.004))), 0xb38a4a, chest, { flat: 1 });
      break;
    }
    case "jug": {
      // A big earthenware jug nestled against the belly: it hangs from the
      // chest (one stable anchor) and both hands are posed onto it (HOLD.hug,
      // HOLD.steady), the left palm under it, the right over its front.
      const jug = (g: T.BufferGeometry) => g.translate(-0.02, 1.06, 0.37);
      b.add(
        jug(
          lathe(
            hero
              ? [
                  [0.0, -0.11],
                  [0.06, -0.108],
                  [0.085, -0.08],
                  [0.1, -0.02],
                  [0.098, 0.04],
                  [0.08, 0.1],
                  [0.052, 0.14],
                  [0.042, 0.165],
                  [0.047, 0.18],
                  [0.05, 0.19],
                  [0.044, 0.192],
                ]
              : [
                  [0.0, -0.11],
                  [0.085, -0.09],
                  [0.1, 0.0],
                  [0.075, 0.1],
                  [0.045, 0.16],
                  [0.05, 0.19],
                ],
            lim + (hero ? 8 : 0),
          ),
        ),
        0x8f5d3b,
        chest,
        { flat: 0.9 },
      );
      if (b.lod <= 1)
        b.add(
          jug(ring(V(0.09, 0.1, 0), 0.05, 0.011, new T.Euler(0, 0, -0.3), hero ? 14 : 6, Math.PI * 1.25, V(0.8, 1.1, 1))),
          0x84543a,
          chest,
          { flat: 0.85 },
        );
      // The dark mouth inside the lip.
      if (hero) b.add(jug(blob(V(0, 0.188, 0), V(0.036, 0.004, 0.036), 12, 3)), 0x2a1c14, chest, { flat: 1 });
      break;
    }
    case "lantern":
      b.add(
        r(ring(V(0, -0.03, 0), 0.03, 0.006, new T.Euler(0, 0, 0), 6)),
        iron,
        inR,
      );
      b.add(r(box(V(0, -0.15, 0), V(0.11, 0.16, 0.11))), 0xffc66a, inR, {
        flat: 1.35,
      });
      b.add(r(box(V(0, -0.06, 0), V(0.13, 0.025, 0.13))), iron, inR, {
        flat: 0.8,
      });
      b.add(r(box(V(0, -0.24, 0), V(0.13, 0.025, 0.13))), iron, inR, {
        flat: 0.8,
      });
      break;
    case "satchel":
      b.add(
        box(
          V(0.24, 0.86, 0.03),
          V(0.07, 0.24, 0.28),
          new T.Euler(0, 0.25, 0.08),
        ),
        0x7c5634,
        hips,
        { flat: 0.85 },
      );
      b.add(
        box(
          V(0.27, 0.92, 0.03),
          V(0.03, 0.12, 0.29),
          new T.Euler(0, 0.25, 0.08),
        ),
        0x684629,
        hips,
        { flat: 0.8 },
      );
      b.add(
        box(
          V(0.02, 1.2, 0.148),
          V(0.045, 0.62, 0.015),
          new T.Euler(0.04, 0, 0.75),
        ),
        0x684629,
        chest,
        { flat: 0.85 },
      );
      b.add(
        box(
          V(0.02, 1.2, -0.13),
          V(0.045, 0.62, 0.015),
          new T.Euler(-0.04, 0, 0.75),
        ),
        0x684629,
        chest,
        { flat: 0.85 },
      );
      break;
    case "mortar":
      b.add(
        l(
          lathe(
            [
              [0, 0.0],
              [0.07, 0.01],
              [0.085, 0.07],
              [0.078, 0.075],
              [0.06, 0.025],
            ],
            lim,
          ),
        ),
        0x9d9484,
        inL,
        { flat: 0.95 },
      );
      b.add(
        r(tube(V(0.0, 0.02, 0.02), V(0.0, 0.17, 0.0), 0.016, 0.012, 5)),
        0x8b8172,
        inR,
      );
      break;
    case "bucket":
      b.add(
        r(
          lathe(
            [
              [0, -0.36],
              [0.1, -0.36],
              [0.115, -0.15],
              [0.112, -0.14],
            ],
            lim,
          ),
        ),
        wood,
        inR,
        { flat: 0.9 },
      );
      b.add(
        r(ring(V(0, -0.15, 0), 0.11, 0.007, new T.Euler(0, 0, 0), 8, Math.PI)),
        iron,
        inR,
      );
      break;
    case "hoop":
      // A barrel hoop held upright in front, a hand on each side of the rim.
      b.add(ring(V(0, 1.0, 0.3), 0.235, 0.014, new T.Euler(0.12, 0, 0), q(32, 18, 10, 6)), iron, chest, { flat: 0.9 });
      if (b.lod <= 1)
        b.add(ring(V(0, 1.0, 0.3), 0.222, 0.006, new T.Euler(0.12, 0, 0), q(32, 18, 10, 6)), 0x4a4440, chest, { flat: 0.8 });
      break;
    case "peel":
      shaft(-0.55, 1.15, 0.016, wood);
      b.add(r(box(V(0, 1.32, 0.02), V(0.3, 0.36, 0.016))), 0x9a7448, inR, {
        flat: 1.05,
        dust: true,
      });
      break;
    case "loaves":
      b.add(
        l(
          lathe(
            [
              [0, 0],
              [0.13, 0.01],
              [0.17, 0.1],
              [0.165, 0.11],
            ],
            lim,
            1,
            0.8,
          ),
        ),
        0xa0784a,
        inL,
        { flat: 0.95 },
      );
      for (let k = 0; k < 3; k++)
        b.add(
          l(
            blob(
              V(-0.07 + k * 0.07, 0.11, (k % 2) * 0.03),
              V(0.06, 0.04, 0.08),
              q(10, 6, 5, 4),
              q(6, 4, 3, 3),
            ),
          ),
          0xc28d4d,
          inL,
          { flat: 1.05 },
        );
      b.add(
        l(
          ring(
            V(0, 0.1, 0),
            0.15,
            0.008,
            new T.Euler(0, Math.PI / 2, 0),
            q(12, 8, 6, 4),
            Math.PI,
          ),
        ),
        0x8a6a3e,
        inL,
      );
      break;
    case "board":
      b.add(
        l(
          box(
            V(-0.06, 0.02, 0.06),
            V(0.3, 0.02, 0.24),
            new T.Euler(-0.45, 0, 0),
          ),
        ),
        0x7a5a3a,
        inL,
        { flat: 0.9 },
      );
      b.add(
        l(
          box(
            V(-0.06, 0.032, 0.06),
            V(0.24, 0.01, 0.2),
            new T.Euler(-0.45, 0, 0),
          ),
        ),
        0xe0d3b4,
        inL,
        { flat: 1 },
      );
      b.add(
        r(tube(V(0, 0, 0.0), V(0.02, 0.22, -0.02), 0.005, 0.004, 4)),
        0x403830,
        inR,
      );
      b.add(
        r(blob(V(0.02, 0.2, -0.02), V(0.012, 0.06, 0.006), 5, 4)),
        0xf1ece0,
        inR,
        { flat: 1.1 },
      );
      break;
    case "scales":
      b.add(
        r(tube(V(-0.18, -0.03, 0), V(0.18, -0.03, 0), 0.007, 0.007, 4)),
        brass,
        inR,
      );
      for (const s of [-1, 1]) {
        b.add(
          r(tube(V(s * 0.17, -0.03, 0), V(s * 0.17, -0.2, 0), 0.003, 0.003, 3)),
          0x6b604c,
          inR,
        );
        b.add(
          r(
            lathe(
              [
                [0, -0.22],
                [0.07, -0.2],
                [0.075, -0.19],
              ],
              8,
            ),
          ),
          brass,
          inR,
          { flat: 1 },
        );
      }
      break;
    case "tape":
      for (const s of [-1, 1])
        b.add(
          box(
            V(s * 0.07, 1.27, 0.15),
            V(0.026, 0.3, 0.008),
            new T.Euler(0.12, 0, s * 0.08),
          ),
          cloth.flame,
          chest,
          { flat: 1.05 },
        );
      b.add(
        ring(
          V(0, 1.44, 0.0),
          0.1,
          0.008,
          new T.Euler(Math.PI / 2 - 0.2, 0, 0),
          10,
        ),
        cloth.flame,
        chest,
      );
      // A rolled spare tape in the apron pocket, hands folded at the waist.
      b.add(blob(V(-0.11, 0.9, 0.235), V(0.035, 0.035, 0.018), q(10, 6, 5, 4), 3), cloth.flame, hips, { flat: 1 });
      break;
    case "pole":
      shaft(-0.9, 1.9, 0.022, darkWood);
      break;
    case "saw":
      b.add(r(box(V(0, -0.03, 0.06), V(0.03, 0.1, 0.11))), wood, inR);
      b.add(
        r(
          box(
            V(0, -0.07, 0.38),
            V(0.008, 0.13, 0.56),
            new T.Euler(-0.08, 0, 0),
          ),
        ),
        0x8d918e,
        inR,
        { flat: 1.1 },
      );
      break;
    case "keys":
      b.add(
        ring(V(-0.2, 0.87, 0.09), 0.07, 0.009, new T.Euler(0, 0.6, 0), q(14, 10, 8, 5)),
        brass,
        hips,
        { flat: 1.1 },
      );
      for (let k = 0; k < (q(5, 3, 2, 3)); k++)
        b.add(
          box(
            V(-0.2 - 0.05 + k * 0.025, 0.76, 0.1 + k * 0.012),
            V(0.012, 0.13, 0.006),
            new T.Euler(0, 0.6, (k - 2) * 0.12),
          ),
          brass,
          hips,
          { flat: 1.1 },
        );
      b.add(r(box(V(0, -0.02, 0.07), V(0.012, 0.012, 0.16))), brass, inR, {
        flat: 1.1,
      });
      b.add(
        r(
          ring(
            V(0, -0.02, -0.02),
            0.03,
            0.007,
            new T.Euler(0, Math.PI / 2, 0),
            6,
          ),
        ),
        brass,
        inR,
        { flat: 1.1 },
      );
      break;
    case "broom":
      shaft(-0.75, 0.55, 0.014, wood);
      b.add(
        r(
          lathe(
            [
              [0.02, -0.72],
              [0.09, -0.95],
              [0.0, -0.97],
            ],
            lim,
          ),
        ),
        0xa18a52,
        inR,
        { flat: 0.95 },
      );
      break;
    case "fiddle":
      b.add(
        l(blob(V(0, -0.27, 0.03), V(0.1, 0.17, 0.035), lim, 6)),
        0x8f4a26,
        inL,
        { flat: 1.05 },
      );
      b.add(l(box(V(0, -0.06, 0.03), V(0.03, 0.2, 0.03))), 0x3a2a1f, inL);
      b.add(
        r(tube(V(0, 0.02, 0.02), V(0, -0.58, 0.06), 0.006, 0.005, 4)),
        0x5a3d26,
        inR,
      );
      break;
    case "bolt": {
      // A cloth bolt carried on a diagonal across the body in both arms.
      const a = V(0.24, 1.0, 0.28),
        z = V(-0.24, 1.25, 0.25);
      b.add(tube(a, z, 0.075, 0.075, lim), 0xe4d5b0, chest, { flat: 1 });
      if (b.lod <= 2)
        for (const e of [a, z])
          b.add(blob(e, V(0.05, 0.05, 0.05), q(10, 6, 5, 4), 3), 0xcdbd96, chest, { flat: 1 });
      // The loose end of the cloth hanging from the low end.
      b.add(box(V(0.2, 0.84, 0.32), V(0.11, 0.3, 0.014), new T.Euler(0.08, 0.2, -0.05)), cloth.teal, chest, { flat: 1 });
      break;
    }
    case "shuttle":
      // A weaver's shuttle held in both hands in front of the waist.
      b.add(blob(V(0, 1.0, 0.27), V(0.15, 0.022, 0.03), q(14, 8, 6, 4), 4), 0x8a6238, chest, { flat: 0.9 });
      if (b.lod <= 1) {
        b.add(tube(V(-0.05, 1.0, 0.296), V(0.05, 1.0, 0.296), 0.012, 0.012, q(8, 5, 4, 3)), 0xe8dcc0, chest, { flat: 1.05 });
        b.add(tube(V(0.05, 1.0, 0.296), V(0.08, 0.86, 0.33), 0.002, 0.002, 3), 0xe8dcc0, chest, { flat: 1.05 });
      }
      break;
    case "whip":
      shaft(-0.15, 0.9, 0.012, darkWood);
      b.add(
        r(tube(V(0, 0.9, 0.02), V(0.15, 1.05, -0.2), 0.005, 0.004, 3)),
        0x3b2c20,
        inR,
      );
      b.add(
        r(tube(V(0.15, 1.05, -0.2), V(0.25, 0.8, -0.35), 0.004, 0.003, 3)),
        0x3b2c20,
        inR,
      );
      break;
    case "candles":
      b.add(
        r(tube(V(-0.12, -0.03, 0.0), V(0.12, -0.03, 0.0), 0.008, 0.008, 4)),
        wood,
        inR,
      );
      for (let k = 0; k < (q(5, 3, 2, 3)); k++) {
        const x = -0.1 + k * (0.2 / ((q(7, 4, 2, 3)) - 1)),
          len = 0.26 + (k % 2) * 0.05;
        b.add(
          r(
            tube(
              V(x, -0.04, 0.0),
              V(x * 1.15, -0.04 - len, 0.01),
              0.019,
              0.023,
              6,
            ),
          ),
          0xf0dfae,
          inR,
          { flat: 1.1 },
        );
      }
      break;
    case "rope":
      // A rope coil held flat against the chest, a hand on each side.
      for (const [rad, tr, tilt, c] of [[0.155, 0.03, 0, hemp], [0.125, 0.028, 0.04, 0x8f7650], [0.183, 0.026, -0.04, 0xa48c62]] as const)
        if (b.lod <= 1 || rad !== 0.183)
          b.add(ring(V(0, 1.1, 0.3), rad, tr, new T.Euler(0.15, tilt, 0), q(24, 14, 8, 5)), c, chest, { flat: 0.95 });
      if (b.lod <= 1) b.add(tube(V(0.03, 0.95, 0.31), V(0.06, 0.78, 0.33), 0.022, 0.02, 4), hemp, chest, { flat: 0.95 });
      break;
    case "scroll":
      b.add(
        r(tube(V(-0.14, 0.01, 0.04), V(0.14, 0.01, 0.04), 0.026, 0.026, lim)),
        0xe4d6b2,
        inR,
        { flat: 1.05 },
      );
      b.add(
        lathe(
          [
            [0, 0.74],
            [0.025, 0.76],
            [0.02, 0.86],
            [0.012, 0.88],
          ],
          6,
        ),
        0x2f2a25,
        hips,
        { m: new T.Matrix4().makeTranslation(-0.19, 0, 0.1) },
      );
      break;
    case "spade":
      shaft(-0.45, 0.75, 0.017, wood);
      b.add(r(box(V(0, -0.6, 0.02), V(0.19, 0.27, 0.02))), 0x6d6e68, inR, {
        flat: 1,
      });
      b.add(
        r(tube(V(-0.06, 0.78, 0.02), V(0.06, 0.78, 0.02), 0.014, 0.014, 4)),
        wood,
        inR,
      );
      break;
    case "laundry":
      b.add(
        lathe(
          [
            [0, 0.0],
            [0.17, 0.01],
            [0.2, 0.17],
            [0.19, 0.18],
          ],
          lim,
          1,
          0.75,
        ),
        0xa98a59,
        hips,
        { m: new T.Matrix4().makeTranslation(0.3, 0.83, 0.06), flat: 0.95 },
      );
      b.add(
        blob(V(0.3, 1.0, 0.06), V(0.16, 0.06, 0.12), lim, 5),
        linenWhite,
        hips,
        { flat: 1.05 },
      );
      break;
    case "staves":
      for (let k = 0; k < (q(10, 6, 3, 3)); k++)
        b.add(
          box(
            V(-0.05 + k * 0.03, 1.25, -0.17 - (k % 2) * 0.03),
            V(0.05, 0.95, 0.018),
            new T.Euler(0.08, 0, 0.55 + k * 0.02),
          ),
          0x9c7547,
          chest,
          { flat: 0.95 },
        );
      b.add(
        box(V(0.02, 1.25, -0.2), V(0.25, 0.03, 0.07), new T.Euler(0, 0, 0.55)),
        iron,
        chest,
      );
      break;
    case "herbs":
      b.add(
        l(
          lathe(
            [
              [0, 0],
              [0.16, 0.01],
              [0.19, 0.07],
              [0.18, 0.08],
            ],
            lim,
            1,
            0.65,
          ),
        ),
        0x9b7a48,
        inL,
        { flat: 0.95 },
      );
      for (let k = 0; k < (q(5, 3, 2, 3)); k++)
        b.add(
          l(
            blob(
              V(-0.1 + k * 0.05, 0.1, (k % 2) * 0.03 - 0.01),
              V(0.04, 0.07, 0.04),
              5,
              4,
            ),
          ),
          [0x5f7a3e, 0x7d8c4a, 0x8a6aa0][k % 3],
          inL,
          { flat: 1 },
        );
      break;
    case "staff":
      shaft(-0.95, 1.0, 0.018, darkWood);
      b.add(
        r(blob(V(0, 1.03, 0.02), V(0.035, 0.04, 0.035), 6, 5)),
        brass,
        inR,
        { flat: 1.1 },
      );
      break;
    case "bell":
      b.add(
        l(
          lathe(
            [
              [0, -0.03],
              [0.03, -0.05],
              [0.055, -0.12],
              [0.085, -0.2],
              [0.0, -0.2],
            ],
            lim,
          ),
        ),
        0xa1773c,
        inL,
        { flat: 1.1 },
      );
      b.add(
        r(tube(V(0, 0.02, 0), V(0, -0.2, 0.02), 0.012, 0.012, 4)),
        wood,
        inR,
      );
      b.add(r(box(V(0, -0.22, 0.02), V(0.1, 0.04, 0.04))), iron, inR);
      break;
    case "book": {
      // A heavy book held to the chest with both forearms.
      const at = (g: T.BufferGeometry) => g.rotateX(-0.25).translate(0, 1.1, 0.28);
      b.add(at(box(V(0, 0, 0), V(0.22, 0.27, 0.06))), 0x6a4228, chest, { flat: 0.95 });
      b.add(at(box(V(0.014, 0, 0), V(0.2, 0.255, 0.05))), 0xd8c9a4, chest, { flat: 1 });
      if (b.lod <= 1) b.add(at(box(V(-0.105, 0, 0), V(0.02, 0.275, 0.066))), 0x4e2f1c, chest, { flat: 0.9 });
      break;
    }
  }
}

/** Shared, tileable brush-stroke texture that breaks up flat cloth colour. */
let clothTex: T.CanvasTexture | null = null;
function clothTexture() {
  if (clothTex) return clothTex;
  const c = document.createElement("canvas"),
    n = 128;
  c.width = c.height = n;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#ebebeb";
  ctx.fillRect(0, 0, n, n);
  let seed = 9173;
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  ctx.lineCap = "round";
  for (let i = 0; i < 150; i++) {
    const x = rnd() * n,
      y = rnd() * n,
      len = 14 + rnd() * 30,
      a = Math.PI / 2 + (rnd() - 0.5) * 0.5,
      light = rnd() > 0.5;
    ctx.strokeStyle = light
      ? "rgba(255,250,240," + (0.05 + rnd() * 0.08) + ")"
      : "rgba(60,50,45," + (0.03 + rnd() * 0.05) + ")";
    ctx.lineWidth = 4 + rnd() * 7;
    // Draw with wrap-around so the texture tiles.
    for (const dx of [-n, 0, n])
      for (const dy of [-n, 0, n]) {
        ctx.beginPath();
        ctx.moveTo(x + dx, y + dy);
        ctx.lineTo(x + dx + Math.cos(a) * len, y + dy + Math.sin(a) * len);
        ctx.stroke();
      }
  }
  clothTex = new T.CanvasTexture(c);
  clothTex.colorSpace = T.SRGBColorSpace;
  clothTex.wrapS = clothTex.wrapT = T.RepeatWrapping;
  return clothTex;
}

/* ---------------------------------------------------------------- Face */

class FaceCanvas {
  canvas = document.createElement("canvas");
  ctx: CanvasRenderingContext2D;
  tex: T.CanvasTexture;
  eyes: Eyes = 0;
  mouth: Mouth = 0;
  scale = 1;
  look: Look;
  id: number;
  constructor(look: Look, id: number) {
    this.look = look;
    this.id = id;
    this.canvas.width = FACE_W;
    this.canvas.height = FACE_H;
    this.ctx = this.canvas.getContext("2d")!;
    this.tex = new T.CanvasTexture(this.canvas);
    this.tex.colorSpace = T.SRGBColorSpace;
    this.tex.anisotropy = 4;
    this.paint();
  }
  paint() {
    paintFace(this.ctx, this.look, this.id, this.eyes, this.mouth);
    const art = faceArt(this.id, () => this.paint());
    if (art) paintFaceArt(this.ctx, this.look, art, this.id, this.eyes, this.mouth);
    this.tex.needsUpdate = true;
  }
  set(eyes: Eyes, mouth: Mouth) {
    if (eyes === this.eyes && mouth === this.mouth) return false;
    this.eyes = eyes;
    this.mouth = mouth;
    this.paint();
    return true;
  }
  /** Paint at a higher resolution for close-ups. */
  sharpen() {
    if (this.scale === 2) return;
    this.scale = 2;
    this.canvas.width = FACE_W * 2;
    this.canvas.height = FACE_H * 2;
    this.tex.dispose();
    this.tex.image = this.canvas;
    this.paint();
  }
}

/* --------------------------------------------------------------- Poses */

type Rot = [number, number, number];
type Frame = { r: Rot[]; hy: number; hx: number };
const blank = (): Frame => ({
  r: Array.from({ length: 11 }, () => [0, 0, 0] as Rot),
  hy: 0,
  hx: 0,
});

export type Drive = {
  /** Shared pose name or "walk". */
  mode: Pose | "walk";
  /** Seat height for sitting. */
  seat?: number;
  /** Seconds since start (real time). */
  t: number;
  dt: number;
  /** Walk phase in radians. */
  phase: number;
  /** Idle and work loops animate. */
  motion: boolean;
  /** Head yaw and pitch relative to the body. */
  look: number;
  lookUp: number;
  speaking: boolean;
};

const WORKS: Record<Work, (f: Frame, t: number, w: number) => void> = {
  fold: (f, t) => {
    arm(f, 1, -0.35 + 0.15 * Math.sin(t * 1.6), -1.35, -0.15);
    arm(
      f,
      -1,
      -0.45 + 0.2 * Math.sin(t * 1.6 + 1),
      -1.2 + 0.25 * Math.sin(t * 1.6),
      0.15,
    );
    f.r[CHEST][0] += 0.12;
    f.r[HEAD][0] += 0.2;
  },
  scoop: (f, t) => {
    const s = Math.sin(t * 1.5);
    arm(f, 1, -0.5 - 0.35 * s, -0.7, -0.1);
    arm(f, -1, -0.5 - 0.35 * s, -0.7, 0.1);
    f.r[CHEST][0] += 0.3 + 0.15 * s;
    f.r[HEAD][0] -= 0.1;
  },
  write: (f, t) => {
    arm(f, 1, -0.3, -1.3, -0.08);
    arm(
      f,
      -1,
      -0.45 + 0.04 * Math.sin(t * 7),
      -1.35 + 0.06 * Math.sin(t * 5.3),
      0.2,
    );
    f.r[HEAD][0] += 0.35;
  },
  wipe: (f, t) => {
    arm(f, 1, -0.45, -1.2, -0.15);
    arm(
      f,
      -1,
      -0.55 + 0.12 * Math.cos(t * 3),
      -1.25 + 0.12 * Math.sin(t * 3),
      0.25,
    );
    f.r[HEAD][0] += 0.15;
  },
  lamp: (f, t) => {
    arm(f, -1, -1.2 + 0.08 * Math.sin(t * 1.2), -0.5, 0.05);
    f.r[HEAD][0] -= 0.25;
  },
  carry: (f, t) => {
    arm(f, 1, -0.2, -1.4, 0.05);
    arm(f, -1, -0.15, -0.3, 0.1);
    f.r[CHEST][1] += 0.08 * Math.sin(t * 0.6);
  },
  grind: (f, t) => {
    arm(f, 1, -0.3, -1.3, -0.12);
    arm(
      f,
      -1,
      -0.35 + 0.1 * Math.cos(t * 3.4),
      -1.25 + 0.12 * Math.sin(t * 3.4),
      0.3,
    );
    f.r[HEAD][0] += 0.3;
  },
  scrub: (f, t) => {
    const s = Math.sin(t * 3.2);
    arm(f, -1, -0.8 + 0.3 * s, -0.5, 0.1);
    arm(f, 1, -0.5, -0.6, 0.05);
    f.r[CHEST][0] += 0.45;
    f.r[CHEST][1] += 0.1 * s;
  },
  hammer: (f, t) => {
    const s = Math.max(0, Math.sin(t * 3.4));
    arm(f, -1, -0.6 - 0.9 * s, -1.2 + 0.4 * s, 0.1);
    arm(f, 1, -0.45, -0.9, -0.1);
    f.r[CHEST][0] += 0.25;
    f.r[HEAD][0] += 0.3;
  },
  peel: (f, t) => {
    const s = Math.sin(t * 1.4);
    arm(f, -1, -0.5 - 0.35 * s, -1.0 + 0.3 * s, 0.1);
    arm(f, 1, -0.5 - 0.3 * s, -0.8, -0.2);
    f.r[CHEST][0] += 0.15 + 0.08 * s;
  },
  weave: (f, t) => {
    const s = Math.sin(t * 2.2);
    arm(f, -1, -0.6, -1.0 + 0.25 * s, -0.1 + 0.45 * s);
    arm(f, 1, -0.6, -1.0, 0.1);
    f.r[HEAD][0] += 0.25;
    f.r[HEAD][1] += 0.2 * s;
  },
  give: (f, t) => {
    const s = 0.5 + 0.5 * Math.sin(t * 0.9);
    arm(f, 1, -0.4 - 0.6 * s, -1.2 + 0.6 * s, -0.1);
    f.r[CHEST][0] += 0.1 * s;
  },
  weigh: (f, t) => {
    arm(f, -1, -1.05 + 0.04 * Math.sin(t * 1.3), -0.75, 0.05);
    arm(f, 1, -0.3, -1.2, -0.1);
    f.r[HEAD][0] -= 0.12;
  },
  sew: (f, t) => {
    const s = Math.max(0, Math.sin(t * 2.4));
    arm(f, 1, -0.35, -1.3, -0.12);
    arm(f, -1, -0.45 - 0.35 * s, -1.25 + 0.5 * s, 0.25 - 0.4 * s);
    f.r[HEAD][0] += 0.35;
  },
  pole: (f, t) => {
    const s = Math.sin(t * 1.1);
    arm(f, -1, -0.6 - 0.25 * s, -0.7 + 0.3 * s, 0.1);
    arm(f, 1, -0.7 - 0.25 * s, -0.5, -0.25);
    f.r[CHEST][0] += 0.2 + 0.15 * s;
  },
  saw: (f, t) => {
    const s = Math.sin(t * 3);
    arm(f, -1, -0.55 + 0.35 * s, -0.75 - 0.35 * s, 0.05);
    arm(f, 1, -0.4, -0.6, 0.05);
    f.r[CHEST][0] += 0.4;
    f.r[HEAD][0] += 0.2;
  },
  keys: (f, t) => {
    arm(f, -1, -0.55, -1.25 + 0.15 * Math.sin(t * 5), 0.1);
    f.r[HEAD][0] += 0.3;
  },
  sweep: (f, t) => {
    const s = Math.sin(t * 2.2);
    arm(f, -1, -0.45, -0.9, 0.25 + 0.3 * s);
    arm(f, 1, -0.6, -0.8, -0.3 + 0.25 * s);
    f.r[CHEST][0] += 0.3;
    f.r[CHEST][1] += 0.25 * s;
  },
  fiddle: (f, t) => {
    const s = Math.sin(t * 2.6);
    arm(f, 1, -1.3, -1.6, 0.35);
    arm(f, -1, -0.6, -1.0 + 0.5 * s, 0.25 + 0.3 * s);
    f.r[HEAD][2] += 0.25;
    f.r[HEAD][1] += 0.3;
    f.r[CHEST][1] += 0.08 * s;
  },
  show: (f, t) => {
    const s = 0.5 + 0.5 * Math.sin(t * 1.1);
    arm(f, 1, -0.5 - 0.5 * s, -0.6, 0.05);
    arm(f, -1, -0.6 - 0.4 * s, -0.6, -0.05);
  },
  whip: (f, t) => {
    const s = Math.max(0, Math.sin(t * 1.6));
    arm(f, -1, -0.5 - 1.2 * s, -1.0 + 0.6 * s, 0.1);
  },
  dip: (f, t) => {
    const s = Math.sin(t * 1.5);
    arm(f, -1, -0.5 - 0.2 * s, -0.9 - 0.3 * s, 0.05);
    arm(f, 1, -0.4, -1.1, -0.1);
    f.r[CHEST][0] += 0.25;
    f.r[HEAD][0] += 0.25;
  },
  twist: (f, t) => {
    const s = Math.sin(t * 4);
    arm(f, 1, -0.55, -1.1 + 0.2 * s, -0.1);
    arm(f, -1, -0.55, -1.1 - 0.2 * s, 0.1);
    f.r[FL][1] += 0.6 * s;
    f.r[FR][1] -= 0.6 * s;
    f.r[HEAD][0] += 0.2;
  },
  dig: (f, t) => {
    const s = Math.sin(t * 1.3);
    arm(f, -1, -0.7 - 0.35 * s, -0.6, 0.05);
    arm(f, 1, -0.8 - 0.3 * s, -0.4, -0.3);
    f.r[CHEST][0] += 0.45 + 0.2 * s;
    f.r[TR][0] -= 0.25;
    f.r[SR][0] += 0.3;
  },
  wring: (f, t) => {
    const s = Math.sin(t * 2.5);
    arm(f, 1, -0.55, -1.05, -0.18);
    arm(f, -1, -0.55, -1.05, 0.18);
    f.r[FL][1] += 0.7 * s;
    f.r[FR][1] += 0.7 * s;
    f.r[CHEST][0] += 0.15;
  },
  tap: (f, t) => {
    const s = Math.max(0, Math.sin(t * 2));
    arm(f, -1, -0.35 - 0.25 * s, -1.0 + 0.2 * s, 0.1);
    f.r[HEAD][0] += 0.15;
  },
  read: (f, t) => {
    arm(f, 1, -0.6, -1.2, -0.2);
    arm(f, -1, -0.3, -1.0, 0.1);
    f.r[HEAD][0] += 0.4 + 0.03 * Math.sin(t * 0.5);
  },
};
function arm(
  f: Frame,
  side: 1 | -1,
  x: number,
  elbow: number,
  out: number,
  twist = 0,
) {
  const u = side > 0 ? UL : UR,
    e = side > 0 ? FL : FR;
  f.r[u][0] = x;
  f.r[u][1] = -side * twist;
  f.r[u][2] = side * out;
  f.r[e][0] = elbow;
}

export class Figure {
  g = new T.Group();
  bones: T.Bone[] = [];
  /** Body, hair and head shape per level of detail (0 finest .. 3 coarsest). */
  levels: ({ body: T.SkinnedMesh; hair?: T.SkinnedMesh; head: T.BufferGeometry; triangles: number } | undefined)[] = [];
  /** The level shown now. */
  level: Lod = 1;
  /** Seconds since the level last changed (for the hold in lod.ts). */
  held = 0;
  /** The soft ground shadow under the resident, set by the world. */
  contact: T.Object3D | null = null;
  head: T.Mesh;
  face: FaceCanvas;
  look: Look;
  material: T.MeshStandardMaterial;
  headMaterial: T.MeshStandardMaterial;
  hairMaterial: T.MeshStandardMaterial;
  private skeleton: T.Skeleton;
  private shadows = true;
  cur = blank();
  /** Runtime state used by the world. */
  yaw = 0;
  headYaw = 0;
  headPitch = 0;
  phase = 0;
  nextBlink = 2;
  blinkT = -1;
  mouthT = 0;
  stand: {
    x: number;
    z: number;
    y: number;
    face: number;
    pose: Pose;
    seat?: number;
  } | null = null;
  aimed = false;
  id: number;
  constructor(id: number) {
    this.id = id;
    const look = (this.look = looks[id % looks.length]);
    this.nextBlink = 1 + ((id * 0.37) % 3);
    // Bones in bind pose.
    const J = joints(look),
      sx = J.sx,
      lx = J.lx;
    const place: [number, T.Vector3][] = [
      [-1, V(0, 0.95, 0)],
      [HIPS, V(0, 0.18, 0)],
      [CHEST, V(0, NECK_Y - 1.13, 0)],
      [CHEST, V(sx, J.shoulderY - 1.13, 0)],
      [UL, V(0.006, J.elbowY - J.shoulderY, 0.006)],
      [CHEST, V(-sx, J.shoulderY - 1.13, 0)],
      [UR, V(-0.006, J.elbowY - J.shoulderY, 0.006)],
      [HIPS, V(lx, J.hipY - 0.95, 0)],
      [TL, V(0, J.kneeY - J.hipY, 0.012)],
      [HIPS, V(-lx, J.hipY - 0.95, 0)],
      [TR, V(0, J.kneeY - J.hipY, 0.012)],
    ];
    for (const [parent, p] of place) {
      const bone = new T.Bone();
      bone.position.copy(p);
      if (parent >= 0) this.bones[parent].add(bone);
      this.bones.push(bone);
    }
    this.bones[HEAD].rotation.order = "YXZ";
    this.bones[CHEST].rotation.order = "YXZ";
    this.g.add(this.bones[HIPS]);
    this.g.updateMatrixWorld(true);
    this.skeleton = new T.Skeleton(this.bones);
    // Head size is set after binding, so the head, hair and headwear all
    // grow together from the neck.
    this.bones[HEAD].scale.setScalar(look.headScale ?? 1);
    // A short neck: the head settles down into the shoulders.
    this.bones[HEAD].position.y -= look.neckDrop ?? 0;
    this.material = new T.MeshStandardMaterial({
      vertexColors: true,
      map: clothTexture(),
      roughness: 0.9,
      side: T.DoubleSide,
    });
    // Hair: painted strands with soft, see-through tips.
    this.hairMaterial = new T.MeshStandardMaterial({
      vertexColors: true,
      map: hairTexture(look.hair, look.hairStyle === "curly", id),
      alphaTest: 0.42,
      side: T.DoubleSide,
      roughness: 0.78,
    });
    // Levels 1-3 now; the close-up (0) only when someone first comes close.
    for (const l of [1, 2, 3] as Lod[]) this.ensure(l);
    this.levels[1]!.body.visible = true;
    if (this.levels[1]!.hair) this.levels[1]!.hair.visible = true;
    this.face = new FaceCanvas(look, id);
    this.headMaterial = new T.MeshStandardMaterial({
      map: this.face.tex,
      roughness: 0.85,
    });
    this.head = new T.Mesh(this.levels[1]!.head, this.headMaterial);
    this.head.castShadow = true;
    // Head mesh is authored in figure space; parent it to the head bone.
    this.head.position.set(0, -NECK_Y, 0);
    this.bones[HEAD].add(this.head);
    this.g.scale.setScalar(look.tall * 0.98);
  }
  /** Build one level's meshes (hidden) if it does not exist yet. */
  private ensure(l: Lod) {
    const have = this.levels[l];
    if (have) return have;
    const built = buildBody(this.look, this.id, l),
      head = headGeometry(this.look, l),
      body = new T.SkinnedMesh(built.build(), this.material),
      meshes: T.SkinnedMesh[] = [body];
    let hair: T.SkinnedMesh | undefined;
    if (built.hair?.triangles) {
      hair = new T.SkinnedMesh(built.hair.build(), this.hairMaterial);
      meshes.push(hair);
    }
    for (const m of meshes) {
      // Bind to the pose the skeleton was made in (identity bind matrix).
      // Without a matrix, bind() would recompute the bone inverses from the
      // current pose: wrong for a level built later, mid-animation, and it
      // would undo the head size set after the skeleton was made.
      m.bind(this.skeleton, new T.Matrix4());
      m.castShadow = this.shadows;
      m.frustumCulled = true;
      m.boundingSphere = new T.Sphere(V(0, 0.9, 0), 1.6);
      m.visible = false;
      this.g.add(m);
    }
    const level = {
      body,
      hair,
      head,
      triangles: built.triangles + (built.hair?.triangles ?? 0) + head.index!.count / 3,
    };
    this.levels[l] = level;
    return level;
  }
  /** Triangles of the level shown now (body, head and hair). */
  get triangles() {
    return this.levels[this.level]!.triangles;
  }
  /** Triangles at a level, building it if needed. */
  trianglesAt(l: Lod) {
    return this.ensure(l).triangles;
  }
  /** Show one level of detail; true/false keep the old near/far meaning. */
  setLod(l: Lod | boolean) {
    const want: Lod = l === true ? 2 : l === false ? 1 : l;
    if (want === this.level) return;
    const from = this.levels[this.level]!,
      to = this.ensure(want);
    from.body.visible = false;
    if (from.hair) from.hair.visible = false;
    to.body.visible = true;
    if (to.hair) to.hair.visible = true;
    this.head.geometry = to.head;
    this.level = want;
    this.held = 0;
    if (this.contact) this.contact.visible = want <= 2;
    this.setShadows(this.shadows);
  }
  /**
   * Whether the body casts shadows: off while walking, and off for the two
   * distant levels (a shadow a few pixels long is not worth two draw calls).
   */
  setShadows(on: boolean) {
    this.shadows = on;
    const cast = on && this.level <= 1;
    for (const v of this.levels) if (v) v.body.castShadow = cast;
    this.head.castShadow = cast;
  }
  setAimed(on: boolean) {
    this.aimed = on;
    for (const m of [this.material, this.headMaterial, this.hairMaterial]) {
      m.emissive.set(on ? 0x5a4126 : 0x000000);
      m.emissiveIntensity = on ? 0.55 : 1;
    }
  }
  /** Advance blinking and mouth shapes. Returns true when the face changed. */
  faceTick(dt: number, speaking: boolean, near: boolean) {
    this.nextBlink -= dt;
    if (this.nextBlink <= 0) {
      this.blinkT = 0;
      this.nextBlink =
        2.2 + ((this.id * 1.7 + performance.now() * 0.0013) % 3.6);
    }
    let eyes: Eyes = 0;
    if (this.blinkT >= 0) {
      this.blinkT += dt;
      eyes =
        this.blinkT < 0.05
          ? 1
          : this.blinkT < 0.12
            ? 2
            : this.blinkT < 0.17
              ? 1
              : 0;
      if (this.blinkT >= 0.17) this.blinkT = -1;
    }
    let mouth: Mouth = 0;
    if (speaking) {
      this.mouthT += dt;
      const k = Math.floor(this.mouthT * 9);
      mouth = ([1, 2, 1, 0, 2, 1, 1, 0, 2, 0] as Mouth[])[(k + this.id) % 10];
    }
    if (!near) return false;
    return this.face.set(eyes, mouth);
  }
  /** Compute the pose for this frame and apply it to the bones. */
  animate(d: Drive) {
    const look = this.look,
      f = blank(),
      t = d.motion ? d.t + this.id * 1.37 : this.id * 1.37,
      h = holds[look.prop] ?? [],
      stoop = look.stoop;
    // Base stance.
    // Relaxed arms: slightly forward, elbows a little bent, close to the body.
    arm(f, 1, 0.07, -0.3, 0.05, 0.25);
    arm(f, -1, 0.07, -0.3, 0.05, 0.25);
    f.r[CHEST][0] = 0.1 * stoop;
    f.r[HEAD][0] = -0.12 * stoop;
    if (stoop > 0) {
      f.r[TL][0] = -0.05 * stoop;
      f.r[TR][0] = -0.05 * stoop;
      f.r[SL][0] = 0.08 * stoop;
      f.r[SR][0] = 0.08 * stoop;
    }
    const applyHolds = (keepRight = false, keepLeft = false) => {
      if (h[0] && !keepLeft) arm(f, 1, ...HOLD[h[0]]);
      if (h[1] && !keepRight) arm(f, -1, ...HOLD[h[1]]);
    };
    const mode = d.mode;
    if (mode === "walk") {
      const p = d.phase,
        long =
          look.garment === "dress" ||
          (look.garment === "cloak" && look.sex === "f" && !look.short),
        amp = long ? 0.36 : 0.46,
        s = Math.sin(p),
        c = Math.cos(p);
      f.r[TL][0] = -amp * s - 0.05;
      f.r[TR][0] = amp * s - 0.05;
      f.r[SL][0] = 0.15 + 0.55 * Math.max(0, -Math.sin(p - 0.9));
      f.r[SR][0] = 0.15 + 0.55 * Math.max(0, Math.sin(p - 0.9));
      f.hy = -0.025 * Math.abs(c) + 0.01;
      f.r[HIPS][1] = 0.08 * s;
      f.r[CHEST][1] = -0.1 * s;
      f.r[CHEST][0] += 0.05;
      arm(f, 1, 0.32 * s, -0.25 - 0.15 * Math.max(0, -s), 0.08);
      arm(f, -1, -0.32 * s, -0.25 - 0.15 * Math.max(0, s), 0.08);
      applyHolds();
      if (
        look.prop === "satchel" ||
        look.prop === "staves" ||
        look.prop === "sack"
      )
        arm(f, -1, -0.2, -1.3, 0.05);
    } else if (mode === "sit") {
      const seat = d.seat ?? 0.48;
      f.hy = seat + 0.07 - 0.95;
      f.r[TL][0] = -1.5;
      f.r[TR][0] = -1.5;
      f.r[SL][0] = 1.45;
      f.r[SR][0] = 1.45;
      f.r[TL][2] = 0.06;
      f.r[TR][2] = -0.06;
      f.r[CHEST][0] = 0.12 + 0.12 * stoop;
      arm(f, 1, -0.45, -0.95, -0.05);
      arm(f, -1, -0.45, -0.95, 0.05);
      if (d.motion) f.r[CHEST][0] += 0.015 * Math.sin(t * 1.4);
      if (["read", "sew", "write", "weave", "fiddle"].includes(look.work))
        WORKS[look.work](f, t, 1);
      else applyHolds();
    } else if (mode === "work") {
      applyHolds();
      WORKS[look.work](f, t, 1);
      // Weight shift while working.
      f.hx = 0.012 * Math.sin(t * 0.7);
    } else if (mode === "talk") {
      applyHolds(false, false);
      const free = h[1] ? (h[0] ? 0 : 1) : -1;
      if (free !== 0) {
        const s = free as 1 | -1;
        arm(
          f,
          s,
          -0.35 + 0.12 * Math.sin(t * 2.1),
          -1.0 + 0.3 * Math.sin(t * 2.7),
          s * -0.1,
        );
      }
      f.r[HEAD][0] += 0.04 * Math.sin(t * 2.3);
      f.hx = 0.015 * Math.sin(t * 0.6);
    } else if (mode === "listen") {
      arm(f, 1, -0.12, -0.95, 0.02, 0.75);
      arm(f, -1, -0.12, -0.95, 0.02, 0.75);
      applyHolds();
      f.r[HEAD][2] = 0.08;
      f.hx = 0.02 * Math.sin(t * 0.5);
    } else if (mode === "give") {
      applyHolds(true);
      arm(f, -1, -1.15, -0.35, -0.1);
      f.r[CHEST][0] += 0.12;
    } else if (mode === "carry") {
      arm(f, 1, -0.3, -1.4, 0.05, 0.4);
      arm(f, -1, -0.3, -1.4, 0.05, 0.4);
      applyHolds();
    } else {
      // Idle with weight shift.
      applyHolds();
      const w = Math.sin(t * 0.45);
      f.hx = 0.028 * w;
      f.r[HIPS][2] = -0.035 * w;
      f.r[CHEST][2] = 0.03 * w;
      f.r[w > 0 ? SR : SL][0] += 0.12 * Math.abs(w);
      f.r[w > 0 ? TR : TL][0] -= 0.06 * Math.abs(w);
      f.r[CHEST][0] += 0.012 * Math.sin(t * 1.6);
      f.r[HEAD][1] += 0.18 * Math.sin(t * 0.21);
    }
    if (mode === "lean") {
      f.r[CHEST][0] -= 0.06;
      f.r[TL][0] = -0.25;
      f.r[SL][0] = 0.35;
    }
    // Head: look target relative to the body.
    f.r[HEAD][1] += d.look;
    f.r[HEAD][0] += d.lookUp;
    if (d.speaking) f.r[HEAD][0] += 0.03 * Math.sin(d.t * 5.1);
    // Blend toward the target frame.
    const k = 1 - Math.exp(-d.dt * (mode === "walk" ? 18 : 7)),
      c = this.cur;
    for (let i = 0; i < 11; i++)
      for (let j = 0; j < 3; j++) c.r[i][j] += (f.r[i][j] - c.r[i][j]) * k;
    c.hy += (f.hy - c.hy) * k;
    c.hx += (f.hx - c.hx) * k;
    for (let i = 0; i < 11; i++) {
      const b = this.bones[i],
        r = c.r[i];
      b.rotation.x = r[0];
      b.rotation.y = r[1];
      b.rotation.z = r[2];
    }
    this.bones[HIPS].position.set(c.hx, 0.95 + c.hy, 0);
  }
  /** Snap straight to the current target (no blending). */
  settle(d: Drive) {
    this.animate({ ...d, dt: 10 });
  }
}

export function person(id: number) {
  return new Figure(id);
}
export type Actor = Figure;
