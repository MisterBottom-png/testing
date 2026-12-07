import * as T from "three";
import { Kit, oak, trim, stone, brass, barrel, lantern, rnd } from "./kit.ts";
import {
  Lot,
  roof,
  fbox,
  window2,
  doorway,
  timbers,
  pictureSign,
  chimney,
  handShape,
  objectMesh,
  signCell,
  tile,
  slateCol,
  ashlar,
  darkStone,
  limewash,
  linen,
  flame,
  type Face,
} from "./art.ts";
import { foot, doorPoint, town, type Site } from "./content.ts";
import { register } from "./targets.ts";

/** Places an aimable object: its own small mesh, registered for the aim layer. */
export function target(
  parent: T.Object3D,
  origin: { x: number; z: number },
  t: {
    id: string;
    place: string;
    inside: boolean;
    name: string;
    at: [number, number, number];
    ry?: number;
    reach?: number;
  },
  build: ((k: Kit) => void) | T.Object3D,
) {
  const obj = build instanceof T.Object3D ? build : objectMesh(build);
  obj.position.set(...t.at);
  obj.rotation.y = t.ry ?? 0;
  obj.name = t.id;
  parent.add(obj);
  register({
    id: t.id,
    name: t.name,
    place: t.place,
    inside: t.inside,
    pos: [origin.x + t.at[0], t.at[1], origin.z + t.at[2]],
    reach: t.reach,
    obj,
  });
  return obj;
}
export const N = {
  hand: "Painted hand|Нарисованная рука|Maalitud käsi",
  estates: "Estates list|Список имущества|Varaloend",
  curtain: "Linen curtain|Льняная занавесь|Linane kardin",
  slate: "Arrivals slate|Доска поступлений|Saabujate tahvel",
  tally: "Lead tally|Свинцовая бирка|Pliimärk",
  basin: "Basin|Таз|Kauss",
  mark: "Split wheel mark|Расколотый знак колеса|Lõhenenud rattamärk",
  stone: "Loose stone|Шатающийся камень|Lahtine kivi",
  shelf: "Public shelf|Общая полка|Avalik riiul",
  counter: "Public counter|Открытый стол|Avalik lett",
  graves: "Two family graves|Две семейные могилы|Kaks perekonnahauda",
  bench: "Bench under the arcade|Скамья под аркадой|Pink kaaristu all",
  tub: "Rain tub|Кадка для дождевой воды|Vihmatünn",
  stones: "Stones table|Стол для камешков|Kivimängu laud",
  window: "Misted window|Запотевшее окно|Udune aken",
};
/** Nearest named place to a point, using the same door points as walking. */
export function placeAt(x: number, z: number) {
  let best = "market",
    dist = Infinity;
  for (const p of town) {
    const d0 = doorPoint(
        p as { id: string; x: number; z: number; door?: number },
        0.2,
      ),
      d = Math.hypot(x - d0.x, z - d0.z);
    if (d < dist) {
      dist = d;
      best = p.id;
    }
  }
  return best;
}
/** Estates board with blank pinned sheets (no lettering). */
export function estatesBoard(k: Kit) {
  k.box(0, 0, 0, 1.5, 1.05, 0.08, 0x5a4030);
  k.box(0, 0.58, 0.02, 1.62, 0.1, 0.14, oak);
  k.box(0, -0.58, 0.02, 1.62, 0.1, 0.14, oak);
  for (let i = 0; i < 7; i++) {
    const x = -0.52 + (i % 4) * 0.34 + (i > 3 ? 0.17 : 0),
      y = i > 3 ? -0.22 : 0.2;
    k.box(
      x,
      y,
      0.05,
      0.26,
      0.34,
      0.012,
      [0xe9dcc0, 0xd8c9a6, 0xefe4cc][i % 3],
      0,
      0,
      (rnd() - 0.5) * 0.12,
    );
    for (let l = 0; l < 5; l++)
      k.box(
        x - 0.02,
        y + 0.11 - l * 0.055,
        0.058,
        0.16 - (l % 2) * 0.05,
        0.012,
        0.004,
        0x6d6255,
      );
    k.box(x, y + 0.15, 0.062, 0.03, 0.03, 0.01, 0xa3412a);
  }
}
function paintedHand(k: Kit, pointUp: boolean, col = 0xf2e7cf) {
  k.box(0, 0, -0.03, 0.62, 0.42, 0.05, 0x3d3128);
  const g = handShape();
  g.scale(1.3, 1.3, 1);
  k.add(
    g,
    pointUp ? 0.02 : -0.05,
    pointUp ? -0.04 : 0,
    0,
    col,
    0,
    0,
    pointUp ? Math.PI / 2 : 0,
  );
}

// ---------------------------------------------------------------- gate

