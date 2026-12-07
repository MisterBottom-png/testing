import { cast, type Text } from "./content.ts";
import { namesRu } from "./life.ts";
import { sheets } from "./people.ts";
import { has, type State } from "./sim.ts";
import {
  answer,
  listenersOf,
  personAsk,
  placeAsk,
  recordAsk,
  suggestions,
  type Suggestion,
} from "./talk.ts";
export const ui = {
  title: "The Plague Doctor|Чумной доктор|Katkuarst",
  sub: "The Confessions of Veynholm|Исповеди Вейнхольма|Veynholmi pihtimused",
  genre: "A historical mystery|Историческая тайна|Ajalooline mõistatus",
  new: "New game|Новая игра|Uus mäng",
  continue: "Continue|Продолжить|Jätka",
  saves: "Saved games|Сохранения|Salvestused",
  settings: "Settings|Настройки|Seaded",
  access: "Accessibility|Доступность|Hõlbustus",
  language: "Language|Язык|Keel",
  soundoff: "Sound off|Звук выключен|Heli väljas",
  soundon: "Sound on|Звук включён|Heli sees",
  autumn: "Autumn 1349|Осень 1349|Sügis 1349",
  valley: "The Veynholm Valley|Долина Вейнхольма|Veynholmi org",
  location: "Location|Место|Asukoht",
  journal: "Journal|Дневник|Päevik",
  map: "Town map|Карта города|Linnakaart",
  time: "Wait|Подождать|Oota",
  close: "Close|Закрыть|Sulge",
  back: "Back|Назад|Tagasi",
  day: "Day|День|Päev",
  speak: "Speak with|Поговорить с|Vestle",
  enter: "Enter|Войти|Sisene",
  leave: "Step outside|Выйти на улицу|Mine õue",
  examine: "Look around|Осмотреться|Vaata ringi",
  visit: "Go to|Направиться|Mine",
  confirm: "Confirm|Подтвердить|Kinnita",
  cancel: "Cancel|Отмена|Loobu",
  nearby: "Within earshot|В пределах слышимости|Kuuldekaugusel",
  none: "No one in sight|Никого не видно|Kedagi pole näha",
  menu: "Game menu|Меню игры|Mängumenüü",
  resume: "Return to town|Вернуться в город|Tagasi linna",
  titlemenu: "Title screen|Главное меню|Avakuva",
  records: "Entries|Записи|Sissekanded",
  theories: "Theories|Версии|Teooriad",
  notes: "Private notes|Личные заметки|Isiklikud märkmed",
  cases: "Invitations|Приглашения|Kutsed",
  album: "Sketches|Зарисовки|Visandid",
  transcript: "Conversations|Беседы|Vestlused",
  save: "Save|Сохранить|Salvesta",
  load: "Load|Загрузить|Laadi",
  empty: "Empty slot|Пустая ячейка|Tühi pesa",
  import: "Import a save|Импортировать сохранение|Impordi salvestus",
  export: "Export|Экспортировать|Ekspordi",
  slot: "Manuscript|Рукопись|Käsikiri",
  checkpoint: "Before disclosure|До оглашения|Enne avaldamist",
  prior: "Previous snapshot|Предыдущая копия|Eelmine koopia",
  latest: "Autosave|Автосохранение|Automaatsalvestus",
  hint: "Consult your letter|Свериться с письмом|Vaata oma kirja",
  send: "Send|Отправить|Saada",
  type: "Write your own reply…|Написать свой ответ…|Kirjuta oma vastus…",
  replay: "Repeat the line|Повторить реплику|Korda repliiki",
  sources: "Sources|Источники|Allikad",
  write: "Write a note…|Написать заметку…|Kirjuta märge…",
  saved: "Saved|Сохранено|Salvestatud",
  street: "Street|Улица|Tänav",
  inside: "Interior|Внутри|Siseruum",
  visitcost: "Walk there|Дойти туда|Kõnni sinna",
  choose: "Choose|Выбрать|Vali",
  confirmtitle: "Before you act|Перед действием|Enne tegutsemist",
  cost: "Terms|Условия|Tingimused",
  look: "Drag to look|Тяни для обзора|Vaata lohistades",
  move: "Move|Движение|Liigu",
  face: "Front|Лицевая сторона|Esikülg",
  reverse: "Reverse|Оборот|Tagakülg",
  edge: "Edge|Кромка|Serv",
  seal: "Seal|Печать|Pitser",
  pins: "Compare entries|Сопоставить записи|Võrdle sissekandeid",
  relation: "Relationship|Связь|Seos",
  supports: "Supports|Подтверждает|Toetab",
  conflicts: "Conflicts with|Противоречит|On vastuolus",
  may: "May refer to|Возможно, относится к|Võib viidata",
  forget: "Retract|Отозвать|Võta tagasi",
  inspect: "Inspect|Осмотреть|Uuri",
  offer: "Invitation|Приглашение|Kutse",
  accept: "Accept|Принять|Võta vastu",
  decline: "Decline|Отклонить|Keeldu",
  again: "Rematch|Сыграть снова|Mängi uuesti",
  actions: "At this place|В этом месте|Selles paigas",
  follow: "Directions|Путь|Teejuhis",
  weather: "Weather|Погода|Ilm",
  rain: "Rain|Дождь|Vihm",
  dry: "Clear|Ясно|Selge",
  wind: "Wind|Ветер|Tuul",
  alone: "In private|Наедине|Omaette",
  online: "Live services|Сетевые службы|Võrguteenused",
  badge: "Veynholm|Вейнхольм|Veynholm",
};
export const terms: Record<string, string> = {
  entrusted:
    "Use a household penny rather than a personal coin. You will owe the household one penny; the clerk will record your name.|Один пенни будет взят из семейного кошеля. Возникнет долг в один пенни, писарь запишет твоё имя.|Üks penn tuleb pere kukrust. Jääd perele ühe penni võlgu ja kirjutaja märgib sinu nime.",
  pay: "Two personal pennies for ten minutes alone in the wheel room.|Два личных пенни за десять минут наедине в комнате колеса.|Kaks isiklikku penni kümne minuti eest üksi rattaruumis.",
  open: "Wait until 08:00. Two guild witnesses attend. No fee.|Дождаться 08:00. Придут два цеховых свидетеля. Бесплатно.|Oota kella 08.00-ni. Kohal on kaks gilditunnistajat. Tasuta.",
  favour:
    "Marta will witness the inspection. Deliver a copy to the hall by tomorrow at noon.|Марта будет свидетелем. Доставь копию в ратушу завтра до полудня.|Marta on ülevaatuse tunnistaja. Vii ärakiri homseks keskpäevaks raekotta.",
  bluff:
    "Say “Tomas already authorised me.” Eda can check this claim.|Сказать: «Томас уже разрешил». Эда может это проверить.|Ütle: „Tomas juba lubas.” Eda võib väidet kontrollida.",
  pocket:
    "Carry seven entrusted pennies. The household retains its claim.|Взять на хранение семь пенни. Семья сохраняет право требования.|Võta enda hoida seitse penni. Pere nõue jääb alles.",
  persist:
    "Tomas taps the blank complaint. “Sign it, and bring something new. Until then my answer stands.”|Томас стучит по чистому бланку жалобы. «Подпиши и принеси что-то новое. До тех пор мой ответ тот же».|Tomas koputab tühjale kaebuslehele. „Kirjuta alla ja too midagi uut. Seni jääb mu vastus samaks.”",
  accuse:
    "“Tomas entered a false burial.” The household will hear who made the complaint.|«Томас внёс ложную запись о погребении». Семья узнает, кто подал жалобу.|„Tomas tegi vale matusekande.” Pere kuuleb, kes kaebas.",
  feesP:
    "The accounts become public. Ada takes the counter, and Alma’s finances enter the record.|Счета станут открытыми. Ада примет стол, финансы Альмы войдут в книгу.|Arved saavad avalikuks. Ada võtab laua üle ja Alma rahaasjad kantakse raamatusse.",
  feesQ:
    "Alma keeps her privacy. The assistant will ask for your endorsement at a hearing.|Дела Альмы останутся тайной. Помощница попросит поддержки на слушании.|Alma säilitab privaatsuse. Abiline palub istungil sinu toetust.",
  orenH:
    "Place the household’s claim on record. The family receives the seven pennies.|Записать требование семьи. Семья получит семь пенни.|Kanna pere nõue kirja. Pere saab seitse penni.",
  orenB:
    "Deliver the seven pennies to the bread steward. Enter the source of the claim.|Передать семь пенни хлебному старосте. Записать основание.|Anna seitse penni Leivajagajale. Märgi nõude alus.",
  endP: "The dated pages and the physician’s oath will be read at the open counter.|Датированные листы и присягу лекаря прочтут у открытого стола.|Kuupäevadega lehed ja arsti vanne loetakse avalikult ette.",
  endQ: "Give the letters back to the families. They decide whether anyone else may read them.|Вернуть письма семьям. Они решат, кому дать их прочесть.|Anna kirjad peredele tagasi. Nad otsustavad, kes veel tohib neid lugeda.",
  endS: "Leave one sealed account in the archive. Opening it will require two witnesses.|Оставить в архиве запечатанный отчёт. Для вскрытия нужны двое свидетелей.|Jäta arhiivi pitseeritud ülestähendus. Avamiseks läheb vaja kaht tunnistajat.",
  booth:
    "One personal penny for a screened table.|Один личный пенни за стол под ширмой.|Üks isiklik penn sirmiga laua eest.",
  introduction:
    "Two personal pennies for a private introduction to Alma.|Два личных пенни за знакомство с Альмой наедине.|Kaks isiklikku penni Almaga omaette tutvumise eest.",
  correct:
    "Enter your correction at the public counter. The household remembers the first complaint.|Внести исправление в книгу. Семья помнит первую жалобу.|Kanna parandus avalikku raamatusse. Pere mäletab esimest kaebust.",
  discreet:
    "“One lead tally.” Marta records no words in the register.|«Одна свинцовая бирка». Марта не запишет ни слова в книгу.|„Üks pliimärk.” Marta ei lisa ühtki sõna raamatusse.",
};
export const feedback: Record<string, string> = {
  witnessCopy:
    "Ada inks the date before the words. Your countersignature opens the new column for petitions. She pays the council’s three-penny fee.|Ада сначала ставит дату. Твоя подпись открывает новую графу для прошений. Сбор совета в три пенни она платит сама.|Ada märgib enne sõnu kuupäeva. Sinu allkiri avab palvekirjadele uue veeru. Rae kolmepennise tasu maksab tema.",
  familyRead:
    "Alma keeps her thumb on the name while you read. Els asks for a reading after sunset. Both households leave their doors open to you.|Пока ты читаешь, Альма прикрывает имя пальцем. Эльс просит прочесть ей после заката. Обе семьи откроют тебе дверь.|Alma hoiab lugemise ajal pöialt nimel. Els palub ette lugeda pärast loojangut. Mõlemad pered jätavad sulle ukse avatuks.",
  twoKeys:
    "Ivo gives Marta the shorter key and keeps the longer. Each enters the other’s name in the archive book. A box can now be opened with two witnesses.|Иво передаёт Марте короткий ключ, длинный оставляет себе. Каждый вписывает имя другого в книгу. Теперь ларец можно открыть при двух свидетелях.|Ivo annab lühema võtme Martale ja jätab pikema endale. Kumbki märgib arhiiviraamatusse teise nime. Nüüd saab kasti avada kahe tunnistajaga.",

  invite:
    "Leena sets your bag beside the mortuary steps. “Mind the low lintel.”|Леена ставит сумку у ступеней покойницкой. «Притолока низкая».|Leena paneb koti surnukambri trepi kõrvale. „Vaata pead, sillus on madal.”",
  stay: "Marta takes her place beside the basin. The curtain settles.|Марта встаёт у таза. Занавесь опускается.|Marta jääb kausi kõrvale. Kardin vajub paika.",
  alone:
    "Marta closes the outer door. Water moves in the basin.|Марта закрывает наружную дверь. В тазу колышется вода.|Marta sulgeb välisukse. Vesi kausis võbeleb.",
  search:
    "The stone shifts. A purse tied with fresh flax lies beneath it.|Камень поддаётся. Под ним кошель со свежей льняной завязкой.|Kivi liigub. Selle all on värske linase nööriga kukkur.",
  bluff:
    "“Stay here. Leena can fetch him before the wheel stops.”|«Останься. Леена приведёт его, пока колесо не встало».|„Oota siin. Leena toob ta enne, kui ratas seisma jääb.”",
  confirmbluff:
    "Leena returns with a witness. Tomas denied giving leave, but Eda opens the room under supervision.|Леена возвращается со свидетелем. Томас разрешения не давал, но Эда откроет комнату при свидетеле.|Leena tuleb tunnistajaga tagasi. Tomas polnud luba andnud, kuid Eda avab ruumi järelevalve all.",
  cellar:
    "Behind the loose stave, steps follow the old millrace beneath the inn.|За неплотной доской ступени уходят под трактир вдоль старого мельничного канала.|Lahtise laua taga viivad astmed mööda vana veskikanalit kõrtsi alla.",
  synthesis:
    "Your thumb finds the pause before your eyes reach the words. These sentences were read aloud while their owners still lived. The missing flyleaf carried their dates.|Палец находит паузу прежде, чем глаза доходят до слов. Эти строки читали вслух ещё при жизни их хозяев. На пропавшем листе стояли даты.|Su pöial leiab pausi enne, kui silm sõnadeni jõuab. Neid lauseid loeti ette, kui kõnelejad alles elasid. Kadunud eeslehel olid kuupäevad.",
  endP: "At the open counter you read the dates first. For once the waiting room listens to the small print. Ada lays out a fresh book with two columns.|У открытого стола ты начинаешь с дат. В очереди слушают даже мелкие приписки. Ада раскрывает новую книгу с двумя графами.|Avaliku leti ääres alustad kuupäevadest. Ootajad kuulavad ka väikest kirja. Ada avab kahe veeruga raamatu.",
  endQ: "Alma folds the first letter into her sleeve. Other hands follow, one folded page at a time. The empty shelf belongs to the town. The words belong to the households.|Альма прячет первое письмо в рукав. Другие забирают по листку. Пустая полка принадлежит городу, слова — семьям.|Alma pistab esimese kirja käisesse. Teised võtavad lehehaaval enda omad. Tühi riiul kuulub linnale, sõnad peredele.",
  endS: "Two drops of wax meet over the cord. Ivo writes the names of the witnesses on the wrapper. Outside, a cart goes over the bridge as if nothing needed settling.|Две капли воска смыкаются на шнуре. Иво пишет имена свидетелей. За стеной телега катит по мосту, будто никаких споров не было.|Kaks vahatilka kohtuvad nööril. Ivo kirjutab ümbrisele tunnistajate nimed. Õues sõidab vanker üle silla, justkui polekski midagi otsustada olnud.",
  beat: "Two taps, a pause. The fiddle answers the phrase.|Два удара, пауза. Скрипка отвечает.|Kaks koputust, paus. Viiul vastab.",
  room: "The boy draws his fiddle case a little closer and sits beside you.|Мальчик подтягивает футляр и садится рядом.|Poiss tõmbab viiulikasti lähemale ja istub su kõrvale.",
  pole: "The cord pulls taut. Rain spills from the awning into the tub.|Верёвка натягивается. Вода с тента хлещет в кадку.|Nöör pinguldub. Varikatuselt valgub vihm tünni.",
  trace:
    "Your fingertip leaves a clear trail. The mist slowly fills it in.|Палец оставляет прозрачную дорожку. Туман снова затягивает её.|Sõrme alla jääb selge rada. Udu täidab selle tasapisi.",
  sketch:
    "A sketch dries between the pages of your album.|Зарисовка сохнет между листами альбома.|Visand kuivab albumilehtede vahel.",
  errand:
    "Three pennies change hands. The packet has reached the counter.|Три пенни меняют владельца. Пакет принят у стола.|Kolm penni vahetavad omanikku. Pakk jõudis letile.",
};
const L = "\\p{L}";
const word = (body: string) =>
  new RegExp("(?<!" + L + ")(?:" + body + ")(?!" + L + ")", "giu");
