/**
 * Light by town clock. Pure data and maths (no three.js), so tests can use it.
 * Each row is a key moment of the day; the world blends the two nearest rows
 * every frame, so there is never a jump at an hour change.
 */
export type LightRow = {
  /** Minute of the day. */
  t: number;
  /** Sun (or moon) azimuth in degrees, 0 = north (-z), 90 = east (+x). */
  az: number;
  /** Elevation in degrees. Negative means the sun is below the horizon. */
  el: number;
  sun: number;
  sunPower: number;
  /** Sky near the horizon, sky overhead, glow on the sun side of the horizon. */
  haze: number;
  top: number;
  glow: number;
  fog: number;
  fogDensity: number;
  hemiSky: number;
  hemiGround: number;
  hemiPower: number;
  exposure: number;
  /** 0 = lanterns dark, 1 = full lantern and window light. */
  lamps: number;
};
const row = (
  t: number,
  az: number,
  el: number,
  sun: number,
  sunPower: number,
  haze: number,
  top: number,
  glow: number,
  fog: number,
  fogDensity: number,
  hemiSky: number,
  hemiGround: number,
  hemiPower: number,
  exposure: number,
  lamps: number,
): LightRow => ({
  t,
  az,
  el,
  sun,
  sunPower,
  haze,
  top,
  glow,
  fog,
  fogDensity,
  hemiSky,
  hemiGround,
  hemiPower,
  exposure,
  lamps,
});
// prettier-ignore
export const lightTable: LightRow[] = [
  //   time  az   el   sun colour sun  haze      top       glow      fog       fogD    hemi sky  hemi gnd  hemi exp   lamps
  row(   0, 150,  26, 0x9fb4d6, 0.42, 0x2a3a4b, 0x0f1a28, 0x33455a, 0x1d2a36, 0.0140, 0x7a8fb3, 0x2a3036, 1.25, 1.10, 1.0),
  row( 300, 200,  18, 0x9fb4d6, 0.38, 0x2c3c4c, 0x111c2a, 0x3a4a5c, 0x1f2c38, 0.0140, 0x7a8fb3, 0x2a3036, 1.2, 1.10, 1.0),
  row( 360,  95,   2, 0xf2a67a, 0.75, 0xc79a86, 0x51677f, 0xf3b08a, 0x8d8a8c, 0.0125, 0x9aa7b8, 0x463d36, 0.85, 1.10, 0.5),
  row( 480, 120,  14, 0xffd2a0, 1.70, 0xd6bea0, 0x7f9fb6, 0xffd9ae, 0xbfae98, 0.0095, 0xffe3c4, 0x6b6f66, 1.45, 1.12, 0.0),
  row( 720, 182,  30, 0xfff0d6, 2.45, 0xd9cdb5, 0x7fa7c3, 0xfff1d8, 0xc9c0ad, 0.0070, 0xfff0dc, 0x7b8072, 1.70, 1.08, 0.0),
  row( 960, 235,  15, 0xffd9a3, 2.15, 0xdcc19a, 0x86a3b4, 0xffd59c, 0xc8b292, 0.0080, 0xffe4bd, 0x766f5e, 1.55, 1.12, 0.0),
  row(1050, 255,   5, 0xffad62, 1.75, 0xe3ad84, 0x7d93a4, 0xffb070, 0xc79e80, 0.0092, 0xffd2a6, 0x6d5f50, 1.30, 1.16, 0.25),
  row(1125, 268,  -2, 0xf08a5a, 0.55, 0xc88a78, 0x4c5e78, 0xf29a6a, 0x8f7a78, 0.0115, 0xc9a7a0, 0x3e3836, 0.95, 1.18, 0.75),
  row(1170, 280,  -9, 0x8f9fc8, 0.4, 0x55688a, 0x263a5a, 0x8a7590, 0x3e4b62, 0.0130, 0x7f93ba, 0x2d3138, 1.2, 1.15, 1.0),
  row(1320, 140,  24, 0x9fb4d6, 0.42, 0x2a3a4b, 0x0f1a28, 0x33455a, 0x1d2a36, 0.0140, 0x7a8fb3, 0x2a3036, 1.25, 1.10, 1.0),
  row(1440, 150,  26, 0x9fb4d6, 0.42, 0x2a3a4b, 0x0f1a28, 0x33455a, 0x1d2a36, 0.0140, 0x7a8fb3, 0x2a3036, 1.25, 1.10, 1.0),
];
export function mixColour(a: number, b: number, f: number) {
  const ch = (c: number, s: number) => (c >> s) & 255,
    m = (s: number) => Math.round(ch(a, s) + (ch(b, s) - ch(a, s)) * f);
  return (m(16) << 16) | (m(8) << 8) | m(0);
}
const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
/** Smallest-angle blend between two azimuths in degrees. */
function lerpAngle(a: number, b: number, f: number) {
  let d = ((b - a + 540) % 360) - 180;
  return a + d * f;
}
export type Weather = "rain" | "wind" | "dry";
/** The light for a minute of the day and the weather, blended from the table. */
export function lightAt(minute: number, weather: Weather): LightRow {
  const m = ((minute % 1440) + 1440) % 1440;
  let i = 0;
  while (i < lightTable.length - 2 && lightTable[i + 1].t <= m) i++;
  const a = lightTable[i],
    b = lightTable[i + 1],
    raw = (m - a.t) / (b.t - a.t),
    f = raw * raw * (3 - 2 * raw);
  const out = { t: m } as LightRow;
  for (const k of Object.keys(a) as (keyof LightRow)[]) {
    if (k === "t") continue;
    if (k === "az") out.az = lerpAngle(a.az, b.az, f);
    else if (
      ["sun", "haze", "top", "glow", "fog", "hemiSky", "hemiGround"].includes(k)
    )
      out[k] = mixColour(a[k], b[k], f);
    else out[k] = lerp(a[k], b[k], f);
  }
  return weatherise(out, weather);
}
const rainGrey = 0x8d979c,
  rainTop = 0x5f6c74;
