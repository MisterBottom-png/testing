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
import { person } from "./figures.ts";
import { cast, sites, site, town, type Site } from "./content.ts";
import { views } from "./reconstruction.ts";
import { lightAt, sunVector, skyVector, type Weather } from "./light.ts";
import { hour, residentPlace, journey, type State } from "./sim.ts";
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
  actors: ReturnType<typeof person>[] = [];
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
  quality = 1;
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
    this.floorTex = texture("/art/material-3.webp");
    this.mats = {
      plain: new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.91,
        side: T.DoubleSide,
      }),
      roof: new T.MeshStandardMaterial({
        map: texture("/art/material-2.webp"),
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
      map: texture("/art/material-1.webp"),
      vertexColors: true,
      roughness: 0.87,
    });
    this.mats.plaster = new T.MeshStandardMaterial({
      map: texture("/art/material-0.webp"),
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
      left: -95,
      right: 95,
      top: 98,
      bottom: -99,
      near: 0.5,
      far: 260,
    });
    this.sun.shadow.normalBias = 0.065;
    this.sun.shadow.bias = -0.00015;
    this.scene.add(this.sun, this.exterior, this.room);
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
    this.actors.forEach((a) => {
      const sh = new T.Mesh(
        new T.PlaneGeometry(1.05, 1.1),
        new T.MeshBasicMaterial({
          map: contactShadow(),
          transparent: true,
          depthWrite: false,
        }),
      );
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.038;
      a.g.add(sh);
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
  resize() {
    const w = this.host.clientWidth || innerWidth,
      h = this.host.clientHeight || innerHeight;
    this.renderer.shadowMap.enabled = this.quality !== 0;
    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, this.quality === 0 ? 0.68 : 1.4),
    );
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
    const k = new Kit(this.mats, true);
    this.exterior.add(k.group);
    buildTown(k, this.exterior, this.floorTex);
    this.townLanterns = k.lanterns.slice();
    let biggest = 0;
    this.exterior.traverse((o) => {
      const g = (o as T.Mesh).geometry as T.PlaneGeometry | undefined;
      if (
        g?.parameters?.width &&
        g.parameters.width * g.parameters.height > biggest
      ) {
        biggest = g.parameters.width * g.parameters.height;
        this.ground = o as T.Mesh;
      }
    });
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
    k.box(1.4, 0.57, -7.2, 3.8, 0.18, 0.7, oak);
    for (const a of [-1, 1])
      k.box(1.4 + a * 1.4, 0.3, -7.2, 0.22, 0.6, 0.6, oak);
    k.cyl(3.9, 0.35, -6.8, 0.51, 0.39, 0.66, 0x815b3b, 12);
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
    this.wheel.position.set(-41.4, 2.6, -7.2);
    this.exterior.add(this.wheel);
    k.done();
  }
  makeRoom(s: Site) {
    if (this.roomAssets) {
      this.room.remove(this.roomAssets);
      this.roomAssets.traverse((o) => {
        if (o instanceof T.Mesh) o.geometry.dispose();
      });
    }
    const k = furnishRoom(s, this.mats);
    this.roomLanterns = k.lanterns.map(([x, y, z]) => [x + s.x, y, z + s.z]);
    const outsideCamera = new T.PerspectiveCamera(67, 1.25, 0.1, 180);
    outsideCamera.position.set(
      s.x,
      2.4,
      s.z - (s.id === "cathedral" ? 10 : 6.7),
    );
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
      new T.PlaneGeometry(2.05, 1.88),
      this.windowMaterial,
    );
    window.position.set(0, 2.4, -4.731);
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
        const loc = sites.find((p) => p.id === s.place)!;
        this.makeRoom(loc);
        if (Math.abs(s.x - loc.x) > 4.4 || Math.abs(s.z - loc.z) > 4.4) {
          s.x = loc.x;
          s.z = loc.z + 3.4;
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
      this.lastResident = actorsKey;
      for (let id = 0; id < cast.length; id++) {
        const p = residentPlace(s, id),
          loc = site(p),
          a = this.actors[id],
          building = sites.find((b) => b.id === p);
        a.g.visible = !s.flags.tunnel && (s.inside ? p === s.place : true);
        if (!a.g.visible) continue;
        const peers = cast.filter((c) => residentPlace(s, c.id) === p),
          j = peers.findIndex((c) => c.id === id);
        if (s.inside)
          a.g.position.set(loc.x - 1.5 + j * 1.3, 0, loc.z - 0.1 - j * 0.5);
        else
          a.g.position.set(
            loc.x + (building ? building.door * 6.6 : 2.5) + j * 1.08,
            0,
            loc.z + (building ? 2.7 : -4.8) - j * 0.7,
          );
        a.g.rotation.y = building ? building.door * 1.1 : 2.6;
        if (
          !s.inside &&
          p === "market" &&
          id === 19 &&
          hour(s) >= 1047 &&
          hour(s) < 1095
        ) {
          a.g.position.set(
            s.flags.room ? 2.45 : 4.85,
            0.29,
            s.flags.room ? -7.15 : -5,
          );
          a.g.rotation.y = -0.2;
        }
        if (!s.inside && p === "market" && id === 20) {
          a.g.position.set(-6.3, 0, -10.65);
          a.g.rotation.y = 1.4;
        }
        if (!s.inside && p === "market" && id === 5)
          a.g.position.set(4.5, 0, -4.3);
      }
    }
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
    this.cart.position.set(h >= 1095 ? -11.6 : 4.9, 0, h >= 1095 ? 39 : -5);
    this.cart.rotation.y = h >= 1095 ? 0.6 : 0.18;
    this.awning.rotation.x =
      rain && h >= 1059 && h < 1095 && !s.flags.pole ? 0.12 : 0;
    this.dog.position.set(h >= 1059 ? 4.8 : -4, 0, h >= 1059 ? -6.5 : 5.4);
    this.dog.rotation.y = h >= 1059 ? -0.8 : 1;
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
      const l = Math.max(1, Math.hypot(mx, mz)),
        d = (dt * 2.05) / l,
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
    this.actors.forEach((a, i) => {
      if (!a.g.visible) return;
      const walking = !s.inside ? journey(s, i) : null;
      if (walking) {
        a.g.position.set(walking.x, 0, walking.z);
        a.g.rotation.y = walking.yaw;
        if (this.motion) {
          a.limbs[1].rotation.x = 0.47 * Math.sin(t * 90 + i);
          a.limbs[3].rotation.x = -a.limbs[1].rotation.x;
        }
      } else {
        a.limbs[1].rotation.x = 0;
        a.limbs[3].rotation.x = 0;
      }
      const close = a.g.position.distanceTo(this.camera.position) < 4;
      if (close)
        a.g.rotation.y = Math.atan2(s.x - a.g.position.x, s.z - a.g.position.z);
      if (this.motion)
        a.limbs[0].rotation.x = -0.42 + 0.32 * Math.sin(t * 5 + i);
      if (this.motion)
        a.limbs[2].rotation.z = 0.15 + 0.11 * Math.cos(t * 2 + i);
    });
    this.applyLight();
    this.renderer.render(this.scene, this.camera);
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
    this.sun.position.set(v[0] * 110, v[1] * 110, v[2] * 110);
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
          .slice(0, 4)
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
    const close = this.camera.clone(),
      pos = actor.g.position,
      portrait = this.host.clientWidth < 700,
      scale = actor.g.scale.y;
    close.fov = portrait ? 54 : 49;
    close.aspect = this.camera.aspect;
    close.position.set(
      pos.x + 0.26,
      1.57 * scale,
      pos.z + (portrait ? 2.16 : 2.43),
    );
    actor.g.rotation.y = Math.atan2(
      close.position.x - pos.x,
      close.position.z - pos.z,
    );
    close.lookAt(
      pos.x + (portrait ? 0 : 0.65),
      pos.y + (portrait ? 1.13 : 1.41) * scale,
      pos.z,
    );
    close.updateProjectionMatrix();
    this.renderer.render(this.scene, close);
  }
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
      const x = p.x + ("door" in p ? (p.door as number) * 5.5 : 0),
        d = Math.hypot(this.state.x - x, this.state.z - p.z);
      if (d < dist) {
        dist = d;
        best = p.id;
      }
    }
    return best;
  }
  doorRange() {
    const p = sites.find((x) => x.id === this.state.place);
    return (
      !!p &&
      Math.hypot(this.state.x - (p.x + p.door * 5.7), this.state.z - p.z) < 4.6
    );
  }
}