/** Russian name forms: Марта → Марту, Марте, Мартой…; Томас → Томаса… */
function ruForms(n: string) {
  const v = n.toLowerCase();
  if (/ья$/.test(v)) return v.slice(0, -1) + "(?:я|и|е|ю|ей)";
  if (/[ая]$/.test(v)) return v.slice(0, -1) + "(?:а|я|ы|и|е|у|ю|ой|ей|ою)";
  if (/[оиеуэю]$/.test(v)) return v;
  return v + "(?:а|у|е|ом|ем|ой)?";
}
const etStems: Record<string, string[]> = {
  Pärt: ["pärt", "pärdi"],
  Sander: ["sander", "sandri"],
  Henrik: ["henrik", "henriku"],
  Tomas: ["tomas", "tomase"],
  Rik: ["rik", "riku"],
  Bert: ["bert", "berdi", "berti"],
};
/** Estonian name forms: Marta, Martale, Martat, Marta juurde, Tomasele… */
function etForms(n: string) {
  const v = n.toLowerCase(),
    stems = etStems[n] ?? (/[aeiouõäöü]$/.test(v) ? [v] : [v, v + "i"]);
  return (
    "(?:" + stems.join("|") + ")(?:t|d|le|lle|ga|l|lt|st|s|sse|ni|na|ta|ks)?"
  );
}
/** Names that are also ordinary words; they count only when capitalised mid-sentence. */
const ambiguous = new Set(["mina", "lina", "мина"]);
const personRe = cast.map(
  (c, i) =>
    [
      word(
        c.name.toLowerCase() +
          "(?:['’]s)?|" +
          ruForms(namesRu[i]) +
          "|" +
          etForms(c.name),
      ),
      i,
    ] as const,
);
const placeRe: [RegExp, string][] = (
  [
    ["keeper", "gate lodge|караул\\p{L}*|väravavahi\\p{L}*"],
    ["gate", "gate|ворот\\p{L}*|värav(?!avahi)\\p{L}*"],
    ["market", "market|square|рын\\p{L}*|площад\\p{L}*|turg|turu\\p{L}*"],
    ["bridge", "bridge|мост\\p{L}*|sild|silla\\p{L}*"],
    [
      "cemetery",
      "churchyard|graveyard|cemetery|graves?|погост\\p{L}*|кладбищ\\p{L}*|могил\\p{L}*|kirikuaed|kirikuaia\\p{L}*|kalmistu\\p{L}*|haud|haua\\p{L}*",
    ],
    ["mortuary", "mortuary|покойницк\\p{L}*|морг\\p{L}*|surnukamb\\p{L}*"],
    ["hall", "town hall|hall|ратуш\\p{L}*|raeko\\p{L}*"],
    ["inn", "inn|tavern|stag|трактир\\p{L}*|олен\\p{L}*|kõrts\\p{L}*|hirve"],
    [
      "cathedral",
      "cathedral|church|собор\\p{L}*|церк\\p{L}*|toomkirik\\p{L}*|kirik(?!ua)\\p{L}*",
    ],
    ["lodgings", "lodgings?|жиль\\p{L}*|квартир\\p{L}*|дом лекар\\p{L}*|korter\\p{L}*"],
    ["apothecary", "apothecary|аптек\\p{L}*|apteek\\p{L}*|apteegi\\p{L}*"],
    ["bath", "bath|bathhouse|бан(?:я|и|ю|е|ей)|saun\\p{L}*"],
    ["cooper", "cooper(?:['’]s)?|бондар\\p{L}*|pütsepa\\p{L}*|püttsep\\p{L}*"],
    ["bakery", "bakery|bread oven|oven|пекарн\\p{L}*|leivaahi|ahju\\p{L}*"],
    ["weaver", "weaver(?:['’]s)?|loom|ткач\\p{L}*|kuduja\\p{L}*"],
    ["house", "house of the lamp|лампад\\p{L}*|lambiko\\p{L}*"],
    [
      "scribe",
      "copyist(?:['’]s)?|loft|переписчик\\p{L}*|kirjutaja kamb\\p{L}*",
    ],
    ["guild", "weighhouse|весов\\p{L}*|vaeko\\p{L}*"],
    ["widow", "alder house|ольхов\\p{L}*|lepama\\p{L}*"],
    ["ferry", "ferry|паром\\p{L}*|parve\\p{L}*"],
    ["carver", "carpenter(?:['’]s)?|плотни\\p{L}*|puusepa\\p{L}*"],
  ] as [string, string][]
).map(([p, r]) => [word(r), p]);
const recordRe: [RegExp, string][] = (
  [
    ["list", "estates|unclaimed|имуществ\\p{L}*|nõudmata|varaloend\\p{L}*"],
    ["burial", "burials?|register|погребальн\\p{L}*|matuse\\p{L}*"],
    ["family", "family letter|семейн\\p{L}* письм\\p{L}*|perekonna kir\\p{L}*"],
    ["rota", "rota|duty list|дежурств\\p{L}*|hospiitsi kor\\p{L}*"],
    ["receipt", "receipts?|расписк\\p{L}*|kviitung\\p{L}*"],
    ["repair", "repair bill|repairs?|починк\\p{L}*|parandus\\p{L}*"],
    ["doors", "thresholds?|порог\\p{L}*|lävi|läve\\p{L}*"],
    ["custom", "customs?|обыча\\p{L}*|обыч\\p{L}*|tava\\p{L}{0,2}"],
  ] as [string, string][]
).map(([r, x]) => [word(x), r]);
const negator = word(
  "not|no|never|don['’]t|dont|doesn['’]t|isn['’]t|without|except|не|нет|без|кроме|ни|ei|mitte|ära|ilma|pole|ega",
);
const clauseEnd =
  /[,.;!?:]|(?<!\p{L})(?:but|rather|instead|aga|vaid|но|а)(?!\p{L})/giu;
