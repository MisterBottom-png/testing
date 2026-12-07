export type Lang = "en" | "ru" | "et";
export type Text = string;
export function tr(value: Text, lang: Lang = "en") {
  const parts = value.split("|");
  return parts[{ en: 0, ru: 1, et: 2 }[lang]] ?? parts[0];
}
export const confession =
  "I buried the money beneath the mill. Tell my brother I am sorry.|Я закопал деньги под мельницей. Передай брату, что я прошу прощения.|Ma matsin raha veski alla. Ütle vennale, et ma palun andeks.";
export const bread =
  "My brother will bring the bread.|Брат принесёт хлеб.|Vend toob leiva.";
export type Site = {
  id: string;
  name: Text;
  x: number;
  z: number;
  owner: number;
  colour: number;
  kind: string;
  door: number;
  detail: Text;
};
const rows: [string, Text, number, number, number, string, Text][] = [
  [
    "mortuary",
    "Mortuary|Покойницкая|Surnukamber",
    26,
    -61,
    0,
    "cloth",
    "A basin catches the light behind a linen curtain.|За полотняной занавесью блестит таз.|Linase kardina taga läigib kauss.",
  ],
  [
    "mill",
    "Old Mill|Старая мельница|Vana veski",
    -48,
    -4,
    1,
    "wheel",
    "Flour whitens the old wheel mark. Water beads on the newer stone.|Мука белеет на старом знаке колеса. На новом камне капли.|Vanal rattamärgil valendab jahu. Uuem kivi on märg.",
  ],
  [
    "hall",
    "Town Hall|Ратуша|Raekoda",
    27,
    -3,
    2,
    "desk",
    "The visiting desk stands beside a public shelf. Even after closing, copies stay here.|У стола стоит полка для общих книг. Копии остаются и после закрытия.|Laua kõrval on avalik riiul. Ärakirjad jäävad siia ka õhtul.",
  ],
  [
    "inn",
    "Black Stag Inn|Трактир «Чёрный олень»|Musta Hirve kõrts",
    -16,
    40,
    3,
    "cups",
    "Three cups hang by the red lantern. One has a chipped ear.|У красного фонаря висят три кружки. У одной отбита ручка.|Punase laterna kõrval ripub kolm kruusi. Ühel on sang katki.",
  ],
  [
    "cathedral",
    "Cathedral|Собор|Toomkirik",
    -3,
    -74,
    4,
    "bell",
    "A bell rope ends in a knot polished smooth by palms.|Колокольная верёвка кончается гладким от рук узлом.|Kellaköie sõlm on kätes siledaks kulunud.",
  ],
  [
    "lodgings",
    "Physician’s Lodgings|Дом лекаря|Arsti korter",
    16,
    40,
    18,
    "desk",
    "The desk has a shallow drawer. A folded letter fits the hollow exactly.|В столе мелкий ящик. Сложенное письмо точно входит в углубление.|Laua madalasse sahtlisse mahub kokkuvolditud kiri täpselt.",
  ],
  [
    "apothecary",
    "Apothecary|Аптека|Apteek",
    14,
    -28,
    6,
    "jars",
    "Amber jars line the sill, turned so their marks face the light.|Янтарные банки стоят клеймами к свету.|Merevaikkollaste purkide märgid on valguse poole.",
  ],
  [
    "bath",
    "Bathhouse|Баня|Saun",
    49,
    24,
    7,
    "bath",
    "Wet pegs above a screen carry the smell of birch.|Влажные колышки над ширмой пахнут берёзой.|Sirmi kohal lõhnavad märjad nagid kase järele.",
  ],
  [
    "cooper",
    "Cooper’s Yard|Бондарный двор|Püttsepa õu",
    -18,
    19,
    8,
    "barrels",
    "Oak shavings curl around a stool with three well-worn feet.|У трёх потёртых ножек табурета вьётся дубовая стружка.|Kolme kulunud taburetijala ümber on tammelaaste.",
  ],
  [
    "bakery",
    "Bread Oven|Пекарня|Leivaahi",
    -15,
    -28,
    9,
    "oven",
    "The loaves cool beneath a cloth stitched with ears of rye.|Караваи остывают под полотном с вышитыми колосьями.|Leivad jahtuvad rukkipeadega tikitud rätiku all.",
  ],
  [
    "weaver",
    "Weaver’s House|Дом ткачихи|Kuduja maja",
    46,
    -28,
    10,
    "cloth",
    "A shuttle hangs halfway across a length of blue linen.|Челнок замер на середине синего полотна.|Süstik seisab keset sinist kangast.",
  ],
  [
    "house",
    "House of the Lamp|Дом лампады|Lambikoda",
    -25,
    -53,
    11,
    "bread",
    "A loaf is divided on a board scarred by many small knives.|Хлеб режут на доске, иссечённой маленькими ножами.|Leiba jagatakse väikeste nugade jälgedega laual.",
  ],
  [
    "scribe",
    "Copyist’s Loft|Мастерская переписчика|Kirjutaja kamber",
    40,
    -49,
    12,
    "desk",
    "Sheets hang from a line, their dry corners lifting in the draught.|Листы сушатся на бечёвке, углы поднимает сквозняк.|Lehed ripuvad nööril, kuivad nurgad liiguvad tõmbetuules.",
  ],
  [
    "guild",
    "Weighhouse|Весовая|Vaekoda",
    -51,
    18,
    13,
    "weights",
    "Two brass pans hover over a bench cut with counting lines.|Две латунные чаши висят над скамьёй с зарубками.|Kaks messingkaussi ripuvad sälkudega pingi kohal.",
  ],
  [
    "widow",
    "Alder House|Ольховый дом|Lepamaja",
    43,
    46,
    14,
    "cloth",
    "Someone has mended the same sleeve with three colours of thread.|Один рукав заштопан нитками трёх цветов.|Sama käist on lapitud kolme värvi niidiga.",
  ],
  [
    "ferry",
    "Ferryman’s House|Дом паромщика|Parvemehe maja",
    -48,
    43,
    15,
    "rope",
    "Little knots mark the winter waterline on a tarred rope.|Узелки на смолёной верёвке отмечают зимний уровень воды.|Tõrvatud köie sõlmed märgivad talvist veepiiri.",
  ],
  [
    "carver",
    "Carpenter’s Shop|Плотницкая|Puusepa töötuba",
    17,
    17,
    16,
    "wood",
    "Old doorframes lean against the wall, their hinge cuts at different heights.|Старые косяки прислонены к стене. Петли врезаны на разной высоте.|Seina ääres on vanad uksepiidad, hingesälgud eri kõrgusel.",
  ],
  [
    "keeper",
    "Gate Lodge|Караулка|Väravavahi maja",
    -12,
    65,
    17,
    "keys",
    "Bronze keys darken the plaster where they swing.|На штукатурке за бронзовыми ключами тёмные полосы.|Pronksvõtmed on krohvile tumedad jäljed jätnud.",
  ],
];
export const sites: Site[] = rows.map(
  ([id, name, x, z, owner, kind, detail], i) => ({
    id,
    name,
    x,
    z,
    owner,
    kind,
    detail,
    colour: [0xc39b70, 0xb5805f, 0xcac0a0, 0x92725e, 0xb8a886][i % 5],
    door: x < 0 ? 1 : -1,
  }),
);
export const town = [
  { id: "gate", name: "South Gate|Южные ворота|Lõunavärav", x: 0, z: 68 },
  {
    id: "market",
    name: "Market Square|Рыночная площадь|Turuväljak",
    x: 0,
    z: 2,
  },
  {
    id: "bridge",
    name: "Mill Bridge|Мельничный мост|Veskisild",
    x: -35,
    z: -3,
  },
  { id: "cemetery", name: "Churchyard|Погост|Kirikuaed", x: -28, z: -72 },
  ...sites,
];
export const site = (id: string) => town.find((p) => p.id === id)!;
export const castRows = [
  [
    "Marta",
    "Attendant|Смотрительница|Talitaja",
    "Tell me which words are his and which are yours.|Скажи, какие слова его, а какие твои.|Ütle, millised sõnad on tema omad ja millised sinu.",
    "mortuary",
  ],
  [
    "Eda",
    "Mill keeper|Мельничиха|Veskiemand",
    "Flour takes a mark better than wax. Mind your sleeves.|Мука держит оттиск лучше воска. Береги рукава.|Jahu hoiab jälge paremini kui vaha. Hoia käised eemal.",
    "mill",
  ],
  [
    "Tomas",
    "Town clerk|Городской писарь|Raekirjutaja",
    "Shall I enter that under your name?|Записать это от твоего имени?|Kas panen selle sinu nimele kirja?",
    "hall",
  ],
  [
    "Anu",
    "Innkeeper|Хозяйка трактира|Kõrtsmik",
    "I can seat you together. The talking is your affair.|Усадить вас рядом я могу. А говорить вам самим.|Võin teid kõrvuti istuma panna. Jutt on teie asi.",
    "inn",
  ],
  [
    "Ivo",
    "Sexton|Пономарь|Kellamees",
    "Which winter was it? I remember winters.|Какая это была зима? Зимы я помню.|Milline talv see oli? Talved jäävad mulle meelde.",
    "cathedral",
  ],
  [
    "Leena",
    "Porter|Носильщица|Pakikandja",
    "Come with me. See the painted hands? They point the way to Marta.|Иди за мной. Видишь нарисованные ладони? Они укажут дорогу к Марте.|Tule minuga. Näed maalitud käsi? Need näitavad teed Marta juurde.",
    "gate",
  ],
  [
    "Lina",
    "Apothecary|Аптекарша|Apteeker",
    "Bring the jar back. The glass costs more than the leaves.|Банку верни. Стекло дороже листьев.|Too purk tagasi. Klaas maksab lehtedest rohkem.",
    "apothecary",
  ],
  [
    "Helmi",
    "Bath attendant|Банщица|Saunanaine",
    "Leave your boots together or the small one will sail off.|Поставь сапоги рядом, а то меньший уплывёт.|Pane saapad kokku, muidu ujub väiksem minema.",
    "bath",
  ],
  [
    "Otto",
    "Cooper|Бондарь|Püttsepp",
    "Three legs agree. It’s the fourth that needs persuading.|Три ножки согласны. Уговорить надо четвёртую.|Kolm jalga on nõus. Neljandat peab veenma.",
    "cooper",
  ],
  ["Maret", "Baker|Пекарь|Pagar", bread, "bakery"],
  [
    "Els",
    "Weaver|Ткачиха|Kuduja",
    "Blue takes patience. Brown takes onions.|Для синего нужно терпение. Для коричневого — лук.|Sinine nõuab kannatust. Pruun sibulat.",
    "weaver",
  ],
  ["Sander", "Bread steward|Хлебный староста|Leivajagaja", bread, "house"],
  [
    "Karel",
    "Copyist|Переписчик|Ümberkirjutaja",
    "A dry pen has excellent manners. Never interrupts.|Сухое перо учтиво. Никогда не перебивает.|Kuiv sulg on viisakas. Ei sega kunagi vahele.",
    "scribe",
  ],
  [
    "Vesta",
    "Weigher|Весовщица|Kaalumeister",
    "Let the pans stop swinging before you count.|Дай чашам успокоиться, потом считай.|Lase kaussidel enne lugemist peatuda.",
    "guild",
  ],
  [
    "Alma",
    "Seamstress|Швея|Õmbleja",
    "I keep the old thread. It tells me where the cloth gave way.|Я храню старую нить. По ней видно, где порвалась ткань.|Hoian vana niidi alles. See näitab, kust riie rebenes.",
    "widow",
  ],
  [
    "Jaan",
    "Ferryman|Паромщик|Parvemees",
    "The river charges for both directions.|Река берёт плату в обе стороны.|Jõgi küsib tasu mõlemas suunas.",
    "ferry",
  ],
  [
    "Bert",
    "Carpenter|Плотник|Puusepp",
    "A door remembers its first hinges.|Дверь помнит первые петли.|Uks mäletab esimesi hingi.",
    "carver",
  ],
  [
    "Grete",
    "Gatekeeper|Привратница|Väravavaht",
    "All these keys, and rain lets itself in.|Столько ключей, а дождь входит без спроса.|Nii palju võtmeid, aga vihm tuleb ikka sisse.",
    "keeper",
  ],
  [
    "Ulla",
    "Landlady|Квартирная хозяйка|Perenaine",
    "Shake out your cloak downstairs. My ceiling has spots.|Отряхни плащ внизу. На потолке уже пятна.|Raputa keep allkorrusel kuivaks. Mu laes on plekid.",
    "lodgings",
  ],
  [
    "Pärt",
    "Fiddler|Скрипач|Viiuldaja",
    "The wheel knows the tune better than I do.|Колесо знает напев лучше меня.|Ratas teab seda viisi minust paremini.",
    "market",
  ],
  [
    "Runa",
    "Linen seller|Торговка льном|Linamüüja",
    "Rain makes cheap cloth look dear.|В дождь дешёвая ткань кажется дорогой.|Vihmaga paistab odav kangas kallis.",
    "market",
  ],
  [
    "Lutz",
    "Carter|Возчик|Voorimees",
    "One wheel sings in a higher voice.|Одно колесо поёт выше.|Üks ratas laulab kõrgemalt.",
    "bridge",
  ],
  [
    "Mari",
    "Candle maker|Свечница|Küünlategija",
    "A crooked wick gives a long shadow.|Кривой фитиль даёт длинную тень.|Viltune taht heidab pika varju.",
    "cathedral",
  ],
  [
    "Nils",
    "Ropemaker|Канатчик|Köiepunuja",
    "Twist against the strand, never with it.|Крути против пряди, не по ней.|Keera keerule vastu.",
    "ferry",
  ],
  [
    "Ada",
    "Petition writer|Писец прошений|Palvekirjade kirjutaja",
    "Leave a margin. Grief likes a margin.|Оставь поля. Горю нужно место.|Jäta äär vabaks. Leinal on ruumi vaja.",
    "hall",
  ],
  [
    "Veiko",
    "Gravedigger|Могильщик|Hauakaevaja",
    "Ground settles. Letters stay crooked.|Земля осядет. Буквы останутся кривыми.|Muld vajub. Tähed jäävad viltu.",
    "cemetery",
  ],
  [
    "Ilse",
    "Washerwoman|Прачка|Pesunaine",
    "Wind saves me a morning of wringing.|Ветер избавляет меня от утра отжима.|Tuul säästab mind hommikusest väänamisest.",
    "bath",
  ],
  [
    "Rik",
    "Apprentice|Ученик|Õpipoiss",
    "My boat needs hardly any river.|Моей лодке почти не нужна река.|Minu paadil pole peaaegu jõge vajagi.",
    "cooper",
  ],
  [
    "Mina",
    "Herb gatherer|Травница|Taimetark",
    "I measure this road in nettle patches.|Я меряю дорогу зарослями крапивы.|Mina mõõdan teed nõgeselaikudega.",
    "apothecary",
  ],
  [
    "Toivo",
    "Bailiff|Пристав|Kohtuteener",
    "A seal is quicker than a queue.|Печать быстрее очереди.|Pitser on järjekorrast kiirem.",
    "guild",
  ],
  [
    "Silja",
    "Bell founder|Литейщица колоколов|Kellavalaja",
    "Listen after the note ends.|Слушай после того, как звук стихнет.|Kuula, kui heli on vaibunud.",
    "house",
  ],
  [
    "Henrik",
    "Retired reader|Бывший чтец|Endine ettelugeja",
    "I remember the pauses better than the words.|Паузы я помню лучше слов.|Pause mäletan sõnadest paremini.",
    "scribe",
  ],
];
export const cast = castRows.map(([name, role, line, home], id) => ({
  id,
  name,
  role,
  line,
  home,
}));

