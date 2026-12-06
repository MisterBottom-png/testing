import * as T from "three";
import { Kit, oak, trim, brass, barrel, table, lantern, rnd } from "./kit.ts";
import { ashlar, darkStone, linen, glow } from "./art.ts";
import { steam } from "./houses.ts";
import type { Site } from "./content.ts";
import {
  shell,
  shelf,
  bench,
  candle,
  sack,
  cloth,
  type Win,
  type Room,
} from "./rooms.ts";

/** Interiors for the thirteen trades. Each has its own floor, height and tools. */
type Maker = (k: Kit, g: T.Group, s: Site, r: Room) => Win;

function jar(k: Kit, x: number, y: number, z: number, i: number) {
  k.cyl(
    x,
    y + 0.14,
    z,
    0.08,
    0.1,
    0.28,
    [0x8a5a24, 0x5b6e3a, 0x9c6a2e, 0x3d5560, 0xb08a4a][i % 5],
    8,
  );
  k.cyl(x, y + 0.31, z, 0.06, 0.07, 0.06, 0xb19c6e, 8);
}
function hearth(k: Kit, x: number, z: number, ry = 0, w = 1.6) {
  const c = Math.cos(ry),
    s = Math.sin(ry),
    at = (a: number, b: number): [number, number] => [
      x + a * c + b * s,
      z - a * s + b * c,
    ];
  let [px, pz] = at(0, 0);
  k.box(px, 0.9, pz, w + 0.4, 1.8, 0.8, ashlar, 0, ry, 0, "stone");
  [px, pz] = at(0, 0.2);
  k.box(px, 0.5, pz, w - 0.3, 0.85, 0.5, 0x1d1714, 0, ry);
  k.box(px, 0.2, pz, w - 0.6, 0.18, 0.3, 0xff8a3a, 0, ry, 0, "light");
  [px, pz] = at(0, 0.15);
  k.box(px, 1.9, pz, w + 0.6, 0.12, 1.0, oak, 0, ry);
}
function bed(k: Kit, x: number, z: number, ry = 0, col = 0x7c3a2b) {
  k.box(x, 0.3, z, 1.0, 0.5, 2.0, oak, 0, ry);
  k.box(x, 0.6, z, 0.95, 0.16, 1.9, linen, 0, ry);
  k.box(x, 0.66, z + 0.3 * Math.cos(ry), 1.0, 0.12, 1.2, col, 0, ry);
}
function rug(k: Kit, x: number, z: number, w: number, d: number, col: number) {
  k.box(x, 0.01, z, w, 0.02, d, col);
  k.box(x, 0.012, z, w - 0.25, 0.02, d - 0.25, 0xc49a52);
  k.box(x, 0.014, z, w - 0.4, 0.02, d - 0.4, col);
}
function loaf(k: Kit, x: number, y: number, z: number, s = 1) {
  k.add(
    new T.IcosahedronGeometry(0.2 * s, 1).scale(1.3, 0.65, 0.9),
    x,
    y + 0.1 * s,
    z,
    0xb18449,
  );
}
function chair(k: Kit, x: number, z: number, ry = 0) {
  k.box(x, 0.48, z, 0.45, 0.06, 0.45, 0x7a5a3e, 0, ry);
  const bx = x + Math.sin(ry) * 0.2,
    bz = z + Math.cos(ry) * 0.2;
  k.box(bx, 0.9, bz, 0.45, 0.8, 0.05, 0x6e5038, 0, ry);
  for (const a of [-0.18, 0.18])
    for (const b of [-0.18, 0.18])
      k.box(x + a, 0.24, z + b, 0.05, 0.48, 0.05, oak);
}

