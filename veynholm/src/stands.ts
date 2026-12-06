/**
 * Named standing points for residents. Plain data and pure functions, no
 * three.js, so tests can use it.
 *
 * Indoor points are relative to the site centre and stay within ±3.5 m.
 * Outdoor points are in world coordinates. `face` is the yaw the figure
 * faces (0 = +z, π/2 = +x). `owner` points go to residents who live or
 * work at the place; other residents take the remaining points.
 */
export type Pose =
  | "idle"
  | "work"
  | "sit"
  | "listen"
  | "talk"
  | "lean"
  | "give"
  | "carry";
export type Stand = {
  name: string;
  x: number;
  z: number;
  face: number;
  pose: Pose;
  /** Seat height for "sit". */
  seat?: number;
  owner?: boolean;
};
type SiteLike = {
  id: string;
  x: number;
  z: number;
  door?: number;
  kind?: string;
};

const PI = Math.PI;
const BENCH = 0.63;
const BED = 1.05;

/**
 * Default room: counter at the back (x ±1.75, z -3.3..-1.9), side table on
 * the right (2.9, 0.8), bench on the left (-3.1, -1). The player enters at
 * z = +3.4 looking towards -z, so the first points sit in that view.
 */
const room: Stand[] = [
  {
    name: "at the counter",
    x: 0.55,
    z: -1.35,
    face: PI - 0.55,
    pose: "work",
    owner: true,
  },
  { name: "by the lantern", x: -1.15, z: -1.15, face: 0.55, pose: "idle" },
  {
    name: "at the side table",
    x: 1.75,
    z: 0.75,
    face: PI / 2,
    pose: "work",
    owner: true,
  },
  {
    name: "on the bench",
    x: -3.1,
    z: -0.98,
    face: 0,
    pose: "sit",
    seat: BENCH,
  },
  { name: "near the door", x: 1.6, z: 2.6, face: -2.6, pose: "listen" },
];
/** Per-kind and per-site changes to the default room. */
const roomBy: Record<string, (r: Stand[]) => Stand[]> = {
  cloth: (r) => [
    {
      name: "at the table",
      x: 1.15,
      z: -0.55,
      face: -PI / 2,
      pose: "work",
      owner: true,
    },
    r[1],
    { name: "by the curtain", x: -2.0, z: 0.2, face: 0.6, pose: "listen" },
    r[3],
    r[4],
  ],
  oven: (r) => [
    {
      name: "at the oven",
      x: -1.4,
      z: -1.6,
      face: -2.4,
      pose: "work",
      owner: true,
    },
    r[0],
    { name: "by the loaves", x: 1.2, z: -1.2, face: -0.4, pose: "idle" },
    r[2],
    r[4],
  ],
  jars: (r) => [
    {
      name: "at the shelves",
      x: 2.85,
      z: -1.8,
      face: PI / 2,
      pose: "work",
      owner: true,
    },
    r[0],
    r[1],
    r[3],
    r[4],
  ],
  bell: (r) => [
    {
      name: "by the bell frame",
      x: -1.35,
      z: -1.0,
      face: -0.9,
      pose: "work",
      owner: true,
    },
    r[0],
    r[2],
    r[3],
    r[4],
  ],
  weaver: (r) => [
    {
      name: "at the loom",
      x: -2.6,
      z: 0.25,
      face: PI,
      pose: "work",
      owner: true,
    },
    r[0],
    r[2],
    { name: "by the window", x: 0.9, z: -1.1, face: 0.3, pose: "idle" },
    r[4],
  ],
  bed: (r) => [
    r[0],
    r[1],
    {
      name: "on the bed edge",
      x: -2.15,
      z: 1.5,
      face: PI / 2,
      pose: "sit",
      seat: BED - 0.42,
    },
    r[2],
    r[4],
  ],
  wheel: (r) => [
    {
      name: "by the millstone",
      x: 0.6,
      z: -1.6,
      face: 0.2,
      pose: "work",
      owner: true,
    },
    r[1],
    r[3],
    { name: "by the sacks", x: -2.9, z: 2.2, face: 1.2, pose: "idle" },
    r[4],
  ],
  bath: (r) => [
    {
      name: "by the tub",
      x: -1.5,
      z: 2.6,
      face: -2.2,
      pose: "work",
      owner: true,
    },
    r[0],
    { name: "at the basin", x: 1.3, z: -1.4, face: 0.4, pose: "idle" },
    r[2],
    r[4],
  ],
};

export function roomStands(s: SiteLike): Stand[] {
  let r = room;
  const key =
    s.id === "weaver"
      ? "weaver"
      : ["lodgings", "widow", "inn"].includes(s.id)
        ? "bed"
        : (s.kind ?? "");
  if (roomBy[key]) r = roomBy[key](room);
  return r;
}

