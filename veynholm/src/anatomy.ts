/**
 * Human body shapes for the resident figures: smooth lofts through oval
 * cross-sections, sized from a few body numbers per resident.
 * Figure space: metres, feet at y = 0, facing +z, +x is the figure's left.
 */
import * as T from "three";
import type { Look } from "./looks.ts";

/** One cross-section: centre (x, y, z), half width, half depth. */
export type Section = [number, number, number, number, number];

/**
 * A tube through cross-sections in order. `round` shapes the section (2 is an
 * ellipse, higher is boxier). `wobble(angle, t)` scales the radius for folds
 * (t runs 0 at the first section to 1 at the last). Open at both ends unless
 * cap is set.
 */
export function loft(
  sections: Section[],
  seg: number,
  opts: {
    round?: number;
    wobble?: (a: number, t: number) => number;
    capTop?: boolean;
    capBottom?: boolean;
    phiStart?: number;
    phiLen?: number;
  } = {},
) {
  const round = opts.round ?? 2,
    phi0 = opts.phiStart ?? 0,
    phiL = opts.phiLen ?? Math.PI * 2,
    closed = phiL >= Math.PI * 2 - 1e-6,
    cols = closed ? seg : seg + 1,
    pos: number[] = [],
    idx: number[] = [];
  const e = 2 / round;
  sections.forEach(([cx, cy, cz, rx, rz], j) => {
    const t = sections.length > 1 ? j / (sections.length - 1) : 0;
    for (let i = 0; i < cols; i++) {
      const a = phi0 + (phiL * i) / seg,
        s = Math.sin(a),
        c = Math.cos(a),
        k = opts.wobble ? opts.wobble(a, t) : 1;
      pos.push(
        cx + Math.sign(s) * Math.abs(s) ** e * rx * k,
        cy,
        cz + Math.sign(c) * Math.abs(c) ** e * rz * k,
      );
    }
  });
  for (let j = 0; j < sections.length - 1; j++)
    for (let i = 0; i < (closed ? seg : seg); i++) {
      const a = j * cols + i,
        b = j * cols + ((i + 1) % cols),
        c = (j + 1) * cols + i,
        d = (j + 1) * cols + ((i + 1) % cols);
      // Sections run top to bottom or bottom to top; winding is fixed below.
      idx.push(a, c, b, b, c, d);
    }
  const cap = (j: number, flip: boolean) => {
    const [cx, cy, cz] = sections[j],
      centre = pos.length / 3;
    pos.push(cx, cy, cz);
    for (let i = 0; i < seg; i++) {
      const a = j * cols + i,
        b = j * cols + ((i + 1) % cols);
      if (flip) idx.push(centre, b, a);
      else idx.push(centre, a, b);
    }
  };
  if (opts.capTop) cap(0, sections[0][1] < sections[sections.length - 1][1]);
  if (opts.capBottom)
    cap(sections.length - 1, sections[0][1] > sections[sections.length - 1][1]);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  // Make faces point outward: sections listed from the top go downward.
  if (sections.length > 1 && sections[0][1] < sections[1][1]) {
    const a = g.index!.array as Uint32Array | Uint16Array;
    for (let i = 0; i < a.length; i += 3) [a[i + 1], a[i + 2]] = [a[i + 2], a[i + 1]];
  }
  g.computeVertexNormals();
  return g;
}

/** The town's look is slightly chunky: every width is a little fuller than life. */
export const CHUNK = 1.1;

/** Body numbers with defaults from sex, age and width. */
export type Build = {
  /** -1 thin .. 0 ordinary .. 1 heavy. */
  mass: number;
  /** 0 flat .. 1 round belly. */
  belly: number;
  /** 0 .. 1 bust (women). */
  bust: number;
  /** Shoulder width multiplier. */
  shoulders: number;
  /** Hip width multiplier. */
  hips: number;
};
export function buildOf(look: Look): Build {
  const f = look.sex === "f",
    mass = look.body?.mass ?? (look.wide - 1) * 3.5 + 0.3,
    old = look.age >= 2 ? 0.15 * (look.age - 1) : 0;
  return {
    mass,
    belly: look.body?.belly ?? Math.max(0, mass * 0.6 + old),
    bust: look.body?.bust ?? (f ? 0.5 + Math.max(0, mass) * 0.3 : 0),
    shoulders: look.body?.shoulders ?? (f ? 0.9 : 1.04) * (1 + mass * 0.06),
    hips: look.body?.hips ?? (f ? 1.08 : 0.96) * (1 + mass * 0.08),
  };
}

/** Joint layout shared by the bones and the body shapes. */
export function joints(look: Look) {
  const b = buildOf(look);
  return {
    /** Shoulder joint x (arm axis). */
    sx: (0.168 * b.shoulders + 0.02 * b.mass) * CHUNK,
    /** Hip joint x (leg axis). */
    lx: (0.082 * b.hips + 0.012 * b.mass) * CHUNK,
    shoulderY: 1.4,
    elbowY: 1.105,
    wristY: 0.86,
    hipY: 0.93,
    kneeY: 0.5,
    ankleY: 0.085,
  };
}

/**
 * Torso sections from the hips to the neck. `pad` adds cloth thickness.
 */