export const secondLine =
  "Leave the red stitch in. My girl knows my work by the wrong side.|Оставь красный стежок. Дочка узнает мою работу с изнанки.|Jäta punane piste alles. Mu tütar tunneb mu töö pahupoolelt ära.";
/** Named street areas, for the place label. First match wins; rectangles in world x/z. */
export const areas: { id: string; name: Text; x0: number; x1: number; z0: number; z1: number }[] = [
  { id: "churchyard", name: "Churchyard|Погост|Kirikuaed", x0: -40, x1: -17, z0: -88, z1: -61 },
  { id: "steps", name: "Cathedral Steps|Соборная паперть|Toomkiriku trepp", x0: -16, x1: 12, z0: -90, z1: -56 },
  { id: "bridge", name: "Mill Bridge|Мельничный мост|Veskisild", x0: -44, x1: -27, z0: -9, z1: 3 },
  { id: "mill", name: "Mill Yard|Мельничный двор|Veskihoov", x0: -64, x1: -44, z0: -16, z1: 10 },
  { id: "river", name: "River Lane|Речной переулок|Jõetänav", x0: -64, x1: -27, z0: -90, z1: 72 },
  { id: "gate", name: "Gate Road|Воротная улица|Väravatee", x0: -9, x1: 9, z0: 48, z1: 76 },
  { id: "stag", name: "Stag Corner|Олений угол|Hirvenurk", x0: -27, x1: -6, z0: 28, z1: 52 },
  { id: "lodgings", name: "Lodgings Lane|Переулок постояльцев|Üürnike tänav", x0: 6, x1: 64, z0: 30, z1: 56 },
  { id: "market", name: "Market Square|Рыночная площадь|Turuväljak", x0: -14, x1: 14, z0: -18, z1: 24 },
  { id: "east", name: "East Lane|Восточный переулок|Idatänav", x0: 14, x1: 64, z0: -72, z1: 30 },
  { id: "north", name: "Cathedral Lane|Соборный переулок|Toomkiriku tänav", x0: -9, x1: 14, z0: -56, z1: -18 },
  { id: "west", name: "Bakers’ Lane|Пекарский переулок|Pagarite tänav", x0: -27, x1: -9, z0: -60, z1: 28 },
  { id: "south", name: "South Lanes|Южные переулки|Lõunatänavad", x0: -64, x1: 64, z0: 24, z1: 76 },
];
export function areaAt(x: number, z: number) {
  return (
    areas.find((a) => x >= a.x0 && x <= a.x1 && z >= a.z0 && z <= a.z1) ??
    areas[areas.length - 1]
  );
}

