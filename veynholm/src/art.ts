import * as T from "three";
import { Kit, oak, trim, brass, rnd } from "./kit.ts";
import { texture } from "./environment.ts";

/** Palette from the visual direction. */
export const river = 0x173840,
  slateCol = 0x42706b,
  tile = 0xac452a,
  ochre = 0xe39646,
  flame = 0xf5d294,
  ashlar = 0x9a8c78,
  darkStone = 0x6f675c,
  limewash = 0xd8ccb2,
  linen = 0xd9cfb8;

function canvas(size = 256) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return [c, c.getContext("2d")!] as const;
}
function finish(c: HTMLCanvasElement, repeat = true) {
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function grain(ctx: CanvasRenderingContext2D, n: number, size: number) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = rnd() > 0.5 ? "#ffffff0c" : "#2a1e140f";
    ctx.fillRect(rnd() * size, rnd() * size, 1 + rnd() * 2, 1);
  }
}
/** Coursed ashlar: rows of blocks of uneven length with soft mortar. */
export function ashlarTexture() {
  const [c, ctx] = canvas();
  ctx.fillStyle = "#857a6c";
  ctx.fillRect(0, 0, 256, 256);
  let y = 0;
  while (y < 256) {
    const h = 26 + Math.floor(rnd() * 3) * 6;
    let x = -Math.floor(rnd() * 40);
    while (x < 256) {
      const w = 34 + Math.floor(rnd() * 40),
        v = 170 + rnd() * 50;
      ctx.fillStyle = `rgb(${v},${v - 6},${v - 16})`;
      ctx.beginPath();
      ctx.roundRect(x + 2, y + 2, w - 3, Math.min(h, 256 - y) - 3, 3);
      ctx.fill();
      ctx.fillStyle = "rgba(255,246,226,.18)";
      ctx.fillRect(x + 4, y + 3, w - 8, 2);
      ctx.fillStyle = "rgba(40,30,20,.12)";
      ctx.fillRect(x + 3, y + h - 5, w - 6, 2);
      x += w;
    }
    y += h;
  }
  grain(ctx, 5000, 256);
  return finish(c);
}
/** Slate roof: offset rows of grey-green slates. */
export function slateTexture() {
  const [c, ctx] = canvas();
  ctx.fillStyle = "#2e3e3d";
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16)
    for (let x = -16; x < 256; x += 24) {
      const dx = x + ((y / 16) % 2 ? 12 : 0),
        v = 120 + rnd() * 70;
      ctx.fillStyle = `rgb(${v - 10},${v - 2},${v + 2})`;
      ctx.beginPath();
      ctx.roundRect(dx + 1, y + 1, 22, 15, [0, 0, 4, 4]);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.12)";
      ctx.fillRect(dx + 2, y + 12, 20, 2);
    }
  grain(ctx, 3000, 256);
  return finish(c);
}
/** Gravel and tufts for the foot of the town wall. */
export function gravelTexture() {
  const [c, ctx] = canvas();
  ctx.fillStyle = "#6f6551";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const v = 80 + rnd() * 90;
    ctx.fillStyle = `rgb(${v + 10},${v},${v - 16})`;
    ctx.beginPath();
    ctx.arc(rnd() * 256, rnd() * 256, 1 + rnd() * 2.6, 0, 7);
    ctx.fill();
  }
  for (let i = 0; i < 260; i++) {
    ctx.strokeStyle = ["#6d7a4f", "#8a8a52", "#a07d40"][i % 3];
    const x = rnd() * 256,
      y = rnd() * 256;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - 0.5) * 6, y - 4 - rnd() * 6);
    ctx.stroke();
  }
  return finish(c);
}

/**
 * Picture signs, one cell per trade, no lettering. Cells are 128 px in a
 * 8 × 4 atlas; `signCell` maps a trade to its cell.
 */