function weatherise(l: LightRow, weather: Weather): LightRow {
  if (weather === "rain") {
    const day = Math.max(0, Math.min(1, (l.el + 4) / 12));
    return {
      ...l,
      sunPower: l.sunPower * 0.45,
      sun: mixColour(l.sun, 0xc8d2dc, 0.35),
      haze: mixColour(l.haze, rainGrey, 0.4 * day),
      top: mixColour(l.top, rainTop, 0.55 * day),
      fog: mixColour(l.fog, rainGrey, 0.45 * day),
      fogDensity: l.fogDensity * 1.45,
      hemiSky: mixColour(l.hemiSky, 0xb7c3c9, 0.4),
      hemiPower: l.hemiPower * 0.82,
      exposure: l.exposure * 0.97,
    };
  }
  if (weather === "dry")
    return {
      ...l,
      el: l.el > 0 ? l.el * 0.85 : l.el,
      sunPower: l.sunPower * 1.12,
      fogDensity: l.fogDensity * 0.85,
      exposure: l.exposure * 1.02,
    };
  return { ...l, fogDensity: l.fogDensity * 0.95 };
}
/** Unit vector pointing from the scene toward the light source. */
export function sunVector(l: LightRow): [number, number, number] {
  // Below the horizon the directional light keeps a faint sky-fill angle.
  const el = (Math.max(l.el, 6) * Math.PI) / 180,
    az = (l.az * Math.PI) / 180;
  return [
    Math.sin(az) * Math.cos(el),
    Math.sin(el),
    -Math.cos(az) * Math.cos(el),
  ];
}
/** Direction of the actual sun disc (may be below the horizon), for the sky. */
export function skyVector(l: LightRow): [number, number, number] {
  const el = (l.el * Math.PI) / 180,
    az = (l.az * Math.PI) / 180;
  return [
    Math.sin(az) * Math.cos(el),
    Math.sin(el),
    -Math.cos(az) * Math.cos(el),
  ];
}