/**
 * Building footprints as plain data (no rendering). Local frame of a site:
 * `u` runs out of the door wall towards the street (world x times door),
 * `v` runs along the street (world z). `w` is the front width along v,
 * `d` the depth along u, `h` the eave height, `dz` shifts the door along
 * the front, `out` is a porch or arcade the door stands behind, and
 * `extra` lists further solid blocks [u0, u1, v0, v1].
 */
export type Foot = {
  w: number;
  d: number;
  h: number;
  dz?: number;
  out?: number;
  extra?: [number, number, number, number][];
};
export const feet: Record<string, Foot> = {
  mortuary: { w: 10, d: 8, h: 3.3, out: 1.9 },
  mill: { w: 14, d: 9, h: 6.6, dz: 2.6, extra: [[4.6, 7.2, -8.2, -1.4]] },
  hall: { w: 16, d: 10, h: 7.6, out: 2.6 },
  inn: { w: 14, d: 9, h: 6.2, extra: [[4.5, 7.4, -7, -2.2]] },
  cathedral: { w: 21, d: 10, h: 12.5, dz: 2, out: 2.5 },
  lodgings: { w: 9, d: 8, h: 6.6 },
  apothecary: { w: 8, d: 8, h: 6.2, dz: 1.2 },
  bath: { w: 13, d: 10, h: 4.1, dz: -2, extra: [[-5, 5, 6.5, 8.2]] },
  cooper: { w: 7, d: 7, h: 4.6, dz: -0.8, extra: [[-3.5, 3.5, 3.5, 6.9]] },
  bakery: { w: 9, d: 8, h: 4.8, dz: 1.6, extra: [[-2.8, 1.6, -7.2, -4.5]] },
  weaver: { w: 11, d: 7, h: 7.8, dz: 1.5 },
  house: { w: 7, d: 9, h: 5.6 },
  scribe: { w: 8, d: 7, h: 6.9, dz: -1.6 },
  guild: { w: 12, d: 10, h: 6.2, out: 1.2 },
  widow: { w: 6, d: 9, h: 6.4 },
  ferry: { w: 8, d: 7, h: 5.2, out: 1.6 },
  carver: { w: 8, d: 7, h: 4.9, dz: -1.5, extra: [[-3.5, 3.5, 4, 6.6]] },
  keeper: { w: 12, d: 9, h: 6.4, dz: 0.5, extra: [[-4.5, 4.5, 6, 9.9]] },
};
const plainFoot: Foot = { w: 10, d: 9, h: 6 };
export const foot = (id: string) => feet[id] ?? plainFoot;
/** Street-side point in front of a site's door, `k` metres beyond the porch. */
export function doorPoint(
  p: { id: string; x: number; z: number; door?: number },
  k = 1.3,
) {
  if (p.door === undefined) return { x: p.x, z: p.z };
  const f = foot(p.id);
  return {
    x: p.x + p.door * (f.d / 2 + (f.out ?? 0) + k),
    z: p.z + (f.dz ?? 0),
  };
}
/** Solid world rectangles [x0, z0, x1, z1] of a site, for collision. */
export function solids(p: { id: string; x: number; z: number; door: number }) {
  const f = foot(p.id),
    rect = (u0: number, u1: number, v0: number, v1: number) => {
      const a = p.x + p.door * u0,
        b = p.x + p.door * u1;
      return [Math.min(a, b), p.z + v0, Math.max(a, b), p.z + v1];
    };
  return [
    rect(-f.d / 2, f.d / 2, -f.w / 2, f.w / 2),
    ...(f.extra ?? []).map((e) => rect(...e)),
  ];
}
/** Interior half extents and ceiling height; rooms differ from house to house. */
export const rooms: Record<string, { x: number; z: number; h: number }> = {
  mortuary: { x: 3.9, z: 4.4, h: 3.1 },
  mill: { x: 5.6, z: 5.2, h: 5.2 },
  hall: { x: 7, z: 5.6, h: 6.4 },
  inn: { x: 6, z: 4.6, h: 3.5 },
  cathedral: { x: 4.8, z: 9.5, h: 10 },
  lodgings: { x: 4, z: 3.6, h: 3 },
  apothecary: { x: 3.4, z: 3.6, h: 3.3 },
  bath: { x: 5.4, z: 4.4, h: 3 },
  cooper: { x: 4.6, z: 4, h: 3.8 },
  bakery: { x: 4, z: 4, h: 3.2 },
  weaver: { x: 3.5, z: 4.8, h: 4.3 },
  house: { x: 3.4, z: 3.2, h: 2.8 },
  scribe: { x: 3, z: 3.6, h: 2.7 },
  guild: { x: 5.4, z: 4.6, h: 4.6 },
  widow: { x: 3, z: 4, h: 2.8 },
  ferry: { x: 3.4, z: 3, h: 2.6 },
  carver: { x: 5, z: 4.2, h: 3.8 },
  keeper: { x: 3.5, z: 3.2, h: 3.2 },
};
export const roomOf = (id: string) => rooms[id] ?? { x: 4.45, z: 4.45, h: 4.4 };
/**
 * Screened spots inside rooms, relative to the site centre: a curtained
 * chamber, inn booths, bath stalls. Someone standing in one is out of
 * earshot of the rest of the room.
 */
