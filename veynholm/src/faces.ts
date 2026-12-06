/**
 * Painted faces. Every resident's face is drawn in code onto a small canvas
 * that wraps the front of the head (longitude -110..110 degrees, colatitude
 * 10..170 degrees). One style for the whole cast; features come from the
 * per-resident table in looks.ts.
 */
import type { Look } from "./looks.ts";

/** Longitude span and colatitude range covered by the face canvas. */
export const FACE_LON = 110;
export const FACE_TOP = 10;
export const FACE_BOTTOM = 170;
export const FACE_W = 256;
export const FACE_H = 192;
/** 0 open, 1 half closed, 2 closed. */
export type Eyes = 0 | 1 | 2;
/** 0 closed, 1 slightly open, 2 open round. */
export type Mouth = 0 | 1 | 2;

const hex = (c: number) => "#" + c.toString(16).padStart(6, "0");
function shade(c: number, k: number) {
  const f = (v: number) =>
    Math.max(
      0,
      Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))),
    );
  return (f((c >> 16) & 255) << 16) | (f((c >> 8) & 255) << 8) | f(c & 255);
}
function rgba(c: number, a: number) {
  return (
    "rgba(" +
    ((c >> 16) & 255) +
    "," +
    ((c >> 8) & 255) +
    "," +
    (c & 255) +
    "," +
    a.toFixed(3) +
    ")"
  );
}
function mixc(a: number, b: number, t: number) {
  const ch = (s: number) =>
    Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
  return (ch(16) << 16) | (ch(8) << 8) | ch(0);
}