export const signCell: Record<string, number> = {
  mortuary: 0,
  mill: 1,
  hall: 2,
  inn: 3,
  lodgings: 4,
  apothecary: 5,
  bath: 6,
  cooper: 7,
  bakery: 8,
  weaver: 9,
  house: 10,
  scribe: 11,
  guild: 12,
  widow: 13,
  ferry: 14,
  carver: 15,
};
/** Back faces that carry a second picture: front cell -> back cell. */
export const signBack: Record<number, number> = { 8: 16, 3: 17, 2: 18, 4: 19, 14: 20 };
/** Painted sign pictures (public/art/signs) laid over the drawn cells. */
const signArt: [number, string][] = [
  [1, "wheel"],
  [5, "jars"],
  [6, "bath"],
  [7, "barrels"],
  [8, "bread"],
  [9, "cloth"],
  [11, "desk"],
  [12, "weights"],
  [15, "wood"],
  [16, "oven"],
  [17, "cups"],
  [18, "bell"],
  [19, "keys"],
  [20, "rope"],
];
export function signAtlas() {
  // 8 × 4 cells of 128 px.
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const x = c.getContext("2d")!;
  const ink = "#2a221b",
    gold = "#e9b866",
    cream = "#efe1bf",
    red = "#a3412a",
    blue = "#2f5f66";
  const cell = (i: number, bg: string, draw: () => void) => {
    const cx = (i % 8) * 128,
      cy = Math.floor(i / 8) * 128;
    x.save();
    x.translate(cx, cy);
    x.fillStyle = bg;
    x.fillRect(0, 0, 128, 128);
    x.strokeStyle = gold;
    x.lineWidth = 5;
    x.strokeRect(6, 6, 116, 116);
    x.translate(64, 64);
    x.lineCap = x.lineJoin = "round";
    draw();
    x.restore();
  };
  const fill = (col: string, path: () => void) => {
    x.fillStyle = col;
    x.beginPath();
    path();
    x.fill();
  };
  const line = (col: string, w: number, path: () => void) => {
    x.strokeStyle = col;
    x.lineWidth = w;
    x.beginPath();
    path();
    x.stroke();
  };
  // mortuary: a closed eye under a lid of cloth (a white drape)
  cell(0, "#3d4a4a", () => {
    fill(cream, () => {
      x.moveTo(-40, 20);
      x.quadraticCurveTo(0, -46, 40, 20);
      x.closePath();
    });
    line(ink, 4, () => {
      x.moveTo(-20, 8);
      x.quadraticCurveTo(0, 18, 20, 8);
    });
  });
  // mill: a wheel
  cell(1, blue, () => {
    line(cream, 7, () => x.arc(0, 0, 36, 0, 7));
    for (let a = 0; a < 8; a++)
      line(cream, 4, () => {
        x.moveTo(0, 0);
        x.lineTo(Math.cos(a * 0.785) * 36, Math.sin(a * 0.785) * 36);
      });
  });
  // hall: a seal with a ribbon
  cell(2, red, () => {
    fill(gold, () => x.arc(0, -6, 28, 0, 7));
    fill(red, () => x.arc(0, -6, 14, 0, 7));
    fill(gold, () => {
      x.moveTo(-14, 16);
      x.lineTo(-22, 44);
      x.lineTo(-6, 34);
      x.lineTo(0, 20);
      x.moveTo(14, 16);
      x.lineTo(22, 44);
      x.lineTo(6, 34);
      x.lineTo(0, 20);
    });
  });
  // inn: black stag head with antlers
  cell(3, "#c69a52", () => {
    fill(ink, () => x.ellipse(0, 14, 14, 24, 0, 0, 7));
    for (const s of [-1, 1]) {
      line(ink, 6, () => {
        x.moveTo(s * 8, -6);
        x.quadraticCurveTo(s * 30, -20, s * 26, -46);
      });
      line(ink, 5, () => {
        x.moveTo(s * 22, -22);
        x.lineTo(s * 40, -30);
        x.moveTo(s * 26, -34);
        x.lineTo(s * 14, -44);
      });
    }
  });
  // lodgings: a beaked mask
  cell(4, "#3b3732", () => {
    fill(cream, () => {
      x.ellipse(-8, -4, 22, 26, 0, 0, 7);
    });
    fill(cream, () => {
      x.moveTo(8, -10);
      x.quadraticCurveTo(50, 6, 42, 30);
      x.quadraticCurveTo(20, 16, 6, 14);
    });
    fill(ink, () => x.arc(-6, -8, 6, 0, 7));
  });
  // apothecary: mortar and pestle
  cell(5, "#4d5e45", () => {
    fill(gold, () => {
      x.moveTo(-34, -4);
      x.lineTo(34, -4);
      x.quadraticCurveTo(30, 36, 0, 38);
      x.quadraticCurveTo(-30, 36, -34, -4);
    });
    line(cream, 9, () => {
      x.moveTo(8, -4);
      x.lineTo(30, -42);
    });
  });
  // bath: a bucket and birch whisk
  cell(6, "#6b4a35", () => {
    fill(gold, () => {
      x.moveTo(-30, -6);
      x.lineTo(30, -6);
      x.lineTo(22, 38);
      x.lineTo(-22, 38);
    });
    line(ink, 4, () => {
      x.moveTo(-26, 10);
      x.lineTo(26, 10);
      x.moveTo(-24, 24);
      x.lineTo(24, 24);
    });
    line("#7f9a55", 6, () => {
      for (let i = 0; i < 6; i++) {
        x.moveTo(0, -8);
        x.lineTo(-24 + i * 10, -46);
      }
    });
  });
  // cooper: a barrel
  cell(7, "#3e4c48", () => {
    fill(gold, () => x.ellipse(0, 0, 28, 40, 0, 0, 7));
    line(ink, 5, () => {
      x.moveTo(-28, -16);
      x.lineTo(28, -16);
      x.moveTo(-28, 16);
      x.lineTo(28, 16);
    });
  });
  // bakery: a pretzel loaf
  cell(8, "#7a3d2a", () => {
    line(gold, 11, () => {
      x.moveTo(-30, 26);
      x.bezierCurveTo(-60, -40, 20, -40, 16, 8);
      x.moveTo(30, 26);
      x.bezierCurveTo(60, -40, -20, -40, -16, 8);
    });
  });
  // weaver: a shuttle and thread
  cell(9, "#5d4062", () => {
    fill(gold, () => {
      x.moveTo(-46, 0);
      x.quadraticCurveTo(0, -22, 46, 0);
      x.quadraticCurveTo(0, 22, -46, 0);
    });
    line("#9fc0c8", 4, () => {
      x.moveTo(-40, 30);
      x.quadraticCurveTo(0, 6, 40, 34);
    });
  });
  // house of the lamp: an oil lamp with flame
  cell(10, "#2f3c46", () => {
    fill(gold, () => x.ellipse(0, 22, 34, 12, 0, 0, 7));
    fill("#f3cf72", () => {
      x.moveTo(-6, 8);
      x.quadraticCurveTo(-10, -24, 0, -44);
      x.quadraticCurveTo(10, -24, 6, 8);
    });
  });
  // scribe: quill and ink pot
  cell(11, "#46413b", () => {
    fill(cream, () => {
      x.moveTo(-30, 40);
      x.quadraticCurveTo(-10, -20, 40, -44);
      x.quadraticCurveTo(10, 0, -24, 40);
    });
    fill(ink, () => x.ellipse(22, 30, 16, 10, 0, 0, 7));
  });
  // weighhouse: scales
  cell(12, "#6c5a33", () => {
    line(cream, 6, () => {
      x.moveTo(0, -40);
      x.lineTo(0, 36);
      x.moveTo(-40, -26);
      x.lineTo(40, -26);
      x.moveTo(-36, -26);
      x.lineTo(-44, 6);
      x.moveTo(-36, -26);
      x.lineTo(-28, 6);
      x.moveTo(36, -26);
      x.lineTo(28, 6);
      x.moveTo(36, -26);
      x.lineTo(44, 6);
      x.moveTo(-20, 36);
      x.lineTo(20, 36);
    });
    fill(gold, () => x.ellipse(-36, 8, 13, 5, 0, 0, 7));
    fill(gold, () => x.ellipse(36, 8, 13, 5, 0, 0, 7));
  });
  // alder house: an alder leaf
  cell(13, "#3f5a44", () => {
    fill("#b6a65a", () => x.ellipse(0, -4, 26, 36, 0, 0, 7));
    line("#3f5a44", 3, () => {
      x.moveTo(0, -38);
      x.lineTo(0, 44);
    });
  });
  // ferry: an oar across a wave
  cell(14, blue, () => {
    line(cream, 7, () => {
      x.moveTo(-40, -40);
      x.lineTo(24, 24);
    });
    fill(cream, () => x.ellipse(30, 30, 10, 18, -0.78, 0, 7));
    line("#9fc0c8", 5, () => {
      x.moveTo(-50, 34);
      x.quadraticCurveTo(-30, 22, -10, 34);
      x.quadraticCurveTo(10, 46, 30, 34);
    });
  });
  // carpenter: saw over a plane
  cell(15, "#7c5a3a", () => {
    fill(cream, () => {
      x.moveTo(-44, 10);
      x.lineTo(30, -24);
      x.lineTo(34, -14);
      x.lineTo(-40, 20);
    });
    fill(ink, () => x.roundRect(30, -34, 16, 26, 4));
  });
  const tex = finish(c, false);
  // Lay the painted boards over their cells as they load (the drawn ones
  // stay if a file is missing). Only the board is used: the 3D sign has
  // its own bracket.
  for (const [i, name] of signArt) {
    const img = new Image();
    img.onload = () => {
      const cx = (i % 8) * 128,
        cy = Math.floor(i / 8) * 128,
        h = Math.round(128 * (290 / 380));
      x.fillStyle = "#3a2b20";
      x.fillRect(cx, cy, 128, 128);
      x.drawImage(img, 66, 205, 380, 290, cx, cy + (128 - h) / 2, 128, h);
      tex.needsUpdate = true;
    };
    img.src = "/art/signs/sign-" + name + ".webp";
  }
  return tex;
}

