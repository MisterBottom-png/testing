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
    flags: {}, recent: [], tales: [], stars: 0, best: { depth: 0, kg: 0, kgN: '', price: 0 }, seen: Date.now(), purse: 0, mute: 0, tut: 0, id: 1
  });
  LC.fresh = fresh;
  let st = LC.st = fresh();

  /* ------------------------------------------------------------------ */
  /* Сохранение                                                           */
  /* ------------------------------------------------------------------ */
  const mend = (o) => { const f = fresh(); if (!o || typeof o !== 'object' || o.v !== 1) return null; for (const k in f) { if (o[k] == null || typeof o[k] !== typeof f[k] || Array.isArray(o[k]) !== Array.isArray(f[k])) o[k] = f[k]; } for (const k in f.up) { let n = Math.max(0, Math.floor(+o.up[k] || 0)); while (n > 0 && !LC.gearStep(k, n)) n = n > 99 ? 99 : n - 1; o.up[k] = n; } const ok = (r) => r && LC.species[r.sp] && isFinite(r.seed); o.bucket = o.bucket.filter(ok); o.tank = o.tank.filter(ok); o.friends = o.friends.filter((f2) => f2 && ok(f2.rec)); for (const k in o.album) if (!LC.species[k]) delete o.album[k]; o.money = Math.max(0, +o.money || 0); o.soul = Math.max(0, +o.soul || 0); if (!LC.BAITS[o.bait]) o.bait = 'cookie'; if (!LC.CHARMS[o.charm]) o.charm = ''; return o; };
  let timer = 0, blocked = false;
  LC.save = function (now) { if (LC.cloud) LC.cloud.touch(); if (blocked) return; const go = () => { timer = 0; st.seen = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { blocked = true; } }; if (now) { clearTimeout(timer); go(); } else if (!timer) timer = setTimeout(go, 400); };
  LC.load = function () { let o = null; try { o = mend(JSON.parse(localStorage.getItem(KEY))); } catch (e) { o = null; } if (o) st = LC.st = o; return !!o; };
  LC.use = (o) => { const q = mend(o); if (q) st = LC.st = q; return !!q; };
  LC.wipe = function () { st = LC.st = fresh(); LC.save(true); };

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
      if (weather === 'shoal' && s.school) w *= 2.3;
      if (visible.includes(id)) w *= .08;
      // Последние четыре улова остаются возможными, но уступают новичкам.
      const last = st.recent.indexOf(id);
      if (last >= 0) w *= [.08, .27, .49, .72][last] || 1;
      L.push([id, w]);
    }
    const sp = R.weighted(L); let v = ''; const p = (weather === 'odd' ? .19 : .055) * (LC.has('beacon') ? 1.9 : 1) * (LC.charmOn('palm') ? 1.7 : 1) * (z === 5 ? 2.2 + Math.min(4, dep / 15000) : 1) * (st.caught < 4 ? 0 : 1);
    if (R.chance(p)) { const V = []; for (const k in LC.variants) { const q = LC.variants[k]; if (q.human && (ODD[sp] || LC.species[sp].odd)) continue; if (sp === 'gold' && k === 'gold') continue; if (sp === 'plankton' && k === 'blank') continue; V.push([k, q.w]); } v = R.weighted(V); }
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
    st.recent = [r.sp, ...st.recent].slice(0, 4);
    const q = a || (st.album[r.sp] = { n: 0, kg: 0, v: {}, rel: 0, sold: 0, seed: r.seed, day: st.day }); q.n++; if (r.kg > q.kg) { if (a) out.rec = true; q.kg = r.kg; q.kgSeed = r.seed; } if (r.v && !q.v[r.v]) { q.v[r.v] = r.seed || 1; out.variant = r.v; }
    if (r.kg > st.best.kg) { st.best.kg = r.kg; st.best.kgN = LC.kindOf(r); } if (p > st.best.price) st.best.price = p;
    if (out.isNew) out.bonus = Math.round(LC.species[r.sp].price * 1.2 + 3); if (out.variant) out.bonus += Math.round(LC.species[r.sp].price * .8); LC.save(); return out;
  };

  /* ------------------------------------------------------------------ */
  /* Отпустить. Он запомнит                                               */
  /* ------------------------------------------------------------------ */
  LC.soulFor = (r) => Math.round(([1, 2, 3, 5, 8][LC.species[r.sp].rar] + (r.v ? 1 : 0) + (r.z === 5 ? 2 : 0)) * (LC.charmOn('button') ? 1.5 : 1));
  /* rough 0..1 — насколько грубо тащили */
  LC.release = function (r, rough) {
    const n = LC.soulFor(r); st.released++; const a = st.album[r.sp]; if (a) a.rel = (a.rel || 0) + 1; st.friends = st.friends.filter((f) => f.rec.id !== r.id);
    const times = (r.mem ? r.mem.n : 0) + 1, bad = LC.rnd.chance(clamp(.12 + .5 * (rough || 0) + .14 * (times - 1), 0, .85) * (LC.has('mat') ? .5 : 1)); r.mem = { n: times, day: st.day }; LC.nameOf(r);
    st.friends.push({ rec: r, kind: bad ? 'bad' : 'good', day: st.day, at: st.casts, rough: rough > .5 ? 1 : 0 }); if (st.friends.length > 60) st.friends.shift(); LC.soul(n); return { soul: n, bad };
  };
  /* кто-нибудь из отпущенных, кто успел соскучиться */
  LC.pickFriend = function (kind) { const L = st.friends.filter((f) => st.casts - f.at >= 2 && (!kind || f.kind === kind)); return L.length ? LC.rnd.pick(L) : null; };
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
  LC.fits = (o, r) => (o.sp ? r.sp === o.sp : o.v ? r.v === o.v : o.kg ? r.kg >= o.kg && LC.species[r.sp].zone >= Math.min(o.z, 9) : false);
  LC.orderMatch = (o) => { const L = st.bucket.filter((r) => LC.fits(o, r)).sort((a, b) => LC.price(a) - LC.price(b)); return L[0] || null; };
  LC.giveOrder = function (o) { const r = LC.orderMatch(o); if (!r) return null; st.bucket.splice(st.bucket.indexOf(r), 1); o.done = 1; st.orders = st.orders.filter((x) => x !== o); st.sold++; LC.money(o.pay, 'order'); LC.save(); return r; };

  /* ------------------------------------------------------------------ */
  /* Время: день из десяти забросов                                       */
  /* ------------------------------------------------------------------ */
  const HOURS = ['morning', 'morning', 'day', 'day', 'day', 'evening', 'evening', 'night', 'night', 'night'];
  LC.hourName = () => HOURS[st.hour % 10];
  LC.hourTitle = () => ({ morning: 'утро', day: 'день', evening: 'вечер', night: 'ночь', fog: 'туман' }[LC.hourName()]);
  LC.tuesday = () => st.flags.tue === st.day;
  LC.dayName = () => (LC.tuesday() ? T.tue : T.days[(st.day - 1) % T.days.length]);
  /* Три заброса на прогноз. Первая смена погоды после знакомства с пирсом. */
  LC.forecast = (casts = st.casts) => casts < 2 ? '' : ['rain', 'mail', 'shoal', 'odd'][Math.floor((casts - 2) / 3) % 4];
  LC.nextHour = function () { const a = LC.hourName(); st.hour++; let nd = false; if (st.hour >= 10) { st.hour = 0; st.day++; nd = true; if (st.stars > 0) st.stars--; LC.fillOrders(); } LC.save(); return { from: a, to: LC.hourName(), newDay: nd }; };

  /* ------------------------------------------------------------------ */
  /* Аквариум: гости ходят и платят                                       */
  /* ------------------------------------------------------------------ */
  LC.tankRate = () => st.tank.reduce((s, r) => s + LC.price(r), 0) * .005;       /* чешуи в минуту */
  LC.tankTick = function (min) { const a = LC.tankRate() * min; st.purse = Math.min(st.purse + a, LC.tankRate() * 240 + 5); };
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