/** South gate: two towers, an arch you can walk through, the estates board and the first hand. */
export function southGate(k: Kit, group: T.Group) {
  const shape = new T.Shape();
  shape.moveTo(-6.2, 0);
  shape.lineTo(-2.1, 0);
  shape.lineTo(-2.1, 3.7);
  shape.absarc(0, 3.7, 2.1, Math.PI, 0, true);
  shape.lineTo(2.1, 0);
  shape.lineTo(6.2, 0);
  shape.lineTo(6.2, 9.6);
  shape.lineTo(-6.2, 9.6);
  shape.closePath();
  const gh = new T.ExtrudeGeometry(shape, {
    depth: 4.8,
    bevelEnabled: false,
    curveSegments: 14,
  });
  k.add(gh, 0, 0, 73.6, ashlar, 0, 0, 0, "stone");
  // arch voussoirs and keystone on the town side
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI - (i / 10) * Math.PI;
    k.box(
      Math.cos(a) * 2.35,
      3.7 + Math.sin(a) * 2.35,
      73.5,
      0.5,
      0.62,
      0.2,
      0xb2a690,
      0,
      0,
      a - Math.PI / 2,
      "stone",
    );
  }
  k.box(0, 6.25, 73.45, 0.6, 0.8, 0.3, 0xc2b69e, 0, 0, 0, "stone");
  // portcullis half raised
  for (let i = -3; i <= 3; i++)
    k.box(i * 0.55, 5.2, 76, 0.09, 1.7, 0.09, 0x3a3029);
  for (let j = 0; j < 3; j++)
    k.box(0, 4.55 + j * 0.55, 76, 4.1, 0.09, 0.09, 0x3a3029);
  // gate leaves folded back against the passage
  for (const sx of [-1, 1]) {
    k.box(sx * 1.98, 1.9, 74.5, 0.14, 3.6, 1.9, 0x5e4230);
    for (let j = 0; j < 4; j++)
      k.box(sx * 1.9, 0.6 + j * 0.95, 74.5, 0.05, 0.1, 1.85, 0x2f2d2a);
  }
  // crenellated top and parapet walk
  for (let i = 0; i < 7; i++)
    k.box(-5.6 + i * 1.86, 10.1, 73.75, 1, 1, 0.5, ashlar, 0, 0, 0, "stone");
  for (let i = 0; i < 7; i++)
    k.box(-5.6 + i * 1.86, 10.1, 78.25, 1, 1, 0.5, ashlar, 0, 0, 0, "stone");
  k.box(0, 9.7, 76, 12.6, 0.25, 5, 0x857a6b, 0, 0, 0, "stone");
  // towers
  for (const sx of [-1, 1]) {
    const x = sx * 8.4;
    k.add(
      new T.CylinderGeometry(3.1, 3.5, 13, 14),
      x,
      6.5,
      76,
      ashlar,
      0,
      0,
      0,
      "stone",
    );
    k.add(
      new T.CylinderGeometry(3.45, 3.2, 0.7, 14),
      x,
      13.2,
      76,
      0x857a6b,
      0,
      0,
      0,
      "stone",
    );
    k.add(
      new T.CylinderGeometry(0.02, 3.9, 6.2, 14),
      x,
      16.6,
      76,
      slateCol,
      0,
      0,
      0,
      "slate",
    );
    k.beam([x, 19.6, 76], [x, 21.2, 76], 0.08, brass);
    // arrow slits on the town side of each tower
    for (const [y, a] of [
      [4.5, 0.5],
      [8.2, -0.4],
      [11.3, 0.1],
    ])
      k.box(
        x + 3.38 * Math.sin(a * sx),
        y,
        76 - 3.38 * Math.cos(a * sx),
        0.26,
        1.0,
        0.2,
        0x2b2622,
        0,
        -a * sx,
      );
  }
  // town walls either side, with a walkway and crenels
  for (const sx of [-1, 1]) {
    k.box(sx * 36.5, 3.6, 76, 51, 7.2, 2.6, ashlar, 0, 0, 0, "stone");
    for (let i = 0; i < 26; i++)
      k.box(
        sx * (12 + i * 1.96),
        7.65,
        75,
        1,
        0.9,
        0.5,
        ashlar,
        0,
        0,
        0,
        "stone",
      );
    for (let i = 0; i < 6; i++)
      k.box(
        sx * (16 + i * 9),
        3,
        74.4,
        1.2,
        6,
        0.9,
        0x857a6b,
        0,
        0,
        0,
        "stone",
      );
  }
  // road beyond the arch
  k.box(0, 0.015, 86, 6, 0.03, 16, 0x7a6a52);
  // lanterns either side of the arch
  lantern(k, -3.2, 3.1, 73.0);
  lantern(k, 3.2, 3.1, 73.0);
  // estates board on two posts with a little roof
  const bx = 2.7,
    bz = 57;
  for (const dx of [-0.95, 0.95]) k.box(bx + dx, 1.3, bz, 0.16, 2.6, 0.16, oak);
  k.box(bx, 2.75, bz, 2.4, 0.12, 0.8, 0x6b3a28, 0.25);
  k.box(bx, 2.62, bz, 2.2, 0.1, 0.18, oak);
  target(
    group,
    { x: 0, z: 0 },
    {
      id: "gate:board",
      place: "gate",
      inside: false,
      name: N.estates,
      at: [bx, 1.85, bz + 0.1],
    },
    estatesBoard,
  );
  target(
    group,
    { x: 0, z: 0 },
    {
      id: "gate:hand",
      place: "gate",
      inside: false,
      name: N.hand,
      at: [bx + 0.95, 0.95, bz + 0.12],
    },
    (h) => paintedHand(h, true),
  );
}
/** Painted hands from the gate to the mortuary door. */
export function routeHands(group: T.Group) {
  const used = new Set(["gate"]);
  const spots: [number, number, number][] = [
    [6.2, 53, 0],
    [6.2, 31, 0],
    [6.2, 9, 0],
    [6.2, -13, 0],
    [6.2, -35, 0],
    [6.2, -57, -Math.PI / 2],
  ];
  for (const [x, z, turn] of spots) {
    const place = placeAt(x, z);
    if (used.has(place)) continue;
    used.add(place);
    target(
      group,
      { x: 0, z: 0 },
      {
        id: "route:hand",
        place,
        inside: false,
        name: N.hand,
        at: [x, 1.6, z + 0.12],
      },
      (h) => {
        h.box(0, 0, -0.03, 0.5, 0.36, 0.05, 0x3d3128);
        const g = handShape();
        g.scale(1.1, 1.1, 1);
        // pointing up means straight on; the last one turns towards the mortuary
        h.add(g, 0, 0, 0, 0xf2e7cf, 0, 0, turn ? 0 : Math.PI / 2);
      },
    );
  }
}

