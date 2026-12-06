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
import { loft, joints, torsoSections, armSections, legSections, type Section } from "./anatomy.ts";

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
  constructor(
    seed: number,
    public dust = false,
  ) {
    this.seed = seed;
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
export function headGeometry(look: Look, fine: boolean) {
  const lons = fine
      ? [-180, -120, -78, -50, -32, -19, -8, 0, 8, 19, 32, 50, 78, 120, 180]
      : [-180, -120, -70, -35, -12, 0, 12, 35, 70, 120, 180],
    cols = fine
      ? [0, 24, 46, 64, 78, 89, 99, 107, 115, 123, 133, 146, 162, 180]
      : [0, 30, 60, 85, 105, 125, 150, 180];
  const fc = look.face,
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
};
/** Which hand holds what: [left hold, right hold] (undefined = free). */
const holds: Partial<Record<Prop, [string?, string?]>> = {
  linen: ["front", "cradle"],
  ledger: ["front", "cradle"],
  jug: [undefined, "down"],
  lantern: [undefined, "lamp"],
  mortar: ["front", "front"],
  bucket: [undefined, "down"],
  hoop: ["down", "down"],
  peel: [undefined, "pole"],
  shuttle: [undefined, "front"],
  loaves: ["front", "cradle"],
  board: ["front", "front"],
  scales: [undefined, "raise"],
  tape: ["front", "cradle"],
  pole: [undefined, "pole"],
  saw: [undefined, "down"],
  keys: [undefined, "tuck"],
  broom: [undefined, "pole"],
  fiddle: ["down", "down"],
  bolt: ["tuck"],
  whip: [undefined, "pole"],
  candles: [undefined, "down"],
  scroll: [undefined, "front"],
  spade: [undefined, "pole"],
  laundry: ["hip"],
  herbs: ["front", "cradle"],
  staff: [undefined, "pole"],
  bell: ["down", "down"],
  book: ["front", "pole"],
};

const wood = 0x7a5636,
  darkWood = 0x4f3a28,
  iron = 0x4a4b4a,
  brass = 0xb08a45,
  boot = 0x3f3229,
  hemp = 0xa58b5e,
  linenWhite = 0xe6dccb;

export function buildBody(look: Look, id: number, fine: boolean) {
  const b = new Builder(id * 131 + (fine ? 7 : 3), false);
  b.hair = new Builder(id * 17 + 5, false);
  const
    // Garments drawn around the chest scale to its width (0.19 m reference).
    w = torsoSections(look, 0.008)[5][3] / 0.19,
    seg = fine ? 10 : 7,
    lim = fine ? 7 : 5,
    J = joints(look),
    sx = J.sx,
    female = look.sex === "f",
    g = look.garment,
    inner = g === "cloak" ? (look.under ?? look.main) : look.main,
    sleeve = look.sleeve ?? inner,
    waistY = 0.98,
    hem =
      g === "coat"
        ? 0.3
        : g === "tunic"
          ? 0.6
          : g === "dress" || (g === "cloak" && female && !look.short)
            ? 0.12
            : 0.6,
    skirtLong = hem < 0.2,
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
  b.add(loft(torsoSections(look, 0.008), fine ? 12 : 8, { round: 2.3, capTop: true }), inner, torsoW);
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
    skirtRows: [number, number, number, number, number][] = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5,
      y = waistY + 0.02 + (hem - waistY - 0.02) * t,
      k = t ** 1.35;
    skirtRows.push([0, y, 0.006 * t, hipW + 0.004 + flare * k, hipD + 0.006 + flare * 0.8 * k]);
  }
  const folds = (a: number, t: number) =>
    1 + t * (0.055 * Math.sin(a * 9 + 0.6) + 0.025 * Math.sin(a * 4 + 1.3));
  const skirtC = g === "dress" ? (look.skirt ?? inner) : inner;
  b.add(loft(skirtRows, fine ? 16 : 10, { round: 2.1, wobble: folds }), skirtC, skirtW, {
    folds: 0.12,
  });
  if (fine) {
    const [, hy, hz, hx, hd] = skirtRows[5];
    b.add(
      loft(
        [
          [0, hy + 0.001, hz, hx * 0.99, hd * 0.99],
          [0, hy + 0.05, hz, hx * 0.75, hd * 0.75],
        ],
        20,
        { wobble: (a) => folds(a, 1) },
      ),
      skirtC,
      skirtW,
      { flat: 0.5 },
    );
  }
  // Belt.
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
      const [x, , z, rx, rz] = skirtRows.find(([, y]) => y < bottom) ?? skirtRows[5];
      panel.push([x, bottom, z, rx + 0.01, rz + 0.012]);
    }
    b.add(loft(panel, fine ? 8 : 4, { ...front, wobble: (a, t) => folds(a, t * 0.6) }), look.apron, skirtW, {
      folds: 0.08,
    });
    const bib = torsoSections(look, 0.016).filter(([, y]) => y >= 0.98 && y <= bibTop + 0.001);
    b.add(loft(bib, fine ? 6 : 3, { phiStart: -0.62, phiLen: 1.24 }), look.apron, torsoW);
    if (fine)
      for (const s of [-1, 1])
        b.add(
          tube(V(s * 0.075, bibTop, 0.1), V(s * 0.06, 1.45, 0.02), 0.008, 0.008, 3),
          look.apron,
          rigid(CHEST),
        );
  }
  // Cloak: back cape and mantle, or a gathered cowl.
  if (g === "cloak") {
    b.add(
      lathe(
        [
          [0.2, 1.42],
          [0.235, 1.3],
          [0.27, 1.0],
          [0.3, 0.62],
        ],
        fine ? 10 : 6,
        w,
        0.85,
        Math.PI * 0.55,
        Math.PI * 0.9,
      ),
      look.main,
      byHeight(HIPS, CHEST, 0.75, 1.15),
      { folds: 0.22 },
    );
    if (look.cowl)
      b.add(
        lathe(
          [
            [0.075, 1.48],
            [0.13, 1.515],
            [0.2, 1.49],
            [0.245, 1.42],
            [0.26, 1.33],
            [0.235, 1.25],
            [0.18, 1.23],
          ],
          fine ? 14 : 8,
          w,
          0.85,
        ),
        look.main,
        rigid(CHEST),
      );
    else
      b.add(
        lathe(
          [
            [0.08, 1.48],
            [0.2, 1.42],
            [0.25, 1.3],
            [0.27, 1.16],
          ],
          fine ? 14 : 8,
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
    look.skin,
    byHeight(CHEST, HEAD, 1.43, 1.5),
  );
  // Arms: sleeve to the elbow, forearm (sleeve or bare when rolled), mitten hand.
  const armSeg = fine ? 7 : 5,
    blobSeg = fine ? 6 : 4;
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
      fore = look.rolled ? look.skin : sleeve;
    // Rounded shoulder cap over the joint.
    b.add(
      blob(V(s * (J.sx - 0.006), J.shoulderY - 0.035, -0.004), V(0.062, 0.06, 0.064), 6, 4),
      sleeve,
      armW,
    );
    b.add(loft(secs.slice(0, 5), armSeg, { round: 2.1 }), sleeve, armW);
    b.add(
      loft(
        look.rolled ? armSections(look, s, 0).slice(4) : secs.slice(4),
        armSeg,
        { round: 2.1, capBottom: true },
      ),
      fore,
      armW,
    );
    const ex = secs[6][0];
    if (look.rolled)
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
    // Mitten hand (palm towards the thigh) and thumb.
    b.add(
      blob(V(ex - s * 0.004, J.wristY - 0.062, 0.022), V(0.022, 0.06, 0.04), blobSeg, 5),
      look.skin,
      rigid(fo),
    );
    if (fine)
      b.add(
        blob(
          V(ex - s * 0.012, J.wristY - 0.04, 0.05),
          V(0.012, 0.03, 0.013),
          5,
          3,
          new T.Euler(0.4, 0, s * 0.3),
        ),
        look.skin,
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
    b.add(loft(legSections(look, s, 0.006), skirtLong ? 5 : lim, { round: 2.1 }), look.legs, legW);
    // Boot shaft and foot.
    b.add(
      loft(
        [
          [x, 0.22, -0.004, 0.045, 0.047],
          [x, 0.12, -0.004, 0.042, 0.045],
          [x, 0.05, 0.0, 0.045, 0.05],
        ],
        skirtLong ? 6 : lim + 1,
        { capTop: false },
      ),
      boot,
      rigid(sh),
      { flat: 0.82 },
    );
    b.add(
      blob(V(x, 0.045, 0.05), V(0.05, 0.048, 0.125), blobSeg + 2, 5),
      boot,
      rigid(sh),
      { flat: 0.8 },
    );
  }
  hairAndHeadwear(b, look, fine, id);
  props(b, look, fine, sx);
  return b;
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
  fine: boolean,
) {
  const nl = fine ? 12 : 9,
    nc = fine ? 8 : 5,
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
    seg = fine ? 12 : 8;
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
      fine ? 7 : 5,
      phiGap ? Math.PI / 2 + phiGap : 0,
      phiGap ? Math.PI * 2 - 2 * phiGap : Math.PI * 2,
      0,
      thetaLen,
    );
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
        look.skin,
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
        lonSeg: fine ? 16 : 8,
        rows: fine ? (topped ? 3 : 6) : topped ? 1 : 3,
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
  // Curls peeking out at the temples under a kerchief.
  if (curly && hw === "kerchief")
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
          lonSeg: fine ? 4 : 2,
          rows: fine ? 2 : 1,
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
        lonSeg: fine ? 12 : 6,
        rows: fine ? 2 : 1,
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
          fine ? 7 : 3,
          0.036,
        )
      : braidPieces(
          V(-0.085, HEAD_Y - 0.1, -0.03),
          V(-0.135, 1.19, 0.15),
          V(-0.14, 1.43, 0.05),
          fine ? 7 : 3,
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
        fine ? 9 : 5,
        fine ? 6 : 4,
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
        fine,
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
    b.add(loft(drape(look, 1.2, 0.03, 0.11), fine ? 12 : 8, { wobble: (a, t) => 1 + 0.04 * t * Math.sin(a * 7) }), hatC, byHeight(CHEST, HEAD, 1.45, 1.52), { folds: 0.1 });
  }
  if (hw === "coif") {
    b.add(
      cutShell(
        V(HS.x * 1.1, HS.y * 1.07, HS.z * 1.08),
        (lon, colat) => Math.abs(lon) < 48 && colat > 52 && colat < 150,
        165,
        fine,
      ),
      hatC,
      head,
      { flat: 0.95 },
    );
    b.add(loft(drape(look, 1.3, 0.018, 0.085), fine ? 12 : 8, { wobble: (a, t) => 1 + 0.035 * t * Math.sin(a * 6 + 1) }), hatC, byHeight(CHEST, HEAD, 1.44, 1.52), { folds: 0.08 });
  }
  if (hw === "kerchief") {
    shell(1.11, Math.PI * 0.55, -0.75, hatC, 0, 0.006, -0.006);
    b.add(
      blob(V(0, HEAD_Y - 0.06, -0.12), V(0.05, 0.04, 0.035), 6, 4),
      hatC,
      head,
    );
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
          fine ? 12 : 6,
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
        fine ? 16 : 8,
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
        fine ? 12 : 6,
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
    lim = fine ? 8 : 5;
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
    case "ledger":
      b.add(
        l(
          box(V(-0.05, 0.06, 0.04), V(0.22, 0.3, 0.05), new T.Euler(0, 0, 0.1)),
        ),
        0x6b2e22,
        inL,
        { flat: 0.9 },
      );
      b.add(
        l(
          box(
            V(-0.05, 0.06, 0.07),
            V(0.2, 0.28, 0.012),
            new T.Euler(0, 0, 0.1),
          ),
        ),
        0xd8c9a4,
        inL,
        { flat: 1 },
      );
      break;
    case "jug":
      b.add(
        r(
          lathe(
            [
              [0.0, -0.3],
              [0.07, -0.29],
              [0.085, -0.2],
              [0.06, -0.1],
              [0.045, -0.06],
              [0.05, -0.03],
            ],
            lim,
          ),
        ),
        0x8f5d3b,
        inR,
        { flat: 0.9 },
      );
      break;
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
      b.add(
        l(
          ring(
            V(0, -0.22, 0.03),
            0.24,
            0.014,
            new T.Euler(0, Math.PI / 2, 0),
            fine ? 18 : 10,
          ),
        ),
        iron,
        inL,
        { flat: 0.9 },
      );
      b.add(
        r(tube(V(0, 0.03, 0), V(0, -0.24, 0.02), 0.014, 0.014, 5)),
        wood,
        inR,
      );
      b.add(
        r(tube(V(-0.06, -0.26, 0.02), V(0.06, -0.26, 0.02), 0.04, 0.04, 6)),
        darkWood,
        inR,
      );
      break;
    case "peel":
      shaft(-0.55, 1.15, 0.016, wood);
      b.add(r(box(V(0, 1.32, 0.02), V(0.3, 0.36, 0.016))), 0x9a7448, inR, {
        flat: 1.05,
        dust: true,
      });
      break;
    case "shuttle":
      b.add(
        r(blob(V(0, 0.0, 0.05), V(0.025, 0.025, 0.11), 6, 4)),
        0x9b6a3b,
        inR,
      );
      b.add(
        ring(V(0.15, 1.36, 0.02), 0.07, 0.03, new T.Euler(0.3, 0.5, 0), 8),
        cloth.river,
        chest,
        { flat: 1.05 },
      );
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
              6,
              4,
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
            8,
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
      b.add(l(box(V(0, 0.02, 0.03), V(0.2, 0.05, 0.14))), cloth.sage, inL, {
        flat: 0.95,
      });
      b.add(
        blob(V(sx + 0.012, 0.93, 0.04), V(0.03, 0.022, 0.03), 6, 4),
        cloth.tile,
        inL,
      );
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
        ring(V(-0.2, 0.87, 0.09), 0.07, 0.009, new T.Euler(0, 0.6, 0), 10),
        brass,
        hips,
        { flat: 1.1 },
      );
      for (let k = 0; k < (fine ? 3 : 2); k++)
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
    case "bolt":
      b.add(
        l(tube(V(0.0, 0.0, -0.28), V(0.0, 0.0, 0.32), 0.075, 0.075, lim)),
        0xe4d5b0,
        inL,
        { flat: 1 },
      );
      b.add(
        l(
          box(
            V(0.0, -0.17, 0.25),
            V(0.018, 0.32, 0.18),
            new T.Euler(0.1, 0, 0),
          ),
        ),
        cloth.teal,
        inL,
        { flat: 1 },
      );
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
      for (let k = 0; k < (fine ? 3 : 2); k++) {
        const x = -0.1 + k * (0.2 / ((fine ? 4 : 2) - 1)),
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
      b.add(
        ring(
          V(0.0, 1.17, 0.02),
          0.2,
          0.035,
          new T.Euler(0.15, 0, 0.75),
          fine ? 14 : 8,
        ),
        hemp,
        chest,
        { flat: 0.95 },
      );
      b.add(
        ring(
          V(0.0, 1.17, 0.02),
          0.17,
          0.03,
          new T.Euler(0.15, 0.1, 0.75),
          fine ? 14 : 8,
        ),
        0x8f7650,
        chest,
        { flat: 0.95 },
      );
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
      for (let k = 0; k < (fine ? 6 : 3); k++)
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
      for (let k = 0; k < (fine ? 3 : 2); k++)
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
    case "book":
      b.add(
        l(
          box(
            V(-0.04, 0.05, 0.04),
            V(0.17, 0.23, 0.045),
            new T.Euler(-0.2, 0, 0.1),
          ),
        ),
        0x3d4f4a,
        inL,
        { flat: 0.95 },
      );
      shaft(-0.83, 0.05, 0.014, darkWood);
      break;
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
  constructor(
    public look: Look,
    public id: number,
  ) {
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
  body: T.SkinnedMesh;
  far: T.SkinnedMesh;
  head: T.Mesh;
  headFine: T.BufferGeometry;
  headCoarse: T.BufferGeometry;
  face: FaceCanvas;
  look: Look;
  material: T.MeshStandardMaterial;
  headMaterial: T.MeshStandardMaterial;
  hairMaterial: T.MeshStandardMaterial;
  hair?: T.SkinnedMesh;
  hairFar?: T.SkinnedMesh;
  /** Near-LOD triangle count (body + head). */
  triangles: number;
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
  lod = false;
  aimed = false;
  constructor(public id: number) {
    const look = (this.look = looks[id % looks.length]);
    this.nextBlink = 1 + ((id * 0.37) % 3);
    const near = buildBody(look, id, true),
      farB = buildBody(look, id, false);
    this.headFine = headGeometry(look, true);
    this.headCoarse = headGeometry(look, false);
    this.triangles = near.triangles + this.headFine.index!.count / 3;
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
    const skeleton = new T.Skeleton(this.bones);
    this.material = new T.MeshStandardMaterial({
      vertexColors: true,
      map: clothTexture(),
      roughness: 0.9,
      side: T.DoubleSide,
    });
    this.body = new T.SkinnedMesh(near.build(), this.material);
    this.far = new T.SkinnedMesh(farB.build(), this.material);
    // Hair: painted strands with soft, see-through tips.
    this.hairMaterial = new T.MeshStandardMaterial({
      vertexColors: true,
      map: hairTexture(look.hair, look.hairStyle === "curly", id),
      alphaTest: 0.42,
      side: T.DoubleSide,
      roughness: 0.78,
    });
    const meshes = [this.body, this.far];
    if (near.hair?.triangles) {
      this.hair = new T.SkinnedMesh(near.hair.build(), this.hairMaterial);
      this.hairFar = new T.SkinnedMesh(farB.hair!.build(), this.hairMaterial);
      this.triangles += near.hair.triangles;
      meshes.push(this.hair, this.hairFar);
      this.hairFar.visible = false;
    }
    for (const m of meshes) {
      m.bind(skeleton);
      m.castShadow = true;
      m.frustumCulled = true;
      m.boundingSphere = new T.Sphere(V(0, 0.9, 0), 1.6);
      this.g.add(m);
    }
    this.far.visible = false;
    if (this.hairFar) this.hairFar.visible = false;
    this.face = new FaceCanvas(look, id);
    this.headMaterial = new T.MeshStandardMaterial({
      map: this.face.tex,
      roughness: 0.85,
    });
    this.head = new T.Mesh(this.headFine, this.headMaterial);
    this.head.castShadow = true;
    // Head mesh is authored in figure space; parent it to the head bone.
    this.head.position.set(0, -NECK_Y, 0);
    this.bones[HEAD].add(this.head);
    this.g.scale.setScalar(look.tall * 0.98);
  }
  setLod(far: boolean) {
    if (far === this.lod) return;
    this.lod = far;
    this.body.visible = !far;
    this.far.visible = far;
    if (this.hair) this.hair.visible = !far;
    if (this.hairFar) this.hairFar.visible = far;
    this.head.geometry = far ? this.headCoarse : this.headFine;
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