/** Outdoor points around a building door (d = door side, ±1 on x). */
function doorStands(s: SiteLike): Stand[] {
  const d = s.door ?? 1,
    out = d > 0 ? PI / 2 : -PI / 2;
  return [
    {
      name: "in the doorway",
      x: s.x + d * 5.4,
      z: s.z + 0.2,
      face: out,
      pose: "idle",
      owner: true,
    },
    {
      name: "beside the door",
      x: s.x + d * 5.55,
      z: s.z - 2.4,
      face: out - d * 0.35,
      pose: "lean",
    },
    {
      name: "on the step",
      x: s.x + d * 7.1,
      z: s.z + 1.5,
      face: -out + d * 0.5,
      pose: "talk",
    },
    {
      name: "at the corner",
      x: s.x + d * 6.4,
      z: s.z + 4.4,
      face: out - d * 0.7,
      pose: "listen",
    },
    {
      name: "in the lane",
      x: s.x + d * 8.2,
      z: s.z - 1.0,
      face: -out - d * 0.3,
      pose: "idle",
    },
  ];
}
const open: Record<string, Stand[]> = {
  market: [
    {
      name: "behind the stall",
      x: -8,
      z: -3.45,
      face: 0,
      pose: "work",
      owner: true,
    },
    {
      name: "behind the far stall",
      x: 7,
      z: -3.45,
      face: 0,
      pose: "work",
      owner: true,
    },
    {
      name: "on the bench",
      x: 0.3,
      z: -7.05,
      face: 0,
      pose: "sit",
      seat: 0.62,
    },
    { name: "at the stall", x: -7.2, z: -0.35, face: PI + 0.3, pose: "talk" },
    {
      name: "by the fountain stones",
      x: 2.6,
      z: 0.8,
      face: -2.4,
      pose: "listen",
    },
  ],
  gate: [
    {
      name: "by the gate post",
      x: 2.5,
      z: 63.2,
      face: PI,
      pose: "idle",
      owner: true,
    },
    { name: "under the arch", x: -1.8, z: 71.2, face: PI - 0.4, pose: "lean" },
    {
      name: "on the bench",
      x: -5.3,
      z: 55.95,
      face: PI,
      pose: "sit",
      seat: 0.51,
    },
    { name: "by the lodge wall", x: -3.2, z: 66.5, face: 2.4, pose: "talk" },
  ],
  bridge: [
    {
      name: "on the bank",
      x: -28.4,
      z: -7.8,
      face: -PI / 2,
      pose: "work",
      owner: true,
    },
    { name: "at the bridge rail", x: -33.2, z: -4.95, face: PI, pose: "lean" },
    {
      name: "at the bridge end",
      x: -28.2,
      z: -1.2,
      face: -PI / 2 - 0.4,
      pose: "idle",
    },
    { name: "on the bridge", x: -36.4, z: -2.1, face: 0.6, pose: "talk" },
  ],
  cemetery: [
    {
      name: "among the graves",
      x: -25.2,
      z: -76.3,
      face: 0.3,
      pose: "work",
      owner: true,
    },
    {
      name: "by the churchyard gate",
      x: -23.8,
      z: -68.2,
      face: PI - 0.3,
      pose: "idle",
    },
    { name: "under the yew", x: -32.6, z: -69.3, face: -0.7, pose: "lean" },
    { name: "on the path", x: -20.6, z: -70.4, face: -PI / 2, pose: "listen" },
  ],
};

export function outdoorStands(s: SiteLike): Stand[] {
  return open[s.id] ?? doorStands(s);
}

/** Extra points when more residents gather than a place has points for. */
function overflow(base: Stand, k: number, inside: boolean): Stand {
  const ring = Math.floor(k / 4) + 1,
    a = (k % 4) * (PI / 2) + ring * 0.6,
    r = inside ? 1.1 + ring * 0.5 : 1.3 + ring * 0.8;
  let x = base.x + Math.sin(a) * r,
    z = base.z + Math.cos(a) * r;
  if (inside) {
    x = Math.max(-3.4, Math.min(3.4, x));
    z = Math.max(-1.2, Math.min(3.4, z));
  }
  return {
    name: "nearby",
    x,
    z,
    face: Math.atan2(base.x - x, base.z - z),
    pose: k % 2 ? "listen" : "talk",
  };
}

/**
 * Assign points to the residents at one place. Residents who belong to the
 * place (home) take owner points first; everyone else fills the rest in id
 * order, then overflow points. Returns world-space points for outdoors and
 * room-relative points for indoors.
 */
export function assignStands(
  site: SiteLike,
  inside: boolean,
  ids: number[],
  homeOf: (id: number) => string,
): Map<number, Stand> {
  const pts = inside ? roomStands(site) : outdoorStands(site),
    out = new Map<number, Stand>(),
    used = new Set<number>(),
    order = [...ids].sort(
      (a, b) =>
        Number(homeOf(b) === site.id) - Number(homeOf(a) === site.id) || a - b,
    );
  for (const id of order) {
    const own = homeOf(id) === site.id;
    let i = pts.findIndex((p, j) => !used.has(j) && (own ? true : !p.owner));
    if (i < 0) i = pts.findIndex((_, j) => !used.has(j));
    if (i >= 0) {
      used.add(i);
      const p = pts[i];
      out.set(id, { ...p, pose: p.pose === "work" && !own ? "idle" : p.pose });
    } else
      out.set(
        id,
        overflow(
          inside
            ? { name: "", x: 0, z: 0.8, face: 0, pose: "idle" }
            : pts[pts.length - 1],
          out.size - pts.length,
          inside,
        ),
      );
  }
  return out;
}
