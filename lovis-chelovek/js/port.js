/* Альбом → Я. Перенос между копиями игры, даже если у них разные хранилища. */
(function () {
  'use strict';
  const LC = window.LC, ui = LC.ui, key = LC.saveKey;
  const previous = key + '-previous', damaged = key + '-unreadable';
  const read = (name) => { try { return localStorage.getItem(name); } catch (_) { return null; } };
  const snapshot = () => JSON.stringify({ ...LC.st, seen: Date.now() });
  const port = LC.port = { snapshot };

  // Все записи в хранилище выполняем до смены состояния в памяти. При
  // нехватке места оставляем текущий улов и предыдущую копию на месте.
  port.replace = (raw) => {
    const next = LC.readSave(raw);
    if (!next) return false;
    const before = read(previous);
    let backedUp = false;
    try {
      if (LC.saveProblem === 'version') localStorage.setItem(damaged, localStorage.getItem(key));
      localStorage.setItem(previous, snapshot());
      backedUp = true;
      localStorage.setItem(key, JSON.stringify(next));
    } catch (_) {
      if (backedUp) {
        try {
          if (before === null) localStorage.removeItem(previous);
          else localStorage.setItem(previous, before);
        } catch (_) { /* Текущий улов всё ещё в основном слоте. */ }
      }
      return false;
    }
    // Перед перезагрузкой pagehide ещё раз вызывает LC.save(true).
    LC.saveProblem = '';
    LC.use(next);
    return true;
  };

  function download(raw, name) {
    const url = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
    const a = ui.h('a', { href: url, download: name + '.json', hidden: true });
    document.body.append(a);
    a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  const describe = (s) => 'день ' + s.day + ', улов ' + LC.num(s.caught) + ', чешуи ' + LC.num(s.money);
  const error = () => ui.paper({ title: 'Не тот файл', text: 'Нужен файл сохранения «Ловись, человек» в формате JSON. Твой улов на месте.' });
  async function ask(raw, undo) {
    if (ui.veil || ui.panel?.id !== 'album' || ui.panel.tab !== 'stat') return;
    const next = LC.readSave(raw);
    if (!next) return error();
    const accepted = await ui.paper({
      title: undo ? 'Вернуть прежний улов?' : 'Заменить улов?',
      text: 'Сейчас ' + describe(LC.st) + '. Будет ' + describe(next) + '.',
      small: 'Игра перезапустится. Прежний улов можно вернуть до следующей замены.' +
        (LC.cloud?.on ? ' Синхронизация затронет и другие устройства.' : ''),
      acts: [['Отмена', 'dough', false], [undo ? 'Вернуть' : 'Заменить', 'yellow', true]]
    });
    if (!accepted) return;
    if (port.replace(raw)) location.reload();
    else await ui.paper({ title: 'Не удалось сохранить', text: 'Проверь, разрешено ли браузеру хранить данные и есть ли свободное место. Твой улов на месте.' });
  }

  port.controls = function (body) {
    const { h, btn } = ui;
    const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true });
    file.addEventListener('change', async () => {
      const item = file.files[0];
      if (!item) return;
      file.value = '';
      if (item.size > 2 * 1024 * 1024) return error();
      let raw;
      try { raw = await item.text(); } catch (_) { return error(); }
      if (file.isConnected) ask(raw, false);
    });
    const panel = h('section.transfer.clay', null, h('h3', null, 'Перенос улова'),
      h('p', null, 'Скачай файл с уловом. В другой копии игры открой вкладку «Я» в альбоме и загрузи файл.'),
      file, h('div', null,
        btn('Скачать', 'yellow', () => download(snapshot(), 'lovis-' + LC.st.day + '-' + LC.st.casts)),
        btn('Загрузить', 'sea', () => file.click())));
    if (read(previous)) panel.append(btn('Вернуть прежний улов', 'dough', () => ask(read(previous), true)));
    const unreadable = LC.saveProblem === 'version' ? read(key) : read(damaged);
    if (LC.saveProblem) panel.append(h('p.problem', null, LC.saveProblem === 'version'
      ? 'Игра не узнала прежний файл и не трогает его. Автосохранение отключено.'
      : 'Браузер не сохраняет улов. Скачай его перед выходом.'));
    if (unreadable) panel.append(btn('Скачать непрочитанный файл', 'dough', () => download(unreadable, 'lovis-original')));
    body.append(panel);
  };
})();
