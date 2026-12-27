/* На пирсе один приёмник. Обычная рыбалка не проверяет эфир и не выдаёт легенд. */
(function () {
  'use strict';
  const LC = window.LC, T = LC.TXT;
  const tide = LC.tide = {};
  LC.expedition = null; // Настройка только на один заброс. При загрузке всегда тихое море.
  tide.weather = {
    '': { name: 'Штиль', forecast: 'Видно, как дно дышит. Можно не спешить.', icon: 'cookie', radio: 'r0' },
    rain: { name: 'Дождь', forecast: 'Люди торопятся под крышу. Клюют в полтора раза быстрее.', icon: 'umbrella', radio: 'a4' },
    mail: { name: 'Почта', forecast: 'У берега ждут писем курьеры и почтальоны. Ищи в пузырях бутылки и посылки.', icon: 'money', radio: 'a5' },
    shoal: { name: 'Косяк', forecast: 'В воде тесно. За первым человеком плывут его попутчики.', icon: 'person:plankton:12:', radio: 'a6' },
    odd: { name: 'Марево', forecast: 'Море мнёт лица. Странные разновидности попадаются втрое чаще.', icon: 'mirror', radio: 'a7' }
  };
  tide.changeIn = (c = LC.st.casts) => c < 2 ? 2 - c : 3 - (c - 2) % 3;
  tide.signals = [
    {
      sp: 'admiral', depth: 8, token: 'duck', fx: 'duck', title: 'Ванна без команды',
      lead: 'В ларьке нашли сдачу за день, которого нет. На каждой монете след утиного клюва. Из моря доносится плеск. Кто-то моет спину.',
      titleFound: 'Мокрая сдача',
      found: 'Под пробкой ванны застряла монета. На ребре выбито «Вт». Утка обронила её на перекрёстке, когда везла вторник домой. Кто-то велел им остановиться.',
      next: 'У буя зажглись три больших глаза. Два закрылись.'
    },
    {
      sp: 'traffic', depth: 40, token: 'bell', fx: 'buoyBell', title: 'Красный на глубине',
      lead: 'Утка узнаёт светофор. С тех пор как он остановил вторник для проверки документов, ко дну выстроилась очередь из сред.',
      titleFound: 'Протокол задержания',
      found: '«Гражданин Вторник отбыл без документов. В залог оставил луну». Вместо подписи отпечаток пальца. У нас с тобой плавники.',
      next: 'На обороте кто-то во сне вывел «112 м».'
    },
    {
      sp: 'moon', depth: 112, token: 'mirror', fx: 'windClock', title: 'Луна под подушкой',
      lead: 'Каждую ночь море приподнимается на толщину листка. Лунатичка что-то прячет под щекой. Прислушайся. Она считает дни в обратную сторону.',
      titleFound: 'Снимок из сна',
      found: 'На снимке ты сидишь на этой же доске. На коленях календарь. Человеческой рукой ты вырываешь вторник. На сгибе мелко написано «Не дать себе клюнуть».',
      next: 'Из прорехи доносится голос. Четыре. Четыре. Четыре.'
    },
    {
      sp: 'tuesday', depth: 444, token: 'note', fx: 'depthCall', title: 'Последний листок',
      lead: 'В понедельник ты ещё был человеком. К среде отрастил плавники. Между этими днями тебя кто-то поймал. До сих пор держит.',
      titleFound: 'Вторник вернулся',
      found: 'Ты вырвал тот день, когда сам попался на крючок. Подписал чек, расплатился днём своей жизни и сел на место рыбака. В кассе осталась сдача. Ровно сутки.',
      next: 'Завтра вторник. Теперь он будет возвращаться каждую неделю. По вторникам за улов платят вдвое.'
    }
  ];
  tide.signal = (id = LC.expedition) => tide.signals.find((s) => s.sp === id);
  tide.stage = () => {
    const n = tide.signals.findIndex((s) => !LC.st.album[s.sp]);
    return n === -1 ? tide.signals.length : n;
  };
  tide.lock = (s) => {
    if (LC.st.caught < 2) return 'Для начала поймай двух человек. Можно отпустить обоих.';
    const i = tide.signals.indexOf(s);
    if (i < 0 || i > tide.stage()) return 'Сначала вытащи того, кто вышел в эфир раньше.';
    if (s.depth > LC.maxDepth()) {
      const n = LC.GEAR.line.val.findIndex((v) => v >= s.depth);
      return 'Нужна леска до ' + LC.GEAR.line.val[n] + ' м. У Зинаиды она зовётся «' + LC.gearStep('line', n).name + '».';
    }
    return '';
  };
  tide.available = () => {
    const s = tide.signals[tide.stage()];
    return !!s && !tide.lock(s) && LC.st.flags.tuned !== s.sp;
  };
  tide.arm = (s) => {
    if (s && tide.lock(s)) return false;
    LC.expedition = s ? s.sp : null;
    return true;
  };
  tide.landed = (r) => {
    const s = tide.signal(r.rec.sp);
    if (!s || r.rec.sp !== LC.expedition) return;
    const st = LC.st, tenths = Math.max(1, Math.round(10 * r.time));
    const a = st.album[s.sp];
    a.bestTime = Math.min(tenths, a.bestTime || Infinity);
    if (r.res.isNew && s.sp === 'tuesday') {
      st.flags.calendar = st.day + 1;
      // После возвращения дня старое объявление остаётся на обратной стороне плёнки.
      tide.hear('r11');
    }
    if (r.res.isNew) st.flags.counter = 4 + tide.signals.indexOf(s);
    LC.save();
    return r.res.isNew ? s : null;
  };

  /* Бумажные номера не зависят от того, есть ли для сводки запись. */
  tide.news = Object.create(null);
  for (const [prefix, list] of [['a', T.air], ['r', T.radio]]) {
    list.forEach((text, i) => { tide.news[prefix + i] = text; });
  }
  tide.hear = (id) => {
    if (!tide.news[id]) return;
    if (!LC.st.heard.includes(id)) { LC.st.heard.push(id); LC.save(); }
    return tide.news[id];
  };
  tide.tune = (skip) => {
    const all = T.radio.map((_, i) => 'r' + i).filter((id) =>
      id !== skip && !(id === 'r11' && LC.st.flags.calendar));
    const fresh = all.filter((id) => !LC.st.heard.includes(id));
    const pool = fresh.length ? fresh : all;
    const voiced = pool.filter((id) => LC.cues.radio?.[tide.news[id]]);
    return LC.rnd.pick(voiced.length && LC.rnd.chance(.72) ? voiced : pool);
  };

  /* Вещи из пузырей и с пирса. За повторный экземпляр награды нет. */
  tide.curios = {
    thermos: ['Чашка без дна', 'coffee', 'В дождь, в пузыре', 'Поднесёшь к уху и услышишь, как в соседней квартире мешают чай. Ложечка иногда задевает зубы.'],
    letter: ['Письмо изнутри', 'money', 'В почтовый день, в пузыре', 'Написано твоим почерком. «Выбрался. Крышку можешь закрывать». Конверт ещё шевелится.'],
    coupon: ['Номерок 000', 'sale', 'В косяке, в пузыре', 'Очередь расступается. Из окошка тянется ладонь. Ты ещё ничего не попросил, а она уже несёт.'],
    glass: ['Третье отражение', 'mirror', 'В мареве, в пузыре', 'Обычное зеркало. Надо только успеть отойти, пока отражение не вышло за тобой.'],
    whistle: ['Звонок на перемену', 'bell', 'Ниже 20 м, в пузыре', 'Вместо язычка молочный зуб. На звон из затопленной школы выходит один учитель. С каждым годом моложе.'],
    report: ['Справка о дыхании', 'stamp', 'Ниже 60 м, в пузыре', 'Действительна до следующего вдоха. За продлением обращаться лично.'],
    hand: ['Тёплый отпечаток', 'palm', 'Ниже 150 м, в пузыре', 'У каждой вещи есть отпечаток того, кто её слепил. На этой ладони твой.'],
    bell: ['Минутная пауза', 'clock', 'Ниже 400 м, в пузыре', 'Стрелок нет, а тиканье осталось. Когда уснёшь, оно перейдёт на другую сторону подушки.'],
    package: ['Посылка наложенным сном', 'gift', 'Дождись посылки у ларька', 'Вместо обратного адреса нарисовано окно. Твоё. Изнутри.'],
    echo: ['Эхо буйка', 'duck', 'Ответь на стук у буйка', 'Жёлтое, пахнет резиной. Крякает за миг до того, как его сжать.'],
    bone: ['Морской молочный зуб', 'tooth', 'Сними с лески чужой улов', 'Утром он лежал под подушкой. В стакане у кровати не хватало ровно одной рыбы.'],
    negative: ['Чёрный кадр', 'eye', 'Загляни в объектив на пирсе', 'Нас на снимке не видно. Кто-то закрыл нам глаза с той стороны бумаги.']
  };
  tide.bubble = (z, weather) => {
    const surface = { rain: 'thermos', mail: 'letter', shoal: 'coupon', odd: 'glass' }[weather];
    const deep = [null, 'whistle', 'report', 'hand', 'bell', 'bell'][z];
    return [deep, surface].find((id) => id && !LC.st.finds.includes(id));
  };
  tide.find = (id) => {
    if (!tide.curios[id] || LC.st.finds.includes(id)) return 0;
    LC.st.finds.push(id);
    const n = [8, 16, 48, 130, 360][Math.min(4, LC.maxZone())];
    LC.money(n, 'find');
    LC.save();
    return n;
  };
  /* Наборы в альбоме. Бонус выдаётся один раз, даже для старого улова. */
  tide.sets = [
    ['pier', 'На обеденный перерыв', ['plankton', 'baker', 'dachnik'], 30],
    ['shore', 'Купаться запрещено', ['tourist', 'lifeguard', 'babushka'], 42],
    ['route', 'От двери до двери', ['courier', 'post', 'ticket'], 90],
    ['face', 'На память', ['photographer', 'bride', 'blogger'], 120],
    ['paper', 'Примите заявление', ['buh', 'boss', 'queue', 'meeting'], 310],
    ['show', 'Прямой эфир', ['tv', 'tamada', 'face'], 280],
    ['awake', 'Кто там в три ночи', ['phone', 'alarm', 'closet'], 900],
    ['deep', 'Запас воздуха', ['diver', 'cosmonaut', 'miner'], 1900]
  ];
  tide.setReady = ([id,, people]) => !LC.st.awards.includes(id) && people.every((sp) => LC.st.album[sp]);
  tide.claim = (set) => {
    if (!tide.sets.includes(set) || !tide.setReady(set)) return false;
    LC.st.awards.push(set[0]);
    LC.money(set[3], 'album');
    return true;
  };
})();
