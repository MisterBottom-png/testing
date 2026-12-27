/* Радиоприёмник, журнал находок и происшествия одного пирса. */
(function () {
  'use strict';
  const LC = window.LC, { ui, snd, tide, pier } = LC, T = LC.TXT;
  const { h, btn, icon } = ui;
  const E = LC.ether = {};
  const person = (id) => 'person:' + id + ':' + (LC.st.album[id]?.seed ?? 7) + ':';
  const money = (n) => h('span.price', null, icon('scale'), LC.num(n));
  const casts = (n) => n + ' ' + LC.plural(n, 'заброс', 'заброса', 'забросов');
  const label = (text) => h('small.eyebrow', null, text);
  const selected = (button, on) => {
    button.setAttribute('aria-pressed', String(on));
    if (on) button.classList.add('on');
    return button;
  };
  E.init = () => {
    const chip = E.chip = h('button.btn.clay.receiver.dough', {
      on: () => { if (LC.game.mode === 'pier') LC.game.open('radio'); }, title: 'Радио «Омут»'
    }, icon('receiver', true), h('span', null, 'Радио', h('small')), h('i.lamp'));
    chip.dataset.id = 'radio';
    ui.top.insertBefore(chip, ui.snd);
  };
  E.sync = () => {
    const chip = E.chip;
    if (!chip || !ui.goB) return;
    const s = tide.signal(), w = tide.weather[LC.forecast()];
    chip.querySelector('small').textContent = s ? s.depth + ' м' : w.name;
    chip.classList.toggle('tuned', !!s);
    chip.classList.toggle('alert', !s && tide.available());
    const text = s ? 'Сигнал, ' + s.depth + ' метров' : w.name;
    chip.setAttribute('aria-label', 'Радио «Омут». ' + text + (tide.available() ? '. Новый сигнал' : ''));
    ui.goB.classList.toggle('tuned', !!s);
    ui.goB.firstChild.textContent = s ? 'На сигнал' : 'Забросить';
  };

  let broadcast = 0;
  E.stop = () => { broadcast++; pier.radioOn = false; ui.onAir?.remove(); ui.onAir = null; };
  E.play = (id, speaker = 'radio', caption = false) => {
    const text = speaker === 'radio' ? tide.hear(id) : id;
    if (!text) return;
    E.stop();
    const epoch = broadcast;
    pier.radioOn = true;
    const sec = Math.max(snd[speaker](text) + .4, Math.min(7, 1 + .061 * text.length));
    if (caption) {
      const strip = ui.onAir = h('div#onAir.clay', { role: 'status' },
        icon(speaker === 'below' ? 'palm' : 'receiver'), h('span', null, label(speaker === 'below' ? 'Под досками' : 'Омут  •  104,4'), text));
      ui.root.append(strip);
    }
    LC.after(sec, () => { if (epoch === broadcast) E.stop(); });
  };
  E.announce = () => {
    const id = tide.weather[LC.forecast()].radio;
    if (!LC.st.flags.quietRadio) E.play(id, 'radio', true);
  };

  function dial(b, P) {
    const weather = LC.forecast(), w = tide.weather[weather];
    const c = LC.st.casts + tide.changeIn(), next = tide.weather[LC.forecast(c)];
    const signal = tide.signal();
    const text = h('p', { 'aria-live': 'polite' }), needle = h('i.needle');
    const station = h('div.frequency', null, h('span', null, '88'), h('span', null, '96'), h('span', null, '104'), h('span', null, '108'), needle);
    const change = (id, tune) => {
      if (tune) snd.play('dial');
      P.now = id;
      text.textContent = tide.news[id];
      needle.style.left = (id === w.radio ? 73 : 9 + parseInt(id.slice(1), 10) * 4) + '%';
      E.play(id);
    };
    const panel = h('div.airbox.clay', null, h('div.air-head', null,
      h('div', null, label('День ' + LC.st.day + '  ·  ' + LC.hourTitle()), h('h3.head', null, LC.dayName())), station),
      h('div.transcript', null, h('div.speaker', { 'aria-hidden': 'true' }), text),
      h('div.air-actions', null, btn('Сводка', 'yellow', () => change(w.radio, true)),
        btn('Другая волна', 'dough', () => change(tide.tune(P.now), true))));
    b.append(panel);
    if (signal) b.append(btn('Убрать сигнал ' + signal.depth + ' м', 'yellow.wide', () => {
      tide.arm(null); ui.close();
    }));
    b.append(h('article.report.clay', null, icon(w.icon), h('div', null,
      label('Ещё ' + casts(tide.changeIn()) + '  ·  дальше ' + next.name.toLowerCase()),
      h('h3', null, w.name), h('p', null, w.forecast),
      LC.tuesday() ? h('b', null, 'За улов платят вдвое.') : null)));
    const quiet = btn('', 'dough.auto-air', (ev, button) => {
      LC.st.flags.quietRadio = !LC.st.flags.quietRadio;
      toggle(button); LC.save();
    });
    function toggle(button) {
      const on = !LC.st.flags.quietRadio;
      button.setAttribute('aria-pressed', String(on));
      button.textContent = on ? 'Сводки на пирсе включены' : 'Сводки только вручную';
    }
    toggle(quiet); b.append(quiet);
    b.append(btn('Где вторник?  ·  ' + tide.stage() + '/4', 'sea.to-mystery', () => { P.tab = 'mystery'; P.draw(); }));
    change(w.radio, false);
  }
  function mystery(b, P) {
    const st = LC.st, stage = tide.stage();
    const i = P.signalIndex ?? Math.min(stage, 3);
    const s = tide.signals[i], a = st.album[s.sp], ready = stage >= i;
    const target = LC.expedition === s.sp;
    const slots = h('div.wave-buttons', { 'aria-label': 'Частоты' });
    tide.signals.forEach((v, k) => {
      const seen = st.album[v.sp], known = k <= stage;
      const button = selected(btn([known ? icon(seen ? person(v.sp) : v.token, true) : h('i.unknown', null, '?'),
        h('span', null, known ? v.depth + ' м' : 'Нет связи')], seen ? 'moss' : known ? 'yellow' : 'dough', () => {
        if (P.signalIndex !== k) snd.play('dial');
        P.signalIndex = k; P.draw();
      }), k === i);
      button.dataset.wave = v.sp;
      slots.append(button);
    });
    b.append(slots);
    const reason = tide.lock(s);
    if (!ready) {
      b.append(h('div.none', null, 'Пока только шум. ', reason));
      return;
    }
    const play = (id, voice) => {
      E.play(id, voice);
      const old = b.querySelector('.speaking');
      if (old) old.classList.remove('speaking');
    };
    const clue = h('article.casefile.clay', null,
      label('Сигнал ' + (i + 1) + ' из 4  ·  ' + s.depth + ' м' + (a?.bestTime ? '  ·  рекорд ' + (a.bestTime / 10).toFixed(1).replace('.', ',') + ' с' : '')),
      h('h3.head', null, a ? s.titleFound : s.title),
      h('p', null, a ? s.found : s.lead),
      a ? h('p.footnote', null, s.sp === 'tuesday' ? 'По вторникам за улов платят вдвое. Теперь они приходят каждую неделю.' : s.next) : null,
      h('div.rules', null, h('b', null, 'Сложная поклёвка'), h('p', null, LC.reel.hints[s.sp])),
      reason ? h('p.locked', null, reason) : null);
    const button = btn(target ? 'Снять сигнал' : a ? 'Повторить встречу' : 'Настроить на ' + s.depth + ' м', target ? 'dough' : 'yellow', () => {
      if (!tide.arm(target ? null : s)) return;
      ui.close();
      if (!target) {
        snd.play(s.fx);
        ui.hint('Жми «На сигнал». Крючок сам найдёт глубину.');
        LC.game.tutT = 4;
      }
    });
    button.dataset.signal = s.sp;
    if (!reason) {
      clue.append(button);
      if (i === stage && st.flags.tuned !== s.sp) { st.flags.tuned = s.sp; LC.save(); }
    }
    if (reason && st.caught >= 2) clue.append(btn('К снастям', 'yellow', () => { ui.close(); LC.game.open('shop', 'gear'); }));
    if (LC.expedition && !target) clue.append(btn('Снять прежний сигнал', 'dough', () => { tide.arm(null); ui.close(); }));
    const freq = 'a' + i;
    const radio = h('div.archive.grid');
    const add = (title, id, voice, im) => {
      radio.append(btn([icon(im), h('span', null, label(title), voice === 'radio' ? tide.news[id] : id)], 'dough.record', (e, item) => {
        play(id, voice); item.classList.add('speaking');
      }));
    };
    add('Радио «Омут»', freq, 'radio', 'receiver');
    const transmission = radio.firstChild;
    const headline = h('div.archive.headline', { 'aria-live': 'polite' }, transmission);
    b.append(headline, clue);
    if (!a && i === 0) {
      add('Зинаида в прямом эфире', T.counter[1], 'zina', 'shop');
      add('Сдача', T.counter[2], 'zina', 'scale');
      add('Геннадий', 'Утка всплыла. Значит, адмирал где-то рядом.', 'gena', 'gena2');
    }
    if (a) add('Зинаида', T.counter[4 + i], 'zina', 'shop');
    if (a && i === 3) add('Из-под досок', 'Ты вернул вторник. А теперь он знает, где ты живёшь.', 'below', 'palm');
    if (radio.childElementCount) b.append(radio);
    if (st.caught >= 2) { E.play(freq); transmission.classList.add('speaking'); }
  }
  E.open = (bye, tab, focus) => {
    const id = tab || (LC.expedition || tide.available() ? 'mystery' : 'air');
    ui.sheet({ id: 'radio', title: 'Радио «Омут»', cls: 'tall.ether', tab: id,
      tabs: () => [['air', 'Сводка'], ['mystery', 'Вторник', tide.available() ? '!' : ''], ['archive', 'Эфир']],
      bye: () => { E.stop(); snd.hush(); bye(); },
      draw(b, t, P) {
        E.stop(); snd.hush();
        if (t === 'air') return dial(b, P);
        if (t === 'mystery') {
          const first = tide.signal(focus || LC.expedition);
          if (P.signalIndex == null && first) P.signalIndex = tide.signals.indexOf(first);
          return mystery(b, P);
        }
        const heard = LC.st.heard.filter((s) => tide.news[s]);
        b.append(h('p.lead', null, 'Принято ' + heard.length + ' из ' + Object.keys(tide.news).length + '. Меняй волну в сводке, чтобы услышать другие передачи.'));
        const grid = h('div.grid.archive');
        for (const id of heard.slice().reverse()) grid.append(btn([icon(id[0] === 'a' ? 'receiver' : 'sound'), h('span', null, id === 'r11' && LC.st.flags.calendar ? label('Запись до возвращения вторника') : null, tide.news[id])], 'dough.record', (e, q) => {
          grid.querySelector('.speaking')?.classList.remove('speaking'); q.classList.add('speaking'); E.play(id);
        }));
        b.append(grid);
      }
    });
    snd.play('dial');
  };

  E.collection = (b, P) => {
    const st = LC.st;
    const total = Object.keys(tide.curios).length;
    const section = (name, count) => h('h3.zone.head', null, name, h('span', null, count));
    b.append(section('Наборы', st.awards.length + ' из ' + tide.sets.length),
      h('p.lead', null, 'Пополняй альбом и забирай награду. Отпущенные тоже считаются.'));
    const grid = h('div.grid.sets');
    const sets = tide.sets.slice().sort((a, b) => Number(tide.setReady(b)) - Number(tide.setReady(a)));
    for (const set of sets) {
      const [id, title, list, cash] = set;
      const ready = tide.setReady(set), done = st.awards.includes(id);
      const reward = done ? h('span.done', null, 'Получено') : ready ? btn(['Забрать', money(cash)], 'yellow', () => {
        if (tide.claim(set)) { snd.play('money', cash); ui.badges(); P.draw(true); }
      }) : money(cash);
      grid.append(h('article.set.clay', null, h('h3', null, title),
        h('div.setline', null, list.map((q) => h('span' + (st.album[q] ? '.caught' : ''), null,
          icon(st.album[q] ? person(q) : 'dark:' + q), T.sp[q].n))), reward));
    }
    b.append(grid, section('Находки', st.finds.length + ' из ' + total),
      h('p.lead', null, 'Подцепляй крючком пузыри с золотым ободком и прислушивайся к пирсу.'));
    const items = h('div.grid');
    for (const [id, [title, ic, tip, story]] of Object.entries(tide.curios)) {
      const have = st.finds.includes(id);
      items.append(h('article.report.clay' + (have ? '' : '.missing'), null,
        have ? icon(ic) : h('i.unknown', null, '?'), h('div', null, label(tip), have ? h('h3', null, title) : null, have ? h('p', null, story) : null)));
    }
    b.append(items);
  };

  /* Короткие встречи не забирают улов и не прерывают удочку.
     Уйти можно до или после осмотра, без платы и без потери вещи. */
  const events = {
    package: ['Посылка у ларька', 'parcel', 'Из посылки пахнет домом. Геннадий уверяет, что обратный адрес написан у тебя на спине.', 'Отнести домой', 'Отправить назад', 'Внутри лежал твой сон. Очень короткий.', 'Почтальонша расписалась за тебя. Сразу двумя руками.'],
    echo: ['Буй стучит', 'buoyBell', 'Тук. Тук. Пауза. Тук. «Занято», — на всякий случай отвечаешь ты. С той стороны начинают отпирать.', 'Открыть', 'Постучать в ответ', 'Изнутри выглянула утка. Сняла с тебя мерку.', 'В ответ послышался твой стук. А потом твой голос.'],
    bone: ['Чужой крючок', 'hull', 'Твоя леска зацепилась за чужую. Ты тянешь вверх, она тоже. На том конце у кого-то точно такая же рука.', 'Потянуть', 'Отцепить', 'Наверх выпал зуб. Не твой. Ты проверил языком.', 'Там выдохнули. Пузыри пошли в небо.'],
    negative: ['Тренога у воды', 'windClock', 'Мокрый фотоаппарат стоит объективом к тебе. Под ним табличка «Семейный портрет». Надпись сделана из твоей чешуи.', 'Улыбнуться', 'Встать за камеру', 'Вспышка. На миг у тебя болят колени.', 'В видоискателе ты продолжаешь стоять на месте.']
  };
  E.hasEvent = () => Object.keys(events).some((k) => !LC.st.finds.includes(k));
  E.event = () => {
    const left = Object.keys(events).filter((k) => !LC.st.finds.includes(k));
    if (!left.length) return;
    const id = LC.forecast() === 'mail' && left.includes('package') ? 'package' : LC.rnd.pick(left);
    const [title, fx, body, take, spare, a, b] = events[id], G = LC.game;
    snd.play(fx);
    ui.act([[title, 'yellow', async () => {
      if (G.mode !== 'pier' || ui.veil) return;
      ui.act(null); ui.hint(null); ui.hush(); ui.dock(false);
      G.mode = 'event';
      const [name, img] = tide.curios[id];
      const choice = await ui.paper({ title, text: body, img, acts: [[take, 'yellow', 1], [spare, 'sea', 0]] });
      const n = tide.find(id);
      if (!choice) LC.soul(1);
      else LC.money(n, 'find');
      snd.play(choice ? 'stamp' : 'soul');
      const reward = '+' + n * (choice ? 2 : 1) + ' чешуи' + (choice ? '' : ' · +1 совести');
      LC.save(true);
      await ui.paper({ title: name, img, text: choice ? a : b, small: 'Находка теперь в альбоме. ' + reward });
      G.toPier();
    }], ['Потом', 'dough', () => ui.act(null)]]);
  };
})();