// ---------------------------------------------------------------- mortuary

function mortuaryOutside(L: Lot, s: Site) {
  const f = foot(s.id),
    hu = f.d / 2,
    hv = f.w / 2,
    front: Face = { axis: "u", at: hu, n: 1 },
    wallCol = 0x8d8576;
  L.box(0, 0.3, 0, f.d + 0.3, 0.6, f.w + 0.3, darkStone, 0, 0, 0, "stone");
  L.box(0, f.h / 2, 0, f.d, f.h, f.w, wallCol, 0, 0, 0, "stone");
  roof(L, {
    u0: -hu,
    u1: hu,
    v0: -hv,
    v1: hv,
    y: f.h,
    rise: 4.4,
    along: "v",
    col: slateCol,
    type: "slate",
    wall: wallCol,
    wallType: "stone",
    over: 0.45,
  });
  // quoins at the corners
  for (const u of [-hu, hu])
    for (const v of [-hv, hv])
      for (let y = 0.4; y < f.h; y += 0.7)
        L.box(u, y, v, 0.5, 0.32, 0.5, 0xb3a891, 0, 0, 0, "stone");
  // narrow barred windows
  for (const a of [-3.2, 3.2]) {
    fbox(L, front, a, 2.0, 0.03, 0.7, 1.1, 0.1, 0xa69a83, "stone");
    fbox(L, front, a, 2.0, 0.08, 0.42, 0.85, 0.06, 0x2a3436);
    for (const b of [-0.1, 0.1])
      fbox(L, front, a + b, 2.0, 0.12, 0.04, 0.85, 0.04, 0x262624);
  }
  // small round window in each gable
  for (const v of [-hv, hv]) {
    L.cyl(
      0,
      f.h + 1.6,
      v + Math.sign(v) * 0.04,
      0.45,
      0.45,
      0.1,
      0xb3a891,
      14,
      0,
      Math.PI / 2,
    );
    L.cyl(
      0,
      f.h + 1.6,
      v + Math.sign(v) * 0.08,
      0.3,
      0.3,
      0.1,
      0x2a3436,
      14,
      0,
      Math.PI / 2,
    );
  }
  doorway(L, front, 0, 1.25, 2.3, 0x4a3628);
  // porch: two posts, a small gable roof facing the street, benches
  const pu = hu + f.out!;
  for (const v of [-1.4, 1.4]) {
    L.box(pu - 0.2, 1.35, v, 0.24, 2.7, 0.24, oak);
    L.box(pu - 0.2, 0.15, v, 0.42, 0.3, 0.42, darkStone, 0, 0, 0, "stone");
    L.box(
      hu + 0.95,
      0.45,
      v * 1.05,
      1.6,
      0.12,
      0.42,
      darkStone,
      0,
      0,
      0,
      "stone",
    );
  }
  roof(L, {
    u0: hu - 0.2,
    u1: pu + 0.1,
    v0: -1.75,
    v1: 1.75,
    y: 2.75,
    rise: 1.25,
    along: "u",
    col: slateCol,
    type: "slate",
    wall: oak,
    over: 0.25,
  });
  L.box(pu - 0.2, 2.75, 0, 0.22, 0.2, 3.2, oak);
  L.box(
    hu + 0.95,
    0.06,
    0,
    f.out! + 0.4,
    0.12,
    3.1,
    0xa1957f,
    0,
    0,
    0,
    "stone",
  );
  // bell pull: a bracket, a small bell and a rope with a wooden grip
  L.beam([hu + 0.1, 2.45, -0.95], [hu + 0.7, 2.45, -0.95], 0.08, 0x2e2e2c);
  L.cyl(hu + 0.7, 2.25, -0.95, 0.08, 0.2, 0.3, brass, 10);
  L.beam([hu + 0.7, 2.1, -0.95], [hu + 0.7, 1.05, -0.95], 0.025, 0xb59e78);
  L.box(hu + 0.7, 1.0, -0.95, 0.07, 0.18, 0.07, oak);
  lantern(L.k, L.X(hu + 0.45), 2.2, L.z + 1.0);
  pictureSign(
    L,
    { axis: "v", at: -hv, n: -1 },
    2.8,
    2.5,
    signCell.mortuary,
    0.8,
  );
  // a bier cart against the side wall and a dark yew
  L.box(1.2, 0.75, -hv - 0.9, 2.4, 0.1, 0.8, 0x5d4636);
  for (const u of [0.2, 2.2])
    L.cyl(u, 0.4, -hv - 1.35, 0.4, 0.4, 0.08, oak, 12, 0, Math.PI / 2);
  L.beam([2.4, 0.78, -hv - 0.7], [3.6, 0.3, -hv - 0.7], 0.07);
  L.beam([2.4, 0.78, -hv - 1.1], [3.6, 0.3, -hv - 1.1], 0.07);
  L.cyl(-2.5, 1.5, hv + 2.2, 0.2, 0.22, 3, 0x4b3a2c, 7);
  for (let i = 0; i < 3; i++)
    L.cyl(-2.5, 2.4 + i * 1.1, hv + 2.2, 0.2, 1.4 - i * 0.35, 1.7, 0x37493d, 9);
}

