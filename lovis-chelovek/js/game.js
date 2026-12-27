/* Сама игра: пирс → заброс → под водой → тянем → решаем, что с ним делать. И так без конца. */
(function () {
  'use strict';
  const LC = window.LC, T = LC.TXT, P = LC.post, pier = LC.pier, under = LC.under, room = LC.room, ui = LC.ui, snd = LC.snd;
  const { clamp, lerp, sat, damp, smooth } = LC, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const G = LC.game = { mode: 'load', scene: 'pier', hold: false, nx: 0, ny: 0, keys: {}, run: 0, t: 0 };
  const wait = (s) => new Promise((ok) => LC.after(s, ok)), tw = (d, f, e) => new Promise((ok) => LC.tween(d, f, ok, e)), rr = (a, b) => LC.rnd.range(a, b), pick = (a) => LC.rnd.pick(a), chance = (p) => LC.rnd.chance(p);
  const S = () => LC.st;

  /* ------------------------------------------------------------------ */
  /* Сцены и моргание                                                     */
  /* ------------------------------------------------------------------ */
  const LOOKS = { pier: { fish: .16, wob: 0, vig: .85, focus: .5, band: .3, blur: 1 }, under: { fish: .2, wob: 1, vig: .8, focus: .5, band: .36, blur: .8 }, room: { fish: .13, wob: 0, vig: .85, focus: .55, band: .42, blur: .9 } };
  G.set = function (name) { G.scene = name; Object.assign(P.k, LOOKS[name]); snd.setPlace(name === 'pier' ? (G.mode === 'title' ? 'title' : 'pier') : name); LC.needShadow = true; ui.hush(); };
  G.cam = () => (G.scene === 'pier' ? pier.cam : G.scene === 'under' ? under.cam : room.cam);
  G.world = () => (G.scene === 'pier' ? pier : G.scene === 'under' ? under : room);
  const lids = (shut) => tw(shut ? .2 : .32, (t) => { P.k.lids = shut ? t : 1 - t; }, shut ? LC.ease.in : LC.ease.out);
  const black = (on, d) => tw(d || .25, (t) => { P.k.black = on ? t : 1 - t; });
  const drops = () => { P.k.water = 1; LC.tween(1.7, (t) => { P.k.water = 1 - t; }); };

  G.resize = function (w, h) { G.w = w; G.h = h; const a = w / h; pier.cam.aspect = a; pier.cam.updateProjectionMatrix(); pier.sign.fit(a); under.fit(a); room.cam.aspect = a; if (room.L) room.fit(a); if (G.titleG) layTitle(); };

  /* ------------------------------------------------------------------ */
  /* Заставка: буквы висят на лесках                                      */
  /* ------------------------------------------------------------------ */
  const WORDS = ['ЛОВИСЬ,', 'ЧЕЛОВЕК'], COL = ['#efb52e', '#e0432c', '#2c8f8a', '#7a3f74', '#efb52e', '#e0432c', '#2c8f8a'];
  G.buildTitle = function () {
    const g = G.titleG = new THREE.Group(), LS = LC.S; g.userData.L = [];
    WORDS.forEach((w, row) => [...w].forEach((ch, i) => {
      const sc = new LC.Sculpt(1700 + row * 20 + i, { lump: .03, freq: 3 }), r = .115, pts = LC.text3d(sc, ch, { at: [0, -.5, 0], h: 1, r, color: COL[(i * 3 + row * 2) % COL.length], wob: 1.2, gloss: .25, radial: 11 });
      if (ch !== ',') {
        /* леска привязана к верху буквы: к середине, если там есть пластилин, иначе к двум краям */
        const top = Math.max(...pts.map((p) => p[1])), T = pts.filter((p) => p[1] > top - .17), mid = T.slice().sort((a, b) => Math.abs(a[0]) - Math.abs(b[0]))[0], X = T.map((p) => p[0]), l = T[X.indexOf(Math.min(...X))], q = T[X.indexOf(Math.max(...X))];
        for (const p of Math.abs(mid[0]) < .14 ? [mid] : q[0] - l[0] > .3 ? [l, q] : [mid]) {
          const y = p[1] + r; sc.add(LS.torus(.042, .013, 14, 7), { at: [p[0], y + .022, p[2]], rot: [Math.PI / 2, 0, 0], color: '#c9ccd0', gloss: .8, lump: 0 });
          sc.add(LS.tube([[p[0], y + .058, p[2]], [p[0] * 1.02, 3.4, p[2]], [p[0], 9, p[2]]], .008, { radial: 5, segs: 3 }), { color: '#6b4a52', lump: 0 });
        }
      }
      const m = sc.mesh(LC.mat.live, { cell: .03 }); m.castShadow = false; const o = new THREE.Group(); o.add(m); o.userData = { ch, row, i, ph: i * 1.7 + row * 2.3 }; g.add(o); g.userData.L.push(o);
    })); pier.scene.add(g); layTitle();
  };
  function layTitle() {
    const c = pier.cam, d = 6.4, fov = pier.baseFov() * Math.PI / 360, vh = Math.tan(fov) * d, vw = vh * c.aspect, p = c.aspect < 1, W = Math.min(vw * (p ? 1.72 : 1.2), 7.6), k0 = W / LC.textWidth('ЧЕЛОВЕК', 1), k = Math.min(k0, vh * (p ? .4 : .27) / 6), h = k * 6; G.titleG.userData.h = h;
    WORDS.forEach((w, row) => { const kk = k * (row ? 1 : .86), total = LC.textWidth(w, kk); let x = -total / 2; for (const q of G.titleG.userData.L.filter((o) => o.userData.row === row)) { const cw = LC.textWidth(q.userData.ch, kk); q.scale.setScalar(kk * 6); q.position.set(x + cw / 2, pier.EYE + vh * (p ? .82 : .95) - row * h * 1.24, -5.9); q.userData.y = q.position.y; x += cw + 1.7 * kk; } });
  }
  G.toTitle = function (saved) {
    G.mode = 'title'; G.set('pier'); pier.lookAt({ yaw: 0, pitch: .06 }, 99); pier.look.free = false; G.buildTitle(); ui.title(true, saved, () => { snd.init(); snd.play('tap'); G.begin(); }, () => ui.paper({ title: 'Всё сначала?', text: 'Улов, деньги и все знакомые уплывут.', acts: [['Не надо', 'yellow', 0], ['Начать заново', 'red', 1]] }).then((v) => { if (!v) return; LC.wipe(); G.dress(); ui.sync(); ui.title(true, false, () => { snd.init(); G.begin(); }); }));
    const Q = LC.Q; LC.Q = .85; const p = G.dang = new LC.Person({ sp: pick(['plankton', 'dachnik', 'student', 'courier']), seed: 1 + LC.rnd.int(0, 9999), v: '', k: 1 }); LC.Q = Q; p.k *= .92; p.mesh.scale.setScalar(p.k); p.pivot(p.hook); p.setPose('dangle', .35); pier.scene.add(p.root); p.mesh.castShadow = true;
  };
  G.begin = async function () {
    if (G.mode !== 'title') return; G.mode = 'intro'; ui.title(false); const L = G.titleG.userData.L.slice().sort(() => LC.rnd.next() - .5), p = G.dang;
    snd.person(p.info, 'А куда это?!'); ui.say(() => V3().copy(p.root.position).add(V3(0, .3, 0)), 'А куда это?!', { sec: 1.1 }); p.scare = 1; p.setPose('struggle');
    L.forEach((q, i) => LC.after(.12 + i * .07, () => { const y0 = q.position.y; LC.tween(.62, (t, k) => { q.position.y = y0 - 5.2 * k * k; q.rotation.z += .03; }, () => { q.visible = false; if (i % 3 === 0) { pier.splash.burst(q.position.x, .1, q.position.z, 6, 2.6, .07); snd.play(i % 2 ? 'splish' : 'splash'); } }, (t) => t); }));
    await wait(.7); G.dang = null; const a = p.root.position.clone(); snd.play('whoosh'); await tw(.5, (t, k) => { p.root.position.set(a.x, a.y - 1.6 * k * k, a.z - 1.2 * k); p.root.rotation.z += .06; p.step(LC.time.sm); }, (t) => t); pier.splash.burst(a.x, .1, a.z - 1.2, 16, 3.4, .09); snd.play('splash'); p.dispose(); await wait(.5); pier.scene.remove(G.titleG); G.titleG.userData.L.forEach((q) => q.children[0].geometry.dispose()); G.titleG = null;
    ui.top.hidden = false; G.night = LC.hourName() === 'night'; const w = G.awayInfo; G.toPier(); if (w && w.min > 20 && (w.purse > 0 || w.gena)) { await ui.paper({ title: 'Пока тебя не было', img: w.gena ? 'gena2' : 'home', text: [w.purse > 0 ? T.fmt(T.tank.visit, { n: Math.max(1, Math.round(w.min / 14)), m: LC.num(w.purse) }) : '', w.gena ? 'Второй Геннадий наловил: ' + w.gena + '. Сложил в ведро. Молчит.' : ''].filter(Boolean).join(' ') }); G.refill(); }
    if (!S().tut) { await wait(.6); if (G.mode === 'pier') ui.hint(T.tut.look); await wait(2.4); if (G.mode === 'pier') ui.hint(T.tut.cast); }
  };

  /* одеть пирс по тому, что куплено */
  G.dress = function () { const st = S(); pier.setGear(Object.assign({}, st.up), st.bait, st.charm); pier.setDecor(st.decor); pier.gnomeAt(st.day); pier.day = st.day; pier.makeGena(clamp(.1 + st.day * .045, .12, 1)); pier.setMood(G.moodOf()); pier.placeSun(LC.hourName() !== 'night'); G.refill(); snd.night = LC.hourName() === 'night'; };
  G.moodOf = () => { const h = LC.hourName(); return h === 'morning' && S().day % 5 === 3 ? 'fog' : h; };
  G.refill = () => { pier.fillBucket(S().bucket.slice(-6)); ui.badges(); };
  G.geared = function (id) { const st = S(); pier.setGear(Object.assign({}, st.up), st.bait, st.charm); if (id === 'decor') { pier.setDecor(st.decor); if (st.decor.gnome) pier.gnomeAt(st.day); } if (id === 'rod') G.rodTalk = Math.min(5, st.up.rod); if (id === 'line') G.dig = 1; if (id === 'bucket') G.refill(); if (st.flags.passed && id === 'line') G.dig = 1; };

  /* ------------------------------------------------------------------ */
  /* На пирсе                                                             */
  /* ------------------------------------------------------------------ */
  G.toPier = function () { G.mode = 'pier'; G.run++; if (G.scene !== 'pier') G.set('pier'); pier.look.free = true; if (!pier.look.spot || pier.look.spot === '') pier.lookAt('sea', 4); ui.sync(); ui.dock(true); snd.setPlace('pier'); snd.tension = 0; G.idle = 0; };
  G.open = function (what, tab) {
    if (G.mode !== 'pier' && G.mode !== 'panel') return; G.mode = 'panel'; ui.dock(false); ui.hint(null); ui.act(null); ui.hush(); const wide = G.w > G.h, bye = () => { G.mode = 'pier'; pier.lookAt('sea', 4.5); ui.dock(true); ui.sync(); G.afterPanel(); };
    if (what === 'shop') { const s = pier.SPOT.kiosk; pier.lookAt(wide ? { yaw: s.yaw - .34, pitch: s.pitch, x: s.x, z: s.z, fov: .95 } : { yaw: s.yaw, pitch: s.pitch - .3, x: s.x, z: s.z, fov: 1.02 }, 5); ui.shop(tab, bye); if (!G.hiZ || LC.time.t - G.hiZ > 25) { G.hiZ = LC.time.t; LC.after(.55, () => { if (ui.panel && ui.panel.id === 'shop') G.zina(tab === 'sell' && !S().bucket.length ? pick(T.zina.none) : pick(T.zina.hi)); }); } }
    if (what === 'bucket') { const s = pier.SPOT.bucket; pier.lookAt(wide ? { yaw: s.yaw - .3, pitch: s.pitch, x: s.x, z: s.z, fov: .9 } : { yaw: s.yaw, pitch: s.pitch - .24, x: s.x, z: s.z, fov: .9 }, 5); ui.bucket(bye); }
    if (what === 'album') { pier.lookAt({ yaw: -.3, pitch: -.35 }, 4); ui.album(bye, tab); }
    if (what === 'below') { pier.lookAt(wide ? { yaw: -.62, pitch: -.92, fov: .9 } : { yaw: -.32, pitch: -1.2, fov: .95 }, 5); snd.play('gone'); ui.below(bye); LC.after(.7, () => { if (ui.panel && ui.panel.id === 'below') G.belowSay(pick(T.below.hi)); }); }
  };
  G.afterPanel = function () { if (G.rodTalk !== undefined) { const n = G.rodTalk; G.rodTalk = undefined; LC.after(.7, () => { if (G.mode === 'pier') { pier.lookAt('gena', 4); G.gena(T.gena.rod[n]); LC.after(3.4, () => { if (G.mode === 'pier' && pier.look.spot === 'gena') pier.lookAt('sea', 4); }); } }); } };

  /* кто где говорит */
  const headOf = (f, y) => () => { const v = f.root.getWorldPosition(V3()); v.y += y; return v; };
  const at = { gena: () => headOf(pier.gena, 1.62)(), zina: () => { const v = V3(); pier.kiosk.zina.b.head.getWorldPosition(v); v.y += .78; return v; }, phone: () => { const v = pier.phone.getWorldPosition(V3()); v.y += .95; return v; }, radio: () => { const v = pier.props.radio.getWorldPosition(V3()); v.y += .3; return v; }, below: () => V3(-.35, .62, -.55) };
  const talkF = (f, d) => { if (!f) return; f.talk = 1; clearTimeout(f._t); f._t = setTimeout(() => { f.talk = 0; }, d * 1000 + 100); };
  G.gena = (t) => { if (G.scene !== 'pier') return; ui.say(at.gena, t, { key: 'gena' }); talkF(pier.gena, snd.gena(t) || t.length * .06); };
  G.zina = (t) => { ui.say(at.zina, t, { key: 'zina', kind: 'big' }); talkF(pier.kiosk.zina, snd.zina(t) || t.length * .06); };
  G.belowSay = (t) => { ui.say(at.below, t, { key: 'below', kind: 'dark' }); snd.below(t); };
  G.radio = (t) => { ui.say(at.radio, t, { key: 'radio' }); snd.radio(t); };
  G.sold = (list) => { const f = S().flags; f.gone = (f.gone || []).concat(list.map((r) => Object.assign({}, r, { sold: 1 }))).slice(-8); G.refill(); if (ui.panel) ui.badges(); LC.save(); };
  G.mute = () => { const m = !snd.muted; snd.init(); snd.mute(m); S().mute = m ? 1 : 0; ui.muteIcon(m); LC.save(); };

  /* потрогать пирс */
  const TOUCH = [
    ['gena', () => headOf(pier.gena, .8)(), .62], ['zina', () => at.zina().add(V3(0, -.7, 0)), .8], ['bucket', () => pier.bucket.getWorldPosition(V3()).add(V3(0, .2, 0)), .34], ['phone', () => pier.phone.getWorldPosition(V3()).add(V3(0, .5, 0)), .42], ['radio', () => pier.props.radio.getWorldPosition(V3()).add(V3(0, .1, 0)), .26],
    ['home', () => pier.home.g ? pier.home.g.getWorldPosition(V3()).add(V3(0, 1.5, 0)) : null, 1.5], ['sun', () => pier.sun.sun.position.clone(), 6], ['isle', () => pier.island.position.clone().add(V3(0, 3, 0)), 9], ['below', () => (S().flags.below ? V3(-.35, .55, -.55) : null), .3], ['gnome', () => (pier.dec.gnome ? pier.dec.gnome.position.clone().add(V3(0, .3, 0)) : null), .35], ['gena2', () => (pier.dec.gena2 ? headOf(pier.dec.gena2, .8)() : null), .6]
  ];
  const SELF = { sun: ['Горячее. Мягкое. С отпечатками.', 'Его опять повесили криво.', 'Не смотри долго. Оно тоже смотрит.'], isle: ['Просто остров. Лежит. Дышит.', 'Острова не моргают. Наверное.', 'Вчера он был дальше.'], gnome: ['Садовый человек. Стоит. Вчера стоял не тут.', 'Глаза нарисованные. Мокрые.'], night: ['Луна. С лицом. Лицо знакомое.'] };
  G.tapPier = function (nx, ny) {
    const c = pier.cam, f = Math.tan(c.fov * Math.PI / 360); let best = null, bd = 1; for (const [id, get, r] of TOUCH) { const v = get(); if (!v) continue; const z = v.clone().sub(c.position).length(); v.project(c); if (v.z > 1) continue; const R = r / (z * f), d = Math.hypot((v.x - nx) * c.aspect, v.y - ny) / Math.max(R, .09); if (d < bd) { bd = d; best = id; } } if (!best) return; const st = S(), late = st.day > 12;
    if (best === 'gena') { snd.play('tap'); G.gena(pick(late && chance(.5) ? T.gena.late : st.day > 4 && chance(.45) ? T.gena.odd : T.gena.base)); } else if (best === 'zina') G.open('shop', 'sell'); else if (best === 'bucket') G.open('bucket'); else if (best === 'home') G.home(); else if (best === 'below') G.open('below'); else if (best === 'gena2') G.gena(pick(T.gena.two));
    else if (best === 'phone') { if (pier.ringing) G.answer(); else { snd.play('pick'); ui.say(at.phone, 'Гудки. Кто-то дышит в такт.', { key: 'phone', kind: 'dim' }); } } else if (best === 'radio') { pier.radioOn = !pier.radioOn; snd.play('static'); if (pier.radioOn) G.radio(pick(T.radio)); } else { const k = best === 'sun' && G.night ? 'night' : best, v = TOUCH.find((q) => q[0] === best)[1]; ui.say(v, pick(SELF[k]), { key: 'self', kind: 'dim' }); snd.play('bubble'); }
  };

  /* ------------------------------------------------------------------ */
  /* Заброс                                                               */
  /* ------------------------------------------------------------------ */
  G.cast = async function () {
    if (G.mode !== 'pier') return; const st = S(), rod = pier.rod; G.mode = 'cast'; st.casts++; ui.dock(false); ui.hint(null); ui.act(null); ui.hush(); G.hang(); snd.init(); pier.look.free = false; pier.lookAt('sea', 8); const far = Math.abs(pier.look.yaw) > .5; if (far) await wait(.35);
    await tw(.36, (t) => { rod.swing = t; }, LC.ease.out); snd.play('cast'); const a = rod.end.clone(), b = V3(rr(-.5, .5), 0, -6.6); pier.hookHeld = true; rod.slack = .2; LC.tween(.2, (t) => { rod.swing = lerp(1, -.6, t); }, null, LC.ease.in);
    await tw(.66, (t, k) => { rod.end.set(lerp(a.x, b.x, k), lerp(a.y, LC.wave(b.x, b.z, LC.time.sm), k) + Math.sin(k * Math.PI) * 2.0, lerp(a.z, b.z, k)); }, (t) => t);
    snd.play('plop'); pier.splash.burst(b.x, .05, b.z, 16, 3.2, .07); ring(b.x, b.z, .5, 1); LC.tween(.5, (t) => { rod.swing = lerp(-.6, 0, t); }); pier.lookAt({ yaw: 0, pitch: -.22, z: -.1, fov: .62 }, 3.4); await tw(.5, (t) => { rod.end.y = LC.wave(b.x, b.z, LC.time.sm) - t * 1.2; });
    snd.play('dive'); await black(1, .28); G.dive();
  };
  const ring = (x, z, r, k) => { const u = pier.seaU.uFoam.value; LC.tween(1.1, (t) => u.set(x, z, r + t * .9, k * (1 - t)), null, LC.ease.out); };
  G.dive = function () {
    const st = S(), ch = st.charm; G.mode = 'under'; under.passed = !!st.flags.passed; under.linked = false; under.view = null; under.slow = 1; under.knock = false; under.lock = null; G.notes = G.notes || []; G.lastFriend = null;
    under.start({ up: st.up, hookVal: LC.val('hook'), sinkVal: LC.val('sink'), lampVal: Math.min(5, st.up.lamp), feeder: LC.has('feeder'), charm: ch, bait: st.bait, lineC: ['#f7f0dc', '#ecdcb4', '#55555f', '#c8ced4', '#f0a8a0'][Math.min(4, st.up.line)], maxDepth: LC.maxDepth(), brave: (ch === 'duck' ? 1.4 : 1) * (LC.has('umbrella') ? 1.25 : 1), night: LC.hourName() === 'night', x: 0 });
    /* кто-то из отпущенных может ждать внизу */
    G.friendT = chance(.24) && LC.pickFriend() ? rr(5, 12) : 1e9; G.set('under'); ui.top.hidden = true; ui.deep(true, LC.maxDepth()); drops(); black(0, .45); G.deepest = 0; if (!st.tut) ui.hint(G.touch ? T.tut.under : T.tut.underPc, true); G.tutT = 0;
  };
  under.roll = (z) => { const st = S(), f = st.flags; if (chance(.05) && st.casts > 6) { const L = st.friends.filter((q) => (q.rec.z || 0) === Math.min(z, 4) && st.casts - q.at > 2 && !under.list.some((o) => o.info.id === q.rec.id)); if (L.length) return pick(L).rec; } if (chance(.03) && f.gone && f.gone.length > 3) { const q = f.gone.find((r) => (r.z || 0) === Math.min(z, 4)); if (q) { f.gone.splice(f.gone.indexOf(q), 1); return q; } } return LC.roll(z); };
  under.noteReady = (z) => !G.notes.length && LC.nextNote(z) >= 0;
  G.lift = async function () { if (G.mode !== 'under') return; G.mode = 'lift'; ui.hint(null); ui.act(null); under.point(null); under.open = false; under.lock = 1; snd.play('up'); const y = under.hook.position.y; LC.tween(.75, (t) => { under.hook.position.y = y + t * 8; }, null, LC.ease.in); await wait(.42); await black(1, .3); G.leaveWater(); ui.top.hidden = false; await black(0, .4); ui.toast(pick(T.empty)); await G.after(false); };
  G.leaveWater = function () { S().best.depth = Math.max(S().best.depth, G.deepest); under.stop(); under.zoom = 0; under.lock = null; under.view = null; under.slow = 1; ui.deep(false); G.set('pier'); pier.look.x = pier.look.tx = 0; pier.lookAt('sea', 99); pier.rod.swing = 0; drops(); };

  /* события под водой */
  LC.on('say', (o, t, kind) => { if (G.scene !== 'under') return; ui.say(() => (under.live && !o.dead ? o.head(V3()) : null), t, { key: 's' + o.id, kind: kind === 'mumble' ? 'dim' : '' }); snd.person(o.info, t, kind === 'mumble' ? { vol: .4, wet: .3 } : { wet: .15 }); });
  LC.on('live', (g, t) => { ui.say(() => (room.on && room.folk.includes(g) ? g.head(V3()) : null), t, { key: 'g' + g.rec.id }); snd.person(g.rec, t, { vol: .75, wet: .25 }); });
  LC.on('sfx', (n) => snd.play(n));
  LC.on('hand', (n) => { if (G.scene === 'pier') snd.play('hand' + n); });
  LC.on('stare', (on) => { if (on) { snd.play('gone'); ui.hush(); ui.toast(T.tank.night, null, 'plum'); } });
  LC.on('zone', (z, old) => { snd.zone = z; if (G.mode !== 'under' || old === undefined) return; const st = S(), k = 'z' + z; if (z > old) { snd.play('zone', z); ui.big(LC.zones[z].name, !st.flags[k] ? ['', 'Тут живут этажами.', 'Тут работают. Всегда.', 'Оно спит. Не шуми.', 'Ниже некуда. Говорят.', 'Небо. Но не то.'][z] : ''); st.flags[k] = 1; } });
  LC.on('lineEnd', () => { if (G.mode === 'under') { ui.toast(S().up.line >= 4 ? T.bottom : T.lineEnd, S().up.line >= 4 ? null : 'line' + Math.min(4, S().up.line + 1)); snd.play('thud'); } });
  LC.on('scared', () => { if (G.mode === 'under' && S().tut < 1) { ui.hint(T.tut.calm, true); G.tutT = 4; } });
  LC.on('drop', (kind, pos, depth) => { const z = under.zoneAt(pos.y); if (kind === 'note') { const i = LC.nextNote(z); if (i >= 0) { G.notes.push(i); ui.toast('Бутылка. Внутри записка.', 'bottle'); snd.play('gift'); } } else { const n = Math.round([rr(1, 3), rr(3, 8), rr(9, 24), rr(30, 80), rr(90, 220), rr(150, 420)][z] * (kind === 'gold' ? 8 : 1)); LC.money(n, 'drop'); snd.play('money', n); const v = pos.clone(); v.y += .2; ui.say(() => v, '+' + LC.num(n), { sec: 1.1 }); } void depth; });
  LC.on('friend', async (o) => {
    const f = o.wasFriend; if (!f || G.mode !== 'under') return; const st = S(), fr = st.friends.find((q) => q.rec === f.info); if (!fr) return;
    if (o.friend === 'good') { const g = LC.giftFor(fr); o.say(pick(T.gift), '', true); snd.play('gift'); LC.dropFriend(fr); await wait(1); G.giveGift(g); }
    else { o.say('Помнишь меня?', '', true); G.mode = 'cut'; under.open = false; under.point(null); await wait(1.1); snd.play('snap'); under.shake = 1; P.k.flash = .5; LC.tween(.4, (t) => { P.k.flash = .5 * (1 - t); }); LC.dropFriend(fr); st.snaps++; await wait(.5); await black(1, .3); G.leaveWater(); ui.top.hidden = false; await black(0, .4); await ui.paper({ title: 'Перекусил!', text: T.fmt(T.revengeCut, { name: LC.nameOf(f.info) || LC.kindOf(f.info), why: fr.rough ? 'грубо тащил' : 'поймал и подержал за воротник' }) }); await G.after(false); }
  });
  G.giveGift = function (g) { LC.takeGift(g); if (g.kind === 'money') { ui.toast('Подарок: ' + LC.num(g.n) + ' чешуи.', 'gift', 'yellow'); snd.play('money', g.n); } if (g.kind === 'soul') { ui.toast('Подарок: спасибо. Просто спасибо.', 'soul'); snd.play('soul'); } if (g.kind === 'note') G.pop = g.i; if (g.kind === 'bait') { ui.toast('Подарок: ' + LC.BAITS[g.id].name.toLowerCase() + '. Теперь твоя.', g.id, 'yellow'); ui.badges(); } if (g.kind === 'person') { ui.toast(T.fmt(pick(T.giftBring), { name: LC.nameOf(g.rec) || LC.kindOf(g.rec) }), 'person:' + g.rec.sp + ':' + g.rec.seed + ':' + g.rec.v); G.refill(); } if (g.kind === 'note' && G.scene === 'under') { G.notes.push(-1); ui.toast('Подарок: бутылка с запиской.', 'bottle'); } };

  /* ------------------------------------------------------------------ */
  /* Клюнул!                                                              */
  /* ------------------------------------------------------------------ */
  LC.on('bite', (sw) => { if (G.mode === 'under') G.bite(sw); });
  G.bite = async function (sw) {
    G.mode = 'bite'; const st = S(), rec = sw.info; ui.hint(null); ui.act(null); under.point(null); under.open = false; under.slow = .35; under.shake = .7; ui.hush(); if (ui.upB) ui.upB.hidden = true; snd.play('bite'); snd.play('slow'); LC.tween(.4, (t) => { under.zoom = t; }); P.k.flash = .35; LC.tween(.3, (t) => { P.k.flash = .35 * (1 - t); });
    const dur = (st.tut < 1 ? 2.4 : 1.25) * (st.charm === 'clock' ? 1.7 : 1); let good = false, over = false; const w = ui.tap(pick(T.slowmo), () => { if (!over) { good = true; stop(); } }); let stop; G.tapNow = () => { if (!over) { good = true; stop(); } };
    await new Promise((ok) => { stop = () => { over = true; tt.stop(); ok(); }; const tt = LC.tween(dur, (t, k) => w.set(1 - k), () => { over = true; ok(); }, (t) => t); }); G.tapNow = null; w.end(); snd.play(good ? 'hook' : 'nope'); under.slow = 1; if (good) { under.shake = 1; under.bub.puff(sw.x, sw.y - .1, -.1, 20, 2.3, .03, .9); } ui.big(good ? pick(T.hookGood) : pick(T.hookOk), '', 1.1); await wait(.6);
    under.lock = 1; snd.play('up'); const y = under.hook.position.y; LC.tween(.8, (t) => { under.hook.position.y = y + t * 9; }, null, LC.ease.in); await wait(.42); await black(1, .32); G.reel(rec, good); await black(0, .4);
  };

  /* ------------------------------------------------------------------ */
  /* Тянем                                                                */
  /* ------------------------------------------------------------------ */
  const LEN = [1, 1.2, 1.45, 1.75, 2.05, 2.4];
  G.reel = function (rec, good) {
    G.leaveWater(); G.mode = 'reel'; snd.setPlace('reel'); ui.top.hidden = false; const Q = LC.Q; LC.Q = LC.lowEnd ? .72 : 1; const p = new LC.Person(rec); LC.Q = Q; p.pivot(p.hook); p.mesh.castShadow = true; p.mesh.receiveShadow = true; p.setPose('struggle'); pier.scene.add(p.root);
    const q = LC.pullOf(rec) / LC.val('rod') * (good ? .9 : 1); G.r = { rec, p, good, q, D: good ? .82 : 1, t: .34, side: 0, st: 0, sT: 1.4, lean: 0, next: S().tut < 1 ? 5 : rr(1.6, 2.8), warn: 0, surge: 0, loose: 0, over: 0, heat: 0, time: 0, say: 1.0, ck: 0, sp: 0, len: LEN[rec.z] || 1 }; pier.hookHeld = true; pier.rod.both = true; ui.rope(rec); if (S().tut < 1) { ui.hint(T.tut.reel); G.tutT = 5; } place(G.r, 1); pier.lookAt({ yaw: 0, pitch: -.14, fov: .92 }, 5); G.hold = !!G.down;
  };
  function place(r, k) { const x = r.side * (.35 + 1.5 * r.D), z = -(2.75 + 4.4 * r.D), y = LC.wave(x, z, LC.time.sm) + .16 + (r.surge > 0 ? -.12 * Math.sin(LC.time.t * 13) : .04 * Math.sin(LC.time.t * 5)), o = r.p.root.position; if (k === 1) o.set(x, y, z); else { o.x = damp(o.x, x, 6, k); o.z = damp(o.z, z, 6, k); o.y = damp(o.y, y, 12, k); } pier.rod.end.copy(o); }
  function reelStep(dt) {
    const r = G.r, st = S(), rod = pier.rod, hold = G.hold || G.keys[' '], q = r.q; r.time += dt; const kx = (G.keys.d ? 1 : 0) - (G.keys.a ? 1 : 0); r.lean = damp(r.lean, kx || (G.down ? clamp(G.nx * 1.5, -1, 1) : 0), 8, dt);
    /* рывки: сначала предупреждает, потом дёргает */
    if (r.surge > 0) { r.surge -= dt; if (r.surge <= 0) r.next = rr(1.8, 3.6) / (.75 + .25 * q); } else if (r.warn > 0) { r.warn -= dt; if (r.warn <= 0) { r.surge = rr(.7, 1.25) + Math.min(.6, q * .12); snd.play('surge'); snd.play('splash'); pier.splash.burst(r.p.root.position.x, .05, r.p.root.position.z, 14, 3.4, .08); } } else if ((r.next -= dt) < 0) { r.warn = st.charm === 'bell' ? 1.0 : .55; snd.play(st.charm === 'bell' ? 'bell' : 'scare'); }
    const sg = r.surge > 0 ? 1 : 0; if ((r.sT -= dt) < 0) { r.sT = rr(1.3, 2.8); r.st = (r.st > 0 ? -1 : 1) * rr(.35, 1) * (chance(.2) ? -1 : 1); } r.side = damp(r.side, r.st, 1.5 + sg, dt); const help = clamp(-r.lean * r.side * 1.6, -1, 1);
    if (hold) { r.t += dt * (.27 + .37 * q * (sg ? 1.85 : .62)) * (1 - .4 * help) * (LC.has('chair') ? .84 : 1); r.D -= dt * .15 * Math.pow(LC.val('reel'), .9) / r.len / (.72 + .28 * q) * (sg ? .3 : 1) * (1 + .4 * help); } else { r.t -= dt * (.95 - .3 * sg); r.D = Math.min(1.12, r.D + dt * (sg ? .06 + .035 * Math.min(3, q) : .012)); }
    r.t = clamp(r.t, 0, 1.12); if (r.t > .8) r.heat += dt; r.over = r.t >= 1 ? r.over + dt : 0; r.loose = r.t < .06 ? r.loose + dt : 0; const slackMax = 2.6 * LC.val('hook');
    /* удочка, леска, брызги */
    rod.bend = damp(rod.bend, r.t * .95 + sg * .15, 10, dt); rod.lift = damp(rod.lift, hold ? .55 : .1 - sg * .1, 6, dt); rod.lean = r.lean * .85; rod.reeling = hold; rod.slack = lerp(1.2, .05, sat(r.t * 1.6)); if (hold && !sg) { rod.crank += dt * 8 * Math.pow(LC.val('reel'), .5); if ((r.ck += dt) > .075) { r.ck = 0; snd.play('crank'); } } snd.tension = r.t; if (r.t > .85 || sg) pier.shake = Math.max(pier.shake || 0, sg ? .25 : .3 * (r.t - .8) * 4);
    place(r, dt); const o = r.p.root.position; pier.seaU.uFoam.value.set(o.x, o.z, .42 + .12 * sg, .75); r.p.scare = sg || r.warn > 0 ? 1 : 0; if ((r.sp -= dt) < 0) { r.sp = sg ? .13 : .42; pier.splash.burst(o.x + rr(-.2, .2), .03, o.z + .1, sg ? 6 : 2, sg ? 2.6 : 1.4, .06); if (!sg && chance(.4)) snd.play('splish'); }
    if ((r.say -= dt) < 0) { r.say = rr(2.6, 4.4); const mem = r.rec.mem || r.rec.sold, t = r.time < 2 && mem ? (r.rec.sold ? pick(T.againSold) : pick(T.again)) : chance(.45) ? pick(T.pull) : pick(T.sp[r.rec.sp].say); ui.say(() => (G.r === r ? r.p.root.position.clone().add(V3(0, .42, 0)) : null), t, { key: 'r' }); r.p.talk = 1; LC.after((snd.person(r.rec, t) || 1) + .1, () => { r.p.talk = 0; }); }
    const wantL = Math.abs(r.side) > .5 && help < .12 && r.time > 2.5; ui.ropeSet(r.t, clamp(r.D, 0, 1.05), LC.time.t, r.t > .82 ? 'Отпусти!' : r.warn > 0 ? 'Сейчас дёрнет!' : r.loose > slackMax * .4 ? 'Тяни! Сорвётся!' : wantL ? (r.side > 0 ? '← Веди влево' : 'Веди вправо →') : '', rod.crank);
    if (st.tut < 1) { if (r.t > .74 && !r.h1) { r.h1 = 1; ui.hint(T.tut.red); G.tutT = 3; } else if (wantL && !r.h2 && r.time > 6) { r.h2 = 1; ui.hint(T.tut.lean); G.tutT = 4; } if (r.over > 0 && !r.saved) r.over = Math.min(r.over, .2); if (r.t >= 1.1) r.saved = 1; }
    if (r.over > .35) return G.lost('snap'); if (r.loose > slackMax) return G.lost('slip'); if (r.D <= 0) return G.land();
  }
  G.restRod = () => { const rod = pier.rod; rod.reeling = rod.both = false; snd.tension = 0; LC.tween(.5, ((a, b, c) => (t) => { rod.bend = lerp(a, 0, t); rod.lift = lerp(b, 0, t); rod.lean = lerp(c, 0, t); })(rod.bend, rod.lift, rod.lean)); pier.seaU.uFoam.value.w = 0; };
  G.lost = async function (why) {
    const r = G.r; G.mode = 'lost'; ui.rope(null); ui.hint(null); G.r = null; const st = S(); st.snaps += why === 'snap' ? 1 : 0; snd.play(why); G.restRod(); pier.hookHeld = false; pier.shake = why === 'snap' ? .9 : .3; const o = r.p.root.position; ui.say(() => o.clone().add(V3(0, .42, 0)), why === 'snap' ? pick(['Свобода!', 'Ха!', 'Адью!']) : pick(['Пока-пока.', 'Ну, я пошёл.', 'Всего доброго.']), { sec: 1.4 }); r.p.scare = 0; r.p.setPose('wave'); const y = o.y; await wait(.9); r.p.setPose('crawl'); await tw(.6, (t) => { o.y = y - t * 1.3; o.z -= .02; r.p.root.rotation.x = -t; }); pier.splash.burst(o.x, .05, o.z, 10, 2.4, .07); snd.play('splash'); r.p.dispose(); ui.toast(pick(T[why]), why === 'snap' ? 'line' + Math.min(4, st.up.line) : 'hook' + Math.min(5, st.up.hook));
    if (r.q > 2.3 && why === 'snap') LC.after(2.2, () => ui.toast('Он сильнее твоей удочки. Загляни в «Апгрейд».', 'rod:' + Math.min(5, st.up.rod + 1), 'yellow')); LC.save(); await wait(.7); await G.after(false);
  };

  /* ------------------------------------------------------------------ */
  /* Вытащил: висит перед лицом и всё понимает                            */
  /* ------------------------------------------------------------------ */
  G.land = async function () {
    const r = G.r, p = r.p; G.mode = 'land'; ui.rope(null); ui.hint(null); ui.hush(); snd.play('splash'); snd.tension = 0; snd.setPlace('pier'); const o = p.root.position; pier.splash.burst(o.x, .1, o.z, 22, 4, .1); ring(o.x, o.z, .5, 1); p.setPose('dangle', 1); const rod = pier.rod; rod.reeling = rod.both = false; rod.show = true;
    const spot = G.hangSpot(p), a = o.clone(), l0 = rod.lift, b0 = rod.bend, n0 = rod.lean; pier.lookAt(spot.look, 5); await tw(.62, (t, k) => { o.set(lerp(a.x, spot.x, t), lerp(a.y, spot.y, t) + Math.sin(k * Math.PI) * .45, lerp(a.z, spot.z, t)); rod.lift = lerp(l0, 1, t); rod.bend = lerp(b0, .26, t); rod.lean = lerp(n0, 0, t); rod.slack = .04; rod.end.copy(o); });
    drops(); snd.play('fan'); r.res = LC.toAlbum(r.rec); r.rough = sat(r.heat / Math.max(3, r.time * .45)); r.spin = 0; r.vs = 0; r.talkT = .4; r.i = 0; G.mode = 'catch'; ui.card(r.rec, r.res, G.decide); if (r.res.isNew || r.res.variant) snd.play('stamp'); if (r.res.bonus) LC.after(.7, () => { LC.money(r.res.bonus, 'new'); snd.play('money', r.res.bonus); ui.toast(r.res.isNew ? 'В альбом! За нового: +' + LC.num(r.res.bonus) : 'Странный! +' + LC.num(r.res.bonus), 'album'); });
    if (S().tut < 1) { S().tut = 1; LC.after(1, () => { if (G.mode === 'catch') { ui.hint(T.tut.caught, true); G.tutT = 7; } }); } if (S().caught % 3 === 1 && S().caught > 1) LC.after(2.6, () => { if (G.mode === 'catch') G.gena(pick(T.gena.catch)); }); LC.save(true);
  };
  /* где висеть, чтобы влез в экран и не закрылся карточкой */
  G.hangSpot = function (p) { const wide = G.w > G.h, fk = wide ? .92 : .9, f = Math.tan(pier.baseFov() * fk * Math.PI / 360), H = p.height * p.k * (p.sp.long ? 1.15 : 1), d = clamp(H / (2 * f * (wide ? .7 : .47)), 1.05, 3.4), vh = f * d; return { x: wide ? -vh * pier.cam.aspect * .3 : 0, y: pier.EYE + vh * (wide ? .02 : .21) + (p.hook[1] - p.height * .5) * p.k, z: pier.EYEZ - d, look: { yaw: 0, pitch: 0, fov: fk } }; };
  G.decide = async function (what) {
    const r = G.r; if (G.mode !== 'catch' || !r) return; const st = S(), p = r.p, o = p.root.position, rec = r.rec, rod = pier.rod; G.mode = 'decide'; rod.show = false; ui.hint(null); const wish = what === 'free' && LC.species[rec.sp].wish;
    if (wish) { const v = await ui.paper({ title: 'Золотой', img: 'person:' + rec.sp + ':' + rec.seed + ':', text: 'Отпустишь — исполню желание. Одно. Выбирай, рыба.', acts: T.wish.map((w, i) => [w, ['yellow', 'moss', 'plum'][i], i + 1]) }); if (v === 1) { LC.money(3500, 'wish'); snd.play('money', 3500); ui.toast('Чешуя посыпалась с неба. Чья — не спрашивай.', 'scale', 'yellow'); } if (v === 2) { LC.soul(20); snd.play('soul'); ui.toast('Совесть чиста. Скрипит.', 'soul'); } if (v === 3) { st.flags.tueNext = 1; ui.toast('Завтра будет вторник. Никому не говори.', 'key', 'plum'); snd.play('gone'); } }
    ui.card(null); ui.hush(); const a = o.clone(); pier.hookHeld = true; const back = () => { G.restRod(); pier.hookHeld = false; p.dispose(); G.r = null; };
    if (what === 'free') {
      const t = pick(T.promise); ui.say(() => (G.r ? o.clone().add(V3(0, .35, 0)) : null), t, { sec: 2 }); p.talk = 1; snd.person(rec, t); await wait(1.35); p.talk = 0; p.setPose('wave'); snd.play('whoosh'); pier.lookAt('sea', 5); await tw(.75, (t2, k) => { o.set(lerp(a.x, .3, k), lerp(a.y, -.4, k * k) + Math.sin(k * Math.PI) * 1.0, lerp(a.z, -7, k)); p.root.rotation.z += .05; rod.lift = lerp(1, .2, k); rod.end.set(lerp(a.x, rod.tip.x, k), lerp(a.y, rod.tip.y - .7, k), lerp(a.z, rod.tip.z, k)); }, (t2) => t2); pier.splash.burst(.3, .1, -7, 18, 3.6, .09); ring(.3, -7, .5, 1); snd.play('splash'); back(); const q = LC.release(rec, r.rough); snd.play('soul'); ui.toast('+' + q.soul + ' ' + LC.plural(q.soul, 'совесть', 'совести', 'совести') + '. Он тебя запомнил.', 'soul'); if (rec.mem.n > 2) LC.after(2, () => ui.toast('Ты отпускаешь его ' + rec.mem.n + '-й раз. Это уже отношения.')); await wait(.9);
    } else if (what === 'bucket') {
      const b = pier.bucket.position; pier.lookAt('bucket', 6); snd.play('whoosh'); await tw(.55, (t, k) => { o.set(lerp(a.x, b.x, t), lerp(a.y, b.y + .3, t) + Math.sin(k * Math.PI) * .5, lerp(a.z, b.z, t)); p.root.scale.setScalar(lerp(1, .38, t)); rod.end.lerpVectors(a, rod.tip, t); rod.end.y -= .7 * t; }); back(); LC.toBucket(rec); G.refill(); pier.splash.burst(b.x, b.y + .3, b.z, 12, 1.7, .035); snd.play('splash'); if (st.bucket.length >= LC.val('bucket')) ui.toast(T.full, 'bucket' + Math.min(4, st.up.bucket)); await wait(1.25);
    } else {
      const side = what === 'home' ? 1 : -1; snd.play('whoosh'); await tw(.5, (t, k) => { o.set(a.x + side * 3.2 * k * k, a.y + Math.sin(k * 2) * .4, a.z + 2.2 * k * k); p.root.rotation.z -= side * .06; rod.end.lerpVectors(a, rod.tip, t); rod.end.y -= .7 * t; }, (t) => t); back();
      if (what === 'home') { LC.nameOf(rec); st.tank.push(rec); LC.save(); snd.play('splish'); ui.toast(pick(['Поселил дома. Он уже ищет пульт.', 'Поселил дома. Спросил про вай-фай.', 'Дома. Соседи принесли пирог. Мокрый.']), 'home'); } else { const n = Math.max(1, Math.round(LC.sellPrice(rec) * .8)); st.sold++; const q = st.album[rec.sp]; if (q) q.sold = (q.sold || 0) + 1; G.sold([rec]); LC.money(n, 'sell'); snd.play('money', n); ui.toast('Зинаида дотянулась с ларька. Дала ' + LC.num(n) + '.', 'scale', 'yellow'); } await wait(.7);
    }
    LC.save(true); await G.after(true);
  };
  G.freeFromBucket = function (r) { const st = S(), i = st.bucket.indexOf(r); if (i < 0) return; st.bucket.splice(i, 1); const q = LC.release(r, .1); snd.play('soul'); snd.play('splish'); ui.toast('+' + q.soul + ' ' + LC.plural(q.soul, 'совесть', 'совести', 'совести') + '. Ушёл пешком по дну.', 'soul'); G.refill(); };

  /* ------------------------------------------------------------------ */
  /* После улова: время идёт, вокруг что-то происходит                    */
  /* ------------------------------------------------------------------ */
  G.after = async function (ok) {
    G.mode = 'after'; const st = S(), h = LC.nextHour(); if (!pier.look.spot || pier.look.spot !== 'sea') pier.lookAt('sea', 4); snd.night = h.to === 'night'; G.night = h.to === 'night';
    if (st.casts <= 1) { /* в первый раз небо не трогаем */ } if (h.to === 'night' && h.from !== 'night') sky(0, 'night'); else if (h.from === 'night' && h.to !== 'night') sky(1, G.moodOf()); else if (h.from !== h.to) pier.setMood(G.moodOf(), 5);
    if (h.newDay) { pier.day = st.day; pier.gnomeAt(st.day); pier.makeGena(clamp(.1 + st.day * .045, .12, 1)); if (st.flags.tueNext) { st.flags.tueNext = 0; st.flags.tue = st.day; } LC.after(st.flags.handSeen > 1 ? 1.4 : 4.6, () => { if (G.scene === 'pier') ui.big(LC.dayName(), LC.tuesday() ? 'Его не бывает. Но всё стоит вдвое.' : st.day === 2 ? T.dayJoke[0] : pick(T.dayJoke), 2.6); }); }
    if (G.pop !== undefined || (G.notes && G.notes.length)) { const L = (G.notes || []).slice(); G.notes = []; if (G.pop !== undefined) { L.push(G.pop); G.pop = undefined; } for (const i of L) { if (i < 0) continue; LC.findNote(i); await ui.paper({ title: 'Записка из бутылки', text: T.notes[i], small: 'Лежит в альбоме.', acts: [['Понятно', 'yellow', 1]] }); } }
    G.toPier(); await wait(.35); if (G.mode === 'pier') G.event(ok);
  };
  function sky(day, mood) { const st = S(), n = st.flags.handSeen || 0; st.flags.handSeen = n + 1; if (n < 2) { pier.lookAt('sky', 3); LC.after(4.4, () => { if (G.mode === 'pier' && pier.look.spot === 'sky') pier.lookAt('sea', 3); }); } pier.swapSun(day, mood); }

  /* не больше одного происшествия за раз */
  G.event = function (ok) {
    const st = S(), f = st.flags, R = st.casts, big = !f.evAt || R - f.evAt > 2; const once = (k, c) => c && !f[k] && (f[k] = 1); LC.save();
    if (once('gena1', st.caught >= 1)) return LC.after(.8, () => { if (G.mode === 'pier') { pier.lookAt('gena', 3.5); G.gena(T.gena.base[0]); LC.after(4, () => { if (G.mode === 'pier' && pier.look.spot === 'gena') { pier.lookAt('sea', 3.5); ui.hint(st.bucket.length ? 'Людей из ведра покупает Зинаида. Ларёк сзади.' : ''); G.tutT = 6; } }); } });
    if (once('shop1', st.money >= 35 && !st.up.rod && !st.up.reel)) { ui.hint('Чешуи хватает на обновку. Загляни в «Апгрейд».'); G.tutT = 7; return; }
    if (once('below', st.soul >= 3)) return G.psst();
    if (once('order1', st.orders.length && st.sold > 1)) { ui.toast('У Зинаиды появился заказ. Платят больше.', 'shop', 'yellow'); return; }
    if (big) { f.evAt = R; const L = [['', 3.2]]; const fr = LC.pickFriend(); if (fr) L.push(['visit', 2.4]); if (R > 4) L.push(['phone', 1.3], ['gena', 2], ['radio', 1.2]); if (st.day > 1) L.push(['shadow', .9], ['glitch', .9], ['stare', .6]); if (st.day > 3) L.push(['isle', .8]); if (st.day > 3 && st.money > 60 && R - (f.eyeAt || 0) > 16) L.push(['eye', 1.1]); const e = LC.rnd.weighted(L); if (e) return EV[e](fr, ok); f.evAt = R - 2; }
    else if (chance(.3)) EV.gena();
  };
  const EV = {
    gena() { const st = S(); G.gena(pick(st.day > 12 && chance(.5) ? T.gena.late : st.day > 3 && chance(.45) ? T.gena.odd : T.gena.base)); },
    radio() { pier.radioOn = true; G.radio(pick(T.radio)); LC.after(7, () => { pier.radioOn = false; }); },
    phone() { pier.ringing = true; G.ringT = 0; G.ringN = 0; ui.act([['Ответить', 'sea', G.answer]]); },
    shadow() { LC.after(1, () => { if (G.mode !== 'pier') return; snd.play('gone'); const run = G.run; if (pier.look.spot === 'sea') pier.lookAt({ yaw: 0, pitch: -.36 }, 1.6); pier.bigShadow(() => { if (G.mode === 'pier' && G.run === run && !pier.look.spot) pier.lookAt('sea', 2); }); }); },
    glitch() { LC.after(rr(1, 3), () => { if (G.mode === 'pier') { pier.lookAt('sea', 4); pier.handGlitch(); } }); },
    stare() { pier.townStare = true; LC.after(25, () => { pier.townStare = false; }); },
    isle() { pier.lookAt('isle', 2.2); LC.after(1.5, () => { snd.play('gone'); LC.tween(1.2, (t) => { pier.isleEye = t; }, () => LC.after(1.6, () => LC.tween(.35, (t) => { pier.isleEye = 1 - t; }))); }); LC.after(5.2, () => { if (G.mode === 'pier' && pier.look.spot === 'isle') { pier.lookAt('sea', 3); G.gena('Не показывай, что заметил.'); } }); },
    visit(fr) { G.visit(fr); }, eye() { G.skyHook(); }
  };
  /* шёпот из-под досок */
  G.psst = function () { snd.play('knock'); LC.after(1.2, () => { if (G.mode !== 'pier') return; pier.lookAt('below', 3); G.belowSay(T.below.first); ui.act([['Заглянуть', 'plum', () => G.open('below')], ['Не сейчас', 'dough', () => { ui.act(null); pier.lookAt('sea', 4); ui.hint('Захочешь заглянуть — нажми на совесть наверху.'); G.tutT = 5; }]]); }); };
  G.answer = async function () { if (!pier.ringing) return; pier.ringing = false; ui.act(null); snd.play('pick'); const st = S(), L = T.calls.map((x, i) => i).filter((i) => !st.calls.includes(i)), i = pick(L.length ? L : T.calls.map((x, q) => q)); if (!st.calls.includes(i)) st.calls.push(i); pier.lookAt('phone', 4); const run = G.run; await wait(.6); if (G.scene !== 'pier') return; ui.say(at.phone, T.calls[i], { key: 'phone', kind: 'dark', sec: 2.4 + T.calls[i].length * .06 }); const d = snd.phone(T.calls[i]) || 2; await wait(Math.max(3, d + 1.6)); snd.play('pick'); if (G.run === run && G.mode === 'pier' && pier.look.spot === 'phone') pier.lookAt('sea', 4); LC.save(); };
  G.hang = () => { pier.ringing = false; };

  /* отпущенный приплыл к пирсу: с подарком или с претензией */
  G.visit = async function (fr) {
    const st = S(), rec = fr.rec, run = G.run, nm = LC.nameOf(rec) || LC.kindOf(rec); if (fr.kind === 'bad') {
      const val = st.bucket.reduce((s, r) => s + LC.price(r), 0), L = [['fine', 2], ['review', 2]]; if (st.bucket.length && val < Math.max(60, st.money * .6)) L.push(['bucket', 2]); const k = LC.rnd.weighted(L); LC.dropFriend(fr); let x = '', img = null; if (k === 'bucket') { st.bucket.length = 0; G.refill(); x = T.fmt(T.revenge.bucket, { name: nm }); img = 'bucket' + Math.min(4, st.up.bucket); } if (k === 'fine') { const n = Math.min(Math.round(st.money * .2), Math.round(LC.price(rec) * 1.4) + 3); x = T.fmt(T.revenge.fine, { name: nm, n: LC.num(n) }); LC.money(-n, 'fine'); img = 'stamp'; } if (k === 'review') { st.stars = 1; x = T.fmt(T.revenge.review, { name: nm }); img = 'star'; } LC.save(); await wait(.5); snd.play('bad'); await ui.paper({ title: 'Он запомнил', img, text: x }); return;
    }
    const Q = LC.Q; LC.Q = .7; const p = new LC.Person(rec); LC.Q = Q; p.pivot(p.hook); p.setPose('give'); p.mesh.castShadow = true; const o = p.root.position; o.set(-.55, -1.2, -3.1); pier.scene.add(p.root); G.vis = p; snd.play('splash'); pier.lookAt({ yaw: .12, pitch: -.2, fov: .85 }, 3.5); pier.splash.burst(-.55, .05, -3.1, 12, 2.6, .07); await tw(.6, (t) => { o.y = lerp(-1.2, LC.wave(o.x, o.z, LC.time.sm) + .42, t); }, LC.ease.back); G.visY = 1; const t = pick(T.gift); ui.say(() => (G.vis === p ? o.clone().add(V3(0, .42, 0)) : null), t, { sec: 3 }); p.talk = 1; snd.person(rec, t); await wait(1.5); p.talk = 0; const g = LC.giftFor(fr); LC.dropFriend(fr); G.giveGift(g); snd.play('gift'); await wait(1.7); p.setPose('wave'); await wait(.8); G.visY = 0; await tw(.55, (k) => { o.y -= .05; }); snd.play('splash'); pier.splash.burst(-.55, .05, -3.1, 10, 2.2, .06); G.vis = null; p.dispose(); if (G.run === run && G.mode === 'pier') pier.lookAt('sea', 4); if (G.pop !== undefined && G.scene === 'pier') { const i = G.pop; G.pop = undefined; await ui.paper({ title: 'Записка из бутылки', text: T.notes[i], small: 'Лежит в альбоме.', acts: [['Понятно', 'yellow', 1]] }); }
  };

  /* с неба спускается крючок. На нём печенька */
  G.skyHook = async function () {
    const st = S(); st.flags.eyeAt = st.casts; G.mode = 'eye'; ui.dock(false); pier.look.free = false; pier.lookAt({ yaw: 0, pitch: .3 }, 2.2); snd.play('hand0'); const h = LC.makeHook(); h.setGear({ hook: 2, sink: 0, lamp: 0 }); h.setBait('cookie'); h.scale.setScalar(3.1); const line = new LC.Rope(6, 6, '#f7f0dc', LC.mat.still, {}); pier.scene.add(h, line.mesh); const X = .1, Z = -2.5; let y = 13; const lay = () => { h.position.set(X + .05 * Math.sin(LC.time.t * 1.3), y, Z); h.rotation.set(0, .5 * Math.sin(LC.time.t * .6), .06 * Math.sin(LC.time.t * 1.1)); line.set((t) => [h.position.x, y + .4 + t * 22, Z], () => .02); }; G.each = lay;
    await tw(3.2, (t) => { y = lerp(13, 2.5, t); }, LC.ease.out); pier.lookAt({ yaw: 0, pitch: .04 }, 3); G.gena(pick(['Не смотри наверх.', 'Это не тебе. Хотя кому ещё.'])); const v = await new Promise((ok) => ui.act([['Клюнуть', 'red', () => ok(1)], ['Не клевать', 'dough', () => ok(0)]])); ui.act(null);
    if (v) { snd.play('chomp'); await tw(.28, (t) => { pier.look.tz = -.6 * t; y = 2.5 - .5 * t; }); await lids(1); snd.play('hook'); pier.rod.hidden = true; pier.look.y = 1.72; pier.lookAt({ yaw: 0, pitch: -1.35, y: 15, z: -1.6, fov: 1.25 }, 1.6); G.each = null; h.visible = false; line.mesh.visible = false; await lids(0); snd.play('up'); await wait(2.2); snd.play('hand1'); await black(1, .6); const good = st.soul >= 8 || st.released > st.sold; await ui.paper({ title: 'Ты клюнул', img: 'cookie', text: good ? T.bigEye.high : T.bigEye.low, acts: [['Ой', 'yellow', 1]] }); let txt = ''; if (good) { const n = Math.round(30 + st.money * .12); txt = T.fmt(T.bigEye.highEnd, { n: LC.num(n) + ' чешуи' }); LC.money(n, 'eye'); } else { const n = Math.min(Math.round(st.money * .18), 6000); txt = T.fmt(T.bigEye.lowEnd, { n: LC.num(n) }); LC.money(-n, 'eye'); } pier.look.y = pier.EYE; pier.look.z = pier.EYEZ; pier.look.pitch = -.1; pier.lookAt('sea', 99); pier.rod.hidden = false; await wait(.4); await black(0, 1); ui.toast(txt, null, 'dough', 5); }
    else { snd.play('no'); ui.toast('Наверху вздохнули.', null, 'plum'); await tw(1.6, (t) => { y = lerp(2.5, 14, t); }, LC.ease.in); }
    G.each = null; pier.scene.remove(h, line.mesh); G.toPier(); pier.lookAt('sea', 3);
  };

  /* ------------------------------------------------------------------ */
  /* Дно и люк. За люком не конец, а просто ещё глубже                    */
  /* ------------------------------------------------------------------ */
  LC.on('hatch', (on) => {
    if (!on) { ui.act(null); under.knock = false; return; } if (G.mode !== 'under') return; const st = S(); under.knock = true; snd.play('knock'); if (!st.flags.knock) { st.flags.knock = 1; ui.big(T.bottom, '', 3); LC.save(); LC.after(3.2, () => { if (G.mode === 'under') ui.toast('Заперто. Кто-то под пирсом торгует ключами.', 'key', 'plum'); }); } else if (st.flags.key) ui.act([['Открыть ключом', 'yellow', G.openHatch]]); else ui.toast('Заперто. Ключ у того, кто под пирсом.', 'key', 'plum');
  });
  G.openHatch = async function () { if (G.mode !== 'under') return; const st = S(); G.mode = 'fall'; ui.act(null); ui.hint(null); under.open = false; under.point(null); under.lock = 1; st.flags.passed = 1; under.passed = true; LC.save(true); snd.play('thud'); ui.big(T.hatch.open, '', 3); under.view = { x: 1.7, y: under.BOT + .7, d: 3.4 }; await wait(2.4); under.view = null; G.fall(); };
  LC.on('pass', () => { if (G.mode === 'under') G.fall(); });
  LC.on('floor', () => { if (G.mode === 'under') ui.toast('Дальше через люк. Он справа.', 'key', 'plum'); });
  G.fall = async function () { G.mode = 'fall'; under.open = false; under.lock = 1; under.point(null); const h = under.hook.position, a = h.clone(); snd.play('dive'); LC.tween(.7, (t) => { h.lerpVectors(a, V3(1.7, under.BOT - .1, -.5), t); }, null, LC.ease.in); await wait(.3); await black(1, .4); under.through(); under.lock = null; under.minY = -1e9; under.open = true; G.mode = 'under'; G.waved = 0; G.himT = 1.2; drops(); snd.zone = 5; snd.play('zone', 5); ui.big(LC.zones[5].name, pick(T.hatch.sky), 2.4); await black(0, .6); };
  /* сосед снизу. Сидит вверх ногами и тоже ловит */
  function neighbour(dt) {
    const h = under.him; if (!under.passed || !h || under.hook.position.y > under.BOT - 2) return; const p = under.hook.position, d = Math.hypot(p.x - 2.35, p.y - (under.BOT - 7.2)), near = d < 3.4; G.himT -= dt;
    if (near && G.himT < 0) { G.himT = rr(7, 11); const t = pick(T.him.hi), at2 = () => { const v = V3(); (h.b.head || h.root).getWorldPosition(v); v.y += .25; return under.live ? v : null; }; ui.say(at2, t, { key: 'him', kind: 'big' }); h.talk = 1; LC.after((snd.him(t) || 1) + .1, () => { h.talk = 0; }); }
    if (near && !G.waved && !ui.ac) ui.act([['Помахать', 'sea', () => { G.waved = 1; ui.act(null); h.setPose('wave'); LC.after(2.4, () => h.setPose('sit')); snd.play('gift'); const i = LC.rnd.int(0, T.him.wave.length - 1); LC.after(.8, () => { ui.toast(T.him.wave[i], null, 'plum'); if (i === 2) { const n = Math.round(rr(200, 700)); LC.money(n, 'him'); snd.play('money', n); } }); }]]); else if (!near && ui.ac && !under.atHatch) ui.act(null);
  }

  /* ------------------------------------------------------------------ */
  /* Дом                                                                  */
  /* ------------------------------------------------------------------ */
  G.home = async function () {
    if (G.mode !== 'pier') return; const st = S(); G.mode = 'go'; ui.dock(false); ui.hint(null); ui.act(null); G.hang(); pier.lookAt('home', 5); await wait(.45); await lids(1); room.enter(st.tank, Math.min(4, st.up.tank), LC.hourName() === 'night'); G.mode = 'room'; G.set('room'); ui.sync();
    const acts = { back: G.leaveHome, feed: () => { if (st.fed === st.casts) { ui.toast('Они сыты. Смотрят на крошки молча.'); return; } if (!st.tank.length) { ui.toast(T.tank.empty); return; } st.fed = st.casts; room.feed(); snd.play('water'); const n = Math.max(1, Math.round(LC.tankRate() * 12)); st.purse += n; ui.toast(pick(T.tank.feed), 'cookie'); LC.save(); ui.home(true, acts); }, purse: () => { const n = LC.takePurse(); if (n) { snd.play('money', n); ui.sync(); } else { snd.play('no'); ui.toast('Гости пока только дышат на стекло.'); } ui.home(true, acts); } }; G.homeActs = acts; ui.home(true, acts); if (!st.tank.length) ui.toast(T.tank.empty, 'home'); else if (!st.flags.home1) { st.flags.home1 = 1; ui.toast('Гости приходят смотреть и оставляют чешую. Чем реже жилец, тем больше.', 'scale', 'yellow', 7); } await lids(0);
  };
  G.leaveHome = async function () { if (G.mode !== 'room') return; G.mode = 'go'; ui.home(false); ui.guest(null); await lids(1); room.leave(); G.set('pier'); pier.look.yaw = -1.4; pier.lookAt('sea', 4); G.refill(); G.toPier(); await lids(0); };
  G.tapRoom = function (nx, ny) {
    if (room.pick) { room.pick = null; ui.guest(null); ui.home(true, G.homeActs); return; } const g = room.tap(nx, ny); if (!g) { snd.play('pick'); return; } const st = S(), rec = g.rec, off = () => { room.pick = null; ui.guest(null); ui.home(true, G.homeActs); }; ui.home(false); snd.play('tap'); const L = T.sp[rec.sp].live; if (L && L.length) g.speak(pick(L));
    ui.guest(rec, { stay: off, free: () => { LC.fromTank(rec); const q = LC.release(rec, 0); room.remove(rec); snd.play('soul'); ui.toast('+' + q.soul + ' ' + LC.plural(q.soul, 'совесть', 'совести', 'совести') + '. Тапочки забрал с собой.', 'soul'); off(); void st; }, bucket: () => { if (S().bucket.length >= LC.val('bucket')) { snd.play('no'); ui.toast(T.full, 'bucket' + Math.min(4, S().up.bucket)); return; } LC.fromTank(rec); LC.toBucket(rec); room.remove(rec); snd.play('splish'); ui.toast('Собрал вещи. Их не было.', 'bucket' + Math.min(4, S().up.bucket)); off(); } });
  };

  /* ------------------------------------------------------------------ */
  /* Палец, мышь, клавиши                                                 */
  /* ------------------------------------------------------------------ */
  G.pointer = function (kind, nx, ny) {
    const dx = nx - G.nx, dy = ny - G.ny; G.nx = nx; G.ny = ny; const m = G.mode;
    if (kind === 'down') { G.down = true; G.hold = m === 'reel'; G.moved = 0; G.t0 = performance.now(); if (m === 'under') under.point(nx, ny); return; }
    if (kind === 'move') { if (!G.down) return; G.moved += Math.hypot(dx * G.w / 2, dy * G.h / 2); if (m === 'under') under.point(nx, ny); else if (m === 'pier') { if (G.moved > 8) { pier.pan(dx * .75 * Math.min(1.4, G.w / G.h + .35), -dy * .5); ui.act && 0; } } else if (m === 'room') { if (G.moved > 8 && !room.pick) room.pan(dx); } else if (m === 'catch' && G.r) G.r.vs = dx * 9; return; }
    /* up */
    const tap = G.moved < 9 && performance.now() - G.t0 < 420; G.down = false; G.hold = false; under.point(null); if (!tap) return; if (m === 'pier') G.tapPier(nx, ny); else if (m === 'room') G.tapRoom(nx, ny); else if (m === 'catch' && G.r) G.poke();
  };
  G.poke = function () { const r = G.r, t = pick(['Щекотно!', 'Не тыкай!', 'Ай!', 'Я не мягкий!', 'Убери плавник!', 'Ниже. Ой, нет, выше.']); r.vs += rr(-3, 3); r.p.scare = 1; LC.after(.5, () => { r.p.scare = 0; }); ui.say(() => (G.r === r ? r.p.root.position.clone().add(V3(0, .36, 0)) : null), t, { key: 'r' }); r.p.talk = 1; LC.after((snd.person(r.rec, t) || .8) + .1, () => { r.p.talk = 0; }); r.talkT = 5; };
  G.key = function (k, on, rep) {
    G.keys[k] = on; if (rep) return; const m = G.mode; if (m === 'under') under.keys = [(G.keys.d ? 1 : 0) - (G.keys.a ? 1 : 0), (G.keys.w ? 1 : 0) - (G.keys.s ? 1 : 0)]; if (!on) return; if (k === 'Escape') { if (ui.veil) return; if (ui.panel) ui.close(); else if (m === 'room') { if (room.pick) G.tapRoom(0, 0); else G.leaveHome(); } else if (m === 'under') G.lift(); return; } if (k === ' ') { if (G.tapNow) G.tapNow(); else if (m === 'pier' && document.activeElement && !/BUTTON/.test(document.activeElement.tagName)) G.cast(); }
  };

  /* ------------------------------------------------------------------ */
  /* Каждый кадр                                                          */
  /* ------------------------------------------------------------------ */
  G.update = function (dt) {
    const W = G.world(), tick = LC.time.tick, m = G.mode; G.t += dt;
    if (G.tutT > 0 && (G.tutT -= dt) <= 0) ui.hint(null);
    if (m === 'under') { const d = under.depthOf(under.hook.position.y); G.deepest = Math.max(G.deepest || 0, d); ui.depth(d); if ((G.friendT -= dt) < 0) { G.friendT = 1e9; const f = LC.pickFriend(); if (f) { under.friendNext = { info: f.rec, kind: f.kind }; under.spT = 0; } } if (!S().tut && under.age > 5 && ui.hn && !G.calmed && under.list.some((o) => o.st === 'come' || o.st === 'sniff')) { G.calmed = 1; ui.hint(T.tut.calm, true); G.tutT = 5; } }
    if (m === 'under') neighbour(dt);
    if (m === 'reel') reelStep(dt);
    if ((m === 'catch' || m === 'decide') && G.r) { const r = G.r, p = r.p, t = LC.time.t; if (m === 'catch') { const s = G.hangSpot(p); p.root.position.set(damp(p.root.position.x, s.x, 5, dt), damp(p.root.position.y, s.y + .012 * Math.sin(t * 1.7), 6, dt), damp(p.root.position.z, s.z, 5, dt)); pier.rod.end.copy(p.root.position); r.spin += r.vs * dt; r.vs *= Math.exp(-2.6 * dt); if (!G.down) r.spin = damp(r.spin, Math.round(r.spin / 6.283) * 6.283 + .22 * Math.sin(t * .8), .9, dt); p.root.rotation.set(.03 * Math.sin(t * 1.1), r.spin, .05 * Math.sin(t * 1.4)); pier.seaU.uFoam.value.w *= .95; if ((r.talkT -= dt) < 0) { r.talkT = rr(5.5, 8.5); const L = T.sp[r.rec.sp].say, x = r.i === 0 && r.rec.sold ? pick(T.againSold) : r.i === 0 && r.rec.mem ? pick(T.again) : L[r.i % L.length]; r.i++; ui.say(() => (G.r === r ? r.p.root.position.clone().add(V3(0, .36, 0)) : null), x, { key: 'r' }); p.talk = 1; LC.after((snd.person(r.rec, x) || 1) + .1, () => { p.talk = 0; }); } } }
    if (pier.ringing && G.scene === 'pier') { if ((G.ringT -= dt) < 0) { G.ringT = 2.3; snd.play('ring'); if (++G.ringN > 7) { pier.ringing = false; if (m === 'pier') ui.act(null); } } }
    if (tick) { if (G.r) { G.r.p.step(LC.time.sm); LC.needShadow = true; } if (G.vis) { G.vis.step(LC.time.sm); if (G.visY) G.vis.root.position.y = LC.wave(-.55, -3.1, LC.time.sm) + .42; } if (G.dang) G.dang.step(LC.time.sm); if (G.titleG) for (const q of G.titleG.userData.L) { const T0 = LC.time.sm; if (m === 'title') { q.rotation.set(.05 * Math.sin(T0 * .9 + q.userData.ph), .16 * Math.sin(T0 * .6 + q.userData.ph), .07 * Math.sin(T0 * 1.1 + q.userData.ph)); q.position.y = q.userData.y + .04 * Math.sin(T0 * .8 + q.userData.ph * 2); } } LC.tankTick(1 / 12 / 60); }
    W.update(dt); if (G.each) G.each(); pier.hook.bare(!!(G.dang || G.r)); if (G.dang) { const o = G.dang.root; o.position.copy(pier.rod.end); o.rotation.set(0, .5 * Math.sin(LC.time.t * .5), .07 * Math.sin(LC.time.t * 1.2)); }
    if (tick) W.step(); if (G.dig && ui.veil && tick && LC.time.frame % 4 === 0) { if (!under.prebuild(LC.maxDepth())) G.dig = 0; }
    ui.bubbles(dt, G.cam(), G.w, G.h); snd.step(dt);
  };
  G.render = function () { const W = G.world(); W.apply(); P.render(W.scene, W.cam); };
  LC.on('money', () => { if (!ui.top.hidden) ui.sync(); }); LC.on('soul', () => { if (!ui.top.hidden) ui.sync(); });
  void smooth;
})();