/** True when a negating word comes before `at` in the same clause. */
function negated(t: string, at: number) {
  let from = 0;
  for (const m of t.slice(0, at).matchAll(clauseEnd))
    from = m.index! + m[0].length;
  negator.lastIndex = 0;
  return negator.test(t.slice(from, at));
}
/** "yes" for a non-negated hit of `re` (global) in `t`, "neg" if all are negated. */
function hit(re: RegExp, t: string): "" | "yes" | "neg" {
  let any = false;
  for (const m of t.matchAll(re)) {
    any = true;
    if (!negated(t, m.index!)) return "yes";
  }
  return any ? "neg" : "";
}
/** Named people, places and records in a typed line, split into wanted and negated. */
export function topics(text: string, s: State) {
  const t = text.toLowerCase(),
    found: string[] = [],
    refused: string[] = [];
  const add = (key: string, h: string) => {
    if (h === "yes" && !found.includes(key)) found.push(key);
    if (h === "neg" && !refused.includes(key)) refused.push(key);
  };
  for (const [re, i] of personRe) {
    if (i === s.dialogue) continue;
    let h: "" | "yes" | "neg" = "";
    for (const m of t.matchAll(re)) {
      const w = m[0],
        at = m.index!;
      if ([...ambiguous].some((a) => w.startsWith(a))) {
        const before = text.slice(0, at).trimEnd();
        if (text[at] === w[0] || !before || /[.!?]$/.test(before)) continue;
      }
      if (!negated(t, at)) {
        h = "yes";
        break;
      }
      h = "neg";
    }
    add("person:" + i, h);
  }
  for (const [re, p] of placeRe) add("place:" + p, hit(re, t));
  for (const [re, r] of recordRe) add("record:" + r, hit(re, t));
  return { found, refused };
}
export function localIntent(text: string, s: State) {
  const t = text.toLowerCase(),
    id = s.dialogue;
  if (!t.trim()) return "clarify";
  const money = /penn|coin|pay|пенн|монет|плат|penn|maks/.test(t),
    deny = /\b(not|never|no|ei|ära)\b|не\s|нет/.test(t);
  if (id === 1 && money && (/if |если|kui /.test(t) || /tomas|томас/.test(t)))
    return "conditional";
  if (id === 1 && money && !deny) return "pay";
  if (id === 1 && /tomas|томас/.test(t) && !deny) return "bluff";
  if (/brother|(?<!\p{L})(?:брат|брать)|(?<!\p{L})ven(?:d|na)/u.test(t))
    return "brother";
  // Old topic words, now skipped when negated ("not the mill, the hall").
  if (hit(/wage|плат|palk|palga|зарплат/g, t) === "yes") return "wage";
  if (hit(/work|работ|töö|trade/g, t) === "yes") return "work";
  if (hit(/wheel|mill|колес|мельниц|veski|ratas/g, t) === "yes") return "mill";
  if (/hello|привет|tere|здравств/.test(t)) return "greet";
  if (has(s, "voice") && /oren|орен/.test(t)) return "oren";
  const { found } = topics(text, s);
  return found.length === 1 ? found[0] : "choices";
}
/**
 * Two or three concrete options when a typed line is unclear: the people,
 * places and records it names, or else questions from the speaker's sheet.
 */