// ---------------------------------------------------------------- mill

function millOutside(L: Lot, s: Site) {
  const f = foot(s.id),
    hu = f.d / 2,
    hv = f.w / 2,
    base = 3.4,
    front: Face = { axis: "u", at: hu, n: 1 },
    plaster = 0xd8b98a;
  L.box(0, base / 2, 0, f.d, base, f.w, ashlar, 0, 0, 0, "stone");
  // timber floor above, jettied over the street side
  L.box(
    0.2,
    (base + f.h) / 2 + 0.1,
    0,
    f.d + 0.4,
    f.h - base,
    f.w + 0.3,
    plaster,
    0,
    0,
    0,
    "plaster",
  );
  L.box(0.2, base + 0.1, 0, f.d + 0.7, 0.22, f.w + 0.5, oak);
  for (let v = -hv; v <= hv; v += 1.4)
    L.box(hu + 0.35, base - 0.05, v, 0.5, 0.18, 0.16, oak);
  timbers(
    L,
    { axis: "u", at: hu + 0.4, n: 1 },
    -hv - 0.1,
    hv + 0.1,
    base + 0.2,
    f.h,
    1.75,
  );
  timbers(
    L,
    { axis: "v", at: hv + 0.15, n: 1 },
    -hu + 0.2,
    hu + 0.6,
    base + 0.2,
    f.h,
    1.6,
  );
  timbers(
    L,
    { axis: "v", at: -hv - 0.15, n: -1 },
    -hu + 0.2,
    hu + 0.6,
    base + 0.2,
    f.h,
    1.6,
  );
  roof(L, {
    u0: -hu - 0.1,
    u1: hu + 0.5,
    v0: -hv - 0.15,
    v1: hv + 0.15,
    y: f.h + 0.1,
    rise: 5.4,
    along: "v",
    col: tile,
    wall: plaster,
    wallType: "plaster",
  });
  // lucam: hoist dormer with a beam, pulley and a hanging sack
  const lv = -1.6;
  L.box(hu + 0.6, f.h + 1.1, lv, 1.4, 2.2, 2.2, plaster, 0, 0, 0, "plaster");
  roof(L, {
    u0: hu - 0.2,
    u1: hu + 1.4,
    v0: lv - 1.2,
    v1: lv + 1.2,
    y: f.h + 2.2,
    rise: 1.2,
    along: "u",
    col: tile,
    wall: plaster,
    wallType: "plaster",
    over: 0.3,
  });
  fbox(
    L,
    { axis: "u", at: hu + 1.3, n: 1 },
    lv,
    f.h + 1.0,
    0.01,
    1.1,
    1.6,
    0.08,
    0x3a2b21,
  );
  L.beam([hu + 1.2, f.h + 2.0, lv], [hu + 2.4, f.h + 2.0, lv], 0.2);
  L.cyl(
    hu + 2.3,
    f.h + 1.8,
    lv,
    0.18,
    0.18,
    0.12,
    0x2e2e2c,
    10,
    0,
    Math.PI / 2,
  );
  L.beam([hu + 2.4, f.h + 1.7, lv], [hu + 2.4, 3.2, lv], 0.03, 0xb59e78);
  L.add(
    new T.SphereGeometry(0.4, 8, 6).scale(1, 1.3, 0.9),
    hu + 2.4,
    2.8,
    lv,
    0xd7c8a6,
  );
  // windows: small on the stone base, larger in the timber floor
  const side: Face = { axis: "u", at: hu + 0.4, n: 1 };
  for (const a of [-5.2, 1.0, 5.2])
    window2(L, side, a, f.h - 1.4, 0.9, 1.1, a > 4);
  window2(L, front, 5.4, 1.9, 0.6, 0.8, false, -1);
  doorway(L, front, f.dz!, 1.6, 2.5, 0x6a4a33);
  // door canopy and flour sacks
  L.box(hu + 0.9, 2.95, f.dz!, 1.6, 0.12, 2.6, tile, 0, 0, -0.35, "roof");
  for (const a of [-0.8, 0.8])
    L.beam([hu + 0.05, 2.6, f.dz! + a], [hu + 1.5, 2.95, f.dz! + a], 0.08);
  for (let i = 0; i < 4; i++)
    L.add(
      new T.SphereGeometry(0.34, 8, 6).scale(1, 1.25, 0.85),
      hu + 0.6,
      0.42 + (i > 2 ? 0.6 : 0),
      f.dz! + 1.6 + (i % 3) * 0.6,
      0xd2c09a,
    );
  pictureSign(L, front, f.dz! - 1.6, 3.0, signCell.mill, 0.9);
  chimney(L, -2, -hv + 2, f.h + 2.4, 4.2);
  // mill race along the front, stone-lined, below street level
  const r0 = hu + 0.2,
    r1 = hu + 2.6,
    v0 = -hv - 1.2,
    v1 = -1.4;
  L.box((r0 + r1) / 2, -0.75, (v0 + v1) / 2, r1 - r0, 0.1, v1 - v0, 0x1e2b28);
  for (const u of [r0, r1])
    L.box(
      u,
      -0.3,
      (v0 + v1) / 2,
      0.3,
      0.8,
      v1 - v0,
      darkStone,
      0,
      0,
      0,
      "stone",
    );
  for (const v of [v0, v1])
    L.box(
      (r0 + r1) / 2,
      -0.3,
      v,
      r1 - r0,
      0.8,
      0.3,
      darkStone,
      0,
      0,
      0,
      "stone",
    );
  // sluice gate at the head of the race
  for (const u of [r0 + 0.15, r1 - 0.15])
    L.box(u, 1.0, v0 + 0.6, 0.22, 2.6, 0.22, oak);
  L.box((r0 + r1) / 2, 2.25, v0 + 0.6, r1 - r0, 0.2, 0.25, oak);
  L.box((r0 + r1) / 2, 0.2, v0 + 0.6, r1 - r0 - 0.3, 1.2, 0.1, 0x5f4632);
  L.beam([(r0 + r1) / 2, 0.8, v0 + 0.6], [(r0 + r1) / 2, 2.9, v0 + 0.6], 0.08);
  // old and new wheel marks on the base beside the wheel (the newer is sharper)
  for (const [r, c, y] of [
    [2.95, 0xb8ad97, 0.24],
    [2.75, 0xe0d6bf, 0.42],
  ] as const) {
    const arc = new T.TorusGeometry(r, 0.03, 4, 28, Math.PI * 0.6);
    L.add(
      arc,
      hu + 0.03,
      2.6 - y * 0.1,
      -4.6,
      c,
      0,
      Math.PI / 2,
      Math.PI * 0.2,
    );
  }
}
/** World placement of the mill wheel (its group is animated by the world). */
export function millWheelPos(s: Site) {
  const f = foot(s.id);
  return { x: s.x + s.door * (f.d / 2 + 1.4), y: 2.0, z: s.z - 4.6 };
}