const cathedral: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x9a9282,
    floorType: "flags",
    wall: 0xb3a891,
    wallType: "stone",
    vault: true,
    win: { x: 0, y: 5.2, w: 1.4, h: 1.1 },
  });
  for (const n of [-1, 1]) {
    for (let z = -r.z + 2; z < r.z - 1; z += 3) {
      k.box(
        n * (r.x - 0.3),
        r.h / 2,
        z,
        0.6,
        r.h,
        0.7,
        ashlar,
        0,
        0,
        0,
        "stone",
      );
      k.box(
        n * (r.x - 0.02),
        4.6,
        z + 1.5,
        0.05,
        3.6,
        0.8,
        0xd8a45a,
        0,
        0,
        0,
        "light",
      );
      for (const y of [3.2, 4.6, 6.0])
        k.box(n * (r.x - 0.04), y, z + 1.5, 0.05, 0.05, 0.85, 0x3a332c);
    }
    // pews either side of the aisle
    for (let z = -3; z < r.z - 1.5; z += 1.5) {
      k.box(n * 2.4, 0.45, z, 2.6, 0.08, 0.45, 0x6e5038);
      k.box(n * 2.4, 0.85, z + 0.26, 2.6, 0.8, 0.06, 0x5a4030);
      for (const a of [-1.25, 1.25])
        k.box(n * 2.4 + a, 0.45, z, 0.07, 0.9, 0.5, oak);
    }
  }
  // altar and candles at the far end, a memorial slab, the bell rope with its knot
  k.box(0, 0.55, -r.z + 2.2, 2.6, 1.1, 1.0, 0xc4b89c, 0, 0, 0, "stone");
  k.box(0, 1.12, -r.z + 2.2, 2.8, 0.06, 1.2, linen);
  for (const x of [-1, -0.4, 0.4, 1]) candle(k, x, 1.15, -r.z + 2.1);
  k.box(0, 0.2, -r.z + 3.5, 3.6, 0.4, 1.4, 0xa69c8a, 0, 0, 0, "stone");
  k.box(-r.x + 0.05, 1.8, 4.5, 0.1, 1.4, 0.9, 0xd0c4a8, 0, 0, 0, "stone");
  k.beam([2.0, r.h, 6.5], [2.0, 1.1, 6.5], 0.05, 0xb59e78);
  k.add(new T.SphereGeometry(0.12, 8, 6), 2.0, 1.05, 6.5, 0xd7c49a);
  // archive door, iron bound
  k.box(r.x - 0.06, 1.25, -4.5, 0.1, 2.5, 1.3, 0x4a3324);
  for (const y of [0.5, 1.2, 1.9])
    k.box(r.x - 0.12, y, -4.5, 0.04, 0.08, 1.3, 0x2e2e2c);
  const shaft = glow(1.6, 7, 0xffe2b0, 0.12, "shaft");
  shaft.position.set(-2, 3.4, -1);
  shaft.rotation.set(0.25, 0.6, 0.3);
  g.add(shaft);
  return win;
};

const lodgings: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x9a7a55,
    floorType: "floor",
    wall: 0xe0cfa8,
    beams: 1.1,
    ceil: 0x5a4334,
    posts: 1.8,
    win: { x: -1.5, y: 1.8, w: 1.25, h: 1.0 },
  });
  rug(k, 0.2, 0.3, 2.6, 1.8, 0x7c3a2b);
  // the desk with its shallow drawer and a folded letter
  table(k, -1.5, -2.7, 1.6, 0.8);
  k.box(-1.5, 0.86, -2.35, 0.9, 0.12, 0.05, 0x6e5038);
  k.box(-1.5, 0.86, -2.32, 0.08, 0.04, 0.03, brass);
  k.box(-1.7, 1.1, -2.7, 0.3, 0.02, 0.2, 0xefe4cc, 0, 0.2);
  k.cyl(-1.0, 1.12, -2.9, 0.05, 0.06, 0.1, 0x222222, 8);
  candle(k, -2.1, 1.08, -2.9);
  chair(k, -1.5, -1.9, Math.PI);
  bed(k, r.x - 0.7, -1.4, 0, 0x3e5a64);
  hearth(k, -r.x + 0.4, 1.2, -Math.PI / 2, 1.4);
  shelf(k, r.x - 0.25, 1.6, 1.6, 2.0, 3, -Math.PI / 2);
  k.box(1.0, 0.25, 2.8, 1.0, 0.5, 0.55, 0x5a4030);
  k.box(1.0, 0.52, 2.8, 1.05, 0.06, 0.6, 0x6e5038);
  // the beaked mask and coat on a peg
  k.box(-r.x + 0.1, 1.9, -1.0, 0.06, 0.06, 0.4, oak);
  k.add(
    new T.ConeGeometry(0.1, 0.4, 8),
    -r.x + 0.3,
    1.65,
    -1.0,
    0xd8cfb8,
    0,
    0,
    -Math.PI / 2.4,
  );
  k.box(-r.x + 0.15, 1.2, -0.5, 0.1, 1.2, 0.5, 0x2b2622);
  return win;
};

