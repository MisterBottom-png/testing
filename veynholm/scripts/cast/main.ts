// Review page for resident figures. Built and captured by scripts/cast-sheet.mjs.
// Query: ?mode=sheet|silhouette|pair|face|poses &ids=4,22 &pose=idle &turn=0.4
//        &eyes=0|1|2 &mouth=0|1|2 &w=1600&h=1000
import * as T from "three";
import { person, type Figure } from "../../src/figures.ts";
import { cast } from "../../src/content.ts";
import type { Pose } from "../../src/stands.ts";

const q = new URLSearchParams(location.search),
  mode = q.get("mode") || "sheet",
  W = Number(q.get("w") || 1600),
  H = Number(q.get("h") || 1000),
  turn = Number(q.get("turn") || 0),
  ids = (q.get("ids") || "").split(",").filter(Boolean).map(Number);
const renderer = new T.WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true,
});
renderer.setSize(W, H);
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.14;
document.body.append(renderer.domElement);
const scene = new T.Scene();
scene.background = new T.Color(mode === "silhouette" ? 0xe8dcc4 : 0x22393d);
scene.add(new T.HemisphereLight(0xffe6c6, 0x718480, 1.75));
const sun = new T.DirectionalLight(0xffcf90, 2.25);
sun.position.set(-40, 47, 48);
scene.add(sun);
const ground = new T.Mesh(
  new T.PlaneGeometry(80, 80),
  new T.MeshStandardMaterial({ color: 0x5a564c, roughness: 1 }),
);
ground.rotation.x = -Math.PI / 2;
if (mode !== "silhouette") scene.add(ground);

const figs: Figure[] = [];
function add(
  id: number,
  x: number,
  z: number,
  pose: Pose | "walk" = "idle",
  phase = 0,
) {
  const f = person(id);
  f.g.position.set(x, 0, z);
  f.g.rotation.y = turn;
  f.phase = phase;
  f.settle({
    mode: pose,
    seat: 0.5,
    t: 1.3,
    dt: 0,
    phase,
    motion: true,
    look: 0,
    lookUp: 0,
    speaking: false,
  });
  if (mode === "silhouette") {
    const black = new T.MeshBasicMaterial({ color: 0x1b1a19 });
    f.body.material = black;
    f.head.material = black;
  }
  if (q.get("eyes") || q.get("mouth"))
    f.face.set(
      Number(q.get("eyes") || 0) as 0,
      Number(q.get("mouth") || 0) as 0,
    );
  scene.add(f.g);
  figs.push(f);
  return f;
}
const camera = new T.PerspectiveCamera(30, W / H, 0.05, 200);
const labels: [Figure, string][] = [];
if (mode === "sheet" || mode === "silhouette") {
  const cols = 8,
    gap = 0.95,
    row = 2.6;
  for (let id = 0; id < cast.length; id++) {
    const c = id % cols,
      r = Math.floor(id / cols);
    const f = add(
      id,
      (c - (cols - 1) / 2) * gap,
      -r * 0.001,
      (q.get("pose") as Pose) || "idle",
    );
    f.g.position.y = (1.5 - r) * row;
    labels.push([f, id + " " + cast[id].name]);
  }
  ground.visible = false;
  camera.fov = 18;
  camera.position.set(0, 0.9, 34);
  camera.lookAt(0, 0.9, 0);
} else if (mode === "pair") {
  const list = ids.length ? ids : [4, 22];
  list.forEach((id, i) => {
    const f = add(
      id,
      (i - (list.length - 1) / 2) * 0.85,
      0,
      (q.get("pose") as Pose) || "idle",
    );
    labels.push([f, cast[id].name]);
  });
  camera.position.set(0, 1.3, 5.2);
  camera.lookAt(0, 0.95, 0);
} else if (mode === "poses") {
  const id = ids[0] ?? 0,
    poses: (Pose | "walk")[] = [
      "idle",
      "walk",
      "talk",
      "listen",
      "sit",
      "give",
      "carry",
      "work",
    ];
  poses.forEach((p, i) => {
    const f = add(id, (i - (poses.length - 1) / 2) * 1.15, 0, p, 1.2);
    labels.push([f, p]);
  });
  camera.fov = 22;
  camera.position.set(0, 1.4, 14);
  camera.lookAt(0, 0.9, 0);
} else if (mode === "turn") {
  // Front, side and back of one resident, framed like a turnaround sheet.
  const id = ids[0] ?? 0;
  scene.background = new T.Color(0x9a9694);
  ground.visible = false;
  [0, Math.PI / 2, Math.PI].forEach((r, i) => {
    const f = add(id, (i - 1) * 0.95, 0, "idle");
    f.g.rotation.y = r;
  });
  camera.fov = 14;
  camera.position.set(0, 0.92, 9.6);
  camera.lookAt(0, 0.92, 0);
} else if (mode === "heads") {
  // Close views of the head from the front, side and back (hair review).
  // far=1 shows the distant version.
  const id = ids[0] ?? 0;
  scene.background = new T.Color(0x9a9694);
  ground.visible = false;
  let y = 1.6;
  [0, Math.PI / 2, Math.PI].forEach((r, i) => {
    const f = add(id, (i - 1) * 0.42, 0, "idle");
    f.g.rotation.y = r;
    if (q.get("far")) f.setLod(true);
    f.g.updateMatrixWorld(true);
    y = f.bones[2].getWorldPosition(new T.Vector3()).y + 0.15 * f.g.scale.y;
  });
  camera.fov = 9;
  camera.position.set(0, y + 0.02, 5);
  camera.lookAt(0, y - 0.03, 0);
} else if (mode === "face") {
  const f = add(ids[0] ?? 0, 0, 0, "talk");
  f.face.sharpen();
  if (q.get("eyes") || q.get("mouth"))
    f.face.set(
      Number(q.get("eyes") || 0) as 0,
      Number(q.get("mouth") || 0) as 0,
    );
  f.g.updateMatrixWorld(true);
  const head = f.bones[2].getWorldPosition(new T.Vector3());
  head.y += 0.16 * f.g.scale.y;
  camera.fov = 50;
  camera.position.set(0.16, head.y + 0.02, 1.45);
  camera.lookAt(0, head.y - 0.34, 0);
  if (q.get("zoom")) {
    camera.fov = 14;
    camera.position.set(0, head.y, 1.6);
    camera.lookAt(0, head.y - 0.02, 0);
  }
}
camera.aspect = W / H;
camera.updateProjectionMatrix();
renderer.render(scene, camera);
// Face textures load after the first frame: draw again once they are in.
setTimeout(() => {
  renderer.render(scene, camera);
  for (const [f, text] of labels) {
    const p = f.g.position.clone();
    p.y += mode === "pair" ? 1.95 : -0.12;
    p.project(camera);
    const el = document.createElement("div");
    el.className = "label";
    el.textContent = text;
    el.style.left = ((p.x + 1) / 2) * W + "px";
    el.style.top = ((1 - p.y) / 2) * H + "px";
    if (mode === "silhouette") el.style.color = "#333";
    document.body.append(el);
  }
  const tris = figs.map((f) => f.triangles);
  (window as unknown as { castReady: unknown }).castReady = {
    triangles: tris,
    max: Math.max(...tris),
  };
}, 1500);