// ---------------------------------------------------------------- hall

function hallOutside(L: Lot, s: Site) {
  const f = foot(s.id),
    hu = f.d / 2,
    hv = f.w / 2,
    au = hu + f.out!,
    ground = 4.4,
    plaster = 0xe0cfa8;
  // ground floor behind the arcade, upper floor over it
  L.box(0, ground / 2, 0, f.d, ground, f.w, ashlar, 0, 0, 0, "stone");
  L.box(
    f.out! / 2,
    (ground + f.h) / 2,
    0,
    f.d + f.out!,
    f.h - ground,
    f.w,
    plaster,
    0,
    0,
    0,
    "plaster",
  );
  L.box(
    f.out! / 2,
    ground + 0.05,
    0,
    f.d + f.out! + 0.2,
    0.3,
    f.w + 0.2,
    0xb3a891,
    0,
    0,
    0,
    "stone",
  );
  L.box(f.out! / 2, f.h - 0.1, 0, f.d + f.out! + 0.3, 0.3, f.w + 0.3, oak);
  // arcade: five round arches on piers
  const sh = new T.Shape(),
    piers = [-8, -4.8, -1.6, 1.6, 4.8, 8];
  sh.moveTo(-8.4, 0);
  for (let i = 0; i < piers.length - 1; i++) {
    const a = piers[i] + 0.4,
      b = piers[i + 1] - 0.4,
      r = (b - a) / 2;
    sh.lineTo(a, 0);
    sh.lineTo(a, 2.6);
    sh.absarc(a + r, 2.6, r, Math.PI, 0, true);
    sh.lineTo(b, 0);
  }
  sh.lineTo(8.4, 0);
  sh.lineTo(8.4, ground);
  sh.lineTo(-8.4, ground);
  sh.closePath();
  const arc = new T.ExtrudeGeometry(sh, {
    depth: 0.7,
    bevelEnabled: false,
    curveSegments: 8,
  });
  L.add(arc, au, 0, 0, ashlar, 0, -Math.PI / 2, 0, "stone");
  // vault ceiling of the arcade
  L.box(
    (hu + au) / 2,
    ground - 0.15,
    0,
    f.out!,
    0.2,
    f.w,
    0x9a8c78,
    0,
    0,
    0,
    "stone",
  );
  // steps up to the arcade across the middle three bays
  for (let i = 0; i < 3; i++)
    L.box(
      au + 0.35 + i * 0.4,
      0.1 + (2 - i) * 0.08,
      0,
      0.5,
      0.2 + (2 - i) * 0.16,
      9.8 - i * 0.6,
      0xa69a83,
      0,
      0,
      0,
      "stone",
    );
  // inner wall: double door and windows
  const inner: Face = { axis: "u", at: hu, n: 1 };
  doorway(L, inner, 0, 2.0, 2.9, 0x5a3a28);
  for (const a of [-6.4, -3.2, 3.2, 6.4])
    window2(L, inner, a, 1.9, 1.0, 1.4, false, -1);
  // upper floor: tall windows and a painted seal panel in the middle
  const upper: Face = { axis: "u", at: au, n: 1 };
  for (const a of [-6.4, -3.6, 3.6, 6.4])
    window2(L, upper, a, ground + 1.7, 1.0, 1.9, a === -3.6, 0x42706b);
  fbox(L, upper, 0, ground + 1.8, 0.02, 1.9, 1.9, 0.12, 0x2f4f51);
  L.cyl(au + 0.12, ground + 1.8, 0, 0.7, 0.7, 0.08, 0xc49a52, 16, Math.PI / 2);
  L.cyl(
    au + 0.16,
    ground + 1.8,
    0,
    0.42,
    0.42,
    0.08,
    0xa3412a,
    16,
    Math.PI / 2,
  );
  // a balcony rail under the seal
  L.box(au + 0.45, ground + 0.4, 0, 0.7, 0.12, 2.6, oak);
  for (let v = -1.2; v <= 1.2; v += 0.3)
    L.box(au + 0.75, ground + 0.75, v, 0.06, 0.7, 0.06, oak);
  L.box(au + 0.75, ground + 1.1, 0, 0.1, 0.1, 2.6, oak);
  // roof with hipped ends and the bell turret
  const ru0 = -hu - 0.2,
    ru1 = au + 0.2;
  roof(L, {
    u0: ru0,
    u1: ru1,
    v0: -hv - 0.2,
    v1: hv + 0.2,
    y: f.h,
    rise: 5.8,
    along: "v",
    col: tile,
    wall: plaster,
    wallType: "plaster",
  });
  const tu = (ru0 + ru1) / 2,
    ty = f.h + 5.6;
  L.box(tu, ty + 0.3, 0, 1.7, 0.6, 1.7, oak);
  for (const a of [-0.7, 0.7])
    for (const b of [-0.7, 0.7])
      L.box(tu + a, ty + 1.4, b, 0.16, 1.8, 0.16, oak);
  L.cyl(tu, ty + 1.3, 0, 0.14, 0.42, 0.6, brass, 12);
  L.box(tu, ty + 2.35, 0, 1.95, 0.16, 1.95, oak);
  L.add(
    new T.CylinderGeometry(0.02, 1.4, 1.9, 4),
    tu,
    ty + 3.35,
    0,
    slateCol,
    0,
    Math.PI / 4,
    0,
    "slate",
  );
  L.beam([tu, ty + 4.2, 0], [tu, ty + 5.0, 0], 0.07, brass);
  chimney(L, -1.5, -hv + 1.5, f.h + 2, 4.6);
  chimney(L, -1.5, hv - 1.5, f.h + 2, 4.6);
  pictureSign(
    L,
    { axis: "u", at: au, n: 1 },
    -hv + 0.6,
    ground - 0.9,
    signCell.hall,
    0.85,
  );
  for (const a of [-4.8, 4.8]) lantern(L.k, L.X(au + 0.35), 3.1, L.z + a);
}