export function paintFace(
  ctx: CanvasRenderingContext2D,
  look: Look,
  id: number,
  eyes: Eyes,
  mouth: Mouth,
) {
  const W = ctx.canvas.width,
    H = ctx.canvas.height,
    px = W / (2 * FACE_LON),
    py = H / (FACE_BOTTOM - FACE_TOP),
    X = (lon: number) => (0.5 + lon / (2 * FACE_LON)) * W,
    Y = (colat: number) => ((colat - FACE_TOP) / (FACE_BOTTOM - FACE_TOP)) * H,
    fc0 = look.face,
    fc = { ...fc0, gap: fc0.gap + 5 },
    skin = look.skin,
    old = look.age / 3;
  let seed = 977 + id * 7919;
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const ell = (
    lon: number,
    colat: number,
    rl: number,
    rc: number,
    fill: string,
    rot = 0,
  ) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(X(lon), Y(colat), rl * px, rc * py, rot, 0, Math.PI * 2);
    ctx.fill();
  };
  const soft = (
    lon: number,
    colat: number,
    r: number,
    c: number,
    a: number,
    sy = 1,
  ) => {
    ctx.save();
    ctx.translate(X(lon), Y(colat));
    ctx.scale(1, sy);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * px);
    g.addColorStop(0, rgba(c, a));
    g.addColorStop(1, rgba(c, 0));
    ctx.fillStyle = g;
    ctx.fillRect(-r * px, -r * px, 2 * r * px, 2 * r * px);
    ctx.restore();
  };
  const stroke = (
    pts: [number, number][],
    c: string,
    w: number,
    curve = true,
  ) => {
    ctx.strokeStyle = c;
    ctx.lineWidth = w * px;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(X(pts[0][0]), Y(pts[0][1]));
    if (curve && pts.length === 3)
      ctx.quadraticCurveTo(
        X(pts[1][0]),
        Y(pts[1][1]),
        X(pts[2][0]),
        Y(pts[2][1]),
      );
    else for (const p of pts.slice(1)) ctx.lineTo(X(p[0]), Y(p[1]));
    ctx.stroke();
  };

  // Skin base with soft painterly modelling: warm centre, cooler sides, jaw shadow.
  ctx.fillStyle = hex(skin);
  ctx.fillRect(0, 0, W, H);
  const side = ctx.createLinearGradient(0, 0, W, 0);
  side.addColorStop(0, rgba(shade(skin, -0.35), 0.8));
  side.addColorStop(0.28, rgba(shade(skin, -0.08), 0.25));
  side.addColorStop(0.5, rgba(shade(skin, 0.06), 0.18));
  side.addColorStop(0.72, rgba(shade(skin, -0.1), 0.3));
  side.addColorStop(1, rgba(shade(skin, -0.38), 0.85));
  ctx.fillStyle = side;
  ctx.fillRect(0, 0, W, H);
  const jaw = ctx.createLinearGradient(0, Y(132), 0, Y(170));
  jaw.addColorStop(0, rgba(shade(skin, -0.2), 0));
  jaw.addColorStop(0.55, rgba(shade(skin, -0.25), 0.55));
  jaw.addColorStop(1, rgba(shade(skin, -0.35), 0.9));
  ctx.fillStyle = jaw;
  ctx.fillRect(0, Y(132), W, H - Y(132));
  soft(0, 70, 30, shade(skin, 0.14), 0.35, 0.8);
  // Brush texture: faint warm/cool dabs.
  for (let i = 0; i < 90; i++) {
    const lon = (rnd() - 0.5) * 200,
      colat = 30 + rnd() * 130;
    soft(
      lon,
      colat,
      4 + rnd() * 9,
      rnd() > 0.5 ? shade(skin, 0.12) : mixc(skin, 0xb05a4a, 0.4),
      0.08 + rnd() * 0.06,
    );
  }
  // Cheeks and fullness.
  const rose = mixc(skin, 0xc0504a, 0.55);
  for (const s of [-1, 1]) {
    soft(s * 30, 114, 13 + fc.round * 4, rose, 0.18 + fc.cheeks * 0.45, 0.85);
    if (fc.round > 0.2)
      soft(s * 30, 104, 9, shade(skin, 0.12), 0.25 * fc.round);
  }
  // Under-nose and under-lip shadows, nose side shadow (light from the left).
  soft(0, 110.5, 6, shade(skin, -0.25), 0.3, 0.5);
  stroke(
    [
      [5, 92],
      [6.5, 101],
      [5.5, 107],
    ],
    rgba(shade(skin, -0.28), 0.22),
    2.6,
  );
  stroke(
    [
      [-1, 92],
      [-1.5, 100],
      [0, 105],
    ],
    rgba(shade(skin, 0.2), 0.3),
    2.2,
  );
  ell(-3, 109.2, 1.6, 0.9, rgba(shade(skin, -0.45), 0.45));
  ell(3, 109.2, 1.6, 0.9, rgba(shade(skin, -0.45), 0.5));
  soft(0, 133, 7, shade(skin, -0.25), 0.3, 0.6);
  soft(0, 140, 9, shade(skin, 0.1), 0.25, 0.7);
  // Eye sockets.
  for (const s of [-1, 1])
    soft(
      s * fc.gap,
      89,
      15 * fc.eye,
      shade(skin, -0.25),
      0.4 + old * 0.15,
      0.7,
    );

  // Hair painted on the scalp (geometry adds volume on top of it).
  // The painted hair sits under the 3D hair, so it takes the darker
  // underside tone; where it peeks out it reads as shadow, not a flat patch.
  const hair = look.hair,
    hairC = hex(shade(hair, -0.3)),
    covered = ["hood", "coif", "kerchief"].includes(look.headwear),
    hidden = look.headwear === "hood" || look.headwear === "coif";
  if (hidden) {
    // Hair is under the cloth; only a faint shadow at the temples.
    for (const s of [-1, 1]) soft(s * 60, 66, 14, shade(skin, -0.2), 0.35);
  } else if (look.hairStyle === "bald") {
    ctx.fillStyle = rgba(shade(skin, -0.12), 0.5);
    ctx.fillRect(0, 0, W, Y(40));
    for (const s of [-1, 1]) {
      ctx.fillStyle = hairC;
      ctx.beginPath();
      ctx.moveTo(X(s * 110), Y(70));
      ctx.quadraticCurveTo(X(s * 82), Y(72), X(s * 74), Y(88));
      ctx.quadraticCurveTo(X(s * 72), Y(100), X(s * 80), Y(112));
      ctx.lineTo(X(s * 110), Y(120));
      ctx.fill();
    }
  } else {
    const line = look.hairStyle === "crop" ? 52 : covered ? 62 : 50,
      dip = look.hairStyle === "curly" ? 6 : 2;
    ctx.fillStyle = hairC;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, Y(130));
    ctx.lineTo(X(-92), Y(124));
    ctx.quadraticCurveTo(X(-78), Y(100), X(-74), Y(80));
    ctx.quadraticCurveTo(X(-58), Y(line + 10), X(-30), Y(line + dip));
    ctx.quadraticCurveTo(X(0), Y(line - 4), X(30), Y(line + dip));
    ctx.quadraticCurveTo(X(58), Y(line + 10), X(74), Y(80));
    ctx.quadraticCurveTo(X(78), Y(100), X(92), Y(124));
    ctx.lineTo(W, Y(130));
    ctx.lineTo(W, 0);
    ctx.fill();
    // Strands for a painted feel.
    for (let i = 0; i < 70; i++) {
      const lon = (rnd() - 0.5) * 220,
        colat = FACE_TOP + rnd() * (line - FACE_TOP + 4);
      stroke(
        [
          [lon, colat],
          [lon + (rnd() - 0.5) * 10, colat + 6 + rnd() * 8],
        ],
        rgba(rnd() > 0.5 ? shade(hair, 0.25) : shade(hair, -0.3), 0.5),
        0.9,
        false,
      );
    }
    if (look.hairStyle === "curly")
      for (let i = 0; i < 16; i++) {
        const lon = (rnd() - 0.5) * 120;
        ell(lon, line + 3 + rnd() * 5, 4 + rnd() * 3, 3.5, hairC);
      }
  }
  // Ears' shadow at the sides.
  for (const s of [-1, 1]) soft(s * 84, 98, 8, shade(skin, -0.3), 0.3);

  // Age lines.
  const lineC = rgba(shade(skin, -0.42), 0.18 + fc.lines * 0.35);
  if (fc.lines > 0.3) {
    for (let k = 0; k < 3; k++)
      stroke(
        [
          [-18, 68 + k * 4],
          [0, 66.5 + k * 4 - fc.brow * 2],
          [18, 68 + k * 4],
        ],
        lineC,
        0.7,
      );
  }
  for (const s of [-1, 1]) {
    // Nasolabial folds.
    stroke(
      [
        [s * 11, 106],
        [s * 19, 116],
        [s * (16 + fc.mouth * 4), 128],
      ],
      rgba(shade(skin, -0.35), 0.12 + fc.lines * 0.3 + fc.smile * 0.08),
      1.1,
    );
    if (fc.lines > 0.25) {
      // Crow's feet and under-eye bags.
      for (let k = -1; k <= 1; k++)
        stroke(
          [
            [s * (fc.gap + 11), 90 + k * 2.5],
            [s * (fc.gap + 17), 89 + k * 4],
          ],
          lineC,
          0.55,
          false,
        );
      stroke(
        [
          [s * (fc.gap - 7), 97],
          [s * fc.gap, 100],
          [s * (fc.gap + 7), 97],
        ],
        lineC,
        0.6,
      );
    }
  }

  // Freckles.
  for (let i = 0; i < fc.freckles * 70; i++) {
    const lon = (rnd() - 0.5) * 70,
      colat = 95 + rnd() * 22 - Math.abs(lon) * 0.05;
    ell(lon, colat, 0.55 + rnd() * 0.5, 0.5, rgba(0x8a4a2a, 0.4 + rnd() * 0.3));
  }

  // Beard.
  const beardC = look.hair;
  if (fc.beard === "stubble" || fc.beard === "full") {
    const n = fc.beard === "full" ? 260 : 220;
    for (let i = 0; i < n; i++) {
      const lon = (rnd() - 0.5) * 140,
        colat = 112 + rnd() * 52;
      if (Math.abs(lon) > 70 - (colat - 112) * 0.2) continue;
      if (Math.abs(lon) < 11 && colat > 117 && colat < 128) continue;
      ell(
        lon,
        colat,
        fc.beard === "full" ? 2.4 : 1.3,
        fc.beard === "full" ? 3 : 1.4,
        rgba(beardC, fc.beard === "full" ? 0.55 : 0.2),
      );
    }
  }
  if (fc.beard === "full" || fc.beard === "moustache") {
    ctx.fillStyle = rgba(beardC, 0.92);
    ctx.beginPath();
    ctx.moveTo(X(0), Y(113));
    ctx.quadraticCurveTo(X(-10), Y(112), X(-14 * fc.mouth), Y(124));
    ctx.quadraticCurveTo(X(-8), Y(118), X(0), Y(118.5));
    ctx.quadraticCurveTo(X(8), Y(118), X(14 * fc.mouth), Y(124));
    ctx.quadraticCurveTo(X(10), Y(112), X(0), Y(113));
    ctx.fill();
  }

  // Mouth.
  const mw = 14 * fc.mouth,
    mc = 121.5,
    lip = mixc(skin, 0x9a3c34, 0.45),
    dark = 0x3a1d1a,
    sm = fc.smile * 2.2;
  if (mouth === 0) {
    ctx.fillStyle = rgba(lip, 0.75);
    ctx.beginPath();
    ctx.moveTo(X(-mw), Y(mc - sm));
    ctx.quadraticCurveTo(X(0), Y(mc - 2.2), X(mw), Y(mc - sm));
    ctx.quadraticCurveTo(X(0), Y(mc + 3.6 + sm * 0.3), X(-mw), Y(mc - sm));
    ctx.fill();
    stroke(
      [
        [-mw, mc - sm],
        [0, mc + 0.6 + sm * 0.6],
        [mw, mc - sm],
      ],
      rgba(dark, 0.75),
      0.9,
    );
  } else {
    const open = mouth === 1 ? 2.6 : 5,
      w = mouth === 1 ? mw * 0.9 : mw * 0.62;
    ell(0, mc + open * 0.3, w + 1.2, open + 1.4, rgba(lip, 0.8));
    ell(0, mc + open * 0.3, w, open, hex(dark));
    if (mouth === 1) ell(0, mc - open * 0.35, w * 0.7, open * 0.35, "#d9cbbb");
  }
  soft(0, mc + 5, 4, shade(lip, 0.1), 0.3, 0.6);

  // Eyes.
  const lid = shade(skin, -0.12),
    lash = hex(mixc(look.hair, 0x241a16, 0.6)),
    ew = 10 * fc.eye * (1 - old * 0.1),
    eh = 4.1 * fc.eye * (1 - old * 0.12);
  for (const s of [-1, 1]) {
    const ex = s * fc.gap,
      ey = 90;
    if (eyes === 2) {
      ell(ex, ey, ew + 0.6, eh + 0.6, hex(lid));
      stroke(
        [
          [ex - ew, ey],
          [ex, ey + eh * 0.75],
          [ex + ew, ey],
        ],
        lash,
        1.5,
      );
      continue;
    }
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(X(ex - ew), Y(ey));
    ctx.quadraticCurveTo(X(ex), Y(ey - eh * 1.6), X(ex + ew), Y(ey));
    ctx.quadraticCurveTo(X(ex), Y(ey + eh * 1.3), X(ex - ew), Y(ey));
    ctx.closePath();
    ctx.fillStyle = "#e9e0d2";
    ctx.fill();
    ctx.clip();
    ell(ex + s * 0.4, ey + 0.2, eh * 1.0, eh * 1.1, hex(fc.iris));
    ell(ex + s * 0.4, ey + 0.2, eh * 0.48, eh * 0.52, "#1a1412");
    ell(ex + s * 0.4 - 0.8, ey - 0.9, 0.7, 0.7, "rgba(255,250,240,.85)");
    if (eyes === 1) ell(ex, ey - eh * 1.1, ew + 1, eh * 1.4, hex(lid));
    // Upper lid shadow on the eyeball.
    ctx.fillStyle = "rgba(40,25,20,.25)";
    ctx.fillRect(X(ex - ew), Y(ey - eh * 2), ew * 2 * px, eh * 1.4 * py);
    ctx.restore();
    const top = eyes === 1 ? ey - eh * 0.2 : ey - eh * 1.6;
    stroke(
      [
        [ex - ew - 0.5, ey + 0.3],
        [ex, top],
        [ex + ew + 0.5, ey - 0.2],
      ],
      lash,
      1.8,
    );
    // Upper lid crease.
    stroke(
      [
        [ex - ew * 0.8, ey - eh * 1.2],
        [ex, ey - eh * 2.3],
        [ex + ew * 0.9, ey - eh * 1.3],
      ],
      rgba(shade(skin, -0.4), 0.35),
      0.6,
    );
  }

  // Brows.
  const browC = hex(
    mixc(look.hair, 0x2a2018, look.hair > 0xb00000 ? 0.45 : 0.2),
  );
  for (const s of [-1, 1]) {
    const inner = s * (fc.gap - 10.5),
      outer = s * (fc.gap + 12),
      y = 79;
    stroke(
      [
        [inner, y - fc.brow * 3],
        [s * (fc.gap + 1), y - 2.6 + fc.brow * 0.5],
        [outer, y + 0.6 + fc.brow * 1.5],
      ],
      browC,
      3.2 * fc.browW,
    );
  }
}

