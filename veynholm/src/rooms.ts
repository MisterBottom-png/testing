import * as T from "three";
import {
  Kit,
  oak,
  trim,
  stone,
  brass,
  barrel,
  table,
  lantern,
  rnd,
} from "./kit.ts";
import {
  handShape,
  slateCol,
  ashlar,
  darkStone,
  linen,
  flame,
  tile,
  glow,
} from "./art.ts";
import { roomOf, type Site } from "./content.ts";
import { target, estatesBoard, N } from "./places.ts";
import { tradeRooms } from "./trades.ts";

export type Win = { x: number; y: number; w: number; h: number; z?: number };
export type Room = { x: number; z: number; h: number };
const now = () => performance.now() / 1000;

/** Floor, walls, ceiling, the street door behind the player and a window frame. */
export function shell(
  k: Kit,
  r: Room,
  o: {
    floor: number;
    floorType: string;
    wall: number;
    wallType?: string;
    dado?: number;
    beams?: number;
    ceil?: number;
    vault?: boolean;
    posts?: number;
    win: Win;
  },
) {
  const W = r.x * 2,
    D = r.z * 2;
  k.box(0, -0.06, 0, W + 0.5, 0.12, D + 0.5, o.floor, 0, 0, 0, o.floorType);
  const wt = o.wallType ?? "plaster";
  for (const n of [-1, 1]) {
    k.box(
      n * (r.x + 0.12),
      r.h / 2,
      0,
      0.24,
      r.h + 0.2,
      D + 0.5,
      o.wall,
      0,
      0,
      0,
      wt,
    );
    k.box(
      0,
      r.h / 2,
      n * (r.z + 0.12),
      W + 0.5,
      r.h + 0.2,
      0.24,
      o.wall,
      0,
      0,
      0,
      wt,
    );
    if (o.dado !== undefined) {
      k.box(n * (r.x - 0.02), 0.45, 0, 0.06, 0.9, D, o.dado, 0, 0, 0, "stone");
      k.box(0, 0.45, n * (r.z - 0.02), W, 0.9, 0.06, o.dado, 0, 0, 0, "stone");
    }
  }
  if (o.vault) {
    const g = new T.CylinderGeometry(
      r.x + 0.2,
      r.x + 0.2,
      D + 0.4,
      18,
      1,
      true,
      -Math.PI / 2,
      Math.PI,
    );
    k.add(g, 0, r.h - 0.2, 0, o.wall, Math.PI / 2, 0, 0, wt);
    for (let z = -r.z + 1; z < r.z; z += 2) {
      const rib = new T.TorusGeometry(r.x + 0.1, 0.12, 4, 16, Math.PI);
      k.add(rib, 0, r.h - 0.2, z, 0xb3a891, 0, 0, 0, "stone");
    }
  } else {
    k.box(
      0,
      r.h + 0.1,
      0,
      W + 0.5,
      0.2,
      D + 0.5,
      o.ceil ?? 0x6b5442,
      0,
      0,
      0,
      "wood",
    );
    const step = o.beams ?? 1.6;
    for (let x = -r.x + step / 2; x < r.x; x += step)
      k.box(x, r.h - 0.12, 0, 0.26, 0.3, D, oak);
  }
  if (o.posts)
    for (const n of [-1, 1])
      for (let z = -r.z + o.posts; z < r.z - 0.5; z += o.posts) {
        k.box(n * (r.x - 0.08), r.h / 2, z, 0.18, r.h, 0.2, trim);
        k.box(n * (r.x - 0.08), r.h / 2, -z * 0.98, 0.18, r.h, 0.2, trim);
      }
  // door to the street behind the entry point
  k.box(0, 1.2, r.z - 0.05, 1.3, 2.4, 0.1, 0x5e4230);
  k.box(0, 2.5, r.z - 0.06, 1.6, 0.2, 0.14, oak);
  for (const n of [-1, 1])
    k.box(n * 0.75, 1.25, r.z - 0.06, 0.16, 2.5, 0.14, oak);
  k.box(0.42, 1.1, r.z - 0.13, 0.08, 0.08, 0.06, brass);
  // window frame on the far wall (the glass is the street view)
  const w = o.win;
  k.box(w.x, w.y - w.h / 2 - 0.08, -r.z + 0.1, w.w + 0.4, 0.12, 0.26, trim);
  k.box(w.x, w.y + w.h / 2 + 0.06, -r.z + 0.05, w.w + 0.3, 0.12, 0.12, trim);
  for (const n of [-1, 1])
    k.box(
      w.x + n * (w.w / 2 + 0.06),
      w.y,
      -r.z + 0.05,
      0.12,
      w.h + 0.2,
      0.12,
      trim,
    );
  k.box(w.x, w.y, -r.z + 0.04, 0.06, w.h, 0.05, oak);
  k.box(w.x, w.y + w.h * 0.1, -r.z + 0.04, w.w, 0.05, 0.05, oak);
  return w;
}

