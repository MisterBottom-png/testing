import * as T from "three";
import { Kit, oak, trim, brass, barrel, lantern, rnd } from "./kit.ts";
import {
  Lot,
  roof,
  fbox,
  window2,
  doorway,
  timbers,
  pictureSign,
  chimney,
  signCell,
  tile,
  slateCol,
  ashlar,
  darkStone,
  type Face,
} from "./art.ts";
import { foot, type Foot, type Site } from "./content.ts";

const thatch = 0x9a8152,
  shingle = 0x6d5a48;

export type HouseOpts = {
  wall: number;
  wallType?: string;
  /** stone ground floor height, 0 for none */
  base?: number;
  storeys: number;
  jetty?: number;
  ridge: "u" | "v";
  rise: number;
  roof?: number;
  roofType?: string;
  over?: number;
  timber?: boolean;
  shutters?: number;
  /** window columns along the front (v), per storey */
  cols?: number[];
  lit?: boolean;
  dormers?: number[];
  /** picture sign; `low` hangs it on the ground floor below any jetty */
  sign?: { a: number; y: number; size?: number; low?: boolean };
  chimneys?: [number, number][];
  stepped?: boolean;
  door?: { w?: number; h?: number; col?: number };
  sideWindows?: boolean;
};
/** A town house built from parts: storeys, jetties, roof, timbers, windows. */
export function townhouse(L: Lot, f: Foot, id: string, o: HouseOpts) {
  const hu = f.d / 2,
    hv = f.w / 2,
    sh = f.h / o.storeys,
    jet = o.jetty ?? 0,
    wt = o.wallType ?? "plaster",
    base = o.base ?? 0,
    dz = f.dz ?? 0;
  for (let i = 0; i < o.storeys; i++) {
    const y0 = i * sh,
      y1 = (i + 1) * sh,
      front = hu + jet * i,
      stoneFloor = base > 0 && i === 0;
    L.box(
      (front - hu) / 2,
      (y0 + y1) / 2,
      0,
      f.d + jet * i,
      sh,
      f.w + (i ? 0.1 : 0),
      stoneFloor ? ashlar : o.wall,
      0,
      0,
      0,
      stoneFloor ? "stone" : wt,
    );
    if (i > 0) {
      L.box(
        (front - hu) / 2,
        y0 + 0.05,
        0,
        f.d + jet * i + 0.2,
        0.22,
        f.w + 0.3,
        oak,
      );
      if (jet > 0)
        for (let v = -hv + 0.3; v <= hv; v += 1.1)
          L.box(front - jet / 2, y0 - 0.06, v, jet + 0.2, 0.16, 0.14, oak);
    }
    const face: Face = { axis: "u", at: front, n: 1 };
    if (o.timber && !stoneFloor)
      timbers(L, face, -hv, hv, y0 + 0.08, y1, 1.5, i > 0);
    const cols = o.cols ?? [-hv * 0.55, hv * 0.55];
    for (const a of cols) {
      if (i === 0 && Math.abs(a - dz) < 1.1) continue;
      window2(
        L,
        face,
        a,
        y0 + sh * 0.55,
        0.85,
        Math.min(1.3, sh * 0.42),
        !!o.lit && (i + Math.round(a)) % 2 === 0,
        o.shutters ?? 0x4d6b62,
      );
    }
    if (o.sideWindows !== false)
      for (const n of [-1, 1] as const)
        window2(
          L,
          { axis: "v", at: n * (hv + (i ? 0.05 : 0)), n },
          (front - hu) / 2 + 0.6 * n,
          y0 + sh * 0.55,
          0.7,
          Math.min(1.1, sh * 0.38),
          false,
          o.shutters ?? 0x4d6b62,
        );
  }
  const top = hu + jet * (o.storeys - 1);
  if (o.stepped) {
    // crow-stepped gable facing the street
    const steps = 5,
      w = f.w;
    for (let i = 0; i < steps; i++) {
      const sw = w * (1 - i / steps),
        y = f.h + (i + 0.5) * (o.rise / steps);
      L.box(top - 0.2, y, 0, 0.45, o.rise / steps, sw, o.wall, 0, 0, 0, wt);
      L.box(
        top - 0.2,
        y + o.rise / steps / 2 + 0.06,
        0,
        0.55,
        0.12,
        sw + 0.1,
        0xb3a891,
        0,
        0,
        0,
        "stone",
      );
    }
  }
  roof(L, {
    u0: -hu - 0.05,
    u1: top + 0.05,
    v0: -hv - 0.05,
    v1: hv + 0.05,
    y: f.h,
    rise: o.rise,
    along: o.ridge,
    col: o.roof ?? tile,
    type: o.roofType ?? "roof",
    wall: o.wall,
    wallType: wt,
    over: o.over,
  });
  for (const v of o.dormers ?? []) {
    const du = top - 0.9;
    L.box(du, f.h + 0.75, v, 1.3, 1.5, 1.3, o.wall, 0, 0, 0, wt);
    roof(L, {
      u0: du - 0.7,
      u1: du + 0.75,
      v0: v - 0.8,
      v1: v + 0.8,
      y: f.h + 1.5,
      rise: 0.8,
      along: "u",
      col: o.roof ?? tile,
      type: o.roofType ?? "roof",
      wall: o.wall,
      wallType: wt,
      over: 0.18,
    });
    window2(
      L,
      { axis: "u", at: du + 0.66, n: 1 },
      v,
      f.h + 0.75,
      0.6,
      0.7,
      !!o.lit,
      -1,
    );
  }
  for (const [u, v] of o.chimneys ?? [])
    chimney(L, u, v, f.h + o.rise * 0.4, o.rise * 0.75 + 0.8);
  doorway(
    L,
    { axis: "u", at: hu, n: 1 },
    dz,
    o.door?.w ?? 1.2,
    o.door?.h ?? 2.3,
    o.door?.col ?? 0x6a4a33,
  );
  L.box(hu + 0.45, 0.07, dz, 0.9, 0.14, 1.7, 0xa1957f, 0, 0, 0, "stone");
  if (o.sign)
    pictureSign(
      L,
      { axis: "u", at: o.sign.low ? hu : top, n: 1 },
      o.sign.a,
      o.sign.y,
      signCell[id] ?? 0,
      o.sign.size ?? 0.95,
    );
}

