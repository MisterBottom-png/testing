/* Всё, что поверх картинки: кнопки, магазин, альбом, пузыри с речью. */
(function () {
  'use strict';
  const LC = window.LC, T = LC.TXT, ui = LC.ui = { panel: null };
  const { clamp, lerp } = LC, $ = (s, p) => (p || document).querySelector(s);

  /* h('button.btn.red', {on, title…}, дети) — маленький сборщик */
  const h = ui.h = (tag, o, ...kids) => {
    const [t, ...cls] = tag.split('.'), id = t.split('#'), e = document.createElement(id[0] || 'div'); if (id[1]) e.id = id[1]; if (cls.length) e.className = cls.join(' ');
    for (const k in o || {}) { if (k === 'on') { e.type = 'button'; e.addEventListener('click', (ev) => { ev.stopPropagation(); o.on(ev, e); }); } else if (k === 'css') e.style.cssText = o.css; else if (k in e && k !== 'list') e[k] = o[k]; else e.setAttribute(k, o[k]); }
    for (const c of kids.flat(Infinity)) if (c !== null && c !== undefined && c !== false) e.append(c.nodeType ? c : document.createTextNode(c)); return e;
  };
  const icon = ui.icon = (id, front) => { const i = h('img', { alt: '', draggable: false }); i.src = LC.icon(id, i, front) || 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; return i; };
  const pid = (r) => 'person:' + r.sp + ':' + r.seed + ':' + (r.v || '');
  const price = (n, ic) => h('span.price', null, icon(ic || 'scale'), LC.num(n));
  const btn = ui.btn = (label, cls, on, o) => h('button.btn.clay' + (cls ? '.' + cls : ''), Object.assign({ on: (e, b) => { LC.snd.play('tap'); on(e, b); } }, o || {}), label);
  const R = () => LC.rnd;

  ui.init = function () {
    const root = ui.root = $('#ui'); document.documentElement.style.setProperty('--clay', 'url(' + LC.clayCssImage(230, .34, 1) + ')');
    ui.talk = h('div#talk'); ui.toasts = h('div#toasts', { role: 'status' }); root.append(ui.talk);
    ui.mon = h('div.chip.clay.dough', { title: 'Чешуя — деньги' }, icon('scale', true), h('span', null, '0')); ui.sou = h('button.chip.clay.dough', { title: 'Совесть', disabled: true, on: () => {
      if (LC.game.mode !== 'pier') return;
      if (LC.st.flags.below || LC.st.soul >= 3) { LC.st.flags.below = 1; LC.game.open('below'); }
      else ui.toast('Отпусти людей. Накопишь 3 совести — загляни под пирс.', 'soul');
    } }, icon('soul', true), h('span', null, '0'));
    ui.snd = h('button.ico.clay.dough', { on: () => LC.game.mute(), title: 'Звук', 'aria-label': 'Звук' }, icon('sound', true)); ui.top = h('div#top', { hidden: true }, ui.mon, ui.sou, h('div.gap'), ui.snd); root.append(ui.top, ui.toasts); LC.ether.init();
    LC.on('money', (n) => bump(ui.mon, n)); LC.on('soul', (n) => bump(ui.sou, n));
  };
  let shown = { m: 0, s: 0 }; const bump = (e, n) => { e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); void n; };
  ui.sync = () => {
    shown.m = LC.st.money; shown.s = LC.st.soul;
    const compact = (n) => {
      if (n < 1000000 || innerWidth >= 540 && n < 1000000000) return LC.num(n);
      const ix = Math.min(5, Math.floor(Math.log10(n) / 3));
      return String(Math.floor(n / 1000 ** ix * 10) / 10).replace('.', ',') + ['',' тыс.',' млн',' млрд',' трлн',' квдр.'][ix];
    };
    const f = Math.floor(shown.s);
    ui.mon.lastChild.textContent = compact(shown.m); ui.sou.lastChild.textContent = compact(f);
    ui.mon.title = 'Чешуя · ' + LC.num(shown.m); ui.sou.title = 'Совесть · ' + LC.num(f);
    const digits = String(shown.m).length + String(f).length;
    ui.top.classList.toggle('tight', digits > 5);
    ui.top.classList.toggle('crowded', digits > 9);
  };
  ui.muteIcon = (m) => { ui.snd.replaceChildren(icon(m ? 'mute' : 'sound')); ui.snd.setAttribute('aria-pressed', m ? 'true' : 'false'); };

  /* ------------------------------ низ: кнопки на пирсе ------------------------------ */
  ui.dock = function (show) {
    if (!ui.dk) { const n = (id, ic, t, f) => { const b = h('button.btn.clay.nav.dough', { on: () => { LC.snd.play('tap'); f(); } }, icon(ic, true), t); b.dataset.id = id; return b; }, G = LC.game;
      ui.bt = h('button.btn.clay.bait.sea', { on: () => { LC.snd.play('tap'); G.open('baits'); }, title: 'Наживка' }); ui.goB = h('button.btn.clay.go.red', { on: () => G.cast() }, h('span.head', null, 'Забросить'));
      ui.dk = h('div#dock.away', null, n('shop', 'shop', 'Ларёк', () => G.open('shop', 'sell')), n('gear', 'upg', 'Апгрейд', () => G.open('shop', 'gear')), h('div.cast', null, ui.bt, ui.goB), n('bucket', 'bucket' + Math.min(4, LC.st.up.bucket), 'Ведро', () => G.open('bucket')), n('home', 'home', 'Дом', () => G.home()), n('album', 'album', 'Альбом', () => G.open('album'))); ui.root.append(ui.dk); }
    ui.sou.disabled = !show;
    LC.ether.chip.hidden = !show;
    if (show) ui.badges(); ui.dk.classList.toggle('away', !show); ui.dk.inert = !show;
  };
  const nav = (id) => ui.dk.querySelector('[data-id=' + id + ']');
  ui.badges = function () {
    if (!ui.dk) return; const st = LC.st, dot = (id, t) => { const b = nav(id), o = b.querySelector('.dot'); if (o) o.remove(); if (t) b.append(h('span.dot', null, t)); }; const full = st.bucket.length >= LC.val('bucket');
    dot('shop', full ? '!' : st.orders.some((o) => LC.orderMatch(o)) ? '!' : ''); const n = LC.GEAR.order.filter((id) => LC.canGear(id)).length; dot('gear', n ? String(n) : ''); dot('bucket', st.bucket.length ? st.bucket.length + '/' + LC.val('bucket') : ''); dot('home', Math.floor(st.purse) >= Math.max(5, LC.tankRate() * 60) ? '!' : '');
    LC.ether.sync();
    dot('album', LC.tide.sets.some(LC.tide.setReady) ? '!' : '');
    if (LC.aquarium?.ready()) dot('home', '!');
    const b = nav('bucket').querySelector('img'), bi = 'bucket' + Math.min(4, st.up.bucket); if (b.dataset.i !== bi) { b.dataset.i = bi; const u = LC.icon(bi, b, true); if (u) b.src = u; }
    if (ui.bt.dataset.i !== st.bait) { ui.bt.dataset.i = st.bait; ui.bt.replaceChildren(icon(st.bait, true), 'Наживка'); ui.bt.setAttribute('aria-label', 'Наживка: ' + LC.BAITS[st.bait].name); }
  };

  /* ------------------------------ слова на экране ------------------------------ */
  ui.hint = function (t, high) { if (t && ui.ac && LC.game.mode === 'pier') return; if (!t) { if (ui.hn) { ui.hn.remove(); ui.hn = null; } return; } if (!ui.hn) { ui.hn = h('div#hint.clay.yellow', { role: 'status' }); ui.root.append(ui.hn); } if (ui.hn.textContent !== t) { ui.hn.textContent = t; ui.hn.style.animation = 'none'; void ui.hn.offsetWidth; ui.hn.style.animation = 'in .3s steps(5)'; } ui.hn.classList.toggle('high', !!high); ui.hn.classList.toggle('top', high === 'top'); };
  ui.toast = function (t, ic, cls, sec) { const e = h('div.toast.clay.' + (cls || 'dough'), null, ic ? icon(ic, true) : null, h('span', null, t)); while (ui.toasts.children.length > 2) ui.toasts.firstChild.remove(); ui.toasts.append(e); setTimeout(() => { e.classList.add('bye'); setTimeout(() => e.remove(), 260); }, (sec || Math.min(6, 1.9 + t.length * .045)) * 1000); return e; };
  ui.big = function (a, b, sec) { if (ui.bg) ui.bg.remove(); clearTimeout(ui.bgT); if (!a) { ui.bg = null; return; } const e = ui.bg = h('div#big.in', { role: 'status' }, h('h2.head', null, a), b ? h('p', null, b) : null); ui.root.append(e); ui.bgT = setTimeout(() => { e.classList.remove('in'); e.classList.add('bye'); setTimeout(() => e.remove(), 300); }, (sec || 1.9) * 1000); };

  /* пузырь с речью у точки в мире: at() → Vector3 или null */
  const says = ui.says = []; const V = new THREE.Vector3();
  ui.say = function (at, text, o) { o = o || {}; for (let i = says.length - 1; i >= 0; i--) if (says[i].key && says[i].key === o.key) { says[i].e.remove(); says.splice(i, 1); } const e = h('div.say' + (o.kind ? '.' + o.kind : ''), { role: 'status' }, h('i'), h('b', null, text)); e.style.visibility = 'hidden'; ui.talk.append(e); if (o.flip) e.classList.add('flip'); let tl = null; if (o.who) { e.classList.add('who'); e.firstChild.innerHTML = '<svg width="1" height="1"><path class="sh"/><path/></svg>'; tl = e.querySelectorAll('path'); } const s = { e, at, flip: !!o.flip, who: o.who || null, tl, key: o.key, t: Math.max(o.sec || Math.min(6.5, 1.5 + text.length * .06), LC.snd.duration(text) + .25), text, w: 0, x: 0, y: 0, born: 0 }; says.push(s); if (says.length > 5) { const q = says.find((x) => x.e.classList.contains('dim')) || says[0]; q.e.remove(); says.splice(says.indexOf(q), 1); } return s; };
  /* сколько места слева, когда лист или карточка стоят сбоку */
  ui.free = () => { for (const e of [ui.panel && ui.panel.e, ui.cd]) if (e && e.offsetLeft > 60) return e.offsetLeft; return ui.root.clientWidth; };
  ui.fit = () => { const e = ui.panel && ui.panel.e, l = e ? e.offsetLeft : 0; ui.root.style.setProperty('--free', l > 60 ? l + 'px' : '100%'); ui.root.classList.toggle('split', l > 60);
    for (const s of says) s.born = s.w = 0;
    if (ui.top && LC.st) ui.sync();
  };
  ui.hush = () => { LC.ether.stop(); LC.snd.hush(); for (const s of says) s.e.remove(); says.length = 0; };
  /* тот, кто висит на крючке: пузырь сбоку от головы, а хвостик тянется ко рту и едет за ним */
  const M2 = new THREE.Vector3();
  function beside(s, cam, w, H, side, low, hi) {
    const r = s.who.face(M2), z = Math.max(.2, cam.position.distanceTo(M2));
    const k = LC.post.toScreen(M2.project(cam), cam.aspect);
    const px = k * r / (z * Math.tan(cam.fov * Math.PI / 360)) * H / 2;
    const cx = (M2.x * .5 + .5) * w, cy = (.5 - M2.y * .5) * H;
    LC.post.toScreen(s.who.lips(M2).project(cam), cam.aspect);
    let mx = (M2.x * .5 + .5) * w, my = (.5 - M2.y * .5) * H;
    if (s.born) { mx = lerp(s.mx, mx, .4); my = lerp(s.my, my, .4); }
    s.mx = mx; s.my = my;
    // Выбор стороны по креплению лески не меняется при каждом взмахе.
    let center = cx;
    if (s.who.hg) { LC.post.toScreen(M2.copy(s.who.hg.at).project(cam), cam.aspect); center = (M2.x * .5 + .5) * w; }
    const right = side - center - px - 24, left = center - px - 24;
    if (!s.w) {
      s.dir = right >= 138 || right >= left ? 1 : -1;
      s.tight = side < 390 || H < 480 || Math.max(right, left) < 112;
      s.e.classList.toggle('stacked', s.tight);
    }
    const gap = s.dir > 0 ? right : left;
    const m = Math.round(s.tight ? Math.min(276, side - 22) : clamp(gap, 128, 250));
    if (!s.w || Math.abs(m - s.m) > 12) {
      s.m = m; s.e.style.maxWidth = m + 'px'; s.w = s.e.offsetWidth; s.h = s.e.offsetHeight;
    }
    const top = hi + s.h, bottom = Math.max(top, low);
    const besideX = px + 16 + s.w / 2;
    const X = clamp(cx + s.dir * (s.tight ? s.w * .22 : besideX),
      s.w / 2 + 8, Math.max(s.w / 2 + 8, side - s.w / 2 - 8));
    // Когда сбоку тесно, оставляем открытым лицо и показываем всю фразу
    // над головой либо под подбородком. Хвостик по-прежнему следует за ртом.
    const above = cy - .94 * px - 7, below = cy + .94 * px + 7 + s.h;
    if (!s.born) s.below = (above < top || w < H) && below <= bottom;
    let Y = s.tight ? (s.below ? below : above) : my + s.h * .22;
    const margin = Math.abs(cx - X) - px - s.w / 2;
    if (!s.tight && margin < 6) {
      Y = lerp(Y, below <= bottom ? below : above, LC.sat((6 - margin) / 22));
    }
    const f = s.born ? .2 : 1;
    s.born = 1; s.x = lerp(s.x, X, f); s.y = clamp(lerp(s.y, Y, f), top, bottom);
    const reach = px * .86 + 3;
    if (Math.abs(s.x - cx) < reach + s.w / 2 && s.y > cy - reach && s.y - s.h < cy + reach) {
      const up = cy - reach, down = cy + reach + s.h;
      if (up >= top && (down > bottom || s.y < (up + down) / 2)) s.y = up;
      else if (down <= bottom) s.y = down;
    }
    const x0 = s.x - s.w / 2, y0 = s.y - s.h, ex = s.dir > 0 ? 7 : s.w - 7, ey = clamp(my - y0, 19, s.h - 19), bx = s.tight ? clamp(mx - x0, 24, s.w - 24) : ex, by = s.tight ? (s.y - s.h / 2 > cy ? 6 : s.h - 6) : ey, dx = mx - x0 - bx, dy = my - y0 - by, l = Math.hypot(dx, dy) || 1, q = clamp(l - px * .85, 15, s.tight ? 20 : 48), ux = dx / l, uy = dy / l, tx = bx + ux * q, ty = by + uy * q, b = 9.5;
    const d = s.tight ? `M${(bx - b).toFixed(1)} ${by.toFixed(1)}Q${(bx - b * .2 + ux * q * .5).toFixed(1)} ${(by + uy * q * .5).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}Q${(bx + b * .9 + ux * q * .5).toFixed(1)} ${(by + uy * q * .45).toFixed(1)} ${(bx + b).toFixed(1)} ${by.toFixed(1)}Z` : `M${bx.toFixed(1)} ${(by - b).toFixed(1)}Q${(bx + ux * q * .5).toFixed(1)} ${(by - b * .5 + uy * q * .5 - 2).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}Q${(bx + ux * q * .45).toFixed(1)} ${(by + b * .75 + uy * q * .5 + 1).toFixed(1)} ${bx.toFixed(1)} ${(by + b).toFixed(1)}Z`;
    s.tl[0].setAttribute('d', d); s.tl[1].setAttribute('d', d); s.e.style.visibility = cy < -40 || cy > H + 40 ? 'hidden' : 'visible'; s.e.style.transform = `translate(${x0.toFixed(1)}px,${y0.toFixed(1)}px)`; s.e.style.opacity = s.t < .25 ? s.t * 4 : '';
  }
  ui.bubbles = function (dt, cam, w, H) {
    if (says.length) cam.updateMatrixWorld(); const side = says.length ? ui.free() : w; /* правее уже лист или карточка */
    const ceiling = ui.panel && ui.panel.e.offsetLeft < 60 ? ui.panel.e.offsetTop - 14 : H;
    const cdy = ui.cd && ui.cd.offsetLeft < 60 ? ui.cd.offsetTop - (ui.cd.querySelector('.stamp') ? 48 : 12) : H; let low = Math.min(cdy, says.length && ui.ac ? ui.ac.offsetTop - 16 : H - 70); /* ниже этого места уже кнопки */
    let hi = says.length && ui.toasts.lastElementChild ? ui.toasts.offsetTop + ui.toasts.offsetHeight + 8 : 62; if (says.length && ui.rp) hi = Math.max(hi, ui.rp.offsetTop + ui.rp.offsetHeight - (ui.rpq.w ? 0 : 20)); /* выше — счётчики и записки, под них реплика не залезает */
    const tp = says.length && ui.cd && ui.cd.querySelector('#tip'); if (tp && tp.offsetTop < 0) low = Math.min(low, ui.cd.offsetTop + tp.offsetTop - 8);
    const hr = says.length && ui.hn ? ui.hn.getBoundingClientRect() : null, rr0 = hr && ui.root.getBoundingClientRect(); /* где подсказка: реплику под ней не показываем */
    for (let i = says.length - 1; i >= 0; i--) {
      const s = says[i]; s.t -= dt; const p = s.t > 0 && s.at(V); if (!p) { s.e.remove(); says.splice(i, 1); continue; } if (s.who) { beside(s, cam, w, H, side, low, hi); continue; } if (!s.w) { s.w = s.e.offsetWidth; s.h = s.e.offsetHeight; }
      LC.post.toScreen(V.copy(p).project(cam), cam.aspect); let x = (V.x * .5 + .5) * w, y = (.5 - V.y * .5) * H; const off = V.z > 1 || x < -90 || x > w + 90 || y < -60 || y > H + 90;
      // Разговор на пирсе остаётся слышен и за краем кадра. Подпись не прячем под магазином.
      const fixed = /^(zina|gena|below|phone)$/.test(s.key) && (off || ceiling < H || x > side);
      if (fixed) {
        const bottom = Math.min(ceiling, low);
        const top = Math.max(4, Math.min(hi, bottom - s.h));
        s.x = side / 2; s.y = top + s.h;
        s.e.firstChild.hidden = true;
        s.e.style.visibility = 'visible';
        s.e.style.transform = 'translate(' + Math.round((side - s.w) / 2) + 'px,' + Math.round(top) + 'px)';
        s.e.style.opacity = s.t < .25 ? s.t * 4 : '';
        continue;
      }
      s.e.firstChild.hidden = false;
      const want = s.flip ? y + 14 + s.h : y - 12, Y = clamp(want, s.h + hi, Math.max(s.h + hi, low)), push = w > H && !s.flip ? clamp((Y - want) / 46, 0, 1) : 0, X = clamp(x + push * (x < side / 2 ? 1 : -1) * (s.w / 2 + 56), s.w / 2 + 8, Math.max(s.w / 2 + 8, side - s.w / 2 - 8)); /* сверху тесно — пузырь отъезжает вбок, чтобы не закрыть лицо */ if (!s.born) { s.x = X; s.y = Y; s.born = 1; } else { s.x = lerp(s.x, X, .4); s.y = lerp(s.y, Y, .4); }
      const un = hr && s.x + s.w / 2 > hr.left - rr0.left - 6 && s.x - s.w / 2 < hr.right - rr0.left + 6 && s.y + 10 > hr.top - rr0.top && s.y - s.h < hr.bottom - rr0.top + 4; s.e.style.visibility = off || un ? 'hidden' : 'visible'; s.e.style.transform = `translate(${(s.x - s.w / 2).toFixed(1)}px,${(s.y - s.h).toFixed(1)}px)`; s.e.firstChild.style.left = clamp(50 + (x - s.x) / s.w * 100, 14, 86) + '%'; s.e.style.opacity = s.t < .25 ? s.t * 4 : '';
    }
  };

  /* ------------------------------ под водой ------------------------------ */
  ui.deep = function (on, max) { if (!on) { for (const k of ['dp', 'upB']) if (ui[k]) { ui[k].remove(); ui[k] = null; } return; } dm = -1; const signal = LC.tide.signal();
    ui.dp = h('div#deep', null, h('div.head', null, '0 м'), h('span', null, signal ? 'Сигнал · ' + signal.depth + ' м' : max >= 6666 ? 'леска не кончается' : 'леска ' + LC.num(max) + ' м')); ui.upB = h('div#up', null, btn('Поднять', 'dough', () => LC.game.lift())); ui.root.append(ui.dp, ui.upB); };
  let dm = -1; ui.depth = (d) => { const n = Math.floor(d); if (ui.dp && n !== dm) { dm = n; ui.dp.firstChild.textContent = LC.num(n) + ' м'; } };
  /* «Жми!»: кольцо тает, успей */
  ui.tap = function (text, on) { const L = 2 * Math.PI * 88, e = h('button#tap', { 'aria-label': text }); e.innerHTML = '<span class="ring"><svg viewBox="0 0 190 190"><circle cx="95" cy="95" r="88" fill="none" stroke="#2b1a1e" stroke-opacity=".45" stroke-width="12"/><circle class="c" cx="95" cy="95" r="88" fill="none" stroke="#efb52e" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + L + '"/></svg></span>'; e.firstChild.append(h('span.head' + (text.length > 7 ? '.long' : ''), null, text)); const c = $('.c', e); e.addEventListener('pointerdown', (v) => { v.stopPropagation(); v.preventDefault(); on(); }); e.addEventListener('keydown', (v) => { if (v.key === ' ' || v.key === 'Enter') { v.preventDefault(); on(); } }); ui.root.append(e); return { set: (k) => c.setAttribute('stroke-dashoffset', String(L * (1 - k))), end: () => e.remove() }; };

  /* ------------------------------ леска: слева ты, справа он ------------------------------ */
  ui.rope = function (rec) {
    if (ui.rp) ui.rp.remove();
    ui.rp = ui.rpq = null;
    if (!rec) return;
    const e = ui.rp = h('div#rope');
    e.innerHTML = '<svg viewBox="0 0 540 96" aria-hidden="true" fill="none" stroke-linecap="round">' +
      '<path d="M66 51 H458" stroke="#382039" stroke-opacity=".36" stroke-dasharray="3 14" stroke-width="6"/>' +
      '<path class="b" stroke="#2b1a1e" stroke-opacity=".5" transform="translate(0 3)"/>' +
      '<path class="l"/><path class="s" stroke="#fff" stroke-opacity=".5" stroke-width="3"/></svg>';
    const img = (id, w, H) => {
      const q = document.createElementNS('http://www.w3.org/2000/svg', 'image');
      q.setAttribute('width', w); q.setAttribute('height', H);
      q.setAttribute('href', LC.iconNow(id));
      $('svg', e).append(q);
      return q;
    };
    const f = img('reel' + Math.min(5, LC.st.up.reel), 72, 72), p = img(pid(rec), 84, 94);
    f.setAttribute('x', 2); f.setAttribute('y', 14);
    const t = h('p', { 'aria-live': 'polite', 'aria-atomic': 'true' });
    const clock = h('i.r-time', { 'aria-hidden': 'true' });
    const signal = h('span.r-signal', { 'aria-hidden': 'true' }, h('i'), h('i'), h('i'));
    const page = h('span.r-page', { hidden: rec.sp !== 'tuesday' });
    const band = h('i.r-band'), float = h('i.r-float');
    const dial = h('div.r-gauge', { 'aria-hidden': 'true' }, band, float);
    const cue = h('div.r-cue.clay', null, page, h('div.r-text', null, signal, t, clock), dial);
    e.append(cue); ui.root.append(e);
    ui.rpq = { b: $('.b', e), l: $('.l', e), s: $('.s', e), f, p, t, page, band, float, cue, clock, signal, w: '' };
  };
  /* Между катушкой и портретом осталось D лески. Поплавок показывает
     натяжение, золотая полоска — куда его вести. Круг отмеряет манёвр. */
  ui.ropeSet = function (r, reel) {
    const q = ui.rpq;
    if (!q) return;
    const t = r.t, tm = r.time, x0 = 66, x1 = 118 + r.D * 340;
    const sag = Math.max(0, .5 - t) * 70;
    const sh = !r.reduced && t > .62 ? (t - .62) * 20 * Math.sin(tm * 51) : 0;
    const m = (x0 + x1) / 2, w = lerp(15, 6, LC.sat(t));
    const d = `M${x0} 50 Q${m.toFixed(1)} ${(50 + sag * 2 + sh).toFixed(1)} ${x1.toFixed(1)} 50`;
    const k = clamp((t - .42) / .48, 0, 1);
    const c = `rgb(${lerp(252, 214, k) | 0},${lerp(230, 44, k) | 0},${lerp(178, 30, k) | 0})`;
    q.b.setAttribute('d', d); q.b.setAttribute('stroke-width', w + 8);
    q.l.setAttribute('d', d); q.l.setAttribute('stroke-width', w); q.l.setAttribute('stroke', c);
    q.s.setAttribute('d', d); q.s.setAttribute('transform', 'translate(0 ' + (-w * .22) + ')');
    q.f.setAttribute('transform', `rotate(${(reel * 57).toFixed(0)} 38 50)`);
    q.p.setAttribute('x', (x1 - 32 + sh * .4).toFixed(1));
    q.p.setAttribute('y', (2 + Math.sin(tm * 9) * 3).toFixed(1));

    const g = LC.reel.guide(r);
    const tone = g.axis && r.hold && g.axis * r.lean < .21 ? 'wait' : g.tone;
    if (q.tone !== tone) q.cue.dataset.tone = q.tone = tone;
    if (q.w !== g.text) q.t.textContent = q.w = g.text;
    if (q.held !== r.hold) q.cue.classList.toggle('held', q.held = r.hold);
    if (q.light !== r.signal) {
      q.signal.hidden = r.signal === null;
      q.signal.dataset.light = q.light = r.signal;
    }
    if (r.tuesday && q.n !== r.page) { q.n = r.page; q.page.textContent = (r.page + 1) + '/3'; }
    if (q.period !== r.period) q.clock.hidden = !(q.period = r.period);
    if (r.period) q.clock.style.setProperty('--time', (100 * r.left / r.period).toFixed(1) + '%');
    const pct = (n) => (100 * LC.sat(n)).toFixed(2) + '%';
    q.float.style.left = pct(t);
    if (q.band.hidden !== (r.low === null)) q.band.hidden = r.low === null;
    if (r.low !== null) {
      q.band.style.left = pct(r.low);
      q.band.style.width = pct(r.high - r.low);
    }
  };

  /* ------------------------------ карточка улова ------------------------------ */
  ui.card = function (rec, res, on, tip) {
    if (ui.cd) { ui.cd.remove(); ui.cd = null; } if (!rec) return; ui.toasts.replaceChildren(); const st = LC.st, s = LC.species[rec.sp], t = T.sp[rec.sp], full = st.bucket.length >= LC.val('bucket'), tfull = st.tank.length >= LC.val('tank'), rr = LC.rare[s.rar], nm = LC.nameOf(rec), wish = s.wish;
    const acts = h('div.acts'); const b = (x, sub, cls, f, off) => { const e = h('button.btn.clay.' + cls + (off ? '.off' : ''), { on: () => f(e) }, h('span', null, x, h('small', null, sub))); acts.append(e); return e; };
    b('Отпустить', wish ? 'исполнит желание' : '+' + LC.soulFor(rec) + ' ' + LC.plural(LC.soulFor(rec), 'совесть', 'совести', 'совести'), 'moss', () => on('free')); if (full) b('Продать', 'за ' + LC.num(Math.max(1, Math.round(LC.sellPrice(rec) * .8))) + ', ведро полное', 'yellow', () => on('quick')); else b('В ведро', 'цена ' + LC.num(LC.sellPrice(rec)), 'yellow', () => on('bucket')); b('Домой', tfull ? 'мест нет' : 'в аквариум', 'sea', (e) => { if (tfull) { LC.snd.play('no'); ui.toast(T.tankFull, 'tank' + Math.min(4, st.up.tank)); e.classList.add('off'); } else on('home'); }, tfull);
    const plus = res.bonus ? h('span.price', null, icon('scale'), '+' + LC.num(res.bonus)) : null, c = ui.cd = h('section#card.clay', { 'aria-label': 'Улов' }, res.isNew ? h('div.stamp.slam', null, 'Новый!', plus) : res.variant ? h('div.stamp.slam', null, 'Странный!', plus) : res.rec ? h('div.stamp.slam', null, 'Рекорд!') : null, h('h2.head', null, LC.kindOf(rec)), nm ? h('div.who', null, nm) : null, h('div.facts', null, h('span.rare', { css: 'background:' + rr.c }, rr.name), h('span', null, String(rec.kg).replace('.', ',') + '\u00a0кг'), price(LC.price(rec)), rec.ate ? h('span', null, 'съел: ' + rec.ate) : null), h('p.about', null, t.about),
      tip ? h('div#tip.clay.yellow', { role: 'status' }, h('span', null, tip),
        h('span.brief', null, 'Продать в ларьке? Сначала в ведро.')) : null, acts); ui.root.append(c); return c;
  };

  /* ------------------------------ бумажка по центру ------------------------------ */
  ui.paper = function (o) {
    return new Promise((ok) => {
      const was = document.activeElement;
      const behind = Array.from(ui.root.children).filter((node) => !node.inert);
      for (const node of behind) node.inert = true;
      const done = (v) => {
        if (ui.veil !== e) return;
        e.remove(); ui.veil = null;
        for (const node of behind) node.inert = false;
        if (was?.isConnected && was !== document.body) was.focus({ preventScroll: true });
        ok(v);
      };
      const bs = (o.acts || [['Ладно', 'yellow', 1]]).map(([t, c, v]) => btn(t, c, () => done(v)));
      const e = ui.veil = h('div.veil', { role: 'dialog', 'aria-modal': 'true', 'aria-label': o.title || 'Записка' },
        h('div.paper', null, o.img ? icon(o.img, true) : null, o.title ? h('h2.head', null, o.title) : null,
          h('p', null, o.text), o.small ? h('small', null, o.small) : null, h('div.acts', null, bs)));
      ui.root.append(e);
      bs[0].focus({ preventScroll: true });
      LC.snd.play(o.sfx || 'page');
    });
  };

  /* ------------------------------ лист: общий вид ------------------------------ */
  ui.close = function (quiet) { const p = ui.panel; if (!p || ui.veil) return; ui.panel = null; p.e.remove(); ui.fit(); if (!quiet) LC.snd.play('close'); if (p.bye) p.bye(); };
  /* o: title, cls, tabs [[id, имя, точка]], tab, draw(тело, вкладка), bye */
  ui.sheet = function (o) {
    if (ui.panel) { const p = ui.panel; ui.panel = null; p.e.remove(); } const body = h('div.body', { tabIndex: -1 }), tabs = o.tabs ? h('nav.tabs') : null, head = h('header', null, h('h2.head', null, o.title), h('button.btn.clay.x.red', { on: () => ui.close(), 'aria-label': 'Закрыть' }, '×')), e = h('section.sheet.clay' + (o.cls ? '.' + o.cls : ''), { 'aria-label': o.title }, head, tabs, body), P = ui.panel = { e, body, bye: o.bye, tab: o.tab, id: o.id };
    P.draw = (keep) => { const y = body.scrollTop; if (tabs) tabs.replaceChildren(...o.tabs().map(([id, n, d]) => h('button.btn.clay' + (id === P.tab ? '.on' : ''), { on: () => { LC.snd.play('tap'); P.tab = id; if (o.onTab) o.onTab(id); P.draw(); }, 'aria-pressed': id === P.tab ? 'true' : 'false' }, n, d ? h('span.dot', null, d) : null))); body.replaceChildren(); o.draw(body, P.tab, P); body.scrollTop = keep ? y : 0; }; ui.root.append(e); P.draw(); ui.fit(); LC.snd.play('open'); return P;
  };
  const row = (ic, k, t, fx, p, act, cls) => h('div.row.clay' + (cls ? '.' + cls : ''), null, typeof ic === 'string' ? icon(ic) : ic, h('div.t', null, k ? h('div.k', null, k) : null, h('h3', null, t), fx ? h('div.fx', null, fx) : null, p ? h('p', null, p) : null), act);
  const buyB = (cost, can, on, ic) => h('button.btn.clay.' + (can ? 'yellow' : 'yellow.off'), { on: (e, b) => on(b), 'aria-label': 'Купить за ' + cost }, price(cost, ic));

  /* ------------------------------ ЛАРЁК ------------------------------ */
  ui.shop = function (tab, bye) {
    const st = LC.st, Z = T.zina, say = (a) => LC.game.zina(R().pick(a)), P = () => ui.panel;
    const tabs = () => { const s = LC.st, n = LC.GEAR.order.filter((i) => LC.canGear(i)).length; return [['sell', 'Продать', s.bucket.length ? String(s.bucket.length) : ''], ['gear', 'Апгрейд', n ? String(n) : ''], ['bait', 'Наживка', ''], ['pier', 'Пирс', ''], ['order', 'Заказы', s.orders.some((o) => LC.orderMatch(o)) ? '!' : '']]; };
    const draw = {
      sell(b) {
        const L = st.bucket; if (!L.length) { b.append(h('div.none', null, R().pick(Z.none))); return; } const need = L.filter((r) => st.orders.some((o) => LC.fits(o, r))), free = L.filter((r) => !need.includes(r)), sum = free.reduce((s, r) => s + LC.sellPrice(r), 0);
        if (free.length > 1) b.append(h('button.btn.clay.yellow.wide', { on: () => { const q = LC.sell(free.slice()); LC.snd.play('money', q.sum); LC.game.sold(free); say(q.known ? ['Там и знакомые? Ну и что.', 'Кто-то из них тебя вспоминал. Уже не будет.'] : Z.many); P().draw(); } }, need.length ? 'Продать лишних за' : 'Продать всех за', price(sum)));
        if (st.stars > 0) b.append(h('p.lead', null, 'Из-за плохого отзыва сегодня дают меньше.')); if (LC.tuesday && LC.tuesday()) b.append(h('p.lead', null, 'Сегодня вторник. За улов плачу вдвое. Никому не говори.'));
        const g = h('div.grid'); for (const r of L) { const o = st.orders.find((x) => LC.fits(x, r)); g.append(h('div.row.clay.man', null, icon(pid(r)), h('div.t', null, h('div.k', null, o ? 'Нужен заказчику!' : LC.rare[LC.species[r.sp].rar].name), h('h3', null, LC.kindOf(r)), h('p', null, [LC.nameOf(r), String(r.kg).replace('.', ',') + '\u00a0кг'].filter(Boolean).join(', ')), r.mem ? h('p', null, 'Вы уже знакомы.') : null), buyB(LC.sellPrice(r), true, () => { const q = LC.sell([r]); LC.snd.play('money', q.sum); LC.game.sold([r]); say([q.known ? T.fmt(R().pick(['Знаком{ый|ая|ое}? Ну и что.', '{Он|Она|Оно} тебя вспоминал{|а|о}. Уже не будет.']), { g: LC.gen(r) }) : T.by('sell', r)]); P().draw(true); }))); } b.append(g);
      },
      gear(b) {
        const G = LC.GEAR, g = h('div.grid'); const line = (id) => { const o = G[id], n = st.up[id], a = LC.gearStep(id, n), q = LC.gearStep(id, n + 1), ic = (k) => (id === 'rod' ? 'rod:' + Math.min(5, k) : id + Math.min(o.steps.length - 1, k)), hero = id === 'rod';
          if (!q) { g.append(row(ic(n), o.title, a.name, o.show(a.val), 'Лучше уже не бывает.', h('div.stamp', null, 'Всё'), hero ? 'hero' : '')); return; }
          g.append(row(ic(n + 1), o.title + ', сейчас: ' + a.name.charAt(0).toLowerCase() + a.name.slice(1), q.name, o.show(a.val).replace(/ (мест|человек)[а-я]*$/, '') + ' → ' + o.show(q.val).replace(/^(сила|тянет|до|цепкость|ход|свет) /, ''), hero || n === 0 ? o.why + ' ' + q.joke : q.joke, buyB(q.cost, st.money >= q.cost, (e) => { const s = LC.buyGear(id); if (!s) { LC.snd.play('no'); say(Z.poor); e.classList.remove('pop'); void e.offsetWidth; e.style.animation = 'shake .1s steps(2) 3'; return; } LC.snd.play('buy'); LC.game.geared(id); ui.badges(); if (P()) P().draw(true); if (id === 'rod' || id === 'line') ui.reveal(ic(s.n), id === 'rod' ? 'Новая удочка!' : 'Новая леска!', s.name + '. ' + s.joke, id === 'line' ? 'Теперь можно глубже: ' + o.show(s.val) + '.' : 'Теперь ' + o.show(s.val) + '.'); else { ui.toast(s.name + '. Уже на месте.', ic(s.n), 'yellow'); say(Z.buy); } }), hero ? 'hero' : '')); }; G.order.forEach(line); b.append(g);
      },
      bait(b) {
        b.append(h('p.lead', null, 'Наживка не кончается. На любимую плывут быстрее.')); const g = h('div.grid'); for (const id of LC.baitOrder) { const q = LC.BAITS[id]; if (q.soul && !st.baits[id]) continue; const own = st.baits[id], use = st.bait === id, L = LC.speciesIds.filter((s) => LC.species[s].bait.includes(id)), kn = L.filter((s) => st.album[s]).slice(0, 3).map((s) => T.sp[s].n.toLowerCase()), un = L.length - kn.length;
          g.append(row(id, '', q.name, id === 'hope' ? 'Любят все' : 'Любят: ' + (kn.length ? kn.join(', ') + (un ? ' и ещё ' + un : '') : un + ' ' + LC.plural(un, 'незнакомый', 'незнакомых', 'незнакомых')), q.joke, use ? h('div.stamp', null, 'На крючке') : own ? btn('Надеть', 'sea', () => { st.bait = id; LC.save(); LC.game.geared('bait'); P().draw(true); }) : buyB(q.cost, st.money >= q.cost, () => { if (!LC.buyBait(id)) { LC.snd.play('no'); say(Z.poor); return; } LC.snd.play('buy'); LC.game.geared('bait'); say(Z.buy); P().draw(true); }))); } b.append(g);
      },
      pier(b) {
        b.append(h('p.lead', null, 'Обстановка для пирса. Красиво и помогает.')); const g = h('div.grid'); for (const id of LC.decorOrder) { const q = LC.DECOR[id]; g.append(row(id, '', q.name, q.fx, q.joke, st.decor[id] ? h('div.stamp', null, 'Стоит') : buyB(q.cost, st.money >= q.cost, () => { if (!LC.buyDecor(id)) { LC.snd.play('no'); say(Z.poor); return; } LC.snd.play('buy'); LC.game.geared('decor'); say(Z.buy); ui.toast(q.name + '. Уже на пирсе.', id, 'yellow'); P().draw(true); }))); } b.append(g);
      },
      order(b) {
        if (!st.orders.length) { b.append(h('div.none', null, st.sold < 2 ? 'Заказов нет. Продай кого-нибудь, и о тебе узнают.' : 'Заказов нет. Завтра кто-нибудь чего-нибудь захочет.')); return; } b.append(h('p.lead', null, 'Сверь цену с ларьком. Предлагай только того, кого готов отдать.')); const g = h('div.grid'); for (const o of st.orders) { const r = LC.orderMatch(o), left = o.till - st.day; g.append(h('div.row.clay.man', null, icon(r ? pid(r) : o.sp ? (st.album[o.sp] ? 'person:' + o.sp + ':' + st.album[o.sp].seed + ':' : 'dark:' + o.sp) : 'note'), h('div.t', null, h('div.k', null, o.who), h('h3', null, o.sp ? T.sp[o.sp].n : o.v ? LC.variants[o.v].name.charAt(0).toUpperCase() + LC.variants[o.v].name.slice(1) + ' человек' : 'От ' + o.kg + '\u00a0кг'), h('p', null, o.text),
          o.kg && o.z ? h('p', null, 'Из слоя «' + LC.zones[o.z].name + '» или глубже.') : null,
          r ? h('p', null, 'Подходит ' + LC.nameOf(r) + ' · ' + LC.kindOf(r) + ' · ' + String(r.kg).replace('.', ',') + ' кг. В ларьке дадут ' + LC.num(LC.sellPrice(r)) + '.') : null,
          h('p', null, left <= 0 ? 'Ждут только сегодня.' : 'Ждут ещё ' + left + ' ' + LC.plural(left, 'день', 'дня', 'дней') + '.')), r ? h('button.btn.clay.yellow', { on: () => { const q = LC.giveOrder(o); if (!q) return; LC.snd.play('money', o.pay); LC.game.sold([q]); say(Z.order); P().draw(true); } }, h('span', null, 'Отдать', h('br'), price(o.pay))) : h('div.price', { css: 'font-weight:800' }, icon('scale'), LC.num(o.pay)))); } b.append(g);
      }
    };
    ui.sheet({ id: 'shop', title: 'У Зинаиды', tabs, tab: tab || 'sell', draw: (b, t) => draw[t](b), bye });
  };
  /* новая удочка — это событие */
  ui.reveal = (ic, title, text, small) => ui.paper({ img: ic, title, text, small, acts: [['Беру', 'yellow', 1]], sfx: 'fan' });

  /* ------------------------------ ПОД ПИРСОМ: за совесть ------------------------------ */
  ui.below = function (bye) {
    const st = LC.st, B = T.below, say = (a) => LC.game.belowSay(R().pick(a)), P = () => ui.panel;
    ui.sheet({ id: 'below', title: 'Под пирсом', draw: (b) => {
      b.append(h('p.lead', null, 'Тут платят совестью. Она копится, когда отпускаешь людей. На удочку можно повесить что-то одно.')); const g = h('div.grid');
      const buy = (id, name, fx, joke, cost, own, use, onUse, onBuy) => g.append(row(id, '', name, fx, joke, use ? btn('Снять', 'dough', () => { onUse(''); P().draw(true); }) : own ? btn('Повесить', 'sea', () => { onUse(id); P().draw(true); }) : buyB(cost, st.soul >= cost, () => { if (!onBuy()) { LC.snd.play('no'); say(B.poor); return; } LC.snd.play('soul'); say(B.buy); LC.game.geared('charm'); P().draw(true); }, 'soul'), use ? 'hero' : ''));
      if (st.flags.knock && !st.flags.passed) g.append(row('key', '', 'Ключ', 'Подходит к одной двери. Она на дне.', 'Осторожно. С той стороны такой же.', st.flags.key ? h('div.stamp', null, 'У тебя') : buyB(LC.KEYCOST, st.soul >= LC.KEYCOST, () => { if (!LC.buyKey()) { LC.snd.play('no'); say(B.poor); return; } LC.snd.play('soul'); say(['Ну вот. Теперь ты знаешь, где дверь. Она тоже знает, где ты.']); P().draw(true); }, 'soul'), 'hero'));
      for (const id of LC.charmOrder) { const q = LC.CHARMS[id]; buy(id, q.name, q.fx, q.joke, q.soul, st.charms[id], st.charm === id, (x) => { st.charm = x; LC.save(); LC.game.geared('charm'); }, () => LC.buyCharm(id)); }
      const q = LC.BAITS.hope; g.append(row('hope', 'Наживка', q.name, 'Любят все', q.joke, st.baits.hope ? h('div.stamp', null, 'Твоя') : buyB(q.soul, st.soul >= q.soul, () => { if (!LC.buyBait('hope')) { LC.snd.play('no'); say(B.poor); return; } LC.snd.play('soul'); say(B.buy); LC.game.geared('bait'); P().draw(true); }, 'soul'))); b.append(g);
    }, bye });
  };

  /* ------------------------------ ВЕДРО ------------------------------ */
  ui.bucket = function (bye) {
    const st = LC.st; ui.sheet({ id: 'bucket', cls: 'low', title: 'Ведро: ' + st.bucket.length + ' из ' + LC.val('bucket'), bye, draw: (b, t, P) => {
      P.e.querySelector('h2').textContent = 'Ведро: ' + st.bucket.length + ' из ' + LC.val('bucket'); if (!st.bucket.length) { b.append(h('div.none', null, 'Пусто. Даже эхо ушло.')); return; }
      b.append(btn('Нести к Зинаиде', 'yellow.wide', () => { LC.game.open('shop', 'sell'); })); const g = h('div.grid'); for (const r of st.bucket.slice()) { const full = st.tank.length >= LC.val('tank'); g.append(h('div.row.clay.man', null, icon(pid(r)), h('div.t', null, h('h3', null, LC.kindOf(r)), h('p', null, [LC.nameOf(r), String(r.kg).replace('.', ',') + '\u00a0кг'].filter(Boolean).join(', ')), h('p', null, 'Цена ' + LC.num(LC.sellPrice(r)))), h('div.acts', null, btn('Отпустить', 'moss', () => { LC.game.freeFromBucket(r); P.draw(true); }), btn('Домой', full ? 'sea.off' : 'sea', () => { if (LC.toTank(r)) { LC.snd.play('splish'); ui.toast('Теперь живёт у тебя.', 'home'); LC.game.refill(); P.draw(true); } else { LC.snd.play('no'); ui.toast(T.tankFull, 'home'); } })))); } b.append(g);
    } });
  };
  /* быстрый выбор наживки и талисмана */
  ui.baits = function (bye) {
    const st = LC.st; ui.sheet({ id: 'baits', cls: 'low', title: 'Что на крючке', draw: (b, t, P) => { const c = h('div.cards'); for (const id of LC.baitOrder) if (st.baits[id]) c.append(h('button.pcard.clay' + (st.bait === id ? '.yellow' : '.dough'), { on: () => { LC.snd.play('tap'); st.bait = id; LC.save(); LC.game.geared('bait'); P.draw(true); }, 'aria-pressed': st.bait === id ? 'true' : 'false' }, icon(id), LC.BAITS[id].name)); b.append(c); const L = LC.charmOrder.filter((i) => st.charms[i]); if (L.length) { b.append(h('h3.zone.head', null, 'На удочке')); const d = h('div.cards'); for (const id of L) d.append(h('button.pcard.clay' + (st.charm === id ? '.yellow' : '.dough'), { on: () => { LC.snd.play('tap'); st.charm = st.charm === id ? '' : id; LC.save(); LC.game.geared('charm'); P.draw(true); } }, icon(id), LC.CHARMS[id].name)); b.append(d); } b.append(h('p.lead', { css: 'margin-top:12px' }, Object.keys(st.baits).length < 3 ? 'Другую наживку продаёт Зинаида.' : LC.BAITS[st.bait].joke)); }, bye });
  };

  /* ------------------------------ АЛЬБОМ ------------------------------ */
  ui.album = function (bye, tab) {
    const st = LC.st, all = LC.speciesIds.length; let open = null, variant = '';
    ui.sheet({ id: 'album', cls: 'tall.album', title: 'Альбом', tab: tab || 'men',
      tabs: () => [['men', 'Люди'], ['sets', 'Коллекции', LC.tide.sets.some(LC.tide.setReady) ? '!' : ''], ['notes', 'Записки'], ['tank', 'Дом'], ['stat', 'Я']],
      bye, onTab: () => { open = null; variant = ''; }, draw: (b, t, P) => {
      if (t === 'sets') return LC.ether.collection(b, P);
      if (t === 'tank') return LC.aquarium.archive(b);
      if (t === 'notes') { b.append(h('p.lead', null, 'Из бутылок · ' + st.notes.length + ' из ' + T.notes.length)); if (!st.notes.length) b.append(h('div.none', null, 'Пока ни одной. Бывает, что под водой плавают бутылки.')); const g = h('div.grid'); st.notes.slice().sort((x, y) => x - y).forEach((i) => g.append(h('div.slip.clay', null, h('small', null, 'Записка №' + (i + 1)), T.notes[i]))); b.append(g); return; }
      if (t === 'stat') { const D = [['День', st.day + ', ' + LC.dayName().toLowerCase()], ['Поймано', st.caught], ['Продано', st.sold], ['Отпущено', st.released], ['Рейсов до дна', st.flags.trips || 0], ['В маршрутке', (st.flags.passengers || 0) + ' из 3 · ' + LC.num(st.flags.fares || 0) + ' чешуи'], ['Порвано лесок', st.snaps], ['Самый тяжёлый', st.best.kg ? st.best.kgN + ', ' + String(st.best.kg).replace('.', ',') + '\u00a0кг' : 'никто'], ['Самый дорогой', st.best.price ? LC.num(st.best.price) : 'никто'], ['Глубже всего', LC.num(Math.round(st.best.depth)) + ' м'], ['Помнят тебя', st.friends.length + ' ' + LC.plural(st.friends.length, 'человек', 'человека', 'человек')]]; b.append(h('div.page.clay', null, h('h2.head', null, 'Ты'), h('div.lat', null, 'Piscis piscator, наверное'), h('p', null, 'Рыба. Жёлтый плащ. Тень с ногами — это не к нам.'), h('dl', null, D.map(([a, c]) => [h('dt', null, a), h('dd', null, String(c))])))); LC.port.controls(b); return; }
      if (open) {
        const s = LC.species[open], x = T.sp[open], a = st.album[open];
        b.append(btn('← Назад', 'dough', () => { open = null; P.draw(); }));
        const im = icon('person:' + open + ':' + (a.v[variant] || a.seed) + ':' + variant, true);
        im.className = 'big';
        const signal = LC.tide.signal(open);
        const facts = [
          ['Живёт', LC.zones[Math.min(4, s.zone)].name.toLowerCase()],
          ['Встречается', LC.rare[s.rar].name],
          signal ? ['Где искать', 'Радио · ' + signal.depth + ' м'] : ['Любит', s.bait.map((q) => LC.BAITS[q].name.toLowerCase()).join(', ')],
          ['Рекорд', String(a.kg).replace('.', ',') + ' кг'], ['Поймано', a.n], ['Продано', a.sold || 0], ['Отпущено', a.rel || 0]
        ];
        const choose = (v, name) => btn(name, 'dough', () => { variant = v; P.draw(true); }, { 'aria-pressed': String(v === variant) });
        const variants = h('div.vars', null, choose('', 'Обычный вид'));
        if (!signal) for (const [v, def] of Object.entries(LC.variants)) {
          if (!LC.canVary(open, v) && !a.v[v]) continue;
          variants.append(a.v[v] ? choose(v, def.name) : h('span', null, '???'));
        }
        b.append(h('div.page.clay', { css: 'margin-top:10px' }, im, h('h2.head', null, x.n),
          h('div.lat', null, x.lat), h('p', null, x.about), h('p.habit', null, LC.habits.notes[open]),
          h('dl', null, facts.map(([key, value]) => [h('dt', null, key), h('dd', null, String(value))])),
          signal ? btn('К приёмнику', 'yellow', () => { ui.close(); LC.game.open('radio', 'mystery', open); }) : variants));
        return;
      }
      b.append(h('p.lead', null, 'Поймано ' + Object.keys(st.album).length + ' из ' + all + ' видов. Нажми на портрет, чтобы увидеть повадки и разновидности.'));
      for (let z = 0; z < 5; z++) { const L = LC.speciesIds.filter((i) => LC.species[i].zone === z), n = L.filter((i) => st.album[i]).length; b.append(h('h3.zone.head', null, LC.zones[z].name, h('span', null, n + ' из ' + L.length))); const c = h('div.cards'); for (const id of L) { const a = st.album[id], s = LC.species[id]; c.append(a ? h('button.pcard.clay.dough', { on: () => { LC.snd.play('page'); open = id; variant = ''; P.draw(); } }, h('span.rl', { css: 'background:' + LC.rare[s.rar].c }), Object.keys(a.v).length ? h('span.st', null, '★' + Object.keys(a.v).length) : null, icon('person:' + id + ':' + a.seed + ':'), T.sp[id].n) : h('div.pcard.clay.no', null, icon('dark:' + id), '???')); } b.append(c); }
    } });
  };

  /* ------------------------------ ДОМ ------------------------------ */
  ui.home = function (on, acts) {
    if (ui.hm) { ui.hm.remove(); ui.hm = null; }
    if (!on) return;
    const st = LC.st, full = st.fed === st.casts, ready = LC.aquarium.ready();
    ui.purse = h('button.btn.clay.yellow', { on: acts.purse },
      h('span', null, 'Гости оставили', h('br'), price(0)));
    ui.hm = h('div#home', null,
      btn('На пирс', 'red', acts.back),
      btn(h('span', null, 'Покормить', h('small', null, full ? 'сыты' : 'голодные')), full ? 'moss.off' : 'moss', acts.feed),
      btn(h('span', null, 'Истории', h('small', null, ready ? 'есть новые' : st.tales.length + ' из ' + LC.aquarium.titles.length)),
        'sea.stories', acts.stories),
      ui.purse);
    ui.root.append(ui.hm);
    ui.homePurse();
  };
  ui.homePurse = function () {
    const n = Math.floor(LC.st.purse);
    if (ui.purse.dataset.coins === String(n)) return;
    ui.purse.dataset.coins = n;
    ui.purse.querySelector('.price').lastChild.textContent = LC.num(n);
    ui.purse.classList.toggle('off', !n);
  };
  ui.guest = function (rec, acts) {
    if (ui.cd) { ui.cd.remove(); ui.cd = null; } if (!rec) return; ui.toasts.replaceChildren(); const nm = LC.nameOf(rec), k = (LC.price(rec) * .005 * 60); ui.cd = h('section#card.clay', { 'aria-label': 'Жилец' }, h('h2.head', null, LC.kindOf(rec)), nm ? h('div.who', null, nm) : null, h('div.facts', null, h('span', null, String(rec.kg).replace('.', ',') + '\u00a0кг'), h('span', null, 'приносит ' + (k < 10 ? k.toFixed(1).replace('.', ',') : LC.num(Math.round(k))) + ' в час')), h('div.acts', null, btn(h('span', null, 'Отпустить', h('small', null, '+' + LC.soulFor(rec) + ' ' + LC.plural(LC.soulFor(rec), 'совесть', 'совести', 'совести'))), 'moss', acts.free), btn(h('span', null, 'В ведро', h('small', null, 'цена ' + LC.num(LC.sellPrice(rec)))), LC.st.bucket.length >= LC.val('bucket') ? 'yellow.off' : 'yellow', acts.bucket), btn(h('span', null, 'Пусть живёт', h('small', null, ['он', 'она', 'оно'][LC.gen(rec)] + ' не против')), 'sea', acts.stay))); ui.root.append(ui.cd);
  };

  /* ------------------------------ ЗАСТАВКА ------------------------------ */
  ui.title = function (on, saved, go, wipe) { if (ui.tl) { ui.tl.remove(); ui.tl = null; } if (!on) return; ui.tl = h('div#title', null, h('p', null, R().pick(T.title)), h('button.btn.clay.go.red', { on: go }, h('span.head', null, saved ? 'Рыбачить дальше' : 'Рыбачить')), h('div.links', null, saved ? h('button.link', { on: wipe }, 'Начать заново') : null, h('claude-share', { hidden: true }, h('button.link', null, 'Позвать друзей')))); if (!saved) ui.tl.lastChild.classList.add('lone'); ui.root.append(ui.tl); };
  /* маленькая кнопка-ответ над доком: телефон, шёпот снизу, крючок с неба */
  ui.act = function (list, low) { if (ui.ac) { ui.ac.remove(); ui.ac = null; } if (!list) return; if (LC.game.mode === 'pier') ui.hint(null); ui.ac = h('div#up.' + (low ? 'low' : 'mid'), null, list.map(([t, c, f]) => btn(t, c, f))); ui.root.append(ui.ac); };
})();
