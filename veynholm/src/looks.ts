/**
 * How each resident looks: clothes, build, headwear, trade prop and face.
 * Plain data (no three.js) so tests and tools can read it.
 * Index = cast id. Colours come from the town palette and its mixes.
 */
export type Garment = "coat" | "tunic" | "dress" | "cloak";
export type Headwear = "hood" | "coif" | "cap" | "hat" | "kerchief" | "bare";
export type HairStyle =
  | "short"
  | "curly"
  | "braid"
  | "bun"
  | "bald"
  | "long"
  | "crop";
export type Prop =
  | "linen"
  | "sack"
  | "ledger"
  | "jug"
  | "lantern"
  | "satchel"
  | "mortar"
  | "bucket"
  | "hoop"
  | "peel"
  | "shuttle"
  | "loaves"
  | "board"
  | "scales"
  | "tape"
  | "pole"
  | "saw"
  | "keys"
  | "broom"
  | "fiddle"
  | "bolt"
  | "whip"
  | "candles"
  | "rope"
  | "scroll"
  | "spade"
  | "laundry"
  | "staves"
  | "herbs"
  | "staff"
  | "bell"
  | "book";
/** One work loop per trade. */
export type Work =
  | "fold"
  | "scoop"
  | "write"
  | "wipe"
  | "lamp"
  | "carry"
  | "grind"
  | "scrub"
  | "hammer"
  | "peel"
  | "weave"
  | "give"
  | "weigh"
  | "sew"
  | "pole"
  | "saw"
  | "keys"
  | "sweep"
  | "fiddle"
  | "show"
  | "whip"
  | "dip"
  | "twist"
  | "dig"
  | "wring"
  | "tap"
  | "read";
export type Face = {
  /** Half distance between eyes, degrees of head longitude (15..21). */
  gap: number;
  /** Eye size multiplier (0.8..1.2). */
  eye: number;
  /** Brow tilt: positive = inner ends raised (worried), negative = stern. */
  brow: number;
  /** Brow thickness multiplier. */
  browW: number;
  /** Age lines 0..1. */
  lines: number;
  /** Freckle amount 0..1. */
  freckles: number;
  beard: "none" | "stubble" | "full" | "moustache";
  /** Rosy cheeks 0..1. */
  cheeks: number;
  /** Mouth width multiplier. */
  mouth: number;
  /** Resting smile -1..1. */
  smile: number;
  /** Iris colour. */
  iris: number;
  /** Rounder, fuller cheeks 0..1. */
  round: number;
};
export type Look = {
  sex: "f" | "m";
  /** 0 young, 1 adult, 2 middle-aged, 3 old. */
  age: 0 | 1 | 2 | 3;
  /** Height and width multipliers. */
  tall: number;
  wide: number;
  /** Forward stoop 0..1. */
  stoop: number;
  skin: number;
  hair: number;
  hairStyle: HairStyle;
  /** Build data only: a fringe over the forehead or locks before the ears. */
  hairFront?: "fringe" | "locks";
  /** Build data only: the braid hangs down the back instead of over the shoulder. */
  braidBack?: boolean;
  headwear: Headwear;
  hat: number;
  garment: Garment;
  /** Garment colour. */
  main: number;
  /** Trim, apron, belt or cloak lining colour. */
  second: number;
  /** Sleeve colour when it differs from the garment (shirt under a pinafore). */
  sleeve?: number;
  /** Sleeves rolled to the elbow. */
  rolled?: boolean;
  /** Skirt colour when it differs from the bodice (dress). */
  skirt?: number;
  /** Apron colour (dress) or none. */
  apron?: number;
  /** Under-garment worn below a cloak. */
  under?: number;
  /** Hose or skirt colour seen below the garment. */
  legs: number;
  /** Under a cloak, a short tunic instead of a long dress. */
  short?: boolean;
  /** Hood is down, gathered round the shoulders. */
  cowl?: boolean;
  /** Dust or flour speckles on the garment. */
  dust?: boolean;
  /** Build data only: a gathered under-skirt showing below the hem. */
  petticoat?: number;
  /** Build data only: puffed, gathered upper sleeves. */
  puff?: boolean;
  /** Build data only: a gathered linen cuff rolled below the elbow. */
  undersleeve?: number;
  /** Build data only: a frilled shift neckline at the collar. */
  neckline?: number;
  /** Build data only: apron strings tied in a bow at the back. */
  bow?: boolean;
  /** Build data only: a drawstring purse hanging at the hip. */
  pouch?: number;
  /** Build data only: head size against the body (1 = standard). */
  headScale?: number;
  /** Build data only: how far a short neck lowers the head (metres). */
  neckDrop?: number;
  /** Build data only: full breeches gathered below the knee. */
  breeches?: boolean;
  /** Build data only: cloth wrapped round the shins (colour). */
  wraps?: number;
  /** Build data only: tall boots with turned-down cuffs. */
  cuffs?: boolean;
  /** Build data only: a cord laced up the bodice front (colour). */
  lacing?: number;
  /** Build data only: a long open cloak reaching down to this height. */
  cloakHem?: number;
  /** Build data only: a warm edging on the cloak's front edges (colour). */
  edging?: number;
  /** Build data only: colour of a hood worn down, if not the cloak's. */
  hoodColour?: number;
  /** Build data only: hem height of a long skirt in metres (default 0.12). */
  hem?: number;
  prop: Prop;
  work: Work;
  face: Face;
  /** Body numbers (see anatomy.ts); defaults come from sex, age and width. */
  body?: Partial<{
    mass: number;
    belly: number;
    bust: number;
    shoulders: number;
    hips: number;
  }>;
};