const apothecary: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0xc2b69e,
    floorType: "flags",
    wall: 0xd6d4c0,
    dado: 0x8a8a76,
    beams: 1.0,
    ceil: 0x4a3a2c,
    win: { x: 0.9, y: 1.85, w: 1.1, h: 0.9 },
  });
  for (const n of [-1, 1]) {
    k.box(n * (r.x - 0.25), 1.4, -0.4, 0.5, 2.8, 4.6, 0x5a4030);
    for (let lv = 0; lv < 5; lv++) {
      k.box(
        n * (r.x - 0.25),
        0.35 + lv * 0.55,
        -0.4,
        0.52,
        0.05,
        4.6,
        0x6e5038,
      );
      for (let j = 0; j < 9; j++)
        jar(
          k,
          n * (r.x - 0.35),
          0.38 + lv * 0.55,
          -2.4 + j * 0.5,
          j + lv + (n > 0 ? 2 : 0),
        );
    }
  }
  // the counter with scales, mortar and the delivery book
  k.box(0, 0.5, -1.3, 3.0, 1.0, 0.6, 0x6e5038);
  k.box(0, 1.03, -1.3, 3.2, 0.06, 0.8, 0x84603f);
  k.add(
    new T.CylinderGeometry(0.16, 0.1, 0.16, 12),
    -0.9,
    1.14,
    -1.3,
    0x8a8a76,
  );
  k.beam([-0.85, 1.1, -1.3], [-0.75, 1.42, -1.25], 0.04, 0x9c7a50);
  k.box(0.5, 1.09, -1.35, 0.5, 0.06, 0.36, 0x34504c);
  k.box(0.52, 1.13, -1.35, 0.46, 0.02, 0.34, 0xe9dcc0);
  k.box(1.2, 1.4, -1.3, 0.04, 0.7, 0.04, brass);
  k.box(1.2, 1.74, -1.3, 0.6, 0.03, 0.03, brass);
  for (const n of [-1, 1])
    k.cyl(1.2 + n * 0.28, 1.45, -1.3, 0.1, 0.06, 0.04, brass, 10);
  for (let i = 0; i < 7; i++)
    k.cyl(
      -1.2 + i * 0.4,
      r.h - 0.5,
      0.8,
      0.08,
      0.02,
      0.45,
      [0x6f7a48, 0x8c8550, 0x9a5a3a][i % 3],
      6,
    );
  k.box(0, r.h - 0.25, 0.8, 3, 0.04, 0.04, 0x3a332c);
  return win;
};

const bath: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x5d4a3a,
    floorType: "floor",
    wall: 0x7a5a3e,
    wallType: "wood",
    beams: 0.9,
    ceil: 0x3a2b21,
    win: { x: -3.0, y: 1.9, w: 0.9, h: 0.7 },
  });
  // the stone heater with steam, tiered benches, a tub and buckets
  k.box(-3.8, 0.5, -2.6, 1.3, 1.0, 1.3, darkStone, 0, 0, 0, "stone");
  for (let i = 0; i < 14; i++)
    k.add(
      new T.IcosahedronGeometry(0.16, 0),
      -3.8 + (rnd() - 0.5) * 1,
      1.1,
      -2.6 + (rnd() - 0.5) * 1,
      0x6b625a,
    );
  k.box(-3.8, 1.02, -2.6, 0.9, 0.06, 0.9, 0xff8a3a, 0, 0, 0, "light");
  g.add(steam(-3.8, 1.2, -2.6, 16));
  for (let t = 0; t < 2; t++)
    k.box(
      -1.0,
      0.45 + t * 0.5,
      -r.z + 0.5 + t * 0.55,
      3.6,
      0.08,
      0.6,
      0x9c7a50,
    );
  k.cyl(-1.2, 0.5, 2.4, 0.75, 0.65, 1.0, 0x7a5a3e, 16);
  k.cyl(-1.2, 0.95, 2.4, 0.66, 0.66, 0.02, 0x4f6f6a, 16);
  for (let i = 0; i < 3; i++)
    k.cyl(-3.4 + i * 0.5, 0.18, 3.6, 0.18, 0.15, 0.34, 0x8a6a46, 10);
  // the screened stalls: slatted screens with wet pegs above them
  for (const z of [-4.4, -2.5, -0.6]) {
    k.box(3.5, 1.0, z, 3.8, 2.0, 0.08, 0x8a6a46);
    for (let x = 1.8; x < 5.3; x += 0.25)
      k.box(x, 1.0, z + 0.05, 0.05, 1.9, 0.03, 0x6e5038);
  }
  k.box(1.6, 1.0, -2.5, 0.08, 2.0, 3.8, 0x8a6a46);
  for (let i = 0; i < 6; i++) {
    k.box(1.55, 2.25, -4.0 + i * 0.6, 0.12, 0.04, 0.04, oak);
    k.box(
      1.48,
      1.95,
      -4.0 + i * 0.6,
      0.06,
      0.5,
      0.3,
      [0xe8e0cc, 0xb8c4c4, 0xd9c7a0][i % 3],
    );
  }
  for (const z of [-3.5, -1.6]) bench(k, 4.4, z, 1.6, Math.PI / 2, 0.45);
  lantern(k, 0.4, 2.2, 0.8);
  return win;
};