/** Local frame of a lot: u away from the door wall, v along the street. */
export class Lot {
  constructor(
    public k: Kit,
    public x: number,
    public z: number,
    public s: number,
  ) {}
  X(u: number) {
    return this.x + this.s * u;
  }
  add(
    g: T.BufferGeometry,
    u: number,
    y: number,
    v: number,
    c: number,
    rx = 0,
    ry = 0,
    rz = 0,
    type = "plain",
  ) {
    if (this.s < 0) {
      const m = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz));
      g.applyMatrix4(m);
      mirror(g);
      this.k.add(g, this.X(u), y, this.z + v, c, 0, 0, 0, type);
    } else this.k.add(g, this.X(u), y, this.z + v, c, rx, ry, rz, type);
  }
  box(
    u: number,
    y: number,
    v: number,
    du: number,
    h: number,
    dv: number,
    c: number,
    rx = 0,
    ry = 0,
    rz = 0,
    type = "plain",
  ) {
    this.k.box(
      this.X(u),
      y,
      this.z + v,
      du,
      h,
      dv,
      c,
      rx,
      this.s * ry,
      this.s * rz,
      type,
    );
  }
  cyl(
    u: number,
    y: number,
    v: number,
    r1: number,
    r2: number,
    h: number,
    c: number,
    n = 10,
    rz = 0,
    rx = 0,
    type = "plain",
  ) {
    this.k.add(
      new T.CylinderGeometry(r1, r2, h, n),
      this.X(u),
      y,
      this.z + v,
      c,
      rx,
      0,
      this.s * rz,
      type,
    );
  }
  beam(a: number[], b: number[], th: number, c = oak) {
    this.k.beam(
      [this.X(a[0]), a[1], this.z + a[2]],
      [this.X(b[0]), b[1], this.z + b[2]],
      th,
      c,
    );
  }
}
/** Mirror a geometry in x and keep triangles facing outwards. */
export function mirror(g: T.BufferGeometry) {
  g.scale(-1, 1, 1);
  const flip = (arr: T.BufferAttribute | T.InterleavedBufferAttribute) => {
    const a = arr.array as Float32Array,
      n = arr.itemSize;
    for (let i = 0; i < arr.count; i += 3)
      for (let j = 0; j < n; j++) {
        const t = a[(i + 1) * n + j];
        a[(i + 1) * n + j] = a[(i + 2) * n + j];
        a[(i + 2) * n + j] = t;
      }
  };
  if (g.index) {
    const idx = g.index.array as Uint16Array;
    for (let i = 0; i < idx.length; i += 3) {
      const t = idx[i + 1];
      idx[i + 1] = idx[i + 2];
      idx[i + 2] = t;
    }
  } else for (const k of Object.keys(g.attributes)) flip(g.attributes[k]);
}
function tris(pts: number[][]) {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pts.flat(), 3));
  g.computeVertexNormals();
  return g;
}
export type RoofOpts = {
  u0: number;
  u1: number;
  v0: number;
  v1: number;
  y: number;
  rise: number;
  along: "u" | "v";
  col?: number;
  wall?: number;
  wallType?: string;
  type?: string;
  over?: number;
  hip?: boolean;
  /** leave out the gable triangle at the low or high end */
  noGable?: boolean;
};
/** Pitched roof with gable ends; ridge runs along u or v. */
export function roof(L: Lot, o: RoofOpts) {
  const over = o.over ?? 0.55,
    col = o.col ?? tile,
    type = o.type ?? "roof",
    uc = (o.u0 + o.u1) / 2,
    vc = (o.v0 + o.v1) / 2;
  if (o.along === "v") {
    const half = (o.u1 - o.u0) / 2,
      ang = Math.atan2(o.rise, half),
      len = Math.hypot(half, o.rise) + over;
    for (const side of [-1, 1])
      L.box(
        uc + side * (half / 2 + (over / 2) * Math.cos(ang)),
        o.y + o.rise / 2 - (over / 2) * Math.sin(ang) + 0.12,
        vc,
        len,
        0.24,
        o.v1 - o.v0 + over * 2,
        col,
        0,
        0,
        -ang * side,
        type,
      );
    L.box(
      uc,
      o.y + o.rise + 0.12,
      vc,
      0.34,
      0.26,
      o.v1 - o.v0 + over * 2,
      0x5b3a2c,
    );
    if (!o.noGable)
      for (const v of [o.v0, o.v1])
        L.add(
          tris([
            [o.u0 - uc, 0, 0],
            [o.u1 - uc, 0, 0],
            [0, o.rise, 0],
          ]),
          uc,
          o.y,
          v,
          o.wall ?? limewash,
          0,
          0,
          0,
          o.wallType ?? "plain",
        );
  } else {
    const half = (o.v1 - o.v0) / 2,
      ang = Math.atan2(o.rise, half),
      len = Math.hypot(half, o.rise) + over;
    for (const side of [-1, 1])
      L.box(
        uc,
        o.y + o.rise / 2 - (over / 2) * Math.sin(ang) + 0.12,
        vc + side * (half / 2 + (over / 2) * Math.cos(ang)),
        o.u1 - o.u0 + over * 2,
        0.24,
        len,
        col,
        ang * side,
        0,
        0,
        type,
      );
    L.box(
      uc,
      o.y + o.rise + 0.12,
      vc,
      o.u1 - o.u0 + over * 2,
      0.26,
      0.34,
      0x5b3a2c,
    );
    if (!o.noGable)
      for (const u of [o.u0, o.u1])
        L.add(
          tris([
            [0, 0, o.v0 - vc],
            [0, 0, o.v1 - vc],
            [0, o.rise, 0],
          ]),
          u,
          o.y,
          vc,
          o.wall ?? limewash,
          0,
          0,
          0,
          o.wallType ?? "plain",
        );
  }
}
/** A face of a block: outward normal along ±u or ±v at a fixed plane. */
export type Face = { axis: "u" | "v"; at: number; n: 1 | -1 };
/** Box placed on a face: a is along the face, y up, o out of the face. */
export function fbox(
  L: Lot,
  f: Face,
  a: number,
  y: number,
  o: number,
  wa: number,
  h: number,
  wo: number,
  c: number,
  type = "plain",
) {
  if (f.axis === "u") L.box(f.at + f.n * o, y, a, wo, h, wa, c, 0, 0, 0, type);
  else L.box(a, y, f.at + f.n * o, wa, h, wo, c, 0, 0, 0, type);
}
export function window2(
  L: Lot,
  f: Face,
  a: number,
  y: number,
  w = 0.9,
  h = 1.25,
  lit = false,
  shutters = 0x42706b,
) {
  fbox(L, f, a, y, 0.02, w + 0.22, h + 0.22, 0.14, trim);
  fbox(
    L,
    f,
    a,
    y,
    0.07,
    w,
    h,
    0.08,
    lit ? 0xe8b062 : 0x34474a,
    lit ? "light" : "plain",
  );
  fbox(L, f, a, y, 0.12, 0.07, h, 0.06, oak);
  fbox(L, f, a, y + h * 0.1, 0.12, w, 0.07, 0.06, oak);
  fbox(L, f, a, y - h / 2 - 0.1, 0.12, w + 0.36, 0.1, 0.22, trim);
  if (shutters >= 0)
    for (const s of [-1, 1])
      fbox(
        L,
        f,
        a + s * (w / 2 + 0.27),
        y,
        0.08,
        0.42,
        h + 0.1,
        0.06,
        shutters,
      );
}
export function doorway(
  L: Lot,
  f: Face,
  a: number,
  w = 1.3,
  h = 2.35,
  col = 0x6e4a31,
  y0 = 0,
) {
  fbox(L, f, a, y0 + h / 2 + 0.12, 0.02, w + 0.34, h + 0.25, 0.16, oak);
  fbox(L, f, a, y0 + h / 2, 0.07, w, h, 0.08, col);
  for (let i = 1; i < 4; i++)
    fbox(
      L,
      f,
      a - w / 2 + (i * w) / 4,
      y0 + h / 2,
      0.12,
      0.04,
      h,
      0.03,
      0x3c2a1e,
    );
  for (const y of [0.55, h - 0.5])
    fbox(L, f, a, y0 + y, 0.13, w * 0.9, 0.08, 0.04, 0x2e2e2c);
  fbox(L, f, a + w * 0.32, y0 + 1.15, 0.16, 0.1, 0.1, 0.08, brass);
}
/** Half-timber lines on a face between a0..a1 and y0..y1. */
export function timbers(
  L: Lot,
  f: Face,
  a0: number,
  a1: number,
  y0: number,
  y1: number,
  step = 1.6,
  braces = true,
) {
  const n = Math.max(2, Math.round((a1 - a0) / step)),
    s = (a1 - a0) / n;
  for (let i = 0; i <= n; i++)
    fbox(L, f, a0 + i * s, (y0 + y1) / 2, 0.06, 0.18, y1 - y0, 0.12, oak);
  for (const y of [y0 + 0.08, y1 - 0.08])
    fbox(L, f, (a0 + a1) / 2, y, 0.06, a1 - a0 + 0.1, 0.18, 0.13, oak);
  if (braces)
    for (let i = 0; i < n; i += 2) {
      const p = (a: number, y: number) =>
        f.axis === "u" ? [f.at + f.n * 0.06, y, a] : [a, y, f.at + f.n * 0.06];
      const a = a0 + i * s,
        flipb = (i / 2) % 2;
      L.beam(
        p(flipb ? a + s : a, y0 + 0.1),
        p(flipb ? a : a + s, y1 - 0.1),
        0.14,
      );
    }
}
/** Picture sign on a bracket. `cell` selects the trade picture. */
export function pictureSign(
  L: Lot,
  f: Face,
  a: number,
  y: number,
  cell: number,
  size = 1.1,
) {
  const arm = 1.15;
  const p = (o: number, yy: number) =>
    f.axis === "u" ? [f.at + f.n * o, yy, a] : [a, yy, f.at + f.n * o];
  L.beam(p(0, y + size / 2 + 0.12), p(arm + 0.2, y + size / 2 + 0.12), 0.11);
  L.beam(p(0, y - 0.2), p(arm * 0.6, y + size / 2 + 0.1), 0.08);
  for (const d of [0.25, arm])
    L.beam(
      p(d, y + size / 2 + 0.12),
      p(d, y + size / 2 - 0.02),
      0.03,
      0x2e2e2c,
    );
  const g = new T.PlaneGeometry(size, size),
    uv = g.getAttribute("uv"),
    at = (n: number, geo: T.BufferGeometry) => {
      const a = geo.getAttribute("uv"),
        cx = (n % 8) / 8,
        cy = 1 - (Math.floor(n / 8) + 1) / 4;
      for (let i = 0; i < a.count; i++)
        a.setXY(i, cx + uv.getX(i) / 8, cy + uv.getY(i) / 4);
    };
  const o = arm * 0.62 + 0.1,
    c = p(o, y);
  // the board stands across the street line so it reads from both ways;
  // some trades show a second picture on the back
  const back = g.clone();
  at(signBack[cell] ?? cell, back);
  at(cell, g);
  if (f.axis === "u") {
    L.add(g, c[0], c[1], c[2] + 0.04, 0xffffff, 0, 0, 0, "sign");
    L.add(back, c[0], c[1], c[2] - 0.04, 0xffffff, 0, Math.PI, 0, "sign");
    L.box(c[0], c[1], c[2], size + 0.1, size + 0.1, 0.05, 0x3a2b20);
  } else {
    L.add(g, c[0] + 0.04, c[1], c[2], 0xffffff, 0, Math.PI / 2, 0, "sign");
    L.add(back, c[0] - 0.04, c[1], c[2], 0xffffff, 0, -Math.PI / 2, 0, "sign");
    L.box(c[0], c[1], c[2], 0.05, size + 0.1, size + 0.1, 0x3a2b20);
  }
}
/** Chimney stack with a cap. */
export function chimney(
  L: Lot,
  u: number,
  v: number,
  y0: number,
  h: number,
  c = 0x8f6a52,
) {
  L.box(u, y0 + h / 2, v, 0.9, h, 0.9, c, 0, 0, 0, "stone");
  L.box(u, y0 + h + 0.1, v, 1.1, 0.2, 1.1, 0x5a4a3e);
}

