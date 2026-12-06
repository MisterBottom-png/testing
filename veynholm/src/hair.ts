/**
 * Hair for the resident figures, built in code: shaped shells with a ragged
 * lower edge, braids of twisted pieces, coiled buns, fringes and side locks,
 * all mapped to a small painted strand texture (u around the head, v from the
 * roots at 0 to the tips at 1).
 */
import * as T from "three";

const D = Math.PI / 180;
/** Cheap repeatable noise in -1..1 from an angle in degrees and a seed. */
const wave = (deg: number, seed: number) =>
  0.55 * Math.sin(deg * 0.11 * D * 57 + seed) +
  0.3 * Math.sin(deg * 0.27 * D * 57 + seed * 2.3) +
  0.15 * Math.sin(deg * 0.61 * D * 57 + seed * 4.1);

export type ShellSpec = {
  /** Head centre and the head's half sizes. */
  centre: T.Vector3;
  size: T.Vector3;
  /** Lower edge as colatitude in degrees for a longitude (0 = face). */
  edge: (lon: number) => number;
  /** Radius multiplier at a point. */
  radius: (lon: number, colat: number) => number;
  /** Where the shell starts (colatitude in degrees; 0 is the crown). */
  start?: number;
  /** Longitude span [from, to] in degrees; the whole head by default. */
  span?: [number, number];
  lonSeg: number;
  rows: number;
  /** Texture repeats around the head. */
  repeat?: number;
};