/* ------------------------------------------------ Painted face textures */

/**
 * Where a face texture (public/art/faces/face-N.webp, a flat front view from
 * hairline to chin) sits on the face canvas. The image's eyes are expected at
 * EYE_Y of its height and its mouth at MOUTH_Y; the rectangle is placed so
 * those land on the canvas eye line (colatitude 90) and mouth line (121.5).
 */
export const ART = { EYE_Y: 0.36, MOUTH_Y: 0.7, EYE_X: 0.173 };
const artImages = new Map<number, HTMLImageElement | null>();
const artWaiting = new Map<number, (() => void)[]>();
/** The face texture for a resident once loaded, or null. Calls ready() when it arrives. */
export function faceArt(id: number, ready: () => void): HTMLImageElement | null {
  if (typeof Image === "undefined") return null;
  const have = artImages.get(id);
  if (have !== undefined) return have;
  const list = artWaiting.get(id);
  if (list) {
    list.push(ready);
    return null;
  }
  artWaiting.set(id, [ready]);
  const img = new Image();
  img.onload = () => {
    artImages.set(id, img);
    for (const f of artWaiting.get(id) ?? []) f();
    artWaiting.delete(id);
  };
  img.onerror = () => {
    artImages.set(id, null);
    artWaiting.delete(id);
  };
  img.src = "/art/faces/face-" + id + ".webp";
  return null;
}
const masked = new Map<string, HTMLCanvasElement>(),
  topColour = new Map<number, string>(),
  cheekColour = new Map<number, number[]>();
