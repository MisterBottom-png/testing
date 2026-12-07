# Three-language review (2026-12-07)

All player-facing text was read in English, Russian and Estonian (about 1,550 strings) for grammar, sense, same meaning in all three, natural wording, one name per thing, and facts (places, directions, hours). 201 lines were fixed: 112 Russian, 72 Estonian, 17 English. Story-case text was checked too but is not listed here.

Code fixes made at the same time: names shown in Latin letters in Russian (Oren, witness lists), "1 personal pennies" and "1 town minutes", "24 h" untranslated, "Wait ·" in front of event times on the route panel, a sunny market line at night, rain and "Evening" greetings at the wrong time, "Come in out of the wet" on dry days, "tap to talk" on desktop, the mortuary street labelled "South Lanes", Eda talking about herself by name, Maret said to sell at a market stall she never visits, Marta's hint during evening prayers, the Russian name of the physician's house not understood when typed.

Mark the last column with ✓ or write a better line.

| Where | Lang | Before | After | Why | OK? |
|---|---|---|---|---|---|
| people.ts:87 | ru | Она складывает каждую ткань вдвое, потом ещё раз, хотя та и так ровная. | Она дважды складывает каждый кусок полотна, потом ещё раз, хотя он и так квадратный. | twice is not in half; cloth piece; square | |
| people.ts:87 | et | kuigi see oli juba nelinurkne | kuigi see oli juba ruudukujuline | square, not just four-cornered | |
| people.ts:97 | ru | В списке у ворот. | В списке имущества у ворот. | name the estates list as elsewhere | |
| people.ts:156 | ru | если моя слишком в муке | если моя вся в муке | awkward phrase | |
| people.ts:261 | ru | Завсегдатаи убирают кружки, пока я не подошла. | Завсегдатаи убирают кружки раньше, чем я подойду. | wrong tense after пока не | |
| people.ts:261 | et | enne, kui jõuan | enne, kui ma nendeni jõuan | jõudma needs a goal | |
| people.ts:358 | ru | кто бы где ни родился | чьими бы детьми они ни были | born to whom, not where | |
| people.ts:387 | en | The south gate. | The South Gate. | place name is South Gate | |
| people.ts:491 | et | Tänav arsti maja juures. | Tänav arsti korteri juures. | building is Arsti korter | |
| people.ts:555 | ru | Он нажимает на каждый угол табурета | Он по очереди нажимает на каждый угол табурета | in turn was dropped | |
| people.ts:573 | ru | Больше ржаной. | В основном ржаной. | 'mostly', not 'more' | |
| people.ts:581 | ru | На весь стол, пересчитанный дважды. | На весь стол, и пересчитывает дважды. | participle agreed with table, not bread | |
| people.ts:586 | ru | Продаю, что осталось от печи, | Продаю, что осталось от выпечки, | 'left of the stove' reads as stove remains | |
| people.ts:588 | ru | Дождь на хлебное полотно. | Дождь на хлебном полотне. | wrong case after на without verb | |
| people.ts:592 | ru | Вчерашний хлеб — дёшево. | Вчерашний хлеб идёт задёшево. | adverb without verb sounds broken | |
| people.ts:607 | en | the one with the ears is my brother | the one with the big ears is my brother | RU/ET say big/sticking-out ears | |
| people.ts:611 | ru | Свежая ржаная! | Свежий ржаной! | agree with хлеб, as in work line | |
| people.ts:619 | ru | Судит о людях по их ткани. | Судит о людях по их одежде. | 'by their fabric' is odd; ET says clothes | |
| people.ts:639 | ru | После заката бросаю. | После заката заканчиваю. | бросаю sounds like quitting for good | |
| people.ts:643 | et | valmis ja makstud | valmis ja kinni makstud | pay for = kinni maksma | |
| people.ts:703 | en | A copy hangs at the house. | A copy hangs at the House of the Lamp. | player cannot tell which house; matches kept.rota | |
| people.ts:703 | ru | Копия висит в доме. | Копия висит в Доме лампады. | same as en | |
| people.ts:703 | et | Ärakiri ripub majas. | Ärakiri ripub Lambikojas. | same as en | |
| people.ts:757 | en | Never interrupts. | A dry pen never interrupts. | fragment makes no sense on its own | |
| people.ts:757 | ru | Никогда не перебивает. | Сухое перо не перебивает. | same as en | |
| people.ts:757 | et | Ei sega kunagi vahele. | Kuiv sulg ei sega vahele. | same as en | |
| people.ts:781 | et | enne igat kaalumist | enne iga kaalumist | standard form after enne | |
| people.ts:813 | ru | которые она всё равно подшивает | которые она всегда укорачивает | EN 'always shortens' | |
| people.ts:821 | ru | Нет ничего слишком короткого, чтобы не сберечь. | Даже самый короткий обрывок стоит сберечь. | word-for-word, clumsy | |
| people.ts:879 | ru | После темноты не перевожу. | Как стемнеет, не перевожу. | calque of 'after dark' | |
| people.ts:879 | et | Pärast pimedat üle ei vii. | Pimedas üle ei vii. | calque of 'after dark' | |
| people.ts:956 | ru | кто прошёл между. | кто прошёл за день. | bare между is ungrammatical | |
| people.ts:964 | ru | и она лучше всех. | и до сих пор лучшая. | 'still the best' lost | |
| people.ts:1053 | et | Püüan ratta järgi häälestada. | Püüan viiulit ratta järgi häälestada. | häälestama needs an object | |
| people.ts:1116 | et | paistab odav kangas kallis. | paistab odav kangas kallina. | paistma takes essive | |
| people.ts:1136 | ru | Плотное плетение, | Плотное тканьё, | плетение is for baskets, not linen | |
| people.ts:1140 | et | Vihmaga paistab kallim! | Vihmaga paistab kallimana! | paistma takes essive | |
| people.ts:1149 | ru | через мост и назад | через мост и обратно | usual Russian is и обратно | |
| people.ts:1200 | ru | С длинными он долго говорит. | С длинными он говорит слишком долго. | ‘too long’ was lost | |
| people.ts:1196 | et | aga virisebki vähem | aga viriseb vähem | the -ki ending reads oddly here | |
| people.ts:1223 | et | Siin. Küünlajupp | Võta. Küünlajupp | handing something over: Võta, not Siin | |
| people.ts:1231 | ru | развязывает верёвку. | развязывает колокольную верёвку. | ‘bell’ rope was lost | |
| people.ts:1300 | ru | Моей первой попытке она не верит. | Моей первой попытке она никогда не верит. | ‘never’ was lost | |
| people.ts:1300 | et | Minu esimest katset ta ei usalda. | Minu esimest katset ta ei usalda kunagi. | ‘never’ was lost | |
| people.ts:1365 | ru | Ещё над землёй? | Ещё не под землёй? | Russian says ‘not under the ground yet’ | |
| people.ts:1373 | ru | на некоторых камнях один знак? | на некоторых камнях один и тот же знак? | clearer: the same mark | |
| people.ts:1373 | et | Miks on mõnel kivil sama märk? | Miks on mitmel kivil sama märk? | singular mõnel kivil makes no sense with ‘same’ | |
| people.ts:1374 | ru | покупает знак один раз и держит его. | покупает знак один раз, и он остаётся за ней. | держит его sounds wrong here | |
| people.ts:1374 | et | Pere ostab märgi korra ja hoiab seda. | Pere ostab märgi ühe korra ja jääb selle juurde. | keeps (using) it, not holds it | |
| people.ts:1452 | ru | Приходится пускать в канаве. | Приходится пускать лодку по канаве. | object missing; по канаве | |
| people.ts:1459 | ru | Спроси у большой лужи. | Спроси меня возле большой лужи. | said ‘ask the puddle’ | |
| people.ts:1466 | ru | а потом бросает. | а потом машет рукой. | бросает reads as ‘throws it’ | |
| people.ts:1488 | et | aga vaatab iga vart. | aga vaatab iga varre üle. | looks over = üle vaatama | |
| people.ts:1535 | ru | Меньше споров, зато моё время уходит. | Меньше споров. Зато я теряю больше времени. | ‘more of my time’ was vague | |
| people.ts:1566 | en | That nobody opened it since the wax. | That nobody has opened it since the wax. | since needs has opened | |
| people.ts:1566 | ru | Что никто не открывал после воска. | Что после печати никто не вскрывал. | после воска sounds odd | |
| people.ts:1595 | et | Kuula pärast noodi lõppu. | Kuula, kui heli on vaibunud. | noot is a written note; match her cast line | |
| people.ts:1614 | et | Noodi järel heli, | Tooni järel heli, | noot is a written note | |
| people.ts:1635 | et | tule ääres tooli | tule ääres taburetti | stool, not chair | |
| people.ts:1646 | et | Kõrts, mu tool | Kõrts, mu taburet | stool, not chair | |
| people.ts:1650 | ru | Сначала перестали глаза, потом я. | Глаза сдались раньше меня. | перестали needs an object | |
| people.ts:1650 | et | Silmad lõpetasid enne mind. | Silmad andsid alla enne mind. | lõpetasid needs an object | |
| words.ts:57 | ru | Экспорт | Экспортировать | buttons are verbs elsewhere | |
| words.ts:56 | ru | Импортировать | Импортировать сохранение | object missing | |
| words.ts:77 | ru | Лицо | Лицевая сторона | name of a side of an object | |
| words.ts:64 | ru | Написать ответ… | Написать свой ответ… | own dropped | |
| words.ts:67 | et | Kirjuta märkus… | Kirjuta märge… | match tab name märkmed | |
| words.ts:108 | ru | Доставь копию в ратушу до полудня завтра. | Доставь копию в ратушу завтра до полудня. | word order | |
| words.ts:118 | ru | Счета станут общими. | Счета станут открытыми. | public, not shared | |
| words.ts:124 | et | Anna seitse penni leivavanemale. | Anna seitse penni leivajagajale. | role name is Leivajagaja | |
| words.ts:127 | et | Jäta arhiivi pitseeritud tunnistus. | Jäta arhiivi pitseeritud ülestähendus. | account, not certificate | |
| words.ts:139 | ru | Совет платит три пенни. | Сбор совета в три пенни она платит сама. | Ada pays the fee, not the council | |
| words.ts:146 | et | Leena paneb koti surnukambri trepile. | Leena paneb koti surnukambri trepi kõrvale. | beside, not on | |
| words.ts:146 | ru | Леена ставит сумку у ступеней. | Леена ставит сумку у ступеней покойницкой. | mortuary dropped | |
| words.ts:155 | et | Leena tuleb tunnistajaga. | Leena tuleb tunnistajaga tagasi. | returns | |
| words.ts:157 | ru | вдоль старого русла | вдоль старого мельничного канала | millrace | |
| words.ts:157 | et | vana veskikanali kaudu kõrtsi alla | mööda vana veskikanalit kõrtsi alla | along, not via | |
| words.ts:159 | ru | Эти строки читали ещё при жизни людей. | Эти строки читали вслух ещё при жизни их хозяев. | whose lives; read aloud | |
| words.ts:159 | et | Su pöial leiab pausi enne pilku. | Su pöial leiab pausi enne, kui silm sõnadeni jõuab. | unclear phrase | |
| words.ts:162 | et | Ivo märgib ümbrisele tunnistajad. | Ivo kirjutab ümbrisele tunnistajate nimed. | names of witnesses | |
| talk.ts:71 | ru | На доске у ворот, и копия в трактире. | На доске у ворот, а копия — в трактире. | conjunction and dash | |
| talk.ts:74 | ru | На мельнице, и копия на полке в ратуше. | На мельнице, а копия — на полке в ратуше. | conjunction and dash | |
| targets.ts:114 | ru | Доска объявлений с приколотым списком наследств. | Доска объявлений с приколотым списком имущества. | record is Список имущества | |
| targets.ts:114 | et | Teadetetahvel, millele on kinnitatud pärandite nimekiri. | Teadetetahvel, millele on kinnitatud varaloend. | record is varaloend | |
| targets.ts:110 | ru | Стойка в ратуше, вытертая добела | Стол в ратуше, вытертый добела | counter is стол elsewhere | |
| targets.ts:97 | et | Raske linane eesriie. | Raske linane kardin. | kardin elsewhere | |
| places.ts:60 | ru | Список наследств | Список имущества | match record and talk | |
| places.ts:60 | et | Pärandite nimekiri | Varaloend | match record and talk | |
| places.ts:68 | ru | Общая стойка | Открытый стол | counter is стол, open counter | |
| places.ts:71 | ru | Кадка для дождя | Кадка для дождевой воды | rain tub | |
| decisions.ts:178 | ru | «Не через стойку. | «Не через стол. | counter is стол elsewhere | |
| main.ts:243 | et | Mälu on täis. | Salvestusruum on täis. | storage, same as next message | |
| main.ts:2233 | ru | Голоса не слышно: вы не вошли. | Голоса не слышно: вход не выполнен. | player is ты elsewhere | |
| main.ts:2299 | ru | Войдите для доступа к диалогам, решениям и озвучке ИИ. | Войди, чтобы пользоваться живыми диалогами, решениями и озвучкой. | ты form; live | |
| main.ts:2300 | ru | Вы играете в полную авторскую версию. | Ты играешь в полную авторскую версию. | ты form | |
| main.ts:850 | ru | Ваш идентификатор игрока | Твой идентификатор игрока | ты form | |
| main.ts:2241 | ru | Он вернётся в следующий час. | Голос вернётся в следующий час. | it refers to voice, not limit | |
| main.ts:2241 | et | See naaseb järgmisel tunnil. | Hääled on järgmisel tunnil taas kuulda. | it refers to voice, not budget | |
| main.ts:777 | ru | Подсказки по запросу | Подсказки в дневнике по запросу | journal dropped | |
| main.ts:877 | ru | На сенсорном экране движение слева, обзор касанием улицы. На карте можно выбрать любую дверь. | На сенсорном экране двигайся джойстиком и тяни по улице для обзора. С карты можно дойти прямо до любой двери. | walk directly dropped | |
| main.ts:930 | ru | Спросить о записи в дневнике | Спросить о записи из дневника | same label in talk.ts | |
| main.ts:1055 | ru | Следующий звон | До следующего звона | parallel with other wait options | |
| main.ts:1061 | ru | Ближайшее утро | До утра | parallel with other wait options | |
| main.ts:1067 | et | Homme samal ajal | Homme sama ajani | parallel with other wait options | |
| main.ts:1142 | et | Rae varaloend | Raekoja varaloend | hall is raekoda | |
| main.ts:1262 | ru | Мальчик пускает клин по канаве. | Ребёнок пускает клин по канаве. | child, not boy | |
| main.ts:1252 | ru | Леена ждёт у стопки тюков. | Леена ждёт у стопки невостребованных тюков. | unclaimed dropped | |
| main.ts:1252 | et | Leena ootab pakkide juures. | Leena ootab järeletulemata pakkide juures. | unclaimed dropped | |
| main.ts:1255 | ru | На двух семейных камнях знак колеса. | На двух семейных надгробиях один и тот же знак колеса. | share = same mark | |
| main.ts:1255 | et | Kahel perekivil on rattamärk. | Kahel perekonna hauakivil on sama rattamärk. | perekivi unclear; same mark | |
| main.ts:1284 | et | Tomas lükkab kaebuslehe üle laua. | Tomas lükkab kaebuslehe üle leti. | counter is lett | |
| main.ts:1333 | en | min after an interview | min per conversation | talk costs 2 minutes | |
| main.ts:1333 | ru | мин после беседы | мин на беседу | talk costs 2 minutes | |
| main.ts:1333 | et | min pärast vestlust | min vestluse kohta | talk costs 2 minutes | |
| main.ts:1346 | ru | Один посетитель может прочесть опись, но не вскрыть печать. | Один посетитель может прочесть надпись на обёртке, но не вскрыть печать. | wrapper, not inventory | |
| main.ts:1346 | et | Üksik külaline saab ümbrist lugeda | Üksik külaline saab ümbrise kirja lugeda | read the writing | |
| main.ts:1383 | ru | Новая встреча | Повторная встреча | contrast with first meeting | |
| main.ts:1383 | et | Uus kohtumine | Taaskohtumine | contrast with first meeting | |
| main.ts:1821 | et | Eemalda märgistus | Eemalda esiletõstmine | match Tõsta esile | |
| main.ts:1865 | ru | Осмотреть след | Осмотреть независимый след | independent dropped | |
| main.ts:1873 | ru | Свериться с записью | Свериться с записью для сравнения | comparison dropped | |
| main.ts:2043 | ru | «Печать в силе, пока он сам не опровергнет». | «Печать в силе, пока он сам не скажет иначе». | verb needs object | |
| main.ts:2083 | et | Siin laua juures. | Siin leti juures. | counter is lett | |
| main.ts:2569 | ru | Ручные рукописи доступны в сохранениях. | Рукописи, сохранённые вручную, останутся в «Сохранениях». | Ручные рукописи = handwritten | |
| main.ts:2754 | ru | Эта версия оставляет дату необъяснённой. | Эта версия не объясняет датированную запись. | the record, not the date | |
| main.ts:2893 | et | Privaatne küsimus võtab | Omaette küsimine võtab | match Omaette (in private) | |
| main.ts:3527 | ru | Сдвигай листки вверх для проверки интервала. | Сдвигай листок вверх, чтобы изменить интервал. | revise, not check | |
| sim.ts:1283 | en | across the western bridge | across the Mill Bridge | all three bridges cross the western river; name the one at the mill (place name Mill Bridge) | |
| sim.ts:1283 | ru | за западным мостом | за Мельничным мостом | same as en: use the place name Мельничный мост | |
| sim.ts:1283 | et | läänesilla taga | Veskisilla taga | same as en: use the place name Veskisild | |
| sim.ts:1289 | ru | Сравни почерк с насечками за своим столом. | Сравни почерк со свинцовой биркой за своим столом. | en and et say the tally; the item is called свинцовая бирка everywhere | |
| sim.ts:1289 | et | Korteris on aabits. Henrik mäletab ettelugejat. | Sinu korteris ootab aabits. Henrik mäletab endist ettelugejat. | en says your lodging and the old reader; both were dropped | |
| sim.ts:1287 | et | rae kviitungikontse | raekoja kviitungikontse | en says the counterfoils at the hall (place), not the council’s | |
| sim.ts:431 | ru | Взять доверенный пенни за копию | Оплатить копию доверенным пенни | ru reads like taking a penny in return for a copy; en is pay for copying with it | |
| sim.ts:480 | ru | Сверить книги втайне | Уладить счёт с глазу на глаз | en is settle the account privately; ru repeated the public option’s verb and says secretly | |
| sim.ts:484 | ru | Запечатать показание | Запечатать свои показания | plural is the normal form; en says your deposition | |
| sim.ts:498 | ru | Прийти на следующие слушания | Прийти на следующие слушания на рынке | en and et say market hearing; the button only appears at the market | |
| sim.ts:506 | ru | Подержать стойку тента | Подержать мокрый шест навеса | тент is modern; game uses навес; wet was dropped | |
| content.ts:133 | ru | Мастерская писца | Мастерская переписчика | Karel is Переписчик; писарь/писец is Tomas’s and Ada’s job; typed-place matcher in words.ts expects переписчик, so this also fixes matching. talk.ts:60 has the same text | |
| content.ts:174 | et | Vanade uksepiitade hinged on eri kõrgusel. | Seina ääres on vanad uksepiidad, hingesälgud eri kõrgusel. | en: frames lean on the wall and the hinge cuts (not hinges) are at different heights | |
| content.ts:102 | ru | вьётся стружка | вьётся дубовая стружка | oak dropped; et keeps it | |
| content.ts:318 | ru | Хозяйка жилья | Квартирная хозяйка | usual Russian word for landlady | |
| content.ts:331 | et | Vihm teeb odava kanga kalliks. | Vihmaga paistab odav kangas kallis. | et says rain makes cloth expensive; en says it only looks dear | |
| content.ts:354 | et | Palvekirjutaja | Palvekirjade kirjutaja | palvekirjutaja reads as someone who writes prayers; she writes petitions | |
| content.ts:367 | ru | Ветер экономит утро отжима. | Ветер избавляет меня от утра отжима. | экономит утро отжима is a word-for-word calque | |
| content.ts:390 | ru | Литейщица | Литейщица колоколов | bell was dropped; on its own it is just a foundry worker | |
| life.ts:39 | ru | Пярт доигрывает даже за ужином. | Пярт не доест ужин, пока не доиграет. | en: he never finishes supper before the tune; ru says he plays even at supper | |
| life.ts:39 | et | Pärt ei söö kunagi õhtusööki enne viisi lõpuni. | Pärt ei lõpeta õhtusööki enne, kui viis on mängitud. | enne viisi lõpuni is ungrammatical (enne needs lõppu); also finishes, not eats | |
| life.ts:44 | ru | А я думаю, пол кривой. | А я говорю, что у него пол кривой. | en: I say his floor slopes; ru lost his and say | |
| life.ts:48 | et | Henrik kirjutas kord lehe tindita. | Henrik kirjutas kord lehe tindita ümber. | en is copied a page, not wrote one | |
| life.ts:72 | ru | На банках Лины миндалевидный надрез. | На возвращённых банках Лины миндалевидный надрез. | returned was dropped; it is the point of the clue | |
| life.ts:72 | et | Lina purkidel on mandlikujuline sälk. | Lina tagastatud purkidel on mandlikujuline sälk. | returned was dropped | |
