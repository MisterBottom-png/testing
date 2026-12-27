/* Запуск: лепим мир по кусочкам, потом крутим кадры. */
(function () {
  'use strict';
  const LC = window.LC, $ = (s) => document.querySelector(s), G = LC.game, ui = LC.ui;
  const q = new URLSearchParams(location.search), debug = q.has('test');
  const fail = (t) => {
    const l = $('#load') || document.body.appendChild(document.createElement('div'));
    l.id = 'load'; l.classList.remove('bye');
    const p = document.createElement('p'); p.className = 'fail'; p.textContent = t;
    l.replaceChildren(p);
  };

  let r = null; const cv = LC.cv = $('#gl');
  try { r = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: debug }); } catch (e) { r = null; }
  if (!r) return fail('Не получилось включить 3D. Открой игру в другом браузере или на другом телефоне.');
  // Пока идёт лепка, pagehide может прийти ещё до чтения старого улова.
  // В этот момент слот в браузере должен остаться нетронутым.
  const saveReady = () => { if (on) LC.save(true); };
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); saveReady(); on = false; fail('Картинка пропала. Обнови страницу, чтобы продолжить.'); });

  /* слабый телефон: меньше точек и треугольников */
  const nav = navigator, phone = /Android|iPhone|iPad|Mobile/i.test(nav.userAgent) || (nav.maxTouchPoints > 1 && Math.min(screen.width, screen.height) < 900);
  LC.lowEnd = q.has('low') || (phone && ((nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 3)); G.touch = phone || matchMedia('(pointer: coarse)').matches; const calm = matchMedia('(prefers-reduced-motion: reduce)');
  r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.shadowMap.autoUpdate = false; r.setClearColor('#3c2036', 1); LC.renderer = r;

  let dpr = 1, W = 0, H = 0;
  const samples = () => LC.post.scale < .68 ? 0 : LC.lowEnd ? 2 : 4;
  function size() { const w = Math.max(200, innerWidth), h = Math.max(200, innerHeight); if (w === W && h === H) return; W = w; H = h; dpr = Math.min(devicePixelRatio || 1, LC.lowEnd ? 1.3 : phone ? 1.8 : 1.75); r.setPixelRatio(dpr); r.setSize(w, h, false); LC.post.resize(Math.round(w * dpr), Math.round(h * dpr), samples()); G.resize(w, h); }

  /* ------------------------------ лепим ------------------------------ */
  const bar = $('#load .bar i'), txt = $('#loadT');
  const say = ['Разминаем пластилин', 'Наливаем море', 'Прибиваем доски', 'Подвигаем остров', 'Вешаем солнце', 'Лепим ларёк', 'Заселяем город', 'Включаем телефон', 'Точим крючок', 'Будим Геннадия', 'Опускаем людей в воду', 'Протираем аквариум', 'Отпечатки пальцев', 'Почти всё. Не дыши'];
  const steps = [
    () => { LC.U.uClayTex.value = LC.clayTexture(LC.lowEnd ? 256 : 512); LC.mats(); LC.post.init(r); LC.studio.init(r); },
    ...LC.pier.parts, () => { LC.under.build(); }, () => { LC.weather?.build(); }, () => { LC.room.build(); }, () => { ui.init(); size(); G.saved = LC.load() && LC.st.casts > 0; LC.st.id = Math.max(LC.st.id, 1); },
    () => { G.awayInfo = LC.away(); LC.fillOrders(); G.dress(); LC.snd.muted = !!LC.st.mute; ui.muteIcon(!!LC.st.mute); ui.sync(); ui.dock(false); }, () => LC.under.prebuild(LC.maxDepth()), () => LC.under.prebuild(LC.maxDepth()), () => LC.under.prebuild(LC.maxDepth()),
    () => { const u = LC.under; u.start({ maxDepth: 20, up: {} }); u.apply(); r.shadowMap.needsUpdate = true; LC.post.render(u.scene, u.cam); u.stop(); }, () => { LC.pier.update(.016); LC.pier.step(); LC.pier.apply(); r.shadowMap.needsUpdate = true; LC.post.render(LC.pier.scene, LC.pier.cam); }, () => { for (const id of ['scale', 'soul', 'sound', 'shop', 'home', 'album', 'receiver', 'upg']) LC.iconNow(id); }, () => { for (const id of ['rod:' + Math.min(5, LC.st.up.rod), 'bucket' + Math.min(4, LC.st.up.bucket), LC.st.bait]) LC.iconNow(id); }
  ];
  function build(i) { if (i >= steps.length) return start(); txt.textContent = say[Math.floor(i / steps.length * say.length)] + '…'; bar.style.width = Math.round((i + 1) / steps.length * 100) + '%'; setTimeout(() => { try { steps[i](); } catch (e) { if (window.console) console.error(e); return fail('Пластилин треснул: ' + e.message + '. Обнови страницу.'); } build(i + 1); }, 16); }

  /* ------------------------------ кадры ------------------------------ */
  let last = 0, slow = 0, fast = 0, n = 0, stalls = 0, on = false, oops = 0;
  function update(dt) {
    LC.timeStep(dt); LC.tweenStep(dt);
    if (calm.matches) { LC.pier.shake = 0; LC.under.shake = 0; }
    G.update(dt); LC.weather?.update(dt, G.weatherId(), LC.expedition);
  }
  const frame = LC.frame = function (dt) {
    // Даже при 12 кадрах/с леска получает шаг не длиннее 50 мс.
    // После зависания не пропускаем целую поклёвку за один кадр.
    if (dt > .05) { dt = Math.min(dt, 1 / LC.time.fps) / 2; update(dt); }
    update(dt);
    if (LC.needShadow) { r.shadowMap.needsUpdate = true; LC.needShadow = false; }
    G.render();
  };
  function adapt(ms) {
    if (document.hidden || LC.studio.queue.length) return;
    const P = LC.post;
    let scale = P.scale;
    // Долгая лепка одной фигуры не считается серией медленных кадров.
    // Если пропадают даже кукольные кадры, экономим на 3D, не на тексте.
    stalls = ms > 1000 / LC.time.fps ? Math.min(8, stalls + 1) : Math.max(0, stalls - 2);
    if (stalls >= 8 && scale > .62) scale = .62;
    else {
      if (ms > 30) slow++;
      else if (ms < 19) fast++;
      if (++n < 90) return;
      if (slow > 55) scale = Math.max(.55, scale - .13);
      else if (fast > 85) scale = Math.min(1, scale + .07);
    }
    slow = fast = n = stalls = 0;
    if (P.scale !== scale) { P.scale = scale; P.resize(P.w, P.h, samples()); }
  }
  const busy = () => G.mode === 'under' || G.mode === 'bite' || G.mode === 'reel' || G.mode === 'cast' || G.mode === 'land';
  function loop(now) {
    requestAnimationFrame(loop); if (!on) return; const ms = now - last; last = now; if (ms <= 0) return;
    try {
      frame(ms / 1000);
      if (!busy() || LC.studio.queue.length > 40) LC.studio.pump();
      adapt(ms);
      oops = 0;
    } catch (e) {
      if (!oops && window.console) console.error(e);
      if (++oops === 40) { LC.save(true); LC.ui.toast('Пластилин заело. Обнови страницу, улов цел.', null, 'plum', 30); }
    }
  }
  function start() {
    G.toTitle(G.saved); LC.cloud.start(); on = true; last = performance.now(); if (!debug) requestAnimationFrame(loop); else { frame(.016); LC.ready = true; } const l = $('#load'); l.classList.add('bye'); setTimeout(() => { if (l.classList.contains('bye')) l.remove(); }, 600);
  }

  /* ------------------------------ управление ------------------------------ */
  let pid = null; const xy = (e) => [e.clientX / W * 2 - 1, 1 - e.clientY / H * 2];
  cv.addEventListener('pointerdown', (e) => { if (!on || pid !== null) return; if (e.pointerType === 'mouse' && e.button) return; pid = e.pointerId; try { cv.setPointerCapture(pid); } catch (x) { /* бывает */ } if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); const p = xy(e); G.nx = p[0]; G.ny = p[1]; G.pointer('down', p[0], p[1]); });
  cv.addEventListener('pointermove', (e) => { const p = xy(e); if (e.pointerId === pid) G.pointer('move', p[0], p[1]); else if (pid === null && on && e.pointerType === 'mouse') G.hover(p[0], p[1]); });
  const up = (e) => { if (e.pointerId !== pid) return; pid = null; const p = xy(e); G.pointer('up', p[0], p[1]); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', (e) => { if (e.pointerId === pid) releaseInput(); });
  cv.addEventListener('lostpointercapture', (e) => { if (e.pointerId === pid) releaseInput(); }); cv.addEventListener('contextmenu', (e) => e.preventDefault());
  const KEY = { ArrowLeft: 'a', ArrowRight: 'd', ArrowUp: 'w', ArrowDown: 's', KeyA: 'a', KeyD: 'd', KeyW: 'w', KeyS: 's', Space: ' ', Escape: 'Escape' };
  addEventListener('keydown', (e) => { const k = KEY[e.code]; if (!k || !on || e.ctrlKey || e.metaKey) return; if (/^(a|d|w|s| )$/.test(k) && busy()) e.preventDefault(); G.key(k, true, e.repeat); }); addEventListener('keyup', (e) => { const k = KEY[e.code]; if (k) G.key(k, false); });
  // Смена вкладки или жест системы не должны зажимать леску до следующей поклёвки.
  function releaseInput() {
    pid = null; G.keys = {}; G.hold = G.down = false;
    G.letter = null; G.letGo();
    LC.under.keys = [0, 0]; LC.under.point(null);
  }
  addEventListener('blur', releaseInput);
  addEventListener('resize', () => { if (on) size(); });
  document.addEventListener('visibilitychange', () => { const h = document.hidden; LC.snd.sleep(h); if (h) { releaseInput(); saveReady(); LC.cloud.flush(); } else { last = performance.now(); } }); addEventListener('pagehide', saveReady);

  build(0);
})();