/** Steam drifting up from a vent: one Points draw with a moving shader. */
export function steam(x: number, y: number, z: number, n = 26) {
  const pos = new Float32Array(n * 3),
    seed = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    pos.set([(rnd() - 0.5) * 0.8, 0, (rnd() - 0.5) * 0.8], i * 3);
    seed[i] = rnd();
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(pos, 3));
  g.setAttribute("seed", new T.BufferAttribute(seed, 1));
  const time = { value: 0 },
    m = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { time },
      vertexShader: `attribute float seed;uniform float time;varying float a;
void main(){float t=fract(time*.07+seed);vec3 p=position;p.y+=t*4.5;p.x+=sin(time*.5+seed*9.)*t*1.2+t*1.4;p.z+=cos(time*.4+seed*7.)*t*.6;
a=sin(t*3.1416)*.32;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(90.+t*260.)/-mv.z;gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.93,.91,.88),a*smoothstep(.5,.05,d));}`,
    }),
    p = new T.Points(g, m);
  p.position.set(x, y, z);
  p.frustumCulled = false;
  p.onBeforeRender = () => {
    time.value = performance.now() / 1000;
  };
  return p;
}

function stack(
  L: Lot,
  u: number,
  v: number,
  len: number,
  rows: number,
  alongV = true,
) {
  for (let r = 0; r < rows; r++)
    for (let i = 0; i < 5 - r; i++) {
      const off = (i - (4 - r) / 2) * 0.3;
      if (alongV)
        L.cyl(
          u + off,
          0.16 + r * 0.27,
          v,
          0.14,
          0.14,
          len,
          [0x8a6a46, 0x9c7a50, 0x7a5a3e][(i + r) % 3],
          7,
          0,
          Math.PI / 2,
        );
      else
        L.cyl(
          u,
          0.16 + r * 0.27,
          v + off,
          0.14,
          0.14,
          len,
          [0x8a6a46, 0x9c7a50, 0x7a5a3e][(i + r) % 3],
          7,
          Math.PI / 2,
        );
    }
}
function fence(
  L: Lot,
  u0: number,
  v0: number,
  u1: number,
  v1: number,
  gap?: [number, number],
) {
  const len = Math.hypot(u1 - u0, v1 - v0),
    n = Math.max(2, Math.round(len / 0.5));
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      u = u0 + (u1 - u0) * t,
      v = v0 + (v1 - v0) * t;
    if (gap && (u0 === u1 ? v : u) > gap[0] && (u0 === u1 ? v : u) < gap[1])
      continue;
    L.box(u, 0.55, v, 0.09, 1.1, 0.09, 0x6e5038);
  }
  for (const y of [0.4, 0.9]) {
    if (gap) {
      const along = u0 === u1;
      const a0 = along ? v0 : u0,
        a1 = along ? v1 : u1;
      for (const [s, e] of [
        [a0, gap[0]],
        [gap[1], a1],
      ]) {
        const c = (s + e) / 2,
          l = Math.abs(e - s);
        if (along) L.box(u0, y, c, 0.06, 0.08, l, oak);
        else L.box(c, y, v0, l, 0.08, 0.06, oak);
      }
    } else L.beam([u0, y, v0], [u1, y, v1], 0.07);
  }
}

// ------------------------------------------------------------ each house

const builders: Record<
  string,
  (L: Lot, f: Foot, s: Site, group: T.Group) => void