// ---------------------------------------------------------------- inn

function innOutside(L: Lot, s: Site) {
  const f = foot(s.id),
    hu = f.d / 2,
    hv = f.w / 2,
    wall = 0xc98e62,
    upper = 0xe2c393,
    front: Face = { axis: "u", at: hu, n: 1 },
    jet = 0.5,
    floor1 = 3.2;
  // main block: ground floor and a jettied upper floor
  L.box(0, floor1 / 2, 0, f.d, floor1, f.w, wall, 0, 0, 0, "plaster");
  L.box(
    jet / 2,
    (floor1 + f.h) / 2 + 0.1,
    0,
    f.d + jet,
    f.h - floor1,
    f.w + 0.2,
    upper,
    0,
    0,
    0,
    "plaster",
  );
  L.box(jet / 2, floor1 + 0.1, 0, f.d + jet + 0.2, 0.24, f.w + 0.4, oak);
  for (let v = -hv; v <= hv; v += 1.2)
    L.box(hu + 0.3, floor1 - 0.06, v, 0.6, 0.18, 0.16, oak);
  timbers(L, front, -hv, hv, 0.1, floor1, 2.2, false);
  timbers(
    L,
    { axis: "u", at: hu + jet, n: 1 },
    -hv,
    hv,
    floor1 + 0.2,
    f.h,
    1.4,
  );
  roof(L, {
    u0: -hu,
    u1: hu + jet + 0.1,
    v0: -hv - 0.1,
    v1: hv + 0.1,
    y: f.h + 0.1,
    rise: 5.2,
    along: "v",
    col: tile,
    wall: upper,
    wallType: "plaster",
  });
  // dormers in the street-side roof
  for (const v of [-3.4, 3.4]) {
    L.box(hu - 0.4, f.h + 1.0, v, 1.6, 1.8, 1.6, upper, 0, 0, 0, "plaster");
    roof(L, {
      u0: hu - 1.2,
      u1: hu + 0.45,
      v0: v - 0.95,
      v1: v + 0.95,
      y: f.h + 1.9,
      rise: 0.95,
      along: "u",
      col: tile,
      wall: upper,
      over: 0.2,
    });
    window2(
      L,
      { axis: "u", at: hu + 0.4, n: 1 },
      v,
      f.h + 0.95,
      0.7,
      0.8,
      v > 0,
      -1,
    );
  }
  for (const a of [-5.2, -2, 4.4])
    window2(L, front, a, 1.6, 1.1, 1.2, true, 0x7c3a2b);
  for (const a of [-5.2, -1.8, 1.8, 5.2])
    window2(
      L,
      { axis: "u", at: hu + jet, n: 1 },
      a,
      floor1 + 1.5,
      1.0,
      1.15,
      a < 0,
      0x7c3a2b,
    );
  doorway(L, front, f.dz ?? 0, 1.5, 2.45, 0x5c2f22);
  chimney(L, -2, 3, f.h + 2.6, 4.2);
  chimney(L, -2, -4.5, f.h + 2.6, 4.2);
  // wing towards the street: gable end faces the street
  const [w0, w1, wv0, wv1] = f.extra![0],
    wc = (wv0 + wv1) / 2,
    wh = 5.4;
  L.box(
    (w0 + w1) / 2 - 0.2,
    wh / 2,
    wc,
    w1 - w0 + 0.4,
    wh,
    wv1 - wv0,
    0xb87957,
    0,
    0,
    0,
    "plaster",
  );
  roof(L, {
    u0: w0 - 0.4,
    u1: w1 + 0.2,
    v0: wv0,
    v1: wv1,
    y: wh,
    rise: 3.2,
    along: "u",
    col: tile,
    wall: 0xb87957,
    wallType: "plaster",
    over: 0.35,
  });
  const wf: Face = { axis: "u", at: w1, n: 1 };
  timbers(L, wf, wv0, wv1, 0.1, wh, 1.6);
  window2(L, wf, wc - 0.9, 1.6, 0.9, 1.1, true, 0x7c3a2b);
  window2(L, wf, wc + 0.9, 3.9, 0.9, 1.1, false, 0x7c3a2b);
  // the red lantern on the wing corner and the painted stag sign
  L.beam([w1, 3.3, wv1], [w1 + 0.9, 3.3, wv1 + 0.3], 0.08, 0x2e2e2c);
  L.beam(
    [w1 + 0.9, 3.3, wv1 + 0.3],
    [w1 + 0.9, 3.0, wv1 + 0.3],
    0.03,
    0x2e2e2c,
  );
  L.box(w1 + 0.9, 2.65, wv1 + 0.3, 0.5, 0.7, 0.5, 0xd0402a, 0, 0, 0, "light");
  L.box(w1 + 0.9, 3.05, wv1 + 0.3, 0.62, 0.12, 0.62, 0x2e2a26);
  L.box(w1 + 0.9, 2.26, wv1 + 0.3, 0.56, 0.1, 0.56, 0x2e2a26);
  pictureSign(
    L,
    { axis: "v", at: wv1, n: 1 },
    w1 - 0.9,
    3.9,
    signCell.inn,
    1.35,
  );
  // courtyard: low wall on the far side, bench, trough, barrels and a vine beam
  L.box(hu + 1.8, 0.55, hv - 0.15, 3.6, 1.1, 0.4, ashlar, 0, 0, 0, "stone");
  L.box(hu + 3.6, 1.0, hv - 0.15, 0.55, 2.0, 0.55, ashlar, 0, 0, 0, "stone");
  L.box(hu + 0.5, 0.45, 2.4, 0.45, 0.1, 2.2, oak);
  for (const v of [1.5, 3.3]) L.box(hu + 0.5, 0.22, v, 0.35, 0.44, 0.12, oak);
  L.box(hu + 2.6, 0.4, 5.6, 0.8, 0.8, 1.9, darkStone, 0, 0, 0, "stone");
  L.box(hu + 2.6, 0.78, 5.6, 0.6, 0.05, 1.7, 0x2d5157, 0, 0, 0, "light");
  barrel(L.k, L.X(hu + 0.6), L.z + 5.9);
  barrel(L.k, L.X(hu + 0.6), L.z + 4.9);
  L.beam([hu, 2.8, -1.4], [hu + 2.6, 2.8, -1.4], 0.12);
  L.beam([hu, 2.8, 1.4], [hu + 2.6, 2.8, 1.4], 0.12);
  L.beam([hu + 2.6, 0, -1.4], [hu + 2.6, 2.8, -1.4], 0.14);
  L.beam([hu + 2.6, 0, 1.4], [hu + 2.6, 2.8, 1.4], 0.14);
  for (let v = -1.4; v <= 1.4; v += 0.47)
    L.box(hu + 1.3, 2.9, v, 2.7, 0.07, 0.07, oak);
  for (let i = 0; i < 26; i++)
    L.box(
      hu + rnd() * 2.6,
      3.0,
      -1.5 + rnd() * 3,
      0.35,
      0.12,
      0.35,
      [0x6c7a3e, 0x8c7c3a, 0xa0612e][i % 3],
      0,
      rnd() * 3,
    );
  lantern(L.k, L.X(hu + 0.35), 2.3, L.z + 1.2);
  // cups hanging by the lantern
  for (let i = 0; i < 3; i++)
    L.cyl(w1 + 0.15, 2.05, wv1 + 0.7 + i * 0.3, 0.07, 0.06, 0.16, 0x8a6a46, 8);
}

