export type Pattern = {
  name: string;
  method: number;
  lead: number;
  place: string;
  question: string;
  pieces: string[];
  answer: number[];
  proof: string;
  alternative: string;
  cost: string;
};
export const methods = [
  "Reconstruct time|Восстановить время|Taasta ajajoon",
  "Trace the wording|Проследить слова|Jälgi sõnastust",
  "Reconcile accounts|Сверить счета|Võrdle arveid",
  "Reconstruct the view|Восстановить обзор|Taasta vaade",
  "Trace the handovers|Проследить передачи|Jälgi üleandmisi",
  "Interpret the promise|Истолковать обещание|Tõlgenda lubadust",
];
const raw: [
  string,
  number,
  number,
  string,
  string,
  string[],
  number[],
  string,
  string,
  string,
][] = [
  [
    "The second bell|Второй звон|Teine kell",
    0,
    9,
    "bakery",
    "Put the deliveries between the two bells.|Расположи доставки между двумя звонами.|Järjesta saadetised kahe kella vahel.",
    [
      "Bread at first light|Хлеб на рассвете|Leib koidikul",
      "Flour after bread|Мука после хлеба|Jahu pärast leiba",
      "Ash at last bell|Зола к последнему звону|Tuhk viimase kella ajal",
    ],
    [0, 1, 2],
    "The first batch left before the sacks arrived.|Первый хлеб увезли до доставки мешков.|Esimene ahjutäis viidi enne kottide saabumist.",
    "The shutter book sets ash after flour.|В книге ставен зола идёт после муки.|Luugiraamatus järgneb tuhk jahule.",
    "The hearing names the late porter.|На слушании назовут опоздавшего носильщика.|Istungil öeldakse hilinenud kandja nimi.",
  ],
  [
    "The borrowed prayer|Чужая молитва|Laenatud palve",
    1,
    22,
    "cathedral",
    "Which retelling changed permission into a command?|В каком пересказе разрешение стало приказом?|Milline ümberjutustus muutis loa käsuks?",
    [
      "You may ring|Можно звонить|Võid kella lüüa",
      "You must ring|Надо звонить|Pead kella lööma",
      "I heard the bell|Я слышал звон|Kuulsin kella",
    ],
    [1],
    "The first prayer uses “may”.|В первой молитве стоит «можно».|Algpalves on „võid”.",
    "A dated note gives permission alone.|Записка с датой лишь разрешает.|Kuupäevaga sedel annab üksnes loa.",
    "The first speaker will be named.|Назовут первого рассказчика.|Esimese kõneleja nimi saab teatavaks.",
  ],
  [
    "The second receipt|Вторая расписка|Teine kviitung",
    2,
    26,
    "guild",
    "Ilse paid three pennies for the wash bench and linen. The new clerk at the counter has issued a second slip. Which entries balance her payment?|Ильзе уплатила три пенни за скамью и полотно. За новым столом выписали вторую расписку. Какие строки сходятся с платой?|Ilse maksis pesupingi ja lina eest kolm penni. Uus kirjutaja andis teise sedeli. Millised kanded vastavad tema maksele?",
    [
      "Bench · 1|Скамья · 1|Pink · 1",
      "Linen · 2|Полотно · 2|Lina · 2",
      "Copy · 3|Копия · 3|Ärakiri · 3",
    ],
    [0, 1],
    "The third entry copies the total.|Третья запись повторяет итог.|Kolmas kanne kordab summat.",
    "A split tally fits one payment of three.|Половинки бирки отмечают единую плату в три.|Pügalpulk näitab üht kolmepennist makset.",
    "Ilse’s accounts become public.|Счета Ильзе огласят.|Ilse arved tulevad avalikuks.",
  ],
  [
    "The blue sleeve|Синий рукав|Sinine käis",
    3,
    20,
    "market",
    "With the awning lowered, which part could a porter see?|Что мог видеть носильщик из-под опущенного навеса?|Mida nägi kandja langetatud varikatuse alt?",
    [
      "Face|Лицо|Nägu",
      "Sleeve below cloth|Рукав под тканью|Käis riide all",
      "Hat|Шляпу|Müts",
    ],
    [1],
    "The cloth cuts the line above the elbow.|Ткань закрывает всё выше локтя.|Riie varjab kõik küünarnukist kõrgemal.",
    "The measured stall plan puts the rail at shoulder height.|По чертежу перекладина на высоте плеча.|Mõõdetud plaan näitab latti õlakõrgusel.",
    "A shelter used in secret is identified.|Тайное укрытие станет известным.|Salajane varjualune tuleb ilmsiks.",
  ],
  [
    "The unbroken seal|Целая печать|Terve pitser",
    4,
    13,
    "guild",
    "Order the box handovers. The key stayed at the desk.|Упорядочи передачи ларца. Ключ оставался у стола.|Järjesta kasti üleandmised. Võti jäi lauale.",
    [
      "Weigher seals|Весовщица запечатывает|Kaalumeister pitseerib",
      "Porter carries|Носильщица переносит|Kandja viib",
      "Clerk receives|Писарь принимает|Kirjutaja võtab vastu",
    ],
    [0, 1, 2],
    "The same chipped seal appears on departure and arrival.|При отправке и приёмке одна и та же щербатая печать.|Saatmisel ja saamisel on sama täkkega pitser.",
    "Independent weighing slips agree.|Независимые весовые записи совпадают.|Eraldi kaalulehed ühtivad.",
    "Opening requires a second witness.|Для вскрытия нужен второй свидетель.|Avamiseks on vaja teist tunnistajat.",
  ],
  [
    "The last tenant|Последний жилец|Viimane üürnik",
    5,
    18,
    "lodgings",
    "Which example uses “last” to mean “former”?|В каком примере «последний» значит «прежний»?|Millises näites tähendab „viimane” eelmist?",
    [
      "Last until dawn|Последний до рассвета|Viimane koiduni",
      "Last before me|Последний до меня|Viimane enne mind",
      "Last for ever|Последний навеки|Viimane igavesti",
    ],
    [1],
    "A parallel lease calls the previous household “last”.|В другом договоре прежние жильцы названы последними.|Teine leping nimetab eelmist peret viimaseks.",
    "The retired steward used it for successive tenants.|Бывший управляющий так называл сменявшихся жильцов.|Vana valitseja kasutas sõna järjestikuste üürnike kohta.",
    "The next tenant inherits this usage.|На это сошлётся следующий жилец.|Järgmine üürnik saab samale tavale toetuda.",
  ],
  [
    "The warm oven|Тёплая печь|Soe ahi",
    0,
    16,
    "carver",
    "Order the intervals of a drying board.|Расположи этапы сушки доски.|Järjesta laua kuivatamise etapid.",
    [
      "Wet board|Сырая доска|Märg laud",
      "Oven cools|Печь остывает|Ahi jahtub",
      "Dry cut|Сухой срез|Kuiv lõige",
    ],
    [0, 1, 2],
    "A board put in hot would have split.|В горячей печи доска треснула бы.|Kuumas ahjus oleks laud lõhenenud.",
    "The baker records the cooling hour.|Пекарь записал время остывания.|Pagar märkis jahtumise aja.",
    "The baker must admit a late opening.|Пекарю придётся признать опоздание.|Pagar peab hilist avamist tunnistama.",
  ],
  [
    "The red lantern|Красный фонарь|Punane latern",
    1,
    3,
    "inn",
    "Which line adds a person nobody saw?|В какой фразе появляется человек, которого никто не видел?|Milline lause lisab inimese, keda ei nähtud?",
    [
      "A light went out|Свет погас|Tuli kustus",
      "The door shut|Дверь закрылась|Uks sulgus",
      "She blew it out|Она погасила свет|Tema puhus tule kustu",
    ],
    [2],
    "The courtyard account names no one.|Во дворе никто никого не назвал.|Õue ütluses ei nimetata kedagi.",
    "The inn bill records oil running out.|В счёте трактира записано, что масло кончилось.|Kõrtsiarve järgi sai õli otsa.",
    "The lodger’s visit may become known.|О визите постояльца могут узнать.|Öömajalise käik võib ilmsiks tulla.",
  ],
  [
    "The ferry change|Сдача за переправу|Parveraha",
    2,
    15,
    "ferry",
    "Which entries make up the two-penny return fare?|Какие записи дают два пенни за обратный путь?|Millised summad annavad kahepennise tagasisõidu?",
    [
      "Passenger · 1|Пассажир · 1|Reisija · 1",
      "Cart · 3|Телега · 3|Vanker · 3",
      "Basket · 1|Корзина · 1|Korv · 1",
    ],
    [0, 2],
    "The wheel ruts end on the near bank.|Колея кончается на ближнем берегу.|Rattarööpad lõpevad siinsel kaldal.",
    "The crossing tally names a basket and its bearer.|В записи о переправе корзина и та, кто её несла.|Ülesõidupulgal on korv ja kandja.",
    "The ferryman covers the missing fare.|Недостачу покроет паромщик.|Puudujäägi katab parvemees.",
  ],
  [
    "The high shutter|Высокая ставня|Kõrge luuk",
    3,
    10,
    "weaver",
    "Which opening frames the bridge from a seated loom?|Из какого проёма виден мост от станка?|Millisest avast näeb kangastelgede tagant silda?",
    [
      "Floor vent|Нижняя отдушина|Põrandaava",
      "Lower shutter|Нижняя ставня|Alumine luuk",
      "High slit|Верхняя щель|Ülemine pilu",
    ],
    [1],
    "From the bench the sill cuts off the water.|Со скамьи подоконник закрывает воду.|Pingilt varjab aknalaud vee.",
    "A measured elevation aligns only the lower opening.|По обмеру подходит лишь нижний проём.|Mõõtejoonisele sobib alumine ava.",
    "The witness loses a private lookout.|Свидетель лишится тайного обзора.|Tunnistaja kaotab salajase vaatekoha.",
  ],
  [
    "The borrowed key|Одолженный ключ|Laenatud võti",
    4,
    17,
    "keeper",
    "Trace the key while the box stayed with the keeper.|Проследи ключ, пока ларец оставался у привратницы.|Jälgi võtit, kui kast oli vahi käes.",
    [
      "Wax impression|Восковой слепок|Vahajäljend",
      "Smith files blank|Кузнец точит заготовку|Sepp viilib toorikut",
      "Fresh key returned|Новый ключ возвращён|Uus võti tagastati",
    ],
    [0, 1, 2],
    "New file marks distinguish the returned key.|Свежие следы напильника отличают возвращённый ключ.|Värsked viilijäljed eristavad tagastatud võtit.",
    "The smith charged for a blank, not a repair.|Кузнец взял за заготовку, а не за починку.|Sepp küsis raha tooriku, mitte paranduse eest.",
    "Both keys must be surrendered.|Придётся сдать оба ключа.|Mõlemad võtmed tuleb loovutada.",
  ],
  [
    "The green board|Зелёная доска|Roheline laud",
    5,
    8,
    "cooper",
    "What does “green” mean on the cooper’s bill?|Что означает «зелёный» в счёте бондаря?|Mida tähendab „roheline” püttsepa arvel?",
    [
      "Painted|Крашеный|Värvitud",
      "Unseasoned|Непросушенный|Kuivatamata",
      "Promised|Обещанный|Lubatud",
    ],
    [1],
    "An older bill lists green oak before drying.|В старом счёте зелёный дуб указан до сушки.|Vanal arvel on roheline tamm enne kuivatamist.",
    "A split stave is unpainted and still damp.|Расколотая клёпка не окрашена и ещё сырая.|Lõhenenud tünnilaud on värvimata ja niiske.",
    "The buyer must wait another season.|Покупателю ждать ещё сезон.|Ostja peab ootama veel ühe hooaja.",
  ],
];
export const patterns: Pattern[] = raw.map(
  ([
    name,
    method,
    lead,
    place,
    question,
    pieces,
    answer,
    proof,
    alternative,
    cost,
  ]) => ({
    name,
    method,
    lead,
    place,
    question,
    pieces,
    answer,
    proof,
    alternative,
    cost,
  }),
);

