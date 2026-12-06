import * as T from "three";
import { flattenStatic, faceSurface } from "./environment.ts";
import { trim } from "./kit.ts";
const palettes = [
  0x65443f, 0x657173, 0x6c423c, 0x8c653a, 0x455b52, 0x4c6764, 0x73704a,
  0x685663, 0x776046,
];
export function person(id: number) {
  const g = new T.Group(),
    skin = [0xb88163, 0xcb9b78, 0xb1856c, 0xd3a47e][id % 4],
    cloth = palettes[id % palettes.length],
    hair = [0x473b32, 0x584638, 0x947b4e, 0x817566, 0x867b65, 0x9a5433][id % 6];
  function shape(
    geo: T.BufferGeometry,
    c: number,
    x: number,
    y: number,
    z: number,
    p = g,
  ) {
    const m = new T.Mesh(
      geo,
      new T.MeshStandardMaterial({
        color: c,
        roughness: 0.94,
        flatShading: true,
      }),
    );
    m.position.set(x, y, z);
    p.add(m);
    return m;
  }
  const ball = (r: number, c: number, x: number, y: number, z: number, p = g) =>
    shape(new T.SphereGeometry(r, 9, 7), c, x, y, z, p);
  const body = shape(
    new T.CylinderGeometry(0.235, 0.34, 0.87, 10),
    cloth,
    0,
    1.01,
    0,
  );
  body.scale.z = 0.72;
  shape(
    new T.CylinderGeometry(0.25, 0.24, 0.065, 10),
    0x554331,
    0,
    1.08,
    0,
  ).scale.z = 0.8;
  const head = ball(id < 6 ? 0.155 : 0.206, skin, 0, 1.66, 0);
  head.scale.set(0.84, 1.12, 0.88);
  const hood = ball(
    0.213,
    id === 0 || id === 3 ? 0xb7a586 : hair,
    0,
    1.76,
    -0.028,
  );
  hood.scale.set(0.86, 0.74, 0.92);
  for (const si of [-1, 1]) {
    if (id < 6) continue;
    ball(0.025, 0x302a25, si * 0.071, 1.68, 0.145);
    const brow = shape(
      new T.BoxGeometry(0.061, 0.014, 0.025),
      hair,
      si * 0.072,
      1.709,
      0.151,
    );
    brow.rotation.z = si * 0.12;
    ball(0.043, skin, si * 0.157, 1.65, -0.01);
  }
  if (id >= 6) {
    ball(0.032, skin, 0, 1.637, 0.161);
    shape(new T.BoxGeometry(0.055, 0.009, 0.012), 0x895647, 0, 1.576, 0.149);
  }
  shape(new T.CylinderGeometry(0.16, 0.27, 0.22, 9), cloth, 0, 1.47, -0.01);
  const limbs: T.Group[] = [];
  for (const si of [-1, 1]) {
    const arm = new T.Group();
    arm.position.set(si * 0.231, 1.41, 0);
    g.add(arm);
    shape(
      new T.CylinderGeometry(0.089, 0.065, 0.37, 7),
      cloth,
      0,
      -0.165,
      0,
      arm,
    );
    ball(0.067, skin, 0, -0.37, 0.02, arm);
    limbs.push(arm);
    const leg = new T.Group();
    leg.position.set(si * 0.115, 0.63, 0);
    g.add(leg);
    shape(
      new T.CylinderGeometry(0.079, 0.067, 0.47, 7),
      0x47483f,
      0,
      -0.2,
      0,
      leg,
    );
    const boot = ball(0.112, 0x413831, 0, -0.47, 0.048, leg);
    boot.scale.set(0.75, 0.8, 1.4);
    limbs.push(leg);
  }
  for (const si of [-1, 1]) {
    const lapel = shape(
      new T.BoxGeometry(0.046, 0.37, 0.025),
      0x89724d,
      si * 0.075,
      1.25,
      0.182,
    );
    lapel.rotation.z = -si * 0.23;
    const strand = ball(0.088, hair, si * 0.134, 1.67, -0.034);
    strand.scale.set(0.6, 1.43, 0.93);
    for (let finger = 0; finger < 3; finger++)
      shape(
        new T.CapsuleGeometry(0.013, 0.035, 2, 4),
        skin,
        si * 0.017 + finger * 0.019 - 0.015,
        -0.427,
        0.02,
        limbs[si < 0 ? 0 : 2],
      );
    shape(new T.BoxGeometry(0.019, 0.3, 0.02), cloth, si * 0.15, 0.78, 0.2);
  }
  if (id === 5) {
    const bag = shape(
      new T.BoxGeometry(0.29, 0.3, 0.16),
      0x87633c,
      0.2,
      0.88,
      0.17,
    );
    bag.rotation.z = 0.13;
    const strap = shape(
      new T.BoxGeometry(0.049, 0.77, 0.033),
      0x765737,
      0,
      1.16,
      0.19,
    );
    strap.rotation.z = 0.57;
  }
  if (id === 19) {
    const fiddle = ball(0.18, 0x9b5932, 0.21, 1.31, 0.24);
    fiddle.scale.set(0.65, 1.2, 0.36);
    shape(new T.BoxGeometry(0.065, 0.29, 0.07), trim, 0.22, 1.53, 0.24);
  }
  for (const child of limbs) flattenStatic(child);
  flattenStatic(g);
  if (id < 6) g.add(faceSurface(id));
  g.scale.setScalar(0.91 + (id % 7) * 0.035);
  g.scale.x *= 0.88 + (id % 4) * 0.09;
  return { g, limbs };
}
export type Actor = ReturnType<typeof person>;
