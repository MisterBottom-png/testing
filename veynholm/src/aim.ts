import * as T from "three";
import { cast, sites, doorPoint } from "./content.ts";
import { residentPlace, type State } from "./sim.ts";
import { registry, type Target } from "./targets.ts";

/** What the centre dot (or a tap) points at. */
export type Aimed =
  | { kind: "door"; id: string; pos: T.Vector3 }
  | { kind: "person"; id: number; pos: T.Vector3 }
  | { kind: "object"; target: Target; pos: T.Vector3 };

type Scene = {
  scene: T.Scene;
  camera: T.PerspectiveCamera;
  actors: { g: T.Object3D }[];
  state: State;
};

const PERSON_REACH = 3.5,
  OBJECT_REACH = 2.5,
  DOOR_REACH = 4.6,
  /** How far from the aim point (in screen halves) a target can be and still count. */
  SCREEN_SLACK = 0.42;

const v = new T.Vector3(),
  ray = new T.Raycaster();

/** Picks the target nearest the given screen point (centre by default). */
export function pick(w: Scene, nx = 0, ny = 0): Aimed | null {
  const s = w.state,
    cam = w.camera,
    eye = cam.position,
    found: { a: Aimed; score: number }[] = [];
  const consider = (a: Aimed, reach: number) => {
    const d = a.pos.distanceTo(eye);
    if (d > reach) return;
    v.copy(a.pos).project(cam);
    if (v.z > 1 || v.z < -1) return;
    const off = Math.hypot(v.x - nx, (v.y - ny) * (cam.aspect < 1 ? 0.6 : 1));
    if (off > SCREEN_SLACK) return;
    found.push({ a, score: off + d * 0.02 });
  };
  if (!s.flags.tunnel) {
    // People who are here (the same rule the Talk action uses).
    for (let id = 0; id < cast.length; id++) {
      const g = w.actors[id]?.g;
      if (!g?.visible || residentPlace(s, id) !== s.place) continue;
      const pos = g.position.clone();
      pos.y = 1.35 * g.scale.y;
      consider({ kind: "person", id, pos }, PERSON_REACH);
    }
    // The door of the building you stand at.
    if (!s.inside) {
      const b = sites.find((x) => x.id === s.place);
      if (b) {
        const wall = doorPoint(b, 0),
          out = doorPoint(b, 0.9),
          // Aim at the door where the eye meets it, so standing close to
          // it never puts the aim point below the middle of the screen.
          pos = new T.Vector3(wall.x, Math.min(2, Math.max(0.4, eye.y)), wall.z),
          stand = Math.hypot(s.x - out.x, s.z - out.z);
        if (stand < DOOR_REACH)
          consider({ kind: "door", id: b.id, pos }, DOOR_REACH + 1);
      }
    }
    // Authored objects.
    for (const t of registry) {
      if (t.place !== s.place || t.inside !== !!s.inside) continue;
      const pos = t.obj
        ? t.obj.getWorldPosition(new T.Vector3())
        : new T.Vector3(...t.pos);
      consider({ kind: "object", target: t, pos }, t.reach ?? OBJECT_REACH);
    }
  }
  // What is really under the finger wins: cast a ray through the point and
  // take the first candidate whose shape it meets. Points alone can mislead
  // when two things overlap on screen (a curtain in front of a window).
  const owner = new Map<T.Object3D, Aimed>();
  for (const { a } of found) {
    const o =
      a.kind === "person"
        ? w.actors[a.id]?.g
        : a.kind === "object"
          ? a.target.obj
          : undefined;
    if (o) owner.set(o, a);
  }
  if (owner.size) {
    ray.setFromCamera(new T.Vector2(nx, ny), cam);
    for (const hit of ray.intersectObjects([...owner.keys()], true)) {
      for (let o: T.Object3D | null = hit.object; o; o = o.parent) {
        const a = owner.get(o);
        if (a) return a;
      }
    }
  }
  found.sort((a, b) => a.score - b.score);
  // A tap (not the centre dot) counts a person only when the finger is on
  // them, so a tap on a door beside someone opens the door.
  const tap = nx !== 0 || ny !== 0;
  return found.find(({ a }) => !tap || a.kind !== "person")?.a ?? null;
}

export function same(a: Aimed | null, b: Aimed | null) {
  if (!a || !b) return a === b;
  if (a.kind !== b.kind) return false;
  if (a.kind === "object") return a.target === (b as typeof a).target;
  return a.id === (b as { id: unknown }).id;
}

/** A soft warm light that brightens the aimed thing a little. No icons. */
export class Glow {
  light = new T.PointLight(0xfff1d6, 0, 2.2, 2);
  constructor(scene: T.Scene) {
    this.light.castShadow = false;
    scene.add(this.light);
  }
  show(a: Aimed | null, eye: T.Vector3) {
    if (!a) {
      this.light.intensity = 0;
      return;
    }
    // Sit between the eye and the target so the lit side faces the player.
    this.light.position.copy(a.pos).lerp(eye, a.kind === "person" ? 0.35 : 0.5);
    this.light.distance = a.kind === "person" ? 2.4 : 1.9;
    this.light.intensity = a.kind === "person" ? 1.1 : 0.45;
  }
}