/** A hair shell over the head. Rows run from `start` down to the edge. */
export function hairShell(o: ShellSpec) {
  const [l0, l1] = o.span ?? [-180, 180],
    start = o.start ?? 0,
    pos: number[] = [],
    uv: number[] = [],
    idx: number[] = [],
    cols = o.lonSeg + 1,
    rep = o.repeat ?? 4;
  for (let j = 0; j <= o.rows; j++) {
    const t = j / o.rows;
    for (let i = 0; i < cols; i++) {
      const lon = l0 + ((l1 - l0) * i) / o.lonSeg,
        edge = o.edge(lon),
        colat = start + (edge - start) * t,
        r = o.radius(lon, colat),
        th = colat * D,
        ph = lon * D;
      pos.push(
        o.centre.x + Math.sin(th) * Math.sin(ph) * r * o.size.x,
        o.centre.y + Math.cos(th) * r * o.size.y,
        o.centre.z + Math.sin(th) * Math.cos(ph) * r * o.size.z,
      );
      // Roots (v = 0) are always at the crown, so a shell that starts lower
      // down still shows the lower part of the strands.
      uv.push((i / o.lonSeg) * rep * ((l1 - l0) / 360), 1 - colat / edge);
    }
  }
  for (let j = 0; j < o.rows; j++)
    for (let i = 0; i < o.lonSeg; i++) {
      const a = j * cols + i,
        b = a + cols;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Edge and radius rules for each hair style, in head-relative degrees. */
export function styleShape(
  style: string,
  seed: number,
  opts: { fine: boolean; curly: boolean; long: boolean; fringe: boolean; close?: boolean },
) {
  const rag = opts.fine ? 1 : 0.4;
  const edge = (lon: number) => {
    const a = Math.abs(lon),
      // Hairline: high on the forehead, thin over the temples, down at the nape.
      front = opts.fringe ? 66 : style === "short" || style === "crop" ? 54 : 58,
      temple = style === "crop" ? 80 : opts.close ? 80 : opts.curly ? 92 : 86,
      nape = style === "crop" ? 104 : style === "short" ? 112 : opts.long ? 128 : opts.close ? 118 : opts.curly ? 114 : 118,
      // Curls and long hair come down over the ears.
      over = opts.close ? 8 : opts.curly ? 12 : opts.long ? 16 : 2;
    let e =
      a < 40
        ? front + (temple - front) * smooth01((a - 18) / 22)
        : a < 100
          ? temple + over * smooth01((a - 60) / 40)
          : temple + over + (nape - temple - over) * smooth01((a - 100) / 60);
    // A ragged lower edge: locks of different lengths.
    e += rag * (a < 30 ? 2 : 5) * wave(lon * 3.1, seed);
    if (opts.curly) e += rag * 5 * Math.abs(Math.sin(lon * 6 * D + seed));
    return e;
  };
  const radius = (lon: number, colat: number) => {
    const back = Math.max(0, -Math.cos(lon * D)),
      side = Math.abs(Math.sin(lon * D)),
      crown = 1 - smooth01((colat - 20) / 70),
      // Fuller at the crown and back, close at the temples.
      base =
        (style === "crop" ? 1.035 : 1.05) +
        0.05 * crown +
        0.075 * back * Math.sin(colat * D) -
        0.025 * side * smooth01((colat - 55) / 30) * (1 - back);
    if (!opts.curly) return base + 0.006 * wave(lon * 5 + colat * 3, seed);
    // Curls: small lumps all over, bigger at the rim.
    const lump =
      Math.abs(Math.sin(lon * 7 * D + seed) * Math.sin(colat * 9 * D + seed * 0.7));
    return base + 0.03 + 0.03 * side + 0.07 * lump * (0.6 + 0.4 * smooth01((colat - 40) / 50)) + 0.02 * smooth01((colat - 60) / 40);
  };
  return { edge, radius };
}

function smooth01(x: number) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}

/** An ellipsoid piece with uv along its long (y) axis. */
function piece(ws: number, hs: number) {
  const g = new T.SphereGeometry(1, ws, hs),
    uv = g.getAttribute("uv");
  // Use the solid middle of the strand texture: no faded tips on a plait.
  for (let i = 0; i < uv.count; i++) uv.setY(i, 0.35 + 0.5 * uv.getY(i));
  return g;
}

/**
 * A braid of twisted, overlapping pieces that narrow towards the end, with a
 * tie and a short tuft. Returns the pieces in order from the root.
 */
export function braidPieces(
  from: T.Vector3,
  to: T.Vector3,
  bend: T.Vector3,
  n: number,
  width: number,
) {
  const out: T.BufferGeometry[] = [],
    q = new T.Quaternion(),
    up = new T.Vector3(0, 1, 0),
    curve = new T.QuadraticBezierCurve3(from, bend, to);
  for (let k = 0; k < n; k++) {
    const t = (k + 0.5) / n,
      p = curve.getPoint(t),
      dir = curve.getTangent(t).normalize(),
      w = width * (1 - 0.45 * t),
      len = (curve.getLength() / n) * 0.78,
      side = k % 2 ? 1 : -1,
      g = piece(5, 4);
    g.scale(w * 0.9, len, w * 0.75);
    // Alternate the tilt so the pieces read as a plait.
    g.rotateZ(side * 0.45);
    q.setFromUnitVectors(up, dir);
    g.applyQuaternion(q);
    const across = new T.Vector3().crossVectors(dir, new T.Vector3(0, 0, 1)).normalize();
    g.translate(p.x + across.x * side * w * 0.25, p.y + across.y * side * w * 0.25, p.z);
    out.push(g);
  }
  // Tie and tuft at the end.
  const end = curve.getPoint(1),
    dir = curve.getTangent(1).normalize();
  q.setFromUnitVectors(up, dir);
  const tie = new T.CylinderGeometry(width * 0.5, width * 0.5, width * 0.5, 6, 1, true);
  tie.applyQuaternion(q);
  tie.translate(end.x, end.y, end.z);
  const tuft = new T.ConeGeometry(width * 0.55, width * 2.2, 6, 1, true);
  tuft.rotateX(Math.PI);
  tuft.applyQuaternion(q);
  tuft.translate(end.x + dir.x * width, end.y + dir.y * width, end.z + dir.z * width);
  const tuv = tuft.getAttribute("uv");
  for (let i = 0; i < tuv.count; i++) tuv.setY(i, 0.1 + 0.6 * tuv.getY(i));
  out.push(tuft);
  return { pieces: out, tie };
}

/** A coiled bun: a twisted ring with a small dome in its middle. */
export function bunGeometry(
  centre: T.Vector3,
  r: number,
  fine: boolean,
  facing: T.Euler,
) {
  const ring = new T.TorusGeometry(r, r * 0.55, fine ? 5 : 3, fine ? 11 : 6);
  // Strands run along the coil: swap the torus uv so v follows the ring.
  const uv = ring.getAttribute("uv");
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), 0.2 + 0.6 * uv.getX(i));
  // A slight twist makes it read as a coil rather than a ring.
  const p = ring.getAttribute("position"),
    v = new T.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const a = Math.atan2(v.y, v.x);
    p.setZ(i, v.z + r * 0.18 * Math.sin(a * 2));
  }
  ring.computeVertexNormals();
  const dome = new T.SphereGeometry(r * 0.7, fine ? 6 : 4, 3, 0, Math.PI * 2, 0, Math.PI / 2),
    duv = dome.getAttribute("uv");
  for (let i = 0; i < duv.count; i++) duv.setY(i, 0.3 + 0.5 * duv.getY(i));
  dome.rotateX(Math.PI / 2);
  const m = new T.Matrix4().compose(centre, new T.Quaternion().setFromEuler(facing), new T.Vector3(1, 1, 1));
  ring.applyMatrix4(m);
  dome.applyMatrix4(m);
  return [ring, dome];
}