const cooper: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x6e5a44,
    floorType: "plain",
    wall: 0xc9a27a,
    beams: 1.5,
    posts: 2.0,
    win: { x: 1.6, y: 1.9, w: 1.25, h: 1.0 },
  });
  for (let i = 0; i < 60; i++)
    k.add(
      new T.CircleGeometry(0.05 + rnd() * 0.07, 5),
      (rnd() - 0.5) * 7,
      0.012,
      (rnd() - 0.5) * 6,
      0xc49a62,
      -Math.PI / 2,
      0,
      rnd() * 6,
    );
  for (let i = 0; i < 6; i++) barrel(k, -r.x + 0.6, -3.2 + i * 1.05);
  barrel(k, -r.x + 0.6, -2.7, 1.08);
  barrel(k, -r.x + 0.6, -0.6, 1.08);
  // staves leaning, a shaving horse, hoops on the wall, the three-footed stool
  for (let j = 0; j < 9; j++)
    k.box(
      r.x - 0.35,
      1.2,
      -3.2 + j * 0.24,
      0.1,
      2.3,
      0.14,
      0x9c7a50,
      0,
      0,
      0.15,
    );
  k.box(0.6, 0.5, -1.2, 0.35, 0.1, 2.0, 0x7a5a3e, 0.15);
  for (const z of [-2, -0.4]) k.box(0.6, 0.25, z, 0.5, 0.5, 0.1, oak);
  k.box(0.6, 0.75, -1.7, 0.3, 0.3, 0.12, oak);
  for (let i = 0; i < 5; i++)
    k.add(
      new T.TorusGeometry(0.45 - i * 0.04, 0.025, 4, 16),
      0.5 + i * 0.5,
      2.3,
      -r.z + 0.06,
      0x3d3a35,
    );
  k.cyl(-0.8, 0.3, 1.8, 0.22, 0.22, 0.06, 0x8a6a46, 10);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    k.beam(
      [-0.8 + Math.cos(a) * 0.12, 0.28, 1.8 + Math.sin(a) * 0.12],
      [-0.8 + Math.cos(a) * 0.22, 0, 1.8 + Math.sin(a) * 0.22],
      0.05,
    );
  }
  table(k, 1.8, 1.4, 1.6, 0.8);
  for (let i = 0; i < 4; i++)
    k.box(1.4 + i * 0.25, 1.1, 1.4, 0.05, 0.05, 0.5, 0x7d8171);
  return win;
};

const bakery: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0xa0644a,
    floorType: "flags",
    wall: 0xe8d4b0,
    beams: 1.2,
    ceil: 0x4a3a2c,
    win: { x: 1.4, y: 1.9, w: 1.25, h: 1.0 },
  });
  k.add(
    new T.SphereGeometry(1.3, 16, 9, 0, Math.PI * 2, 0, Math.PI / 2),
    -2.2,
    1.1,
    -2.6,
    0x96714d,
    0,
    0,
    0,
    "stone",
  );
  k.box(-2.2, 0.55, -2.6, 2.8, 1.1, 2.6, ashlar, 0, 0, 0, "stone");
  k.box(-2.2, 1.0, -1.32, 0.9, 0.55, 0.06, 0x1d1714);
  k.box(-2.2, 0.85, -1.34, 0.7, 0.2, 0.04, 0xff8a3a, 0, 0, 0, "light");
  k.beam([-1.6, 1.0, -1.0], [-0.2, 1.4, 0.4], 0.05);
  k.box(-0.2, 1.4, 0.5, 0.35, 0.03, 0.35, 0x9c7a50, 0, 0.8);
  // racks of loaves, a kneading trough and sacks of flour
  for (let lv = 0; lv < 4; lv++) {
    k.box(r.x - 0.4, 0.4 + lv * 0.5, -1.0, 0.6, 0.04, 2.6, 0x6e5038);
    for (let i = 0; i < 5; i++)
      loaf(k, r.x - 0.4, 0.42 + lv * 0.5, -2.0 + i * 0.5, 0.85);
  }
  for (const z of [-2.3, 0.3]) k.box(r.x - 0.4, 1.05, z, 0.6, 2.1, 0.06, oak);
  k.box(0.4, 0.7, 1.8, 1.8, 0.5, 0.7, 0x7a5a3e);
  k.box(0.4, 0.95, 1.8, 1.6, 0.04, 0.55, 0xe0cfa8);
  for (const a of [-0.7, 0.7]) k.box(0.4 + a, 0.25, 1.8, 0.1, 0.5, 0.6, oak);
  for (let i = 0; i < 4; i++) sack(k, -r.x + 0.5, 0, 1.2 + i * 0.6, 0.9);
  k.box(0.4, 1.05, 1.8, 1.2, 0.05, 0.4, 0xe3d8c0);
  return win;
};