// ---------------------------------------------------------------- gate lodge

function lodgeOutside(L: Lot, s: Site) {
  const f = foot(s.id),
    hu = f.d / 2,
    hv = f.w / 2,
    front: Face = { axis: "u", at: hu, n: 1 };
  L.box(0, f.h / 2, 0, f.d, f.h, f.w, ashlar, 0, 0, 0, "stone");
  // link to the town wall behind
  for (const e of f.extra ?? [])
    L.box(
      (e[0] + e[1]) / 2,
      3.6,
      (e[2] + e[3]) / 2,
      e[1] - e[0],
      7.2,
      e[3] - e[2],
      ashlar,
      0,
      0,
      0,
      "stone",
    );
  // crenellated parapet and a short slate roof behind it
  for (let i = 0; i < 6; i++) {
    L.box(
      hu - 0.25,
      f.h + 0.45,
      -hv + 0.6 + i * 2.35,
      0.5,
      0.9,
      1.1,
      ashlar,
      0,
      0,
      0,
      "stone",
    );
    L.box(
      -hu + 0.25,
      f.h + 0.45,
      -hv + 0.6 + i * 2.35,
      0.5,
      0.9,
      1.1,
      ashlar,
      0,
      0,
      0,
      "stone",
    );
  }
  L.box(0, f.h + 0.45, -hv + 0.25, f.d, 0.9, 0.5, ashlar, 0, 0, 0, "stone");
  roof(L, {
    u0: -hu + 0.6,
    u1: hu - 0.6,
    v0: -hv + 0.6,
    v1: hv - 0.6,
    y: f.h,
    rise: 2.6,
    along: "v",
    col: slateCol,
    type: "slate",
    wall: ashlar,
    wallType: "stone",
    over: 0.1,
  });
  // a small bell cote on the parapet
  for (const a of [-0.45, 0.45])
    L.box(
      hu - 0.3,
      f.h + 1.5,
      -hv + 1.4 + a,
      0.3,
      1.4,
      0.2,
      ashlar,
      0,
      0,
      0,
      "stone",
    );
  L.box(
    hu - 0.3,
    f.h + 2.3,
    -hv + 1.4,
    0.5,
    0.25,
    1.3,
    slateCol,
    0,
    0,
    0,
    "slate",
  );
  L.cyl(hu - 0.3, f.h + 1.6, -hv + 1.4, 0.08, 0.25, 0.35, brass, 10);
  // arched door with a stone surround, slit windows, a lantern
  doorway(L, front, f.dz!, 1.2, 2.3, 0x4b3427);
  L.add(
    new T.TorusGeometry(0.78, 0.16, 5, 12, Math.PI),
    hu + 0.06,
    2.3,
    f.dz!,
    0xb3a891,
    0,
    Math.PI / 2,
    0,
    "stone",
  );
  // a round stair turret at the corner with a slate cap
  const tv = -hv + 0.4;
  L.add(
    new T.CylinderGeometry(1.25, 1.35, f.h + 2.2, 12),
    hu - 0.4,
    (f.h + 2.2) / 2,
    tv,
    ashlar,
    0,
    0,
    0,
    "stone",
  );
  L.add(
    new T.ConeGeometry(1.6, 2.6, 12),
    hu - 0.4,
    f.h + 3.5,
    tv,
    slateCol,
    0,
    0,
    0,
    "slate",
  );
  for (const y of [2.2, 4.4, 6.6])
    fbox(
      L,
      { axis: "u", at: hu + 0.82, n: 1 },
      tv,
      y,
      0,
      0.18,
      0.7,
      0.1,
      0x222a2b,
    );
  for (const a of [-4.2, 3.4]) {
    fbox(L, front, a, 2.2, 0.03, 0.5, 1.2, 0.1, 0xb3a891, "stone");
    fbox(L, front, a, 2.2, 0.08, 0.2, 0.9, 0.06, 0x222a2b);
    fbox(L, front, a, 4.6, 0.03, 0.5, 1.0, 0.1, 0xb3a891, "stone");
    fbox(
      L,
      front,
      a,
      4.6,
      0.08,
      0.2,
      0.7,
      0.06,
      0x222a2b,
      a > 0 ? "light" : "plain",
    );
  }
  lantern(L.k, L.X(hu + 0.4), 2.8, L.z + f.dz! + 1.1);
  L.box(hu + 0.5, 0.45, f.dz! - 1.8, 0.5, 0.9, 1.4, oak);
}