/** Linen that lifts in a draught: plane with folds and a moving hem. */
export function cloth(w: number, h: number, col: number, amp = 0.06) {
  const g = new T.PlaneGeometry(w, h, 30, 6),
    p = g.getAttribute("position");
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    p.setZ(i, Math.sin(x * 5.3) * 0.07 + Math.sin(x * 12.1) * 0.02);
  }
  g.computeVertexNormals();
  const time = { value: 0 },
    m = new T.MeshStandardMaterial({
      color: col,
      roughness: 1,
      side: T.DoubleSide,
    });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.time = time;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nuniform float time;")
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
float lift = clamp((${(h / 2).toFixed(2)} - position.y) / ${h.toFixed(2)}, 0.0, 1.0);
transformed.z += (sin(time * 1.3 + position.x * 2.1) * 0.6 + sin(time * 0.53 + position.x * 0.7) * 0.4) * ${amp.toFixed(3)} * lift * lift;`,
      );
  };
  const mesh = new T.Mesh(g, m);
  mesh.onBeforeRender = () => {
    time.value = now();
  };
  return mesh;
}
export function shelf(
  k: Kit,
  x: number,
  z: number,
  w: number,
  h: number,
  rows: number,
  ry = 0,
  books = true,
) {
  const cos = Math.cos(ry),
    sin = Math.sin(ry),
    at = (a: number, b: number) => [
      x + a * cos + b * sin,
      z - a * sin + b * cos,
    ];
  for (const s of [-1, 1]) {
    const [px, pz] = at((s * w) / 2, 0);
    k.box(px, h / 2, pz, 0.08, h, 0.4, oak, 0, ry);
  }
  for (let i = 0; i <= rows; i++) {
    const [px, pz] = at(0, 0);
    k.box(px, 0.1 + (i * (h - 0.2)) / rows, pz, w, 0.06, 0.42, 0x6e5038, 0, ry);
    if (books && i < rows) {
      let a = -w / 2 + 0.08;
      while (a < w / 2 - 0.12) {
        const bw = 0.06 + rnd() * 0.07,
          bh = 0.26 + rnd() * 0.12,
          [bx, bz] = at(a + bw / 2, 0);
        k.box(
          bx,
          0.13 + (i * (h - 0.2)) / rows + bh / 2,
          bz,
          bw,
          bh,
          0.3,
          [0x6e2f25, 0x34504c, 0x7d6a45, 0x4a3b30, 0x8c6b3a][
            Math.floor(rnd() * 5)
          ],
          0,
          ry,
        );
        a += bw + 0.01;
      }
    }
  }
}
export function bench(
  k: Kit,
  x: number,
  z: number,
  len: number,
  ry = 0,
  h = 0.48,
) {
  k.box(x, h, z, len, 0.08, 0.38, 0x7a5a3e, 0, ry);
  for (const s of [-1, 1]) {
    const a = s * (len / 2 - 0.15),
      bx = x + a * Math.cos(ry),
      bz = z - a * Math.sin(ry);
    k.box(bx, h / 2, bz, 0.08, h, 0.34, oak, 0, ry);
  }
}
export function candle(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y + 0.08, z, 0.03, 0.03, 0.16, 0xeee2c4, 6);
  k.box(x, y + 0.2, z, 0.03, 0.06, 0.03, 0xffd27a, 0, 0, 0, "light");
}
export function sack(k: Kit, x: number, y: number, z: number, s = 1) {
  k.add(
    new T.SphereGeometry(0.32 * s, 8, 6).scale(1, 1.3, 0.85),
    x,
    y + 0.38 * s,
    z,
    0xd2c09a,
  );
}

// ------------------------------------------------------------- mortuary

/** A linen sheet laid over a still figure: a height field, edges falling over the slab. */
function drape() {
  const g = new T.PlaneGeometry(2.6, 1.4, 40, 18);
  g.rotateX(-Math.PI / 2);
  const p = g.getAttribute("position"),
    bump = (
      x: number,
      z: number,
      cx: number,
      cz: number,
      rx: number,
      rz: number,
      h: number,
    ) => {
      const q = 1 - ((x - cx) / rx) ** 2 - ((z - cz) / rz) ** 2;
      return q > 0 ? h * Math.sqrt(q) : 0;
    };
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i);
    let y = Math.max(
      bump(x, z, 0.05, 0, 0.82, 0.3, 0.24),
      bump(x, z, -0.95, 0, 0.2, 0.17, 0.24),
      bump(x, z, 0.98, 0.11, 0.16, 0.08, 0.2),
      bump(x, z, 0.98, -0.11, 0.16, 0.08, 0.2),
      bump(x, z, -0.55, 0, 0.25, 0.25, 0.18),
    );
    // soften into the slab and let the edges fall
    y = y * 0.92 + 0.03;
    const over =
      Math.max(0, Math.abs(z) - 0.46) + Math.max(0, Math.abs(x) - 1.12);
    y -= over * 1.7;
    p.setY(i, y + Math.sin(x * 9 + z * 4) * 0.008);
  }
  g.computeVertexNormals();
  return g;
}

function mortuary(k: Kit, g: T.Group, s: Site, r: Room): Win {
  const win = shell(k, r, {
    floor: 0x9a9282,
    floorType: "flags",
    wall: 0xd3cdbf,
    dado: 0x8d8576,
    beams: 1.3,
    ceil: 0x4c3d33,
    win: { x: 1.9, y: 1.75, w: 1.1, h: 0.88 },
  });
  // curtain rail across the room; the curtain closes the back chamber
  k.box(0, 2.72, -1.3, r.x * 2, 0.07, 0.07, 0x3a332c);
  for (let i = 0; i < 9; i++)
    k.add(
      new T.TorusGeometry(0.05, 0.012, 4, 8),
      -3.6 + i * 0.6,
      2.66,
      -1.3,
      brass,
      0,
      Math.PI / 2,
    );
  const curtain = cloth(3.7, 2.55, 0xe2d8c0, 0.08);
  target(
    g,
    s,
    {
      id: "mortuary:curtain",
      place: s.id,
      inside: true,
      name: N.curtain,
      at: [-2.1, 1.42, -1.3],
    },
    curtain,
  );
  // stone slab and the draped body (no injuries shown)
  const sx = 0.1,
    sz = -2.8;
  k.box(sx, 0.4, sz, 1.8, 0.8, 0.7, darkStone, 0, 0, 0, "stone");
  k.box(sx, 0.86, sz, 2.3, 0.14, 0.95, 0xa69c8a, 0, 0, 0, "stone");
  k.add(drape(), sx, 0.93, sz, linen);
  // candle stand at the head
  k.cyl(sx - 1.5, 0.6, sz + 0.6, 0.04, 0.12, 1.2, 0x3a332c, 8);
  candle(k, sx - 1.5, 1.2, sz + 0.6);
  // basin on a stand by the window, with a shaft of the last light
  const basinAt: [number, number, number] = [2.4, 0, -3.75];
  k.cyl(basinAt[0], 0.45, basinAt[2], 0.16, 0.24, 0.9, ashlar, 10);
  target(
    g,
    s,
    {
      id: "mortuary:basin",
      place: s.id,
      inside: true,
      name: N.basin,
      at: basinAt,
    },
    (b) => {
      b.add(
        new T.CylinderGeometry(0.42, 0.26, 0.2, 20, 1, true),
        0,
        1.0,
        0,
        0x9b8a6a,
      );
      b.add(new T.CylinderGeometry(0.26, 0.26, 0.02, 20), 0, 0.9, 0, 0x8a7a5c);
      b.add(
        new T.TorusGeometry(0.42, 0.025, 6, 20),
        0,
        1.1,
        0,
        0xb59e78,
        Math.PI / 2,
      );
      b.add(
        new T.CylinderGeometry(0.39, 0.39, 0.02, 20),
        0,
        1.06,
        0,
        0xf2cf8e,
        0,
        0,
        0,
        "light",
      );
    },
  );
  const shaft = glow(1.0, 2.3, flame, 0.22, "shaft");
  shaft.position.set(win.x + 0.1, 1.05, -3.2);
  shaft.rotation.set(-0.55, 0, 0);
  g.add(shaft);
  const pool = glow(1.2, 0.9, flame, 0.3, "patch");
  pool.position.set(2.3, 1.12, -3.7);
  pool.rotation.x = -Math.PI / 2;
  g.add(pool);
  // the front room: arrivals slate on the wall, effects shelf with the lead tally
  target(
    g,
    s,
    {
      id: "mortuary:slate",
      place: s.id,
      inside: true,
      name: N.slate,
      at: [r.x - 0.06, 1.75, 1.3],
      ry: -Math.PI / 2,
    },
    (b) => {
      b.box(0, 0, 0, 1.45, 1.0, 0.06, 0x5c4532);
      b.box(0, 0, 0.035, 1.3, 0.86, 0.02, 0x2d3534);
      for (let c = 0; c < 3; c++)
        for (let l = 0; l < 6; l++)
          b.box(
            -0.42 + c * 0.42 + (l % 2) * 0.03,
            0.32 - l * 0.13,
            0.05,
            0.22 + ((c + l) % 3) * 0.05,
            0.018,
            0.004,
            0xd8d4c8,
          );
      b.box(0, -0.53, 0.07, 1.3, 0.05, 0.1, 0x5c4532);
      b.box(0.3, -0.49, 0.08, 0.08, 0.025, 0.025, 0xf0ece0);
    },
  );
  k.box(-r.x + 0.22, 1.25, 1.2, 0.42, 0.06, 1.6, 0x6e5038);
  for (const z of [0.5, 1.9]) k.box(-r.x + 0.22, 1.1, z, 0.36, 0.25, 0.05, oak);
  k.box(-r.x + 0.24, 1.36, 1.5, 0.36, 0.16, 0.5, 0x5e6870);
  k.box(-r.x + 0.24, 1.32, 0.85, 0.3, 0.1, 0.4, 0x7b6a52);
  k.box(-r.x + 0.2, 1.4, 1.95, 0.22, 0.24, 0.12, 0x3c2e25);
  k.box(-r.x + 0.2, 1.4, 2.1, 0.22, 0.24, 0.12, 0x3c2e25);
  target(
    g,
    s,
    {
      id: "mortuary:tally",
      place: s.id,
      inside: true,
      name: N.tally,
      at: [-r.x + 0.26, 1.29, 0.5],
      reach: 2.4,
    },
    (b) => {
      b.box(0, 0, 0, 0.36, 0.03, 0.26, 0x7b5a3c);
      b.add(
        new T.CylinderGeometry(0.06, 0.06, 0.018, 14),
        0,
        0.025,
        0,
        0x8b9091,
      );
      b.add(
        new T.TorusGeometry(0.018, 0.006, 4, 8),
        0.05,
        0.035,
        0,
        0x6b7071,
        Math.PI / 2,
      );
      b.box(0.11, 0.022, 0.02, 0.1, 0.006, 0.01, 0xb59e78, 0, 0.4);
    },
  );
  // bench by the door, the inner bell of the bell pull, herbs on the beam
  bench(k, -r.x + 0.45, 3.2, 1.6, Math.PI / 2);
  k.beam([r.x, 2.4, 3.6], [r.x - 0.5, 2.4, 3.6], 0.05, 0x2e2e2c);
  k.cyl(r.x - 0.5, 2.22, 3.6, 0.07, 0.17, 0.26, brass, 10);
  k.beam([r.x - 0.5, 2.6, 3.6], [r.x - 0.1, 2.9, 3.6], 0.02, 0xb59e78);
  for (let i = 0; i < 5; i++) {
    // a short string from the beam, then a slim tied bundle
    k.beam([-2 + i * 0.5, 2.92, 1.9], [-2 + i * 0.5, 2.8, 1.9], 0.006, 0xb59e78);
    k.cyl(
      -2 + i * 0.5,
      2.66,
      1.9,
      0.045,
      0.028,
      0.26,
      [0x5d6640, 0x6e6a40, 0x62562f][i % 3],
      6,
    );
  }
  lantern(k, 0.6, 2.2, 3.9);
  return win;
}

// ------------------------------------------------------------- gate lodge

function lodge(k: Kit, g: T.Group, s: Site, r: Room): Win {
  const win = shell(k, r, {
    floor: 0x8d8576,
    floorType: "flags",
    wall: ashlar,
    wallType: "stone",
    vault: true,
    win: { x: 0.9, y: 1.7, w: 0.95, h: 0.76 },
  });
  // the key wall: a board of pegs with iron keys
  k.box(-r.x + 0.06, 1.65, 0, 0.08, 1.4, 2.6, 0x5c4532);
  for (let row = 0; row < 4; row++)
    for (let c = 0; c < 7; c++) {
      const z = -1.05 + c * 0.35,
        y = 2.15 - row * 0.32;
      k.box(-r.x + 0.14, y, z, 0.08, 0.03, 0.03, brass);
      if ((row * 7 + c) % 5 === 3) continue;
      k.add(
        new T.TorusGeometry(0.05, 0.012, 4, 10),
        -r.x + 0.16,
        y - 0.06,
        z,
        0x3d3a35,
        0,
        Math.PI / 2,
      );
      k.box(-r.x + 0.16, y - 0.18, z, 0.02, 0.16, 0.02, 0x3d3a35);
      k.box(-r.x + 0.16, y - 0.25, z + 0.03, 0.02, 0.04, 0.05, 0x3d3a35);
    }
  // small bell on a bracket with its pull
  k.beam([r.x, 2.5, -1.4], [r.x - 0.55, 2.5, -1.4], 0.06, 0x2e2e2c);
  k.cyl(r.x - 0.55, 2.28, -1.4, 0.08, 0.2, 0.3, brass, 12);
  k.beam([r.x - 0.55, 2.12, -1.4], [r.x - 0.55, 1.1, -1.4], 0.02, 0xb59e78);
  // desk with ledger, stool, cot, brazier and a rack of staves
  table(k, 1.4, 0.6, 1.4, 0.8);
  k.box(1.3, 1.1, 0.6, 0.5, 0.05, 0.36, 0x6e2f25);
  k.box(1.32, 1.13, 0.6, 0.46, 0.02, 0.34, 0xe9dcc0);
  candle(k, 1.85, 1.08, 0.35);
  k.cyl(1.4, 0.3, 1.5, 0.2, 0.2, 0.6, oak, 8);
  k.box(-2.4, 0.4, -2.0, 1.9, 0.3, 0.9, oak);
  k.box(-2.4, 0.6, -2.0, 1.8, 0.12, 0.8, 0x7b6a52);
  k.cyl(0, 0.35, -1.0, 0.3, 0.2, 0.7, 0x3a332c, 10);
  k.cyl(0, 0.72, -1.0, 0.26, 0.26, 0.06, 0xff9a40, 10, 0, 0);
  k.box(0, 0.74, -1.0, 0.3, 0.04, 0.3, 0xffa94d, 0, 0.5, 0, "light");
  for (let i = 0; i < 3; i++)
    k.beam(
      [r.x - 0.3, 0.05, 1.6 + i * 0.3],
      [r.x - 0.25, 2.4, 1.5 + i * 0.3],
      0.05,
    );
  k.box(r.x - 0.3, 1.6, 1.9, 0.12, 0.08, 1.0, oak);
  void s;
  return win;
}

// ------------------------------------------------------------- mill

function mill(k: Kit, g: T.Group, s: Site, r: Room): Win {
  const win = shell(k, r, {
    floor: 0x9a7a55,
    floorType: "floor",
    wall: 0xcbb48c,
    dado: ashlar,
    beams: 1.8,
    posts: 2.4,
    win: { x: -2.6, y: 2.1, w: 1.25, h: 1.0 },
  });
  for (const n of [-1, 1]) {
    k.box(
      n * (r.x - 0.03),
      0.8,
      0,
      0.06,
      1.6,
      r.z * 2,
      ashlar,
      0,
      0,
      0,
      "stone",
    );
    k.box(
      0,
      0.8,
      n * (r.z - 0.03),
      r.x * 2,
      1.6,
      0.06,
      ashlar,
      0,
      0,
      0,
      "stone",
    );
  }
  // big posts carrying the floor above
  for (const x of [-1.6, 1.6]) k.box(x, r.h / 2, 1.6, 0.34, r.h, 0.34, oak);
  // the public grain floor: paired millstones in their wooden tun, hopper and chute
  const mx = -2.6,
    mz = -1.6;
  k.cyl(mx, 0.45, mz, 1.05, 1.05, 0.9, 0x6b4f37, 16);
  k.cyl(mx, 0.93, mz, 0.95, 0.95, 0.08, 0x9b9282, 16);
  k.box(mx, 1.6, mz, 0.12, 1.3, 0.12, oak);
  k.add(
    new T.CylinderGeometry(0.75, 0.12, 0.85, 4),
    mx,
    2.5,
    mz,
    0x7a5a3e,
    0,
    Math.PI / 4,
  );
  for (const n of [-1, 1]) k.box(mx + n * 0.55, 1.9, mz, 0.1, 1.9, 0.1, oak);
  k.beam([mx + 0.9, 0.9, mz], [mx + 1.5, 0.3, mz + 0.4], 0.16, 0x7a5a3e);
  for (let i = 0; i < 7; i++)
    sack(
      k,
      -4.6 + (i % 4) * 0.75,
      i > 3 ? 0.62 : 0,
      2.6 + (i % 2) * 0.2,
      1 - (i % 3) * 0.08,
    );
  k.add(new T.ConeGeometry(0.9, 0.55, 12), -0.4, 0.27, 3.4, 0xc8a464);
  k.add(new T.ConeGeometry(0.6, 0.4, 12), 0.6, 0.2, 2.6, 0xd7bd84);
  // sack hoist chain from the floor above and a beam scale
  k.box(-0.5, r.h - 0.4, -0.4, 0.4, 0.5, 0.4, oak);
  k.beam([-0.5, r.h - 0.6, -0.4], [-0.5, 1.2, -0.4], 0.03, 0x3d3a35);
  k.add(new T.TorusGeometry(0.08, 0.02, 4, 8), -0.5, 1.12, -0.4, 0x3d3a35);
  k.box(0.8, 2.3, 0.6, 1.4, 0.06, 0.06, oak);
  k.beam([0.8, 2.3, 0.6], [0.8, r.h - 0.2, 0.6], 0.03, 0x3d3a35);
  for (const n of [-1, 1]) {
    k.beam(
      [0.8 + n * 0.65, 2.3, 0.6],
      [0.8 + n * 0.65, 1.7, 0.6],
      0.015,
      0x3d3a35,
    );
    k.cyl(0.8 + n * 0.65, 1.68, 0.6, 0.22, 0.15, 0.08, brass, 10);
  }
  // partition and door to the wheel room (x > 1.6, z < 0.2)
  const px = 1.6,
    pz = 0.2;
  k.box(px, r.h / 2, (pz - r.z) / 2, 0.14, r.h, r.z + pz, 0x6e5038);
  k.box((px + r.x) / 2 + 0.7, r.h / 2, pz, r.x - px - 1.4, r.h, 0.14, 0x6e5038);
  k.box(px + 0.35, r.h / 2, pz, 0.7, r.h, 0.14, 0x6e5038);
  k.box(px + 1.2, r.h - 1.2, pz, 1.1, 2.4, 0.14, 0x6e5038);
  for (let z = -r.z + 0.6; z < pz; z += 0.9)
    k.box(px - 0.08, r.h / 2, z, 0.05, r.h, 0.05, oak);
  // the wheel room: pit wheel on the axle, the outer wheel through the slot, sluice lever
  const ax = 4.2,
    ay = 2.1,
    az = -2.6;
  k.box(r.x - 0.06, ay, az, 0.1, 3.4, 1.5, 0x1d1a17);
  const sky = glow(1.4, 3.2, 0xffd7a0, 0.6, "patch");
  sky.position.set(r.x + 0.9, ay, az);
  sky.rotation.y = -Math.PI / 2;
  g.add(sky);
  const pit = new T.Group(),
    pk = new Kit(k.mats);
  pk.add(
    new T.TorusGeometry(1.45, 0.11, 6, 28),
    0,
    0,
    0,
    0x6e5038,
    0,
    Math.PI / 2,
  );
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    pk.box(0, Math.cos(a) * 1.6, Math.sin(a) * 1.6, 0.14, 0.18, 0.12, oak, a);
  }
  for (let i = 0; i < 4; i++)
    pk.box(0, 0, 0, 0.14, 2.9, 0.16, oak, (i * Math.PI) / 4);
  const outer = new Kit(k.mats);
  for (let a = 0; a < 16; a++) {
    const t = (a / 16) * Math.PI * 2;
    outer.box(
      0,
      2.55 * Math.cos(t),
      2.55 * Math.sin(t),
      1.0,
      0.5,
      0.12,
      0x705238,
      t,
    );
    outer.beam([0, 0, 0], [0, 2.5 * Math.cos(t), 2.5 * Math.sin(t)], 0.1);
  }
  const pg = pk.done();
  pit.add(pg);
  const ow = outer.done();
  ow.position.set(r.x + 1.3 - ax, 0, 0);
  pit.add(ow);
  pit.position.set(ax, ay, az);
  pg.children[0].onBeforeRender = () => {
    pit.rotation.x = now() * 0.55;
  };
  g.add(pit);
  k.cyl((ax + r.x) / 2, ay, az, 0.2, 0.2, r.x - ax + 0.6, oak, 10, Math.PI / 2);
  // sunlight through the slot, cut by the turning wheel, sweeping the partition
  const sweep = glow(4.6, 3.4, 0xffcf8a, 0.5, "spokes", {
    angle: () => pit.rotation.x,
    spokes: 16,
    sun: true,
  });
  sweep.position.set(px + 0.09, 2.3, az + 0.3);
  sweep.rotation.y = Math.PI / 2;
  g.add(sweep);
  const floorLight = glow(2.6, 1.6, 0xffcf8a, 0.4, "spokes", {
    angle: () => pit.rotation.x,
    spokes: 16,
    sun: true,
  });
  floorLight.rotation.x = -Math.PI / 2;
  floorLight.position.set(3.0, 0.02, az);
  g.add(floorLight);
  // sluice lever and its rope into the wall
  k.box(r.x - 0.35, 0.5, -4.4, 0.5, 1.0, 0.5, darkStone, 0, 0, 0, "stone");
  k.beam([r.x - 0.35, 0.9, -4.4], [r.x - 1.3, 2.0, -4.2], 0.1);
  k.beam([r.x - 1.3, 2.0, -4.2], [r.x - 0.05, 2.6, -4.6], 0.03, 0xb59e78);
  target(
    g,
    s,
    {
      id: "mill:mark",
      place: s.id,
      inside: true,
      name: N.mark,
      at: [r.x - 0.05, 1.35, -0.9],
      ry: -Math.PI / 2,
    },
    (b) => {
      b.box(0, 0, 0, 0.9, 0.9, 0.02, 0x9e9280);
      b.add(
        new T.TorusGeometry(0.3, 0.025, 4, 22, Math.PI),
        0.02,
        0.01,
        0.02,
        0xe6dccb,
        0,
        0,
        Math.PI / 2,
      );
      b.add(
        new T.TorusGeometry(0.3, 0.025, 4, 22, Math.PI),
        -0.02,
        -0.03,
        0.02,
        0xbfb39d,
        0,
        0,
        -Math.PI / 2,
      );
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        b.box(
          Math.cos(a) * 0.15 + (Math.cos(a) > 0 ? 0.02 : -0.02),
          Math.sin(a) * 0.15,
          0.02,
          0.3,
          0.02,
          0.01,
          0xd8ceb9,
          0,
          0,
          a,
        );
      }
      b.box(0, 0, 0.025, 0.02, 0.85, 0.01, 0x3d3a35, 0, 0, 0.08);
    },
  );
  target(
    g,
    s,
    {
      id: "mill:stone",
      place: s.id,
      inside: true,
      name: N.stone,
      at: [r.x - 0.06, 0.32, -3.4],
      ry: -Math.PI / 2,
      reach: 2.4,
    },
    (b) => {
      b.box(0, 0, 0, 0.66, 0.4, 0.04, 0x1d1a17);
      b.box(0.02, -0.01, 0.06, 0.58, 0.34, 0.12, 0xb3a891, 0, 0.05, 0.03);
    },
  );
  lantern(k, -0.2, 2.1, 4.6);
  return win;
}

// ------------------------------------------------------------- town hall

function hall(k: Kit, g: T.Group, s: Site, r: Room): Win {
  const win = shell(k, r, {
    floor: 0xa59a84,
    floorType: "flags",
    wall: 0xe4d8bd,
    dado: 0x9a8c78,
    beams: 2,
    ceil: 0x5a4334,
    posts: 2.8,
    win: { x: -3.2, y: 2.6, w: 1.5, h: 1.2 },
  });
  // checker tiles
  for (let x = -r.x + 0.5; x < r.x; x += 1)
    for (let z = -r.z + 0.5; z < r.z; z += 1)
      if ((Math.floor(x + 10) + Math.floor(z + 10)) % 2)
        k.box(x, 0.005, z, 0.98, 0.012, 0.98, 0x5f574b);
  // gallery along the right wall on posts, with its stair
  const gx = 4.3,
    gy = 3.2;
  k.box(
    (gx + r.x) / 2,
    gy,
    -1.6,
    r.x - gx,
    0.2,
    r.z * 2 - 3.2,
    0x6e5038,
    0,
    0,
    0,
    "wood",
  );
  for (let z = -r.z + 0.4; z < 2.3; z += 2)
    k.box(gx, gy / 2, z, 0.24, gy, 0.24, oak);
  k.box(gx, gy + 0.95, -1.6, 0.1, 0.1, r.z * 2 - 3.2, oak);
  for (let z = -r.z + 0.4; z < 2.3; z += 0.3)
    k.box(gx, gy + 0.5, z, 0.06, 0.8, 0.06, trim);
  for (let i = 0; i < 9; i++)
    k.box(3.7, 0.18 + i * 0.36, 4.7 - i * 0.28, 1.0, 0.1, 0.3, 0x7a5a3e);
  k.beam([3.2, 1.0, 4.9], [3.2, 4.2, 2.3], 0.08);
  // banners hanging from the gallery
  for (const [z, c] of [
    [-4.2, 0xa3412a],
    [-1.8, 0x2f5f66],
    [0.6, 0xc49a52],
  ] as const)
    k.box(gx - 0.05, gy - 0.8, z, 0.03, 1.4, 0.8, c);
  // visiting desk under the gallery
  table(k, 5.6, -3.4, 1.5, 0.8);
  k.box(5.5, 1.1, -3.4, 0.45, 0.04, 0.6, 0xe9dcc0);
  k.cyl(5.9, 1.12, -3.7, 0.05, 0.06, 0.1, 0x222222, 8);
  candle(k, 6.1, 1.08, -3.1);
  k.box(4.7, 0.48, -3.4, 0.45, 0.08, 0.45, 0x7a5a3e);
  k.box(4.5, 0.85, -3.4, 0.06, 0.8, 0.45, 0x7a5a3e);
  // the public counter, with a hand bell, a ledger and a quill
  target(
    g,
    s,
    {
      id: "hall:counter",
      place: s.id,
      inside: true,
      name: N.counter,
      at: [-1.6, 0, -1.3],
    },
    (b) => {
      b.box(0, 0.55, 0, 6.0, 1.1, 0.55, 0x6e5038);
      b.box(0, 1.14, 0, 6.3, 0.08, 0.8, 0x84603f);
      for (let i = 0; i < 8; i++)
        b.box(-2.6 + i * 0.74, 0.55, 0.29, 0.5, 0.8, 0.03, 0x5a4030);
      b.cyl(1.9, 1.27, 0.0, 0.04, 0.12, 0.16, brass, 10);
      b.box(-0.6, 1.21, -0.05, 0.6, 0.06, 0.42, 0x34504c);
      b.box(-0.6, 1.25, -0.05, 0.56, 0.02, 0.4, 0xe9dcc0);
      b.beam([0.3, 1.2, 0.1], [0.45, 1.5, 0.2], 0.015, 0xefe4cc);
    },
  );
  // clerk's side: stool and a press
  k.box(-1.0, 0.6, -2.3, 0.4, 0.08, 0.4, 0x7a5a3e);
  for (let i = 0; i < 4; i++)
    k.box(-3.4 + i * 0.85, 1.2, -r.z + 0.25, 0.8, 2.4, 0.4, 0x5a4030);
  // the public shelf by the left wall
  const sh = new T.Group();
  target(
    g,
    s,
    {
      id: "hall:shelf",
      place: s.id,
      inside: true,
      name: N.shelf,
      at: [-r.x + 0.28, 0, 1.5],
      ry: Math.PI / 2,
    },
    (b) => shelf(b, 0, 0, 2.6, 2.4, 4),
  );
  void sh;
  // hospice counter by the door with bowls and bread
  k.box(-4.4, 0.5, r.z - 0.6, 1.8, 1.0, 0.55, 0x7a5a3e);
  k.box(-4.4, 1.03, r.z - 0.6, 2.0, 0.06, 0.7, 0x84603f);
  for (let i = 0; i < 3; i++)
    k.add(
      new T.CylinderGeometry(0.16, 0.1, 0.09, 12),
      -5.0 + i * 0.5,
      1.1,
      r.z - 0.65,
      0x9b7a52,
    );
  k.add(
    new T.IcosahedronGeometry(0.2, 1).scale(1.3, 0.7, 1),
    -3.6,
    1.15,
    r.z - 0.6,
    0xb18449,
  );
  k.cyl(-4.4, 2.4, r.z - 0.07, 0.42, 0.42, 0.06, 0xc49a52, 16, 0, Math.PI / 2);
  k.cyl(-4.4, 2.4, r.z - 0.1, 0.24, 0.16, 0.06, 0x2f5f66, 12, 0, Math.PI / 2);
  // petition benches and a candle ring
  for (const z of [1.4, 2.8]) bench(k, -1.2, z, 3.4);
  k.add(
    new T.TorusGeometry(0.8, 0.04, 6, 20),
    0,
    r.h - 1.6,
    0.8,
    0x3d3a35,
    Math.PI / 2,
  );
  for (let i = 0; i < 6; i++)
    candle(k, Math.cos(i) * 0.8, r.h - 1.6, 0.8 + Math.sin(i) * 0.8);
  k.beam([0, r.h - 1.6, 0.8], [0, r.h, 0.8], 0.03, 0x3d3a35);
  // the town seal above the counter
  k.cyl(-1.6, 3.6, -r.z + 0.06, 0.62, 0.62, 0.08, 0xc49a52, 18, 0, Math.PI / 2);
  k.cyl(-1.6, 3.6, -r.z + 0.1, 0.36, 0.36, 0.06, 0xa3412a, 18, 0, Math.PI / 2);
  return win;
}

// ------------------------------------------------------------- inn

function booth(k: Kit, zc: number, r: Room) {
  const x0 = -r.x,
    x1 = -3.4,
    xc = (x0 + x1) / 2;
  table(k, xc, zc, x1 - x0 - 0.5, 0.8);
  for (const n of [-1, 1]) {
    k.box(xc, 0.48, zc + n * 0.95, x1 - x0, 0.08, 0.45, 0x6e5038);
    k.box(xc, 0.9, zc + n * 1.3, x1 - x0, 1.8, 0.1, 0x5a4030);
    k.box(xc, 1.82, zc + n * 1.3, x1 - x0 + 0.1, 0.08, 0.16, oak);
  }
  k.box(x1, 2.3, zc, 0.05, 0.05, 2.7, 0x3a332c);
  const half = new T.PlaneGeometry(1.1, 1.9, 6, 1),
    p = half.getAttribute("position");
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 9) * 0.05);
  half.computeVertexNormals();
  k.add(half, x1, 1.35, zc - 0.85, 0x7c3a2b, 0, Math.PI / 2, 0);
  candle(k, xc, 1.08, zc);
}
function inn(k: Kit, g: T.Group, s: Site, r: Room): Win {
  const win = shell(k, r, {
    floor: 0x9a7a55,
    floorType: "floor",
    wall: 0xd8be92,
    beams: 1.2,
    ceil: 0x4a382c,
    posts: 2.2,
    win: { x: -1.2, y: 1.8, w: 1.25, h: 1.0 },
  });
  booth(k, -3.0, r);
  booth(k, 2.9, r);
  // the stones table: a board with a grid and two colours of stones
  table(k, 1.0, -1.2, 1.5, 1.1);
  target(
    g,
    s,
    { id: "inn:stones", place: s.id, inside: true, name: N.stones, at: [1.0, 1.1, -1.2] },
    (b) => b.box(0, 0, 0, 0.8, 0.03, 0.8, 0x3b2d22),
  );
  for (let i = 0; i < 5; i++) {
    k.box(1.0, 1.12, -1.52 + i * 0.16, 0.66, 0.006, 0.012, 0xd9c7a0);
    k.box(0.68 + i * 0.16, 1.12, -1.2, 0.012, 0.006, 0.66, 0xd9c7a0);
  }
  for (let i = 0; i < 9; i++)
    k.add(
      new T.SphereGeometry(0.045, 8, 5).scale(1, 0.5, 1),
      0.68 + (i % 5) * 0.16,
      1.13,
      -1.52 + (Math.floor(i * 1.7) % 5) * 0.16,
      i % 2 ? 0x1d1b19 : 0xe8e0cc,
    );
  for (const [x, z] of [
    [1.0, 0.0],
    [1.0, -2.4],
    [-0.3, -1.2],
    [2.3, -1.2],
  ])
    k.cyl(x, 0.3, z, 0.2, 0.18, 0.6, 0x6e5038, 8);
  // hearth on the right wall
  k.box(r.x - 0.35, 1.0, -2.2, 0.7, 2.0, 2.0, ashlar, 0, 0, 0, "stone");
  k.box(r.x - 0.3, 0.55, -2.2, 0.62, 0.9, 1.2, 0x1d1714);
  k.box(r.x - 0.45, 0.25, -2.2, 0.4, 0.22, 0.9, 0xff8a3a, 0, 0, 0, "light");
  k.box(r.x - 0.4, 2.1, -2.2, 0.9, 0.12, 2.2, oak);
  k.box(r.x - 0.35, 2.8, -2.2, 0.6, 1.4, 1.2, ashlar, 0, 0, 0, "stone");
  const fire = glow(1.6, 1.2, 0xff9a4a, 0.25, "patch");
  fire.rotation.x = -Math.PI / 2;
  fire.position.set(r.x - 1.0, 0.02, -2.2);
  g.add(fire);
  // serving counter, barrels and cups on hooks
  k.box(r.x - 1.2, 0.55, 2.4, 0.6, 1.1, 2.6, 0x6e5038);
  k.box(r.x - 1.2, 1.12, 2.4, 0.8, 0.06, 2.8, 0x84603f);
  for (let i = 0; i < 3; i++) barrel(k, r.x - 0.45, 1.4 + i * 0.95);
  for (let i = 0; i < 6; i++) {
    k.box(r.x - 0.06, 2.2, 1.2 + i * 0.4, 0.1, 0.03, 0.03, 0x3d3a35);
    k.cyl(r.x - 0.16, 2.05, 1.2 + i * 0.4, 0.07, 0.06, 0.16, 0x8a6a46, 8);
  }
  // kitchen door in the far wall, light showing beneath it
  const kx = 3.9;
  k.box(kx, 1.15, -r.z + 0.06, 1.1, 2.2, 0.08, 0x4a3324);
  k.box(kx, 2.35, -r.z + 0.07, 1.4, 0.18, 0.14, oak);
  for (const n of [-1, 1])
    k.box(kx + n * 0.62, 1.2, -r.z + 0.07, 0.14, 2.4, 0.14, oak);
  k.box(kx, 0.025, -r.z + 0.06, 1.05, 0.035, 0.09, 0xffc070, 0, 0, 0, "light");
  const spill = glow(1.4, 1.1, 0xffb060, 0.35, "patch");
  spill.rotation.x = -Math.PI / 2;
  spill.position.set(kx, 0.015, -r.z + 0.5);
  g.add(spill);
  // the estates list by the door
  target(
    g,
    s,
    {
      id: "inn:board",
      place: s.id,
      inside: true,
      name: N.estates,
      at: [-2.4, 1.75, r.z - 0.08],
      ry: Math.PI,
    },
    estatesBoard,
  );
  // lanterns and a stair to the rooms above
  lantern(k, -1.6, 2.75, -2.2);
  lantern(k, -4.6, 2.7, 0);
  for (let i = 0; i < 8; i++)
    k.box(
      2.0 + i * 0.01,
      0.18 + i * 0.4,
      4.2 - i * 0.02,
      1.1,
      0.1,
      0.4,
      0x7a5a3e,
      0,
      0,
      0,
    );
  void tile;
  return win;
}

/** Furnish a site's own interior; returns its window or null. */
export function furnishOwn(s: Site, k: Kit): Win | null {
  const g = k.group,
    r = roomOf(s.id);
  const make = rooms[s.id];
  if (!make) return null;
  const win = make(k, g, s, r);
  // Every room's window can be traced on (a small pleasure). The target is
  // an unseen pane over the glass so taps on the window find it.
  if (win) {
    const pane = new T.Mesh(
      new T.PlaneGeometry(win.w, win.h),
      new T.MeshBasicMaterial({ visible: false }),
    );
    target(
      g,
      s,
      {
        id: "room:window",
        place: s.id,
        inside: true,
        name: N.window,
        at: [win.x, win.y, (win.z ?? -r.z) + 0.14],
      },
      pane,
    );
  }
  return win;
}
type Maker = (k: Kit, g: T.Group, s: Site, r: Room) => Win;
const rooms: Record<string, Maker> = {
  mortuary,
  mill,
  hall,
  inn,
  keeper: lodge,
  ...tradeRooms,
};
void stone;
void slateCol;
void handShape;