const weaver: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x9a7a55,
    floorType: "floor",
    wall: 0xd0d4c8,
    beams: 1.3,
    ceil: 0x5a4334,
    posts: 2.4,
    win: { x: -0.6, y: 2.3, w: 1.0, h: 2.0 },
  });
  // the loom under the tall window, with blue linen half woven
  const lz = -2.6;
  for (const x of [-1.9, 0.7]) {
    k.box(x, 1.0, lz - 0.6, 0.12, 2.0, 0.12, oak);
    k.box(x, 1.0, lz + 0.6, 0.12, 2.0, 0.12, oak);
    k.box(x, 2.0, lz, 0.12, 0.12, 1.32, oak);
  }
  k.box(-0.6, 2.0, lz - 0.6, 2.7, 0.12, 0.12, oak);
  k.box(-0.6, 0.9, lz + 0.6, 2.7, 0.14, 0.14, oak);
  k.box(-0.6, 0.95, lz - 0.6, 2.4, 0.2, 0.2, 0x2f5f80);
  for (let j = 0; j < 22; j++)
    k.beam(
      [-1.7 + j * 0.105, 1.0, lz + 0.55],
      [-1.7 + j * 0.105, 1.95, lz - 0.55],
      0.012,
      j % 4 ? 0x9fb5bd : 0x2f5f80,
    );
  k.box(-0.6, 1.15, lz + 0.1, 2.3, 0.04, 0.5, 0x2f5f80);
  k.add(
    new T.CylinderGeometry(0.03, 0.03, 0.5, 6),
    -0.6,
    1.25,
    lz + 0.1,
    0xb08a4a,
    0,
    0,
    Math.PI / 2,
  );
  bench(k, -0.6, lz + 1.15, 1.4);
  // spinning wheel, baskets of yarn, bolts of cloth
  k.add(
    new T.TorusGeometry(0.45, 0.03, 4, 20),
    2.2,
    0.95,
    0.5,
    0x7a5a3e,
    0,
    Math.PI / 2,
  );
  k.box(2.2, 0.45, 0.8, 0.12, 0.1, 1.1, oak);
  for (const z of [0.4, 1.2]) k.box(2.2, 0.25, z, 0.08, 0.5, 0.08, oak);
  for (let i = 0; i < 3; i++) {
    k.cyl(-2.6 + i * 0.6, 0.2, 2.6, 0.25, 0.2, 0.4, 0x9c7a50, 10);
    k.add(
      new T.SphereGeometry(0.16, 8, 6),
      -2.6 + i * 0.6,
      0.42,
      2.6,
      [0x2f5f80, 0xb84a3a, 0xd8cfb8][i],
    );
  }
  shelf(k, r.x - 0.25, 2.8, 1.8, 2.0, 3, -Math.PI / 2, false);
  for (let lv = 0; lv < 3; lv++)
    for (let i = 0; i < 3; i++)
      k.cyl(
        r.x - 0.3,
        0.32 + lv * 0.6,
        2.2 + i * 0.4,
        0.15,
        0.15,
        0.36,
        [0x2f5f80, 0x6f8fa6, 0xd8cfb8, 0xa3412a][(i + lv) % 4],
        10,
        0,
        Math.PI / 2,
      );
  const light = glow(1.2, 2.6, 0xdfe8f0, 0.12, "shaft");
  light.position.set(-0.6, 1.4, -3.6);
  light.rotation.x = -0.5;
  g.add(light);
  return win;
};