export const dilemmas: [string, string][] = [
  [
    "Ask the porter in private|Расспросить носильщика наедине|Küsitle kandjat nelja silma all",
    "Challenge the timed alibi|Оспорить алиби по часам|Vaidlusta ajaline alibi",
  ],
  [
    "Withhold the first speaker’s name|Скрыть имя первого рассказчика|Hoia esimese kõneleja nimi varjul",
    "Name the source at prayers|Назвать источник на молитве|Nimeta allikas palvusel",
  ],
  [
    "Compare the books after closing|Сверить книги после закрытия|Võrdle arveid pärast sulgemist",
    "Clear the debt at a hearing|Снять долг на слушании|Õienda võlg istungil",
  ],
  [
    "Protect the hiding place|Сохранить тайну укрытия|Hoia peidupaik salajas",
    "Display the measured view|Показать обмеренный вид|Näita mõõdistatud vaadet",
  ],
  [
    "Return the box intact|Вернуть ларец целым|Tagasta suletud kast",
    "Open it before a witness|Открыть при свидетеле|Ava tunnistaja ees",
  ],
  [
    "Defend the older custom|Защитить старый обычай|Kaitse vana tava",
    "Uphold the literal lease|Отстоять букву договора|Kaitse lepingu sõnastust",
  ],
  [
    "Allow another drying day|Дать ещё день на сушку|Anna veel üks kuivatuspäev",
    "Record the late opening|Записать опоздание|Märgi hilinemine üles",
  ],
  [
    "Keep the lodger’s name private|Скрыть имя постояльца|Hoia öömajalise nimi salajas",
    "Read the oil bill aloud|Прочесть счёт за масло|Loe õliarve ette",
  ],
  [
    "Let the ferryman cover the fare|Принять плату от паромщика|Lase parvemehel tasuda",
    "Amend the ferry charges|Исправить тариф переправы|Paranda parvetasu",
  ],
  [
    "Change the interview setting|Изменить место беседы|Muuda vestluspaika",
    "Reconstruct the window in public|Показать окно при свидетелях|Taasta aknavaade avalikult",
  ],
  [
    "Entrust both keys to the keeper|Доверить оба ключа привратнице|Usalda mõlemad võtmed vahile",
    "List both keys at the counter|Внести оба ключа в список ратуши|Kanna mõlemad võtmed rae nimekirja",
  ],
  [
    "Allow the buyer to wait|Позволить покупателю подождать|Luba ostjal oodata",
    "Enter a new delivery date|Записать новый срок поставки|Kanna kirja uus tarnepäev",
  ],
];
