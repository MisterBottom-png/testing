/* Память игры: деньги, совесть, прокачка, кого поймал, кого отпустил, кто обиделся. */
(function () {
  'use strict';
  const LC = window.LC, KEY = 'lovis-chelovek-v1';
  const { clamp, lerp, Rng } = LC;
  const T = LC.TXT;

  const fresh = () => ({
    v: 1, money: 0, soul: 0, day: 1, hour: 0, casts: 0, caught: 0, released: 0, sold: 0, snaps: 0,
    bait: 'cookie', baits: { cookie: 1 }, up: { rod: 0, reel: 0, line: 0, hook: 0, sink: 0, lamp: 0, bucket: 0, tank: 0 },
    decor: {}, charm: '', charms: {}, bucket: [], tank: [], album: {}, friends: [], notes: [], calls: [], orders: [], orderN: 0,
    flags: {}, recent: [], tales: [], heard: [], finds: [], awards: [], stars: 0, best: { depth: 0, kg: 0, kgN: '', price: 0 }, seen: Date.now(), purse: 0, mute: 0, tut: 0, id: 1
  });
  LC.fresh = fresh;
  let st = LC.st = fresh();

  /* ------------------------------------------------------------------ */
  /* Сохранение                                                           */
  /* ------------------------------------------------------------------ */
  const own = (map, key) => typeof key === 'string' && Object.prototype.hasOwnProperty.call(map, key);
  const object = (q) => q && typeof q === 'object' && !Array.isArray(q);
  const count = (n) => Number.isSafeInteger(n) && n >= 0;
  const person = (r) => object(r) && own(LC.species, r.sp) && count(r.seed) &&
    (!r.v || own(LC.variants, r.v)) && (r.name == null || typeof r.name === 'string') &&
    (r.ate == null || count(r.ate)) && (r.dep == null || Number.isFinite(r.dep));

  /* Знакомая версия дополняется, незнакомая остаётся на диске нетронутой.
     Из файла не принимаем улов, из которого пришлось бы выбросить людей. */
  function mend(o, strict = false) {
    if (!object(o) || o.v !== 1) return null;
    const f = fresh();
    if (strict && (!object(o.up) || !object(o.album) || !Array.isArray(o.bucket) || !Array.isArray(o.tank) ||
        !count(o.day) || !o.day || !count(o.caught) || !count(o.casts) || !count(o.money))) return null;
    for (const k in f) {
      if (o[k] == null || typeof o[k] !== typeof f[k] || Array.isArray(o[k]) !== Array.isArray(f[k]) ||
          (typeof f[k] === 'number' && (!Number.isFinite(o[k]) || o[k] < 0))) {
        if (strict && o[k] != null) return null;
        o[k] = f[k];
      }
    }
    o.day = Math.max(1, Math.floor(o.day)); o.hour = Math.floor(o.hour) % 10;
    for (const k in f.best) if (typeof o.best[k] !== typeof f.best[k]) o.best[k] = f.best[k];
    for (const k in f.up) {
      if (strict && o.up[k] != null && !count(o.up[k])) return null;
      let n = count(o.up[k]) ? o.up[k] : 0;
      const step = LC.gearStep(k, n);
      if (!step || !Number.isFinite(step.cost)) {
        if (strict) return null;
        n = LC.GEAR[k].steps.length - 1;
      }
      o.up[k] = n;
    }
    if (!own(LC.BAITS, o.bait)) o.bait = 'cookie';
    if (!own(LC.CHARMS, o.charm)) o.charm = '';
    o.baits.cookie = 1;
    for (const k in o.album) {
      const a = o.album[k];
      if (!own(LC.species, k) || !object(a)) {
        if (strict) return null;
        delete o.album[k]; continue;
      }
      if (!object(a.v)) a.v = {};
      if (!count(a.seed)) a.seed = 7;
      if (!count(a.n)) a.n = 1;
      if (!Number.isFinite(a.kg)) a.kg = 0;
    }
    let lost = false;
    const checked = (items, ok) => {
      const valid = Array.isArray(items) ? items.filter(ok) : [];
      if (!Array.isArray(items) || items.length !== valid.length) lost = true;
      return valid;
    };
    o.bucket = checked(o.bucket, person);
    o.tank = checked(o.tank, person);
    o.friends = checked(o.friends, (f) => f && person(f.rec));
    if (o.flags.gone != null) o.flags.gone = checked(o.flags.gone, person);
    // Закрытие страницы на карточке улова не должно ни съесть человека,
    // ни второй раз выдать премию за запись в альбоме.
    if (o.onHook != null) {
      const t = o.onHook;
      if (!object(t) || !person(t.rec) || !o.album[t.rec.sp] ||
          !Number.isFinite(t.rough) || t.rough < 0 || t.rough > 1 ||
          [...o.bucket, ...o.tank].some((r) => r.id === t.rec.id && r.sp === t.rec.sp && r.seed === t.rec.seed)) {
        lost = true;
        delete o.onHook;
      }
    }
    // Ранние попутчики из косяка сохранялись без номера, размера и глубины.
    const all = [...o.bucket, ...o.tank, ...o.friends.map((f) => f.rec), ...(o.flags.gone || [])];
    if (o.onHook) all.push(o.onHook.rec);
    o.id = count(o.id) && o.id ? o.id : 1;
    for (const r of all) if (count(r.id)) o.id = Math.max(o.id, r.id + 1);
    for (const r of all) {
      if (!count(r.id) || !r.id) r.id = o.id++;
      if (!Number.isFinite(r.k) || r.k <= 0) r.k = 1;
      if (!count(r.z) || r.z > 5) r.z = LC.species[r.sp].zone;
      if (!Number.isFinite(r.kg)) r.kg = LC.species[r.sp].kg[0];
    }
    // В старой игре повторно пойманный мог ещё числиться на свободе.
    const identity = (r) => r.id + ':' + r.sp + ':' + r.seed;
    const home = new Set([...o.bucket, ...o.tank].map(identity));
    if (o.onHook) home.add(identity(o.onHook.rec));
    o.friends = o.friends.filter((f) => !home.has(identity(f.rec)));
    o.orders = checked(o.orders, (q) => object(q) && count(q.till) && count(q.pay) &&
      (q.text == null || typeof q.text === 'string') && (q.z == null || (count(q.z) && q.z < 5)) &&
      (q.sp ? own(LC.species, q.sp) : q.v ? own(LC.variants, q.v) : count(q.kg)));
    o.notes = checked(o.notes, (n) => count(n) && n < T.notes.length);
    o.calls = checked(o.calls, (n) => count(n) && n < T.calls.length);
    o.tales = checked(o.tales, (t) => object(t) && typeof t.id === 'string' && (t.choice === 0 || t.choice === 1) &&
      count(t.day) && t.day > 0 && Array.isArray(t.cast) && t.cast.length >= 1 && t.cast.length <= 2 && t.cast.every(person));
    for (const k of ['heard', 'finds', 'awards']) o[k] = Array.from(new Set(checked(o[k], (x) => typeof x === 'string')));
    o.recent = checked(o.recent, (id) => own(LC.species, id)).slice(0, 4);
    return strict && lost ? null : o;
  }

  let timer = 0;
  LC.saveProblem = '';
  LC.save = function (now) {
    if (LC.saveProblem === 'version') return;
    if (LC.cloud) LC.cloud.touch();
    const go = () => {
      timer = 0; st.seen = Date.now();
      try { localStorage.setItem(KEY, JSON.stringify(st)); LC.saveProblem = ''; }
      catch (_) { LC.saveProblem = 'storage'; }
    };
    if (now) { clearTimeout(timer); go(); }
    else if (!timer) timer = setTimeout(go, 400);
  };
  LC.load = function () {
    clearTimeout(timer); timer = 0;
    let raw;
    try {
      raw = localStorage.getItem(KEY);
      if (raw === null) { LC.saveProblem = ''; return false; }
      if (LC.use(JSON.parse(raw))) { LC.saveProblem = ''; return true; }
    } catch (_) { /* закрытое хранилище или повреждённая запись */ }
    LC.saveProblem = raw === undefined ? 'storage' : 'version';
    return false;
  };
  LC.use = (o) => {
    const q = mend(o);
    if (q) { st = LC.st = q; LC.expedition = null; }
    return !!q;
  };
  LC.wipe = function () { st = LC.st = fresh(); LC.expedition = null; LC.save(true); };
  LC.readSave = (raw) => {
    try {
      const parsed = JSON.parse(raw, (k, v) => {
        if (k === '__proto__' || k === 'constructor' || k === 'prototype' || k === 'toString' || k === 'valueOf' ||
            (typeof v === 'number' && !Number.isFinite(v))) throw new Error();
        return v;
      });
      return mend(parsed, true);
    } catch (_) { return null; }
  };
  LC.saveKey = KEY;

  /* ------------------------------------------------------------------ */
  /* Что даёт купленное                                                   */
  /* ------------------------------------------------------------------ */
  LC.val = (id) => LC.gearStep(id, st.up[id]).val;
  LC.has = (id) => !!st.decor[id];
  LC.charmOn = (id) => st.charm === id;
  LC.maxDepth = () => (st.flags.passed ? 1e9 : LC.val('line'));   /* за люком дна нет */
  LC.maxZone = () => (st.flags.passed ? 5 : Math.min(4, st.up.line));
  const ZK = [1, 1.7, 2.7, 4.2, 6.3, 8.6];
  /* с какой силой тянет человек */
  LC.pullOf = (r) => { const s = LC.species[r.sp], z = r.z === undefined ? s.zone : r.z, v = r.v && LC.variants[r.v]; return s.pull * ZK[z] * (v && v.pull || 1) * (1 + .09 * (r.ate || 0)) * (z === 5 ? 1 + (r.dep || 700) / 9000 : 1); };
  LC.zoneK = ZK;

  /* ------------------------------------------------------------------ */
  /* Люди: кто приплыл и сколько стоит                                    */
  /* ------------------------------------------------------------------ */
  const ODD = { queue: 1, meeting: 1, face: 1, hand: 1, closet: 1, nobody: 1, phone: 1, cosmonaut: 1 };
  LC.canVary = (sp, v) => {
    const s = LC.species[sp], q = LC.variants[v];
    return !!s && !!q && !s.legend && !(q.human && (ODD[sp] || s.odd)) &&
      !(sp === 'gold' && v === 'gold') && !(sp === 'plankton' && v === 'blank');
  };
  LC.mkRec = function (sp, seed, v, z) {
    const s = LC.species[sp], r = new Rng((seed ^ 0x9e3779b9) >>> 0), q = r.next(); let kg = lerp(s.kg[0], s.kg[1], q);
    if (v === 'small') kg *= .28; if (v === 'huge') kg *= 2.3; if (v === 'clear') kg *= .1; if (v === 'gold') kg *= 3;
    return { id: st.id++, sp, seed: seed >>> 0, v: v || '', kg: kg < 10 ? Math.round(kg * 10) / 10 : Math.round(kg), k: Math.round(lerp(.94, 1.1, q) * 100) / 100, z: z === undefined ? Math.min(s.zone, 5) : z };
  };
  LC.price = function (r) {
    const s = LC.species[r.sp], v = r.v && LC.variants[r.v], q = s.kg[1] > s.kg[0] ? clamp((r.k - .94) / .16, 0, 1) : .5;
    return Math.max(1, Math.round(s.price * (.84 + .36 * q) * (v ? v.mul : 1) * (1 + .3 * (r.ate || 0)) * (r.z === 5 ? 1.8 + (r.dep || 700) / 1500 : 1)));
  };
  LC.sellK = () => (LC.has('gnome') ? 1.1 : 1) * (LC.charmOn('tooth') ? 1.15 : 1) * (st.stars > 0 ? .9 : 1) * (LC.tuesday() ? 2 : 1);
  LC.sellPrice = (r) => Math.max(1, Math.round(LC.price(r) * LC.sellK()));
  LC.nameOf = (r) => r.name || (r.name = LC.personName(r));
  LC.kindOf = (r) => { const t = T.sp[r.sp], v = r.v && LC.variants[r.v]; return (v ? (r.v === 'neck' ? 'Длинношеий вид: ' : (t.g === 'f' || t.g === 'q' || t.g === 'h' ? v.f : t.g === 'w' ? v.name.replace(/ый$|ий$/, 'ое') : v.name) + ' ') : '') + (v ? t.n.charAt(0).toLowerCase() + t.n.slice(1) : t.n); };

  const RW = [10, 4.6, 3.3, 1.25, .22];
  LC.roll = function (z, visible = [], weather = '') {
    const R = LC.rnd, dep = z === 5 ? LC.under.depthOf(LC.under.hook.position.y) : 0, night = LC.hourName() === 'night', gar = LC.has('garland') ? 1.6 : 1;
    if (st.casts <= 1 && !st.caught) return LC.mkRec(R.pick(['babushka', 'plankton', 'dachnik', 'babushka']), LC.newSeed(), '', 0);
    let zone = z; if (z > 0 && z < 5 && R.chance(.09)) zone = z - 1;
    const L = [];
    for (const id of LC.speciesIds) {
      const s = LC.species[id];
      if (s.legend) continue;
      if (id === 'gold') {
        if (st.caught >= 8 && !visible.includes(id)) L.push([id, .05 * gar]);
        continue;
      }
      if (z === 5 ? s.zone < 1 : s.zone !== zone) continue;
      let w = z === 5 ? 1 + s.zone * .5 : RW[s.rar];
      if (s.rar > 1) w *= gar;
      if (s.night) w *= night ? 3 : .12;
      if (!st.album[id]) w *= 1.65;
      if (s.bait.includes(st.bait)) w *= 2.45;
      if (st.orders.some((o) => o.sp === id && !LC.orderMatch(o))) w *= 2;
      if (weather === 'mail' && (id === 'post' || id === 'courier')) w *= 3;
      if (weather === 'shoal' && (s.school || s.v >= 1.15)) w *= 2.3;
      if (visible.includes(id)) w *= .08;
      // Последние четыре улова остаются возможными, но уступают новичкам.
      const last = st.recent.indexOf(id);
      if (last >= 0) w *= [.08, .27, .49, .72][last] || 1;
      L.push([id, w]);
    }
    const sp = R.weighted(L); let v = ''; const p = (weather === 'odd' ? .19 : .055) * (LC.has('beacon') ? 1.9 : 1) * (LC.charmOn('palm') ? 1.7 : 1) * (z === 5 ? 2.2 + Math.min(4, dep / 15000) : 1) * (st.caught < 4 ? 0 : 1);
    if (R.chance(p)) { const V = []; for (const k in LC.variants) { const q = LC.variants[k]; if (!LC.canVary(sp, k)) continue; V.push([k, q.w]); } v = R.weighted(V); }
    const r = LC.mkRec(sp, LC.newSeed(), v, z === 5 ? 5 : LC.species[sp].zone === 0 && sp === 'gold' ? Math.min(4, z) : LC.species[sp].zone); if (z === 5) r.dep = Math.round(dep); return r;
  };

  /* ------------------------------------------------------------------ */
  /* Деньги и совесть                                                     */
  /* ------------------------------------------------------------------ */
  LC.money = (n, why) => { if (!isFinite(n)) n = 0; st.money = Math.max(0, Math.round(st.money + n)); LC.emit('money', n, why); LC.save(); };
  LC.soul = (n) => { st.soul = Math.max(0, Math.round((st.soul + n) * 10) / 10); LC.emit('soul', n); LC.save(); };

  /* запись в альбом; возвращает, что в ней нового */
  LC.toAlbum = function (r) {
    const a = st.album[r.sp], out = { isNew: !a, rec: false, bonus: 0, variant: '' }, p = LC.price(r); st.caught++;
    // Повторный улов забирает знакомого из моря, даже если его решат поселить дома.
    st.friends = st.friends.filter((f) => f.rec.id !== r.id || f.rec.seed !== r.seed || f.rec.sp !== r.sp);
    st.recent = [r.sp, ...st.recent].slice(0, 4);
    const q = a || (st.album[r.sp] = { n: 0, kg: 0, v: {}, rel: 0, sold: 0, seed: r.seed, day: st.day }); q.n++; if (r.kg > q.kg) { if (a) out.rec = true; q.kg = r.kg; q.kgSeed = r.seed; } if (r.v && !q.v[r.v]) { q.v[r.v] = r.seed || 1; out.variant = r.v; }
    if (r.kg > st.best.kg) { st.best.kg = r.kg; st.best.kgN = LC.kindOf(r); } if (p > st.best.price) st.best.price = p;
    if (out.isNew) out.bonus = Math.round(LC.species[r.sp].price * 1.2 + 3); if (out.variant) out.bonus += Math.round(LC.species[r.sp].price * .8); LC.save(); return out;
  };

  /* ------------------------------------------------------------------ */
  /* Отпустить. Он запомнит                                               */
  /* ------------------------------------------------------------------ */
  LC.soulFor = (r) => Math.round(([1, 2, 3, 5, 8][LC.species[r.sp].rar] + (r.v ? 1 : 0) + (r.z === 5 ? 2 : 0)) * (LC.charmOn('button') ? 1.5 : 1));
  // Подводная касса возмещает часть цены каждого трёхместного рейса.
  // Считаем по цене самих людей. Тех, кто исполняет желания или приходит
  // по вызову, касса обслуживать отказывается.
  LC.returnFee = (r) => {
    const s = LC.species[r.sp];
    return s.legend || s.wish ? 0 : Math.max(1, Math.round(LC.price(r) * .4));
  };
  function fare(r) {
    const n = LC.returnFee(r);
    if (!n) return 0;
    const f = st.flags;
    f.passengers = ((f.passengers | 0) + 1) % 3;
    f.fares = (f.fares | 0) + n;
    if (f.passengers) return 0;
    const total = f.fares;
    f.fares = 0;
    f.trips = (f.trips | 0) + 1;
    LC.money(total, 'fare');
    return total;
  }
  /* rough 0..1 — насколько грубо тащили */
  LC.release = function (r, rough) {
    const n = LC.soulFor(r); st.released++; const a = st.album[r.sp]; if (a) a.rel = (a.rel || 0) + 1; st.friends = st.friends.filter((f) => f.rec.id !== r.id);
    const times = (r.mem ? r.mem.n : 0) + 1, bad = LC.rnd.chance(clamp(.12 + .5 * (rough || 0) + .14 * (times - 1), 0, .85) * (LC.has('mat') ? .5 : 1)); r.mem = { n: times, day: st.day }; LC.nameOf(r);
    st.friends.push({ rec: r, kind: bad ? 'bad' : 'good', day: st.day, at: st.casts, rough: rough > .5 ? 1 : 0 }); if (st.friends.length > 60) st.friends.shift(); LC.soul(n); return { soul: n, bad, fare: fare(r) };
  };
  /* кто-нибудь из отпущенных, кто успел соскучиться */
  LC.pickFriend = function (kind, diving = false) { const L = st.friends.filter((f) => st.casts - f.at >= 2 && (!diving || !LC.species[f.rec.sp].legend) && (!kind || f.kind === kind)); return L.length ? LC.rnd.pick(L) : null; };
  LC.dropFriend = (f) => { const i = st.friends.indexOf(f); if (i >= 0) st.friends.splice(i, 1); LC.save(); };
  /* подарок по силам: деньги, записка, наживка, знакомый */
  LC.giftFor = function (f) {
    const R = LC.rnd, z = f.rec.z || 0, L = [['money', 5], ['soul', 1.2]]; if (LC.nextNote(Math.max(z, 1)) >= 0) L.push(['note', 3]); if (st.bucket.length < LC.val('bucket')) L.push(['person', 1.6]); const b = LC.baitOrder.filter((i) => !st.baits[i] && i !== 'hope' && LC.BAITS[i].cost <= Math.max(60, LC.price(f.rec) * 6)); if (b.length) L.push(['bait', 1.6]);
    const k = R.weighted(L), g = { kind: k }; if (k === 'money') g.n = Math.round(LC.price(f.rec) * R.range(1.1, 2.3) + 4); if (k === 'soul') g.n = 2; if (k === 'note') g.i = LC.nextNote(Math.max(z, 1)); if (k === 'bait') g.id = b[0]; if (k === 'person') { g.rec = LC.roll(Math.min(4, z)); g.rec.name = LC.personName(g.rec); } return g;
  };
  LC.takeGift = function (g) { if (g.kind === 'money') LC.money(g.n, 'gift'); if (g.kind === 'soul') LC.soul(g.n); if (g.kind === 'note') LC.findNote(g.i); if (g.kind === 'bait') { st.baits[g.id] = 1; } if (g.kind === 'person') { LC.toAlbum(g.rec); st.bucket.push(g.rec); } LC.save(); };

  /* записки из бутылок */
  LC.nextNote = (zone) => { for (let i = 0; i < T.notes.length; i++) if (!st.notes.includes(i) && T.noteZone[i] <= zone) return i; return -1; };
  LC.findNote = (i) => { if (i >= 0 && !st.notes.includes(i)) { st.notes.push(i); LC.emit('note', i); LC.save(); } };

  /* ------------------------------------------------------------------ */
  /* Ларёк                                                                */
  /* ------------------------------------------------------------------ */
  LC.sell = function (list) {
    let sum = 0, known = 0; for (const r of list) { const i = st.bucket.indexOf(r); if (i < 0) continue; sum += LC.sellPrice(r); st.bucket.splice(i, 1); st.sold++; const a = st.album[r.sp]; if (a) a.sold = (a.sold || 0) + 1; if (r.mem) { known++; } }
    if (sum) LC.money(sum, 'sell'); if (known) LC.soul(-known); LC.save(); return { sum, known };
  };
  LC.canGear = (id) => { const s = LC.gearStep(id, st.up[id] + 1); return s && st.money >= s.cost ? s : null; };
  LC.buyGear = function (id) { const s = LC.canGear(id); if (!s) return null; LC.money(-s.cost, 'buy'); st.up[id]++; LC.save(); return s; };
  LC.buyBait = function (id) { const b = LC.BAITS[id]; if (st.baits[id]) return false; if (b.soul) { if (st.soul < b.soul) return false; LC.soul(-b.soul); } else { if (st.money < b.cost) return false; LC.money(-b.cost, 'buy'); } st.baits[id] = 1; st.bait = id; LC.save(); return true; };
  LC.buyDecor = function (id) { const b = LC.DECOR[id]; if (st.decor[id] || st.money < b.cost) return false; LC.money(-b.cost, 'buy'); st.decor[id] = 1; LC.save(); return true; };
  LC.buyCharm = function (id) { const b = LC.CHARMS[id]; if (st.charms[id] || st.soul < b.soul) return false; LC.soul(-b.soul); st.charms[id] = 1; st.charm = id; LC.save(); return true; };
  LC.KEYCOST = 30;
  LC.buyKey = function () { if (st.flags.key || st.soul < LC.KEYCOST) return false; LC.soul(-LC.KEYCOST); st.flags.key = 1; LC.save(); return true; };
  /* сколько всего можно купить прямо сейчас: для точки на кнопке ларька */
  LC.canBuy = () => LC.GEAR.order.some((id) => LC.canGear(id)) || LC.baitOrder.some((id) => !st.baits[id] && !LC.BAITS[id].soul && LC.BAITS[id].cost <= st.money) || LC.decorOrder.some((id) => !st.decor[id] && LC.DECOR[id].cost <= st.money);

  /* ------------------------------------------------------------------ */
  /* Заказы: без конца                                                    */
  /* ------------------------------------------------------------------ */
  LC.newOrder = function () {
    const R = LC.rnd, mz = Math.min(4, LC.maxZone()), z = mz ? R.weighted([[mz, 5], [mz - 1, 3], [Math.max(0, mz - 2), 1]]) : 0, busy = st.orders.map((o) => o.sp), L = LC.speciesIds.filter((i) => LC.species[i].zone === z && !LC.species[i].legend && i !== 'gold' && i !== 'you' && !busy.includes(i)); const o = { id: ++st.orderN, who: R.pick(T.orderWho), till: st.day + 3 + R.int(0, 2) }, q = R.next();
    if (q < .12 && st.caught > 12) { o.v = R.pick(Object.keys(LC.variants)); o.pay = Math.round(R.range(3.4, 4.6) * avgPrice(z) * LC.variants[o.v].mul * .7); o.text = T.orderVar[o.v]; o.z = z; } else if (q < .28) { const kg = [90, 120, 200, 110, 100][z]; o.kg = kg; o.pay = Math.round(avgPrice(z) * R.range(2.2, 3)); o.text = T.fmt(T.orderKg, { n: kg }); o.z = z; } else { const sp = R.pick(L.length ? L : LC.speciesIds.slice(0, 6)); o.sp = sp; o.pay = Math.round(LC.species[sp].price * R.range(2.1, 3.1)); o.text = T.order[sp]; }
    return o;
  };
  const avgPrice = (z) => [11, 34, 135, 480, 1700][z];
  LC.fillOrders = function () { st.orders = st.orders.filter((o) => o.till >= st.day && !o.done); if (st.sold < 2) return; const n = st.caught < 8 ? 1 : st.caught < 20 ? 2 : 3; while (st.orders.length < n) st.orders.push(LC.newOrder()); LC.save(); };
  LC.fits = (o, r) => {
    if (o.sp) return r.sp === o.sp;
    if (LC.species[r.sp].legend || LC.species[r.sp].wish) return false;
    if (o.v) return r.v === o.v;
    return !!o.kg && r.kg >= o.kg && LC.species[r.sp].zone >= (o.z || 0);
  };
  LC.orderMatch = (o) => { const L = st.bucket.filter((r) => LC.fits(o, r)).sort((a, b) => LC.price(a) - LC.price(b)); return L[0] || null; };
  LC.giveOrder = function (o) { const r = LC.orderMatch(o); if (!r) return null; st.bucket.splice(st.bucket.indexOf(r), 1); o.done = 1; st.orders = st.orders.filter((x) => x !== o); st.sold++; if (st.album[r.sp]) st.album[r.sp].sold++; LC.money(o.pay, 'order'); LC.save(); return r; };

  /* ------------------------------------------------------------------ */
  /* Время: день из десяти забросов                                       */
  /* ------------------------------------------------------------------ */
  const HOURS = ['morning', 'morning', 'day', 'day', 'day', 'evening', 'evening', 'night', 'night', 'night'];
  LC.hourName = () => HOURS[st.hour % 10];
  LC.hourTitle = () => ({ morning: 'утро', day: 'день', evening: 'вечер', night: 'ночь', fog: 'туман' }[LC.hourName()]);
  // Старая неделя из шести дней продолжается до разгадки. Желание Золотого
  // действует ровно сутки и не передвигает остальные дни в календаре.
  const dayIndex = () => st.flags.calendar && st.day >= st.flags.calendar ? (st.day - st.flags.calendar) % 7 : -1;
  LC.tuesday = () => st.flags.tue === st.day || dayIndex() === 0;
  LC.dayName = () => LC.tuesday() ? T.tue : T.days[dayIndex() > 0 ? dayIndex() % 6 : (st.day - 1) % 6];
  /* Три заброса на прогноз. Первая смена погоды после знакомства с пирсом. */
  LC.forecast = (casts = st.casts) => casts < 2 ? '' : ['rain', 'mail', 'shoal', 'odd', ''][Math.floor((casts - 2) / 3) % 5];
  LC.nextHour = function () { const a = LC.hourName(); st.hour++; let nd = false; if (st.hour >= 10) { st.hour = 0; st.day++; nd = true; if (st.stars > 0) st.stars--; LC.fillOrders(); } LC.save(); return { from: a, to: LC.hourName(), newDay: nd }; };

  /* ------------------------------------------------------------------ */
  /* Аквариум: гости ходят и платят                                       */
  /* ------------------------------------------------------------------ */
  LC.tankRate = () => st.tank.reduce((s, r) => s + LC.price(r), 0) * .005;       /* чешуи в минуту */
  LC.tankTick = function (min) {
    const rate = LC.tankRate();
    // Лимит относится к новым чаевым. Съехавший жилец оставляет уже заработанное.
    st.purse = Math.max(st.purse, Math.min(st.purse + rate * min, rate * 240 + 5));
  };
  LC.takePurse = function () { const n = Math.floor(st.purse); if (n > 0) { st.purse -= n; LC.money(n, 'tank'); } return n; };
  /* что было, пока игрок спал */
  LC.away = function () {
    const min = clamp((Date.now() - (st.seen || Date.now())) / 60000, 0, 60 * 24 * 7), out = { min, purse: 0, gena: 0 }; if (min < 1) return out; LC.tankTick(Math.min(min, 240)); out.purse = Math.floor(st.purse);
    if (st.decor.gena2 && min > 15) { const n = Math.min(6, Math.floor(min / 20) + 1, LC.val('bucket') - st.bucket.length); for (let i = 0; i < n; i++) { const r = LC.roll(Math.max(0, Math.min(4, LC.maxZone()) - 1)); LC.nameOf(r); LC.toAlbum(r); st.bucket.push(r); out.gena++; } }
    LC.save(); return out;
  };
  LC.toTank = function (r) { if (st.tank.length >= LC.val('tank')) return false; const i = st.bucket.indexOf(r); if (i >= 0) st.bucket.splice(i, 1); LC.nameOf(r); st.tank.push(r); LC.save(); return true; };
  LC.fromTank = (r) => { const i = st.tank.indexOf(r); if (i >= 0) st.tank.splice(i, 1); delete r.in; LC.save(); };
  LC.toBucket = function (r) { if (st.bucket.length >= LC.val('bucket')) return false; LC.nameOf(r); st.bucket.push(r); LC.save(); return true; };
})();
