import * as T from "three";
import { contactShadow } from "./environment.ts";
import {
  sites,
  foot,
  roomOf,
  blocked,
  walkHalf,
  type Site,
} from "./content.ts";
import { unregisterInside } from "./targets.ts";
import {
  openingOutside,
  southGate,
  routeHands,
  familyGraves,
} from "./places.ts";
import { openingRoom, type Win } from "./rooms.ts";
import { townBuilding, outerHouse } from "./houses.ts";
import {
  Kit,
  rnd,
  brick,
  oak,
  trim,
  slate,
  stone,
  brass,
  gable,
  windowKit,
  barrel,
  table,
  lantern,
  sign,
} from "./kit.ts";
void brick;
/** One enterable building: the opening five or one of the town's trades. */
export function building(k: Kit, s: Site, group: T.Group) {
  if (!openingOutside(k, s)) townBuilding(k, s, group);
}
export function tree(k: Kit, x: number, z: number, h: number) {
  const far = Math.abs(x) > 43;
  k.cyl(x, h * 0.34, z, 0.08, h * 0.046, h * 0.68, 0x665342, 7);
  for (let i = 0; i < (far ? 5 : 12); i++) {
    const angle = i * 2.39,
      dist = h * (0.12 + rnd() * 0.23),
      xx = x + Math.cos(angle) * dist,
      zz = z + Math.sin(angle) * dist,
      yy = h * (0.57 + rnd() * 0.35);
    k.beam([x, h * 0.36, z], [xx, yy, zz], far ? 0.09 : 0.12, 0x665342);
    for (let j = 0; j < (far ? 3 : 7); j++) {
      const size = h * (0.3 + rnd() * 0.23);
      k.add(
        new T.PlaneGeometry(size, size),
        xx + (rnd() - 0.5) * 0.8,
        yy + h * 0.035 + (rnd() - 0.5) * 0.7,
        zz + (rnd() - 0.5) * 0.8,
        0xf5ebca,
        (rnd() - 0.5) * 1.8,
        rnd() * Math.PI,
        (rnd() - 0.5) * 0.7,
        "foliage",
      );
    }
  }
}
/** Static exterior: ground, walls, river, buildings, trees, stalls. */
export function buildTown(k: Kit, group: T.Group, floorTex: T.Texture) {
  const tex = floorTex.clone();
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.set(82, 92);
  const ground = new T.Mesh(
    new T.PlaneGeometry(185, 210),
    new T.MeshStandardMaterial({
      color: 0xc2bdb0,
      map: tex,
      roughness: 0.72,
    }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);
  const shmat = new T.MeshBasicMaterial({
    map: contactShadow(),
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  for (const b of sites) {
    const shadow = new T.Mesh(new T.PlaneGeometry(19, 22), shmat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(b.x + 0.6, 0.029, b.z + 1);
    group.add(shadow);
  }
  for (let i = 0; i < 17; i++) {
    const xx = -140 + i * 18,
      h = 6 + rnd() * 16;
    const hill = new T.IcosahedronGeometry(1, 2);
    hill.scale(27, h, 17);
    k.add(hill, xx, 0, -103 - rnd() * 19, 0x819080);
  }
  for (const s of sites) building(k, s, group);
  // fewer, varied houses outside the walls
  for (let i = 0; i < 16; i++) {
    const side = i % 2 ? -1 : 1,
      x = side * (71 + ((i * 5) % 7)),
      z = -80 + Math.floor(i / 2) * 19 + ((i * 7) % 5);
    outerHouse(k, x, z, -side, i);
  }
  for (let i = 0; i < 15; i++) {
    const x = -87 + i * 12;
    k.box(x, 3, -90, 12, 6, 2.5, stone);
    for (let j = 0; j < 5; j++)
      k.box(x - 5 + j * 2.4, 6.45, -90, 1.3, 1, 2.6, stone);
  }
  southGate(k, group);
  routeHands(group);
  familyGraves(group);
  k.box(-35, -0.02, 0, 9, 0.07, 198, 0x315d62);
  for (let i = 0; i < 330; i++)
    k.box(
      -39 + rnd() * 8,
      0.022,
      -90 + rnd() * 180,
      0.1 + rnd() * 2,
      0.014,
      0.035,
      0x879a91,
    );
  for (const z of [-3, 44, -58]) {
    for (let i = 0; i < 22; i++)
      k.box(
        -41 + i * 0.55,
        0.26 + Math.sin((i / 21) * Math.PI) * 0.32,
        z,
        0.54,
        0.33,
        5.2,
        0x826b4c,
      );
    for (const b of [-1, 1]) {
      k.beam([-41, 1.3, z + b * 2.4], [-29, 1.3, z + b * 2.4], 0.15);
      for (let i = 0; i < 5; i++)
        k.box(-41 + i * 3, 0.84, z + b * 2.4, 0.18, 1.6, 0.18, oak);
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = i < 3 ? -8 : 7,
      z = -12 + (i % 3) * 10;
    k.box(x, 0.86, z, 3.8, 0.18, 2, 0x876640);
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        k.box(x + a * 1.82, 1.55, z + b * 0.88, 0.12, 3, 0.12, oak);
    for (let j = 0; j < 7; j++)
      k.box(
        x - 1.72 + j * 0.57,
        3.1,
        z,
        0.59,
        0.09,
        2.8,
        j % 2 ? 0xb6a481 : [0x786353, 0x915a40, 0x637b71][i % 3],
        0.09,
      );
    for (let j = 0; j < 8; j++)
      k.cyl(
        x - 1.45 + j * 0.42,
        1.12,
        z,
        0.13,
        0.17,
        0.28,
        [0xa37e33, 0x976642, 0x7d4838][j % 3],
        8,
      );
  }
  for (let i = 0; i < 12; i++) {
    const z = -68 + i * 11,
      x = i % 2 ? 6.2 : -6.2;
    k.beam([x, 0, z], [x, 4.2, z], 0.17);
    k.beam([x, 4, z], [x + 0.8, 4, z], 0.14);
    lantern(k, x + 0.7, 3.5, z);
  }
  for (let i = 0; i < 100; i++) {
    const x = (rnd() > 0.5 ? 1 : -1) * (55 + rnd() * 45),
      z = -93 + rnd() * 168;
    tree(k, x, z, 3 + rnd() * 4);
  }
  for (let i = 0; i < 23; i++) {
    const x = -31 + rnd() * 11,
      z = -82 + rnd() * 11;
    k.box(x, 0.53, z, 0.48, 0.97, 0.22, stone, 0, rnd() * 0.4);
    k.cyl(x, 1.04, z, 0.25, 0.25, 0.22, stone, 8, Math.PI / 2, Math.PI / 2);
  }
  for (const [x, z, h] of [
    [-5.8, 58, 5.1],
    [9, 52, 6],
    [-8, 31, 5.8],
    [11, 8, 4.7],
    [-19, -10, 6],
    [9, -44, 5.3],
    [-34, -70, 5.7],
    [29, 60, 4.8],
    [-18, 56, 4.3],
  ])
    tree(k, x, z, h);
  for (let i = 0; i < 165; i++) {
    const x = rnd() * 55 - 22,
      z = rnd() * 135 - 69;
    if (Math.abs(x) < 4 && rnd() > 0.22) continue;
    k.add(
      new T.CircleGeometry(0.039 + rnd() * 0.061, 5),
      x,
      0.022,
      z,
      [0xc08c4b, 0x82693d, 0xaf7039][i % 3],
      -Math.PI / 2,
      0,
      rnd() * 6,
    );
  }
  for (const z of [54, 33, -26]) {
    const x = -5.3;
    table(k, x, z, 1.85, 0.86);
    for (let i = 0; i < 3; i++) {
      k.cyl(x - 0.6 + i * 0.49, 1.21, z, 0.17, 0.22, 0.35, 0x986c45, 10);
    }
    barrel(k, x + 1.5, z + 0.4);
    k.box(x, 0.26, z + 1.8, 2.4, 0.51, 0.46, trim);
  }
}
/** Interior furnishing for one site. Returns the kit to be finished by the caller. */
export function furnishRoom(
  s: Site,
  mats: Record<string, T.Material>,
): { k: Kit; win: Win } {
  const k = new Kit(mats);
  unregisterInside();
  const made = openingRoom(s, k);
  if (made) return { k, win: { ...made, z: -roomOf(s.id).z + 0.015 } };
  return {
    k: furnishPlain(s, k),
    win: { x: 0, y: 2.4, w: 2.05, h: 1.88, z: -4.731 },
  };
}
function furnishPlain(s: Site, k: Kit) {
  const w = 5,
    d = 5;
  for (let i = 0; i < 15; i++)
    k.box(-4.75 + i * 0.68, -0.08, 0, 0.66, 0.15, 10, 0x896a4b);
  for (const n of [-1, 1]) {
    k.box(n * w, 2.2, 0, 0.25, 4.4, 10, s.colour);
    k.box(0, 2.2, n * d, 10, 4.4, 0.25, s.colour);
    for (let i = -4; i <= 4; i += 2) {
      k.box(n * 4.82, 2.2, i, 0.24, 4.4, 0.18, trim);
      k.box(i, 2.2, n * 4.82, 0.18, 4.4, 0.24, trim);
    }
  }
  k.box(0, 4.48, 0, 10, 0.2, 10, oak);
  for (let i = -4; i <= 4; i += 2) k.box(i, 4.25, 0, 0.27, 0.31, 10, oak);
  table(k, 0, -2.6, 3.5, 1.4);
  table(k, 2.9, 0.8, 1.7, 0.8);
  k.box(0, 2.4, -4.8, 2.2, 2, 0.1, 0xbdb6a0, 0, 0, 0, "light");
  for (const xx of [-1, 0, 1]) k.box(xx, 2.4, -4.7, 0.12, 2.1, 0.12, trim);
  k.box(0, 2.4, -4.69, 2.15, 0.12, 0.1, trim);
  k.box(-3.1, 0.55, -1, 1.7, 0.16, 0.58, trim);
  k.box(-3.1, 0.27, -1, 0.85, 0.53, 0.35, oak);
  lantern(k, -1.5, 1.55, -2.7);
  barrel(k, 3.8, 3.5);
  barrel(k, 3.8, 2.4);
  k.box(0, 1.43, 4.78, 1.65, 2.8, 0.17, trim);
  if (s.kind === "cloth" || s.kind === "bath") {
    k.box(-2.6, 1.77, -2.8, 0.075, 2.85, 3.1, 0xb6aa88);
    k.cyl(0.55, 1.2, -2.65, 0.43, 0.26, 0.23, 0xa59c79, 14);
  } else if (["desk", "keys", "weights"].includes(s.kind)) {
    for (let i = 0; i < 6; i++)
      k.box(
        -0.8 + i * 0.27,
        1.12 + (i % 2) * 0.04,
        -2.6,
        0.54,
        0.065,
        0.72,
        i % 2 ? 0xd4c196 : 0x8b6a45,
        0,
        i * 0.16,
      );
    k.cyl(0.96, 1.23, -2.8, 0.12, 0.15, 0.3, 0x423e31, 9);
  } else if (s.kind === "wheel" || s.kind === "barrels") {
    for (let i = 0; i < 4; i++) {
      barrel(k, -3.9, -3 + i * 1.3);
      k.cyl(0.6, 1.16, -2.5, 0.4, 0.4, 0.12, stone, 16);
    }
  } else
    for (let j = 0; j < 9; j++) {
      const h = 0.22 + (j % 3) * 0.1;
      k.cyl(
        -1.25 + j * 0.31,
        1.1 + h / 2,
        -2.55,
        0.105,
        0.17,
        h,
        [0x80613b, 0x9c7048, 0x536e62][j % 3],
        9,
      );
    }
  if (s.kind === "oven") {
    k.add(
      new T.SphereGeometry(1.15, 14, 9, 0, Math.PI * 2, 0, Math.PI / 2),
      -2.55,
      1.08,
      -3.3,
      0x96714d,
    );
    k.box(-2.55, 0.61, -3.3, 2.45, 1.2, 2.3, stone);
    k.box(-2.55, 0.89, -2.14, 0.95, 0.61, 0.09, 0x594332);
    for (let j = 0; j < 4; j++) {
      const loaf = new T.IcosahedronGeometry(0.26, 1);
      loaf.scale(1.19, 0.71, 0.9);
      k.add(loaf, -0.9 + j * 0.63, 1.25, -2.5, 0xb18449);
    }
  }
  if (s.kind === "bell") {
    k.cyl(-2.8, 2.23, -2, 0.2, 0.65, 0.75, 0x95814f, 14);
    k.box(-2.8, 2.85, -2, 2.1, 0.2, 0.24, oak);
    for (const a of [-1, 1])
      k.box(-2.8 + a * 0.86, 1.36, -2, 0.2, 2.72, 0.2, oak);
    k.cyl(-1.6, 2.1, -2, 0.03, 0.03, 2.35, 0x8e714d, 7);
  }
  if (s.kind === "jars") {
    for (let level = 0; level < 3; level++) {
      k.box(3.9, 1.3 + level * 0.76, -2, 1.4, 0.12, 4.1, oak);
      for (let j = 0; j < 6; j++) {
        k.cyl(
          3.73,
          1.59 + level * 0.76,
          -3.45 + j * 0.54,
          0.125,
          0.195,
          0.45,
          [0x777e56, 0x977744, 0x75634d][(j + level) % 3],
          10,
        );
        k.cyl(
          3.73,
          1.84 + level * 0.76,
          -3.45 + j * 0.54,
          0.1,
          0.11,
          0.08,
          0xb19c6e,
          8,
        );
      }
    }
  }
  if (s.kind === "bath") {
    k.cyl(-2.7, 0.58, 1.2, 1.08, 0.88, 1.12, 0x896a4b, 16);
    k.cyl(-2.7, 1.15, 1.2, 0.95, 0.95, 0.02, 0x68877e, 16);
    k.box(-1.2, 1.2, 1.1, 0.09, 2.4, 3.6, 0xc3b497);
  }
  if (s.kind === "weights") {
    k.box(0, 1.94, -2.6, 0.1, 1.64, 0.1, brass);
    k.box(0, 2.65, -2.6, 2.05, 0.07, 0.07, brass);
    for (const a of [-1, 1]) {
      k.beam(
        [a * 0.94, 2.65, -2.6],
        [a * 0.94 - 0.29, 1.82, -2.6],
        0.027,
        brass,
      );
      k.beam(
        [a * 0.94, 2.65, -2.6],
        [a * 0.94 + 0.29, 1.82, -2.6],
        0.027,
        brass,
      );
      k.cyl(a * 0.94, 1.8, -2.6, 0.33, 0.13, 0.09, brass, 12);
    }
  }
  if (s.kind === "keys") {
    for (let j = 0; j < 7; j++) {
      const geo = new T.TorusGeometry(0.09, 0.025, 5, 10);
      k.add(geo, -1.7 + j * 0.44, 2.05, -4.76, brass);
      k.box(-1.7 + j * 0.44, 1.88, -4.74, 0.043, 0.19, 0.035, brass);
      k.box(-1.66 + j * 0.44, 1.8, -4.74, 0.1, 0.04, 0.034, brass);
    }
  }
  if (s.id === "weaver") {
    k.box(-2.6, 1.24, -1.6, 2.45, 0.12, 2.4, oak);
    for (let j = 0; j < 20; j++)
      k.beam(
        [-3.65 + j * 0.11, 1.39, -0.52],
        [-3.65 + j * 0.11, 2.43, -2.65],
        0.03,
        j % 3 ? 0x728a87 : 0xb39a76,
      );
    k.box(-2.6, 2.48, -2.65, 2.65, 0.17, 0.18, trim);
  }
  if (s.id === "carver" || s.id === "cooper") {
    for (let j = 0; j < 6; j++)
      k.box(
        -3.3,
        1.26,
        -3.55 + j * 0.27,
        0.17,
        2.7,
        0.13,
        0x896a4b,
        0.08,
        j * 0.09,
        0.24,
      );
    for (let j = 0; j < 4; j++)
      k.box(-0.92 + j * 0.36, 1.18, -2.7, 0.075, 0.09, 0.65, 0x7d8171);
  }
  if (s.id === "lodgings" || s.id === "widow" || s.id === "inn") {
    k.box(-3, 0.5, 1.5, 1.64, 0.8, 2.93, oak);
    k.box(-3, 1.0, 1.5, 1.6, 0.25, 2.82, 0xaf9e7f);
    k.box(-3, 1.15, 2.45, 1.45, 0.21, 0.56, 0xc5bca4);
    k.box(-3, 1.16, 0.93, 1.65, 0.12, 1.67, 0x76685a);
  }
  if (s.id === "mortuary") {
    k.box(0.3, 0.85, -0.2, 1.1, 0.15, 2.6, oak);
    const g = new T.SphereGeometry(1, 14, 9);
    g.scale(0.45, 0.27, 1.15);
    k.add(g, 0.3, 1, -0.2, 0xc0b89d);
  }
  return k;
}
/** True when an outdoor point is blocked by architecture. */
export const blockedOutside = blocked;
/** Walkable half-extent of an interior around its site centre. */
export function roomHalf(s: Site) {
  return walkHalf(s.id);
}
