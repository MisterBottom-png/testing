/* Общий улов: телефон и компьютер помнят одно и то же.
   Работает, когда игра открыта по ссылке и человек вошёл. Если нет — молчит, улов лежит только в этом браузере. */
(function () {
  'use strict';
  const LC = window.LC, G = LC.game, ui = LC.ui, KEY = 'lovis-chelovek-sync', TAB = Math.random().toString(36).slice(2, 9);
  const C = LC.cloud = { on: false, start() {}, touch() {}, flush() {} };
  if (!window.claude || typeof window.claude.use !== 'function') return;

  let doc = null, known = false, asking = false, theirs = null, busy = false, timer = 0, last = 0, quiet = 0, fails = 0, n = 0, sent = '';
  /* me — этот браузер, rev — последняя запись, которую здесь видели, mark — что было наиграно в тот момент */
  let me = '', rev = '', mark = '';
  try { const o = JSON.parse(localStorage.getItem(KEY)) || {}; me = String(o.me || ''); rev = String(o.rev || ''); mark = String(o.mark || ''); } catch (e) { /* первый раз */ }
  if (!me) me = Math.random().toString(36).slice(2, 11);

  const S = () => LC.st;
  /* всё, кроме часов, звука и счётчика людей: по этому видно, что пора записывать */
  const bare = (o) => JSON.stringify(Object.assign({}, o, { seen: 0, mute: 0, id: 0 })), pack = () => bare(S());
  /* только то, что игрок сделал сам: пока его не было, аквариум и второй Геннадий тоже что-то накапали, это не в счёт */
  const deeds = () => { const s = S(); return JSON.stringify([s.casts, s.caught, s.released, s.sold, s.snaps, s.money, s.soul, s.up, Object.keys(s.baits).length, Object.keys(s.decor).length, Object.keys(s.charms).length, s.tank.map((r) => r.id), s.notes.length, s.heard.length, s.finds.length, s.tales.length, s.awards.length, s.flags.calendar, s.fed]); };
  const played = () => S().casts > 0 || S().caught > 0 || S().money > 0;
  const mine = () => played() && deeds() !== mark;
  const note = (r, m) => { rev = r; mark = m === undefined ? deeds() : m; try { localStorage.setItem(KEY, JSON.stringify({ me, rev, mark })); } catch (e) { /* негде помнить — спросим ещё раз */ } };
  const calm = () => (G.mode === 'title' || G.mode === 'pier') && !LC.expedition && !ui.veil && !ui.panel && !ui.ac && !asking;

  /* ------------------------------ записать ------------------------------ */
  async function push() {
    clearTimeout(timer); timer = 0; if (!doc || !known || busy || theirs || asking) return; const p = pack(); if (p === sent || (!sent && !played())) return; if (p.length > 200000) return;
    busy = true; const r = me + ':' + TAB + ':' + (++n), s = S(), m = deeds();
    try { await doc.set({ v: 1, rev: r, me, tab: TAB, day: s.day, money: s.money, kinds: Object.keys(s.album).length, caught: s.caught, s: JSON.stringify(s) }); sent = p; last = Date.now(); fails = 0; if (!theirs) note(r, m); }
    catch (e) { const c = e && e.code; if (c === 'unavailable' || c === 'resource_exhausted') { if (++fails < 6) timer = setTimeout(push, 9000 * fails + Math.random() * 4000); } else { doc = null; C.on = false; } }
    busy = false; if (!timer && doc && pack() !== sent) C.touch();
  }
  C.touch = () => { if (!timer && doc && known && !busy) timer = setTimeout(push, Math.max(4000, last + 15000 - Date.now())); };
  C.flush = () => { if (timer) push(); };

  /* ------------------------------ взять чужое ------------------------------ */
  function take(d) {
    let o = null; try { o = JSON.parse(d.s); } catch (e) { o = null; } const mute = S().mute; if (!o || !LC.use(o)) { note(d.rev); return; }
    S().mute = mute; note(d.rev); sent = pack(); LC.save(true); G.awayInfo = LC.away(); LC.fillOrders(); G.dress(); ui.sync(); ui.badges(); if (G.mode === 'title') G.titleUi(S().casts > 0); else if (S().onHook) G.resumeCatch(); else ui.toast('Приплыл твой улов с другого устройства.', 'home');
  }
  const about = (day, money, kinds) => 'день ' + day + ', ' + LC.num(money) + ' чешуи, ' + kinds + ' ' + LC.plural(kinds, 'вид', 'вида', 'видов') + ' людей';
  async function settle() {
    if (!mine()) { const d = theirs; theirs = null; take(d); return; }
    asking = true; const s = S(), d = theirs, v = await ui.paper({ title: 'Уловов два', text: 'На другом устройстве: ' + about(d.day, d.money, d.kinds) + '. Здесь: ' + about(s.day, s.money, Object.keys(s.album).length) + '. С каким плывём дальше?', small: 'Второй улов утонет.', acts: [['С другого устройства', 'yellow', 1], ['Который здесь', 'sea', 0]] });
    asking = false; const q = theirs; theirs = null; if (v) take(q); else { note(q.rev, ''); sent = '?'; C.touch(); }
  }
  function look(snap) {
    if (snap.metadata && (snap.metadata.fromCache || snap.metadata.hasPendingWrites)) return; const first = !known, d = snap.exists ? snap.data() : null; known = true; C.on = true;
    if (!d) { C.touch(); return; } if (d.v !== 1 || typeof d.s !== 'string') { doc = null; C.on = false; return; }
    if (d.rev === rev || d.tab === TAB || (first && d.me === me)) { if (first) try { sent = bare(JSON.parse(d.s)); } catch (e) { sent = '?'; } if (!theirs) C.touch(); return; }
    clearTimeout(timer); timer = 0; theirs = { rev: String(d.rev), s: d.s, day: +d.day || 1, money: +d.money || 0, kinds: +d.kinds || 0 }; quiet = 0;
  }

  /* ------------------------------ начало ------------------------------ */
  let tries = 0;
  const listen = () => { try { doc.onSnapshot(look, (e) => { if (e && e.code === 'unavailable' && ++tries < 4) setTimeout(() => { if (doc) listen(); }, 30000 * tries); else { doc = null; C.on = false; } }); } catch (e) { doc = null; } };
  C.start = async function () {
    try {
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return;
      doc = db.doc('data/users/' + id + '/save'); listen();
      /* чужой улов берём в спокойную минуту: на заставке сразу, на пирсе — когда игрок ничего не делает */
      setInterval(() => { if (!theirs) return; quiet = calm() ? quiet + 1 : 0; if (quiet > (G.mode === 'title' ? 0 : 5)) settle(); }, 500);
    } catch (e) { doc = null; }
  };
})();