export const screens: Record<string, [number, number, number, number][]> = {
  mortuary: [[-3.9, -4.4, 3.9, -1.3]],
  inn: [
    [-6, -4.6, -3.4, -1.4],
    [-6, 1.2, -3.4, 4.6],
  ],
  bath: [[1.6, -4.4, 5.4, -0.6]],
};
export function screened(p: {
  place: string;
  inside: boolean;
  x: number;
  z: number;
}) {
  const b = sites.find((q) => q.id === p.place);
  if (!p.inside || !b) return false;
  const x = p.x - b.x,
    z = p.z - b.z;
  return (screens[p.place] ?? []).some(
    ([x0, z0, x1, z1]) => x >= x0 && x <= x1 && z >= z0 && z <= z1,
  );
}
/** True when an outdoor point is blocked by walls, river or buildings. */
export function blocked(x: number, z: number) {
  // the gate passage runs through the wall to a short apron outside
  if (z > 72) return !(Math.abs(x) < 1.75 && z < 86);
  if (Math.abs(x) > 64 || z < -85) return true;
  if (x > -40 && x < -30 && [-3, 44, -58].every((b) => Math.abs(z - b) > 2.35))
    return true;
  return sites.some((s) =>
    solids(s).some(
      ([x0, z0, x1, z1]) =>
        x > x0 - 0.4 && x < x1 + 0.4 && z > z0 - 0.4 && z < z1 + 0.4,
    ),
  );
}
/** Walkable half extents of an interior around its site centre. */
export function walkHalf(id: string) {
  const r = roomOf(id);
  return { x: r.x - 0.4, z: r.z - 0.4 };
}
