// Development character viewer and review page. It uses the game's own figure
// factory, skeleton, materials and animation (src/figures.ts).
// Built and captured by scripts/cast-sheet.mjs, or run live with
//   npx vite scripts/cast   (then open /?mode=view)
//
// Query: ?mode=view|sheet|silhouette|pair|face|poses|turn|heads|lods
//        &ids=3 &pose=idle &turn=0.4 &t=1.3 &lod=0..3 &style=paint|clay|silhouette|wire
//        &eyes=0|1|2 &mouth=0|1|2 &w=1600&h=1000 &bg=grey
import * as T from "three";
import { person, type Figure, type Drive } from "../../src/figures.ts";
import { cast } from "../../src/content.ts";
import type { Pose } from "../../src/stands.ts";
import type { Lod } from "../../src/lod.ts";

const q = new URLSearchParams(location.search),
  mode = q.get("mode") || "sheet",
  W = Number(q.get("w") || innerWidth || 1600),
  H = Number(q.get("h") || innerHeight || 1000),
  turn = Number(q.get("turn") || 0),
  lodArg = q.get("lod"),
  ids = (q.get("ids") || "").split(",").filter(Boolean).map(Number);
let style = q.get("style") || (mode === "silhouette" ? "silhouette" : "paint");
const renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.14;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
document.body.append(renderer.domElement);
const scene = new T.Scene();
const grey = q.get("bg") === "grey" || ["view", "turn", "heads", "lods"].includes(mode);
scene.background = new T.Color(style === "silhouette" ? 0xe8dcc4 : grey ? 0x9a9694 : 0x22393d);
// Fixed, neutral review light: a soft key from the front left, broad fill.
scene.add(new T.HemisphereLight(0xfff1e0, 0x8a8f8c, 1.75));
const sun = new T.DirectionalLight(0xfff0dc, 2.1);
sun.position.set(-4, 7, 6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = sun.shadow.camera.bottom = -3;
sun.shadow.camera.right = sun.shadow.camera.top = 3;
sun.shadow.radius = 6;
scene.add(sun);
const ground = new T.Mesh(
  new T.PlaneGeometry(80, 80),
  new T.MeshStandardMaterial({ color: grey ? 0x8e8b88 : 0x5a564c, roughness: 1 }),
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
if (style !== "silhouette") scene.add(ground);

const clay = new T.MeshStandardMaterial({ color: 0xb9b2a8, roughness: 0.85, side: T.DoubleSide }),
  black = new T.MeshBasicMaterial({ color: 0x1b1a19, side: T.DoubleSide });
/** Paint, clay, silhouette or wireframe on every level of a figure. */
function applyStyle(f: Figure) {
  const keep = (f as unknown as { _mats?: T.Material[] })._mats ?? [f.material, f.headMaterial, f.hairMaterial];
  (f as unknown as { _mats?: T.Material[] })._mats = keep;
  const [body, head, hair] =
    style === "clay" ? [clay, clay, clay] : style === "silhouette" ? [black, black, black] : keep;
  for (const v of f.levels) {
    if (!v) continue;
    v.body.material = body;
    if (v.hair) v.hair.material = hair;
  }
  f.head.material = head;
  for (const m of [...keep, clay, black]) (m as T.MeshStandardMaterial).wireframe = style === "wire";
}

const figs: Figure[] = [];
function drive(pose: Pose | "walk", t: number, phase: number, dt = 0): Drive {
  return { mode: pose, seat: 0.5, t, dt, phase, motion: true, look: 0, lookUp: 0, speaking: false };
}
function add(id: number, x: number, z: number, pose: Pose | "walk" = "idle", phase = 0) {
  const f = person(id);
  f.g.position.set(x, 0, z);
  f.g.rotation.y = turn;
  f.phase = phase;
  if (lodArg !== null) f.setLod(Number(lodArg) as Lod);
  f.settle(drive(pose, Number(q.get("t") || 1.3), phase));
  applyStyle(f);
  if (q.get("eyes") || q.get("mouth"))
    f.face.set(Number(q.get("eyes") || 0) as 0, Number(q.get("mouth") || 0) as 0);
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
    const f = add(id, (c - (cols - 1) / 2) * gap, -r * 0.001, (q.get("pose") as Pose) || "idle");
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
    const f = add(id, (i - (list.length - 1) / 2) * 0.85, 0, (q.get("pose") as Pose) || "idle");
    labels.push([f, cast[id].name]);
  });
  camera.position.set(0, 1.3, 5.2);
  camera.lookAt(0, 0.95, 0);
} else if (mode === "poses") {
  const id = ids[0] ?? 0,
    poses: (Pose | "walk")[] = ["idle", "walk", "talk", "listen", "sit", "give", "carry", "work"];
  poses.forEach((p, i) => {
    const f = add(id, (i - (poses.length - 1) / 2) * 1.15, 0, p, 1.2);
    labels.push([f, p]);
  });
  camera.fov = 22;
  camera.position.set(0, 1.4, 14);
  camera.lookAt(0, 0.9, 0);
} else if (mode === "turn" || mode === "lods") {
  // turn: three-quarter, side and back with a long lens (like the sheets).
  // lods: the same view at levels 0, 1, 2 and 3.
  const id = ids[0] ?? 0,
    views = mode === "turn" ? [0.35, Math.PI / 2, Math.PI] : [0.35, 0.35, 0.35, 0.35];
  ground.visible = mode === "lods" || q.get("floor") === "1";
  views.forEach((r, i) => {
    const f = add(id, (i - (views.length - 1) / 2) * 0.95, 0, (q.get("pose") as Pose) || "idle");
    f.g.rotation.y = r;
    if (mode === "lods") {
      f.setLod(i as Lod);
      applyStyle(f);
      labels.push([f, "LOD" + i + " · " + f.triangles.toLocaleString("en") + " tris"]);
    }
  });
  camera.fov = 14 * (views.length === 4 ? 1.3 : 1);
  camera.position.set(0, 0.92, 9.6);
  camera.lookAt(0, 0.92, 0);
} else if (mode === "heads") {
  const id = ids[0] ?? 0;
  ground.visible = false;
  let y = 1.6;
  [0, Math.PI / 2, Math.PI].forEach((r, i) => {
    const f = add(id, (i - 1) * 0.42, 0, "idle");
    f.g.rotation.y = r;
    if (q.get("far")) f.setLod(2);
    f.g.updateMatrixWorld(true);
    y = f.bones[2].getWorldPosition(new T.Vector3()).y + 0.15 * f.g.scale.y;
  });
  camera.fov = 9;
  camera.position.set(0, y + 0.02, 5);
  camera.lookAt(0, y - 0.03, 0);
} else if (mode === "face") {
  // The conversation framing the game uses (world.ts), on the close-up level.
  const f = add(ids[0] ?? 0, 0, 0, "talk");
  f.setLod(0);
  applyStyle(f);
  f.face.sharpen();
  if (q.get("eyes") || q.get("mouth"))
    f.face.set(Number(q.get("eyes") || 0) as 0, Number(q.get("mouth") || 0) as 0);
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
} else if (mode === "spin") {
  // One resident at a given turn in degrees (?turn=), for a rotating sequence.
  const f = add(ids[0] ?? 0, 0, 0, (q.get("pose") as Pose) || "idle");
  f.g.rotation.y = (turn * Math.PI) / 180;
  ground.visible = true;
  camera.fov = 16;
  camera.position.set(0, 1.0, 7.4);
  camera.lookAt(0, 0.88, 0);
} else if (mode === "view") viewer();
camera.aspect = W / H;
camera.updateProjectionMatrix();
renderer.render(scene, camera);
// Face textures load after the first frame: draw again once they are in.
setTimeout(() => {
  renderer.render(scene, camera);
  if (mode !== "view")
    for (const [f, text] of labels) {
      const p = f.g.position.clone();
      p.y += mode === "pair" ? 1.95 : -0.12;
      p.project(camera);
      const el = document.createElement("div");
      el.className = "label";
      el.textContent = text;
      el.style.left = ((p.x + 1) / 2) * W + "px";
      el.style.top = ((1 - p.y) / 2) * H + "px";
      if (style === "silhouette" || grey) el.style.color = "#222";
      if (grey) el.style.textShadow = "none";
      document.body.append(el);
    }
  const tris = figs.map((f) => f.triangles);
  (window as unknown as { castReady: unknown }).castReady = {
    triangles: tris,
    levels: figs.map((f) => [0, 1, 2, 3].map((l) => f.trianglesAt(l as Lod))),
    max: Math.max(...tris),
    calls: renderer.info.render.calls,
    rendered: renderer.info.render.triangles,
  };
}, 1500);