export function torsoSections(look: Look, pad = 0): Section[] {
  const b = buildOf(look),
    f = look.sex === "f",
    m = CHUNK * (1 + 0.22 * b.mass),
    d = CHUNK * (1 + 0.32 * b.mass),
    hip = 0.168 * b.hips * m,
    waist = (f ? 0.128 : 0.142) * m * (1 + 0.12 * b.belly),
    chest = (f ? 0.152 : 0.165) * b.shoulders * m,
    sh = 0.175 * b.shoulders * m,
    belly = b.belly * 0.085,
    bust = b.bust * 0.03;
  // [y, half width, half depth, z offset]
  const rows: [number, number, number, number][] = [
    [0.9, hip * 0.97, 0.112 * d, -0.005],
    [0.97, hip, 0.112 * d, 0],
    [1.04, waist, 0.098 * d + belly * 0.7, belly * 0.4],
    [1.12, waist * 1.04 + belly * 0.2, 0.1 * d + belly, belly * 0.6],
    [1.2, chest * 0.97, 0.106 * d + belly * 0.5 + bust * 0.6, belly * 0.25 + bust * 0.5],
    [1.27, chest, 0.112 * d + bust, bust * 0.9],
    [1.335, sh, 0.104 * d, 0],
    [1.375, sh * 0.93, 0.094 * d, -0.006],
    [1.405, sh * 0.78, 0.082 * d, -0.01],
    [1.43, sh * 0.56, 0.07 * d, -0.012],
    [1.452, 0.078, 0.058, -0.008],
    [1.465, 0.055, 0.05, -0.004],
  ];
  return rows.map(([y, w, dd, z]) => [0, y, z, w + pad, dd + pad]);
}

/** Arm sections for one side (s = 1 left, -1 right) from shoulder to wrist. */
export function armSections(look: Look, s: number, pad = 0, cuff = 0): Section[] {
  const b = buildOf(look),
    j = joints(look),
    m = CHUNK * (1 + 0.24 * b.mass),
    x = s * j.sx,
    // Arms hang slightly forward and the forearm slightly in.
    rows: [number, number, number, number, number][] = [
      [x - s * 0.006, j.shoulderY - 0.035, -0.004, 0.05, 0.052],
      [x + s * 0.004, j.shoulderY - 0.06, 0, 0.05, 0.052],
      [x + s * 0.006, 1.24, 0.004, 0.046, 0.047],
      [x + s * 0.006, j.elbowY + 0.02, 0.006, 0.039, 0.04],
      [x + s * 0.004, j.elbowY - 0.03, 0.01, 0.038, 0.039],
      [x + s * 0.002, 0.99, 0.014, 0.036, 0.034],
      [x, j.wristY + 0.015, 0.018, 0.027 + cuff, 0.023 + cuff],
    ];
  return rows.map(([xx, y, z, rx, rz]) => [xx, y, z, rx * m + pad, rz * m + pad]);
}

/** Leg sections for one side from the hip to the ankle. */
export function legSections(look: Look, s: number, pad = 0): Section[] {
  const b = buildOf(look),
    j = joints(look),
    m = CHUNK * (1 + 0.26 * b.mass),
    x = s * j.lx,
    rows: [number, number, number, number, number][] = [
      [x + s * 0.004, j.hipY + 0.02, 0, 0.082, 0.086],
      [x, 0.8, 0.004, 0.074, 0.076],
      [x - s * 0.002, 0.62, 0.008, 0.06, 0.062],
      [x - s * 0.004, j.kneeY + 0.02, 0.012, 0.049, 0.052],
      [x - s * 0.004, 0.4, 0.006, 0.052, 0.058],
      [x - s * 0.003, 0.28, 0.0, 0.043, 0.046],
      [x - s * 0.002, 0.16, -0.004, 0.034, 0.036],
      [x, j.ankleY + 0.03, -0.004, 0.032, 0.034],
    ];
  return rows.map(([xx, y, z, rx, rz]) => [xx, y, z, rx * m + pad, rz * m + pad]);
}

/**
 * Smooth in-between sections (Catmull-Rom through the given ones), so a
 * close-up silhouette curves instead of bending at each row. `k` sections per
 * gap; k = 1 returns the input.
 */
export function refine(sections: Section[], k: number): Section[] {
  if (k <= 1 || sections.length < 2) return sections;
  const out: Section[] = [],
    n = sections.length,
    at = (i: number) => sections[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < n - 1; i++) {
    const p0 = at(i - 1),
      p1 = at(i),
      p2 = at(i + 1),
      p3 = at(i + 2);
    for (let j = 0; j < k; j++) {
      const t = j / k,
        t2 = t * t,
        t3 = t2 * t;
      out.push(
        p1.map((_, c) =>
          0.5 *
          (2 * p1[c] +
            (-p0[c] + p2[c]) * t +
            (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 +
            (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3),
        ) as Section,
      );
    }
  }
  out.push(sections[n - 1]);
  return out;
}

/** Every other section, keeping both ends: the far silhouette. */
export function thin(sections: Section[]): Section[] {
  return sections.filter((_, i) => i % 2 === 0 || i === sections.length - 1);
}