export function localChoices(text: string, s: State): Suggestion[] {
  const { found, refused } = topics(text, s);
  const label = (k: string): Text =>
    k.startsWith("person:")
      ? personAsk(Number(k.slice(7)))
      : k.startsWith("place:")
        ? (placeAsk[k.slice(6)] ?? k)
        : recordAsk(k.slice(7));
  if (found.length >= 2)
    return found.slice(0, 3).map((key) => ({ key, label: label(key) }));
  const sh = sheets[s.dialogue];
  if (!sh) return found.map((key) => ({ key, label: label(key) }));
  const skip = (q: Suggestion) =>
    q.key === "entry" ||
    (q.key === "know0" && refused.includes("person:" + sh.knows[0][0])) ||
    (q.key === "know1" && refused.includes("person:" + sh.knows[1][0])) ||
    (q.key === "place" && refused.includes("place:" + sh.place[0]));
  let out = suggestions(s.dialogue, s).filter((q) => !skip(q));
  if (out.length < 2)
    out = suggestions(s.dialogue, { ...s, flags: {} }).filter((q) => !skip(q));
  if (found.length === 1)
    out = [{ key: found[0], label: label(found[0]) }, ...out];
  return out.slice(0, 3);
}
export function replyLine(intent: string, s: State) {
  const p = cast[s.dialogue];
  if (p && /^(person|place|record|fact|entry):/.test(intent))
    return answer(s.dialogue, intent, s, listenersOf(s));
  switch (intent) {
    case "conditional":
      return "“If the claim is wrong, who keeps the two pennies? Let us settle the terms first.”|«Если разрешения не было, кому останутся два пенни? Сначала уточним условие».|„Kui luba polnud, kellele jäävad kaks penni? Lepime enne tingimustes kokku.”";
    case "work":
      return sheets[s.dialogue]?.work || p.line;
    case "brother":
      return "“Ask at the bread counter. Then ask in a kitchen. You may hear the same word twice.”|«Спроси у хлебного стола. Потом на кухне. Возможно, услышишь то же слово».|„Küsi leivaleti juures. Siis küsi köögis. Võid sama sõna kaks korda kuulda.”";
    case "wage":
      return "“The name is in the left column. The mark of the one who collected is on the right.”|«Имя слева. Знак получившего — справа».|„Nimi on vasakul. Raha vastuvõtja märk on paremal.”";
    case "mill":
      return s.dialogue === 1
        ? "“West, over the bridge. The wheel room is mine to keep.”|«На запад, через мост. За колесом смотрю я».|„Läände, üle silla. Rattaruumi hoian mina.”"
        : "“West, over the bridge. Eda keeps the wheel room.”|«На запад, через мост. За колесом смотрит Эда».|„Läände, üle silla. Rattaruumi hoiab Eda.”";
    case "oren":
      return "“The list calls him a mill hand. I can speak for what I saw, and no further.”|«В списке он работник мельницы. Я отвечаю лишь за то, что видел».|„Loend nimetab teda veskitööliseks. Saan rääkida ainult sellest, mida nägin.”";
    case "clarify":
    case "choices":
      return "“Which do you mean? My work, the mill, or the words in the register?”|«О чём речь? О моей работе, мельнице или словах в книге?»|„Mida sa mõtled? Minu tööd, veskit või sõnu raamatus?”";
    default:
      return p.line;
  }
}

export const reactions: Record<string, string> = {
  verify: feedback.bluff,
  witness:
    "“Marta can witness a proper inventory. I will open the door when she arrives.”|«Марта засвидетельствует опись. Когда она придёт, я открою дверь».|„Marta saab varaloendit tunnistada. Kui ta tuleb, teen ukse lahti.”",
  refuse:
    "“Keep your pennies. Come with the guild tomorrow.”|«Оставь пенни себе. Приходи завтра с цехом».|„Hoia oma pennid. Tule homme koos gildiga.”",
};

const outer = /^[\s“”«»„"]+|[\s“”«»„"]+$/g;
/** Wrap a spoken line in quotes once, whatever marks it already carries. */
export function quote(line: string, lang: string) {
  const t = line.replace(outer, "");
  return lang === "ru" ? "«" + t + "»" : lang === "et" ? "„" + t + "”" : "“" + t + "”";
}