const house: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x8a6a4a,
    floorType: "floor",
    wall: 0xd8b898,
    beams: 0.9,
    ceil: 0x4a3a2c,
    win: { x: 1.2, y: 1.7, w: 1.1, h: 0.88 },
  });
  // the long table with a scarred board, bread being divided
  table(k, -0.3, -0.8, 2.6, 0.9);
  k.box(-0.3, 1.1, -0.8, 0.9, 0.04, 0.5, 0x9c7a50);
  for (let i = 0; i < 12; i++)
    k.box(
      -0.65 + rnd() * 0.7,
      1.125,
      -0.95 + rnd() * 0.3,
      0.12,
      0.004,
      0.006,
      0x5a4030,
      0,
      rnd() * 3,
    );
  loaf(k, -0.5, 1.12, -0.8);
  loaf(k, -0.05, 1.12, -0.8, 0.7);
  for (const z of [-1.5, -0.1]) bench(k, -0.3, z, 2.4);
  hearth(k, r.x - 0.4, 0.8, Math.PI / 2, 1.3);
  // the lamp in its niche and a cradle
  k.box(-r.x + 0.06, 1.8, 1.4, 0.12, 0.8, 0.6, 0x3a2b22);
  k.cyl(-r.x + 0.16, 1.55, 1.4, 0.1, 0.07, 0.12, brass, 8);
  k.box(-r.x + 0.18, 1.7, 1.4, 0.05, 0.14, 0.05, 0xffd27a, 0, 0, 0, "light");
  k.box(-1.8, 0.35, 2.2, 0.6, 0.35, 1.0, 0x7a5a3e);
  k.box(-1.8, 0.55, 2.2, 0.55, 0.08, 0.9, linen);
  for (const z of [1.7, 2.7])
    k.add(
      new T.TorusGeometry(0.3, 0.04, 4, 10, Math.PI),
      -1.8,
      0.2,
      z,
      oak,
      0,
      0,
      Math.PI,
    );
  return win;
};

const scribe: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x9a7a55,
    floorType: "floor",
    wall: 0xe4d8bd,
    beams: 0.8,
    ceil: 0x5a4334,
    win: { x: -1.0, y: 1.6, w: 1.25, h: 1.0 },
  });
  // sloping roof timbers down both sides of the loft
  for (const n of [-1, 1])
    for (let z = -r.z + 0.5; z < r.z; z += 0.9)
      k.beam([n * (r.x - 0.05), 1.2, z], [n * 0.6, r.h - 0.05, z], 0.14);
  for (const n of [-1, 1])
    k.box(
      n * (r.x - 0.75),
      1.95,
      0,
      0.05,
      1.8,
      r.z * 2,
      0x8a6a4a,
      0,
      0,
      n * 0.95,
    );
  // the copying desk, sheets drying on lines, a paper press
  k.box(-1.0, 0.85, -2.7, 1.6, 0.06, 0.8, 0x84603f, 0.25);
  for (const x of [-1.7, -0.3]) k.box(x, 0.4, -2.7, 0.08, 0.8, 0.7, oak);
  k.box(-1.0, 0.9, -2.7, 0.5, 0.02, 0.36, 0xefe4cc, 0.25);
  k.cyl(-0.3, 0.95, -2.95, 0.05, 0.06, 0.1, 0x222222, 8);
  k.beam([-0.28, 1.0, -2.95], [-0.2, 1.3, -3.05], 0.012, 0xefe4cc);
  chair(k, -1.0, -1.9, Math.PI);
  for (const z of [-0.6, 0.6]) {
    k.beam([-r.x + 0.3, 2.1, z], [r.x - 0.3, 2.1, z], 0.012, 0xd8d0bc);
    for (let i = 0; i < 6; i++)
      k.box(
        -1.8 + i * 0.7,
        1.86,
        z,
        0.42,
        0.5,
        0.01,
        [0xefe4cc, 0xe5d8bb][i % 2],
        0,
        0,
        (rnd() - 0.5) * 0.1,
      );
  }
  k.box(1.6, 0.6, 2.4, 0.8, 1.2, 0.6, 0x6e5038);
  k.box(1.6, 1.5, 2.4, 0.08, 0.8, 0.08, oak);
  k.add(
    new T.CylinderGeometry(0.03, 0.03, 0.9, 6),
    1.6,
    1.85,
    2.4,
    0x3d3a35,
    0,
    0,
    Math.PI / 2,
  );
  shelf(k, -r.x + 0.25, 2.2, 1.4, 1.3, 2, Math.PI / 2);
  return win;
};