/** Paints the face texture over the centre of the painted face, with soft edges. */
export function paintFaceArt(
  ctx: CanvasRenderingContext2D,
  look: Look,
  img: HTMLImageElement,
  id: number,
  eyes: Eyes,
  mouth: Mouth,
) {
  const W = ctx.canvas.width,
    H = ctx.canvas.height,
    X = (lon: number) => (0.5 + lon / (2 * FACE_LON)) * W,
    Y = (colat: number) => ((colat - FACE_TOP) / (FACE_BOTTOM - FACE_TOP)) * H,
    per = (121.5 - 90) / (ART.MOUTH_Y - ART.EYE_Y),
    top = 90 - ART.EYE_Y * per,
    bottom = top + per,
    // Put the texture's eyes on the painted eye positions (gap + 5 degrees).
    half = (look.face.gap + 5) / (2 * ART.EYE_X),
    x0 = X(-half),
    w = X(half) - x0,
    y0 = Y(top),
    h = Y(bottom) - y0,
    key = id + ":" + W;
  let soft = masked.get(key);
  if (!soft) {
    soft = document.createElement("canvas");
    soft.width = Math.ceil(w);
    soft.height = Math.ceil(h);
    const c = soft.getContext("2d")!;
    c.drawImage(img, 0, 0, soft.width, soft.height);
    // Fade the sides and chin into the painted head; keep the top solid so no
    // painted skin shows between the texture and the hair or headwear.
    c.globalCompositeOperation = "destination-in";
    const sides = c.createLinearGradient(0, 0, soft.width, 0);
    sides.addColorStop(0, "rgba(0,0,0,0)");
    sides.addColorStop(0.12, "rgba(0,0,0,1)");
    sides.addColorStop(0.88, "rgba(0,0,0,1)");
    sides.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = sides;
    c.fillRect(0, 0, soft.width, soft.height);
    const chin = c.createLinearGradient(0, 0, 0, soft.height);
    chin.addColorStop(0.86, "rgba(0,0,0,1)");
    chin.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = chin;
    c.fillRect(0, 0, soft.width, soft.height);
    masked.set(key, soft);
    // The colour along the texture's top edge, to fill the scalp above it.
    const probe = document.createElement("canvas");
    probe.width = probe.height = 1;
    const pc = probe.getContext("2d")!;
    pc.drawImage(img, 0, 0, img.width, img.height * 0.04, 0, 0, 1, 1);
    const [r, gg, bb] = pc.getImageData(0, 0, 1, 1).data;
    topColour.set(id, `rgb(${r},${gg},${bb})`);
    // The cheek colour, to tint the painted head around the texture.
    pc.clearRect(0, 0, 1, 1);
    pc.drawImage(img, img.width * 0.06, img.height * 0.45, img.width * 0.08, img.height * 0.2, 0, 0, 1, 1);
    const [cr, cg, cb] = pc.getImageData(0, 0, 1, 1).data;
    cheekColour.set(id, [cr, cg, cb]);
  }
  // Around the texture the painted skin takes its cheek colour, so its faded
  // edge never leaves a pale ring between the face and the hair.
  const cheek = cheekColour.get(id);
  if (cheek) {
    const cx = x0 + w / 2,
      cy = y0 + h * 0.55,
      rx = w * 0.85,
      ry = h * 0.75;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    const rgb = cheek.join(",");
    g.addColorStop(0, `rgba(${rgb},1)`);
    g.addColorStop(0.62, `rgba(${rgb},0.95)`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx);
    ctx.restore();
  }
  // Where hair shows, the scalp above the texture is hair-coloured and the
  // texture's top edge fades into it, so the 3D hairline meets no hard line.
  const hairShows =
    ["bare", "cap", "hat"].includes(look.headwear) && look.hairStyle !== "bald",
    hairTone = hex(shade(look.hair, -0.12)),
    scalp = hairShows ? hairTone : topColour.get(id);
  if (scalp && y0 > 0) {
    ctx.fillStyle = scalp;
    ctx.fillRect(x0 + w * 0.06, 0, w * 0.88, y0 + 1);
  }
  ctx.drawImage(soft, x0, y0, w, h);
  if (hairShows) {
    const fade = ctx.createLinearGradient(0, y0, 0, y0 + h * 0.13);
    fade.addColorStop(0, hairTone);
    fade.addColorStop(1, hairTone + "00");
    ctx.fillStyle = fade;
    ctx.fillRect(x0 + w * 0.06, y0, w * 0.88, h * 0.13);
  }
  // Blinks and speech on top of the texture, at its eye and mouth lines.
  const px = W / (2 * FACE_LON),
    py = H / (FACE_BOTTOM - FACE_TOP),
    lid = hex(shade(look.skin, -0.1)),
    lash = hex(mixc(look.hair, 0x241a16, 0.6)),
    gap = look.face.gap + 5,
    ew = 10 * look.face.eye,
    eh = 4.4 * look.face.eye;
  if (eyes)
    for (const s of [-1, 1]) {
      const ex = s * gap,
        cover = eyes === 2 ? 1 : 0.55;
      ctx.fillStyle = lid;
      ctx.beginPath();
      ctx.ellipse(X(ex), Y(90 - eh * (1 - cover)), (ew + 1) * px, eh * cover * 1.3 * py, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = lash;
      ctx.lineWidth = 1.5 * px;
      ctx.beginPath();
      ctx.moveTo(X(ex - ew), Y(90 + (eyes === 2 ? 0 : -eh * 0.3)));
      ctx.quadraticCurveTo(X(ex), Y(90 + eh * (eyes === 2 ? 0.7 : 0.1)), X(ex + ew), Y(90 + (eyes === 2 ? 0 : -eh * 0.3)));
      ctx.stroke();
    }
  if (mouth) {
    const open = mouth === 1 ? 2.4 : 4.6,
      mw = 14 * look.face.mouth * (mouth === 1 ? 0.8 : 0.55);
    ctx.fillStyle = "#3a1d1a";
    ctx.beginPath();
    ctx.ellipse(X(0), Y(121.5 + open * 0.35), mw * px, open * py, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