/** A painted hand pointing along +x of its own frame, palm flat in the xy plane. */
export function handShape() {
  const s = new T.Shape();
  s.moveTo(-0.16, -0.12);
  s.lineTo(0.06, -0.12);
  s.quadraticCurveTo(0.12, -0.12, 0.12, -0.06);
  s.lineTo(0.12, -0.02);
  s.lineTo(0.36, -0.02);
  s.quadraticCurveTo(0.4, 0.02, 0.36, 0.05);
  s.lineTo(0.1, 0.05);
  s.lineTo(0.1, 0.08);
  s.quadraticCurveTo(0.04, 0.2, -0.02, 0.16);
  s.lineTo(0.0, 0.08);
  s.lineTo(-0.16, 0.08);
  s.quadraticCurveTo(-0.24, 0.08, -0.24, -0.02);
  s.quadraticCurveTo(-0.24, -0.12, -0.16, -0.12);
  // cuff
  const g = new T.ExtrudeGeometry(s, { depth: 0.015, bevelEnabled: false });
  return g;
}
/** Adds the town's extra material types to a shared material table once. */
export function townMats(mats: Record<string, T.Material>) {
  if (mats.stone) return mats;
  const std = (o: T.MeshStandardMaterialParameters) =>
    new T.MeshStandardMaterial({ vertexColors: true, ...o });
  mats.stone = std({
    map: ashlarTexture(),
    roughness: 0.93,
    side: T.DoubleSide,
  });
  mats.slate = std({ map: slateTexture(), roughness: 0.7 });
  mats.sign = std({ map: signAtlas(), roughness: 0.8 });
  mats.floor = std({ map: texture("/art/textures/tex-floor.webp"), roughness: 0.82 });
  mats.flags = std({ map: texture("/art/textures/tex-paving.webp"), roughness: 0.88 });
  mats.cloth = std({ roughness: 1, side: T.DoubleSide });
  return mats;
}
/** Small self-contained mesh for an aimable object, with its own material. */
export function objectMesh(build: (k: Kit) => void) {
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.86,
    side: T.DoubleSide,
  });
  const k = new Kit({ plain: mat }, false, true);
  build(k);
  const g = k.done();
  g.userData.own = true;
  return g;
}

