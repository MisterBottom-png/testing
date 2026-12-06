import { cast } from "./content.ts";
import { ties } from "./life.ts";
import { has, type State } from "./sim.ts";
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
  theories: "Theories|Версии|Oletused",
  notes: "Private notes|Личные заметки|Isiklikud märkmed",
  cases: "Invitations|Приглашения|Kutsed",
  album: "Sketches|Зарисовки|Visandid",
  transcript: "Conversations|Беседы|Vestlused",
  save: "Save|Сохранить|Salvesta",
  load: "Load|Загрузить|Laadi",
  empty: "Empty slot|Пустая ячейка|Tühi koht",
  import: "Import a save|Импортировать|Impordi salvestus",
  export: "Export|Экспорт|Ekspordi",
  slot: "Manuscript|Рукопись|Käsikiri",
  checkpoint: "Before disclosure|До оглашения|Enne avaldamist",
  prior: "Previous snapshot|Предыдущая копия|Eelmine koopia",
  latest: "Autosave|Автосохранение|Automaatsalvestus",
  hint: "Consult your letter|Свериться с письмом|Vaata oma kirja",
  send: "Send|Отправить|Saada",
  type: "Write your own reply…|Написать ответ…|Kirjuta oma vastus…",
  replay: "Repeat the line|Повторить реплику|Korda repliiki",
  sources: "Sources|Источники|Allikad",
  write: "Write a note…|Написать заметку…|Kirjuta märkus…",
  saved: "Saved|Сохранено|Salvestatud",
  street: "Street|Улица|Tänav",
  inside: "Interior|Внутри|Siseruum",
  visitcost: "Walk there|Дойти туда|Kõnni sinna",
  choose: "Choose|Выбрать|Vali",
  confirmtitle: "Before you act|Перед действием|Enne tegutsemist",
  cost: "Terms|Условия|Tingimused",
  look: "Drag to look|Тяни для обзора|Vaata lohistades",
  move: "Move|Движение|Liigu",
  face: "Front|Лицо|Esikülg",
  reverse: "Reverse|Оборот|Tagakülg",
  edge: "Edge|Кромка|Serv",
  seal: "Seal|Печать|Pitser",
  pins: "Compare entries|Сопоставить записи|Võrdle sissekandeid",
  relation: "Relationship|Связь|Seos",
  supports: "Supports|Подтверждает|Toetab",
  conflicts: "Conflicts with|Противоречит|Läheb vastuollu",
  may: "May refer to|Возможно, относится к|Võib viidata",
  forget: "Retract|Отозвать|Võta tagasi",
  inspect: "Inspect|Осмотреть|Uuri",
  offer: "Invitation|Приглашение|Kutse",
  accept: "Accept|Принять|Nõustu",
  decline: "Decline|Отклонить|Keeldu",
  again: "Rematch|Сыграть снова|Uus mäng",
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
    "Marta will witness the inspection. Deliver a copy to the hall by tomorrow at noon.|Марта будет свидетелем. Доставь копию в ратушу до полудня завтра.|Marta tunnistab ülevaatust. Vii ärakiri homseks keskpäevaks raekotta.",
  bluff:
    "Say “Tomas already authorised me.” Eda can check this claim.|Сказать: «Томас уже разрешил». Эда может это проверить.|Ütle: „Tomas juba lubas.” Eda võib väidet kontrollida.",
  pocket:
    "Carry seven entrusted pennies. The household retains its claim.|Взять на хранение семь пенни. Семья сохраняет право требования.|Võta enda hoida seitse penni. Pere nõue jääb alles.",
  accuse:
    "“Tomas entered a false burial.” The household will hear who made the complaint.|«Томас внёс ложную запись о погребении». Семья узнает, кто подал жалобу.|„Tomas tegi vale matusekande.” Pere kuuleb, kes kaebas.",
  feesP:
    "The accounts become public. Ada takes the counter, and Alma’s finances enter the record.|Счета станут общими. Ада примет стол, финансы Альмы войдут в книгу.|Arved saavad avalikuks. Ada võtab laua üle ja Alma rahaasjad kantakse raamatusse.",
  feesQ:
    "Alma keeps her privacy. The assistant will ask for your endorsement at a hearing.|Дела Альмы останутся тайной. Помощница попросит поддержки на слушании.|Alma säilitab privaatsuse. Abiline palub istungil sinu toetust.",
  orenH:
    "Place the household’s claim on record. The family receives the seven pennies.|Записать требование семьи. Семья получит семь пенни.|Kanna pere nõue kirja. Pere saab seitse penni.",
  orenB:
    "Deliver the seven pennies to the bread steward. Enter the source of the claim.|Передать семь пенни хлебному старосте. Записать основание.|Anna seitse penni leivahoidjale. Märgi nõude alus.",
  endP: "The dated pages and the physician’s oath will be read at the open counter.|Датированные листы и присягу лекаря прочтут у открытого стола.|Kuupäevadega lehed ja arsti vanne loetakse avalikult ette.",
  endQ: "Give the letters back to the families. They decide whether anyone else may read them.|Вернуть письма семьям. Они решат, кому дать их прочесть.|Anna kirjad peredele tagasi. Nad otsustavad, kes veel neid loeb.",
  endS: "Leave one sealed account in the archive. Opening it will require two witnesses.|Оставить в архиве запечатанный отчёт. Для вскрытия нужны двое свидетелей.|Jäta arhiivi pitseeritud tunnistus. Avamiseks läheb vaja kaht tunnistajat.",
  booth:
    "One personal penny for a screened table.|Один личный пенни за стол под ширмой.|Üks isiklik penn sirmiga laua eest.",
  introduction:
    "Two personal pennies for a private introduction to Alma.|Два личных пенни за знакомство с Альмой наедине.|Kaks isiklikku penni privaatse tutvustuse eest Almale.",
  correct:
    "Enter your correction at the public counter. The household remembers the first complaint.|Внести исправление в книгу. Семья помнит первую жалобу.|Kanna parandus avalikku raamatusse. Pere mäletab esimest kaebust.",
  discreet:
    "“One lead tally.” Marta records no words in the register.|«Одна свинцовая бирка». Марта не запишет ни слова в книгу.|„Üks pliimärk.” Marta ei lisa ühtki sõna raamatusse.",
};
export const feedback: Record<string, string> = {
  witnessCopy:
    "Ada inks the date before the words. Your countersignature opens the new column for petitions. She pays the council’s three-penny fee.|Ада сначала ставит дату. Твоя подпись открывает новую графу для прошений. Совет платит три пенни.|Ada märgib enne sõnu kuupäeva. Sinu allkiri avab palvekirjadele uue veeru. Rae tasu on kolm penni.",
  familyRead:
    "Alma keeps her thumb on the name while you read. Els asks for a reading after sunset. Both households leave their doors open to you.|Пока ты читаешь, Альма прикрывает имя пальцем. Эльс просит прочесть ей после заката. Обе семьи откроют тебе дверь.|Alma hoiab lugemise ajal pöialt nimel. Els palub ette lugeda pärast loojangut. Mõlemad pered jätavad sulle ukse avatuks.",
  twoKeys:
    "Ivo gives Marta the shorter key and keeps the longer. Each enters the other’s name in the archive book. A box can now be opened with two witnesses.|Иво передаёт Марте короткий ключ, длинный оставляет себе. Каждый вписывает имя другого в книгу. Теперь ларец можно открыть при двух свидетелях.|Ivo annab lühema võtme Martale ja jätab pikema endale. Kumbki märgib arhiiviraamatusse teise nime. Nüüd saab kirstu avada kahe tunnistajaga.",

  invite:
    "Leena sets your bag beside the mortuary steps. “Mind the low lintel.”|Леена ставит сумку у ступеней. «Притолока низкая».|Leena paneb koti surnukambri trepile. „Vaata, uksepiit on madal.”",
  stay: "Marta takes her place beside the basin. The curtain settles.|Марта встаёт у таза. Занавесь опускается.|Marta jääb kausi kõrvale. Kardin vajub paika.",
  alone:
    "Marta closes the outer door. Water moves in the basin.|Марта закрывает наружную дверь. В тазу колышется вода.|Marta sulgeb välisukse. Vesi kausis võbeleb.",
  search:
    "The stone shifts. A purse tied with fresh flax lies beneath it.|Камень поддаётся. Под ним кошель со свежей льняной завязкой.|Kivi liigub. Selle all on värske linase nööriga kukkur.",
  bluff:
    "“Stay here. Leena can fetch him before the wheel stops.”|«Останься. Леена приведёт его, пока колесо не встало».|„Oota siin. Leena toob ta enne, kui ratas seisma jääb.”",
  confirmbluff:
    "Leena returns with a witness. Tomas denied giving leave, but Eda opens the room under supervision.|Леена возвращается со свидетелем. Томас разрешения не давал, но Эда откроет комнату при свидетеле.|Leena tuleb tunnistajaga. Tomas polnud luba andnud, kuid Eda avab ruumi järelevalve all.",
  cellar:
    "Behind the loose stave, steps follow the old millrace beneath the inn.|За неплотной доской ступени уходят под трактир вдоль старого русла.|Lahtise laua taga viivad astmed vana veskikanali kaudu kõrtsi alla.",
  synthesis:
    "Your thumb finds the pause before your eyes reach the words. These sentences were read aloud while their owners still lived. The missing flyleaf carried their dates.|Палец находит паузу прежде, чем глаза доходят до слов. Эти строки читали ещё при жизни людей. На пропавшем листе стояли даты.|Su pöial leiab pausi enne pilku. Neid lauseid loeti ette, kui kõnelejad alles elasid. Kadunud eestlehel olid kuupäevad.",
  endP: "At the open counter you read the dates first. For once the waiting room listens to the small print. Ada lays out a fresh book with two columns.|У открытого стола ты начинаешь с дат. В очереди слушают даже мелкие приписки. Ада раскрывает новую книгу с двумя графами.|Avalikul laual alustad kuupäevadest. Ootajad kuulavad ka väikest kirja. Ada avab kahe veeruga raamatu.",
  endQ: "Alma folds the first letter into her sleeve. Other hands follow, one folded page at a time. The empty shelf belongs to the town. The words belong to the households.|Альма прячет первое письмо в рукав. Другие забирают по листку. Пустая полка принадлежит городу, слова — семьям.|Alma pistab esimese kirja käisesse. Teised võtavad lehehaaval enda omad. Tühi riiul kuulub linnale, sõnad peredele.",
  endS: "Two drops of wax meet over the cord. Ivo writes the names of the witnesses on the wrapper. Outside, a cart goes over the bridge as if nothing needed settling.|Две капли воска смыкаются на шнуре. Иво пишет имена свидетелей. За стеной телега катит по мосту, будто никаких споров не было.|Kaks vahatilka kohtuvad nööril. Ivo märgib ümbrisele tunnistajad. Õues sõidab vanker üle silla, justkui polekski midagi otsustada olnud.",
  beat: "Two taps, a pause. The fiddle answers the phrase.|Два удара, пауза. Скрипка отвечает.|Kaks koputust, paus. Viiul vastab.",
  room: "The boy draws his fiddle case a little closer and sits beside you.|Мальчик подтягивает футляр и садится рядом.|Poiss tõmbab viiulikasti lähemale ja istub su kõrvale.",
  pole: "The cord pulls taut. Rain spills from the awning into the tub.|Верёвка натягивается. Вода с тента хлещет в кадку.|Nöör pinguldub. Varjult valgub vihm tünni.",
  trace:
    "Your fingertip leaves a clear trail. The mist slowly fills it in.|Палец оставляет прозрачную дорожку. Туман снова затягивает её.|Sõrme alla jääb selge rada. Udu täidab selle tasapisi.",
  sketch:
    "A sketch dries between the pages of your album.|Зарисовка сохнет между листами альбома.|Visand kuivab albumilehtede vahel.",
  errand:
    "Three pennies change hands. The packet has reached the counter.|Три пенни меняют владельца. Пакет принят у стола.|Kolm penni vahetavad omanikku. Pakk jõudis letile.",
};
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
  if (/brother|брат|vend|venna|брать/.test(t)) return "brother";
  if (/wage|плат|palk|palga|зарплат/.test(t)) return "wage";
  if (/work|работ|töö|trade/.test(t)) return "work";
  if (/wheel|mill|колес|мельниц|veski|ratas/.test(t)) return "mill";
  if (/hello|привет|tere|здравств/.test(t)) return "greet";
  if (has(s, "voice") && /oren|орен/.test(t)) return "oren";
  return "clarify";
}
export function replyLine(intent: string, s: State) {
  const p = cast[s.dialogue];
  switch (intent) {
    case "conditional":
      return "“If the claim is wrong, who keeps the two pennies? Let us settle the terms first.”|«Если разрешения не было, кому останутся два пенни? Сначала уточним условие».|„Kui luba polnud, kellele jäävad kaks penni? Lepime enne tingimustes kokku.”";
    case "work":
      return ties[s.dialogue] || p.line;
    case "brother":
      return "“Ask at the bread counter. Then ask in a kitchen. You may hear the same word twice.”|«Спроси у хлебного стола. Потом на кухне. Возможно, услышишь то же слово».|„Küsi leivalauast. Siis küsi köögist. Võid sama sõna kaks korda kuulda.”";
    case "wage":
      return "“The name is in the left column. The mark of the one who collected is on the right.”|«Имя слева. Знак получившего — справа».|„Nimi on vasakul. Raha vastuvõtja märk on paremal.”";
    case "mill":
      return "“West, over the bridge. Eda keeps the wheel room.”|«На запад, через мост. За колесом смотрит Эда».|„Läände, üle silla. Rattaruumi hoiab Eda.”";
    case "oren":
      return "“The list calls him a mill hand. I can speak for what I saw, and no further.”|«В списке он работник мельницы. Я отвечаю лишь за то, что видел».|„Loend nimetab teda veskitööliseks. Saan rääkida ainult sellest, mida nägin.”";
    case "clarify":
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