const guild: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x9a9282,
    floorType: "flags",
    wall: 0xd9c39a,
    dado: ashlar,
    beams: 1.4,
    ceil: 0x4a3a2c,
    posts: 2.3,
    win: { x: 2.2, y: 2.2, w: 1.25, h: 1.0 },
  });
  // the great beam scale with its pans and a set of brass weights
  k.box(0, 2.0, -1.8, 0.14, 4.0, 0.14, oak);
  k.box(0, 3.7, -1.8, 3.6, 0.12, 0.12, brass);
  for (const n of [-1, 1]) {
    for (const d of [-0.35, 0.35])
      k.beam(
        [n * 1.7, 3.7, -1.8],
        [n * 1.7 + d, 1.5, -1.8 + d * 0.5],
        0.02,
        0x3d3a35,
      );
    k.cyl(n * 1.7, 1.45, -1.8, 0.55, 0.4, 0.1, brass, 14);
  }
  sack(k, -1.7, 1.45, -1.8, 0.8);
  for (let i = 0; i < 6; i++)
    k.cyl(
      1.4 + i * 0.12,
      1.5 + (0.12 - i * 0.015),
      -1.8,
      0.05 + i * 0.012,
      0.05 + i * 0.012,
      0.22 - i * 0.02,
      brass,
      10,
    );
  // the counting bench with cut lines and the hatch rope from the crane
  k.box(-2.8, 0.85, 1.6, 2.2, 0.12, 0.8, 0x84603f);
  for (let i = 0; i < 14; i++)
    k.box(-3.7 + i * 0.13, 0.915, 1.6, 0.01, 0.005, 0.6, 0x3a2b21);
  for (const x of [-3.7, -1.9]) k.box(x, 0.4, 1.6, 0.1, 0.8, 0.7, oak);
  k.box(2.6, r.h - 0.05, 2.0, 1.2, 0.1, 1.2, 0x3a2b21);
  k.beam([2.6, r.h, 2.0], [2.6, 1.0, 2.0], 0.03, 0xb59e78);
  for (let i = 0; i < 8; i++)
    sack(
      k,
      3.6 + (i % 2) * 0.7,
      Math.floor(i / 4) * 0.62,
      -3.5 + (i % 4) * 0.7,
      0.95,
    );
  table(k, -3.0, -2.8, 1.4, 0.8);
  k.box(-3.0, 1.1, -2.8, 0.6, 0.05, 0.4, 0x6e2f25);
  return win;
};

const widow: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x8a6a4a,
    floorType: "floor",
    wall: 0xece2cc,
    beams: 0.9,
    ceil: 0x4a3a2c,
    posts: 1.6,
    win: { x: 0.4, y: 1.7, w: 1.1, h: 0.88 },
  });
  // the mending chair, a basket of three threads and the sleeve on the table
  chair(k, 0.9, -1.6, Math.PI * 0.85);
  table(k, -0.4, -1.8, 1.2, 0.7);
  k.box(-0.4, 1.1, -1.8, 0.7, 0.03, 0.22, 0x5d6e8a, 0, 0.3);
  for (let i = 0; i < 3; i++)
    k.add(
      new T.SphereGeometry(0.06, 8, 6),
      -0.8 + i * 0.14,
      1.12,
      -1.6,
      [0xb84a3a, 0x2f5f80, 0xc49a52][i],
    );
  k.cyl(-0.95, 1.12, -2.0, 0.14, 0.12, 0.1, 0x9c7a50, 10);
  bed(k, -r.x + 0.7, 2.2, 0, 0x6e3a2b);
  hearth(k, r.x - 0.4, 1.4, Math.PI / 2, 1.2);
  k.box(1.6, 0.3, 3.4, 1.0, 0.6, 0.5, 0x5a4030);
  k.box(-r.x + 0.06, 1.7, -0.4, 0.06, 0.06, 0.8, oak);
  for (let i = 0; i < 2; i++)
    k.box(
      -r.x + 0.15,
      1.3,
      -0.6 + i * 0.4,
      0.05,
      0.8,
      0.3,
      [0x5d6e8a, 0x8a6a4a][i],
    );
  const draught = cloth(1.2, 1.1, 0xe8e0cc, 0.03);
  draught.position.set(0.4, 1.9, -r.z + 0.08);
  g.add(draught);
  return win;
};

const ferry: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x7a5a3e,
    floorType: "floor",
    wall: 0x6e5440,
    wallType: "wood",
    beams: 0.8,
    ceil: 0x3a2b21,
    win: { x: 0.6, y: 1.5, w: 1.1, h: 0.88 },
  });
  // the tarred rope with its winter knots, oars, a net and a bunk
  k.box(-r.x + 0.06, 1.8, 0.0, 0.08, 0.08, 2.6, oak);
  for (let i = 0; i < 5; i++)
    k.box(-r.x + 0.15, 1.8, -1.0 + i * 0.5, 0.1, 0.06, 0.06, oak);
  k.beam([-r.x + 0.2, 1.8, -1.0], [-r.x + 0.25, 0.4, -0.6], 0.05, 0x2a2420);
  k.beam([-r.x + 0.2, 1.8, 1.0], [-r.x + 0.25, 0.5, 1.3], 0.05, 0x2a2420);
  for (let i = 0; i < 6; i++)
    k.add(
      new T.SphereGeometry(0.07, 6, 5),
      -r.x + 0.22,
      0.6 + i * 0.2,
      -0.7 - i * 0.05,
      0x2a2420,
    );
  for (let i = 0; i < 3; i++)
    k.add(
      new T.TorusGeometry(0.3 - i * 0.06, 0.05, 5, 14),
      -2.4,
      0.08 + i * 0.07,
      1.8,
      0x2a2420,
      Math.PI / 2,
    );
  for (let i = 0; i < 2; i++) {
    k.beam(
      [r.x - 0.2, 0.1, -1.6 + i * 0.5],
      [r.x - 0.35, 2.3, -1.4 + i * 0.5],
      0.06,
      0x9c7a50,
    );
    k.box(
      r.x - 0.24,
      0.45,
      -1.62 + i * 0.5,
      0.06,
      0.7,
      0.18,
      0x9c7a50,
      0,
      0,
      0.06,
    );
  }
  for (let i = 0; i < 12; i++)
    k.beam(
      [-1 + i * 0.18, r.h - 0.1, -r.z + 0.1],
      [-1.1 + i * 0.19, 1.2 + (i % 3) * 0.1, -r.z + 0.2],
      0.01,
      0x8a7a5a,
    );
  bed(k, 2.4, 1.8, 0, 0x2f5f66);
  table(k, -0.4, -0.6, 1.0, 0.7);
  lantern(k, -0.4, 1.38, -0.6);
  k.cyl(0.5, 0.2, 2.2, 0.25, 0.25, 0.4, 0x5a4030, 10);
  return win;
};

