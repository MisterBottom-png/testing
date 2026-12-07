import * as T from "three";
import { skyDome, texture, leafSpray, contactShadow } from "./environment.ts";
import {
  Kit,
  reseed,
  rnd,
  oak,
  trim,
  stone,
  painted,
  barrel,
  lantern,
} from "./kit.ts";
import {
  buildTown,
  furnishRoom,
  blockedOutside,
  roomHalf,
} from "./buildings.ts";
import { person, type Figure, type Drive } from "./figures.ts";
import { assignStands } from "./stands.ts";
import {
  cast,
  sites,
  site,
  town,
  foot,
  doorPoint,
  type Site,
} from "./content.ts";
import { townMats, glow } from "./art.ts";
import { millWheelPos, target, N } from "./places.ts";
import { buildGround } from "./terrain.ts";
import { views } from "./reconstruction.ts";
import { lightAt, sunVector, skyVector, type Weather } from "./light.ts";
import { hour, residentPlace, journey, type State } from "./sim.ts";
import { pickLods, projectedPx, type Lod, type LodInput } from "./lod.ts";
import { routines } from "./routines.ts";
/** Shortest signed angle. */
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
export class World {
  renderer: T.WebGLRenderer;
  scene = new T.Scene();
  exterior = new T.Group();
  room = new T.Group();
  camera = new T.PerspectiveCamera(64, 1, 0.08, 280);
  mats: Record<string, T.Material>;
  floorTex: T.Texture;
  sky = skyDome();
  cart = new T.Group();
  awning = new T.Group();
  dog = new T.Group();
  stool = new T.Group();
  boat = new T.Group();
  actors: Figure[] = [];
  /** "auto": levels from lod.ts; "legacy": the old two-level rule, for comparison. */
  lodMode: "auto" | "legacy" = "auto";
  /** Benchmark crowd: this many residents gathered in front of the camera. */
  bench: { n: number; x: number; z: number; yaw: number } | null = null;
  /** Milliseconds spent this frame animating residents and rendering. */
  timing = { animate: 0, render: 0 };
  private frustum = new T.Frustum();
  private projScreen = new T.Matrix4();
  /** Cast id of the resident currently speaking (-1 = nobody). */
  speaking = -1;
  private clock = 0;
  private talkUntil = 0;
  private actorPlace = "";
  private shadowDue = -1;
  private closeup: { id: number; cam: T.PerspectiveCamera } | null = null;
  private closeLast = 0;
  private closeRunning = false;
  wheel = new T.Group();
  rain: T.LineSegments;
  sun: T.DirectionalLight;
  hemi!: T.HemisphereLight;
  /** Warm lights moved to the lanterns nearest the player after dusk. */
  lamps: T.PointLight[] = [];
  roomLamp = new T.PointLight(0xffb066, 0, 11, 1.7);
  townLanterns: [number, number, number][] = [];
  roomLanterns: [number, number, number][] = [];
  private lastSun = new T.Vector3();
  private pmrem: T.PMREMGenerator | null = null;
  private envScene = new T.Scene();
  private envTarget: T.WebGLRenderTarget | null = null;
  private envKey = "";
  private ground: T.Mesh | null = null;
  last = "";
  lastResident = "";
  state: State;
  frame = 0;
  distance = 0;
  move = { x: 0, z: 0 };
  keys = new Set<string>();
  paused = true;
  motion = true;
  /** Graphics preset: 0 low, 1 standard, 2 high. */
  quality = 1;
  /** Render pixel ratio, adjusted from frame times (see adapt()). */
  resolution = 0;
  adaptive = { samples: [] as number[], since: 0 };
  /** Where the 60 m shadow box is centred (snapped so it does not shimmer). */
  shadowAt = new T.Vector3(1e9, 0, 0);
  sensitivity = 1;
  onPlace: () => void = () => {};
  onStep: () => void = () => {};
  disposing = false;
  indoor = "";
  walkPhase = 0;
  private windowView = new T.WebGLRenderTarget(240, 192);
  private windowMaterial = new T.MeshBasicMaterial({
    map: this.windowView.texture,
  });
  private tunnelRoom = new T.Group();
  private roomAssets: T.Group | null = null;
  private ro: ResizeObserver | null = null;
  constructor(
    public host: HTMLElement,
    s: State,
  ) {
    this.state = s;
    reseed();
    this.renderer = new T.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.outputColorSpace = T.SRGBColorSpace;
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = T.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
    host.append(this.renderer.domElement);
    this.renderer.domElement.setAttribute("aria-label", "Veynholm");
    const rtex = painted("roof"),
      ctex = painted("stone");
    this.floorTex = texture("/art/textures/tex-cobbles.webp");
    this.mats = {
      plain: new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.91,
        side: T.DoubleSide,
      }),
      roof: new T.MeshStandardMaterial({
        map: texture("/art/textures/tex-rooftile.webp"),
        vertexColors: true,
        roughness: 0.78,
      }),
      ground: new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.85,
      }),
      light: new T.MeshStandardMaterial({
        vertexColors: true,
        emissive: 0xd2913b,
        emissiveIntensity: 0.42,
      }),
    };
    this.mats.wood = new T.MeshStandardMaterial({
      map: texture("/art/textures/tex-timber.webp"),
      vertexColors: true,
      roughness: 0.87,
    });
    this.mats.plaster = new T.MeshStandardMaterial({
      map: texture("/art/textures/tex-plaster.webp"),
      vertexColors: true,
      roughness: 0.96,
      side: T.DoubleSide,
    });
    this.mats.foliage = new T.MeshStandardMaterial({
      map: leafSpray(),
      vertexColors: true,
      side: T.DoubleSide,
      alphaTest: 0.39,
      roughness: 0.96,
    });
    this.scene.add(this.sky.g);
    this.pmrem = new T.PMREMGenerator(this.renderer);
    const envSky = new T.Mesh(this.sky.g.geometry, this.sky.g.material);
    this.envScene.add(envSky);
    this.scene.background = new T.Color(0xd0aa85);
    this.scene.fog = new T.FogExp2(0xc3ac91, 0.0085);
    this.hemi = new T.HemisphereLight(0xffe6c6, 0x718480, 1.75);
    this.scene.add(this.hemi, this.roomLamp);
    for (let i = 0; i < 4; i++) {
      const l = new T.PointLight(0xffa850, 0, 12, 1.7);
      this.lamps.push(l);
      this.scene.add(l);
    }
    this.sun = new T.DirectionalLight(0xffcf90, 2.25);
    this.sun.position.set(-75, 47, -48);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, {
      // A 60 m box that follows the player (see applyLight).
      left: -30,
      right: 30,
      top: 30,
      bottom: -30,
      near: 0.5,
      far: 260,
    });
    this.sun.shadow.normalBias = 0.065;
    this.sun.shadow.bias = -0.00015;
    this.scene.add(this.sun, this.sun.target, this.exterior, this.room);
    this.makeTown();
    const cellar = new Kit(this.mats);
    cellar.box(0, -0.12, 0, 3.8, 0.24, 22, stone);
    cellar.box(0, 3.24, 0, 4, 0.34, 22, trim);
    for (const sign of [-1, 1]) {
      cellar.box(sign * 1.95, 1.56, 0, 0.26, 3.2, 22, stone);
      cellar.box(0, 1.52, sign * 10.8, 3.85, 3.1, 0.2, stone);
      for (let z = -9; z < 10; z += 3) {
        cellar.box(sign * 1.73, 1.49, z, 0.24, 3, 0.26, oak);
        cellar.beam([sign * 1.74, 2.4, z], [sign * 0.97, 3.1, z], 0.18, oak);
        if (sign === 1) cellar.box(0, 3.05, z, 3.55, 0.23, 0.26, trim);
      }
    }
    for (const sign of [-1, 1]) {
      for (let j = 0; j < 4; j++)
        cellar.box(
          0,
          0.1 + j * 0.105,
          sign * (8.7 + j * 0.44),
          1.85,
          0.2 + j * 0.21,
          0.48,
          stone,
        );
      cellar.box(0, 1.35, sign * 10.62, 1.78, 2.55, 0.15, oak);
      lantern(cellar, -1.69, 2.06, sign * 6.4);
    }
    barrel(cellar, 1.2, 2.45);
    barrel(cellar, 1.15, 3.52);
    this.tunnelRoom.add(cellar.done());
    this.scene.add(this.tunnelRoom);
    this.tunnelRoom.visible = false;
    const pts = new Float32Array(360 * 6);
    for (let i = 0; i < pts.length; i += 6) {
      let x = (rnd() - 0.5) * 38,
        y = rnd() * 19,
        z = (rnd() - 0.5) * 38;
      pts.set([x, y, z, x - 0.045, y + 0.43, z], i);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(pts, 3));
    this.rain = new T.LineSegments(
      geo,
      new T.LineBasicMaterial({
        color: 0xe9ded2,
        transparent: true,
        opacity: 0.26,
        depthWrite: false,
      }),
    );
    this.scene.add(this.rain);
    this.actors = cast.map((c) => person(c.id));
    // One soft ground shadow per resident, all sharing one material and
    // texture. Hidden at the most distant level (see Figure.setLod).
    const contactMat = new T.MeshBasicMaterial({
        map: contactShadow(),
        transparent: true,
        depthWrite: false,
      }),
      contactGeo = new T.PlaneGeometry(1.05, 1.1);
    this.actors.forEach((a) => {
      const sh = new T.Mesh(contactGeo, contactMat);
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.038;
      a.g.add(sh);
      a.contact = sh;
      sh.visible = a.level <= 2;
      this.scene.add(a.g);
    });
    this.resize();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(host);
    this.renderer.domElement.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.disposing = true;
    });
    this.renderer.domElement.addEventListener("webglcontextrestored", () => {
      this.disposing = false;
      this.draw(0);
    });
    this.sync(true);
    this.draw(0);
  }
  /** The sharpest pixel ratio the preset allows on this screen. */
  maxResolution() {
    const dpr = window.devicePixelRatio || 1;
    return this.quality === 0 ? Math.min(dpr, 0.68) : Math.min(dpr, this.quality === 2 ? 2 : 1.4);
  }
  /**
   * Adaptive resolution: drop a step when the 95th-percentile frame time
   * over the last 2 s passes 36 ms, raise a step when it stays under 25 ms.
   * Never below 1.0 (the low preset keeps its own fixed ratio).
   */
  adapt(dt: number) {
    const a = this.adaptive;
    if (this.quality === 0 || dt <= 0 || dt > 1) return;
    a.samples.push(dt * 1000);
    a.since += dt;
    if (a.samples.length > 240) a.samples.shift();
    if (a.since < 2) return;
    const ms = [...a.samples].sort((x, y) => x - y),
      p95 = ms[Math.floor(ms.length * 0.95)],
      max = this.maxResolution(),
      floor = Math.min(1, max);
    let next = this.resolution;
    if (p95 > 36) next = Math.max(floor, this.resolution - 0.25);
    else if (p95 < 25) next = Math.min(max, this.resolution + 0.25);
    a.since = 0;
    a.samples.length = 0;
    if (next !== this.resolution) {
      this.resolution = next;
      this.renderer.setPixelRatio(next);
      const w = this.host.clientWidth || innerWidth,
        h = this.host.clientHeight || innerHeight;
      this.renderer.setSize(w, h, false);
    }
  }
  resize() {
    const w = this.host.clientWidth || innerWidth,
      h = this.host.clientHeight || innerHeight;
    this.renderer.shadowMap.enabled = this.quality !== 0;
    const size = this.quality === 2 ? 2048 : 1024;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      this.sun.shadow.map?.dispose();
      this.sun.shadow.map = null;
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.resolution = Math.min(this.resolution, this.maxResolution());
    if (this.quality === 0 || this.resolution < 1) this.resolution = this.maxResolution();
    this.renderer.setPixelRatio(this.resolution);
    this.renderer.setSize(w, h, false);
    this.camera.far = this.quality === 0 ? 135 : 280;
    this.camera.aspect = w / h;
    // Portrait phones get about 80 degrees across; landscape and desktop keep 64 vertical.
    this.camera.fov =
      w < h
        ? Math.min(
            110,
            (2 * Math.atan(Math.tan((40 * Math.PI) / 180) / (w / h)) * 180) /
              Math.PI,
          )
        : 64;
    this.camera.updateProjectionMatrix();
  }
  makeTown() {
    townMats(this.mats);
    const k = new Kit(this.mats, true);
    this.exterior.add(k.group);
    buildTown(k, this.exterior, this.floorTex);
    this.townLanterns = k.lanterns.slice();
    // The ground wets itself in rain (terrain.ts).
    this.scene.onBeforeRender = buildGround(
      k,
      this.exterior,
      this.floorTex,
      () => this.state.weather === "rain",
      () => !this.motion,
    );
    const cg = new Kit(this.mats);
    cg.box(0, 0.82, 0, 1.48, 0.21, 2.6, trim);
    for (const d of [-1, 1]) {
      cg.box(d * 0.78, 1.18, 0, 0.1, 0.7, 2.6, 0x896a4b);
      cg.cyl(d * 0.91, 0.59, 0.22, 0.57, 0.57, 0.14, trim, 15, Math.PI / 2);
      cg.cyl(d * 1.01, 0.59, 0.22, 0.4, 0.4, 0.055, 0x8e7960, 12, Math.PI / 2);
      cg.beam([d * 0.53, 0.72, -1], [d * 0.63, 0.9, -3], 0.13);
    }
    barrel(cg, 0, 0.55, 1);
    cg.box(0, 1.12, -0.55, 1, 0.42, 0.9, 0xa38c69);
    this.cart.add(cg.done());
    this.exterior.add(this.cart);
    const ak = new Kit(this.mats);
    const measured = views[0];
    ak.box(
      0,
      (measured.top + measured.bottom) / 2,
      0,
      3.8,
      measured.top - measured.bottom,
      0.045,
      0x977659,
    );
    for (let j = 0; j < 7; j++)
      ak.box(
        -1.72 + j * 0.57,
        2.7,
        0,
        0.58,
        0.055,
        2.6,
        j % 2 ? 0xa35e45 : 0xc7ab83,
        0.17,
      );
    ak.beam([-1.9, 0, -1.1], [-1.9, 2.95, -1.1], 0.1);
    ak.beam([1.9, 0, -1.1], [1.9, 2.95, -1.1], 0.1);
    this.awning.add(ak.done());
    this.awning.position.set(views[0].x, 0, views[0].z);
    this.exterior.add(this.awning);
    // The bench and the rain tub can be aimed at and tapped (small pleasures).
    target(
      this.exterior,
      { x: 0, z: 0 },
      { id: "market:bench", place: "market", inside: false, name: N.bench, at: [1.4, 0, -7.2] },
      (b) => {
        b.box(0, 0.57, 0, 3.8, 0.18, 0.7, oak);
        for (const a of [-1, 1]) b.box(a * 1.4, 0.3, 0, 0.22, 0.6, 0.6, oak);
      },
    );
    target(
      this.exterior,
      { x: 0, z: 0 },
      { id: "market:tub", place: "market", inside: false, name: N.tub, at: [3.9, 0, -6.8] },
      (b) => b.cyl(0, 0.35, 0, 0.51, 0.39, 0.66, 0x815b3b, 12),
    );
    const sk = new Kit(this.mats);
    sk.box(0, 0.7, 0, 0.72, 0.15, 0.68, 0x84603f);
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        sk.beam([a * 0.32, 0.02, b * 0.3], [a * 0.25, 0.69, b * 0.24], 0.1);
    this.stool.add(sk.done());
    this.stool.position.set(-11.8, 0, 21);
    this.exterior.add(this.stool);
    const bk = new Kit(this.mats);
    bk.cyl(0, 0.1, 0, 0.22, 0.13, 0.12, 0xa17c4d, 3);
    bk.beam([0, 0.14, 0], [0, 0.44, 0], 0.022);
    this.boat.add(bk.done());
    this.exterior.add(this.boat);
    const dk = new Kit(this.mats);
    const dg = new T.IcosahedronGeometry(0.28, 1);
    dg.scale(0.69, 0.86, 1.55);
    dk.add(dg, 0, 0.44, 0, 0x87644b);
    dk.add(new T.IcosahedronGeometry(0.19, 1), 0, 0.68, 0.34, 0x98704e);
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        dk.beam(
          [a * 0.11, 0.05, b * 0.21],
          [a * 0.13, 0.43, b * 0.21],
          0.08,
          0x70533b,
        );
    dk.beam([0, 0.46, -0.36], [0, 0.7, -0.58], 0.065, 0x70533b);
    this.dog.add(dk.done());
    this.exterior.add(this.dog);
    const wk = new Kit(this.mats);
    for (const xx of [-0.54, 0.54]) {
      for (let a = 0; a < 20; a++) {
        const t = (a * Math.PI) / 10,
          next = ((a + 1) * Math.PI) / 10;
        wk.beam(
          [xx, 2.6 * Math.cos(t), 2.6 * Math.sin(t)],
          [xx, 2.6 * Math.cos(next), 2.6 * Math.sin(next)],
          0.19,
        );
        if (a % 2 === 0)
          wk.beam([xx, 0, 0], [xx, 2.6 * Math.cos(t), 2.6 * Math.sin(t)], 0.13);
        if (xx > 0)
          wk.box(
            0,
            2.65 * Math.cos(t),
            2.65 * Math.sin(t),
            1.5,
            0.42,
            0.18,
            0x705238,
            t,
          );
      }
    }
    this.wheel.add(wk.done());
    const mill = sites.find((p) => p.id === "mill")!,
      wp = millWheelPos(mill);
    this.wheel.position.set(wp.x, wp.y, wp.z);
    // sunlight on the mill wall, cut by the turning wheel
    const cut = glow(6.6, 5.8, 0xffd9a0, 0.42, "spokes", {
      angle: () => this.wheel.rotation.x,
      spokes: 20,
      sun: true,
    });
    cut.position.set(
      mill.x + mill.door * (foot("mill").d / 2 + 0.03),
      wp.y + 0.4,
      wp.z + 0.3,
    );
    cut.rotation.y = (mill.door * Math.PI) / 2;
    this.exterior.add(cut);
    this.exterior.add(this.wheel);
    k.done();
  }
  makeRoom(s: Site) {
    if (this.roomAssets) {
      this.room.remove(this.roomAssets);
      this.roomAssets.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          // aimable objects and animated cloth carry their own material
          const m = o.material as T.Material;
          if (
            !Object.values(this.mats).includes(m) &&
            m !== this.windowMaterial
          )
            m.dispose();
        }
      });
    }
    const { k, win } = furnishRoom(s, this.mats);
    this.roomLanterns = k.lanterns.map(([x, y, z]) => [x + s.x, y, z + s.z]);
    const outsideCamera = new T.PerspectiveCamera(67, 1.25, 0.1, 180);
    outsideCamera.position.set(s.x, 2.4, s.z - foot(s.id).w / 2 - 1.4);
    outsideCamera.lookAt(s.x - 0.9, 3.8, outsideCamera.position.z - 21);
    const previous = this.renderer.getRenderTarget(),
      outsideVisible = this.exterior.visible,
      skyVisible = this.sky.g.visible;
    this.room.visible = false;
    this.exterior.visible = true;
    this.sky.g.visible = true;
    this.renderer.setRenderTarget(this.windowView);
    this.renderer.render(this.scene, outsideCamera);
    this.renderer.setRenderTarget(previous);
    this.exterior.visible = outsideVisible;
    this.sky.g.visible = skyVisible;
    this.room.visible = true;
    const window = new T.Mesh(
      new T.PlaneGeometry(win.w, win.h),
      this.windowMaterial,
    );
    window.position.set(win.x, win.y, win.z ?? -4.731);
    this.roomAssets = k.done();
    this.roomAssets.add(window);
    this.room.add(this.roomAssets);
    this.room.position.set(s.x, 0, s.z);
  }
  sync(force = false) {
    const s = this.state;
    const key = s.flags.tunnel ? "tunnel" : s.inside ? s.place : "outside";
    if (key !== this.last || force) {
      if (s.inside && !s.flags.tunnel) {
        const loc = sites.find((p) => p.id === s.place)!,
          r = roomHalf(loc);
        this.makeRoom(loc);
        if (Math.abs(s.x - loc.x) > r.x || Math.abs(s.z - loc.z) > r.z) {
          s.x = loc.x;
          s.z = loc.z + r.z - 0.6;
          s.yaw = 0;
          s.pitch = 0;
        }
      }
      this.exterior.visible = !s.inside;
      this.sky.g.visible = !s.inside;
      this.room.visible = s.inside && !s.flags.tunnel;
      this.tunnelRoom.visible = !!s.flags.tunnel;
      this.last = key;
      this.lastResident = "";
      this.renderer.shadowMap.needsUpdate = true;
    }
    const actorsKey =
      key +
      "-" +
      Math.floor(s.time / 2) +
      "-" +
      s.flags.fees +
      "-" +
      s.flags.leena;
    if (actorsKey !== this.lastResident) {
      const snap = force || this.actorPlace !== key;
      this.actorPlace = key;
      this.lastResident = actorsKey;
      this.placeActors(snap);
    }
  }
  /** Put residents on the named standing points of the place they are at. */
  private placeActors(snap: boolean) {
    if (this.bench) {
      this.actors.forEach((a, i) => {
        a.g.visible = i < this.bench!.n;
        a.setShadows(true);
      });
      return;
    }
    const s = this.state,
      h = hour(s),
      groups = new Map<string, number[]>();
    for (let id = 0; id < cast.length; id++) {
      const p = residentPlace(s, id),
        a = this.actors[id];
      a.g.visible = !s.flags.tunnel && (s.inside ? p === s.place : true);
      if (!a.g.visible) continue;
      const walking = !s.inside && !!journey(s, id);
      a.setShadows(!walking);
      groups.set(p, [...(groups.get(p) ?? []), id]);
    }
    for (const [p, ids] of groups) {
      const loc = site(p),
        building = sites.find((b) => b.id === p),
        special =
          !s.inside && p === "market"
            ? ids.filter((i) => [5, 19, 20].includes(i))
            : [],
        stands = assignStands(
          building ?? { id: p, x: loc.x, z: loc.z },
          s.inside,
          ids.filter((i) => !special.includes(i)),
          (i) => cast[i].home,
        );
      for (const [id, st] of stands)
        this.actors[id].stand = {
          x: s.inside ? loc.x + st.x : st.x,
          z: s.inside ? loc.z + st.z : st.z,
          y: 0,
          face: st.face,
          pose: st.pose,
          seat: st.seat,
        };
      // Rainy-market scene: fiddler, linen seller and the porter.
      for (const id of special) {
        const a = this.actors[id];
        if (id === 19 && h >= 1047 && h < 1095)
          a.stand = s.flags.room
            ? { x: 2.45, z: -7.05, y: 0, face: -0.2, pose: "sit", seat: 0.62 }
            : // Playing from the cart bed.
              { x: 4.85, z: -5, y: 0, face: -0.2, pose: "sit", seat: 0.93 };
        else if (id === 19)
          a.stand = { x: 3.4, z: -2.6, y: 0, face: -0.6, pose: "work" };
        if (id === 20)
          a.stand = { x: -6.3, z: -10.65, y: 0, face: 1.4, pose: "work" };
        if (id === 5)
          a.stand = { x: 4.5, z: -4.3, y: 0, face: 2.6, pose: "listen" };
      }
    }
    for (const a of this.actors) {
      if (!a.g.visible || !a.stand) continue;
      const st = a.stand,
        far = Math.hypot(a.g.position.x - st.x, a.g.position.z - st.z) > 12;
      if (snap || far) {
        a.g.position.set(st.x, st.y, st.z);
        a.yaw = st.face;
        a.headYaw = 0;
        a.g.rotation.y = a.yaw;
        a.settle(
          this.drive(
            a,
            st.pose === "work" && this.motion ? "work" : st.pose,
            0,
          ),
        );
      }
    }
    this.renderer.shadowMap.needsUpdate = true;
    this.shadowDue = this.clock + 5;
  }
  private drive(a: Figure, mode: Drive["mode"], dt: number): Drive {
    return {
      mode,
      seat: a.stand?.seat,
      t: this.clock,
      dt,
      phase: a.phase,
      motion: this.motion,
      look: a.headYaw,
      lookUp: a.headPitch,
      speaking: false,
    };
  }
  /** Brighten a resident slightly while the aim rests on them. */
  setAimed(actor: Figure | number, on: boolean) {
    const a = typeof actor === "number" ? this.actors[actor] : actor;
    a?.setAimed(on);
  }
  private isSpeaking(id: number) {
    return (
      this.speaking === id ||
      (id === this.state.dialogue && performance.now() / 1000 < this.talkUntil)
    );
  }
  /** Move, pose, turn and blink one resident for this frame. */
  private animateActor(a: Figure, i: number, dt: number) {
    if (!a.g.visible) return;
    const s = this.state,
      cam = this.camera.position,
      walking = !s.inside ? journey(s, i) : null,
      st = a.stand,
      pos = a.g.position;
    let mode: Drive["mode"] = st?.pose ?? "idle",
      faceYaw = st?.face ?? a.yaw;
    if (this.bench) {
      // Rows fanned out in front of the camera, from arm's length to 30 m;
      // every other resident walks a small circle, the rest work or talk.
      const r = Math.floor(i / 6),
        c = i % 6,
        d = 2.2 + r * 4.5,
        bn = this.bench,
        ang = bn.yaw + Math.PI + (c - 2.5) * 0.2,
        cx = bn.x + Math.sin(ang) * d,
        cz = bn.z + Math.cos(ang) * d;
      if (i % 2 === 0) {
        const w = this.clock * 0.5 + i;
        pos.set(cx + Math.cos(w) * 0.6, 0, cz + Math.sin(w) * 0.6);
        a.phase += dt * 0.5 * 0.6 / 1.35 * Math.PI * 2;
        faceYaw = Math.atan2(-Math.sin(w), Math.cos(w));
        mode = "walk";
      } else {
        pos.set(cx, 0, cz);
        faceYaw = Math.atan2(cam.x - cx, cam.z - cz) + (i % 3) * 0.6;
        mode = i % 3 === 0 ? "talk" : this.motion ? "work" : "idle";
      }
    } else if (walking) {
      const moved = Math.hypot(walking.x - pos.x, walking.z - pos.z);
      if (moved < 2) a.phase += (moved / 1.35) * Math.PI * 2;
      pos.set(walking.x, 0, walking.z);
      faceYaw = walking.yaw;
      mode = "walk";
    } else if (st) {
      const dx = st.x - pos.x,
        dz = st.z - pos.z,
        d = Math.hypot(dx, dz);
      if (d > 0.04 && dt > 0) {
        const step = Math.min(d, dt * 1.3);
        pos.x += (dx / d) * step;
        pos.z += (dz / d) * step;
        pos.y = d < 0.5 ? st.y : 0;
        a.phase += (step / 1.35) * Math.PI * 2;
        faceYaw = Math.atan2(dx, dz);
        mode = "walk";
      } else pos.y = st.y;
    }
    // Never stand inside the player's view: step aside to a polite distance.
    {
      const ax = pos.x - cam.x,
        az = pos.z - cam.z,
        gap = Math.hypot(ax, az);
      if (gap < 0.85) {
        const f = gap > 0.01 ? 0.85 / gap : 0;
        pos.x = cam.x + (f ? ax * f : 0.85);
        pos.z = cam.z + az * f;
      }
    }
    const dist = Math.hypot(cam.x - pos.x, cam.z - pos.z),
      close = dist < 4 && mode !== "walk",
      speaking = this.isSpeaking(i);
    if (this.lodMode === "legacy") a.setLod(dist > 22 ? 2 : 1);
    if (close) {
      const toPlayer = Math.atan2(cam.x - pos.x, cam.z - pos.z);
      if (mode !== "sit") {
        faceYaw = toPlayer;
        mode = speaking ? "talk" : "listen";
      }
      const want = wrap(toPlayer - a.yaw);
      a.headYaw +=
        (T.MathUtils.clamp(want, -1.2, 1.2) - a.headYaw) *
        (1 - Math.exp(-dt * 14));
      a.headPitch +=
        (T.MathUtils.clamp(
          (cam.y - 1.6 * a.g.scale.y - pos.y) / Math.max(dist, 0.5),
          -0.4,
          0.4,
        ) -
          a.headPitch) *
        (1 - Math.exp(-dt * 8));
    } else {
      a.headYaw += (0 - a.headYaw) * (1 - Math.exp(-dt * 4));
      a.headPitch += (0 - a.headPitch) * (1 - Math.exp(-dt * 4));
    }
    // Body follows the head over about half a second.
    a.yaw +=
      wrap(faceYaw - a.yaw) * (1 - Math.exp(-dt * (mode === "walk" ? 10 : 5)));
    a.g.rotation.y = a.yaw;
    if (close) a.headYaw = T.MathUtils.clamp(a.headYaw, -1.2, 1.2);
    const drive = this.drive(a, mode, dt);
    drive.speaking = speaking;
    a.animate(drive);
    a.faceTick(dt, speaking, dist < 9);
  }
  /**
   * Choose each visible resident's level of detail from its height on
   * screen, its distance and its importance (lod.ts). The conversation
   * partner always gets the close-up.
   */
  private updateLods(dt: number) {
    const cam = this.camera,
      dir = cam.getWorldDirection(new T.Vector3()),
      bufH = this.renderer.getDrawingBufferSize(new T.Vector2()).y,
      who: Figure[] = [],
      list: LodInput[] = [],
      partner = this.state.dialogue;
    this.actors.forEach((a, i) => {
      if (!a.g.visible) return;
      a.held += dt;
      const p = a.g.position,
        dx = p.x - cam.position.x,
        dz = p.z - cam.position.z,
        depth = dx * dir.x + (p.y + 0.9 - cam.position.y) * dir.y + dz * dir.z;
      who.push(a);
      list.push({
        px: depth > 0.2 ? projectedPx(1.7 * a.g.scale.y, depth, cam.fov, bufH) : 0,
        dist: Math.hypot(dx, dz),
        partner: partner >= 0 && partner === i,
        aimed: a.aimed,
        weight: routines[i] ? 1 : 1.25,
        cur: a.level,
        held: a.held,
      });
    });
    pickLods(list).forEach((l, k) => who[k].setLod(l));
  }
  /** Counters for the performance readout. */
  stats() {
    const r = this.renderer.info.render,
      lods = [0, 0, 0, 0],
      sphere = new T.Sphere();
    this.projScreen.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.projScreen);
    let visible = 0,
      figureTris = 0;
    for (const a of this.actors) {
      if (!a.g.visible) continue;
      sphere.center.copy(a.g.position).y += 0.9;
      sphere.radius = 1;
      if (!this.frustum.intersectsSphere(sphere)) continue;
      visible++;
      lods[a.level as Lod]++;
      figureTris += a.triangles;
    }
    return {
      calls: r.calls,
      triangles: r.triangles,
      visible,
      lods,
      figureTris,
      pixelRatio: this.renderer.getPixelRatio(),
      animateMs: this.timing.animate,
      renderMs: this.timing.render,
    };
  }
  /** Gather `n` residents in front of the camera for the crowd benchmark (0 ends it). */
  benchCrowd(n: number, legacy = false) {
    const s = this.state;
    this.bench = n > 0 ? { n, x: s.x, z: s.z, yaw: s.yaw } : null;
    this.lodMode = legacy ? "legacy" : "auto";
    this.lastResident = "";
    this.sync(true);
  }
  look(dx: number, dy: number) {
    if (this.paused) return;
    this.state.yaw -= dx * 0.004 * this.sensitivity;
    this.state.pitch = T.MathUtils.clamp(
      this.state.pitch - dy * 0.003 * this.sensitivity,
      -1.13,
      1.13,
    );
  }
  allowed(x: number, z: number) {
    if (this.state.flags.tunnel)
      return Math.abs(x) < 1.52 && Math.abs(z) < 10.3;
    if (this.state.inside) {
      const b = site(this.state.place),
        r = roomHalf(sites.find((p) => p.id === this.state.place)!);
      return Math.abs(x - b.x) < r.x && Math.abs(z - b.z) < r.z;
    }
    return !blockedOutside(x, z);
  }
  draw(dt: number) {
    if (this.disposing) return;
    const s = this.state;
    this.sync();
    const t = s.time * 0.17,
      h = hour(s),
      rain = s.weather === "rain";
    this.sky.g.visible = !s.inside && this.quality !== 0;
    this.sky.g.position.set(s.x, 0, s.z);
    this.sky.uniforms.time.value = s.time;
    // The cart and the dog move along paths over a few town minutes, so a
    // player watching never sees them jump.
    {
      const c = along(CART_PATH, (h - 1095) / 7);
      this.cart.position.set(c.x, 0, c.z);
      this.cart.rotation.y = h < 1095 ? 0.18 : h >= 1102 ? 0.6 : c.yaw;
    }
    this.awning.rotation.x =
      rain && h >= 1059 && h < 1095 && !s.flags.pole ? 0.12 : 0;
    {
      // Bolts from the falling water, then creeps back to the tub.
      const d =
        h < 1061
          ? along(DOG_BOLT, (h - 1059) / 2)
          : along(DOG_BACK, (h - 1061) / 7);
      this.dog.position.set(d.x, 0, d.z);
      this.dog.rotation.y = h < 1059 ? 1 : h >= 1068 ? -0.8 : d.yaw;
    }
    this.stool.rotation.z = Math.floor(s.time / 1440) === 0 ? -0.08 : 0;
    this.boat.visible = Math.floor(s.time / 1440) > 0;
    this.boat.position.set(
      Math.floor(s.time / 1440) > 1 ? -34 : -11.5,
      0.04,
      Math.floor(s.time / 1440) > 1 ? 18 : 21.3,
    );
    let mx =
        this.move.x +
        (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) -
        (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0),
      mz =
        this.move.z +
        (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) -
        (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0);
    if (!this.paused && !s.chair && (mx || mz)) {
      // Walk at 3.4 m/s; hold Shift, or push the stick to its edge, to hurry (5.4 m/s).
      const l = Math.max(1, Math.hypot(mx, mz)),
        hurry =
          this.keys.has("ShiftLeft") ||
          this.keys.has("ShiftRight") ||
          Math.hypot(this.move.x, this.move.z) > 0.95,
        d = (dt * (hurry ? 5.4 : 3.4)) / l,
        dx = (Math.cos(s.yaw) * mx - Math.sin(s.yaw) * mz) * d,
        dz = (-Math.sin(s.yaw) * mx - Math.cos(s.yaw) * mz) * d;
      if (this.allowed(s.x + dx, s.z)) s.x += dx;
      if (this.allowed(s.x, s.z + dz)) s.z += dz;
      this.distance += d;
      if (this.distance > 0.95) {
        this.distance = 0;
        this.onStep();
      }
      if (!s.inside) {
        const near = this.nearest();
        if (near !== s.place) {
          s.place = near;
          if (!s.visited.includes(near)) s.visited.push(near);
          this.onPlace();
        }
      }
    }
    this.camera.position.set(s.x, s.chair ? 1.12 : 1.68, s.z);
    this.camera.rotation.order = "YXZ";
    this.camera.rotation.set(s.pitch, s.yaw, 0, "YXZ");
    this.wheel.rotation.x = hour(s) < 1090 ? t * 3.1 : t * 0.65;
    this.rain.visible =
      !s.inside && s.weather === "rain" && this.quality !== 0 && this.motion;
    if (this.rain.visible)
      this.rain.position.set(s.x, 4 - ((s.time * 15) % 8), s.z);
    this.closeup = null;
    this.clock += dt;
    if (this.shadowDue > 0 && this.clock > this.shadowDue) {
      this.shadowDue = -1;
      this.renderer.shadowMap.needsUpdate = true;
    }
    const t0 = performance.now();
    this.actors.forEach((a, i) => this.animateActor(a, i, dt));
    if (this.lodMode === "auto") this.updateLods(dt);
    if (this.bench) this.renderer.shadowMap.needsUpdate = true;
    const t1 = performance.now();
    this.applyLight();
    this.adapt(dt);
    this.renderer.render(this.scene, this.camera);
    this.timing.animate = t1 - t0;
    this.timing.render = performance.now() - t1;
  }
  /** Sun, sky, fog, exposure and lamps from the town clock and weather. */
  applyLight() {
    const s = this.state,
      m = hour(s),
      l = lightAt(m, s.weather as Weather),
      v = sunVector(l),
      sky = skyVector(l),
      fog = this.scene.fog as T.FogExp2,
      bg = this.scene.background as T.Color,
      low = this.quality === 0,
      light = this.mats.light as T.MeshStandardMaterial;
    this.renderer.toneMappingExposure = l.exposure;
    this.sun.color.set(l.sun);
    // The shadow box follows the player in 8 m steps; each step redraws it once.
    const snap = (x: number) => Math.round(x / 8) * 8;
    if (snap(s.x) !== this.shadowAt.x || snap(s.z) !== this.shadowAt.z) {
      this.shadowAt.set(snap(s.x), 0, snap(s.z));
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.sun.target.position.copy(this.shadowAt);
    this.sun.target.updateMatrixWorld();
    this.sun.position.set(v[0] * 110, v[1] * 110, v[2] * 110).add(this.shadowAt);
    const dir = new T.Vector3(...v);
    if (dir.dot(this.lastSun) < Math.cos((2 * Math.PI) / 180)) {
      this.lastSun.copy(dir);
      this.renderer.shadowMap.needsUpdate = true;
    }
    light.emissiveIntensity = 0.42 + 1.6 * l.lamps;
    const day = Math.max(0, Math.min(1, (l.el + 3) / 15));
    if (s.inside && !s.flags.tunnel) {
      // A room: weak window light, low ambient and one warm lamp, so corners stay dark.
      this.sun.intensity = 0.25 + 0.35 * day * (s.weather === "rain" ? 0.6 : 1);
      this.hemi.color.set(0xd8c2a4);
      this.hemi.groundColor.set(0x2a2119);
      this.hemi.intensity = 0.28 + 0.3 * day;
      const lamp = this.roomLanterns[0];
      this.roomLamp.intensity = low ? 0 : 9 + 5 * (1 - day);
      if (lamp) this.roomLamp.position.set(lamp[0], lamp[1] + 0.05, lamp[2]);
      this.scene.environmentIntensity = 0.12;
      bg.set(0x2a2219);
      fog.color.set(0x2a2219);
      fog.density = 0.02;
      this.renderer.toneMappingExposure = 1.12;
      for (const p of this.lamps) p.intensity = 0;
      return;
    }
    this.roomLamp.intensity = 0;
    this.scene.environmentIntensity = 0.55;
    if (s.flags.tunnel) {
      this.scene.environmentIntensity = 0.05;
      this.sun.intensity = 0.05;
      this.hemi.intensity = 0.22;
      const near = new T.Vector3(-1.69, 2.06, s.z > 0 ? 6.4 : -6.4);
      this.lamps[0].position.copy(near);
      this.lamps[0].intensity = low ? 0 : 10;
      for (const p of this.lamps.slice(1)) p.intensity = 0;
      bg.set(0x16130f);
      fog.color.set(0x16130f);
      fog.density = 0.05;
      return;
    }
    this.sun.intensity = l.sunPower;
    this.hemi.color.set(l.hemiSky);
    this.hemi.groundColor.set(l.hemiGround);
    this.hemi.intensity = l.hemiPower;
    bg.set(l.fog);
    fog.color.set(l.fog);
    fog.density = l.fogDensity;
    const u = this.sky.uniforms;
    u.haze.value.set(l.haze);
    u.zenith.value.set(l.top);
    u.light.value.set(l.glow);
    u.sunDir.value.set(...sky);
    const bump = (c: number, w: number) => Math.exp(-(((m - c) / w) ** 2));
    u.band.value = Math.min(1, 0.95 * bump(1080, 75) + 0.55 * bump(380, 55));
    u.cover.value =
      s.weather === "rain" ? 0.95 : s.weather === "wind" ? 0.55 : 0.2;
    u.night.value = Math.max(0, Math.min(1, (-l.el - 4) / 8));
    this.updateEnvironment(m, s.weather);
    if (this.ground) {
      const g = this.ground.material as T.MeshStandardMaterial,
        wet = s.weather === "rain";
      g.roughness = wet ? 0.36 : 0.74;
      g.metalness = wet ? 0.12 : 0;
      g.color.set(wet ? 0x8e8a82 : 0xc2bdb0);
    }
    // Lanterns: up to four real lights at the lanterns nearest the player.
    const on = !low && l.lamps > 0.05;
    const near = on
      ? this.townLanterns
          .map((p) => ({ p, d: (p[0] - s.x) ** 2 + (p[2] - s.z) ** 2 }))
          .sort((a, b) => a.d - b.d)
          .slice(0, this.quality === 2 ? 4 : 2)
      : [];
    this.lamps.forEach((lamp, i) => {
      const n = near[i];
      lamp.intensity = n ? 26 * l.lamps : 0;
      if (n) lamp.position.set(n.p[0], n.p[1] - 0.1, n.p[2]);
    });
  }
  /** Sky reflections for wet ground and soft sky fill, refreshed every few town minutes. */
  updateEnvironment(m: number, weather: string) {
    if (!this.pmrem || this.quality === 0) {
      this.scene.environment = null;
      return;
    }
    const key = weather + ":" + Math.floor(m / 6);
    if (key === this.envKey) return;
    this.envKey = key;
    const old = this.envTarget;
    this.envTarget = this.pmrem.fromScene(this.envScene, 0, 0.1, 400);
    this.scene.environment = this.envTarget.texture;
    old?.dispose();
  }
  sketch() {
    this.draw(0);
    const c = document.createElement("canvas");
    c.width = 300;
    c.height = 160;
    const ctx = c.getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(this.renderer.domElement, 0, 0, c.width, c.height);
    const frame = ctx.getImageData(0, 0, c.width, c.height),
      p = frame.data,
      lum = new Float32Array(c.width * c.height);
    for (let n = 0; n < lum.length; n++)
      lum[n] = 0.28 * p[n * 4] + 0.55 * p[n * 4 + 1] + 0.17 * p[n * 4 + 2];
    for (let y = 0; y < c.height; y++)
      for (let x = 0; x < c.width; x++) {
        const i = y * c.width + x,
          edge =
            Math.abs(lum[i] - lum[Math.max(0, i - 1)]) +
            Math.abs(lum[i] - lum[Math.max(0, i - c.width)]);
        const ink = Math.min(
          1,
          edge / 65 + (lum[i] < 115 && (x + y) % 6 === 0 ? 0.34 : 0),
        );
        p[i * 4] = 229 - 136 * ink;
        p[i * 4 + 1] = 211 - 135 * ink;
        p[i * 4 + 2] = 170 - 115 * ink;
      }
    ctx.putImageData(frame, 0, 0);
    return c.toDataURL("image/webp", 0.68);
  }
  frameResident(id: number) {
    this.sync();
    const actor = this.actors[id];
    if (!actor?.g.visible) return;
    const s = this.state,
      pos = actor.g.position,
      portrait = this.host.clientWidth < 700,
      close = new T.PerspectiveCamera(
        portrait ? 50 : 42,
        this.camera.aspect,
        0.08,
        280,
      );
    // Frame from where the player stands, so walls never come between.
    let dx = s.x - pos.x,
      dz = s.z - pos.z;
    const len = Math.hypot(dx, dz);
    if (len < 0.2) {
      dx = Math.sin(actor.yaw);
      dz = Math.cos(actor.yaw);
    } else {
      dx /= len;
      dz /= len;
    }
    actor.yaw = Math.atan2(dx, dz);
    actor.g.rotation.y = actor.yaw;
    actor.headYaw = 0;
    actor.headPitch = 0;
    actor.setLod(0);
    actor.face.sharpen();
    this.talkUntil = performance.now() / 1000 + 2.6;
    const mode = actor.stand?.pose === "sit" ? "sit" : "talk";
    actor.settle(this.drive(actor, mode, 0));
    actor.g.updateMatrixWorld(true);
    const head = actor.bones[2].getWorldPosition(new T.Vector3());
    head.y += 0.16 * actor.g.scale.y;
    const dist = portrait ? 1.45 : 1.6;
    close.position.set(
      head.x + dx * dist + dz * 0.16,
      head.y + 0.02,
      head.z + dz * dist - dx * 0.16,
    );
    const side = portrait ? 0 : 0.45;
    close.lookAt(
      head.x - dz * side,
      head.y - (portrait ? 0.34 : 0.12),
      head.z + dx * side,
    );
    close.updateProjectionMatrix();
    this.closeup = { id, cam: close };
    this.renderer.render(this.scene, close);
    if (!this.closeRunning) {
      this.closeRunning = true;
      this.closeLast = performance.now();
      requestAnimationFrame(this.closeTick);
    }
  }
  /** Keep the dialogue close-up alive: blinking, mouth and small gestures. */
  private closeTick = (now: number) => {
    const c = this.closeup;
    if (
      !c ||
      this.disposing ||
      !this.renderer.domElement.isConnected ||
      !document.querySelector(".conversation")
    ) {
      this.closeRunning = false;
      return;
    }
    const dt = (now - this.closeLast) / 1000;
    if (dt >= 1 / 24) {
      this.closeLast = now;
      const a = this.actors[c.id],
        speaking = this.isSpeaking(c.id),
        mode = a.stand?.pose === "sit" ? "sit" : speaking ? "talk" : "listen";
      this.clock += Math.min(dt, 0.1);
      const drive = this.drive(a, mode, Math.min(dt, 0.1));
      drive.speaking = speaking;
      const changed = a.faceTick(Math.min(dt, 0.1), speaking, true);
      if (this.motion || changed || speaking) {
        a.animate(drive);
        this.renderer.render(this.scene, c.cam);
      }
    }
    requestAnimationFrame(this.closeTick);
  };
  dispose() {
    this.disposing = true;
    this.ro?.disconnect();
    this.windowView.dispose();
    this.windowMaterial.dispose();
    const geos = new Set<T.BufferGeometry>(),
      mats = new Set<T.Material>(),
      textures = new Set<T.Texture>();
    this.scene.traverse((o) => {
      if (o instanceof T.Mesh || o instanceof T.LineSegments) {
        geos.add(o.geometry);
        for (const mat of Array.isArray(o.material)
          ? o.material
          : [o.material]) {
          mats.add(mat);
          for (const value of Object.values(mat))
            if (value instanceof T.Texture) textures.add(value);
        }
      }
    });
    for (const g of geos) g.dispose();
    for (const m of mats) m.dispose();
    for (const t of textures) t.dispose();
    this.sun.shadow.map?.dispose();
    this.envTarget?.dispose();
    this.pmrem?.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
  nearest() {
    let best = "market",
      dist = Infinity;
    for (const p of town) {
      const q = doorPoint(
          p as { id: string; x: number; z: number; door?: number },
          1,
        ),
        d = Math.hypot(this.state.x - q.x, this.state.z - q.z);
      if (d < dist) {
        dist = d;
        best = p.id;
      }
    }
    return best;
  }
  doorRange() {
    const p = sites.find((x) => x.id === this.state.place);
    if (!p) return false;
    const q = doorPoint(p, 1.2);
    return Math.hypot(this.state.x - q.x, this.state.z - q.z) < 4.6;
  }
}

type Pt = { x: number; z: number };
const CART_PATH: Pt[] = [
    { x: 4.9, z: -5 },
    { x: 2, z: 2 },
    { x: 1.2, z: 14 },
    { x: 0.8, z: 30 },
    { x: -11.6, z: 39 },
  ],
  DOG_BOLT: Pt[] = [
    { x: -4, z: 5.4 },
    { x: -8.5, z: 8.8 },
  ],
  DOG_BACK: Pt[] = [
    { x: -8.5, z: 8.8 },
    { x: -2, z: 2 },
    { x: 4.8, z: -6.5 },
  ];
/** A point `t` (0..1, clamped) along a path, with the heading there. */
function along(pts: Pt[], t: number) {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.z - pts[i].z)),
    total = lens.reduce((a, b) => a + b, 0);
  let d = Math.min(1, Math.max(0, t)) * total,
    i = 0;
  while (i < lens.length - 1 && d > lens[i]) d -= lens[i++];
  const a = pts[i],
    b = pts[i + 1],
    f = lens[i] ? Math.min(1, d / lens[i]) : 0;
  return {
    x: a.x + (b.x - a.x) * f,
    z: a.z + (b.z - a.z) * f,
    yaw: Math.atan2(b.x - a.x, b.z - a.z),
  };
}
