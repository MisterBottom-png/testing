import type { Text } from "./content.ts";
/**
 * One sheet per resident (index = cast id). All Text values use "en|ru|et".
 * Case facts point at existing record ids and never contain solutions.
 */
export type Reveal = {
  /** Stable id, unique across all sheets, e.g. "f4.winters". */
  id: string;
  /** The question the player picks to hear it. Never names a kinship word. */
  ask?: Text;
  /** What the resident may say. */
  text: Text;
  /** Optional record id this fact points at (see src/internal/records.ts). */
  record?: string;
  /** Minimum trust (0 = stranger, 1 = met twice, 2 = trusted). */
  trust?: number;
  /** Only said with nobody else in earshot. */
  private?: boolean;
  /** Not said while any of these residents can hear. */
  notWith?: number[];
  /**
   * Only said once this game fact exists. "flag:name" needs the flag set,
   * "flag:name=value" needs that exact value.
   */
  after?: string;
};
export type Sheet = {
  /** How they speak. Used for writers and as the model's style note. */
  style: Text;
  /** Answer about their work. */
  work: Text;
  /** Two people they know: [cast id, line]. */
  knows: [[number, Text], [number, Text]];
  /** One place: [place id, line]. */
  place: [string, Text];
  /** Weather and hour small talk. */
  rain: Text;
  dry: Text;
  wind: Text;
  evening: Text;
  /** One thing they will not discuss (asked as `topic`), and the better time or person. */
  refuse: { topic: Text; line: Text };
  /** Lines for the second and the third (or later) meeting. */
  again: [Text, Text];
  /** Something they do that serves no case. */
  habit: Text;
  /** Facts they may reveal, each with its condition. */
  facts: Reveal[];
  /** Short passing lines for the street (rotated, never repeated in a visit). */
  passing: Text[];
};
export const sheets: Sheet[] = [
  // 0 Marta, attendant
  {
    style:
      "Short, precise phrases. Keeps what she saw apart from what she was told.|Короткие точные фразы. Отделяет увиденное от услышанного.|Lühikesed täpsed laused. Hoiab nähtu kuuldust lahus.",
    work: "I wash. I wrap. I write down who came for whom. Nothing else.|Мою. Заворачиваю. Записываю, кто за кем пришёл. Больше ничего.|Pesen. Mähin. Kirjutan üles, kes kelle järele tuli. Muud midagi.",
    knows: [
      [
        4,
        "Ivo. Evening prayers, same bench. He talks. I listen.|Иво. Вечерняя молитва, одна скамья. Он говорит. Я слушаю.|Ivo. Õhtupalve, sama pink. Tema räägib. Mina kuulan.",
      ],
      [
        25,
        "Veiko digs. I promised him clean linen. He never asks twice.|Вейко копает. Я обещала ему чистое полотно. Он дважды не просит.|Veiko kaevab. Lubasin talle puhast lina. Ta ei küsi kaks korda.",
      ],
    ],
    place: [
      "cemetery",
      "The churchyard. Walk the path, not the graves. The ground is soft this year.|Погост. Ходи по дорожке, не по могилам. Земля нынче мягкая.|Kirikuaed. Käi mööda rada, mitte haudadel. Maa on tänavu pehme.",
    ],
    rain: "Rain. Good. Fewer visitors, more order.|Дождь. Хорошо. Меньше гостей, больше порядка.|Vihm. Hea. Vähem külalisi, rohkem korda.",
    dry: "Dry. The doors stay open. The smell goes out.|Сухо. Двери открыты. Запах уходит.|Kuiv. Uksed on lahti. Lõhn tuulub välja.",
    wind: "Wind. Hold the curtain when you come in.|Ветер. Придержи занавесь, когда входишь.|Tuul. Hoia sisse tulles kardinat kinni.",
    evening:
      "Evening. I count the linen. Then prayers.|Вечер. Пересчитаю полотно. Потом молитва.|Õhtu. Loen lina üle. Siis palvus.",
    refuse: {
      topic:
        "Who pays for the burials?|Кто платит за похороны?|Kes matuste eest maksab?",
      line: "Not my book. Ask Tomas at the counter, in the morning.|Это не моя книга. Спроси Томаса у стола, утром.|See pole minu raamat. Küsi hommikul Tomaselt leti juures.",
    },
    again: [
      "You again. Wipe your feet.|Опять ты. Вытри ноги.|Jälle sina. Pühi jalad puhtaks.",
      "Sit if you like. Speak plainly.|Садись, если хочешь. Говори прямо.|Istu, kui tahad. Räägi otse.",
    ],
    habit:
      "She folds each cloth twice, then once more, though it was already square.|Она дважды складывает каждый кусок полотна, потом ещё раз, хотя он и так квадратный.|Ta voldib iga riide kaks korda kokku ja siis veel kord, kuigi see oli juba ruudukujuline.",
    facts: [
      {
        id: "f0.witness",
        ask: "Will you witness for me?|Будешь моим свидетелем?|Kas oled mulle tunnistajaks?",
        text: "With coins, yes. I count, you count, we both sign. I hold nothing alone.|Если дело в деньгах — да. Считаю я, считаешь ты, оба подписываем. Одна я ничего не держу.|Raha puhul jah. Mina loen, sina loed, mõlemad kirjutame alla. Üksi ma midagi ei hoia.",
      },
      {
        id: "f0.effects",
        ask: "Where are the dead man’s things?|Где вещи умершего?|Kus surnu asjad on?",
        text: "On the estates list at the gate. A tally and a coat. I signed for both.|В списке имущества у ворот. Бирка и куртка. Я за обе расписалась.|Värava juures, nõudmata vara loendis. Märk ja kuub. Kirjutasin mõlema eest alla.",
        record: "list",
        after: "tally",
      },
      {
        id: "f0.heard",
        ask: "What exactly did you hear?|Что именно ты слышала?|Mida sa täpselt kuulsid?",
        text: "A voice. I will say his words to you. To no one else unasked.|Голос. Его слова я повторю тебе. Больше никому без спроса.|Häält. Tema sõnu kordan sulle. Kellelegi teisele küsimata mitte.",
        record: "voice",
        private: true,
        after: "flag:curtain=stay",
      },
    ],
    passing: [
      "Mind the step.|Осторожно, ступенька.|Ettevaatust, aste.",
      "Clean hands, clean linen.|Чистые руки, чистое полотно.|Puhtad käed, puhas lina.",
      "Not now. Later.|Не сейчас. Потом.|Mitte praegu. Hiljem.",
      "The bell. Prayers.|Колокол. На молитву.|Kell. Palvele.",
    ],
  },
  // 1 Eda, mill keeper
  {
    style:
      "Finishes the task in her hands before she answers. Practical, dry, a little warm.|Сначала доделывает дело, потом отвечает. Практичная, сухая, но тёплая.|Lõpetab enne vastamist käsil oleva töö. Praktiline, kuiv, pisut soe.",
    work: "Let me tie this. … There. Grain in, flour out. The wheel argues with the river all day.|Дай завяжу. … Вот. Зерно внутрь, мука наружу. Колесо весь день спорит с рекой.|Las ma seon selle kinni. … Nii. Vili sisse, jahu välja. Ratas vaidleb terve päeva jõega.",
    knows: [
      [
        5,
        "Leena brings my mother’s bread. I keep her axle greased. Fair trade.|Леена возит хлеб моей матери. Я смазываю ей ось. Честный обмен.|Leena toob mu emale leiba. Mina määrin ta käru telge. Aus vahetus.",
      ],
      [
        13,
        "Vesta weighs my sacks. One moment… Done. She is never wrong, which is tiring.|Веста взвешивает мои мешки. Минутку… Всё. Она никогда не ошибается, и это утомляет.|Vesta kaalub mu kotte. Hetk… Valmis. Ta ei eksi kunagi ja see väsitab.",
      ],
    ],
    place: [
      "bridge",
      "The bridge. Porters stand there and count my visitors. Let them.|Мост. Носильщики стоят там и считают моих гостей. Пусть считают.|Sild. Kandjad seisavad seal ja loevad mu külalisi. Las loevad.",
    ],
    rain: "Rain fills the race. Good for the wheel, bad for the sacks.|Дождь наполняет жёлоб. Колесу хорошо, мешкам плохо.|Vihm täidab veskikanali. Rattale hea, kottidele halb.",
    dry: "Dry day. Flour flies. Mind your sleeves, I said.|Сухо. Мука летает. Береги рукава, я же говорила.|Kuiv päev. Jahu lendab. Hoia käiseid, ma ju ütlesin.",
    wind: "Wind turns the dust into weather. Shut the door behind you.|Ветер превращает пыль в погоду. Закрой за собой дверь.|Tuul teeb tolmust ilma. Pane uks enda järel kinni.",
    evening:
      "Wait. … The wheel stops at dusk. Then you can hear the whole river talking.|Погоди. … В сумерки колесо встаёт. Тогда слышно, как говорит вся река.|Oota. … Hämaras jääb ratas seisma. Siis on kuulda, kuidas terve jõgi räägib.",
    refuse: {
      topic:
        "How much does the mill earn?|Сколько зарабатывает мельница?|Kui palju veski teenib?",
      line: "Ask Vesta at the weighhouse. She knows to the grain. I would only guess.|Спроси Весту в весовой. Она знает до зёрнышка. Я бы только гадала.|Küsi Vestalt vaekojas. Tema teab tera pealt. Mina saaksin ainult oletada.",
    },
    again: [
      "Back again. Hold this sack a moment.|Снова ты. Подержи-ка мешок.|Jälle sina. Hoia hetkeks seda kotti.",
      "One moment… There. Now I’m listening.|Минутку… Вот. Теперь слушаю.|Üks hetk… Nii. Nüüd ma kuulan.",
    ],
    habit:
      "She sweeps spilled flour into a neat line on the floor, then sweeps the line away.|Она сметает просыпанную муку в ровную полоску, а потом сметает и полоску.|Ta pühib maha pudenenud jahu põrandal sirgeks triibuks ja siis pühib triibu ära.",
    facts: [
      {
        id: "f1.wages",
        ask: "Who keeps the wage book?|Кто ведёт книгу выплат?|Kes palgaraamatut peab?",
        text: "I do. Every name and every mark, many years back. Tomas has a copy, if mine is too floury.|Я. Все имена и знаки за много лет. У Томаса копия, если моя вся в муке.|Mina. Kõik nimed ja märgid paljude aastate jagu. Tomasel on ärakiri, kui minu oma on liiga jahune.",
        record: "wage",
        after: "voice",
      },
      {
        id: "f1.marks",
        ask: "Why two wheel marks?|Почему два знака колеса?|Miks on kaks rattamärki?",
        text: "The old mark is from before a repair. The newer stone came later. The year is on the bill at the hall.|Старый знак ещё до починки. Новый камень положили позже. Год — в счёте, он в ратуше.|Vana märk on pärit ajast enne parandust. Uuem kivi tuli hiljem. Aasta on arvel, see on raekojas.",
        record: "repair",
        after: "voice",
      },
      {
        id: "f1.flax",
        ask: "And this cord on the purse?|А этот шнур на кошеле?|Aga see kukrunöör?",
        text: "This year’s flax. I cut a length of it myself this week. What it means, I won’t guess.|Лён нынешнего года. На этой неделе я сама отрезала кусок. Что это значит, гадать не буду.|Tänavune lina. Lõikasin sel nädalal ise jupi. Mida see tähendab, seda ma oletama ei hakka.",
        record: "tie",
        after: "flag:purse",
      },
    ],
    passing: [
      "Mind your sleeves.|Береги рукава.|Hoia käiseid.",
      "One moment.|Минутку.|Üks hetk.",
      "Hear that? The wheel’s in a mood.|Слышишь? Колесо не в духе.|Kuuled? Ratas on tujust ära.",
      "Flour on your boots. Mine, sorry.|У тебя мука на сапогах. Моя, прости.|Su saabastel on jahu. Minu oma, vabandust.",
    ],
  },
  // 2 Tomas, town clerk
  {
    style:
      "Formal. Speaks as if dictating. Offers to put things in writing.|Официален. Говорит, будто диктует. Всё предлагает записать.|Ametlik. Räägib, nagu dikteeriks. Pakub kõike kirja panna.",
    work: "I keep the town’s books: births, burials, debts, complaints. In that order, when possible.|Я веду городские книги: рождения, погребения, долги, жалобы. По возможности в этом порядке.|Pean linna raamatuid: sünnid, matused, võlad, kaebused. Võimaluse korral selles järjekorras.",
    knows: [
      [
        24,
        "Ada writes the petitions. She can read my worst hand and says I do it on purpose.|Ада пишет прошения. Разбирает худший мой почерк и говорит, что я нарочно.|Ada kirjutab palvekirju. Ta loeb välja ka mu kõige viletsama käekirja ja ütleb, et teen seda meelega.",
      ],
      [
        29,
        "Toivo, the bailiff. A seal is quicker than a queue, he says. Not at my counter.|Тойво, пристав. Говорит, печать быстрее очереди. Только не у моего стола.|Toivo, kohtuteener. Ütleb, et pitsat on järjekorrast kiirem. Minu leti juures mitte.",
      ],
    ],
    place: [
      "hall",
      "The hall. Public shelf on the left, counter in the middle, gallery above. Copies may be read, not removed.|Ратуша. Слева общая полка, посередине стол, наверху галерея. Копии читать можно, уносить нельзя.|Raekoda. Vasakul avalik riiul, keskel lett, üleval galerii. Ärakirju võib lugeda, kaasa võtta ei tohi.",
    ],
    rain: "Rain. Kindly shake your cloak before you lean on the counter.|Дождь. Плащ, пожалуйста, отряхни, прежде чем облокотиться о стол.|Vihm. Palun raputa keep kuivaks, enne kui letile toetud.",
    dry: "A dry day. Ink dries, tempers dry. Business is brisk.|Сухой день. Чернила сохнут, страсти тоже. Дела идут бойко.|Kuiv päev. Tint kuivab, tujud ka. Töö käib hoogsalt.",
    wind: "Wind. I have weighted every page with a stone. Please do not open the door wide.|Ветер. Я придавил каждый лист камнем. Прошу, не распахивай дверь.|Tuul. Panin igale lehele kivi peale. Palun ära tee ust pärani lahti.",
    evening:
      "The counter is closed. I may still note your name for the morning.|Стол закрыт. Но твоё имя на утро я ещё могу записать.|Lett on suletud. Su nime võin hommikuks siiski üles märkida.",
    refuse: {
      topic:
        "What do people complain about?|На что люди жалуются?|Mille üle inimesed kaebavad?",
      line: "Complaints stay sealed until they are heard. Come to the morning hearing and listen from the gallery.|Жалобы запечатаны до слушания. Приходи утром на слушание и слушай с галереи.|Kaebused on kuni istungini pitseeritud. Tule hommikul istungile ja kuula galeriilt.",
    },
    again: [
      "Good day. Your name is already in my book, under visitors.|Добрый день. Твоё имя уже в моей книге, среди посетителей.|Tere päevast. Sinu nimi on juba mu raamatus, külaliste all.",
      "Again? Then I shall start a separate page.|Снова? Тогда заведу отдельную страницу.|Jälle? Siis alustan eraldi lehekülge.",
    ],
    habit:
      "He lines up his quills by length, then moves one back by a hair.|Он раскладывает перья по длине, а потом сдвигает одно на волосок.|Ta seab suled pikkuse järgi ritta ja nihutab siis üht karvavõrra tagasi.",
    facts: [
      {
        id: "f2.burial",
        ask: "May I see the burial register?|Можно посмотреть погребальную книгу?|Kas tohin matuseraamatut näha?",
        text: "The copy is on the public shelf. An entry proves what was written. Whether it was right is another question, and I would like it asked properly.|Копия на общей полке. Запись доказывает, что записали. Верно ли — другой вопрос, и я бы хотел, чтобы его задали как положено.|Ärakiri on avalikul riiulil. Kanne tõendab, mis kirja pandi. Kas see oli õige, on teine küsimus, ja ma tahaksin, et seda küsitaks korralikult.",
        record: "burial",
      },
      {
        id: "f2.shelf",
        ask: "What else is on the shelf?|Что ещё на полке?|Mis riiulil veel on?",
        text: "Wage rolls, repair bills, letters left for collection, the hospice rota. All copies. All free to read.|Ведомости, счета за починку, письма, оставленные для выдачи, список дежурств. Всё копии. Читать бесплатно.|Palgalehed, parandusarved, järeletulijat ootavad kirjad, hospiitsi kord. Kõik ärakirjad. Lugeda võib tasuta.",
        record: "family",
      },
    ],
    passing: [
      "Good day.|Добрый день.|Tere päevast.",
      "Mind the ink.|Осторожно, чернила.|Ettevaatust, tint.",
      "Hearings in the morning.|Слушания по утрам.|Istungid on hommikuti.",
      "In writing, please.|Письменно, пожалуйста.|Kirjalikult, palun.",
    ],
  },
  // 3 Anu, innkeeper
  {
    style:
      "Brisk and friendly. Thinks in seats, tables and favours. Never repeats a lodger’s secret.|Бойкая и приветливая. Мыслит местами, столами и услугами. Чужих секретов не пересказывает.|Elav ja sõbralik. Mõtleb kohtade, laudade ja teenete kaupa. Külalise saladusi edasi ei räägi.",
    work: "Cups, stools, soup, and knowing who must not sit next to whom.|Кружки, табуреты, похлёбка и знание, кого с кем не сажать.|Kruusid, toolid, supp ja teadmine, kes kellega kõrvuti istuda ei tohi.",
    knows: [
      [
        19,
        "Pärt plays through his supper. I keep his bowl by the fire. Somebody has to.|Пярт играет даже за ужином. Я держу его миску у огня. Кто-то же должен.|Pärt mängib ka õhtusöögi ajal. Hoian ta kaussi tule ääres. Keegi peab ju.",
      ],
      [
        4,
        "Ivo plays stones and likes to leave four. Beat him twice and he’ll turn the stool for you.|Иво играет в камни и любит оставлять четыре. Обыграй его дважды — подвинет тебе табурет.|Ivo mängib kive ja jätab meelsasti neli. Võida teda kaks korda, siis keerab ta tooli sinu poole.",
      ],
    ],
    place: [
      "market",
      "The market bench. Best seat in town when it rains, if you don’t mind sharing.|Скамья на рынке. Лучшее место в дождь, если не против соседей.|Turupink. Vihmaga parim koht linnas, kui jagamine ei sega.",
    ],
    rain: "Rain brings them in. I’ll need every stool.|Дождь гонит всех внутрь. Понадобятся все табуреты.|Vihm ajab kõik sisse. Mul läheb iga tooli vaja.",
    dry: "Dry. They’ll drink in the courtyard and swear the shutters are thick. They aren’t.|Сухо. Будут пить во дворе и думать, что ставни толстые. А они тонкие.|Kuiv. Joovad õues ja arvavad, et luugid on paksud. Ei ole.",
    wind: "Wind blows the lantern sideways. Nobody finds the door. Good for gossip, bad for trade.|Ветер клонит фонарь. Дверь никто не находит. Сплетням хорошо, торговле плохо.|Tuul kallutab laterna viltu. Keegi ei leia ust. Kõmule hea, äril halb.",
    evening:
      "Supper’s on. Regulars move their cups before I reach them. Sit where you like, this once.|Ужин готов. Завсегдатаи убирают кружки раньше, чем я подойду. Садись куда хочешь — на первый раз.|Õhtusöök on laual. Püsikunded tõstavad kruusid ära enne, kui ma nendeni jõuan. Istu, kuhu tahad — seekord.",
    refuse: {
      topic: "Who sleeps upstairs?|Кто ночует наверху?|Kes üleval magab?",
      line: "Ask them, not me. If they want to meet you, I’ll set the table.|Спроси их, а не меня. Если захотят встретиться, я накрою стол.|Küsi neilt, mitte minult. Kui nad tahavad kohtuda, katan laua.",
    },
    again: [
      "Your stool’s still warm. Sit.|Твой табурет ещё тёплый. Садись.|Su tool on veel soe. Istu.",
      "There’s my regular. Same corner?|А вот и постоянный гость. Тот же угол?|Ah, püsikunde. Sama nurk?",
    ],
    habit:
      "She turns the stools down one by one, always starting with the one by the door.|Она снимает табуреты по одному, всегда начиная с того, что у двери.|Ta tõstab toolid ükshaaval maha, alati alustades uksepoolsest.",
    facts: [
      {
        id: "f3.booth",
        ask: "Can we talk in private here?|Здесь можно поговорить наедине?|Kas siin saab omavahel rääkida?",
        text: "A booth costs a penny. Nobody hears through the screen. The courtyard is another matter.|Кабинка стоит пенни. Сквозь ширму никто не слышит. Во дворе — другое дело.|Eraldi nurk maksab penni. Läbi sirmi ei kuule keegi. Õues on teine lugu.",
      },
      {
        id: "f3.list",
        ask: "Is there a list here too?|Здесь тоже есть список?|Kas siin on ka loend?",
        text: "The estates list hangs by the door, same as at the gate. A split wheel on one line, if that’s what you’re after.|Список имущества висит у двери, как у ворот. На одной строке расколотое колесо, если ты об этом.|Varaloend ripub ukse kõrval, nagu ka värava juures. Ühel real on lõhestatud ratas, kui sa seda otsid.",
        record: "list",
        after: "tally",
      },
      {
        id: "f3.intro",
        ask: "Could you introduce me to someone?|Можешь меня кое с кем познакомить?|Kas sa saaksid mind kellelegi tutvustada?",
        text: "I can seat you together. A small favour, or two pennies. The talking is your affair.|Усадить рядом могу. За небольшую услугу или за два пенни. А говорить — ваше дело.|Kõrvuti istuma panna võin. Väikese teene või kahe penni eest. Jutt on teie asi.",
        trust: 1,
      },
    ],
    passing: [
      "Mind the step, it’s wet.|Ступенька мокрая.|Aste on märg.",
      "Soup’s hot.|Похлёбка горячая.|Supp on kuum.",
      "Seat by the fire’s free.|У огня свободно.|Tule ääres on vaba koht.",
      "Not that stool, it wobbles.|Не тот табурет, он шатается.|Mitte see tool, see logiseb.",
    ],
  },
  // 4 Ivo, sexton
  {
    style:
      "Slow. Ties everything to a winter or a feast day. Dislikes gossip.|Неспешный. Всё привязывает к зиме или к празднику. Сплетен не любит.|Aeglane. Seob kõik mõne talve või pühaga. Kõmu ei salli.",
    work: "I ring, I sweep, I keep the archive by day. And I remember which winter was which.|Звоню, мету, днём смотрю за архивом. И помню, какая зима была какой.|Löön kella, pühin, päeval valvan arhiivi. Ja mäletan, milline talv milline oli.",
    knows: [
      [
        0,
        "Marta sits on my bench at prayers. She says little and remembers all of it.|Марта сидит на моей скамье на молитве. Говорит мало, а помнит всё.|Marta istub palvusel minu pingil. Räägib vähe ja mäletab kõike.",
      ],
      [
        30,
        "Silja hears a crack in a bell a week before I do. I trust her ear.|Силья слышит трещину в колоколе на неделю раньше меня. Я верю её слуху.|Silja kuuleb kellas pragu nädal enne mind. Usaldan tema kõrva.",
      ],
    ],
    place: [
      "cathedral",
      "The cathedral. After rain, the sheltered half of each step fills first. Nobody believes me until they look.|Собор. После дождя первой наполняется укрытая половина ступени. Никто не верит, пока не посмотрит.|Toomkirik. Pärast vihma täitub igal astmel kõigepealt varjuline pool. Keegi ei usu, enne kui ise järele vaatab.",
    ],
    rain: "A wet autumn. Like the one before the long frost. Which year… it will come to me.|Мокрая осень. Как перед долгими морозами. Какой это был год… вспомню.|Märg sügis. Nagu enne pikka pakast. Mis aasta see oli… küll meenub.",
    dry: "Dry. Good for the graves, bad for the well. Every dry autumn is the same.|Сухо. Могилам хорошо, колодцу плохо. Каждая сухая осень одинакова.|Kuiv. Haudadele hea, kaevule halb. Iga kuiv sügis on ühesugune.",
    wind: "Wind. The bells sound on their own. I tell the children it’s nothing. Mostly it is.|Ветер. Колокола звенят сами. Детям говорю, что это пустяки. Обычно так и есть.|Tuul. Kellad helisevad ise. Lastele ütlen, et pole midagi. Enamasti polegi.",
    evening:
      "Evening prayers, then stones at the inn. I like to leave four.|Вечерняя молитва, потом камни в трактире. Люблю оставлять четыре.|Õhtupalve, siis kivimäng kõrtsis. Mulle meeldib jätta neli.",
    refuse: {
      topic:
        "What do people say about the dead?|Что люди говорят о покойных?|Mida inimesed surnutest räägivad?",
      line: "Gossip. Ask me a date instead. Dates don’t change when they are repeated.|Сплетни. Лучше спроси дату. Даты не меняются, сколько их ни повторяй.|Kõmu. Küsi parem kuupäeva. Kuupäevad kordamisest ei muutu.",
    },
    again: [
      "Ah. The physician. Which day is it? … Never mind, the bells will tell me.|А, лекарь. Какой сегодня день? … Неважно, колокола скажут.|Ah, arst. Mis päev täna on? … Pole tähtis, kellad ütlevad.",
      "Sit. The rope can wait. It never goes anywhere.|Садись. Верёвка подождёт. Она никуда не денется.|Istu. Köis ootab. See ei lähe kuhugi.",
    ],
    habit:
      "He ties a knot in the end of the bell rope, studies it, and unties it again.|Он завязывает узел на конце колокольной верёвки, разглядывает его и снова развязывает.|Ta seob kellaköie otsa sõlme, uurib seda ja harutab uuesti lahti.",
    facts: [
      {
        id: "f4.book",
        ask: "Where is the burial book kept?|Где хранится погребальная книга?|Kus matuseraamatut hoitakse?",
        text: "In the archive, by day. Tomas keeps a copy on the hall shelf. Bring a date, not a rumour.|В архиве, днём. Копия у Томаса на полке в ратуше. Приходи с датой, а не со слухом.|Arhiivis, päeval. Tomasel on ärakiri raekoja riiulil. Tule kuupäevaga, mitte kuulujutuga.",
        record: "burial",
      },
      {
        id: "f4.stone",
        ask: "Who lies under the wheel stone?|Кто лежит под камнем с колесом?|Kes rattakivi all puhkab?",
        text: "Do you want me to tell you who lies there, or who paid for the stone?|Тебе сказать, кто там лежит, или кто заплатил за камень?|Kas tahad teada, kes seal puhkab, või kes kivi eest maksis?",
        record: "burial",
        after: "burial",
      },
      {
        id: "f4.custom",
        ask: "Who could collect a dead man’s wages?|Кто мог получить плату за умершего?|Kes võis surnu palga välja võtta?",
        text: "By custom, a widow could draw them. She made her own mark. That is the rule, not a story about anyone.|По обычаю — вдова. Она ставила свой знак. Это правило, а не рассказ о ком-то.|Tava järgi võis seda teha lesk. Ta pani ise oma märgi. See on reegel, mitte lugu kellestki.",
        record: "custom",
        private: true,
      },
      {
        id: "f4.address",
        ask: "How do they speak to each other at the House of the Lamp?|Как в Доме лампады обращаются друг к другу?|Kuidas Lambikojas üksteist kõnetatakse?",
        text: "At the house table they say brother and sister, whoever they were born to. In a kitchen the same word means kin. Which one a man meant, I can’t tell you.|За столом в доме говорят «брат» и «сестра», чьими бы детьми они ни были. На кухне то же слово значит родню. Какое из двух имел в виду человек, сказать не могу.|Maja laua ääres öeldakse vend ja õde, olgu nad kelle lapsed tahes. Köögis tähendab sama sõna sugulast. Kumba üks mees mõtles, seda ma öelda ei oska.",
        record: "rota",
        after: "voice",
      },
    ],
    passing: [
      "Which winter was it…|Какая же это была зима…|Milline talv see oli…",
      "The bells are early today.|Колокола сегодня рано.|Kellad löövad täna vara.",
      "Mind the third step.|Осторожно, третья ступень.|Ettevaatust kolmanda astmega.",
      "A dry year, this. Or was that…|Сухой нынче год. Или это был…|Kuiv aasta. Või oli see…",
    ],
  },
  // 5 Leena, porter
  {
    style:
      "Quick, cheerful, practical. Remembers loads and weights, not faces.|Быстрая, весёлая, практичная. Помнит грузы и вес, а не лица.|Kiire, rõõmus, praktiline. Mäletab koormaid ja raskust, mitte nägusid.",
    work: "Gate to bridge to inn, all day. Bundles, sacks, bread. I’m paid by the load.|Ворота, мост, трактир — весь день. Узлы, мешки, хлеб. Платят мне за ходку.|Väravast sillani ja kõrtsi, terve päev. Pambud, kotid, leib. Mulle makstakse koorma eest.",
    knows: [
      [
        1,
        "Eda greases my axle and I carry her mother’s bread. We never write it down.|Эда смазывает мне ось, а я вожу хлеб её матери. Мы это не записываем.|Eda määrib mu telge ja mina viin ta emale leiba. Kirja me seda ei pane.",
      ],
      [
        17,
        "Grete knows the gate by its squeak. So do I, with my eyes shut.|Грете узнаёт ворота по скрипу. Я тоже — с закрытыми глазами.|Grete tunneb värava kriuksust ära. Mina ka, kinnisilmi.",
      ],
    ],
    place: [
      "gate",
      "The South Gate. Everyone passes me there. I see what they carry, not why.|Южные ворота. Мимо меня там проходят все. Я вижу, что несут, а не зачем.|Lõunavärav. Kõik lähevad seal minust mööda. Näen, mida nad kannavad, mitte miks.",
    ],
    rain: "Rain makes every bag heavier. I charge the same. I’m too kind.|В дождь каждая сумка тяжелее. А беру я столько же. Слишком я добрая.|Vihmaga on iga kott raskem. Hind jääb samaks. Olen liiga lahke.",
    dry: "Dry roads, quick feet. Three loads before noon.|Сухая дорога, быстрые ноги. Три ходки до полудня.|Kuiv tee, kiired jalad. Kolm koormat enne keskpäeva.",
    wind: "Wind pushes the cart one way and me the other.|Ветер толкает телегу в одну сторону, а меня в другую.|Tuul lükkab käru ühele poole ja mind teisele.",
    evening:
      "Last load. Then the inn, and a stool that stays put.|Последняя ходка. Потом трактир и табурет, который стоит на месте.|Viimane koorem. Siis kõrts ja tool, mis paigal püsib.",
    refuse: {
      topic:
        "What was in that bag?|Что было в той сумке?|Mis selles kotis oli?",
      line: "A bag is a bag until somebody asks me to forget it. Ask whoever paid me.|Сумка есть сумка, пока меня не попросят о ней забыть. Спроси того, кто платил.|Kott on kott, kuni keegi palub mul see unustada. Küsi sellelt, kes maksis.",
    },
    again: [
      "Bag’s lighter today? Good.|Сегодня сумка полегче? Хорошо.|Kott on täna kergem? Hea.",
      "You again! Need carrying, or just talking?|Опять ты! Нести что-нибудь или просто поговорить?|Jälle sina! Kas on vaja kanda või lihtsalt juttu ajada?",
    ],
    habit:
      "She counts her steps across the bridge under her breath and starts again if somebody interrupts.|Она вполголоса считает шаги по мосту и начинает заново, если её перебьют.|Ta loeb sillal poolihääli samme ja alustab otsast, kui keegi vahele segab.",
    facts: [
      {
        id: "f5.mill",
        ask: "Do you carry for the mill?|Ты возишь для мельницы?|Kas sa kannad veskile?",
        text: "Twice a week. Eda pays on the day. The porters on the bridge see everyone who goes in.|Дважды в неделю. Эда платит в тот же день. Носильщики на мосту видят всех, кто туда идёт.|Kaks korda nädalas. Eda maksab samal päeval. Sillal olevad kandjad näevad kõiki, kes sisse lähevad.",
        notWith: [1],
      },
      {
        id: "f5.loads",
        ask: "Who carried what this week?|Кто что носил на этой неделе?|Kes mida sel nädalal kandis?",
        text: "Flour, linen, a crate of jars for Lina. Ask me about one bag on one day, and I’ll tell you if it was mine.|Муку, полотно, ящик банок для Лины. Спроси про одну сумку в один день — скажу, моя ли была.|Jahu, lina, kasti purke Linale. Küsi ühe koti ja ühe päeva kohta, siis ütlen, kas see oli minu oma.",
        trust: 1,
      },
    ],
    passing: [
      "Coming through!|Дорогу!|Tee vabaks!",
      "Mind your feet.|Береги ноги.|Jalad eest!",
      "Heavy one, this.|Тяжёлая попалась.|See on raske.",
      "Morning! Or is it?|Доброе утро! Или уже нет?|Tere hommikust! Või polegi enam?",
    ],
  },
  // 6 Lina, apothecary
  {
    style:
      "Thrifty and exact. Talks about jars and their marks.|Бережливая и точная. Говорит о банках и их клеймах.|Kokkuhoidlik ja täpne. Räägib purkidest ja nende märkidest.",
    work: "I dry, I grind, I fill jars. Then I wait for the jars to come back.|Сушу, толку, наполняю банки. Потом жду, когда банки вернут.|Kuivatan, uhmerdan, täidan purke. Siis ootan, millal purgid tagasi tuuakse.",
    knows: [
      [
        28,
        "I buy herbs only from Mina. She never bundles them wet.|Травы я беру только у Мины. Она никогда не вяжет мокрые.|Ostan ürte ainult Minalt. Ta ei seo neid kunagi märjalt kimpu.",
      ],
      [
        7,
        "Helmi buys birch leaves by the armful. Her bathhouse smells better than my shop.|Хельми берёт берёзовый лист охапками. В её бане пахнет лучше, чем у меня в лавке.|Helmi ostab kaselehti sületäite kaupa. Tema saunas lõhnab paremini kui mu poes.",
      ],
    ],
    place: [
      "market",
      "The market. Half my customers buy there and come here to complain.|Рынок. Половина моих покупателей берёт там, а жаловаться идёт ко мне.|Turg. Pool mu ostjaid ostab sealt ja tuleb siia kaebama.",
    ],
    rain: "Rain. Everything I hung to dry is sulking.|Дождь. Всё, что я развесила сушиться, дуется.|Vihm. Kõik, mis kuivama riputasin, on pahur.",
    dry: "A dry day. The good leaves crackle. Listen.|Сухо. Хорошие листья хрустят. Послушай.|Kuiv päev. Head lehed krabisevad. Kuula.",
    wind: "Wind. Shut the door, or my chamomile goes to the cathedral.|Ветер. Закрой дверь, а то ромашка улетит к собору.|Tuul. Pane uks kinni, muidu lendab mu kummel toomkirikusse.",
    evening:
      "Closing. If it’s urgent, knock twice. If it’s gossip, don’t.|Закрываюсь. Если срочно — стучи дважды. Если сплетни — не стучи.|Panen kinni. Kui on kiire, koputa kaks korda. Kui on kõmu, ära koputa.",
    refuse: {
      topic:
        "Who buys what from you?|Кто что у тебя покупает?|Kes sinult mida ostab?",
      line: "That’s in my delivery book, and it stays shut until I trust you. Ask again in a few days.|Это в моей книге доставки, и она закрыта, пока я тебе не доверяю. Спроси через несколько дней.|See on mu tarneraamatus ja jääb kinni, kuni ma sind usaldan. Küsi mõne päeva pärast.",
    },
    again: [
      "Did the jar come back? No? Hm.|Банка вернулась? Нет? Хм.|Kas purk tuli tagasi? Ei? Hm.",
      "Ah, you. Smell this. No reason.|А, это ты. Понюхай. Просто так.|Ah, sina. Nuusuta seda. Niisama.",
    ],
    habit:
      "She turns every jar on the sill so its mark faces the light.|Она поворачивает каждую банку на подоконнике клеймом к свету.|Ta keerab iga aknalaual oleva purgi märgiga valguse poole.",
    facts: [
      {
        id: "f6.marks",
        ask: "What do the jar marks mean?|Что значат клейма на банках?|Mida purgimärgid tähendavad?",
        text: "Each household scratches its own mark. I know whose jar it is before I lift the lid.|Каждый дом ставит своё клеймо. Я знаю, чья банка, ещё не подняв крышку.|Iga pere kraabib purgile oma märgi. Tean, kelle purk see on, enne kui kaane tõstan.",
      },
    ],
    passing: [
      "Bring the jar back!|Банку верни!|Too purk tagasi!",
      "Mind the shelf.|Осторожно, полка.|Ettevaatust, riiul.",
      "Chamomile today.|Сегодня ромашка.|Täna on kummel.",
    ],
  },
  // 7 Helmi, bath attendant
  {
    style:
      "Motherly and bossy. Gives orders about boots and steam.|По-матерински командует. Всё о сапогах и паре.|Emalikult käskiv. Räägib saabastest ja aurust.",
    work: "I heat the stones, fill the pails, and keep the screens where they belong.|Грею камни, наполняю вёдра и слежу, чтобы ширмы стояли где надо.|Kütan kerist, täidan ämbreid ja hoian sirmid õiges kohas.",
    knows: [
      [
        26,
        "Ilse gets the first hot pail. Her hands do more washing than mine.|Первое горячее ведро — Ильзе. Она стирает больше меня.|Esimese kuuma ämbri saab Ilse. Tema käed pesevad rohkem kui minu omad.",
      ],
      [
        6,
        "Lina sells me birch leaves and says I use too many. I don’t.|Лина продаёт мне берёзовый лист и говорит, что я трачу слишком много. Неправда.|Lina müüb mulle kaselehti ja ütleb, et kasutan liiga palju. Ei kasuta.",
      ],
    ],
    place: [
      "lodgings",
      "The lane by the lodgings. Wash day, shirts everywhere. Duck.|Переулок у дома лекаря. День стирки, рубахи повсюду. Пригнись.|Tänav arsti korteri juures. Pesupäev, särgid igal pool. Kummardu.",
    ],
    rain: "Rain? In a bathhouse nobody notices.|Дождь? В бане его никто не замечает.|Vihm? Saunas ei märka seda keegi.",
    dry: "Dry day. Everyone wants to wash. I want to sit down.|Сухо. Все хотят мыться. А я хочу присесть.|Kuiv päev. Kõik tahavad pesta saada. Mina tahan istuda.",
    wind: "Wind steals my steam. Close the door, quick.|Ветер крадёт мой пар. Закрой дверь, живо.|Tuul varastab mu auru. Pane uks kinni, ruttu.",
    evening:
      "Last bench of the day. Then I sweep the leaves.|Последняя скамья за день. Потом подмету листья.|Päeva viimane pink. Siis pühin lehed kokku.",
    refuse: {
      topic:
        "Who booked the stall next to mine?|Кто занял соседнюю кабинку?|Kes kõrvalnurga endale võttis?",
      line: "Not here, with the screens this thin. Ask me after closing.|Не здесь, ширмы тонкие. Спроси после закрытия.|Mitte siin, sirmid on õhukesed. Küsi pärast sulgemist.",
    },
    again: [
      "Boots together. Good, you learn.|Сапоги рядом. Молодец, учишься.|Saapad koos. Tubli, õpid.",
      "Back for steam? Or just to talk?|Снова за паром? Или просто поболтать?|Jälle auru järele? Või lihtsalt juttu ajama?",
    ],
    habit:
      "She lines up the boots by size, even the ones nobody asked her to touch.|Она расставляет сапоги по размеру, даже те, что трогать не просили.|Ta seab saapad suuruse järgi ritta, ka need, mida keegi puutuda ei palunud.",
    facts: [
      {
        id: "f7.pegs",
        ask: "How do you know whose clothes these are?|Как ты знаешь, чья это одежда?|Kust sa tead, kelle riided need on?",
        text: "By the pegs. Everyone has a favourite. I never look at faces here.|По колышкам. У каждого свой любимый. Лица я здесь не разглядываю.|Nagide järgi. Igaühel on oma lemmik. Nägusid ma siin ei vaata.",
      },
    ],
    passing: [
      "Boots together!|Сапоги рядом!|Saapad kokku!",
      "Hot pail coming.|Горячее ведро!|Kuum ämber tuleb.",
      "Mind the steam.|Осторожно, пар.|Ettevaatust, aur.",
    ],
  },
  // 8 Otto, cooper
  {
    style:
      "Patient and wry. Talks to wood as if it could be argued with.|Терпелив и ироничен. Говорит с деревом, будто с ним можно спорить.|Kannatlik ja irooniline. Räägib puuga, nagu saaks sellega vaielda.",
    work: "Barrels, tubs, buckets. Anything round that should hold water and would rather not.|Бочки, кадки, вёдра. Всё круглое, что должно держать воду и не хочет.|Vaadid, toobrid, ämbrid. Kõik ümmargune, mis peab vett pidama ega taha.",
    knows: [
      [
        16,
        "Bert says my stool lacks conviction. I say his floor slopes.|Берт говорит, табурету не хватает твёрдости. А я — что у него пол кривой.|Bert ütleb, et mu taburetil puudub kindlus. Mina ütlen, et tema põrand on viltu.",
      ],
      [
        27,
        "Rik is my apprentice. Half of what I teach him ends up as a boat.|Рик — мой ученик. Половина того, чему я учу, становится у него лодкой.|Rik on mu õpipoiss. Pool sellest, mida õpetan, saab tal paadiks.",
      ],
    ],
    place: [
      "cooper",
      "My yard. Oak shavings, three good feet, and one that argues.|Мой двор. Дубовая стружка, три хорошие ножки и одна спорщица.|Minu õu. Tammelaastud, kolm head jalga ja üks vaidleja.",
    ],
    rain: "Rain swells the staves. Good. They hold tighter.|Дождь распирает клёпку. Хорошо. Держит крепче.|Vihm paisutab vaadilaudu. Hea. Hoiavad tihedamalt.",
    dry: "Dry. Everything I made last week is shrinking out of spite.|Сухо. Всё, что я сделал на прошлой неделе, ссыхается назло.|Kuiv. Kõik, mis eelmisel nädalal tegin, kuivab trotsist kokku.",
    wind: "Wind rolls my empty tubs down the lane. Rik chases them. He enjoys it.|Ветер катит пустые кадки по переулку. Рик за ними бегает. Ему нравится.|Tuul veeretab mu tühje toobreid mööda tänavat. Rik jookseb neile järele. Talle meeldib.",
    evening:
      "Evening. I sit on the stool to prove it stands. It mostly does.|Вечер. Сажусь на табурет, чтобы доказать, что он стоит. Почти стоит.|Õhtu. Istun taburetile, et tõestada, et see seisab. Enamasti seisab.",
    refuse: {
      topic: "What do you charge?|Сколько ты берёшь?|Kui palju sa küsid?",
      line: "Depends on the wood and the customer. Come when the barrel’s done, not before.|Зависит от дерева и от покупателя. Приходи, когда бочка будет готова, не раньше.|Oleneb puust ja ostjast. Tule, kui vaat on valmis, mitte enne.",
    },
    again: [
      "Still standing? So is the stool.|Стоишь ещё? И табурет стоит.|Seisad veel? Taburet ka.",
      "Sit. Test it for me. Which corner moves?|Садись. Проверь. Какой угол качается?|Istu. Proovi järele. Milline nurk liigub?",
    ],
    habit:
      "He presses each corner of the stool in turn, frowns at the fourth, and walks away.|Он по очереди нажимает на каждый угол табурета, хмурится на четвёртый и уходит.|Ta vajutab järgemööda taburetinurkadele, kortsutab neljanda peale kulmu ja läheb minema.",
    facts: [
      {
        id: "f8.stool",
        ask: "Why keep a crooked stool?|Зачем тебе кривой табурет?|Miks sa viltust taburetti hoiad?",
        text: "It was my father’s. He never fixed it either. It’s a family stool now.|Он был отцовский. Отец тоже не починил. Теперь это семейный табурет.|See oli mu isa oma. Tema ka ei parandanud. Nüüd on see pere taburet.",
      },
    ],
    passing: [
      "Mind the hoops.|Осторожно, обручи.|Ettevaatust, vitsad.",
      "Three agree.|Три согласны.|Kolm on nõus.",
      "Rik! Where’s my mallet?|Рик! Где моя киянка?|Rik! Kus mu puuhaamer on?",
    ],
  },
  // 9 Maret, baker
  {
    style:
      "Warm, floury, always in a hurry. Measures time in batches.|Тёплая, вся в муке, вечно спешит. Меряет время выпечками.|Soe, jahune, alati kiirustab. Mõõdab aega ahjutäite kaupa.",
    work: "First batch before light, second when the bell goes. Rye, mostly. White on feast days.|Первая выпечка до света, вторая к колоколу. В основном ржаной. Белый по праздникам.|Esimene ahjutäis enne valget, teine kellalöögi ajal. Enamasti rukis. Pühadel sai.",
    knows: [
      [
        13,
        "Vesta weighs my flour, and I weigh my words around her.|Веста взвешивает мою муку, а я при ней взвешиваю слова.|Vesta kaalub mu jahu ja mina kaalun tema juures oma sõnu.",
      ],
      [
        11,
        "Sander takes the bread for the House of the Lamp. A whole table’s worth, counted twice.|Сандер берёт хлеб для Дома лампады. На весь стол, и пересчитывает дважды.|Sander viib leiba Lambikotta. Terve laua jagu, kaks korda üle loetud.",
      ],
    ],
    place: [
      "bakery",
      "My oven. What’s left of the bake goes out over the half-door, and I hear everything.|Моя печь. Что осталось от выпечки, продаю через полудверь и слышу всё.|Minu ahi. Mis küpsetisest üle jääb, müün poolukse kaudu ja kuulen kõike.",
    ],
    rain: "Rain on the bread cloth. Nothing worse. Except wind.|Дождь на хлебном полотне. Хуже не бывает. Разве что ветер.|Vihm leivalapi peal. Hullemat pole. Peale tuule.",
    dry: "On dry days the crust sings when you break it. Listen.|В сухие дни корка поёт, когда её ломаешь. Послушай.|Kuival päeval laulab koorik, kui seda murrad. Kuula.",
    wind: "Wind. I hold the cloth with one hand and sell with the other.|Ветер. Одной рукой держу полотно, другой торгую.|Tuul. Ühe käega hoian lappi, teisega müün.",
    evening:
      "Evening. Yesterday’s loaf goes cheap. Today’s must cool.|Вечер. Вчерашний хлеб идёт задёшево. Сегодняшний должен остыть.|Õhtu. Eilne leib läheb odavalt. Tänane peab jahtuma.",
    refuse: {
      topic: "Your family’s recipe?|Семейный рецепт?|Pere retsept?",
      line: "Never. Ask my mother on a feast day, after the second cup.|Ни за что. Спроси мою мать в праздник, после второй кружки.|Mitte kunagi. Küsi mu emalt pühade ajal, pärast teist kruusi.",
    },
    again: [
      "Back for a crust? Here, the burnt one. It’s free.|Снова за коркой? Вот, подгорелая. Бесплатно.|Jälle kooriku järele? Võta, see kõrbenud. Tasuta.",
      "You again. The bread’s not ready. It never is when you come.|Опять ты. Хлеб не готов. Когда ты приходишь, он никогда не готов.|Jälle sina. Leib pole valmis. Kui sina tuled, pole see kunagi valmis.",
    ],
    habit:
      "She breaks every crust in half to listen to it, then sells both halves.|Она ломает каждую корку пополам, чтобы послушать, а потом продаёт обе половинки.|Ta murrab iga kooriku pooleks, et seda kuulata, ja müüb siis mõlemad pooled.",
    facts: [
      {
        id: "f9.painting",
        ask: "Who is in the painting?|Кто на картине?|Kes pildil on?",
        text: "My mother, my sister, and the one with the big ears is my brother. Late, as usual.|Мать, сестра, а лопоухий — мой брат. Опаздывает, как всегда.|Ema, õde ja see suurte kõrvadega on mu vend. Jääb hiljaks nagu alati.",
      },
    ],
    passing: [
      "Fresh rye!|Свежий ржаной!|Värske rukkileib!",
      "Mind the tray.|Осторожно, поднос.|Ettevaatust, kandik.",
      "Yesterday’s, half price.|Вчерашний, за полцены.|Eilne, poole hinnaga.",
    ],
  },
  // 10 Els, weaver
  {
    style:
      "Calm, with a dry humour. Judges people by their cloth.|Спокойная, с сухим юмором. Судит о людях по их одежде.|Rahulik, kuiva huumoriga. Hindab inimesi nende riiete järgi.",
    work: "I weave. Blue, mostly. Blue takes patience, which I have, and dye, which I buy.|Тку. В основном синее. Синему нужно терпение — оно у меня есть — и краска, которую я покупаю.|Koon. Peamiselt sinist. Sinine nõuab kannatust, mida mul on, ja värvi, mida ostan.",
    knows: [
      [
        20,
        "Runa lets me see her cloth after a whole winter’s wear. That’s how I learn.|Руна показывает мне полотно после целой зимы носки. Так я и учусь.|Runa näitab mulle kangast pärast tervet talve kandmist. Nii ma õpingi.",
      ],
      [
        14,
        "Alma mends my blue apron, and I save her the short ends of thread.|Альма штопает мой синий фартук, а я оставляю ей обрывки ниток.|Alma lapib mu sinist põlle ja mina hoian talle niidiotsi.",
      ],
    ],
    place: [
      "weaver",
      "My house. Tall windows to the north. Steady light, cold feet.|Мой дом. Высокие окна на север. Ровный свет, холодные ноги.|Minu maja. Kõrged aknad põhja poole. Ühtlane valgus, külmad jalad.",
    ],
    rain: "Rain. Wet wool smells like a sheep remembering things.|Дождь. Мокрая шерсть пахнет овцой, которая что-то вспоминает.|Vihm. Märg vill lõhnab nagu lammas, kes midagi meenutab.",
    dry: "Dry and bright. I can see every mistake today. Wonderful.|Сухо и светло. Сегодня видна каждая ошибка. Чудесно.|Kuiv ja selge. Täna on iga viga näha. Imeline.",
    wind: "Wind. The threads won’t lie still, and neither will I.|Ветер. Нитки не лежат спокойно, и я тоже.|Tuul. Lõngad ei püsi paigal ja mina ka mitte.",
    evening:
      "After sunset I stop. Blue looks black by candlelight.|После заката заканчиваю. При свече синее кажется чёрным.|Pärast päikeseloojangut lõpetan. Küünlavalgel paistab sinine mustana.",
    refuse: {
      topic:
        "Whose cloth is that on the loom?|Чья ткань на станке?|Kelle kangas telgedel on?",
      line: "A customer’s. Ask me when it’s finished and paid for.|Заказчика. Спроси, когда будет готова и оплачена.|Ühe tellija oma. Küsi, kui see on valmis ja kinni makstud.",
    },
    again: [
      "Your cloak’s fraying at the hem. Just saying.|У тебя плащ обтрепался по подолу. Просто говорю.|Su keebi alläär narmendab. Lihtsalt ütlen.",
      "Sit by the window. Mind the shuttle.|Садись у окна. Осторожно, челнок.|Istu akna alla. Ettevaatust, süstik.",
    ],
    habit:
      "She runs each thread between finger and thumb three times before she uses it.|Она трижды пропускает нить между пальцами, прежде чем взять её в работу.|Ta laseb igal lõngal enne kasutamist kolm korda sõrmede vahelt läbi joosta.",
    facts: [
      {
        id: "f10.cloth",
        ask: "What can cloth tell you?|Что может рассказать ткань?|Mida riie sulle räägib?",
        text: "Where it was mended, how often, and whether the hand was careful or in a hurry.|Где её чинили, как часто и аккуратной рукой или торопливой.|Kust kohast seda paigati, kui tihti ja kas käsi oli hoolikas või kiirustav.",
      },
    ],
    passing: [
      "Blue takes patience.|Синему нужно терпение.|Sinine nõuab kannatust.",
      "Mind the threads.|Осторожно, нитки.|Ettevaatust, lõngad.",
      "Lovely light today.|Хороший сегодня свет.|Täna on ilus valgus.",
    ],
  },
  // 11 Sander, bread steward
  {
    style:
      "Gentle, orderly, a little shy. Counts bowls and loaves aloud.|Мягкий, аккуратный, немного застенчивый. Вслух считает миски и хлебы.|Leebe, korralik, pisut arglik. Loeb kausse ja leibu valjusti.",
    work: "I keep the bread for the house and the hospice. Bowls, loaves, who eats where.|Я ведаю хлебом для дома и для приюта. Миски, хлебы, кто где ест.|Vastutan maja ja hospiitsi leiva eest. Kausid, leivad, kes kus sööb.",
    knows: [
      [
        30,
        "Silja and I came from different households. We serve the same table here.|Мы с Сильей из разных семей. Здесь служим за одним столом.|Silja ja mina oleme pärit eri peredest. Siin teenime ühe laua ääres.",
      ],
      [
        9,
        "Maret bakes, I count. Some days she counts too, and we disagree.|Марет печёт, я считаю. Иногда она тоже считает, и мы не сходимся.|Maret küpsetab, mina loen. Mõnikord loeb tema ka ja me ei jõua üksmeelele.",
      ],
    ],
    place: [
      "hall",
      "The hospice counter at the hall. Bread by noon, bowls back by evening.|Стол приюта в ратуше. Хлеб к полудню, миски обратно к вечеру.|Raekoja hospiitsilett. Leib keskpäevaks, kausid õhtuks tagasi.",
    ],
    rain: "Rain. The sick room wants more bread when it rains. I don’t know why.|Дождь. В дождь больные просят больше хлеба. Не знаю почему.|Vihm. Vihmaga tahab haigetuba rohkem leiba. Ei tea, miks.",
    dry: "A dry day. We eat in the yard. The sparrows count better than I do.|Сухо. Едим во дворе. Воробьи считают лучше меня.|Kuiv päev. Sööme õues. Varblased loevad paremini kui mina.",
    wind: "Wind. I carry the loaves under my cloak like a thief.|Ветер. Ношу хлеб под плащом, как вор.|Tuul. Kannan leiba keebi all nagu varas.",
    evening:
      "Supper at the house. One board, many bowls, many small knives.|Ужин в доме. Одна доска, много мисок, много маленьких ножей.|Õhtusöök majas. Üks laud, palju kausse, palju väikseid nuge.",
    refuse: {
      topic:
        "What are the rules of the house?|Какой в доме устав?|Mis on maja reeglid?",
      line: "Ask the elder of the house, on a feast day. I only keep the bread.|Спроси старшего в доме, в праздник. Я только хлебом ведаю.|Küsi maja vanemalt mõnel pühal. Mina vaatan ainult leiva järele.",
    },
    again: [
      "Welcome back. Hungry?|С возвращением. Есть хочешь?|Tere tulemast tagasi. Kõht on tühi?",
      "Sit. There’s always a heel of bread for a guest.|Садись. Для гостя всегда найдётся горбушка.|Istu. Külalisele leidub alati leivakannikas.",
    ],
    habit:
      "He counts the bowls aloud, loses his place, and starts again with a smile.|Он вслух считает миски, сбивается и с улыбкой начинает сначала.|Ta loeb kausse valjusti, eksib ja alustab naeratades otsast.",
    facts: [
      {
        id: "f11.rota",
        ask: "Where is the hospice rota?|Где список дежурств приюта?|Kus on hospiitsi kord?",
        text: "Pinned by the hospice counter at the hall. A copy hangs at the House of the Lamp. Read either.|Приколот у стола приюта в ратуше. Копия висит в Доме лампады. Читай любой.|Raekoja hospiitsileti juures. Ärakiri ripub Lambikojas. Loe kumba tahes.",
        record: "rota",
      },
    ],
    passing: [
      "Bread by noon.|Хлеб к полудню.|Leib keskpäevaks.",
      "Seven bowls… or eight?|Семь мисок… или восемь?|Seitse kaussi… või kaheksa?",
      "Peace on your road.|Мир твоей дороге.|Rahu su teele.",
    ],
  },
  // 12 Karel, copyist
  {
    style:
      "Witty, precise, fond of ink and old paper.|Остроумен, точен, любит чернила и старую бумагу.|Vaimukas, täpne, armastab tinti ja vana paberit.",
    work: "I copy what others wrote, slower and neater. Petitions, deeds, now and then a love letter.|Переписываю то, что написали другие, медленнее и аккуратнее. Прошения, грамоты, иной раз любовное письмо.|Kirjutan ümber, mida teised kirjutasid, aeglasemalt ja puhtamalt. Palvekirjad, ürikud, vahel mõni armastuskiri.",
    knows: [
      [
        31,
        "Henrik once copied a page with no ink. He knew it by heart.|Хенрик однажды переписал страницу без чернил. Знал наизусть.|Henrik kirjutas kord lehe tindita ümber. Ta teadis seda peast.",
      ],
      [
        2,
        "Tomas sends me the copies he has no time for. He checks every one. So would I.|Томас присылает мне копии, на которые у него нет времени. Проверяет каждую. Я бы тоже проверял.|Tomas saadab mulle ärakirjad, milleks tal aega pole. Kontrollib igaüht. Mina teeksin sama.",
      ],
    ],
    place: [
      "scribe",
      "The loft. Sheets on a line like washing. Don’t sneeze.|Мастерская под крышей. Листы на бечёвке, как бельё. Не чихай.|Pööning. Lehed nööril nagu pesu. Ära aevasta.",
    ],
    rain: "Rain. The ink takes all day to dry, and so do I.|Дождь. Чернила сохнут весь день. Я тоже.|Vihm. Tint kuivab terve päeva. Mina ka.",
    dry: "Dry. Best copying weather. The pen practically writes itself.|Сухо. Лучшая погода для письма. Перо пишет само.|Kuiv. Parim ümberkirjutamise ilm. Sulg kirjutab peaaegu ise.",
    wind: "Wind. My pages are trying to leave town.|Ветер. Мои листы пытаются уйти из города.|Tuul. Mu lehed üritavad linnast lahkuda.",
    evening:
      "Evening. I stop before the candle makes me careless.|Вечер. Заканчиваю, пока свеча не сделала меня небрежным.|Õhtu. Lõpetan, enne kui küünal mind lohakaks teeb.",
    refuse: {
      topic:
        "What’s in the letters you copy?|Что в письмах, которые ты переписываешь?|Mis on kirjades, mida sa ümber kirjutad?",
      line: "Other people’s business, sealed. Ask whoever sent them.|Чужие дела, запечатанные. Спроси отправителей.|Teiste asjad, pitseeritud. Küsi saatjatelt.",
    },
    again: [
      "Ah, a returning reader. Rare as dry ink in autumn.|А, читатель вернулся. Редкость, как сухие чернила осенью.|Ah, lugeja tuli tagasi. Haruldane nagu kuiv tint sügisel.",
      "Sit. Don’t touch the wet ones.|Садись. Мокрые не трогай.|Istu. Märgi lehti ära puutu.",
    ],
    habit:
      "He blows on a page that is already dry, just in case.|Он дует на лист, который давно высох, — на всякий случай.|Ta puhub lehele, mis on ammu kuiv, igaks juhuks.",
    facts: [
      {
        id: "f12.copy",
        ask: "Can you make me a copy?|Можешь сделать мне копию?|Kas sa teeksid mulle ärakirja?",
        text: "Gladly, but at a hearing the hall’s stamped copy counts. Mine only looks nicer.|С радостью, но на слушании считается заверенная копия из ратуши. Моя только красивее.|Hea meelega, kuid istungil loeb raekoja kinnitatud ärakiri. Minu oma on lihtsalt ilusam.",
      },
    ],
    passing: [
      "Mind the wet pages.|Осторожно, листы мокрые.|Ettevaatust, lehed on märjad.",
      "A dry pen never interrupts.|Сухое перо не перебивает.|Kuiv sulg ei sega vahele.",
      "Ink on my nose again?|Опять чернила на носу?|Jälle tint ninal?",
    ],
  },
  // 13 Vesta, weigher
  {
    style:
      "Exact, unhurried, fair. Waits for things to settle.|Точная, неспешная, справедливая. Ждёт, пока всё уляжется.|Täpne, rahulik, õiglane. Ootab, kuni asjad paika loksuvad.",
    work: "I weigh what comes into town and what goes out. Grain, wool, salt. Arguments, sometimes.|Взвешиваю, что ввозят в город и что вывозят. Зерно, шерсть, соль. Иногда и споры.|Kaalun, mis linna tuleb ja mis välja läheb. Vili, vill, sool. Vahel ka vaidlused.",
    knows: [
      [
        29,
        "Toivo counts the sacks. When it rains I make him count again.|Тойво считает мешки. В дождь прошу пересчитать.|Toivo loeb kotte. Vihmaga lasen tal uuesti üle lugeda.",
      ],
      [
        1,
        "Eda sends flour. I weigh the empty sack first. That saves many quarrels.|Эда присылает муку. Я сперва взвешиваю пустой мешок. Меньше споров.|Eda saadab jahu. Kaalun kõigepealt tühja koti. Nii jääb palju tüli ära.",
      ],
    ],
    place: [
      "guild",
      "The weighhouse. Two pans, one beam, and no favourites.|Весовая. Две чаши, одно коромысло и никаких любимчиков.|Vaekoda. Kaks kaussi, üks kang ja mitte ühtegi lemmikut.",
    ],
    rain: "Rain adds weight. I don’t charge for water. Toivo would.|Дождь прибавляет вес. Я за воду денег не беру. Тойво бы взял.|Vihm lisab kaalu. Vee eest ma raha ei võta. Toivo võtaks.",
    dry: "Dry. Dust on the pans. I blow it off before every weighing.|Сухо. Пыль на чашах. Сдуваю её перед каждым взвешиванием.|Kuiv. Kaussidel on tolm. Puhun selle enne iga kaalumist ära.",
    wind: "Wind. The beam swings by itself. We close the doors and wait.|Ветер. Коромысло качается само. Закрываем двери и ждём.|Tuul. Kang kõigub iseenesest. Paneme uksed kinni ja ootame.",
    evening:
      "Evening. The weights go back in the box, smallest first.|Вечер. Гири ложатся в ящик, начиная с самой маленькой.|Õhtu. Vihid lähevad tagasi kasti, väikseim esimesena.",
    refuse: {
      topic:
        "Who paid what at the weighhouse?|Кто сколько заплатил в весовой?|Kes vaekojas mida maksis?",
      line: "The guild book is for the guild. Bring a stamped request from the hall.|Книга цеха — для цеха. Принеси заверенную просьбу из ратуши.|Gildiraamat on gildi jaoks. Too raekojast kinnitatud taotlus.",
    },
    again: [
      "Wait. … Now it’s settled. Hello again.|Погоди. … Вот, успокоилось. Снова здравствуй.|Oota. … Nüüd on paigas. Tere jälle.",
      "You again. Let me finish this weighing.|Опять ты. Дай закончить взвешивание.|Jälle sina. Las ma lõpetan selle kaalumise.",
    ],
    habit:
      "She touches the beam with one finger and watches it until it is perfectly still.|Она касается коромысла пальцем и смотрит, пока оно совсем не замрёт.|Ta puudutab kangi ühe sõrmega ja vaatab, kuni see täiesti paigale jääb.",
    facts: [
      {
        id: "f13.slips",
        ask: "Do you keep your weighing slips?|Ты хранишь весовые записи?|Kas sa hoiad oma kaalulehti alles?",
        text: "Every one, in the guild chest. Two copies: one for me, one for whoever paid.|Все до одной, в цеховом сундуке. Две копии: одна мне, одна тому, кто платил.|Igaüht, gildikirstus. Kaks eksemplari: üks mulle, üks maksjale.",
      },
    ],
    passing: [
      "Let it settle.|Пусть успокоится.|Las jääb paigale.",
      "Next!|Следующий!|Järgmine!",
      "Empty sack first.|Сначала пустой мешок.|Kõigepealt tühi kott.",
    ],
  },
  // 14 Alma, seamstress
  {
    style:
      "Quiet, guarded, kind once she trusts you. Talks about thread rather than people.|Тихая, осторожная, добрая, если доверяет. Говорит о нитках, а не о людях.|Vaikne, ettevaatlik, lahke, kui sind usaldab. Räägib niidist, mitte inimestest.",
    work: "I sew and mend. Sleeves, hems, curtains for Ulla that she always shortens.|Шью и штопаю. Рукава, подолы, шторы для Уллы, которые она всегда укорачивает.|Õmblen ja parandan. Käiseid, palistusi, Ullale kardinaid, mida ta alati lühemaks teeb.",
    knows: [
      [
        18,
        "Ulla says my curtains are too long. She says it every winter.|Улла говорит, что шторы слишком длинные. Каждую зиму говорит.|Ulla ütleb, et mu kardinad on liiga pikad. Ütleb seda igal talvel.",
      ],
      [
        10,
        "Els saves me the short ends of thread. Nothing is too short to keep.|Эльс оставляет мне обрывки ниток. Даже самый короткий обрывок стоит сберечь.|Els hoiab mulle niidiotsi. Miski pole hoidmiseks liiga lühike.",
      ],
    ],
    place: [
      "widow",
      "Alder House. My door is open by day and shut after the bell. Knock.|Ольховый дом. Днём дверь открыта, после колокола закрыта. Стучи.|Lepamaja. Päeval on uks lahti, pärast kella kinni. Koputa.",
    ],
    rain: "Rain. The damp gets into the thread. I sew slower.|Дождь. Сырость лезет в нитки. Шью медленнее.|Vihm. Niiskus läheb niiti. Õmblen aeglasemalt.",
    dry: "A dry day. I sit by the door and sew where the light is.|Сухо. Сижу у двери и шью на свету.|Kuiv päev. Istun ukse juures ja õmblen valguse käes.",
    wind: "Wind. Hold your hem, or it will tell everybody where it’s torn.|Ветер. Держи подол, а то всем расскажет, где порван.|Tuul. Hoia oma palistust, muidu räägib see kõigile, kust ta katki on.",
    evening:
      "Evening. I wind up the short threads and go to bed.|Вечер. Сматываю обрывки ниток — и спать.|Õhtu. Kerin niidiotsad kokku ja lähen magama.",
    refuse: {
      topic: "And your household?|А твоя семья?|Aga sinu pere?",
      line: "Not on the doorstep. If it matters, come when the lane is empty, and come with no one.|Не на пороге. Если это важно, приходи, когда в переулке пусто, и приходи без спутников.|Mitte lävel. Kui see on oluline, tule, kui tänav on tühi, ja tule üksi.",
    },
    again: [
      "You came back. Mind the pins.|Снова ты. Осторожно, булавки.|Tulid tagasi. Ettevaatust, nööpnõelad.",
      "Sit, if you don’t mind thread on your sleeve.|Садись, если не боишься ниток на рукаве.|Istu, kui niit varrukal ei sega.",
    ],
    habit:
      "She keeps every short end of thread, sorted by colour, in a basket nobody else may touch.|Она хранит каждый обрывок нитки, разложенный по цветам, в корзинке, которую никому трогать нельзя.|Ta hoiab iga niidiotsa värvide kaupa korvis, mida keegi teine puutuda ei tohi.",
    facts: [
      {
        id: "f14.thread",
        ask: "What can old thread tell?|Что может рассказать старая нить?|Mida vana niit räägib?",
        text: "Where the cloth gave way first, and who tried to save it.|Где ткань порвалась сначала и кто пытался её спасти.|Kust riie esimesena järele andis ja kes seda päästa püüdis.",
      },
    ],
    passing: [
      "Mind the pins.|Осторожно, булавки.|Ettevaatust, nööpnõelad.",
      "Good day.|Добрый день.|Tere päevast.",
      "Not now, forgive me.|Не сейчас, прости.|Mitte praegu, andesta.",
    ],
  },
  // 15 Jaan, ferryman
  {
    style:
      "Gruff, brief, fond of river sayings.|Ворчливый, немногословный, любит речные присказки.|Turtsakas, napisõnaline, armastab jõega seotud ütlusi.",
    work: "I take people across and bring them back. The river decides how long it takes.|Перевожу людей на тот берег и привожу назад. Сколько это займёт, решает река.|Viin inimesi üle ja toon tagasi. Kui kaua see aega võtab, otsustab jõgi.",
    knows: [
      [
        23,
        "Nils makes my ropes. I want one that dries before the next crossing. He laughs.|Нильс вьёт мне канаты. Мне нужен такой, что высохнет до следующего рейса. Он смеётся.|Nils punub mu köisi. Tahan köit, mis enne järgmist sõitu ära kuivaks. Tema naerab.",
      ],
      [
        21,
        "Lutz brings carts down to the ramp. I can tell the load by the sound.|Луц подгоняет телеги к сходням. Груз я узнаю по стуку.|Lutz toob vankrid kaldteele. Koorma tunnen ära kolina järgi.",
      ],
    ],
    place: [
      "ferry",
      "My house on posts. When the river comes up to the knots, I sleep upstairs.|Мой дом на сваях. Когда река поднимается до узлов, сплю наверху.|Minu maja vaiadel. Kui jõgi tõuseb sõlmedeni, magan ülakorrusel.",
    ],
    rain: "Rain. The river rises a thumb an hour. I watch the knots.|Дождь. Река поднимается на палец в час. Слежу за узлами.|Vihm. Jõgi tõuseb tunnis pöidla jagu. Jälgin sõlmi.",
    dry: "Dry. Low water. Every stone in the river wants to meet my boat.|Сухо. Вода низкая. Каждый камень в реке хочет познакомиться с моей лодкой.|Kuiv. Madal vesi. Iga kivi jões tahab mu paadiga tutvuda.",
    wind: "Wind against the current. Both directions cost double today.|Ветер против течения. Сегодня в обе стороны вдвойне.|Tuul vastu voolu. Täna maksab mõlemat pidi topelt.",
    evening:
      "No crossings after dark. The river doesn’t care who’s waiting.|Как стемнеет, не перевожу. Реке всё равно, кто ждёт.|Pimedas üle ei vii. Jõel on ükskõik, kes ootab.",
    refuse: {
      topic: "Your old boat?|Твоя старая лодка?|Sinu vana paat?",
      line: "Sank. Don’t ask about it on the water. Ask me at the inn.|Утонула. На воде о ней не спрашивай. Спроси в трактире.|Uppus. Vee peal sellest ära küsi. Küsi kõrtsis.",
    },
    again: [
      "Crossing, or just looking?|Переправляться будешь или просто смотришь?|Kas sõidad üle või lihtsalt vaatad?",
      "You again. The river remembers you too.|Опять ты. Река тебя тоже помнит.|Jälle sina. Jõgi mäletab sind ka.",
    ],
    habit:
      "He spits in the river for luck before every crossing, and once after.|Перед каждым рейсом он сплёвывает в реку на удачу, и ещё раз после.|Ta sülitab enne iga sõitu õnne peale jõkke ja korra ka pärast.",
    facts: [
      {
        id: "f15.knots",
        ask: "What do the knots on the rope mean?|Что значат узлы на верёвке?|Mida köie sõlmed tähendavad?",
        text: "Winter waterlines. Each knot a hard year. The top one was before my time.|Зимние уровни воды. Каждый узел — трудный год. Самый верхний был ещё до меня.|Talvised veetasemed. Iga sõlm on raske aasta. Kõige ülemine oli enne minu aega.",
      },
    ],
    passing: [
      "Both directions.|В обе стороны.|Mõlemat pidi.",
      "Mind the ramp.|Осторожно, сходни.|Ettevaatust, kaldtee.",
      "River’s up.|Река поднялась.|Jõgi on tõusnud.",
    ],
  },
  // 16 Bert, carpenter
  {
    style:
      "Slow and certain. Speaks of doors as old friends.|Неспешный и уверенный. Говорит о дверях как о старых друзьях.|Aeglane ja kindel. Räägib ustest nagu vanadest sõpradest.",
    work: "Doors, frames, shutters. I take old ones out and keep them. Nobody else will.|Двери, косяки, ставни. Старые снимаю и храню. Больше никто не станет.|Uksed, piidad, luugid. Vanad võtan välja ja hoian alles. Keegi teine ei hoia.",
    knows: [
      [
        8,
        "Otto wants a fourth leg. I have offered him a shorter floor.|Отто нужна четвёртая ножка. Я предложил ему укоротить пол.|Otto tahab neljandat jalga. Pakkusin talle lühemat põrandat.",
      ],
      [
        17,
        "Grete’s gate has had three sets of hinges. I hung two.|У ворот Грете было три пары петель. Две вешал я.|Grete väraval on olnud kolm paari hingi. Kaks panin mina.",
      ],
    ],
    place: [
      "carver",
      "My shop. Old doorframes against the wall, every hinge cut at a different height.|Моя мастерская. Старые косяки у стены, петли врезаны на разной высоте.|Minu töökoda. Vanad uksepiidad seina ääres, hingesälgud eri kõrgusel.",
    ],
    rain: "Rain. Every door in town sticks, and they all send for me.|Дождь. Все двери в городе разбухли, и все зовут меня.|Vihm. Kõik linna uksed jäävad kinni ja kõik kutsuvad mind.",
    dry: "Dry. Doors swing free. Nobody needs me. I sweep.|Сухо. Двери ходят легко. Я никому не нужен. Подметаю.|Kuiv. Uksed käivad kergelt. Mind pole kellelgi vaja. Pühin.",
    wind: "Wind. Listen to the shutters. That one on the left misses me.|Ветер. Послушай ставни. Вон та, левая, по мне скучает.|Tuul. Kuula luuke. See vasakpoolne igatseb mind.",
    evening:
      "Evening. I oil one hinge before I go. Any hinge.|Вечер. Перед уходом смазываю одну петлю. Любую.|Õhtu. Enne minekut õlitan ühe hinge. Ükskõik millise.",
    refuse: {
      topic:
        "Can you open a locked door?|Можешь открыть запертую дверь?|Kas sa saad lukustatud ukse lahti teha?",
      line: "Not without its owner standing next to me. Bring them, and a reason.|Только если хозяин будет рядом. Приведи хозяина и причину.|Ainult siis, kui omanik on mu kõrval. Too ta siia, ja põhjus ka.",
    },
    again: [
      "Back again. How’s the door at your lodgings? Still squeaking?|Снова ты. Как дверь у тебя в доме? Всё скрипит?|Jälle sina. Kuidas su korteri uksega on? Kriuksub ikka?",
      "Sit on that frame. It held up a house for forty years; it can hold you.|Садись на этот косяк. Он сорок лет держал дом — удержит и тебя.|Istu sellele piidale. See hoidis nelikümmend aastat maja püsti, küll ta sindki kannab.",
    ],
    habit:
      "He runs his thumb along every old hinge cut, as if reading.|Он ведёт большим пальцем по каждой старой выемке, будто читает.|Ta libistab pöialt mööda iga vana hingesälku, nagu loeks.",
    facts: [
      {
        id: "f16.doors",
        ask: "Do you write down the doors you hang?|Ты записываешь, какие двери вешал?|Kas sa paned kirja, milliseid uksi oled paigaldanud?",
        text: "Every door, with its year. The hall has copies of the town ones.|Каждую дверь, с годом. По городским в ратуше есть копии.|Iga ukse koos aastaga. Linna omadest on raekojas ärakirjad.",
        record: "doors",
      },
    ],
    passing: [
      "A door remembers.|Дверь помнит.|Uks mäletab.",
      "Mind the frame.|Осторожно, косяк.|Ettevaatust, piit.",
      "Squeaky hinge, that.|Петля скрипит.|Hing kriuksub.",
    ],
  },
  // 17 Grete, gatekeeper
  {
    style:
      "Dry, watchful, hard to impress. Rattles her keys when she thinks.|Сухая, внимательная, её ничем не удивишь. Думая, гремит ключами.|Kuiv, valvas, teda on raske üllatada. Mõeldes kõlistab ta võtmeid.",
    work: "I open the gate at dawn, shut it at the evening bell, and know every face in between.|Открываю ворота на рассвете, запираю с вечерним колоколом и знаю всех, кто прошёл за день.|Teen värava koidikul lahti, panen õhtukella ajal kinni ja tunnen kõiki, kes vahepeal läbi käivad.",
    knows: [
      [
        5,
        "Leena knows the gate by its squeak, with her eyes shut. Show-off.|Леена узнаёт ворота по скрипу с закрытыми глазами. Хвастунья.|Leena tunneb värava kriuksu järgi kinnisilmi ära. Uhkeldaja.",
      ],
      [
        16,
        "Bert hung my hinges. Two sets. The first set came with the gate and is still the best.|Берт вешал мои петли. Две пары. Первая пара была при воротах с самого начала, и до сих пор лучшая.|Bert pani mu hinged. Kaks paari. Esimene paar tuli koos väravaga ja on siiani parim.",
      ],
    ],
    place: [
      "gate",
      "The south gate. The estates list is on the board. People read it and pretend they didn’t.|Южные ворота. Список имущества на доске. Люди читают и делают вид, что нет.|Lõunavärav. Varaloend on tahvlil. Inimesed loevad ja teevad näo, et ei loe.",
    ],
    rain: "Rain again. The lock rusts, and so do my knees.|Опять дождь. Ржавеет замок, и колени тоже.|Jälle vihm. Lukk roostetab, põlved ka.",
    dry: "Dry. Dust from every road in the valley, all of it on my step.|Сухо. Пыль со всех дорог долины, и вся на моём пороге.|Kuiv. Tolm oru kõigilt teedelt, kõik minu lävel.",
    wind: "Wind. The little bell rings by itself. I go and look anyway.|Ветер. Колокольчик звенит сам. Я всё равно выхожу.|Tuul. Kelluke heliseb iseenesest. Lähen ikka vaatama.",
    evening:
      "Evening. Last carts in, then the bar goes down.|Вечер. Последние телеги въезжают, потом засов.|Õhtu. Viimased vankrid sisse, siis põikpuu ette.",
    refuse: {
      topic:
        "Who came through today?|Кто сегодня проходил?|Kes täna läbi tuli?",
      line: "I don’t recite the gate to strangers. Ask me tomorrow, about one person.|Чужим я ворота не пересказываю. Спроси завтра, про одного человека.|Võõrastele ma värava asju ei räägi. Küsi homme, ühe inimese kohta.",
    },
    again: [
      "You again. Still in town, then.|Опять ты. Значит, ещё в городе.|Jälle sina. Oled siis ikka linnas.",
      "The physician. I’ve stopped writing you down.|Лекарь. Я тебя уже не записываю.|Arst. Ma ei pane sind enam kirja.",
    ],
    habit:
      "She checks every key on the ring, one by one, though none has gone missing in years.|Она проверяет каждый ключ на кольце по одному, хотя ни один не пропадал годами.|Ta kontrollib rõngal iga võtit ükshaaval, kuigi ükski pole aastaid kadunud.",
    facts: [
      {
        id: "f17.list",
        ask: "Who reads the estates list?|Кто читает список имущества?|Kes varaloendit loeb?",
        text: "Families looking for their dead’s things. Debtors too. From here they look the same.|Семьи, которые ищут вещи своих покойных. И должники. Отсюда их не различишь.|Pered, kes otsivad oma surnute asju. Võlgnikud ka. Siit paistavad nad ühesugused.",
        record: "list",
      },
    ],
    passing: [
      "Mind the bar.|Осторожно, засов.|Ettevaatust, põikpuu.",
      "Keys, keys.|Ключи, ключи.|Võtmed, võtmed.",
      "Rain’s in again.|Дождь опять тут как тут.|Jälle sajab.",
    ],
  },
  // 18 Ulla, landlady
  {
    style:
      "Fussy and nosy, fond of the physician despite herself.|Придирчивая, любопытная, к лекарю привязалась против воли.|Norija ja uudishimulik, on arsti vastu tahtmatult kiindunud.",
    work: "I keep the lodgings. Beds, buckets, and a list of rules nobody reads.|Держу жильё. Кровати, вёдра и список правил, которые никто не читает.|Pean üürimaja. Voodid, ämbrid ja reeglite nimekiri, mida keegi ei loe.",
    knows: [
      [
        14,
        "Alma sews my curtains long. I shorten them after winter. We both enjoy it.|Альма шьёт мне длинные шторы. После зимы я их подшиваю. Обеим нравится.|Alma õmbleb mu kardinad liiga pikad. Pärast talve lühendan neid. See meeldib meile mõlemale.",
      ],
      [
        7,
        "Helmi and I share a wash line. She says her side gets more sun. It doesn’t.|У нас с Хельми одна верёвка для белья. Она говорит, её половине больше солнца. Неправда.|Helmi ja mina jagame pesunööri. Ta ütleb, et tema pool saab rohkem päikest. Ei saa.",
      ],
    ],
    place: [
      "lodgings",
      "Your lodgings. The stairs creak on the fourth step. I know when you come in.|Твоё жильё. Лестница скрипит на четвёртой ступеньке. Я знаю, когда ты приходишь.|Sinu korter. Trepp kriuksub neljandal astmel. Ma tean, millal sa sisse tuled.",
    ],
    rain: "Rain. Shake that cloak outside. Outside!|Дождь. Отряхни плащ снаружи. Снаружи!|Vihm. Raputa keep õues. Õues!",
    dry: "Dry. Wash day. Duck under the shirts.|Сухо. День стирки. Пригибайся под рубахами.|Kuiv. Pesupäev. Kummardu särkide alt läbi.",
    wind: "Wind. My shirts are on their way to the next valley.|Ветер. Мои рубахи улетают в соседнюю долину.|Tuul. Mu särgid on teel naaberorgu.",
    evening:
      "Evening. Supper’s cold if you’re late. It’s always cold. You’re always late.|Вечер. Опоздаешь — ужин остынет. Он всегда остывает. Ты всегда опаздываешь.|Õhtu. Kui hiljaks jääd, on õhtusöök külm. See on alati külm. Sa jääd alati hiljaks.",
    refuse: {
      topic:
        "Can I have a key to the front door?|Можно ключ от входной двери?|Kas ma saan välisukse võtme?",
      line: "After a month with no new spots on my ceiling. Ask again then.|Через месяц без новых пятен на потолке. Тогда и спроси.|Kui kuu aega pole laes ühtki uut plekki. Küsi siis uuesti.",
    },
    again: [
      "Boots. Off. Thank you.|Сапоги. Снять. Спасибо.|Saapad. Jalast. Aitäh.",
      "There you are. Your bed’s made. Don’t sit on it in that cloak.|Вот и ты. Постель застелена. Не садись на неё в плаще.|Näe, oledki tagasi. Voodi on üles tehtud. Ära istu keebiga voodile.",
    ],
    habit:
      "She counts the spots on her ceiling every morning and tells you the number.|Каждое утро она считает пятна на потолке и сообщает тебе число.|Ta loeb igal hommikul laeplekke ja ütleb sulle, mitu neid on.",
    facts: [
      {
        id: "f18.visitors",
        ask: "May I receive visitors here?|Можно принимать здесь гостей?|Kas ma võin siin külalisi vastu võtta?",
        text: "In the front room, door open, before the evening bell. I hear everything. That’s not a rule, it’s the stairs.|В передней, при открытой двери, до вечернего колокола. Я всё слышу. Это не правило, это лестница.|Eestoas, uks lahti, enne õhtukella. Ma kuulen kõike. See pole reegel, see on trepp.",
      },
    ],
    passing: [
      "Boots!|Сапоги!|Saapad!",
      "Mind my ceiling.|Пожалей мой потолок.|Hoia mu lage.",
      "Supper’s cold.|Ужин остыл.|Õhtusöök on külm.",
    ],
  },
  // 19 Pärt, fiddler
  {
    style:
      "A shy, dreamy boy. Talks about tunes and the wheel; loses his thread when looked at.|Застенчивый мечтательный мальчик. Говорит о напевах и колесе, сбивается, когда на него смотрят.|Arglik, unistav poiss. Räägib viisidest ja rattast, läheb sassi, kui teda vaadatakse.",
    work: "I play. At the market, at the inn. I’m trying to tune to the wheel. It keeps changing its mind.|Играю. На рынке, в трактире. Пытаюсь настроиться по колесу. А оно всё время передумывает.|Mängin. Turul, kõrtsis. Püüan viiulit ratta järgi häälestada. See muudab kogu aeg meelt.",
    knows: [
      [
        3,
        "Anu hears the beat I miss. She does it with spoons. Or cups.|Ану слышит такт, который я пропускаю. Отбивает ложками. Или кружками.|Anu kuuleb takti, mis mul vahele jääb. Lööb lusikatega. Või kruusidega.",
      ],
      [
        20,
        "Runa lets me sit under her awning if I play something cheerful.|Руна пускает меня под свой навес, если я играю что-то весёлое.|Runa lubab mul oma varikatuse all istuda, kui mängin midagi rõõmsat.",
      ],
    ],
    place: [
      "mill",
      "The mill. Stand on the bridge and you can hear the wheel’s tune properly.|Мельница. Если встать на мосту, напев колеса слышно как следует.|Veski. Kui sillal seista, kuuled ratta viisi õieti.",
    ],
    rain: "Rain. I go under the eaves. The strings go slack. Everything goes slack.|Дождь. Прячусь под навес. Струны провисают. Всё провисает.|Vihm. Lähen räästa alla. Keeled lähevad lõdvaks. Kõik läheb lõdvaks.",
    dry: "Dry! The strings stay true. Today I’ll get it right. Maybe.|Сухо! Струны держат строй. Сегодня получится. Может быть.|Kuiv! Keeled püsivad hääles. Täna tuleb välja. Võib-olla.",
    wind: "Wind takes the notes away before anyone hears them.|Ветер уносит ноты, пока их никто не услышал.|Tuul viib noodid minema enne, kui keegi neid kuuleb.",
    evening:
      "Evening. The wheel stops and I lose the beat. Every time.|Вечер. Колесо встаёт, и я сбиваюсь с такта. Каждый раз.|Õhtu. Ratas jääb seisma ja mina kaotan takti. Iga kord.",
    refuse: {
      topic:
        "Who taught you to play?|Кто научил тебя играть?|Kes sind mängima õpetas?",
      line: "I don’t like to say. Ask me at the inn, after I’ve played the whole tune once.|Не люблю об этом. Спроси в трактире, когда я сыграю весь напев целиком.|Ma ei taha öelda. Küsi kõrtsis, kui olen viisi korra lõpuni mänginud.",
    },
    again: [
      "Oh. You. Could you hear the wrong note? Don’t answer.|Ой. Это ты. Неверную ноту было слышно? Не отвечай.|Oi. Sina. Kas vale noot oli kuulda? Ära vasta.",
      "There’s room on the bench. If you want.|На скамье есть место. Если хочешь.|Pingil on ruumi. Kui tahad.",
    ],
    habit:
      "He plucks the same string over and over, head tilted toward the mill.|Он снова и снова дёргает одну и ту же струну, склонив голову к мельнице.|Ta näpib ikka ja jälle sama keelt, pea veski poole kallutatud.",
    facts: [
      {
        id: "f19.tune",
        ask: "Which tune is it?|Что это за напев?|Mis viis see on?",
        text: "It hasn’t got a name. The wheel plays it slower than me, and better.|У него нет названия. Колесо играет его медленнее меня и лучше.|Sellel pole nime. Ratas mängib seda minust aeglasemalt ja paremini.",
      },
    ],
    passing: [
      "Sorry, sorry.|Прости, прости.|Vabandust, vabandust.",
      "Hear the wheel?|Слышишь колесо?|Kuuled ratast?",
      "Almost had it.|Почти получилось.|Peaaegu tuli välja.",
    ],
  },
  // 20 Runa, linen seller
  {
    style:
      "Sharp, fast-talking, a born seller. The weather is part of her pitch.|Бойкая, говорит быстро, торговка от рождения. Погода у неё — часть торга.|Terav, kiire jutuga, sündinud müüja. Ilm on tema müügijutu osa.",
    work: "Linen. Good, better, and the kind I keep under the counter for people who ask nicely.|Лён. Хороший, получше и тот, что под прилавком, для тех, кто вежливо просит.|Lina. Hea, parem ja see, mida hoian leti all neile, kes kenasti küsivad.",
    knows: [
      [
        10,
        "Els knows cloth by touch. I know mine by what rain does to it.|Эльс узнаёт ткань на ощупь. Я свою — по тому, как она мокнет.|Els tunneb kangast katsudes. Mina enda oma selle järgi, mida vihm sellega teeb.",
      ],
      [
        19,
        "Pärt sits under my awning when it rains. I ask for something cheerful. He can’t.|Пярт сидит под моим навесом в дождь. Прошу сыграть что-нибудь весёлое. Не умеет.|Pärt istub vihmaga mu varikatuse all. Palun midagi rõõmsat. Ei oska.",
      ],
    ],
    place: [
      "market",
      "The market. My stall is the one with the awning that never ties right.|Рынок. Мой прилавок — тот, где навес никак не привязать.|Turg. Minu lett on see, mille varikatus kunagi korralikult kinni ei jää.",
    ],
    rain: "Rain makes cheap cloth look dear. Buy now.|В дождь дешёвая ткань кажется дорогой. Бери сейчас.|Vihmaga paistab odav kangas kallina. Osta nüüd.",
    dry: "Dry day. The light shows every flaw. I put the good linen out front.|Сухо. На свету виден каждый изъян. Выкладываю хороший лён вперёд.|Kuiv päev. Valgus näitab iga viga. Panen hea lina ette.",
    wind: "Wind! Hold that corner. Not like that. Like that.|Ветер! Держи этот угол. Не так. Вот так.|Tuul! Hoia seda nurka. Mitte nii. Niimoodi.",
    evening:
      "Evening. Everything goes in the cart. The cobbles where I stood stay dry for an hour.|Вечер. Всё в телегу. Камни там, где я стояла, ещё час остаются сухими.|Õhtu. Kõik läheb kärusse. Munakivid seal, kus ma seisin, on veel tunni aja kuivad.",
    refuse: {
      topic:
        "Where does your linen come from?|Откуда твой лён?|Kust su lina pärit on?",
      line: "From a good field at a better price. Buy a length and maybe I’ll tell you.|С хорошего поля и по ещё лучшей цене. Купи отрез — может, расскажу.|Healt põllult ja veel parema hinnaga. Osta tükk, siis võib-olla räägin.",
    },
    again: [
      "Back for the good linen? I knew it.|Снова за хорошим льном? Я так и знала.|Tulid hea lina järele? Teadsin.",
      "My best customer who never buys. Hello.|Мой лучший покупатель, который ничего не покупает. Здравствуй.|Mu parim ostja, kes kunagi ei osta. Tere.",
    ],
    habit:
      "She holds out a palm to test for rain even when the sky is clear.|Она протягивает ладонь, проверяя, нет ли дождя, даже когда небо чистое.|Ta sirutab peopesa välja, et vihma katsuda, isegi kui taevas on selge.",
    facts: [
      {
        id: "f20.linen",
        ask: "What makes the good linen good?|Чем хорош хороший лён?|Mis teeb hea lina heaks?",
        text: "Tight weave, no knots, bleached on grass, not with lye. Feel. No, with clean hands.|Плотное тканьё, без узелков, белено на траве, а не щёлоком. Пощупай. Нет, чистыми руками.|Tihe kude, sõlmedeta, pleegitatud murul, mitte leelisega. Katsu. Ei, puhaste kätega.",
      },
    ],
    passing: [
      "Rain makes it look dear!|В дождь дороже смотрится!|Vihmaga paistab kallimana!",
      "Linen, good linen!|Лён, хороший лён!|Lina, head lina!",
      "Hold the corner?|Подержишь угол?|Hoiad nurka?",
    ],
  },
  // 21 Lutz, carter
  {
    style:
      "Easy-going, chatty about roads and wheels.|Добродушный, любит поговорить о дорогах и колёсах.|Muretu, räägib meelsasti teedest ja ratastest.",
    work: "I cart things over the bridge and back. The left wheel sings higher. I’ve grown fond of it.|Вожу грузы через мост и обратно. Левое колесо поёт выше. Я к нему привязался.|Veen asju üle silla ja tagasi. Vasak ratas laulab kõrgema häälega. See on mulle armsaks saanud.",
    knows: [
      [
        15,
        "Jaan says he can weigh my cart by the sound on his ramp. He’s usually right.|Яан говорит, что узнаёт вес моей телеги по стуку на сходнях. Обычно угадывает.|Jaan ütleb, et oskab mu vankri raskust oma kaldtee kolina järgi öelda. Tavaliselt on tal õigus.",
      ],
      [
        5,
        "Leena and I race to the bridge. She has two legs, I have a horse. She wins.|Мы с Лееной наперегонки до моста. У неё две ноги, у меня лошадь. Выигрывает она.|Leena ja mina läheme võidu sillani. Tal on kaks jalga, mul hobune. Tema võidab.",
      ],
    ],
    place: [
      "bridge",
      "The mill bridge. At midday the porters brush flour off their sleeves and watch the traffic.|Мельничный мост. В полдень носильщики стряхивают муку с рукавов и смотрят, кто едет.|Veskisild. Keskpäeval pühivad kandjad jahu varrukailt ja vaatavad, kes mööda sõidab.",
    ],
    rain: "Rain. Mud to the axle. My horse gives me a look.|Дождь. Грязь по ось. Лошадь на меня косится.|Vihm. Pori teljeni. Hobune vaatab mind viltu.",
    dry: "Dry road. You can hear my wheel from the gate.|Сухая дорога. Моё колесо слышно от самых ворот.|Kuiv tee. Mu ratast on kuulda juba väravast.",
    wind: "Wind. The load leans. I lean the other way.|Ветер. Груз кренится. Я кренюсь в другую сторону.|Tuul. Koorem kaldub. Mina kaldun teisele poole.",
    evening:
      "Evening. Horse first, then me, then the cart, if there’s time.|Вечер. Сначала лошадь, потом я, потом телега, если успею.|Õhtu. Kõigepealt hobune, siis mina, siis vanker, kui aega jääb.",
    refuse: {
      topic: "What are you carrying?|Что везёшь?|Mida sa vead?",
      line: "Ask the one who paid. I’m paid not to look.|Спроси того, кто платил. Мне платят, чтобы я не смотрел.|Küsi maksjalt. Mulle makstakse, et ma ei vaataks.",
    },
    again: [
      "Hear that? Still singing.|Слышишь? Всё поёт.|Kuuled? Laulab ikka.",
      "Need a ride? Over the bridge, no further.|Подвезти? Через мост, не дальше.|Tahad küüti? Üle silla, mitte kaugemale.",
    ],
    habit:
      "He taps the high-voiced wheel with his boot every time he passes it.|Проходя мимо, он каждый раз стукает сапогом по звонкому колесу.|Ta koputab iga kord mööda minnes saapaga kõrge häälega ratast.",
    facts: [
      {
        id: "f21.bridge",
        ask: "Who’s on the bridge in the mornings?|Кто по утрам на мосту?|Kes hommikuti sillal on?",
        text: "Porters, Eda with one hand on a post listening to the wheel, and me. Everyone sees everyone.|Носильщики, Эда — слушает колесо, положив руку на столб, — и я. Все всех видят.|Kandjad, Eda, kes hoiab kätt postil ja kuulab ratast, ja mina. Kõik näevad kõiki.",
      },
    ],
    passing: [
      "Mind the wheel!|Осторожно, колесо!|Ettevaatust, ratas!",
      "Hup, hup.|Но-о.|Nõh, nõh.",
      "Hear her sing?|Слышишь, как поёт?|Kuuled, kuidas laulab?",
    ],
  },
  // 22 Mari, candle maker
  {
    style:
      "Soft-spoken and wry. Smells of tallow and honey.|Говорит тихо, с усмешкой, пахнет салом и мёдом.|Vaikse häälega ja muhe. Lõhnab rasva ja mee järele.",
    work: "Tallow for the houses, wax for the cathedral. Wax costs more and complains less.|Сальные свечи для домов, восковые для собора. Воск дороже, зато меньше капризничает.|Rasvaküünlad majadele, vahaküünlad toomkirikule. Vaha on kallim, aga viriseb vähem.",
    knows: [
      [
        4,
        "Ivo buys my shortest candles. The long ones make him talk too long.|Иво берёт самые короткие свечи. С длинными он говорит слишком долго.|Ivo ostab mu kõige lühemaid küünlaid. Pikkadega jääb ta liiga kauaks rääkima.",
      ],
      [
        3,
        "Anu buys tallow by the box and complains about the smoke every evening.|Ану берёт сальные свечи ящиками и каждый вечер жалуется на дым.|Anu ostab rasvaküünlaid kastide kaupa ja kurdab igal õhtul suitsu üle.",
      ],
    ],
    place: [
      "cathedral",
      "The cathedral steps. I sell there after prayers. Grief buys candles.|Ступени собора. Торгую там после молитвы. Горе покупает свечи.|Toomkiriku trepp. Müün seal pärast palvust. Lein ostab küünlaid.",
    ],
    rain: "Rain. Wicks won’t light. Customers won’t come.|Дождь. Фитили не горят. Покупатели не идут.|Vihm. Tahid ei sütti. Ostjad ei tule.",
    dry: "Dry and warm. The wax goes soft. I work early.|Сухо и тепло. Воск мягчеет. Работаю с утра пораньше.|Kuiv ja soe. Vaha muutub pehmeks. Töötan varahommikul.",
    wind: "Wind. Every flame in town is bending the same way. Pretty, isn’t it?|Ветер. Все огни в городе клонятся в одну сторону. Красиво, правда?|Tuul. Kõik leegid linnas kalduvad ühele poole. Ilus, eks?",
    evening:
      "Evening. My best hour. Everyone remembers they need light.|Вечер. Мой лучший час. Все вспоминают, что им нужен свет.|Õhtu. Minu parim tund. Kõigile meenub, et neil on valgust vaja.",
    refuse: {
      topic:
        "Who buys candles for the dead?|Кто покупает свечи для покойных?|Kes surnutele küünlaid ostab?",
      line: "Families. Which ones is theirs to say. Ask Ivo; he lights them.|Семьи. Какие — пусть скажут сами. Спроси Иво, он их зажигает.|Pered. Millised, seda öelgu nad ise. Küsi Ivolt, tema süütab need.",
    },
    again: [
      "Back again? Your shadow’s longer than last time. Crooked wick?|Снова ты? Тень у тебя длиннее прежнего. Кривой фитиль?|Jälle sina? Su vari on pikem kui eelmine kord. Viltune taht?",
      "Here. A stub for your lodgings. No charge.|Вот. Огарок для твоего жилья. Бесплатно.|Võta. Küünlajupp su korterisse. Tasuta.",
    ],
    habit:
      "She straightens every wick with a fingernail, then bends one a little crooked again.|Она выпрямляет каждый фитиль ногтем, а потом один чуть-чуть сгибает снова.|Ta ajab iga tahi küünega sirgeks ja painutab siis ühe jälle pisut viltu.",
    facts: [
      {
        id: "f22.ivo",
        ask: "Do you know the sexton’s habits?|Ты знаешь привычки пономаря?|Kas tunned kellamehe harjumusi?",
        text: "Short candles, long prayers. He unties the bell rope when he thinks. Silja ties it again.|Короткие свечи, долгие молитвы. Когда думает, развязывает колокольную верёвку. Силья завязывает снова.|Lühikesed küünlad, pikad palved. Mõeldes harutab ta kellaköie lahti. Silja seob selle jälle kinni.",
      },
    ],
    passing: [
      "Light for the evening?|Свечу на вечер?|Valgust õhtuks?",
      "Mind the wax.|Осторожно, воск.|Ettevaatust, vaha.",
      "Crooked wick, long shadow.|Кривой фитиль, длинная тень.|Viltune taht, pikk vari.",
    ],
  },
  // 23 Nils, ropemaker
  {
    style:
      "Blunt and practical. Thinks in strands and knots.|Прямолинейный и практичный. Мыслит прядями и узлами.|Otsekohene ja praktiline. Mõtleb kiududes ja sõlmedes.",
    work: "Rope. Long ones for the ferry, short ones for bells, and every kind for people who lose them.|Канаты. Длинные для парома, короткие для колоколов и всякие для тех, кто их теряет.|Köied. Pikad parvele, lühikesed kelladele ja igasugused neile, kes neid kaotavad.",
    knows: [
      [
        15,
        "Jaan brings me the broken ends. I don’t ask which rope. The ends tell me.|Яан приносит мне порванные концы. Я не спрашиваю, от какого каната. Концы сами скажут.|Jaan toob mulle katkenud otsi. Ma ei küsi, millisest köiest. Otsad räägivad ise.",
      ],
      [
        4,
        "I make Ivo’s bell rope. He unties it, Silja reties it. We all have work.|Верёвку для колокола Иво делаю я. Он развязывает, Силья завязывает. Всем есть дело.|Ivo kellaköie teen mina. Tema harutab lahti, Silja seob uuesti. Kõigil on tööd.",
      ],
    ],
    place: [
      "ferry",
      "The ferry ramp. My best rope is out there, getting wet on purpose.|Сходни у парома. Мой лучший канат там, мокнет нарочно.|Parve kaldtee. Mu parim köis on seal ja saab meelega märjaks.",
    ],
    rain: "Rain. Hemp loves it. I don’t.|Дождь. Пенька его любит. Я — нет.|Vihm. Kanep armastab seda. Mina mitte.",
    dry: "Dry. Good day to lay a long rope down the lane. Step over, please.|Сухо. Хороший день, чтобы растянуть длинный канат по переулку. Перешагни, пожалуйста.|Kuiv. Hea päev pika köie tänavale laotamiseks. Astu üle, palun.",
    wind: "Wind twists everything the wrong way. Against the strand, I tell it. It doesn’t listen.|Ветер всё крутит не туда. Против пряди, говорю ему. Не слушает.|Tuul keerab kõike valele poole. Vastu keeru, ütlen talle. Ei kuula.",
    evening:
      "Evening. I coil everything. A loose end at night is a broken leg in the morning.|Вечер. Сматываю всё. Брошенный конец ночью — сломанная нога утром.|Õhtu. Kerin kõik kokku. Lahtine ots öösel on hommikul murtud jalg.",
    refuse: {
      topic:
        "Who buys the most rope?|Кто больше всех покупает канатов?|Kes kõige rohkem köit ostab?",
      line: "My customers’ knots are their own business. Ask them.|Узлы моих покупателей — их дело. Спроси их.|Mu ostjate sõlmed on nende asi. Küsi neilt.",
    },
    again: [
      "You. Hold this end. Don’t twist.|Ты. Подержи конец. Не крути.|Sina. Hoia seda otsa. Ära keera.",
      "Back? Good. I need a second pair of hands.|Снова ты? Хорошо. Мне нужна вторая пара рук.|Tagasi? Hea. Mul on teist paari käsi vaja.",
    ],
    habit:
      "He ties and unties a knot behind his back while he talks.|Пока говорит, он за спиной завязывает и развязывает узел.|Rääkides seob ja harutab ta selja taga sõlme.",
    facts: [
      {
        id: "f23.ends",
        ask: "What can a broken rope tell you?|Что может рассказать порванный канат?|Mida katkenud köis räägib?",
        text: "Frayed slowly, it wore out. Cut clean, somebody helped it.|Растрепался понемногу — износился. Срез ровный — ему помогли.|Aeglaselt narmendunud – kulus läbi. Puhas lõige – keegi aitas kaasa.",
      },
    ],
    passing: [
      "Step over.|Перешагни.|Astu üle.",
      "Against the strand.|Против пряди.|Vastu keeru.",
      "Mind the coil.|Осторожно, бухта.|Ettevaatust, köierull.",
    ],
  },
  // 24 Ada, petition writer
  {
    style:
      "Kind, brisk, tidy. Writes for people who can’t, and listens first.|Добрая, деловитая, аккуратная. Пишет за тех, кто не умеет, и сначала слушает.|Lahke, tegus, korralik. Kirjutab nende eest, kes ei oska, ja kuulab kõigepealt.",
    work: "I write petitions for people who can’t. First they talk, then they cry, then we write.|Пишу прошения за тех, кто не умеет. Сначала они говорят, потом плачут, потом мы пишем.|Kirjutan palvekirju neile, kes ei oska. Kõigepealt nad räägivad, siis nutavad, siis kirjutame.",
    knows: [
      [
        2,
        "Tomas files his spare quills by length. I file mine by sharpness. We don’t share.|Томас раскладывает перья по длине. Я — по остроте. Мы не делимся.|Tomas sorteerib oma varusulgi pikkuse järgi. Mina teravuse järgi. Me ei jaga.",
      ],
      [
        0,
        "Marta brings me names to spell properly. She never trusts my first try.|Марта приносит мне имена, чтобы написать правильно. Моей первой попытке она никогда не верит.|Marta toob mulle nimesid, et ma need õigesti kirja paneksin. Minu esimest katset ta ei usalda kunagi.",
      ],
    ],
    place: [
      "hall",
      "The hall gallery. You can hear every petition from up there. Bring something to sit on.|Галерея ратуши. Оттуда слышно каждое прошение. Захвати, на что сесть.|Raekoja galerii. Sealt kuuleb iga palvekirja. Võta midagi istumiseks kaasa.",
    ],
    rain: "Rain. People come in to stay dry and remember a grievance.|Дождь. Люди заходят переждать и вспоминают обиду.|Vihm. Inimesed tulevad vihma eest sisse ja neile meenub mõni kaebus.",
    dry: "Dry. The queue is outside. I like the queue outside.|Сухо. Очередь стоит снаружи. Люблю, когда очередь снаружи.|Kuiv. Järjekord on õues. Mulle meeldib, kui järjekord on õues.",
    wind: "Wind. Hold your petition with both hands. I’ve chased three down the street already.|Ветер. Держи прошение обеими руками. Я уже за тремя бегала по улице.|Tuul. Hoia palvekirja kahe käega. Olen juba kolmele tänaval järele jooksnud.",
    evening:
      "Evening. I copy the day’s petitions clean. Grief likes a clean copy too.|Вечер. Переписываю набело прошения за день. Горю тоже нужна чистовая.|Õhtu. Kirjutan päeva palvekirjad puhtalt ümber. Leinale meeldib samuti puhas ärakiri.",
    refuse: {
      topic:
        "What did people petition for today?|О чём сегодня просили?|Mida täna palvekirjades paluti?",
      line: "That’s theirs until it’s read aloud. Come to the gallery in the morning.|Это их дело, пока не прочтут вслух. Приходи утром на галерею.|See on nende asi, kuni see ette loetakse. Tule hommikul galeriisse.",
    },
    again: [
      "Back? Sit. Do you want something written, or just a quiet bench?|Снова ты? Садись. Тебе что-то написать или просто посидеть в тишине?|Tagasi? Istu. Kas tahad midagi kirja panna või lihtsalt vaikselt istuda?",
      "Leave a margin, I always say. You look like you need one.|Оставь поля, всегда говорю. Похоже, тебе они нужны.|Jäta äär vabaks, ütlen alati. Paistab, et sul on seda vaja.",
    ],
    habit:
      "She rules a margin on every sheet before anyone has said a word.|Она прочерчивает поля на каждом листе ещё до того, как кто-то скажет слово.|Ta joonib igale lehele ääre enne, kui keegi on sõnagi öelnud.",
    facts: [
      {
        id: "f24.correction",
        ask: "How do I correct the register?|Как исправить запись в книге?|Kuidas kannet raamatus parandada?",
        text: "At the public counter, signed. The old line stays and the correction goes beside it. Nothing is scraped out here.|У общего стола, с подписью. Старая строка остаётся, исправление пишут рядом. Здесь ничего не выскабливают.|Avaliku leti juures, allkirjaga. Vana rida jääb, parandus läheb kõrvale. Siin ei kraabita midagi välja.",
      },
    ],
    passing: [
      "Leave a margin.|Оставь поля.|Jäta äär vabaks.",
      "Next petition?|Следующее прошение?|Järgmine palvekiri?",
      "Mind the ink.|Осторожно, чернила.|Ettevaatust, tint.",
    ],
  },
  // 25 Veiko, gravedigger
  {
    style:
      "Few words, dark humour, gentle with the families.|Немногословен, мрачно шутит, с семьями бережен.|Napisõnaline, sünge huumoriga, omaste vastu hell.",
    work: "I dig. I fill. I straighten stones that lean. They lean again.|Копаю. Засыпаю. Выпрямляю покосившиеся камни. Они снова косятся.|Kaevan. Ajan kinni. Sean viltu vajunud kive sirgeks. Need vajuvad jälle.",
    knows: [
      [
        0,
        "Marta puts a warm stone in the folded linen in winter. For whom, I never ask.|Зимой Марта кладёт в полотно нагретый камень. Для кого — не спрашиваю.|Marta paneb talvel kokkuvolditud lina vahele sooja kivi. Kelle jaoks, seda ma ei küsi.",
      ],
      [
        4,
        "Ivo tells me the year, I tell him the depth. Between us we know a grave.|Иво говорит мне год, я ему — глубину. Вдвоём мы знаем могилу.|Ivo ütleb mulle aasta, mina talle sügavuse. Kahe peale tunneme hauda.",
      ],
    ],
    place: [
      "cemetery",
      "The churchyard. Walk the path. The ground remembers boots.|Погост. Ходи по дорожке. Земля помнит сапоги.|Kirikuaed. Käi mööda rada. Maa mäletab saapaid.",
    ],
    rain: "Rain. Graves fill. I bail. Nobody thanks the man with the bucket.|Дождь. Могилы заливает. Вычерпываю. Человека с ведром никто не благодарит.|Vihm. Hauad täituvad. Ammutan. Ämbriga meest ei täna keegi.",
    dry: "Dry. Hard ground. The spade rings. Good day for straightening stones.|Сухо. Земля твёрдая. Лопата звенит. Хороший день выпрямлять камни.|Kuiv. Kõva maa. Labidas heliseb. Hea päev kive sirgeks seada.",
    wind: "Wind. Leaves on every grave. I leave them. They do it tidier than I could.|Ветер. Листья на каждой могиле. Я их не трогаю. У них выходит аккуратнее, чем у меня.|Tuul. Lehed igal haual. Jätan need sinna. Neil tuleb see korralikumalt välja kui minul.",
    evening:
      "Evening. I sit on the wall and count crows. Same number every night.|Вечер. Сижу на стене и считаю ворон. Каждый вечер одно и то же число.|Õhtu. Istun müüril ja loen vareseid. Igal õhtul sama arv.",
    refuse: {
      topic: "Who is buried where?|Кто где похоронен?|Kes kuhu on maetud?",
      line: "Ivo has the book. I only know the ground. Ask him by day.|Книга у Иво. Я знаю только землю. Спроси его днём.|Raamat on Ivo käes. Mina tunnen ainult maad. Küsi temalt päeval.",
    },
    again: [
      "Still above ground? Good.|Ещё не под землёй? Хорошо.|Ikka veel maa peal? Hea.",
      "You again. Sit on the wall. Mind the moss.|Снова ты. Садись на стену. Осторожно, мох.|Jälle sina. Istu müürile. Ettevaatust, sammal.",
    ],
    habit:
      "He pushes a leaning stone straight with his shoulder, steps back, and it leans again.|Он плечом выпрямляет покосившийся камень, отходит — и камень снова кренится.|Ta lükkab õlaga viltuse kivi sirgeks, astub eemale ja kivi vajub uuesti viltu.",
    facts: [
      {
        id: "f25.marks",
        ask: "Why do some stones share a mark?|Почему на некоторых камнях один и тот же знак?|Miks on mitmel kivil sama märk?",
        text: "A family buys a mark once and keeps it. Ask Ivo whose is whose. I only dig.|Семья покупает знак один раз, и он остаётся за ней. Чей какой — спроси Иво. Я только копаю.|Pere ostab märgi ühe korra ja jääb selle juurde. Kelle oma milline on, küsi Ivolt. Mina ainult kaevan.",
        record: "burial",
      },
    ],
    passing: [
      "Ground settles.|Земля оседает.|Muld vajub.",
      "Mind the edge.|Осторожно, край.|Ettevaatust, äär.",
      "Evening.|Вечер добрый.|Head õhtut.",
    ],
  },
  // 26 Ilse, washerwoman
  {
    style:
      "Loud and cheerful, hands red from the water. Judges the weather by laundry.|Громкая, весёлая, руки красные от воды. Погоду судит по белью.|Valjuhäälne ja rõõmus, käed veest punased. Hindab ilma pesu järgi.",
    work: "Other people’s shirts. I wash them, wring them, and know more about this town than the clerk.|Чужие рубахи. Стираю, отжимаю и знаю о городе больше писаря.|Teiste särgid. Pesen, väänan ja tean linnast rohkem kui raekirjutaja.",
    knows: [
      [
        7,
        "Helmi sets a hot pail aside for me before the fire’s out. Best friend I have.|Хельми оставляет мне горячее ведро, пока огонь не погас. Лучшая подруга.|Helmi paneb mulle enne tule kustumist kuuma ämbri kõrvale. Mu parim sõbranna.",
      ],
      [
        18,
        "Ulla sends me her shirts and a list of complaints about the last wash.|Улла присылает мне рубахи и список жалоб на прошлую стирку.|Ulla saadab mulle oma särgid ja nimekirja kaebusi eelmise pesu kohta.",
      ],
    ],
    place: [
      "bath",
      "The bathhouse yard. Steam, soap and gossip, in that order.|Двор бани. Пар, мыло и сплетни — в таком порядке.|Sauna õu. Aur, seep ja kõmu, selles järjekorras.",
    ],
    rain: "Rain! The shirts dry by the hearth and smell of smoke. Nobody’s happy.|Дождь! Рубахи сохнут у очага и пахнут дымом. Никто не доволен.|Vihm! Särgid kuivavad kolde ääres ja lõhnavad suitsu järele. Keegi pole rahul.",
    dry: "Dry day! Everything on the line by noon. Look at it fly.|Сухо! К полудню всё на верёвке. Смотри, как развевается.|Kuiv päev! Keskpäevaks kõik nööril. Vaata, kuidas lehvib.",
    wind: "Wind saves me a morning of wringing. Bless it.|Ветер экономит мне утро отжима. Спасибо ему.|Tuul säästab mind tervest hommikust väänamisest. Õnnistatud olgu.",
    evening:
      "Evening. My hands are done. Ask me anything that doesn’t need hands.|Вечер. Руки отработали. Спрашивай что хочешь, только чтобы без рук.|Õhtu. Käed on oma töö teinud. Küsi, mida tahad, peaasi, et käsi vaja poleks.",
    refuse: {
      topic:
        "Whose shirt had the stain?|На чьей рубахе было пятно?|Kelle särgil plekk oli?",
      line: "A washerwoman who talks about stains washes nobody’s shirts. Ask the owner.|Прачка, которая болтает о пятнах, никому не стирает. Спроси хозяина.|Pesunaine, kes plekkidest räägib, ei pese kellegi särke. Küsi omanikult.",
    },
    again: [
      "Back! Your cuffs need me. I’m only saying.|Снова ты! Твоим манжетам нужна я. Просто говорю.|Tagasi! Su kätised vajavad mind. Ma lihtsalt ütlen.",
      "Hold this corner. Twist. Harder. There.|Держи угол. Крути. Сильнее. Вот.|Hoia seda nurka. Keera. Tugevamini. Nii.",
    ],
    habit:
      "She shakes out every sheet with a snap that makes the dog jump.|Она встряхивает каждую простыню с таким щелчком, что собака подпрыгивает.|Ta raputab iga lina sellise plaksuga, et koer võpatab.",
    facts: [
      {
        id: "f26.line",
        ask: "Whose washing is whose?|Где чьё бельё?|Kelle pesu milline on?",
        text: "By the line, by the peg, by the patch. I could name half the town by their shirts, but I won’t.|По верёвке, по прищепке, по заплате. Пол-города могу назвать по рубахам, но не стану.|Nööri, pesulõksu ja paiga järgi. Pool linna tunneksin särkide järgi nimepidi ära, aga ma ei ütle.",
      },
    ],
    passing: [
      "Mind the line!|Осторожно, верёвка!|Ettevaatust, nöör!",
      "Hot water!|Горячая вода!|Kuum vesi!",
      "Good drying day.|Хороший день для сушки.|Hea kuivatusilm.",
    ],
  },
  // 27 Rik, apprentice
  {
    style:
      "An eager, chatty boy. Measures everything to see if it would float.|Шустрый болтливый мальчишка. Всё меряет — поплывёт ли.|Innukas, jutukas poiss. Mõõdab kõike, et näha, kas see ujuks.",
    work: "I sweep shavings and hand Otto the wrong mallet. And I build boats. Don’t tell him.|Мету стружку и подаю Отто не ту киянку. И строю лодки. Только ему не говори.|Pühin laaste ja ulatan Ottole vale nuia. Ja ehitan paate. Ära talle ütle.",
    knows: [
      [
        8,
        "Otto says a wedge has only one job. Mine has a sail.|Отто говорит, у клина одна работа. А у моего есть парус.|Otto ütleb, et kiilul on ainult üks töö. Minu omal on puri.",
      ],
      [
        5,
        "Leena’s cart could sail. I measure it every time she stops. She lets me.|Телега Леены может поплыть. Я меряю её на каждой остановке. Она разрешает.|Leena käru võiks ujuda. Mõõdan seda iga kord, kui ta peatub. Ta lubab.",
      ],
    ],
    place: [
      "bridge",
      "The mill bridge. Drop a chip on one side, run, and watch it come out the other.|Мельничный мост. Брось щепку с одной стороны, беги — и смотри, как она выплывет с другой.|Veskisild. Viska laast ühel pool vette, jookse ja vaata, kuidas see teiselt poolt välja tuleb.",
    ],
    rain: "Rain! Puddles! Every puddle is a sea.|Дождь! Лужи! Каждая лужа — море.|Vihm! Lombid! Iga lomp on meri.",
    dry: "Dry. No puddles. I have to use the gutter.|Сухо. Луж нет. Приходится пускать лодку по канаве.|Kuiv. Lompe pole. Pean rentslit kasutama.",
    wind: "Wind! My boat goes all by itself. Too fast, really.|Ветер! Лодка плывёт сама. Даже слишком быстро.|Tuul! Mu paat sõidab ise. Isegi liiga kiiresti.",
    evening:
      "Evening. Otto says bed. The boat says one more go.|Вечер. Отто говорит — спать. А лодка говорит — ещё разок.|Õhtu. Otto ütleb, et magama. Paat ütleb, et veel üks kord.",
    refuse: {
      topic:
        "Can I sail your boat?|Можно запустить твою лодку?|Kas ma võin su paati vette lasta?",
      line: "Not today. Maybe when it rains. Ask me at a big puddle.|Не сегодня. Может, когда будет дождь. Спроси меня возле большой лужи.|Täna mitte. Võib-olla vihmaga. Küsi suure lombi juures.",
    },
    again: [
      "You again! Want to see the boat? It’s better now.|Опять ты! Хочешь посмотреть лодку? Она теперь лучше.|Jälle sina! Tahad paati näha? See on nüüd parem.",
      "Shh. Otto’s working. Whisper.|Тсс. Отто работает. Шёпотом.|Pst. Otto töötab. Sosista.",
    ],
    habit:
      "He measures the gutter with a stick, then the stick with his hand, then gives up.|Он меряет канаву палкой, палку ладонью, а потом машет рукой.|Ta mõõdab rentslit kepiga, keppi käega ja annab siis alla.",
    facts: [
      {
        id: "f27.boat",
        ask: "How’s the boat?|Как лодка?|Kuidas paadil läheb?",
        text: "It floats! Mostly. Sideways, but that still counts.|Плавает! В основном. Боком, но это тоже считается.|Ujub! Enamasti. Külili, aga see läheb ka arvesse.",
      },
    ],
    passing: [
      "Watch my boat!|Смотри, моя лодка!|Ettevaatust, mu paat!",
      "Sorry!|Прости!|Vabandust!",
      "Is that a puddle?|Это лужа?|Kas see on lomp?",
    ],
  },
  // 28 Mina, herb gatherer
  {
    style:
      "At home outdoors, unhurried, a little odd. Measures the world in plants.|Лесная душа, неспешная, чуть странная. Меряет мир растениями.|Looduslaps, rahulik, pisut veider. Mõõdab maailma taimede järgi.",
    work: "I pick what grows by the roads and sell it to Lina. Dry only. Never wet.|Собираю то, что растёт у дорог, и продаю Лине. Только сухое. Никогда мокрое.|Korjan, mis teede ääres kasvab, ja müün Linale. Ainult kuiva. Mitte kunagi märga.",
    knows: [
      [
        6,
        "Lina pays by the bundle, but she looks at every stem.|Лина платит за пучок, но осматривает каждый стебель.|Lina maksab kimbu eest, aga vaatab iga varre üle.",
      ],
      [
        25,
        "Veiko lets me pick the churchyard yarrow. The dead don’t mind, he says.|Вейко разрешает мне рвать тысячелистник на погосте. Покойники не против, говорит.|Veiko lubab mul kirikuaiast raudrohtu korjata. Surnud ei pahanda, ütleb ta.",
      ],
    ],
    place: [
      "gate",
      "The road outside the gate. Eleven nettle patches to the first bend. I counted.|Дорога за воротами. Одиннадцать крапивных зарослей до первого поворота. Я считала.|Tee värava taga. Üksteist nõgeselaiku esimese käänakuni. Lugesin üle.",
    ],
    rain: "Rain. Nothing to pick. Wet herbs rot in the bundle.|Дождь. Собирать нечего. Мокрые травы в пучке гниют.|Vihm. Pole midagi korjata. Märjad taimed mädanevad kimbus.",
    dry: "Dry! Out by dawn, back by noon, every stem crisp.|Сухо! С рассвета в поле, к полудню назад, каждый стебель хрустит.|Kuiv! Koidikul välja, keskpäevaks tagasi, iga vars krõbe.",
    wind: "Wind. The seeds go where they like. Next year the patches move.|Ветер. Семена летят куда хотят. На будущий год заросли переедут.|Tuul. Seemned lendavad, kuhu tahavad. Järgmisel aastal kolivad laigud mujale.",
    evening:
      "Evening. I hang the bundles upside down and sit under them. Smells like summer.|Вечер. Развешиваю пучки вниз головой и сижу под ними. Пахнет летом.|Õhtu. Riputan kimbud tagurpidi üles ja istun nende all. Lõhnab suve järele.",
    refuse: {
      topic: "Where’s the best patch?|Где лучшие заросли?|Kus on parim laik?",
      line: "Not telling. Come with me one dry morning and you’ll see. Maybe.|Не скажу. Пойдём со мной в сухое утро — увидишь. Может быть.|Ei ütle. Tule mõnel kuival hommikul kaasa, siis näed. Võib-olla.",
    },
    again: [
      "You again. Smell this. Mint. Or not.|Опять ты. Понюхай. Мята. Или нет.|Jälle sina. Nuusuta. Piparmünt. Või mitte.",
      "Careful, that’s nettle. Too late?|Осторожно, это крапива. Поздно?|Ettevaatust, see on nõges. Liiga hilja?",
    ],
    habit:
      "She tucks a stem behind her ear and forgets it there for the rest of the day.|Она закладывает стебелёк за ухо и забывает его там до вечера.|Ta pistab varre kõrva taha ja unustab selle sinna terveks päevaks.",
    facts: [
      {
        id: "f28.herbs",
        ask: "What grows by the roads here?|Что растёт здесь у дорог?|Mis siin teede ääres kasvab?",
        text: "Nettle, yarrow, plantain for blisters. Bring me a stem and I’ll tell you if it’s safe.|Крапива, тысячелистник, подорожник от мозолей. Принеси стебель — скажу, не опасен ли.|Nõges, raudrohi, teeleht villide vastu. Too mulle vars, ütlen, kas see on ohutu.",
      },
    ],
    passing: [
      "Mind the nettles.|Осторожно, крапива.|Ettevaatust, nõgesed.",
      "Dry today?|Сегодня сухо?|Kas täna on kuiv?",
      "Smell that?|Чуешь?|Tunned lõhna?",
    ],
  },
  // 29 Toivo, bailiff
  {
    style:
      "Officious and impatient. Fond of seals and shortcuts.|Важный, нетерпеливый, любит печати и короткие пути.|Tähtsust täis ja kannatamatu. Armastab pitsereid ja otseteid.",
    work: "I serve the court. Summonses, seals, counting sacks when the guild asks. Somebody must.|Служу суду. Повестки, печати, пересчёт мешков, когда просит цех. Кто-то же должен.|Teenin kohut. Kohtukutsed, pitserid, kottide lugemine, kui gild palub. Keegi peab ju.",
    knows: [
      [
        13,
        "Vesta weighs the empty sack first. Fewer quarrels. More of my time.|Веста сперва взвешивает пустой мешок. Меньше споров. Зато я теряю больше времени.|Vesta kaalub kõigepealt tühja koti. Vähem tüli. Aga minu aega kulub rohkem.",
      ],
      [
        2,
        "Tomas wants everything in writing. I want everything sealed. We meet at the wax.|Томас хочет всё письменно. Я хочу всё под печатью. Встречаемся на воске.|Tomas tahab kõike kirjalikult. Mina tahan kõike pitseri all. Kohtume vaha juures.",
      ],
    ],
    place: [
      "guild",
      "The weighhouse. I keep the seal box there. Don’t touch it.|Весовая. Там у меня ящик с печатями. Не трогай.|Vaekoda. Hoian seal pitserikasti. Ära puutu.",
    ],
    rain: "Rain. The wax won’t set. Everyone waits. I hate waiting.|Дождь. Воск не застывает. Все ждут. Ненавижу ждать.|Vihm. Vaha ei tahene. Kõik ootavad. Ma vihkan ootamist.",
    dry: "Dry. Quick seals. Quick day. Good.|Сухо. Печати быстро. День быстро. Хорошо.|Kuiv. Kiired pitserid. Kiire päev. Hea.",
    wind: "Wind blew out my candle three times. The fourth time I sealed it in the dark.|Ветер трижды задул мою свечу. В четвёртый раз я запечатал в темноте.|Tuul puhus mu küünla kolm korda kustu. Neljandal korral pitseerisin pimedas.",
    evening:
      "Evening. Court’s shut. Ask me tomorrow, early, briefly.|Вечер. Суд закрыт. Спроси завтра, рано и коротко.|Õhtu. Kohus on kinni. Küsi homme, vara ja lühidalt.",
    refuse: {
      topic:
        "Who is summoned this week?|Кого вызывают на этой неделе?|Keda sel nädalal välja kutsutakse?",
      line: "Read it on the hall door when it’s posted. Not before.|Прочтёшь на двери ратуши, когда вывесят. Не раньше.|Loe raekoja uksel, kui see üles pannakse. Mitte enne.",
    },
    again: [
      "You. Again. Make it quick.|Ты. Опять. Давай быстро.|Sina. Jälle. Ütle ruttu.",
      "Have you got a seal? No? Then join the queue.|Печать есть? Нет? Тогда в очередь.|Kas sul on pitser? Ei? Siis järjekorda.",
    ],
    habit:
      "He presses his ring into a blob of cold wax, looks at it, and scrapes it off.|Он вдавливает перстень в комок холодного воска, смотрит и соскребает.|Ta vajutab sõrmuse külma vahatükki, vaatab ja kraabib maha.",
    facts: [
      {
        id: "f29.seal",
        ask: "What does a seal prove?|Что доказывает печать?|Mida pitser tõendab?",
        text: "That nobody has opened it since the wax. Not what’s inside, and not who packed it.|Что после печати никто не вскрывал. Не то, что внутри, и не то, кто укладывал.|Et keegi pole seda pärast pitseerimist avanud. Mitte seda, mis sees on, ega seda, kes pakkis.",
      },
    ],
    passing: [
      "Make way.|Посторонись.|Tee ruumi.",
      "Quicker than a queue.|Быстрее очереди.|Järjekorrast kiirem.",
      "Not now.|Не сейчас.|Mitte praegu.",
    ],
  },
  // 30 Silja, bell founder
  {
    style:
      "Quiet and attentive. Answers after a pause. Hears more than she says.|Тихая, внимательная, отвечает после паузы. Слышит больше, чем говорит.|Vaikne ja tähelepanelik. Vastab pärast pausi. Kuuleb rohkem, kui ütleb.",
    work: "I cast bells and mend the ones that crack. Mostly I listen to them.|Отливаю колокола и чиню треснувшие. Но больше слушаю.|Valan kelli ja parandan pragunenuid. Enamasti kuulan neid.",
    knows: [
      [
        4,
        "Ivo unties the bell rope when he thinks. I retie it. He’s thinking a lot this week.|Иво развязывает верёвку, когда думает. Я завязываю снова. На этой неделе он много думает.|Ivo harutab mõeldes kellaköie lahti. Mina seon selle jälle kinni. Sel nädalal mõtleb ta palju.",
      ],
      [
        11,
        "Sander and I came from different households. We serve the same table now.|Мы с Сандером из разных семей. Теперь служим за одним столом.|Sander ja mina oleme pärit eri peredest. Nüüd teenime ühe laua ääres.",
      ],
    ],
    place: [
      "cathedral",
      "The bell tower. Stand under it when it rings and you’ll feel it in your teeth.|Колокольня. Встань под ней, когда звонят, — почувствуешь зубами.|Kellatorn. Seisa selle all, kui kella lüüakse, siis tunned seda hammastes.",
    ],
    rain: "Rain. Bells sound lower in rain. People think I imagine it.|Дождь. В дождь колокола звучат ниже. Люди думают, мне кажется.|Vihm. Vihmaga kõlavad kellad madalamalt. Inimesed arvavad, et mulle ainult tundub.",
    dry: "Dry. The bronze is happy. Listen after the note ends.|Сухо. Бронзе хорошо. Слушай, когда звук уже стих.|Kuiv. Pronks on rahul. Kuula, kui heli on vaibunud.",
    wind: "Wind rings the small bells. By which one rings, I can tell you where it blows from.|Ветер звонит в малые колокола. По тому, какой звенит, скажу, откуда дует.|Tuul helistab väikseid kelli. Selle järgi, milline heliseb, ütlen, kust poolt puhub.",
    evening:
      "Evening. Supper at the house. I sit at the end, nearest the door.|Вечер. Ужин в доме. Сижу с краю, ближе к двери.|Õhtu. Õhtusöök majas. Istun laua otsas, ukse lähedal.",
    refuse: {
      topic:
        "Why did you join the house?|Почему ты пришла в дом?|Miks sa majja tulid?",
      line: "That’s between me and the house. Ask me again in a year.|Это между мной и домом. Спроси через год.|See on minu ja maja vahel. Küsi aasta pärast uuesti.",
    },
    again: [
      "Hello. … Sorry. I was listening to the bell.|Здравствуй. … Прости. Я слушала колокол.|Tere. … Vabandust. Ma kuulasin kella.",
      "You walk more quietly now. Good.|Ты теперь ходишь тише. Хорошо.|Sa kõnnid nüüd vaiksemalt. Hea.",
    ],
    habit:
      "She taps a cold bell with one knuckle and stands still until the hum is gone.|Она стучит костяшкой по холодному колоколу и замирает, пока гул не стихнет.|Ta koputab sõrmenukiga külma kella ja seisab liikumatult, kuni sumin vaibub.",
    facts: [
      {
        id: "f30.crack",
        ask: "How do you hear a crack?|Как ты слышишь трещину?|Kuidas sa pragu kuuled?",
        text: "A sound after the note ends, one that shouldn’t be there. Like a word somebody almost said.|Звук уже после ноты, которого не должно быть. Как слово, которое кто-то чуть не сказал.|Tooni järel heli, mida seal olla ei tohiks. Nagu sõna, mille keegi peaaegu ütles.",
      },
    ],
    passing: [
      "Listen.|Слушай.|Kuula.",
      "Hear that?|Слышишь?|Kuuled?",
      "Peace.|Мир тебе.|Rahu sulle.",
    ],
  },
  // 31 Henrik, retired reader
  {
    style:
      "Old, gentle, slow. Remembers how things were said, not what.|Старый, мягкий, неторопливый. Помнит, как говорили, а не что.|Vana, leebe, aeglane. Mäletab, kuidas räägiti, mitte mida.",
    work: "I used to read aloud for those who couldn’t. Now I sit, and people read to me, badly.|Раньше я читал вслух тем, кто не умел. Теперь сижу, и мне читают — плохо.|Varem lugesin ette neile, kes ei osanud. Nüüd istun ja mulle loetakse ette — halvasti.",
    knows: [
      [
        12,
        "Karel keeps old flyleaves. I’m glad somebody does.|Карел хранит старые форзацы. Хорошо, что хоть кто-то хранит.|Karel hoiab vanu eeslehti. Hea, et keegi hoiab.",
      ],
      [
        3,
        "Anu keeps a stool for me by the fire and pretends it’s an accident.|Ану держит для меня табурет у огня и делает вид, что случайно.|Anu hoiab mulle tule ääres taburetti ja teeb näo, nagu oleks see juhus.",
      ],
    ],
    place: [
      "inn",
      "The inn, by the fire. In the evenings I sit there and listen to people pause.|Трактир, у огня. По вечерам сижу там и слушаю, как люди замолкают.|Kõrts, tule ääres. Õhtuti istun seal ja kuulan, kuidas inimesed pausi peavad.",
    ],
    rain: "Rain. Old bones read the weather better than the bells.|Дождь. Старые кости читают погоду лучше колоколов.|Vihm. Vanad kondid loevad ilma paremini kui kellad.",
    dry: "A dry day. I’ll sit outside and let the light read to me.|Сухой день. Посижу снаружи, пусть свет мне почитает.|Kuiv päev. Istun õues ja lasen valgusel mulle ette lugeda.",
    wind: "Wind. It takes the end of every sentence. Speak up, would you?|Ветер. Уносит конец каждой фразы. Говори погромче, ладно?|Tuul. Viib iga lause lõpu ära. Räägi kõvemini, ole hea.",
    evening:
      "Evening. The inn, my stool, and somebody’s story with the pauses in the wrong places.|Вечер. Трактир, мой табурет и чья-то история с паузами не там, где надо.|Õhtu. Kõrts, mu taburet ja kellegi lugu, kus pausid on valedes kohtades.",
    refuse: {
      topic:
        "Why did you stop reading?|Почему ты перестал читать?|Miks sa lugemise lõpetasid?",
      line: "My eyes stopped before I did. Ask me some evening at the inn, with the fire going.|Глаза сдались раньше меня. Спроси как-нибудь вечером в трактире, у огня.|Silmad andsid alla enne mind. Küsi mõnel õhtul kõrtsis, kui tuli põleb.",
    },
    again: [
      "Ah. Company. Sit.|А. Компания. Садись.|Ah. Seltskond. Istu.",
      "Back again. Sit, if you can stand an old man’s silence.|Снова ты. Садись, если выдержишь стариковское молчание.|Jälle sina. Istu, kui vanamehe vaikimist välja kannatad.",
    ],
    habit:
      "He warms his hands over the fire long after they are warm.|Он греет руки у огня ещё долго после того, как они согрелись.|Ta soojendab käsi tule kohal veel kaua pärast seda, kui need on juba soojaks saanud.",
    facts: [
      {
        id: "f31.reader",
        ask: "What did a reader do here?|Чем здесь занимался чтец?|Mida ettelugeja siin tegi?",
        text: "Read out letters, deeds and accounts for people who couldn’t. Slowly, so they could stop you.|Читал письма, грамоты и счета тем, кто не умел. Медленно, чтобы можно было остановить.|Luges ette kirju, ürikuid ja arveid neile, kes ei osanud. Aeglaselt, et saaks vahele segada.",
      },
    ],
    passing: [
      "Let an old man by.|Пропусти старика.|Lase vanamees mööda.",
      "Evening.|Добрый вечер.|Head õhtut.",
      "Speak up.|Погромче.|Valjemini.",
    ],
  },
];
