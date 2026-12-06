export type Lang = "en" | "ru" | "et";
export type Text = string;
export function tr(value: Text, lang: Lang = "en") {
  const parts = value.split("|");
  return parts[{ en: 0, ru: 1, et: 2 }[lang]] ?? parts[0];
}
export const confession =
  "I buried the money beneath the mill. Tell my brother I am sorry.|Я закопал деньги под мельницей. Передай брату, что я прошу прощения.|Ma matsin raha veski alla. Ütle vennale, et palun andeks.";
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
    "A bell rope ends in a knot polished smooth by palms.|Колокольная верёвка кончается гладким от рук узлом.|Kellaköie sõlm on pihkudest siledaks kulunud.",
  ],
  [
    "lodgings",
    "Physician’s Lodgings|Дом лекаря|Arsti korter",
    16,
    40,
    18,
    "desk",
    "The desk has a shallow drawer. A folded letter fits the hollow exactly.|В столе мелкий ящик. Сложенное письмо точно входит в углубление.|Laua madalasse sahtlisse mahub täpselt kokkuvolditud kiri.",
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
    "Cooper’s Yard|Бондарный двор|Pütsepa õu",
    -18,
    19,
    8,
    "barrels",
    "Oak shavings curl around a stool with three well-worn feet.|У трёх потёртых ножек табурета вьётся стружка.|Kolme kulunud taburetijala ümber on tammelaaste.",
  ],
  [
    "bakery",
    "Bread Oven|Пекарня|Leivaahi",
    -15,
    -28,
    9,
    "oven",
    "The loaves cool beneath a cloth stitched with ears of rye.|Караваи остывают под полотном с вышитыми колосьями.|Leivad jahtuvad rukkipäid täis tikitud lapi all.",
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
    "Copyist’s Loft|Мастерская писца|Kirjutaja kamber",
    40,
    -49,
    12,
    "desk",
    "Sheets hang from a line, their dry corners lifting in the draught.|Листы сушатся на бечёвке, углы поднимает сквозняк.|Lehed ripuvad nööril, kuivad nurgad tuules liikumas.",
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
    "Someone has mended the same sleeve with three colours of thread.|Один рукав заштопан нитками трёх цветов.|Sama käist on lapitud kolme värvi lõngaga.",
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
    "Old doorframes lean against the wall, their hinge cuts at different heights.|Старые косяки прислонены к стене. Петли врезаны на разной высоте.|Vanade uksepiitade hinged on eri kõrgusel.",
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
    "Tell me which words are his and which are yours.|Скажи, какие слова его, а какие твои.|Ütle, millised sõnad on tema ja millised sinu.",
    "mortuary",
  ],
  [
    "Eda",
    "Mill keeper|Мельничиха|Veskiemanda",
    "Flour takes a mark better than wax. Mind your sleeves.|Мука держит оттиск лучше воска. Береги рукава.|Jahu hoiab jälge paremini kui vaha. Hoia käiseid.",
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
    "The river charges for both directions.|Река берёт плату в обе стороны.|Jõgi küsib tasu mõlemal suunal.",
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
    "Landlady|Хозяйка жилья|Perenaine",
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
    "Rain makes cheap cloth look dear.|В дождь дешёвая ткань кажется дорогой.|Vihm teeb odava kanga kalliks.",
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
    "Petition writer|Писец прошений|Palvekirjutaja",
    "Leave a margin. Grief likes a margin.|Оставь поля. Горю нужно место.|Jäta äär vabaks. Murel on ruumi vaja.",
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
    "Wind saves me a morning of wringing.|Ветер экономит утро отжима.|Tuul säästab mulle hommiku väänamist.",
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
    "A seal is quicker than a queue.|Печать быстрее очереди.|Pitsat on järjekorrast kiirem.",
    "guild",
  ],
  [
    "Silja",
    "Bell founder|Литейщица|Kellavalaja",
    "Listen after the note ends.|Слушай после того, как звук стихнет.|Kuula pärast noodi lõppu.",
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
  "Leave the red stitch in. My girl knows my work by the wrong side.|Оставь красный стежок. Дочка узнает мою работу с изнанки.|Jäta punane piste alles. Mu tütar tunneb mu tööd pahemalt poolt.";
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
  { id: "east", name: "East Lane|Восточный переулок|Idatänav", x0: 14, x1: 64, z0: -60, z1: 30 },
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
