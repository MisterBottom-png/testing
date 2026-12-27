/* Домашняя летопись. На полке остаются те же лица, даже если жильцы уплыли. */
(function () {
  'use strict';
  const LC = window.LC, A = LC.aquarium = {}, { ui, room, snd } = LC;
  const { h, btn, icon } = ui;
  const one = (accept) => (list) => list.filter(accept).slice(0, 1);
  const any = () => true;
  const is = (...ids) => (r) => ids.includes(r.sp);
  const two = (a, b) => (list) => {
    for (const r of list) {
      if (!a(r)) continue;
      const s = list.find((q) => q !== r && b(q, r));
      if (s) return [r, s];
    }
    return [];
  };
  const pair = two(any, any);
  const titles = A.titles = [];
  function tale(id, title, hint, cast, coins, intro, reply, kindness, profit, effect) {
    titles.push({ id, title, hint, cast, coins, intro, reply, endings: [kindness, profit], effect });
  }

  tale('key', 'Второй ключ', 'Посели дома первого жильца.', one(any), 12,
    'Мне бы ключ от дома. Если я вдруг захочу вернуться.',
    'Под камешком лежат два ключа. Один от крышки. Другой тёплый, с отпечатком твоего плавника.',
    ['Отдать оба', 'Утром ключи лежат на месте. Рядом записка «Приходи, когда захочешь». Теперь и у тебя есть ключ от дома.'],
    ['Взять залог', 'Жилец внёс залог. В графе «хозяин квартиры» аккуратно нарисовал стекло.'], 'knock');

  tale('crumb', 'Место за столом', 'Покорми жильцов и загляни в истории до следующего заброса.',
    (list) => LC.st.fed === LC.st.casts ? list.slice(0, 1) : [], 14,
    'Одну крошку оставим тому, кто сегодня не пришёл.',
    'Крошка исчезает у тебя на глазах. На её месте остаётся мелочь и мокрый след от локтя.',
    ['Подвинуться', 'Из-под стола вылезает стул. На нём твоя детская панамка. С кухни кричат, чтобы ты мыл плавники.'],
    ['Выдать счёт', 'Из пустоты просят книгу жалоб. Пока ищешь, пустота съедает ещё и книгу. За неё тоже платит.'], 'chomp');

  tale('wall', 'Слышимость', 'Нужны два жильца.', pair, 22,
    'По ту сторону стекла кто-то ходит кругами. Уже третью ночь.',
    'А ты не смотри. Он думает, что мы за ним наблюдаем. Давай постучим ему, что всё хорошо.',
    ['Постучать в ответ', 'Тук. Тук. Пауза. Тук. Ответ приходит с той стороны, где стоишь ты.'],
    ['Продавать билеты', 'На стекло клеят афишу «Рыба у себя дома». Первые три ряда уже намокли.'], 'knock');

  tale('twin', 'Однофамильцы', 'Посели вместе двух людей одного вида.', two(any, (r, s) => r.sp === s.sp), 32,
    'Вчера вместо меня на работу вышел кто-то другой.',
    'Очень удобно. Давай сегодня тоже никто не выйдет. Скажем, у нас на двоих одно больничное место.',
    ['Дать выходной', 'Впервые за много лет оба выспались. Приснились друг другу на работе.'],
    ['Завести табель', 'В табеле две фамилии, три зарплаты и один несчастный случай. Все расписались заранее.'], 'stamp');

  tale('night', 'Под одеялом', 'Зайди ночью к двум жильцам.', (list) => LC.hourName() === 'night' ? pair(list) : [], 36,
    'Каждую ночь нас пересчитывают. Шёпотом.',
    'Сегодня сошлось. Если не шевелиться, мы оба за одного. Слышишь, там начинают сначала?',
    ['Укрыть обоих', 'Под одеялом мирно сопят. Ты считаешь до двух и, сам того не заметив, засыпаешь третьим.'],
    ['Нанять счётчика', 'Утром на стекле ведомость. Зарплата за ночь. Минус один за то, что уснул.'], 'hull');

  tale('mail', 'До востребования', 'Курьер или Почтальонша и ещё один жилец.', two(is('courier', 'post'), any), 28,
    'Заказное. Получатель указан как «тот, кто откроет». Распишитесь хвостом.',
    'Я такие уже открываю во сне. Внутри конверт поменьше. А в самом маленьком слышно море.',
    ['Приложить к уху', 'Море тихо спрашивает, дошло ли оно. Ты говоришь, что да. На минуту в доме становится сухо.'],
    ['Вернуть за плату', 'Почта возвращает деньги за пересылку. Конверт возвращается сам. Теперь он дышит.'], 'parcel');

  tale('garden', 'Урожай', 'Дачник, Бабушка, Грибник или Пекарь после кормления.',
    (list) => LC.st.fed === LC.st.casts ? one(is('dachnik', 'babushka', 'gribnik', 'baker'))(list) : [], 30,
    'Прошлой весной тут посадили печенье. Сначала, конечно, долго ничего не было.',
    'Между камнями пробился маленький жёлтый росток. Тянется к лампе. На каждом листике чётко видны зубы.',
    ['Полить', 'Утром к стеклу прислонилась булочка размером с голову. Откусить не решаешься. Она тоже.'],
    ['Собрать семена', 'Пакетики разошлись за час. На обороте мелко напечатано «Хранить подальше от пальцев».'], 'splish');

  const office = is('boss', 'buh', 'plankton', 'meeting', 'hand', 'face');
  tale('work', 'Сокращение воды', 'Два работника из офиса. Подойдут и Правая рука, и Совещание.',
    two(office, office), 60,
    'С понедельника нам урезают воду на четверть. Можно я буду дышать по средам?',
    'Пузырьки тоже посчитали. На подпись осталась одна бумага. Там ещё сухое место.',
    ['Размочить приказ', 'Чернила расплылись. До выяснения обстоятельств разрешили всем дышать за счёт предприятия.'],
    ['Сдать макулатуру', 'Приказ весил шесть килограммов. На вырученные деньги отдел завёл себе воздух.'], 'stamp');

  tale('lift', 'Этаж минус один', 'Жилец с глубины от 150 м и кто-нибудь с мелководья.',
    two((r) => r.z >= 3, (r) => !r.z), 165,
    'Ты всё спрашиваешь, как там, внизу. Так поехали. Лифт опять работает.',
    'Кнопка всего одна. Написано «Сюда». А в зеркале мы уже приехали и выходим.',
    ['Придержать дверь', 'Из кабины долго выходят твои отражения. Последнее, самое старенькое, берёт тебя под плавник.'],
    ['Стать лифтёром', 'За проезд платят глубиной. Из кармана теперь можно достать дно.'], 'buoyBell');

  tale('leak', 'Мелкий ремонт', 'Сантехник, Сосед сверху или Шахтёр-удильщик в аквариуме с диваном или больше.',
    (list) => LC.st.up.tank >= 2 ? one(is('plumber', 'upstairs', 'miner'))(list) : [], 100,
    'Здесь, под диваном, течёт. Очень медленно. Понемногу вытекает четверг.',
    'В тазике уже набралось полдня. У самого дна кто-то моет после обеда посуду.',
    ['Перекрыть кран', 'В доме впервые тихо. За стеной кто-то очень вежливо просит вернуть хотя бы обед.'],
    ['Разлить по банкам', 'Получились крепкие домашние полчаса. На крышках написано «Открывать только на работе».'], 'water');

  tale('photo', 'Семейный снимок', 'Фотограф, Блогер или Диктор и ещё один жилец.', two(is('photographer', 'blogger', 'tv'), any), 65,
    'Все ближе к стеклу. Сейчас вылетит птичка.',
    'Ещё раз не надо. Вон она, уже летит. Как же мы её теперь отсюда достанем?',
    ['Открыть крышку', 'Из воды вылетает бумажная птичка. На крыле, с обратной стороны, вся твоя семья машет тебе вслед.'],
    ['Напечатать копии', 'На каждом следующем снимке вы немного старше. Последний забирает внук, которого ты видишь впервые.'], 'snap');

  tale('vest', 'Спасательный круг', 'Спасатель, Тренер или Водолаз и ещё один жилец.', two(is('lifeguard', 'trainer', 'diver'), any), 45,
    'Человек за бортом! Видите? Сидит в жёлтом, не шевелится.',
    'Так это же наша рыба. У неё просто выходной. Хотя круг я бы всё равно бросил.',
    ['Ухватиться', 'Тебя тянут к стеклу, пока с обеих сторон не отпечатается по носу. С обеих сторон смеются.'],
    ['Сдать круг в прокат', 'Круг берёт в аренду местная утка. Через минуту возвращает. Говорит, дырка.'], 'splash');

  tale('wrong', 'Чей это голос', 'Посели жильца с необычным обликом.', one((r) => !!r.v), 80,
    'Когда я тут один, мне можно быть как все?',
    'На запотевшем стекле проступает обычное лицо. Нарисовано снаружи, на уровне твоих глаз.',
    ['Сесть рядом', 'Лицо медленно меняется, пока не становится твоим. Так вы и сидите. Двумя одинаковыми спинами к миру.'],
    ['Заказать портрет', 'За рамку платят отдельно. Портрет отказывается висеть и ходит за тобой по дому.'], 'gone');

  tale('last', 'Дежурный свет', 'Никто, Вахтёр или Скелет в шкафу. Заходи ночью.',
    (list) => LC.hourName() === 'night' ? one(is('nobody', 'guard', 'closet'))(list) : [], 210,
    'Если погасить свет, стекло перестаёт нас разделять.',
    'На выключателе лежит чья-то ладонь. Ты поднимаешь плавник, и она тоже приподнимается.',
    ['Выключить', 'В темноте тебя обнимают. Неловко, как при встрече двух незнакомых родственников.'],
    ['Позвать зрителей', 'Свет так и не гаснет. Зрители уходят домой. Их тени задерживаются на второй сеанс.'], 'gone');

  tale('duck', 'Самый младший', 'Адмирал ванны и любой другой жилец.', two(is('admiral'), any), 55,
    'Внимание, экипаж. На борту пополнение. Вес сорок граммов. Жёлтое.',
    'С утра учим его плавать. Пока только свистит. А ночью зовёт тебя по имени.',
    ['Усыновить утёнка', 'В графе «родство» Адмирал пишет «оба плавают». Этого здесь достаточно.'],
    ['Взять на службу', 'Утёнка назначили боцманом. Жалованье он выдаёт тебе. Ты ведь тоже жёлтый.'], 'quack');

  tale('seven', 'Лишняя чашка', 'Верни вторник в календарь и зайди к любому жильцу.',
    (list) => LC.st.flags.calendar ? (list.some(is('tuesday')) ? one(is('tuesday'))(list) : list.slice(0, 1)) : [], 444,
    'Всю неделю ставили на стол шесть чашек. Сегодня достали седьмую. В ней чай ещё горячий.',
    'На дне видна крошечная фигурка человека в жёлтом. Ты осторожно поднимаешь чашку. Человек поднимает свою.',
    ['Выпить вместе', 'За стеной щёлкает чайник. Вторник кончился как самый обычный день. На этот раз ты помнишь его весь.'],
    ['Заплатить за двоих', 'Тебе возвращают сдачу. На каждой монете маленький ты сидишь за столом. Крючок висит на гвозде.'], 'windClock');

  const done = (t) => LC.st.tales.find((s) => s.id === t.id);
  const available = (t) => !done(t) && t.cast(LC.st.tank).length > 0;
  A.ready = () => !!LC.st.tank.length && titles.some(available);
  const name = (r) => r.name || LC.kindOf(r);
  const portrait = (r) => icon('person:' + r.sp + ':' + r.seed + ':' + (r.v || ''));
  const credit = (t, choice) => choice === 0 ? '+1 совести' : '+' + t.coins + ' чешуи';
  const copy = (r) => ({ id: r.id, sp: r.sp, seed: r.seed, v: r.v || '', name: LC.nameOf(r) || '' });

  function returnHome() {
    room.story = false;
    room.pick = null;
    room.idle = 0;
    room.quiet = 3;
    LC.game.mode = 'room';
    ui.home(true, LC.game.homeActs);
  }

  function focus(rec, line) {
    // При входе дом заселяется по одному. Вне очереди лепим только того, кто сейчас говорит.
    const queued = room.queue.indexOf(rec);
    if (queued >= 0) {
      room.queue.unshift(room.queue.splice(queued, 1)[0]);
      room.one();
    }
    const g = room.pick = room.folk.find((x) => x.rec === rec);
    snd.hush();
    if (g && line) {
      if (rec.v !== 'blank') g.talk = Math.min(3, .035 * line.length + .55);
      g.tw.kick(.45);
      if (snd.hasLine(rec, line)) snd.person(rec, line);
    }
  }

  let card;
  A.close = function () {
    if (!card) return;
    card.remove();
    card = null;
    snd.hush();
    returnHome();
  };

  function perform(t) {
    if (!available(t) || LC.game.mode !== 'room') return;
    const cast = t.cast(LC.st.tank);
    ui.home(false);
    ui.hush();
    ui.toasts.replaceChildren();
    room.wake();
    room.story = true;
    LC.game.mode = 'story';
    card = h('section#card.clay.tale', { 'aria-label': t.title, 'aria-live': 'polite' });
    ui.root.append(card);
    function scene(i) {
      const ending = i >= 2, rec = cast[i === 1 && cast.length === 2 ? 1 : 0];
      const said = !ending && (!i || cast.length === 2);
      const text = ending ? t.endings[i - 2][1] : i ? t.reply : t.intro;
      focus(rec, said ? text : null);
      const buttons = h('div.acts');
      const availableNext = ending && A.ready();
      if (i === 0) buttons.append(btn('Позже', 'dough', A.close), btn('Дальше', 'yellow', () => scene(1)));
      else if (i === 1) t.endings.forEach(([label], j) => {
        buttons.append(btn(h('span', null, label, h('small', null, credit(t, j))), j ? 'yellow' : 'sea', () => {
          if (!card || done(t)) return;
          LC.st.tales.push({ id: t.id, choice: j, day: LC.st.day, cast: cast.map(copy) });
          if (j === 0) LC.soul(1); else LC.money(t.coins, 'story');
          LC.save(true);
          scene(2 + j);
          snd.play(j ? 'money' : 'soul', j ? t.coins : 1);
        }));
      });
      else {
        buttons.append(btn('К жильцам', 'moss', A.close));
        if (availableNext) buttons.append(btn('Ещё истории', 'yellow', () => { A.close(); A.open(); }));
      }
      card.replaceChildren(h('h2.head', null, t.title),
        h('div.who', null, ending ? 'В альбоме  ·  ' + credit(t, i - 2) : said ? name(rec) + (rec.v === 'blank' ? ' пишет на стекле' : '') : 'За стеклом'),
        h('p', null, said ? '«' + text + '»' : text), buttons);
      card.scrollTop = 0;
      if (i === 1) snd.play(t.effect);
    }
    scene(0);
  }

  function read(b, t, s, back) {
    b.replaceChildren(btn('← Все истории', 'dough', back));
    const page = h('article.page.clay.talePage', null, h('h2.head', null, t.title),
      h('div.lat', null, 'День ' + s.day + '  ·  ' + s.cast.map(name).join(' и ')),
      h('div.faces', null, s.cast.map(portrait)), h('p', null, '«' + t.intro + '»'),
      h('p', null, s.cast.length > 1 ? '«' + t.reply + '»' : t.reply),
      h('h3', null, t.endings[s.choice][0]), h('p', null, t.endings[s.choice][1]));
    b.append(page);
    b.scrollTop = 0;
  }

  A.archive = function (b, home = false) {
    const ordered = titles.map((t) => ({ t, s: done(t), cast: t.cast(LC.st.tank) }));
    const rank = ({ s, cast }) => s ? 1 : cast.length ? 0 : 2;
    ordered.sort((a, b) => rank(a) - rank(b));
    const n = ordered.filter((q) => q.s).length;
    b.replaceChildren(h('p.lead', null, 'За стеклом  ·  ' + n + ' из ' + titles.length));
    if (!n || !A.ready()) b.append(h('p.taleHint', null, 'Поселяй людей дома. Корми их и заглядывай ночью. Одним нужен сосед, другим — тишина.'));
    const grid = h('div.taleList');
    for (const { t, s, cast } of ordered) {
      const ready = !!cast.length && !s, actor = s ? s.cast[0] : cast[0];
      const item = h('article.row.clay' + (ready ? '.fresh' : ''), { 'data-tale': t.id },
        actor ? portrait(actor) : h('span.mark.head', null, '?'),
        h('div.t', null, h('h3', null, t.title), h('p', null, s ? 'День ' + s.day + '  ·  ' + t.endings[s.choice][0] :
          ready ? cast.map(name).join(' и ') : t.hint)));
      if (s) item.append(btn('Читать', 'dough', () => {
        const y = b.scrollTop;
        read(b, t, s, () => { A.archive(b, home); b.scrollTop = y; });
      }));
      else if (ready) item.append(btn(home ? 'Открыть' : 'Домой', 'yellow', () => {
        ui.close(true);
        if (home) perform(t); else LC.game.home(t.id);
      }));
      grid.append(item);
    }
    b.append(grid);
  };
  A.open = function (id) {
    if (LC.game.mode !== 'room') return;
    const requested = titles.find((t) => t.id === id);
    if (requested && available(requested)) return perform(requested);
    ui.home(false);
    ui.hush();
    room.wake();
    room.story = true;
    LC.game.mode = 'storyList';
    ui.sheet({ id: 'homeStories', cls: 'tall.album', title: 'Истории', draw: (b) => A.archive(b, true), bye: returnHome });
  };
})();