> = {
  cathedral(L, f) {
    const hu = f.d / 2,
      hv = f.w / 2,
      stoneC = 0xab9d80;
    L.box(0, f.h / 2, -1, f.d, f.h, f.w - 2, stoneC, 0, 0, 0, "stone");
    roof(L, {
      u0: -hu - 0.1,
      u1: hu + 0.1,
      v0: -hv + 1,
      v1: hv - 3,
      y: f.h,
      rise: 7.5,
      along: "v",
      col: slateCol,
      type: "slate",
      wall: stoneC,
      wallType: "stone",
      over: 0.4,
    });
    // apse at the north end
    L.add(
      new T.CylinderGeometry(
        hu - 0.5,
        hu - 0.5,
        f.h * 0.85,
        16,
        1,
        false,
        0,
        Math.PI,
      ),
      0,
      (f.h * 0.85) / 2,
      -hv + 1,
      stoneC,
      0,
      Math.PI / 2,
      0,
      "stone",
    );
    L.add(
      new T.ConeGeometry(hu - 0.1, 5, 16, 1, false, 0, Math.PI),
      0,
      f.h * 0.85 + 2.5,
      -hv + 1,
      slateCol,
      0,
      Math.PI / 2,
      0,
      "slate",
    );
    // buttresses and tall lancet windows along both sides
    for (const n of [-1, 1])
      for (let v = -hv + 3; v < hv - 4; v += 3.2) {
        L.box(
          n * (hu + 0.45),
          f.h * 0.42,
          v,
          0.9,
          f.h * 0.84,
          0.8,
          ashlar,
          0,
          0,
          0,
          "stone",
        );
        L.box(
          n * (hu + 0.75),
          f.h * 0.86,
          v,
          0.4,
          1.6,
          0.6,
          ashlar,
          n * 0.0,
          0,
          n * -0.35,
          "stone",
        );
        if (v + 1.6 < hv - 4) {
          fbox(
            L,
            { axis: "u", at: n * hu, n: n as 1 | -1 },
            v + 1.6,
            f.h * 0.55,
            0.02,
            1.0,
            5.2,
            0.12,
            0xb3a891,
            "stone",
          );
          fbox(
            L,
            { axis: "u", at: n * hu, n: n as 1 | -1 },
            v + 1.6,
            f.h * 0.55,
            0.06,
            0.7,
            4.8,
            0.06,
            0x3f4f58,
            "plain",
          );
          L.add(
            new T.CylinderGeometry(0.35, 0.35, 0.06, 10, 1, false, 0, Math.PI),
            n * (hu + 0.07),
            f.h * 0.55 + 2.4,
            v + 1.6,
            0x3f4f58,
            Math.PI / 2,
            n > 0 ? Math.PI / 2 : -Math.PI / 2,
            0,
          );
        }
      }
    // twin towers with spires at the south end and a rose window between
    for (const n of [-1, 1]) {
      const tv = hv - 2.2,
        tu = n * 3.1;
      L.box(tu, 10, tv, 4.4, 20, 4.4, stoneC, 0, 0, 0, "stone");
      L.box(tu, 20.2, tv, 4.9, 0.5, 4.9, ashlar, 0, 0, 0, "stone");
      L.add(
        new T.ConeGeometry(3.3, 11, 8),
        tu,
        26,
        tv,
        slateCol,
        0,
        Math.PI / 8,
        0,
        "slate",
      );
      L.beam([tu, 31.4, tv], [tu, 33.2, tv], 0.12, brass);
      L.beam([tu, 32.6, tv - 0.5], [tu, 32.6, tv + 0.5], 0.1, brass);
      for (const y of [12, 16.5]) {
        fbox(
          L,
          { axis: "v", at: tv + 2.2, n: 1 },
          tu,
          y,
          0.02,
          1.0,
          2.4,
          0.1,
          0xb3a891,
          "stone",
        );
        fbox(
          L,
          { axis: "v", at: tv + 2.2, n: 1 },
          tu,
          y,
          0.05,
          0.6,
          2.0,
          0.06,
          0x262a2c,
        );
      }
    }
    L.box(0, f.h * 0.7, hv - 0.1, 2.2, 2.2, 0.3, 0xb3a891, 0, 0, 0, "stone");
    L.cyl(
      0,
      f.h * 0.7,
      hv + 0.06,
      1.3,
      1.3,
      0.12,
      0xb3a891,
      18,
      0,
      Math.PI / 2,
    );
    L.cyl(
      0,
      f.h * 0.7,
      hv + 0.12,
      1.0,
      1.0,
      0.1,
      0x6a4a3a,
      18,
      0,
      Math.PI / 2,
      "light",
    );
    for (let i = 0; i < 8; i++)
      L.box(
        0,
        f.h * 0.7,
        hv + 0.18,
        0.06,
        2.0,
        0.04,
        0x3a332c,
        0,
        0,
        (i * Math.PI) / 8,
      );
    // the side porch with its gable towards the street
    const dz = f.dz!;
    L.box(hu + 1.2, 2.5, dz, 2.4, 5, 4.2, stoneC, 0, 0, 0, "stone");
    roof(L, {
      u0: hu,
      u1: hu + 2.5,
      v0: dz - 2.2,
      v1: dz + 2.2,
      y: 5,
      rise: 2.4,
      along: "u",
      col: slateCol,
      type: "slate",
      wall: stoneC,
      wallType: "stone",
      over: 0.3,
    });
    const arch = new T.Shape();
    arch.moveTo(-1.0, 0);
    arch.lineTo(-1.0, 2.4);
    arch.absarc(0, 2.4, 1.0, Math.PI, 0, true);
    arch.lineTo(1.0, 0);
    arch.closePath();
    L.add(
      new T.ShapeGeometry(arch),
      hu + 2.42,
      0,
      dz,
      0x2a2420,
      0,
      Math.PI / 2,
      0,
    );
    L.add(
      new T.ShapeGeometry(arch).scale(1.25, 1.12, 1),
      hu + 2.41,
      0,
      dz,
      0xb3a891,
      0,
      Math.PI / 2,
      0,
      "stone",
    );
  },

  lodgings(L, f, s) {
    townhouse(L, f, s.id, {
      wall: 0xdcc6a2,
      storeys: 3,
      jetty: 0.45,
      ridge: "u",
      rise: 5.2,
      timber: true,
      cols: [-2.6, 1.0, 2.8],
      lit: true,
      chimneys: [[-2, -3]],
      sign: { a: -3.6, y: 2.9 },
      shutters: 0x3e5a64,
    });
    // an oriel on the first floor and a wash line with shirts across the side yard
    const hu = f.d / 2 + 0.45;
    L.box(hu + 0.45, 3.2, -1.6, 0.9, 1.6, 1.8, 0xdcc6a2, 0, 0, 0, "plaster");
    L.box(hu + 0.45, 2.3, -1.6, 1.0, 0.2, 1.9, oak);
    L.box(hu + 0.45, 4.1, -1.6, 1.1, 0.18, 2.0, tile, 0, 0, 0, "roof");
    window2(
      L,
      { axis: "u", at: hu + 0.9, n: 1 },
      -1.6,
      3.2,
      1.2,
      1.0,
      true,
      -1,
    );
    L.box(0, 0.9, f.w / 2 + 3.2, 0.15, 1.8 * 1.5, 0.15, oak);
    L.beam(
      [f.d / 2 - 1, 3.2, f.w / 2],
      [0, 2.6, f.w / 2 + 3.2],
      0.02,
      0xd8d0bc,
    );
    for (let i = 0; i < 4; i++) {
      const t = 0.2 + i * 0.2;
      L.box(
        f.d / 2 - 1 - t * (f.d / 2 - 1),
        2.65 - t * 0.6 - 0.35,
        f.w / 2 + t * 3.2,
        0.5,
        0.7,
        0.04,
        [0xe8e0cc, 0xc9d3d0, 0xd9c7a0][i % 3],
      );
    }
  },

  apothecary(L, f, s) {
    townhouse(L, f, s.id, {
      wall: 0xb9c4b4,
      base: 3.1,
      storeys: 2,
      ridge: "v",
      rise: 4.6,
      roof: slateCol,
      roofType: "slate",
      cols: [-2.4, 2.4],
      dormers: [0],
      timber: false,
      chimneys: [[-1.5, 2.5]],
      sign: { a: 2.3, y: 2.9, size: 0.8, low: true },
      shutters: 0x355c46,
    });
    // a bay window with jars beside the door
    const hu = f.d / 2,
      bv = -2.0;
    L.box(hu + 0.45, 0.45, bv, 0.9, 0.9, 2.2, ashlar, 0, 0, 0, "stone");
    L.box(hu + 0.45, 1.65, bv, 0.9, 1.5, 2.2, 0xe2a65a, 0, 0, 0, "light");
    for (const v of [-1.05, 0, 1.05])
      L.box(hu + 0.92, 1.65, bv + v, 0.1, 1.55, 0.1, oak);
    L.box(hu + 0.5, 2.5, bv, 1.15, 0.2, 2.4, oak);
    L.box(hu + 0.55, 2.68, bv, 1.2, 0.12, 2.5, slateCol, 0, 0, -0.2, "slate");
    for (let row = 0; row < 2; row++)
      for (let i = 0; i < 6; i++)
        L.cyl(
          hu + 0.85,
          1.12 + row * 0.55 + 0.17,
          bv - 0.85 + i * 0.34,
          0.1,
          0.13,
          0.34,
          [0x8a5a24, 0x5b6e3a, 0x9c6a2e, 0x3d5560][(i + row) % 4],
          8,
        );
    for (let row = 0; row < 2; row++)
      L.box(hu + 0.85, 1.1 + row * 0.55, bv, 0.12, 0.04, 2.0, oak);
  },

  bath(L, f, s, group) {
    const hu = f.d / 2,
      hv = f.w / 2,
      logs = 0x6a4c36;
    // log walls, a low shingled roof, a louvred steam vent on the ridge
    L.box(0, f.h / 2, 0, f.d, f.h, f.w, logs, 0, 0, 0, "wood");
    for (let y = 0.25; y < f.h; y += 0.42)
      for (const n of [-1, 1]) {
        L.cyl(
          n * (hu + 0.02),
          y,
          0,
          0.2,
          0.2,
          f.w + 0.6,
          0x7a5a3e,
          7,
          0,
          Math.PI / 2,
        );
        L.cyl(
          0,
          y + 0.2,
          n * (hv + 0.02),
          0.2,
          0.2,
          f.d + 0.6,
          0x7a5a3e,
          7,
          Math.PI / 2,
        );
      }
    L.box(0, 0.25, 0, f.d + 0.4, 0.5, f.w + 0.4, darkStone, 0, 0, 0, "stone");
    roof(L, {
      u0: -hu - 0.3,
      u1: hu + 0.3,
      v0: -hv - 0.3,
      v1: hv + 0.3,
      y: f.h,
      rise: 2.6,
      along: "v",
      col: shingle,
      type: "wood",
      wall: logs,
      wallType: "wood",
      over: 0.7,
    });
    const vv = -2.2;
    L.box(0, f.h + 2.7, vv, 1.6, 1.0, 1.8, oak);
    for (let i = 0; i < 4; i++)
      for (const n of [-1, 1])
        L.box(
          n * 0.82,
          f.h + 2.35 + i * 0.22,
          vv,
          0.06,
          0.08,
          1.7,
          0x4a382c,
          0,
          0,
          n * 0.5,
        );
    roof(L, {
      u0: -1.1,
      u1: 1.1,
      v0: vv - 1.1,
      v1: vv + 1.1,
      y: f.h + 3.2,
      rise: 0.8,
      along: "v",
      col: shingle,
      type: "wood",
      wall: oak,
      over: 0.2,
    });
    group.add(steam(L.X(0), f.h + 3.4, L.z + vv));
    chimney(L, -2.5, 3.5, f.h + 1, 2.8, 0x6f675c);
    group.add(steam(L.X(-2.5), f.h + 4, L.z + 3.5, 14));
    const front: Face = { axis: "u", at: hu + 0.2, n: 1 };
    doorway(L, front, f.dz!, 1.1, 2.1, 0x4a3324);
    for (const a of [1.6, 4.2]) window2(L, front, a, 2.0, 0.6, 0.5, true, -1);
    // woodpile under its own eave, buckets, a bench, birch whisks drying
    stack(L, 0, hv + 1.2, f.d - 1, 4, false);
    L.box(0, 2.0, hv + 1.2, f.d, 0.12, 1.6, shingle, -0.25, 0, 0, "wood");
    for (const u of [-hu + 0.4, hu - 0.4])
      L.box(u, 1.0, hv + 1.8, 0.14, 2.0, 0.14, oak);
    L.box(hu + 0.6, 0.45, -4.4, 0.45, 0.1, 2.4, oak);
    for (let i = 0; i < 3; i++)
      L.cyl(hu + 0.7, 0.2, -1.2 + i * 0.55, 0.2, 0.16, 0.38, 0x8a6a46, 10);
    for (let i = 0; i < 5; i++)
      L.cyl(hu + 0.3, 2.6, -5.4 + i * 0.35, 0.12, 0.03, 0.55, 0x6f7a48, 6);
    L.box(hu + 0.35, 2.9, -4.7, 0.05, 0.05, 1.8, oak);
    pictureSign(L, front, -3.2, 2.9, signCell.bath, 0.85);
  },

  cooper(L, f, s) {
    townhouse(L, f, s.id, {
      wall: 0xc9a27a,
      storeys: 1,
      ridge: "v",
      rise: 3.4,
      roof: tile,
      cols: [2.2],
      chimneys: [[-1.5, -2]],
      timber: true,
      sign: { a: 2.4, y: 2.8, size: 0.8, low: true },
    });
    // open yard to the street with a fence, barrels, staves, hoops and a fire basket
    const hu = f.d / 2,
      hv = f.w / 2;
    fence(L, hu, hv, hu + 3.4, hv);
    fence(L, hu + 3.4, hv, hu + 3.4, hv + 3.6);
    // open shed (lean-to) at the side
    for (const u of [-hu + 0.3, 0, hu - 0.3])
      L.box(u, 1.25, hv + 3.4, 0.16, 2.5, 0.16, oak);
    L.box(0, 2.75, hv + 1.7, f.d + 0.4, 0.14, 3.9, shingle, -0.3, 0, 0, "wood");
    for (let i = 0; i < 6; i++)
      barrel(
        L.k,
        L.X(-2.6 + (i % 3) * 1.05),
        L.z + hv + 1.2 + Math.floor(i / 3) * 1.1,
      );
    barrel(L.k, L.X(-2.1), L.z + hv + 1.7, 1.1);
    for (let i = 0; i < 12; i++)
      L.box(
        hu + 0.3 + rnd() * 0.3,
        0.75,
        hv + 0.5 + i * 0.22,
        0.05,
        1.5,
        0.14,
        0x9c7a50,
        0,
        0,
        -0.2,
      );
    for (let i = 0; i < 4; i++)
      L.add(
        new T.TorusGeometry(0.5, 0.03, 4, 16),
        hu - 0.05,
        1.8,
        -2 + i * 0.12,
        0x3d3a35,
        0,
        Math.PI / 2,
        0,
      );
    L.cyl(hu + 2.0, 0.35, hv + 2.0, 0.35, 0.25, 0.7, 0x3a332c, 8);
    L.box(
      hu + 2.0,
      0.72,
      hv + 2.0,
      0.4,
      0.06,
      0.4,
      0xff9a40,
      0,
      0.6,
      0,
      "light",
    );
    barrel(L.k, L.X(hu + 2.0), L.z + hv + 2.0, 0.75);
    L.cyl(hu + 1.6, 0.45, -1.6, 0.35, 0.3, 0.9, 0x7a5a3e, 3);
  },

  bakery(L, f, s, group) {
    townhouse(L, f, s.id, {
      wall: 0xe0c49a,
      base: 1.6,
      storeys: 1,
      ridge: "v",
      rise: 4.0,
      roof: tile,
      cols: [-2.4, 3.2],
      timber: true,
      dormers: [-2],
      sign: { a: 3.6, y: 2.6, size: 0.85, low: true },
    });
    const hu = f.d / 2,
      hv = f.w / 2;
    // the oven bulges out of the side wall with its own chimney
    L.add(
      new T.SphereGeometry(2.1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(
        1,
        0.9,
        1,
      ),
      -0.6,
      1.0,
      -hv - 0.6,
      0x9b8064,
      0,
      0,
      0,
      "stone",
    );
    L.box(-0.6, 0.5, -hv - 0.6, 4.2, 1.0, 4.0, darkStone, 0, 0, 0, "stone");
    chimney(L, -1.6, -hv - 1.4, 2.4, 4.6, 0x8a6a52);
    group.add(steam(L.X(-1.6), 7.2, L.z - hv - 1.4, 10));
    // shutter counter with loaves under a little canopy
    const front: Face = { axis: "u", at: hu, n: 1 };
    fbox(L, front, -1.4, 1.2, 0.25, 2.0, 0.08, 0.6, 0x84603f);
    fbox(L, front, -1.4, 1.55, 0.03, 1.8, 0.8, 0.06, 0x2a1d15);
    for (let i = 0; i < 5; i++)
      L.add(
        new T.IcosahedronGeometry(0.17, 1).scale(1.3, 0.7, 1),
        hu + 0.32,
        1.33,
        -2.2 + i * 0.4,
        0xb98a4c,
      );
    L.box(hu + 0.6, 2.25, -1.4, 1.2, 0.08, 2.4, tile, 0, 0, -0.3, "roof");
    stack(L, hu + 0.8, hv + 1.0, 1.6, 3);
    L.add(
      new T.TorusGeometry(0.25, 0.08, 6, 12),
      hu + 0.06,
      2.4,
      1.2,
      0xb98a4c,
      0,
      Math.PI / 2,
      0,
    );
  },

  weaver(L, f, s) {
    const hu = f.d / 2,
      hv = f.w / 2;
    townhouse(L, f, s.id, {
      wall: 0xc8cfc6,
      storeys: 2,
      ridge: "v",
      rise: 4.8,
      roof: slateCol,
      roofType: "slate",
      cols: [-3.2, 3.6],
      chimneys: [[-1.4, 3.6]],
      sign: { a: 0.5, y: 2.9 },
      sideWindows: false,
      shutters: 0x5a4a6e,
    });
    // tall north windows on the gable end, both floors, for even light at the loom
    const north: Face = { axis: "v", at: -hv, n: -1 };
    for (const a of [-1.8, 0, 1.8])
      for (const y of [1.9, 5.8]) {
        fbox(L, north, a, y, 0.02, 1.15, 2.7, 0.12, trim);
        fbox(L, north, a, y, 0.06, 0.9, 2.45, 0.06, 0x3a4b50);
        for (const yy of [-0.6, 0, 0.6])
          fbox(L, north, a, y + yy, 0.1, 0.9, 0.05, 0.04, oak);
      }
    // blue linen drying on a pole along the front
    L.box(hu + 0.9, 3.4, -1.2, 0.08, 0.08, 4.6, oak);
    for (const v of [-3.5, 1.1]) L.beam([hu, 3.4, v], [hu + 0.9, 3.4, v], 0.06);
    for (let i = 0; i < 3; i++)
      L.box(
        hu + 0.92,
        2.4,
        -2.8 + i * 1.3,
        0.03,
        2.0,
        1.05,
        [0x2f5f80, 0x6f8fa6, 0x3d4d7a][i],
      );
  },

  house(L, f, s) {
    townhouse(L, f, s.id, {
      wall: 0xb06a4c,
      storeys: 2,
      ridge: "u",
      rise: 5.0,
      roof: tile,
      stepped: true,
      cols: [-1.9, 1.9],
      sideWindows: true,
      sign: { a: 2.6, y: 2.8, size: 0.75, low: true },
      shutters: 0x2f4f51,
    });
    // a lamp niche over the door
    const hu = f.d / 2;
    L.box(hu + 0.05, 3.3, 0, 0.12, 0.95, 0.75, 0x3a2b22);
    L.cyl(hu + 0.12, 3.1, 0, 0.12, 0.08, 0.14, brass, 8);
    L.box(hu + 0.15, 3.28, 0, 0.06, 0.16, 0.06, 0xffd27a, 0, 0, 0, "light");
    L.add(
      new T.CylinderGeometry(0.42, 0.42, 0.14, 12, 1, false, 0, Math.PI),
      hu + 0.08,
      3.78,
      0,
      0xb3a891,
      Math.PI / 2,
      Math.PI / 2,
      0,
      "stone",
    );
    L.box(hu + 0.55, 0.4, 2.2, 0.4, 0.08, 1.4, oak);
  },

  scribe(L, f, s) {
    const hu = f.d / 2,
      hv = f.w / 2;
    townhouse(L, f, s.id, {
      wall: 0xd8c09a,
      base: 3.4,
      storeys: 2,
      ridge: "v",
      rise: 4.4,
      roof: tile,
      cols: [-2.6, 2.6],
      timber: true,
      chimneys: [[-1.2, -3]],
      sign: { a: 1.8, y: 2.8, size: 0.75, low: true },
    });
    // the loft: a wide dormer full of small panes
    L.box(
      hu - 0.8,
      f.h + 0.85,
      0.6,
      1.6,
      1.7,
      3.6,
      0xd8c09a,
      0,
      0,
      0,
      "plaster",
    );
    L.box(hu - 0.5, f.h + 1.85, 0.6, 2.4, 0.16, 4.0, tile, 0, 0, -0.18, "roof");
    for (let i = 0; i < 4; i++)
      window2(
        L,
        { axis: "u", at: hu, n: 1 },
        -0.6 + i * 0.8,
        f.h + 0.85,
        0.6,
        0.9,
        i % 2 === 0,
        -1,
      );
    // outside stair to the upper door
    const steps = 12;
    for (let i = 0; i < steps; i++)
      L.box(
        hu + 0.55,
        0.15 + i * 0.28,
        hv - 0.5 - i * 0.3,
        0.95,
        0.1,
        0.32,
        0x7a5a3e,
      );
    L.beam(
      [hu + 1.05, 0, hv - 0.5],
      [hu + 1.05, 3.4, hv - 0.5 - steps * 0.3],
      0.12,
    );
    L.beam(
      [hu + 1.05, 1.0, hv - 0.5],
      [hu + 1.05, 4.4, hv - 0.5 - steps * 0.3],
      0.06,
    );
    for (let i = 0; i <= steps; i += 3)
      L.box(
        hu + 1.05,
        0.5 + i * 0.28,
        hv - 0.5 - i * 0.3,
        0.06,
        1.0,
        0.06,
        oak,
      );
    L.box(hu + 0.55, 3.38, hv - 4.3, 1.1, 0.12, 1.2, 0x7a5a3e);
    for (const v of [hv - 4.8, hv - 0.6])
      L.box(hu + 1.0, 1.7, v, 0.14, 3.4, 0.14, oak);
    doorway(
      L,
      { axis: "u", at: hu, n: 1 },
      hv - 4.3,
      0.95,
      2.0,
      0x5a4030,
      3.44,
    );
    // sheets drying on a line in the loft
    L.beam(
      [hu + 0.2, f.h + 0.4, -0.9],
      [hu + 0.2, f.h + 0.4, 2.1],
      0.015,
      0xd8d0bc,
    );
  },

  guild(L, f, s) {
    const hu = f.d / 2,
      hv = f.w / 2,
      out = f.out!,
      ground = 3.2,
      wall = 0xd9c39a;
    // stone hall, open front on posts under the upper floor
    L.box(0, ground / 2, 0, f.d, ground, f.w, ashlar, 0, 0, 0, "stone");
    L.box(
      out / 2,
      (ground + f.h) / 2,
      0,
      f.d + out,
      f.h - ground,
      f.w,
      wall,
      0,
      0,
      0,
      "plaster",
    );
    timbers(L, { axis: "u", at: hu + out, n: 1 }, -hv, hv, ground, f.h, 1.5);
    for (let v = -hv + 0.3; v <= hv; v += 2.35) {
      L.box(hu + out - 0.2, ground / 2, v, 0.3, ground, 0.3, oak);
      L.beam(
        [hu + out - 0.2, ground - 0.9, v],
        [hu + out - 0.2 - 0.7, ground - 0.05, v + (v < 0 ? 0.6 : -0.6)],
        0.12,
      );
    }
    L.box(hu + out / 2, ground - 0.1, 0, out + 0.2, 0.24, f.w, oak);
    for (const a of [-3.6, 0, 3.6])
      window2(
        L,
        { axis: "u", at: hu + out, n: 1 },
        a,
        ground + 1.5,
        0.95,
        1.2,
        a === 0,
        0x6c5a33,
      );
    roof(L, {
      u0: -hu - 0.1,
      u1: hu + out + 0.1,
      v0: -hv - 0.1,
      v1: hv + 0.1,
      y: f.h,
      rise: 5.6,
      along: "u",
      col: tile,
      wall,
      wallType: "plaster",
    });
    // crane beam out of the gable with a pulley, rope and a weight
    const gy = f.h + 3.0;
    L.box(hu + out + 0.9, gy, 0, 2.6, 0.26, 0.26, oak);
    L.beam([hu + out, gy - 1.4, 0], [hu + out + 1.4, gy - 0.1, 0], 0.16);
    L.cyl(
      hu + out + 2.0,
      gy - 0.25,
      0,
      0.22,
      0.22,
      0.12,
      0x2e2e2c,
      10,
      0,
      Math.PI / 2,
    );
    L.beam(
      [hu + out + 2.15, gy - 0.3, 0],
      [hu + out + 2.15, 2.2, 0],
      0.03,
      0xb59e78,
    );
    L.add(
      new T.SphereGeometry(0.35, 8, 6).scale(1, 1.3, 0.9),
      hu + out + 2.15,
      1.9,
      0,
      0xc8b48a,
    );
    fbox(
      L,
      { axis: "u", at: hu + out, n: 1 },
      0,
      gy - 1.3,
      0.02,
      1.1,
      1.6,
      0.1,
      0x3a2b21,
    );
    // the big public scale in the open front
    L.box(hu + 0.3, 2.85, 1.5, 0.12, 0.12, 2.4, oak);
    L.beam([hu + 0.3, 2.85, 1.5], [hu + 0.3, 2.3, 1.5], 0.04, 0x3d3a35);
    L.box(hu + 0.3, 2.3, 1.5, 0.08, 0.06, 1.8, brass);
    for (const n of [-1, 1]) {
      L.beam(
        [hu + 0.3, 2.3, 1.5 + n * 0.85],
        [hu + 0.3, 1.2, 1.5 + n * 0.85],
        0.02,
        0x3d3a35,
      );
      L.cyl(hu + 0.3, 1.15, 1.5 + n * 0.85, 0.4, 0.3, 0.08, brass, 12);
    }
    for (let i = 0; i < 3; i++)
      L.add(
        new T.SphereGeometry(0.32, 8, 6).scale(1, 1.3, 0.85),
        hu + 0.6 + (i % 2) * 0.5,
        0.4,
        -2.5 - i * 0.6,
        0xc8b48a,
      );
    doorway(L, { axis: "u", at: hu, n: 1 }, -1.4, 1.5, 2.6, 0x5a3a28);
    pictureSign(
      L,
      { axis: "u", at: hu + out, n: 1 },
      -hv + 0.8,
      2.3,
      signCell.guild,
      0.9,
    );
  },

  widow(L, f, s) {
    townhouse(L, f, s.id, {
      wall: 0xe8dcc4,
      storeys: 3,
      jetty: 0.35,
      ridge: "u",
      rise: 5.6,
      roof: tile,
      timber: true,
      cols: [-1.3, 1.4],
      sign: { a: -1.8, y: 2.6, size: 0.7 },
      chimneys: [[-2.8, 0]],
      shutters: 0x6e3a2b,
      dormers: [],
    });
    // a herb bed behind a low wattle fence and window boxes
    const hu = f.d / 2;
    fence(L, hu + 0.3, -f.w / 2 + 0.3, hu + 0.3, -1.0);
    L.box(hu + 0.15, 0.15, -1.9, 0.3, 0.3, 1.6, 0x4a3a2c);
    for (let i = 0; i < 6; i++)
      L.add(
        new T.IcosahedronGeometry(0.18, 0),
        hu + 0.15,
        0.35,
        -2.5 + i * 0.25,
        [0x6f7a48, 0x8c8550, 0x9a5a6a][i % 3],
      );
    for (const v of [-1.3, 1.4]) {
      L.box(hu + 0.5, 2.6, v, 0.3, 0.2, 0.9, 0x6e5038);
      for (let i = 0; i < 4; i++)
        L.add(
          new T.IcosahedronGeometry(0.12, 0),
          hu + 0.5,
          2.78,
          v - 0.3 + i * 0.2,
          [0xb84a3a, 0x6f7a48][i % 2],
        );
    }
  },

  ferry(L, f, s) {
    const hu = f.d / 2,
      hv = f.w / 2,
      lift = 1.3,
      boards = 0x6e5440;
    // posts, a raised floor, board walls and a steep reed roof
    for (const u of [-hu + 0.3, 0, hu - 0.3])
      for (const v of [-hv + 0.3, 0, hv - 0.3])
        L.box(u, lift / 2, v, 0.3, lift, 0.3, oak);
    L.box(0, lift, 0, f.d + 0.2, 0.2, f.w + 0.2, oak);
    L.box(
      0,
      lift + (f.h - lift) / 2,
      0,
      f.d,
      f.h - lift,
      f.w,
      boards,
      0,
      0,
      0,
      "wood",
    );
    for (let v = -hv; v <= hv; v += 0.4)
      L.box(
        hu + 0.02,
        lift + (f.h - lift) / 2,
        v,
        0.05,
        f.h - lift,
        0.05,
        0x4a382c,
      );
    roof(L, {
      u0: -hu - 0.2,
      u1: hu + 0.2,
      v0: -hv - 0.2,
      v1: hv + 0.2,
      y: f.h,
      rise: 4.6,
      along: "v",
      col: thatch,
      type: "plain",
      wall: boards,
      wallType: "wood",
      over: 0.8,
    });
    L.box(0, f.h + 4.55, 0, 0.6, 0.3, f.w + 1.4, 0x6e5a3a);
    const front: Face = { axis: "u", at: hu, n: 1 };
    doorway(L, front, 0, 1.1, 2.1, 0x4a3324, lift);
    window2(L, front, -2.6, lift + 1.6, 0.8, 0.8, true, 0x2f5f66);
    window2(L, front, 2.6, lift + 1.6, 0.8, 0.8, false, 0x2f5f66);
    // deck and steps down to the street, a landing stage on posts into the river
    const out = f.out!;
    L.box(hu + out / 2, lift, 0, out, 0.14, 3.4, 0x7a5a3e);
    for (const v of [-1.6, 1.6])
      L.box(hu + out - 0.1, lift / 2, v, 0.2, lift, 0.2, oak);
    for (let i = 0; i < 4; i++)
      L.box(
        hu + out + 0.3 + i * 0.3,
        lift - (i + 1) * 0.3,
        0,
        0.3,
        0.1,
        1.2,
        0x7a5a3e,
      );
    const st0 = hu + 4.4,
      st1 = hu + 10;
    L.box((st0 + st1) / 2, 0.25, -3.2, st1 - st0, 0.12, 2.0, 0x7a5a3e);
    for (let u = st0; u <= st1; u += 1.4)
      for (const v of [-4.1, -2.3]) L.box(u, -0.5, v, 0.22, 1.8, 0.22, oak);
    L.box(st1 - 0.3, 1.0, -2.3, 0.18, 1.6, 0.18, oak);
    L.cyl(st1 - 0.3, 1.85, -2.3, 0.08, 0.18, 0.24, brass, 10);
    for (let i = 0; i < 3; i++)
      L.add(
        new T.TorusGeometry(0.28 - i * 0.05, 0.05, 5, 14),
        st0 + 1.0,
        0.35 + i * 0.06,
        -3.4,
        0xa38b62,
        Math.PI / 2,
      );
    // a skiff tied at the landing
    L.add(
      new T.CylinderGeometry(0.6, 0.35, 3.4, 8, 1, false, 0, Math.PI).scale(
        1,
        1,
        0.6,
      ),
      st1 - 1.6,
      -0.25,
      -5.0,
      0x5d4636,
      Math.PI / 2,
      0,
      Math.PI,
    );
    L.box(hu + 0.4, f.h - 0.3, 0, 0.1, 0.1, 2.0, oak);
    pictureSign(
      L,
      { axis: "v", at: hv, n: 1 },
      hu - 1.0,
      lift + 2.2,
      signCell.ferry,
      0.8,
    );
  },

  carver(L, f, s) {
    const hu = f.d / 2,
      hv = f.w / 2;
    townhouse(L, f, s.id, {
      wall: 0xc4a47c,
      storeys: 1,
      ridge: "u",
      rise: 3.8,
      roof: shingle,
      roofType: "wood",
      cols: [2.4],
      timber: true,
      sign: { a: 3, y: 2.9, size: 0.8, low: true },
      chimneys: [[-2.2, 2.4]],
    });
    // wide shop opening with the doors folded back and a bench inside
    const front: Face = { axis: "u", at: hu, n: 1 };
    fbox(L, front, -1.6, 1.25, 0.02, 2.8, 2.5, 0.08, 0x221a14);
    fbox(L, front, -1.6, 2.6, 0.06, 3.2, 0.24, 0.16, oak);
    for (const n of [-1, 1])
      L.box(hu + 0.75, 1.2, -1.6 + n * 1.5, 1.4, 2.3, 0.07, 0x7a5a3e);
    L.box(hu - 0.6, 0.85, -1.6, 0.7, 0.1, 2.4, 0x9c7a50);
    // timber yard with a covered rack and a sawhorse
    for (const u of [-hu + 0.3, hu - 0.3])
      L.box(u, 1.2, hv + 2.6, 0.16, 2.4, 0.16, oak);
    L.box(0, 2.5, hv + 1.4, f.d + 0.3, 0.12, 2.8, shingle, 0.28, 0, 0, "wood");
    for (let i = 0; i < 7; i++)
      L.box(
        0,
        0.25 + Math.floor(i / 3) * 0.22,
        hv + 1.0 + (i % 3) * 0.6,
        f.d - 0.8,
        0.18,
        0.4,
        [0x9c7a50, 0xb08a5a, 0x8a6a46][i % 3],
      );
    for (let i = 0; i < 6; i++)
      L.box(
        hu - 0.1,
        1.3,
        hv + 0.3 + i * 0.25,
        0.08,
        2.6,
        0.12,
        0xa0805a,
        0,
        0,
        -0.18,
      );
    L.box(hu + 1.6, 0.65, 2.6, 1.4, 0.12, 0.2, oak);
    for (const n of [-1, 1]) {
      L.beam(
        [hu + 1.6 + n * 0.6, 0.65, 2.3],
        [hu + 1.6 + n * 0.7, 0, 2.1],
        0.07,
      );
      L.beam(
        [hu + 1.6 + n * 0.6, 0.65, 2.9],
        [hu + 1.6 + n * 0.7, 0, 3.1],
        0.07,
      );
    }
    L.cyl(hu + 1.6, 0.85, 2.6, 0.22, 0.22, 1.8, 0x8a6a46, 8, Math.PI / 2);
  },
};

/** Builds one of the thirteen town buildings; false if there is no builder. */
export function townBuilding(k: Kit, s: Site, group: T.Group) {
  const b = builders[s.id];
  if (!b) return false;
  b(new Lot(k, s.x, s.z, s.door), foot(s.id), s, group);
  return true;
}

/** Houses outside the walls: varied, simpler, mostly without signs. */
export function outerHouse(
  k: Kit,
  x: number,
  z: number,
  door: number,
  i: number,
) {
  const L = new Lot(k, x, z, door),
    f: Foot = {
      w: 6 + (i % 4) * 1.6,
      d: 6 + ((i * 3) % 5),
      h: 3.6 + ((i * 7) % 4) * 0.9,
    };
  const walls = [0xd8c09a, 0xc9a27a, 0xe0cfa8, 0xb9c4b4, 0xb06a4c, 0xdcc6a2];
  townhouse(L, f, "outer", {
    wall: walls[i % walls.length],
    storeys: f.h > 5 ? 2 : 1,
    jetty: i % 3 === 0 ? 0.35 : 0,
    ridge: i % 2 ? "u" : "v",
    rise: 3 + (i % 3),
    roof: i % 5 === 0 ? thatch : i % 4 === 0 ? slateCol : tile,
    roofType: i % 5 === 0 ? "plain" : i % 4 === 0 ? "slate" : "roof",
    timber: i % 2 === 0,
    cols: f.w > 8 ? [-f.w * 0.3, f.w * 0.3] : [f.w * 0.25],
    sideWindows: false,
    chimneys: i % 3 ? [[-1, f.w / 4]] : [],
  });
}
void lantern;