/** Outside of the opening places. Returns false for sites handled elsewhere. */
export function openingOutside(k: Kit, s: Site) {
  const L = new Lot(k, s.x, s.z, s.door);
  if (s.id === "mortuary") mortuaryOutside(L, s);
  else if (s.id === "mill") millOutside(L, s);
  else if (s.id === "hall") hallOutside(L, s);
  else if (s.id === "inn") innOutside(L, s);
  else if (s.id === "keeper") lodgeOutside(L, s);
  else return false;
  return true;
}
/** Two family graves under the same carved mark, outdoors in the churchyard. */
export function familyGraves(group: T.Group) {
  target(
    group,
    { x: 0, z: 0 },
    {
      id: "cemetery:graves",
      place: "cemetery",
      inside: false,
      name: N.graves,
      at: [-28, 0, -72],
    },
    (g) => {
      for (const dx of [-0.95, 0.95]) {
        g.box(dx, 0.15, 0.6, 1.3, 0.3, 2.3, 0x8a8172);
        g.box(dx, 0.32, 0.6, 1.1, 0.06, 2.1, 0x6b6e4c);
        g.box(dx, 0.85, -0.55, 1.15, 1.4, 0.24, 0xa59a86);
        g.add(
          new T.CylinderGeometry(0.575, 0.575, 0.24, 14, 1, false, 0, Math.PI),
          dx,
          1.55,
          -0.55,
          0xa59a86,
          Math.PI / 2,
          Math.PI / 2,
          0,
        );
        // the shared mark: a ring crossed by a stroke, cut in both stones
        g.add(new T.TorusGeometry(0.2, 0.03, 4, 18), dx, 1.2, -0.42, 0x5b554c);
        g.box(dx, 1.2, -0.42, 0.04, 0.5, 0.03, 0x5b554c, 0, 0, 0.5);
      }
      g.box(0, 0.25, 1.9, 3.3, 0.5, 0.12, 0x7d7466);
    },
  );
}
void stone;
void trim;
void limewash;
void linen;
void flame;
