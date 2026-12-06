/**
 * Level of detail for residents. Plain numbers, no rendering, so the rules
 * can be tested on their own.
 *
 * Budgets are engineering targets, not fixed limits: change them here when
 * measurements on the phone say so (docs/PERFORMANCE.md).
 */
export type Lod = 0 | 1 | 2 | 3;

/** Most triangles one resident (body, head and hair) may use at each level. */
export const LOD_BUDGET: readonly number[] = [25000, 12000, 4000, 800];

/**
 * Projected height in drawing-buffer pixels a resident must reach for each
 * finer level: above LOD_PX[0] → level 0, above LOD_PX[1] → 1, above
 * LOD_PX[2] → 2, otherwise 3.
 */
export const LOD_PX: readonly number[] = [380, 150, 50];

/** At most this many residents at level 0 and at level 1 in one frame. */
export const LOD_CAP: readonly number[] = [3, 10];

/** Hysteresis band around each threshold (±15 %). */
export const LOD_BAND = 0.15;

/** A coarser level only after the finer one has been held this long (s). */
export const LOD_HOLD = 0.5;

export type LodInput = {
  /** Projected height on screen, drawing-buffer pixels. */
  px: number;
  /** Ground distance from the camera, metres. */
  dist: number;
  /** The resident the player is talking to. */
  partner?: boolean;
  /** The resident under the aim. */
  aimed?: boolean;
  /** Story weight: 1 ordinary, above 1 more important. */
  weight?: number;
  /** Level shown now. */
  cur: Lod;
  /** Seconds since the level last changed. */
  held: number;
};

/** Screen-size score after importance and nearness. */
export function lodScore(e: LodInput) {
  const near = e.dist < 4 ? 1.5 : e.dist < 8 ? 1.2 : 1;
  return e.px * (e.weight ?? 1) * near * (e.aimed ? 1.3 : 1);
}

/** The level one resident wants from its score alone, with hysteresis. */
export function wantLod(e: LodInput): Lod {
  if (e.partner) return 0;
  const score = lodScore(e);
  for (let k = 0; k < 3; k++) {
    // Already this fine or finer: stay until clearly below; otherwise move
    // finer only when clearly above.
    const edge = LOD_PX[k] * (e.cur <= k ? 1 - LOD_BAND : 1 + LOD_BAND);
    if (score > edge) return k as Lod;
  }
  return 3;
}

/**
 * Levels for everyone in view. Conversation partners always get level 0;
 * then the highest scores take the few level 0 and level 1 places; a resident
 * only drops to a coarser level after holding the finer one for LOD_HOLD.
 */
export function pickLods(list: LodInput[]): Lod[] {
  const want = list.map(wantLod),
    out: Lod[] = want.slice(),
    order = list
      .map((e, i) => i)
      .sort((a, b) => {
        const pa = list[a].partner ? 1 : 0,
          pb = list[b].partner ? 1 : 0;
        if (pa !== pb) return pb - pa;
        // A small bonus for the level already shown keeps equal residents
        // from trading places every frame.
        const sa = lodScore(list[a]) * (list[a].cur <= 1 ? 1.1 : 1),
          sb = lodScore(list[b]) * (list[b].cur <= 1 ? 1.1 : 1);
        return sb - sa;
      }),
    used = [0, 0];
  for (const i of order) {
    let l = want[i];
    const e = list[i];
    if (!e.partner) {
      if (l === 0 && used[0] >= LOD_CAP[0]) l = 1;
      if (l === 1 && used[1] >= LOD_CAP[1]) l = 2;
      // Hold a finer level briefly before giving it up.
      if (l > e.cur && e.held < LOD_HOLD) l = e.cur;
      if (l === 0 && used[0] >= LOD_CAP[0]) l = 1;
      if (l === 1 && used[1] >= LOD_CAP[1]) l = 2;
    }
    if (l <= 1) used[l]++;
    out[i] = l;
  }
  return out;
}

/** Projected height in pixels of something `height` metres tall. */
export function projectedPx(height: number, depth: number, fovDeg: number, bufferHeight: number) {
  const focal = bufferHeight / (2 * Math.tan((fovDeg * Math.PI) / 360));
  return (height * focal) / Math.max(depth, 0.1);
}