/**
 * Live viewer: pick a resident, orbit (drag), zoom (wheel), pause, scrub the
 * animation, pick pose, face, level of detail and render style, see the
 * triangle and draw counts, and capture a PNG whose URL reproduces the view.
 */
function viewer() {
  let id = ids[0] ?? 3,
    f = add(id, 0, 0),
    pose: Pose | "walk" = (q.get("pose") as Pose) || "idle",
    t = Number(q.get("t") || 0),
    paused = q.get("paused") === "1",
    yaw = Number(q.get("yaw") || 0.35),
    pitch = Number(q.get("pitch") || 0.05),
    dist = Number(q.get("dist") || 4.2),
    lod: "auto" | Lod = lodArg === null ? "auto" : (Number(lodArg) as Lod),
    eyes = Number(q.get("eyes") || 0),
    mouth = Number(q.get("mouth") || 0);
  const ui = document.createElement("div");
  ui.className = "ui";
  const opt = (v: string | number, label: string, cur: unknown) =>
    `<option value="${v}"${String(v) === String(cur) ? " selected" : ""}>${label}</option>`;
  ui.innerHTML = `
    <select id="who">${cast.map((c, i) => opt(i, i + " " + c.name, id)).join("")}</select>
    <select id="pose">${["idle", "walk", "talk", "listen", "sit", "give", "carry", "work"].map((p) => opt(p, p, pose)).join("")}</select>
    <select id="lod">${["auto", 0, 1, 2, 3].map((l) => opt(l, l === "auto" ? "LOD auto" : "LOD" + l, lod)).join("")}</select>
    <select id="style">${["paint", "clay", "silhouette", "wire"].map((s) => opt(s, s, style)).join("")}</select>
    <select id="face">${[[0, 0, "neutral"], [0, 1, "speak"], [0, 2, "open"], [2, 0, "blink"]].map(([e, m, n]) => opt(e + "," + m, String(n), eyes + "," + mouth)).join("")}</select>
    <button id="pause">${paused ? "play" : "pause"}</button>
    <input id="scrub" type="range" min="0" max="8" step="0.02" value="${t}">
    <button id="shot">capture</button>
    <pre id="info"></pre>`;
  document.body.append(ui);
  const $ = <E extends HTMLElement>(s: string) => ui.querySelector(s) as E;
  const rebuild = () => {
    scene.remove(f.g);
    figs.length = 0;
    f = add(id, 0, 0);
  };
  $("#who").onchange = (e) => {
    id = Number((e.target as HTMLSelectElement).value);
    rebuild();
  };
  $("#pose").onchange = (e) => (pose = (e.target as HTMLSelectElement).value as Pose);
  $("#lod").onchange = (e) => {
    const v = (e.target as HTMLSelectElement).value;
    lod = v === "auto" ? "auto" : (Number(v) as Lod);
  };
  $("#style").onchange = (e) => {
    style = (e.target as HTMLSelectElement).value;
    applyStyle(f);
    scene.background = new T.Color(style === "silhouette" ? 0xe8dcc4 : 0x9a9694);
    ground.visible = style !== "silhouette";
  };
  $("#face").onchange = (e) => {
    [eyes, mouth] = (e.target as HTMLSelectElement).value.split(",").map(Number);
  };
  $("#pause").onclick = () => {
    paused = !paused;
    $("#pause").textContent = paused ? "play" : "pause";
  };
  $<HTMLInputElement>("#scrub").oninput = (e) => {
    t = Number((e.target as HTMLInputElement).value);
    paused = true;
    $("#pause").textContent = "play";
  };
  const url = () =>
    `?mode=view&ids=${id}&pose=${pose}&t=${t.toFixed(2)}&paused=1&yaw=${yaw.toFixed(3)}&pitch=${pitch.toFixed(3)}&dist=${dist.toFixed(2)}&style=${style}${lod === "auto" ? "" : "&lod=" + lod}&eyes=${eyes}&mouth=${mouth}&w=${W}&h=${H}`;
  $("#shot").onclick = () => {
    history.replaceState(null, "", url());
    const a = document.createElement("a");
    a.download = `resident-${id}-${pose}-${style}.png`;
    a.href = renderer.domElement.toDataURL("image/png");
    a.click();
  };
  let drag: [number, number] | null = null;
  renderer.domElement.onpointerdown = (e) => (drag = [e.clientX, e.clientY]);
  onpointerup = () => (drag = null);
  onpointermove = (e) => {
    if (!drag) return;
    yaw -= (e.clientX - drag[0]) * 0.008;
    pitch = Math.max(-0.4, Math.min(1.2, pitch + (e.clientY - drag[1]) * 0.006));
    drag = [e.clientX, e.clientY];
  };
  renderer.domElement.onwheel = (e) => {
    dist = Math.max(0.6, Math.min(30, dist * Math.exp(e.deltaY * 0.001)));
  };
  let last = performance.now();
  const tick = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!paused) {
      t += dt;
      if (t > 8) t -= 8;
      $<HTMLInputElement>("#scrub").value = String(t);
    }
    const target = new T.Vector3(0, 0.9 * f.g.scale.y, 0);
    camera.position.set(
      Math.sin(yaw) * Math.cos(pitch) * dist,
      target.y + Math.sin(pitch) * dist,
      Math.cos(yaw) * Math.cos(pitch) * dist,
    );
    camera.lookAt(target);
    // "auto" uses the same rule as the game, from this camera.
    const px = (1.7 * f.g.scale.y * H) / (2 * Math.tan((camera.fov * Math.PI) / 360) * dist);
    const want: Lod = lod === "auto" ? (px > 380 ? 0 : px > 150 ? 1 : px > 50 ? 2 : 3) : lod;
    if (want !== f.level) {
      f.setLod(want);
      applyStyle(f);
    }
    f.phase = t * 4.6;
    f.animate(drive(pose, t, f.phase, dt));
    f.face.set(eyes as 0, mouth as 0);
    renderer.render(scene, camera);
    const r = renderer.info.render;
    $("#info").textContent =
      `${cast[id].name} · LOD${f.level} · ${f.triangles.toLocaleString("en")} figure tris\n` +
      `levels ${[0, 1, 2, 3].map((l) => f.levels[l]?.triangles ?? "-").join(" / ")}\n` +
      `frame: ${r.calls} draws, ${r.triangles.toLocaleString("en")} tris (with shadow)\n` +
      `projected ${Math.round(px)} px · t ${t.toFixed(2)}`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
