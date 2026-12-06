/**
 * Written days for the townspeople who carry no case schedule (residents 6
 * and up, except the market players and the retired reader). Plain data, no
 * rendering. Each step says where someone goes from a time of day (minutes
 * after midnight) until the next step; before the first step and after a
 * step with `null` they are at home or at work.
 *
 * Times use only the moments listed in `changes` in sim.ts, so every move is
 * walked along the lanes rather than jumped.
 *
 * Rain: market, bridge and churchyard visits are skipped (people stay in),
 * unless a step is marked `wet`, and an evening at the inn starts earlier.
 */
type Step = [from: number, place: string | null, wet?: "wet"];

const BREAD: Step[] = [
  [390, "bakery"],
  [430, null],
];
const NOON_MARKET: Step[] = [
  [680, "market"],
  [710, null],
];

export const routines: Record<number, Step[]> = {
  // Lina, apothecary: buys at noon, an hour at the inn after work.
  6: [...NOON_MARKET, [1155, "inn"], [1215, null]],
  // Helmi, bath attendant: bread at dawn, late supper at the inn.
  7: [...BREAD, [1215, "inn"], [1260, null]],
  // Otto, cooper: bread at dawn, evening at the Black Stag.
  8: [...BREAD, [1155, "inn"], [1260, null]],
  // Maret, baker: at her oven all day; a late cup at the inn.
  9: [[1170, "inn", "wet"], [1260, null]],
  // Els, weaver: noon market, evening at the lamp house.
  10: [...NOON_MARKET, [1215, "house"], [1260, null]],
  // Sander, bread steward: bread at dawn (the hall scene takes his afternoon).
  11: [...BREAD],
  // Karel, copyist: mornings copying at the hall, evening at the inn.
  12: [[480, "hall", "wet"], [660, null], [1155, "inn"], [1215, null]],
  // Vesta, weigher: noon market rounds, evening at the lamp house.
  13: [...NOON_MARKET, [1215, "house"], [1260, null]],
  // Alma, seamstress: bread at dawn, evening prayers on the cathedral steps.
  14: [...BREAD, [1080, "cathedral", "wet"], [1120, null]],
  // Jaan, ferryman: first light at the mill bridge, a late cup at the inn.
  15: [[360, "bridge"], [490, null], [1215, "inn"], [1260, null]],
  // Bert, carpenter: noon market, evening at the inn.
  16: [...NOON_MARKET, [1155, "inn"], [1215, null]],
  // Grete, gatekeeper: bread at dawn, late supper at the inn.
  17: [...BREAD, [1215, "inn"], [1260, null]],
  // Ulla, landlady: keeps the lodgings lane; noon market.
  18: [...NOON_MARKET],
  // Lutz, carter: hauls at the mill all morning, evenings home at the bridge.
  21: [[480, "mill", "wet"], [660, null]],
  // Mari, candle maker: noon market, evening at the lamp house.
  22: [...NOON_MARKET, [1215, "house"], [1260, null]],
  // Nils, ropemaker: mornings at the mill bridge, a late cup at the inn.
  23: [[480, "bridge"], [660, null], [1215, "inn"], [1260, null]],
  // Ada, petition writer: noon market, evening prayers at the cathedral.
  24: [...NOON_MARKET, [1080, "cathedral", "wet"], [1120, null]],
  // Veiko, gravedigger: bread at dawn, a late cup at the inn.
  25: [...BREAD, [1215, "inn"], [1260, null]],
  // Ilse, washerwoman: washing at the bridge at first light.
  26: [[360, "bridge"], [490, null], [1215, "house"], [1260, null]],
  // Rik, apprentice: noon market, an hour at the bridge after work.
  27: [...NOON_MARKET, [1020, "bridge"], [1080, null]],
  // Mina, herb gatherer: the churchyard edge at dawn, evening at the inn.
  28: [[390, "cemetery"], [490, null], [1155, "inn"], [1215, null]],
  // Toivo, bailiff: mornings at the hall, late at the inn.
  29: [[480, "hall", "wet"], [660, null], [1170, "inn"], [1260, null]],
  // Silja, bell founder: noon market, evening at the cathedral.
  30: [...NOON_MARKET, [1080, "cathedral", "wet"], [1120, null]],
};

const DRY_ONLY = new Set(["market", "bridge", "cemetery"]);

/** Where a resident's written day puts them, or null for home. */
export function routinePlace(id: number, h: number, rain: boolean) {
  const steps = routines[id];
  if (!steps) return null;
  let at: string | null = null;
  for (const [from, place, wet] of steps) {
    if (from > h) break;
    at = rain && place && DRY_ONLY.has(place) && !wet ? null : place;
  }
  // In rain the inn fills earlier: anyone bound there later comes at 19:00.
  const inn = steps.find(([, p]) => p === "inn")?.[0];
  if (rain && inn !== undefined && inn <= 1170 && h >= 1140 && h < inn) return "inn";
  return at;
}