const mix = (a: number, b: number, t: number) => {
  const ch = (c: number, s: number) => (c >> s) & 255,
    m = (s: number) => Math.round(ch(a, s) * (1 - t) + ch(b, s) * t);
  return (m(16) << 16) | (m(8) << 8) | m(0);
};
/** Town palette (design V1.2) and the cloth mixes used for clothes. */
export const palette = {
  river: 0x173840,
  slate: 0x42706b,
  tile: 0xac452a,
  ochre: 0xe39646,
  flame: 0xf5d294,
};
const earth = 0x5e5246,
  { river, slate, tile, ochre, flame } = palette;
export const cloth = {
  river: mix(river, earth, 0.15),
  ink: mix(river, earth, 0.5),
  charcoal: mix(river, 0x2e2b28, 0.6),
  slate: mix(slate, earth, 0.15),
  sage: mix(slate, flame, 0.33),
  teal: mix(slate, river, 0.45),
  moss: mix(mix(slate, ochre, 0.42), earth, 0.35),
  olive: mix(ochre, river, 0.55),
  tile: mix(tile, earth, 0.12),
  brick: mix(tile, earth, 0.38),
  madder: mix(tile, river, 0.28),
  wine: mix(tile, river, 0.52),
  rust: mix(tile, ochre, 0.38),
  ochre: mix(ochre, earth, 0.22),
  mustard: mix(ochre, earth, 0.42),
  amber: mix(ochre, tile, 0.25),
  flame: mix(flame, ochre, 0.18),
  linen: mix(flame, 0xb9ad98, 0.48),
  oat: mix(flame, slate, 0.28),
  peach: mix(flame, tile, 0.32),
  umber: mix(earth, tile, 0.22),
  dun: mix(earth, flame, 0.38),
  ash: mix(river, flame, 0.42),
  leather: 0x6b4a32,
};
const c = cloth;
const skin = [0xe2b597, 0xd7a383, 0xc68d6b, 0xb57a59, 0xe9c3a3, 0xa66f4e];
const hair = {
  black: 0x2b2521,
  brown: 0x4e3a2b,
  chestnut: 0x6e4429,
  blond: 0xc99a52,
  red: 0xb2532a,
  grey: 0x9a958b,
  white: 0xdcd6cb,
  ashen: 0x7d7468,
};
const eyes = {
  brown: 0x4a3426,
  grey: 0x5d6a6e,
  blue: 0x4f6f86,
  green: 0x5b6b45,
};
const f = (o: Partial<Face>): Face => ({
  gap: 18,
  eye: 1,
  brow: 0,
  browW: 1,
  lines: 0.1,
  freckles: 0,
  beard: "none",
  cheeks: 0.25,
  mouth: 1,
  smile: 0,
  iris: eyes.brown,
  round: 0,
  ...o,
});
type L = Omit<Look, "face"> & { face: Face };
const look = (o: Omit<L, "tall" | "wide" | "stoop"> & Partial<L>): Look => ({
  tall: 1,
  wide: 1,
  stoop: 0,
  ...o,
});