/** Locks hanging in front of the ears, from the temple down to the jaw. */
export function sideLock(
  centre: T.Vector3,
  size: T.Vector3,
  side: number,
  length: number,
  fine: boolean,
) {
  const pos: number[] = [],
    uv: number[] = [],
    idx: number[] = [],
    across = fine ? 4 : 2,
    down = fine ? 3 : 1;
  for (let j = 0; j <= down; j++) {
    const t = j / down;
    for (let i = 0; i <= across; i++) {
      const s = i / across,
        lon = side * (62 + 34 * s),
        colat = 70 + t * length,
        r = 1.07 + 0.03 * Math.sin(s * Math.PI) - 0.02 * t,
        th = colat * D,
        ph = lon * D;
      pos.push(
        centre.x + Math.sin(th) * Math.sin(ph) * r * size.x,
        centre.y + Math.cos(th) * r * size.y,
        centre.z + Math.sin(th) * Math.cos(ph) * r * size.z,
      );
      uv.push(s, 0.75 - 0.75 * t);
    }
  }
  for (let j = 0; j < down; j++)
    for (let i = 0; i < across; i++) {
      const a = j * (across + 1) + i,
        b = a + across + 1;
      if (side > 0) idx.push(a, b, a + 1, a + 1, b, b + 1);
      else idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------- texture

const cache = new Map<string, T.CanvasTexture>();
const rgb = (c: number, k: number, a = 1) => {
  const f = (x: number) => Math.max(0, Math.min(255, Math.round(x * k)));
  return `rgba(${f((c >> 16) & 255)},${f((c >> 8) & 255)},${f(c & 255)},${a})`;
};

/**
 * A small painted hair texture: strand lines, lighter streaks, darker roots
 * and tips' underside, and a soft, ragged edge that fades out at the tips.
 * Browser only (canvas).
 */
export function hairTexture(colour: number, curly: boolean, seed: number) {
  const key = colour + ":" + curly + ":" + (seed % 5);
  const hit = cache.get(key);
  if (hit) return hit;
  const W = 128,
    H = 128,
    cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const c = cv.getContext("2d")!;
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const grey = ((colour >> 16) & 255) > 180 && ((colour >> 8) & 255) > 170;
  // Solid base down to where the tips begin, darker at the roots.
  const base = c.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, rgb(colour, 0.7));
  base.addColorStop(0.2, rgb(colour, 0.92));
  base.addColorStop(0.7, rgb(colour, 0.9));
  base.addColorStop(0.84, rgb(colour, 0.78));
  base.addColorStop(0.86, rgb(colour, 0.78, 0));
  c.fillStyle = base;
  c.fillRect(0, 0, W, H);
  c.lineCap = "round";
  if (!curly) {
    // Strands from root to tip, each its own length, so the edge is ragged.
    for (let k = 0; k < 260; k++) {
      const x = rnd() * W,
        len = H * (0.84 + 0.15 * rnd()),
        streak = 0.5 + 0.5 * Math.sin((x / W) * Math.PI * 6 + seed),
        tone = 0.78 + 0.22 * rnd() + (grey ? 0.12 : 0.28) * streak * rnd(),
        sway = (rnd() - 0.5) * 6;
      c.strokeStyle = rgb(colour, tone, 0.55 + 0.35 * rnd());
      c.lineWidth = 0.8 + 1.4 * rnd();
      c.beginPath();
      c.moveTo(x, 0);
      c.quadraticCurveTo(x + sway, len * 0.5, x + sway * 0.4, len);
      c.stroke();
      // Wrap so the texture repeats around the head without a seam.
      if (x < 4 || x > W - 4) {
        const dx = x < 4 ? W : -W;
        c.beginPath();
        c.moveTo(x + dx, 0);
        c.quadraticCurveTo(x + dx + sway, len * 0.5, x + dx + sway * 0.4, len);
        c.stroke();
      }
    }
  } else {
    // Curls: small loops in light and dark, round lumps along the edge.
    for (let k = 0; k < 340; k++) {
      const x = rnd() * W,
        y = rnd() * H * 0.9,
        r = 2 + 3.5 * rnd(),
        tone = 0.7 + 0.5 * rnd();
      c.strokeStyle = rgb(colour, tone, 0.75);
      c.lineWidth = 1 + 1.2 * rnd();
      c.beginPath();
      c.arc(x, y, r, rnd() * 6, rnd() * 6 + 3.6);
      c.stroke();
    }
    for (let x = 0; x < W; x += 7) {
      c.fillStyle = rgb(colour, 0.85 + 0.2 * rnd());
      c.beginPath();
      c.arc(x + 3, H * (0.84 + 0.06 * rnd()), 3.5 + 2 * rnd(), 0, Math.PI * 2);
      c.fill();
    }
  }
  const tex = new T.CanvasTexture(cv);
  tex.wrapS = T.RepeatWrapping;
  tex.wrapT = T.ClampToEdgeWrapping;
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  cache.set(key, tex);
  return tex;
}

/** Long hair hanging down the back from the shell's lower edge to the shoulders. */
export function hairCurtain(
  centre: T.Vector3,
  size: T.Vector3,
  edge: (lon: number) => number,
  fine: boolean,
) {
  const pos: number[] = [],
    uv: number[] = [],
    idx: number[] = [],
    lonSeg = fine ? 8 : 4,
    rows = fine ? 3 : 1,
    cols = lonSeg + 1;
  for (let j = 0; j <= rows; j++) {
    const t = j / rows;
    for (let i = 0; i < cols; i++) {
      const lon = 105 + (150 * i) / lonSeg,
        ph = lon * D,
        th = (edge(lon) - 10) * D,
        r = 1.1,
        x0 = Math.sin(th) * Math.sin(ph) * r * size.x,
        y0 = Math.cos(th) * r * size.y,
        z0 = Math.sin(th) * Math.cos(ph) * r * size.z,
        // Falls straight down and a little outwards over the shoulders.
        spread = 1 + 0.35 * t,
        ragged = j === rows ? 0.025 * Math.sin(lon * 0.9) : 0;
      pos.push(
        centre.x + x0 * spread,
        centre.y + y0 - (0.27 + ragged) * t,
        centre.z + z0 * spread - 0.02 * t,
      );
      uv.push((i / lonSeg) * 1.7, 0.55 - 0.5 * t);
    }
  }
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < lonSeg; i++) {
      const a = j * cols + i,
        b = a + cols;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