/**
 * Soft additive light: a shaft from a window, a patch on a wall, or a sun
 * patch cut by turning spokes. `angle` reads a wheel's rotation so the
 * shadows move with it; `sun` scales the light by the scene's sun.
 */
export function glow(
  w: number,
  h: number,
  col: number,
  strength: number,
  mode: "shaft" | "patch" | "spokes",
  o: { angle?: () => number; spokes?: number; sun?: boolean } = {},
) {
  const time = { value: 0 },
    angle = { value: 0 },
    k = { value: strength },
    colour = { value: new T.Color(col) },
    base = new T.Color(col),
    m = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
      uniforms: { time, angle, col: colour, k },
      vertexShader:
        "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 vUv;uniform float time,k,angle;uniform vec3 col;
void main(){vec2 p=vUv-.5;float a=1.;
${
  mode === "shaft"
    ? "a=smoothstep(.5,.3,abs(p.x))*smoothstep(0.,.6,vUv.y)*(.75+.25*sin(time*.6+vUv.y*7.));"
    : mode === "patch"
      ? "a=smoothstep(.5,.18,abs(p.x))*smoothstep(.5,.18,abs(p.y));"
      : `float r=length(p*vec2(1.,${(h / w).toFixed(3)}));float ang=atan(p.y,p.x)-angle;
float spoke=smoothstep(.12,.3,abs(fract(ang*${((o.spokes ?? 8) / (Math.PI * 2)).toFixed(4)})-.5));
float rim=smoothstep(.36,.4,r)*(1.-smoothstep(.43,.47,r));
a=smoothstep(.5,.3,abs(p.x))*smoothstep(.5,.3,abs(p.y))*mix(1.,spoke,smoothstep(.06,.1,r))*(1.-rim*.8);`
}
gl_FragColor=vec4(col*a*k,1.);}`,
    }),
    mesh = new T.Mesh(new T.PlaneGeometry(w, h), m);
  let sun: T.DirectionalLight | null = null;
  mesh.onBeforeRender = (_r, scene) => {
    time.value = performance.now() / 1000;
    if (o.angle) angle.value = o.angle();
    if (o.sun) {
      if (!sun)
        scene.traverse((x) => {
          if (!sun && x instanceof T.DirectionalLight) sun = x;
        });
      const sunk = sun
        ? Math.min(1.2, (sun as T.DirectionalLight).intensity / 2)
        : 1;
      k.value = strength * sunk;
      if (sun)
        colour.value.copy(base).lerp((sun as T.DirectionalLight).color, 0.5);
    }
  };
  mesh.renderOrder = 2;
  return mesh;
}