export const looks: Look[] = [
  // 0 Marta, attendant: cream wimple, red-brown laced dress, stern.
  look({
    body: { mass: 0.3 },
    sex: "f",
    age: 2,
    skin: skin[1],
    hair: hair.brown,
    hairStyle: "short",
    headwear: "coif",
    hat: c.linen,
    garment: "dress",
    main: c.brick,
    second: c.linen,
    legs: c.brick,
    prop: "linen",
    work: "fold",
    tall: 1.02,
    face: f({
      gap: 17,
      brow: -0.35,
      browW: 1.1,
      lines: 0.65,
      cheeks: 0.15,
      mouth: 0.9,
      smile: -0.3,
      iris: eyes.grey,
    }),
  }),
  // 1 Eda, mill keeper: dark kerchief, grey braid, cream shirt, dusty pinafore.
  look({
    apron: c.dun,
    body: { mass: 0.7, belly: 0.5 },
    sex: "f",
    age: 2,
    skin: skin[1],
    hair: hair.grey,
    hairStyle: "braid",
    headwear: "kerchief",
    hat: c.charcoal,
    garment: "dress",
    main: c.umber,
    second: c.leather,
    sleeve: c.linen,
    rolled: true,
    legs: c.umber,
    dust: true,
    prop: "sack",
    work: "scoop",
    wide: 1.12,
    face: f({
      gap: 19,
      brow: -0.1,
      browW: 1.2,
      lines: 0.55,
      cheeks: 0.35,
      smile: 0.2,
      round: 0.4,
      iris: eyes.grey,
    }),
  }),
  // 2 Tomas, clerk: curly fair hair, red cowl, ledger.
  look({
    body: { mass: 0 },
    sex: "m",
    age: 0,
    skin: skin[0],
    hair: hair.blond,
    hairStyle: "curly",
    headwear: "bare",
    hat: c.madder,
    // Sheet A1: long charcoal-brown coat over a rust inner panel, a wine-red hood down.
    garment: "coat",
    main: mix(c.umber, c.ash, 0.55),
    second: c.brick,
    hem: 0.28,
    cowl: true,
    legs: c.ink,
    prop: "ledger",
    // Sheet A1: tall boots with turned cuffs.
    cuffs: true,
    work: "write",
    tall: 1.04,
    wide: 0.94,
    face: f({
      gap: 17,
      brow: 0.35,
      lines: 0.05,
      beard: "stubble",
      cheeks: 0.2,
      mouth: 0.9,
      smile: -0.15,
      iris: eyes.blue,
    }),
  }),
  // 3 Anu, innkeeper: ochre kerchief, white curls, rosy round face.
  look({
    skirt: c.teal,
    body: { mass: 1.5, belly: 1, bust: 0.9 },
    sex: "f",
    age: 3,
    skin: skin[4],
    hair: hair.white,
    hairStyle: "curly",
    headwear: "kerchief",
    hat: mix(palette.ochre, 0x7a5a20, 0.48),
    garment: "dress",
    main: c.umber,
    second: c.linen,
    apron: c.linen,
    legs: c.umber,
    prop: "jug",
    work: "wipe",
    // Her sheet: puffed sleeves over rolled linen cuffs, a frilled shift at
    // the neck, an ochre under-skirt below the teal, a bow at the back and a
    // leather purse at the hip.
    rolled: true,
    puff: true,
    undersleeve: c.linen,
    neckline: c.linen,
    petticoat: c.mustard,
    bow: true,
    pouch: cloth.leather,
    // Short and broad, with a big kindly head and the skirt off the ground.
    headScale: 1.13,
    neckDrop: 0.03,
    hem: 0.19,
    tall: 0.9,
    wide: 1.18,
    face: f({
      gap: 19,
      eye: 0.85,
      brow: 0.2,
      lines: 0.6,
      cheeks: 0.85,
      mouth: 1.1,
      smile: 0.8,
      round: 1,
    }),
  }),
  // 4 Ivo, sexton: olive hood up, white beard, stooped, lantern.
  look({
    body: { mass: 0.1 },
    sex: "m",
    age: 3,
    skin: skin[2],
    hair: hair.white,
    hairStyle: "short",
    headwear: "hood",
    hat: c.moss,
    garment: "coat",
    main: c.moss,
    second: c.umber,
    legs: c.umber,
    prop: "lantern",
    work: "lamp",
    tall: 0.98,
    wide: 0.92,
    stoop: 0.6,
    face: f({
      gap: 18,
      eye: 0.9,
      brow: 0.25,
      lines: 0.95,
      beard: "full",
      cheeks: 0.3,
      smile: 0.35,
      iris: eyes.grey,
    }),
  }),
  // 5 Leena, porter: red curls, freckles, teal cloak, satchel.
  look({
    body: { mass: 0.15 },
    sex: "f",
    age: 0,
    skin: skin[4],
    hair: hair.red,
    hairStyle: "curly",
    headwear: "bare",
    hat: c.teal,
    garment: "cloak",
    main: c.teal,
    second: c.leather,
    // Sheet A3: long open cloak with the hood down, mustard front panel, darker skirt.
    under: c.umber,
    skirt: c.ink,
    apron: c.mustard,
    sleeve: c.linen,
    hem: 0.2,
    cloakHem: 0.28,
    cowl: true,
    legs: c.umber,
    prop: "satchel",
    // Sheet A3: rolled linen sleeves, ankle wraps, travel boots.
    rolled: true,
    undersleeve: c.linen,
    wraps: c.oat,
    cuffs: true,
    work: "carry",
    face: f({
      gap: 18,
      brow: 0.1,
      lines: 0,
      freckles: 1,
      cheeks: 0.35,
      smile: 0.7,
      iris: eyes.green,
    }),
  }),
  // 6 Lina, apothecary
  look({
    body: { mass: 0.25 },
    sex: "f",
    age: 1,
    skin: skin[0],
    hair: hair.chestnut,
    hairStyle: "bun",
    headwear: "cap",
    hat: c.linen,
    garment: "dress",
    main: c.sage,
    second: c.leather,
    apron: c.linen,
    legs: c.sage,
    prop: "mortar",
    work: "grind",
    tall: 1.03,
    wide: 0.92,
    face: f({
      gap: 16,
      eye: 1.05,
      brow: 0.05,
      lines: 0.15,
      cheeks: 0.15,
      mouth: 0.85,
      iris: eyes.green,
    }),
  }),
  // 7 Helmi, bath attendant
  look({
    body: { mass: 0.3 },
    sex: "f",
    age: 1,
    skin: skin[2],
    hair: hair.brown,
    hairStyle: "long",
    headwear: "kerchief",
    hat: c.peach,
    garment: "dress",
    main: c.slate,
    second: c.leather,
    apron: c.oat,
    rolled: true,
    legs: c.slate,
    prop: "bucket",
    work: "scrub",
    wide: 1.06,
    face: f({
      gap: 19,
      brow: 0.1,
      lines: 0.2,
      cheeks: 0.55,
      smile: 0.3,
      round: 0.3,
    }),
  }),
  // 8 Otto, cooper
  look({
    body: { mass: 1.1, belly: 0.6, shoulders: 1.18 },
    sex: "m",
    age: 2,
    skin: skin[3],
    hair: hair.brown,
    hairStyle: "short",
    headwear: "cap",
    hat: c.umber,
    garment: "tunic",
    main: c.brick,
    second: c.leather,
    apron: c.leather,
    rolled: true,
    legs: c.umber,
    prop: "hoop",
    // Sheet B1: rolled linen cuffs, full breeches gathered below the knee, calf wraps.
    undersleeve: c.linen,
    breeches: true,
    wraps: c.linen,
    work: "hammer",
    tall: 0.97,
    wide: 1.18,
    face: f({
      gap: 19,
      brow: -0.2,
      browW: 1.4,
      lines: 0.5,
      beard: "moustache",
      cheeks: 0.4,
      mouth: 1.1,
      round: 0.3,
    }),
  }),
  // 9 Maret, baker
  look({
    body: { mass: 0.4 },
    sex: "f",
    age: 1,
    skin: skin[1],
    hair: hair.chestnut,
    hairStyle: "bun",
    headwear: "kerchief",
    hat: c.linen,
    garment: "dress",
    main: c.amber,
    second: c.leather,
    apron: c.linen,
    rolled: true,
    legs: c.amber,
    dust: true,
    prop: "peel",
    work: "peel",
    wide: 1.08,
    face: f({
      gap: 18,
      brow: 0.15,
      lines: 0.2,
      cheeks: 0.6,
      smile: 0.4,
      round: 0.4,
    }),
  }),
  // 10 Els, weaver
  look({
    body: { mass: 0.05 },
    sex: "f",
    age: 0,
    skin: skin[0],
    hair: hair.brown,
    hairStyle: "braid",
    braidBack: true,
    headwear: "kerchief",
    hat: c.linen,
    garment: "dress",
    main: c.river,
    second: c.leather,
    apron: c.sage,
    legs: c.river,
    prop: "shuttle",
    // Sheet B2: laced bodice, frilled neck, rolled cuffs, back bow, purse.
    rolled: true,
    undersleeve: c.linen,
    neckline: c.linen,
    lacing: c.leather,
    bow: true,
    pouch: c.leather,
    work: "weave",
    tall: 0.98,
    wide: 0.9,
    face: f({
      gap: 17,
      eye: 1.1,
      brow: 0.2,
      lines: 0,
      cheeks: 0.3,
      mouth: 0.85,
      iris: eyes.blue,
    }),
  }),
  // 11 Sander, bread steward
  look({
    body: { mass: 0.9, belly: 0.7 },
    sex: "m",
    age: 2,
    skin: skin[2],
    hair: hair.brown,
    hairStyle: "short",
    headwear: "cap",
    hat: c.charcoal,
    garment: "coat",
    main: c.umber,
    second: c.leather,
    legs: c.ink,
    prop: "loaves",
    work: "give",
    tall: 1.04,
    wide: 1.06,
    face: f({ gap: 18, brow: -0.05, lines: 0.4, beard: "full", cheeks: 0.25 }),
  }),
  // 12 Karel, copyist
  look({
    body: { mass: -0.25 },
    sex: "m",
    age: 1,
    skin: skin[4],
    hair: hair.black,
    hairStyle: "short",
    headwear: "cap",
    hat: c.ink,
    garment: "coat",
    main: c.charcoal,
    second: c.ink,
    legs: c.ink,
    prop: "board",
    work: "write",
    tall: 1.05,
    wide: 0.86,
    face: f({
      gap: 16,
      eye: 0.9,
      brow: 0.3,
      lines: 0.2,
      cheeks: 0.1,
      mouth: 0.8,
      smile: 0.1,
      iris: eyes.grey,
    }),
  }),
  // 13 Vesta, weigher
  look({
    body: { mass: 0.5 },
    sex: "f",
    age: 2,
    skin: skin[3],
    hair: hair.black,
    hairStyle: "bun",
    headwear: "coif",
    hat: c.oat,
    garment: "coat",
    main: c.slate,
    second: c.ochre,
    legs: c.ink,
    prop: "scales",
    work: "weigh",
    tall: 1.02,
    face: f({
      gap: 17,
      brow: -0.25,
      lines: 0.4,
      cheeks: 0.2,
      mouth: 0.9,
      smile: -0.1,
    }),
  }),
  // 14 Alma, seamstress
  look({
    body: { mass: 0.35 },
    sex: "f",
    age: 2,
    skin: skin[0],
    hair: hair.ashen,
    hairStyle: "bun",
    headwear: "kerchief",
    hat: c.sage,
    garment: "cloak",
    main: c.wine,
    under: c.teal,
    // Sheet B3: a long wine cloak with warm edging and a folded hood.
    cloakHem: 0.16,
    edging: c.mustard,
    cowl: true,
    second: c.leather,
    apron: c.oat,
    legs: c.wine,
    prop: "tape",
    // Sheet B3: laced bodice, pale sleeves, ochre edge under the skirt.
    sleeve: c.linen,
    neckline: c.linen,
    lacing: c.leather,
    petticoat: c.mustard,
    work: "sew",
    tall: 0.96,
    wide: 0.95,
    face: f({
      gap: 17,
      eye: 0.95,
      brow: 0.3,
      lines: 0.5,
      cheeks: 0.3,
      smile: 0.15,
      iris: eyes.blue,
    }),
  }),
  // 15 Jaan, ferryman
  look({
    body: { mass: 0.7, shoulders: 1.12 },
    sex: "m",
    age: 2,
    skin: skin[3],
    hair: hair.ashen,
    hairStyle: "long",
    headwear: "cap",
    hat: c.ink,
    garment: "tunic",
    main: c.river,
    second: c.leather,
    legs: c.umber,
    rolled: true,
    prop: "pole",
    work: "pole",
    tall: 1.06,
    wide: 1.05,
    face: f({
      gap: 19,
      brow: -0.1,
      browW: 1.3,
      lines: 0.6,
      beard: "full",
      cheeks: 0.45,
    }),
  }),
  // 16 Bert, carpenter
  look({
    body: { mass: 0.9, shoulders: 1.16, belly: 0.4 },
    sex: "m",
    age: 1,
    skin: skin[2],
    hair: hair.chestnut,
    hairStyle: "crop",
    headwear: "bare",
    hat: c.ochre,
    garment: "tunic",
    main: c.ochre,
    second: c.leather,
    apron: c.leather,
    rolled: true,
    legs: c.umber,
    prop: "saw",
    work: "saw",
    tall: 1.03,
    wide: 1.1,
    face: f({
      gap: 18,
      brow: 0,
      browW: 1.2,
      lines: 0.15,
      beard: "stubble",
      cheeks: 0.3,
    }),
  }),
  // 17 Grete, gatekeeper
  look({
    body: { mass: 0.25 },
    sex: "f",
    age: 2,
    skin: skin[1],
    hair: hair.grey,
    hairStyle: "short",
    headwear: "hood",
    hat: c.river,
    garment: "cloak",
    main: c.river,
    second: c.ochre,
    under: c.slate,
    legs: c.ink,
    prop: "keys",
    work: "keys",
    tall: 1.04,
    face: f({
      gap: 18,
      brow: -0.3,
      lines: 0.45,
      cheeks: 0.35,
      smile: -0.1,
      iris: eyes.grey,
    }),
  }),
  // 18 Ulla, landlady
  look({
    body: { mass: 0.6, belly: 0.4 },
    sex: "f",
    age: 3,
    skin: skin[4],
    hair: hair.white,
    hairStyle: "bun",
    headwear: "cap",
    hat: c.linen,
    garment: "dress",
    main: c.madder,
    second: c.leather,
    apron: c.oat,
    legs: c.madder,
    prop: "broom",
    work: "sweep",
    tall: 0.94,
    face: f({
      gap: 17,
      eye: 0.85,
      brow: -0.2,
      lines: 0.85,
      cheeks: 0.4,
      mouth: 0.8,
      smile: -0.2,
    }),
  }),
  // 19 Pärt, fiddler
  look({
    body: { mass: 0.15 },
    sex: "m",
    age: 1,
    skin: skin[1],
    hair: hair.chestnut,
    hairStyle: "long",
    headwear: "cap",
    hat: c.tile,
    garment: "tunic",
    main: c.peach,
    second: c.tile,
    legs: c.umber,
    prop: "fiddle",
    work: "fiddle",
    wide: 0.92,
    face: f({
      gap: 18,
      brow: 0.3,
      lines: 0.15,
      beard: "moustache",
      cheeks: 0.35,
      smile: 0.5,
    }),
  }),
  // 20 Runa, linen seller
  look({
    body: { mass: 0.25 },
    sex: "f",
    age: 1,
    skin: skin[2],
    hair: hair.brown,
    hairStyle: "curly",
    headwear: "kerchief",
    hat: c.tile,
    garment: "dress",
    main: c.oat,
    second: c.leather,
    apron: c.teal,
    legs: c.oat,
    prop: "bolt",
    // Sheet C1: full blouse sleeves, ochre under-skirt, back bow, purse.
    puff: true,
    rolled: true,
    undersleeve: c.linen,
    petticoat: c.mustard,
    bow: true,
    pouch: c.leather,
    work: "show",
    face: f({
      gap: 18,
      eye: 1.05,
      brow: 0.1,
      lines: 0.1,
      cheeks: 0.45,
      smile: 0.4,
    }),
  }),
  // 21 Lutz, carter
  look({
    body: { mass: 1.2, belly: 0.9 },
    sex: "m",
    age: 2,
    skin: skin[3],
    hair: hair.brown,
    hairStyle: "short",
    headwear: "cap",
    hat: c.tile,
    garment: "coat",
    main: c.umber,
    second: c.mustard,
    legs: c.ink,
    prop: "whip",
    work: "whip",
    wide: 1.08,
    face: f({
      gap: 19,
      brow: -0.15,
      lines: 0.45,
      beard: "stubble",
      cheeks: 0.5,
    }),
  }),
  // 22 Mari, candle maker
  look({
    body: { mass: 0.35 },
    sex: "f",
    age: 1,
    skin: skin[1],
    hair: hair.black,
    hairStyle: "bun",
    headwear: "kerchief",
    hat: c.flame,
    garment: "dress",
    main: c.rust,
    second: c.leather,
    apron: c.flame,
    legs: c.rust,
    prop: "candles",
    work: "dip",
    tall: 0.99,
    face: f({
      gap: 17,
      eye: 1.05,
      brow: 0.05,
      lines: 0.15,
      cheeks: 0.4,
      smile: 0.25,
    }),
  }),
  // 23 Nils, ropemaker
  look({
    body: { mass: 0.25 },
    sex: "m",
    age: 0,
    skin: skin[0],
    hair: hair.brown,
    hairStyle: "curly",
    headwear: "bare",
    hat: c.sage,
    garment: "tunic",
    main: c.sage,
    second: c.leather,
    legs: c.umber,
    prop: "rope",
    // Sheet C2: laced neck, rolled cuffs, breeches, pale wraps, boots, belt purse.
    rolled: true,
    undersleeve: c.linen,
    lacing: c.leather,
    breeches: true,
    wraps: c.linen,
    cuffs: true,
    pouch: c.leather,
    work: "twist",
    tall: 1.05,
    wide: 0.95,
    face: f({
      gap: 18,
      brow: 0.15,
      lines: 0,
      cheeks: 0.35,
      smile: 0.2,
      iris: eyes.blue,
    }),
  }),
  // 24 Ada, petition writer
  look({
    body: { mass: 0.35 },
    sex: "f",
    age: 2,
    skin: skin[0],
    hair: hair.chestnut,
    hairStyle: "bun",
    headwear: "cap",
    hat: c.charcoal,
    garment: "coat",
    main: c.river,
    second: c.flame,
    legs: c.ink,
    prop: "scroll",
    work: "write",
    tall: 0.98,
    wide: 0.95,
    face: f({ gap: 17, brow: 0.25, lines: 0.35, cheeks: 0.25, mouth: 0.9 }),
  }),
  // 25 Veiko, gravedigger
  look({
    body: { mass: 0.5 },
    sex: "m",
    age: 2,
    skin: skin[2],
    hair: hair.black,
    hairStyle: "short",
    headwear: "hood",
    hat: c.charcoal,
    garment: "tunic",
    main: c.ink,
    second: c.leather,
    legs: c.umber,
    rolled: true,
    prop: "spade",
    work: "dig",
    tall: 1.07,
    wide: 1.08,
    face: f({
      gap: 18,
      brow: -0.25,
      browW: 1.3,
      lines: 0.5,
      beard: "stubble",
      cheeks: 0.2,
      smile: -0.2,
    }),
  }),
  // 26 Ilse, washerwoman
  look({
    body: { mass: 0.7, belly: 0.4 },
    sex: "f",
    age: 1,
    skin: skin[3],
    hair: hair.chestnut,
    hairStyle: "long",
    headwear: "kerchief",
    hat: c.slate,
    garment: "dress",
    main: c.oat,
    second: c.leather,
    apron: c.ash,
    rolled: true,
    legs: c.oat,
    prop: "laundry",
    work: "wring",
    wide: 1.03,
    face: f({ gap: 19, brow: 0, lines: 0.2, cheeks: 0.55, smile: 0.3 }),
  }),
  // 27 Rik, apprentice
  look({
    body: { mass: -0.2 },
    sex: "m",
    age: 0,
    skin: skin[1],
    hair: hair.red,
    hairStyle: "short",
    headwear: "cap",
    hat: c.rust,
    garment: "tunic",
    main: c.mustard,
    second: c.leather,
    legs: c.umber,
    prop: "staves",
    work: "carry",
    tall: 0.88,
    wide: 0.88,
    face: f({
      gap: 18,
      eye: 1.15,
      brow: 0.2,
      lines: 0,
      freckles: 0.5,
      cheeks: 0.4,
      smile: 0.3,
    }),
  }),
  // 28 Mina, herb gatherer
  look({
    body: { mass: 0.15 },
    sex: "f",
    age: 0,
    skin: skin[1],
    hair: hair.chestnut,
    hairStyle: "braid",
    headwear: "kerchief",
    hat: c.amber,
    garment: "dress",
    main: c.sage,
    second: c.leather,
    apron: c.oat,
    legs: c.sage,
    prop: "herbs",
    work: "scoop",
    tall: 0.97,
    wide: 0.92,
    face: f({
      gap: 18,
      eye: 1.1,
      brow: 0.15,
      lines: 0,
      freckles: 0.3,
      cheeks: 0.45,
      smile: 0.35,
      iris: eyes.green,
    }),
  }),
  // 29 Toivo, bailiff
  look({
    body: { mass: 1.1, belly: 0.8 },
    sex: "m",
    age: 2,
    skin: skin[4],
    hair: hair.ashen,
    hairStyle: "short",
    headwear: "cap",
    hat: c.charcoal,
    garment: "coat",
    main: c.madder,
    second: c.ochre,
    legs: c.umber,
    prop: "staff",
    work: "tap",
    tall: 1.07,
    wide: 1.04,
    face: f({
      gap: 17,
      brow: -0.4,
      browW: 1.2,
      lines: 0.45,
      beard: "moustache",
      cheeks: 0.3,
      smile: -0.25,
    }),
  }),
  // 30 Silja, bell founder
  look({
    body: { mass: 0.6 },
    sex: "f",
    age: 1,
    skin: skin[3],
    hair: hair.black,
    hairStyle: "crop",
    headwear: "bare",
    hat: c.charcoal,
    garment: "tunic",
    main: c.charcoal,
    second: c.rust,
    apron: c.leather,
    rolled: true,
    legs: c.umber,
    prop: "bell",
    work: "tap",
    tall: 1.01,
    wide: 1.04,
    face: f({ gap: 18, brow: -0.05, lines: 0.15, cheeks: 0.3, smile: 0.1 }),
  }),
  // 31 Henrik, retired reader
  look({
    body: { mass: 0.05 },
    sex: "m",
    age: 3,
    skin: skin[0],
    hair: hair.white,
    hairStyle: "bald",
    headwear: "bare",
    hat: c.ash,
    cowl: true,
    garment: "cloak",
    main: mix(c.charcoal, c.ash, 0.35),
    second: c.leather,
    under: c.wine,
    // Sheet C3: a long charcoal hooded cloak with warm edging.
    cloakHem: 0.14,
    edging: c.leather,
    // Sheet C3: boots with cuffs.
    cuffs: true,
    legs: c.umber,
    prop: "book",
    work: "read",
    tall: 0.97,
    wide: 0.9,
    stoop: 0.45,
    face: f({
      gap: 17,
      eye: 0.85,
      brow: 0.35,
      lines: 0.9,
      cheeks: 0.25,
      mouth: 0.9,
      smile: 0.15,
      beard: "full",
      iris: eyes.grey,
    }),
  }),
];