const carver: Maker = (k, g, s, r) => {
  const win = shell(k, r, {
    floor: 0x6e5a44,
    floorType: "plain",
    wall: 0xc4a47c,
    beams: 1.4,
    posts: 2.1,
    win: { x: -2.2, y: 1.9, w: 1.25, h: 1.0 },
  });
  for (let i = 0; i < 70; i++)
    k.add(
      new T.CircleGeometry(0.05 + rnd() * 0.08, 5),
      (rnd() - 0.5) * 8,
      0.012,
      (rnd() - 0.5) * 7,
      0xd0a870,
      -Math.PI / 2,
      0,
      rnd() * 6,
    );
  // old doorframes leaning on the wall, hinge cuts at different heights
  for (let j = 0; j < 4; j++) {
    const z = -3.2 + j * 0.9,
      x = -r.x + 0.4 + j * 0.05;
    for (const dz of [-0.4, 0.4])
      k.box(x, 1.2, z + dz, 0.12, 2.4, 0.12, 0x8a6a46, 0, 0, 0.12);
    k.box(x + 0.14, 2.38, z, 0.12, 0.12, 0.92, 0x8a6a46, 0, 0, 0.12);
    for (const y of [0.4 + j * 0.15, 1.8 - j * 0.1])
      k.box(x + 0.02 + y * 0.12, y, z - 0.4, 0.14, 0.18, 0.06, 0x3a2b21);
  }
  // the bench with tools, a sawhorse and a rack of planes and saws
  k.box(1.2, 0.85, -2.6, 3.2, 0.14, 0.8, 0x9c7a50);
  for (const x of [-0.2, 2.6]) k.box(x, 0.4, -2.6, 0.12, 0.8, 0.7, oak);
  k.box(0.6, 0.98, -2.6, 0.3, 0.12, 0.1, 0x6e5038);
  k.box(1.8, 0.95, -2.5, 0.7, 0.05, 0.12, 0x7d8171, 0, 0.3);
  k.box(r.x - 0.06, 1.8, -1.0, 0.06, 1.0, 2.4, 0x6e5038);
  for (let i = 0; i < 5; i++)
    k.box(
      r.x - 0.12,
      1.8,
      -1.9 + i * 0.45,
      0.04,
      0.6,
      0.12,
      i % 2 ? 0x7d8171 : 0x9c7a50,
    );
  k.box(0.4, 0.65, 1.2, 1.6, 0.12, 0.2, oak);
  for (const n of [-1, 1])
    for (const d of [-0.2, 0.2])
      k.beam(
        [0.4 + n * 0.7, 0.65, 1.2 + d],
        [0.4 + n * 0.8, 0, 1.2 + d * 1.6],
        0.07,
      );
  k.cyl(0.4, 0.86, 1.2, 0.2, 0.2, 1.8, 0x8a6a46, 8, Math.PI / 2);
  for (let i = 0; i < 6; i++)
    k.box(
      2.6,
      0.12 + i * 0.12,
      2.4,
      2.0,
      0.1,
      0.3,
      [0x9c7a50, 0xb08a5a][i % 2],
    );
  return win;
};

export const tradeRooms: Record<string, Maker> = {
  cathedral,
  lodgings,
  apothecary,
  bath,
  cooper,
  bakery,
  weaver,
  house,
  scribe,
  guild,
  widow,
  ferry,
  carver,
};
void trim;
