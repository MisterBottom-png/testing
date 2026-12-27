/* Сама игра: пирс → заброс → под водой → тянем → решаем, что с ним делать. И так без конца. */
(function () {
  'use strict';
  const LC = window.LC, T = LC.TXT, P = LC.post, pier = LC.pier, under = LC.under, room = LC.room, ui = LC.ui, snd = LC.snd;
  const { clamp, lerp, sat, damp, smooth } = LC, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const G = LC.game = { mode: 'load', scene: 'pier', hold: false, nx: 0, ny: 0, keys: {}, run: 0, t: 0 };
  const wait = (s) => new Promise((ok) => LC.after(s, ok)), tw = (d, f, e) => new Promise((ok) => LC.tween(d, f, ok, e)), rr = (a, b) => LC.rnd.range(a, b), pick = (a) => LC.rnd.pick(a), chance = (p) => LC.rnd.chance(p);
  const S = () => LC.st;
  G.weatherId = () => G.mode === 'title' ? '' : (G.sky ?? LC.forecast());

  /* ------------------------------------------------------------------ */
  /* Сцены и моргание                                                     */
  /* ------------------------------------------------------------------ */
  const LOOKS = { pier: { fish: .16, wob: 0, vig: .85, focus: .5, band: .3, blur: 1 }, under: { fish: .2, wob: 1, vig: .8, focus: .5, band: .36, blur: .8 }, room: { fish: .13, wob: 0, vig: .85, focus: .55, band: .42, blur: .9 } };
  G.set = function (name) { G.scene = name; Object.assign(P.k, LOOKS[name]); snd.setPlace(name === 'pier' ? (G.mode === 'title' ? 'title' : 'pier') : name); LC.needShadow = true; ui.hush(); };
  G.cam = () => (G.scene === 'pier' ? pier.cam : G.scene === 'under' ? under.cam : room.cam);
  G.world = () => (G.scene === 'pier' ? pier : G.scene === 'under' ? under : room);
  const lids = (shut) => tw(shut ? .2 : .32, (t) => { P.k.lids = shut ? t : 1 - t; }, shut ? LC.ease.in : LC.ease.out);
  const black = (on, d) => tw(d || .25, (t) => { P.k.black = on ? t : 1 - t; });
  const drops = (k, sec) => { P.k.seed = Math.random() * 40; P.k.water = k || 1; LC.tween(sec || 1.4, (t) => { P.k.water = (k || 1) * (1 - t); }); };

  G.resize = function (w, h) { G.w = w; G.h = h; if (ui.root) ui.fit(); const a = w / h; pier.cam.aspect = a; pier.cam.updateProjectionMatrix(); pier.sign.fit(a); pier.gnomeAt(pier.gnomeN || 0); under.fit(a); room.cam.aspect = a; if (room.L) room.fit(a); if (G.titleG) layTitle(); };

  /* ------------------------------------------------------------------ */
  /* Кто висит на крючке, тот качается, и его можно тянуть                */
  /* ------------------------------------------------------------------ */
  const rv = V3();
  /* куда показывает палец на глубине z */
  G.ray = (nx, ny, z) => { const c = G.cam(), k = P.sceneScale(nx, ny, c.aspect); rv.set(nx * k, ny * k, .5).unproject(c).sub(c.position); return rv.multiplyScalar((z - c.position.z) / rv.z).add(c.position); };
  /* каким боком повернуть: чтобы было видно и лицо, и то, что в руке */
  const faceOf = (p) => { const h = p.m && p.m.held; return !h ? .3 : h.R && !h.L ? -.42 : h.L && !h.R ? .42 : .22; };
  /* повесить: крючок уже без наживки, одежда натянута */
  const rig = (p) => { pier.hook.bare(true); p.air = 1; p.hang(pier.hook.hangW()); return p; };
  /* взяли за человека пальцем? */
  const over = (hg, nx, ny) => { const q = G.ray(nx, ny, hg.m.z), p = hg.p, H = (p.height * p.k + p.peakH) * .5, dx = q.x - hg.m.x, dy = q.y - (hg.h.y - H); return Math.abs(dx) > Math.max(.2, H * .75) || Math.abs(dy) > H * 1.15 ? null : q; };
  G.catchHold = function (hg, nx, ny) {
    const q = over(hg, nx, ny); if (!q) return false;
    G.grab = { hg, x: hg.m.x - q.x, y: hg.m.y - q.y, sx: q.x, sy: q.y, t: 0, far: 0 }; return true;
  };
  function grabStep(dt) {
    const g = G.grab; if (!g) return; const hg = g.hg, p = hg.p, q = G.ray(G.nx, G.ny, hg.at.z); g.t += dt; g.far = Math.max(g.far, Math.hypot(q.x - g.sx, q.y - g.sy)); if (g.far < .03) return;
    hg.drag(q.x + g.x, q.y + g.y, hg.at.z); if (hg.pull > 3.2 || g.far > .22) { p.scare = 1; if (!g.said) { g.said = 1; if (G.r && G.mode === 'catch') G.cry(T.by('drag', G.r.rec)); } } if (hg.pull > 2.4 && (g.cr = (g.cr || 0) - dt) < 0) { g.cr = .16; snd.play('creak'); }
  }
  G.letGo = function () { const g = G.grab; if (!g) return false; G.grab = null; const hg = g.hg, far = g.far > .03; hg.let(); if (far) { const k = sat(hg.pull / 5 + hg.vm.length() * .12); if (hg.pull > 1.6) { hg.push(0, hg.pull * .35, 0); snd.play('boing', k); } pier.rod.twang(1 + 3 * k); LC.after(.55, () => { hg.p.scare = 0; }); } return far; };
  /* ткнули */
  G.jab = function (hg, nx) { const q = G.ray(nx, 0, hg.m.z), s = clamp((hg.m.x - q.x) * 6, -1, 1) || (chance(.5) ? .4 : -.4); hg.push(s * rr(1.3, 2), rr(.3, .9), rr(-1.6, -.8), -s * rr(3, 7)); hg.p.scare = 1; LC.after(.5, () => { hg.p.scare = 0; }); snd.play('boing', .25); pier.rod.twang(1.5); };

  /* ------------------------------------------------------------------ */
  /* Заставка: буквы висят на лесках                                      */
  /* ------------------------------------------------------------------ */
  const WORDS = ['ЛОВИСЬ,', 'ЧЕЛОВЕК'], COL = ['#efb52e', '#e0432c', '#2c8f8a', '#7a3f74', '#efb52e', '#e0432c', '#2c8f8a'];
  G.buildTitle = function () {
    const g = G.titleG = new THREE.Group(), LS = LC.S; g.userData.L = [];
    WORDS.forEach((w, row) => [...w].forEach((ch, i) => {
      const sc = new LC.Sculpt(1700 + row * 20 + i, { lump: .03, freq: 3 }), r = .115, pts = LC.text3d(sc, ch, { at: [0, -.5, 0], h: 1, r, color: COL[(i * 3 + row * 2) % COL.length], wob: 1.2, gloss: .25, radial: 11 }), D = { ch, row, i, ph: i * 1.7 + row * 2.3, top: .6, two: false, x: 0, vx: 0, y: 0, vy: 0, a: 0, va: 0, w: 0, vw: 0, line: null }, o = new THREE.Group(), q = new THREE.Group(); let P = [];
      if (ch !== ',') {
        /* леска привязана к верху буквы: к середине, если там есть пластилин, иначе к двум краям */
        const top = Math.max(...pts.map((p) => p[1])), T = pts.filter((p) => p[1] > top - .17), mid = T.slice().sort((a, b) => Math.abs(a[0]) - Math.abs(b[0]))[0], X = T.map((p) => p[0]), l = T[X.indexOf(Math.min(...X))], q2 = T[X.indexOf(Math.max(...X))];
        P = Math.abs(mid[0]) < .14 ? [mid] : q2[0] - l[0] > .3 ? [l, q2] : [mid]; D.two = P.length > 1; D.top = Math.max(...P.map((p) => p[1])) + r + .022;
        for (const p of P) sc.add(LS.torus(.042, .013, 14, 7), { at: [p[0], p[1] + r + .022, p[2]], rot: [Math.PI / 2, 0, 0], color: '#c9ccd0', gloss: .8, lump: 0 });
      }
      /* буква качается вокруг колечка, леска — отдельно, вокруг неба */
      const m = sc.mesh(LC.mat.live, { cell: .03 }); m.castShadow = false; m.position.y = -D.top; q.position.y = D.top; q.add(m); o.add(q); D.q = q; D.hw = Math.max(...pts.map((p) => Math.abs(p[0]))) + r;
      if (P.length) { const ls = new LC.Sculpt(1790 + row * 20 + i, { lump: 0 }); for (const p of P) { const y = p[1] + r; ls.add(LS.tube([[p[0], y + .03, p[2]], [p[0] * 1.02, 3.4, p[2]], [p[0], 9, p[2]]], .008, { radial: 5, segs: 3 }), { color: '#6b4a52', lump: 0 }); } const n = D.line = ls.mesh(LC.mat.still, { cell: .05 }); n.castShadow = false; o.add(n); }
      o.userData = D; g.add(o); g.userData.L.push(o);
    }));
    pier.scene.add(g); layTitle();
  };
  function layTitle() {
    const c = pier.cam, d = 6.4, fov = pier.baseFov() * Math.PI / 360, vh = Math.tan(fov) * d, vw = vh * c.aspect, p = c.aspect < 1, W = Math.min(vw * (p ? 1.72 : 1.2), 7.6), k0 = W / LC.textWidth('ЧЕЛОВЕК', 1), k = Math.min(k0, vh * (p ? .4 : .27) / 6), h = k * 6; G.titleG.userData.h = h;
    WORDS.forEach((w, row) => { const kk = k * (row ? 1 : .86), total = LC.textWidth(w, kk); let x = -total / 2; for (const q of G.titleG.userData.L.filter((o) => o.userData.row === row)) { const cw = LC.textWidth(q.userData.ch, kk); q.scale.setScalar(kk * 6); q.position.set(x + cw / 2, pier.EYE + vh * (p ? .82 : .95) - row * h * 1.24, -5.9); q.userData.y0 = q.position.y; q.userData.x0 = q.position.x; x += cw + 1.7 * kk; } });
    /* где кончаются буквы: на низком экране под ними встаёт записка, чтобы не закрывать человечка */
    if (ui.root) ui.root.style.setProperty('--tb', Math.round((.5 - Math.tan(Math.atan((vh * (p ? .82 : .95) - h * 1.8) / 6.4) - pier.look.tp) / Math.tan(fov) * .5) * G.h) + 'px');
  }
  /* буквы: маятник на длинной леске, сама буква болтается на колечке, соседи стукаются */
  const LINE = 1.7;
  function lettersStep(dt) {
    const L = G.titleG.userData.L, n = Math.ceil(dt / .009), h = dt / n, g = LC.GRAV, wind = LC.wind(LC.time.t), F = G.letter, T = LC.time.t; let px = 0, py = 0;
    if (F) { const q = G.ray(G.nx, G.ny, -5.9); px = q.x - F.x; py = q.y - F.y; F.t += dt; }
    for (let s = 0; s < n; s++) {
      for (const o of L) {
        const D = o.userData, k = o.scale.x, l = .55 * k; if (!D.line && !D.fall) continue; if (D.fall) { D.vy -= g * h; D.y += D.vy * h; D.x += D.vx * h; D.a += D.va * h; D.w += D.vw * h; continue; } const held = F && F.o === o; let ax = -g / LINE * D.x - .35 * D.vx + wind * (.55 + .2 * Math.sin(D.ph)) + .1 * Math.sin(T * .8 + D.ph);
        if (held) { ax += (px - D.x) * 190 - D.vx * 16; D.vy += ((Math.max(-.32 * k, Math.min(.5 * k, py)) - D.y) * 200 - D.vy * 18) * h; } else D.vy += (-230 * D.y - 4.2 * D.vy) * h;
        D.vx += ax * h; D.vx = clamp(D.vx, -7, 7); D.x += D.vx * h; D.y += D.vy * h; D.va += ((-(g / l) * (D.two ? 3 : 1) * Math.sin(D.a) - (D.two ? .25 : 1) * ax / l * Math.cos(D.a)) - 1.1 * D.va) * h; if (held && !D.two) D.va += F.r * (px - D.x) * 30 * h; D.va = clamp(D.va, -11, 11); D.a = clamp(D.a + D.va * h, -1.25, 1.25); D.vw += (-7 * D.w - 1.1 * D.vw + .5 * Math.sin(T * .6 + D.ph)) * h; D.w += D.vw * h;
      }
      for (let i = 1; i < L.length; i++) {
        const a = L[i - 1], b = L[i], A = a.userData, B = b.userData; if (A.row !== B.row || A.fall || B.fall || !A.line || !B.line) continue; const rest = B.x0 - A.x0 - (A.hw * a.scale.x + B.hw * b.scale.x) * .93, over = rest + B.x - A.x - Math.min(0, rest); if (over >= 0) continue; const v = A.vx - B.vx; A.x += over * .5; B.x -= over * .5; if (v > 0) { const j = v * .82; A.vx -= j; B.vx += j; A.vw += rr(-1, 1) * v * 1.4; B.vw += rr(-1, 1) * v * 1.4; if (v > .45 && (B.tok || 0) < T) { B.tok = T + .12; snd.play('tok', sat(v / 3)); } }
      }
    }
    L.forEach((o, i) => {
      const D = o.userData; if (!D.line && !D.fall) { /* запятая держится за букву слева */ const a = L[i - 1], A = a.userData, r = A.top * a.scale.x, dx = D.x0 - A.x0, dy = D.y0 - A.y0 - r, c = Math.cos(A.a), s = Math.sin(A.a); D.x = A.x + dx * c - dy * s - dx; D.y = A.y + dx * s + dy * c - dy; D.a = A.a; o.position.set(D.x0 + D.x, D.y0 + D.y, -5.9); o.rotation.z = D.a; D.q.rotation.set(0, A.w, 0); return; }
      const th = D.fall ? 0 : D.x / (9 * o.scale.x); o.position.set(D.x0 + D.x, D.y0 + D.y + (D.fall ? 0 : D.x * D.x / (2 * LINE)), -5.9); o.rotation.z = th; D.q.rotation.set(.04 * Math.sin(T * .9 + D.ph), D.w, D.a - th); if (D.line) D.line.visible = !D.fall;
    });
  }
  /* пальцем за букву */
  G.pickLetter = function (nx, ny) { const q = G.ray(nx, ny, -5.9); let best = null, bd = 1; for (const o of G.titleG.userData.L) { if (!o.userData.line) continue; const D = o.userData, k = o.scale.x, dx = (q.x - o.position.x) / Math.max(.3, D.hw * k + .12), dy = (q.y - o.position.y) / (.62 * k), d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = o; } } if (!best) return null; const D = best.userData; return { o: best, x: q.x - D.x, y: q.y - D.y, r: clamp((q.y - best.position.y - D.top * best.scale.x) / best.scale.x, -1, 0), t: 0 }; };
  G.titleUi = (saved) => ui.title(true, saved, () => { snd.init(); snd.play('tap'); G.begin(); }, () => ui.paper({ title: 'Всё сначала?', text: 'Улов, деньги и все знакомые уплывут.' + (LC.cloud.on ? ' На всех твоих устройствах.' : ''), acts: [['Не надо', 'yellow', 0], ['Начать заново', 'red', 1]] }).then((v) => { if (!v) return; LC.wipe(); G.awayInfo = null; G.dress(); ui.sync(); G.titleUi(false); }));
  G.toTitle = function (saved) {
    G.mode = 'title'; G.set('pier'); pier.lookAt({ yaw: 0, pitch: .06 }, 99); pier.look.free = false; G.buildTitle(); G.titleUi(saved);
    const Q = LC.Q; LC.Q = .85; const p = G.dang = new LC.Person({ sp: pick(['plankton', 'dachnik', 'student', 'courier']), seed: 1 + LC.rnd.int(0, 9999), v: '', k: 1 }); LC.Q = Q; p.k *= .92; p.mesh.scale.setScalar(p.k); p.setPose('dangle', .35); pier.scene.add(p.root); p.mesh.castShadow = true; rig(p); G.dh = new LC.Hang(p, { line: .52, face: faceOf(p) }); G.dh.at.copy(pier.rod.tip); G.dh.at.y -= .52; G.dh.reset(); G.kick = 2.5;
  };
  G.begin = async function () {
    if (G.mode !== 'title') return; G.mode = 'intro'; ui.title(false); const L = G.titleG.userData.L.slice().sort(() => LC.rnd.next() - .5), p = G.dang;
    G.letter = null; G.grab = null; G.dh.let(); const hello = { youth: 'А куда это?!', student: 'Я тут вишу вообще-то.', uncle: 'Полегче!' }[snd.actor(p.info)] || 'А куда это?!';
    snd.person(p.info, hello); ui.say(() => p.crown(V3()), hello, { sec: 1.3 }); p.scare = 1; p.setPose('struggle'); G.dh.push(rr(-1, 1), 1, 0, rr(-3, 3));
    L.forEach((q, i) => LC.after(.12 + i * .07, () => { const D = q.userData; D.fall = true; D.vy += rr(0, .9); D.vx += rr(-.5, .5); D.va = rr(-5, 5); D.vw = rr(-4, 4); LC.after(.9, () => { q.visible = false; if (i % 3 === 0) { pier.splash.burst(q.position.x, .1, q.position.z, 6, 2.6, .07); snd.play(i % 2 ? 'splish' : 'splash'); } }); }));
    await wait(.7); G.dang = G.dh = null; pier.load = null; pier.rod.twang(-5); snd.play('whoosh'); const a = p.root.position, fly = LC.toss(p, V3(a.x + rr(-.3, .3), -.3, a.z - 1.3), .8, [-5, 1, rr(-2, 2)]); G.air = p; await tw(.8, (t, k) => fly(k), (t) => t); G.air = null; pier.splash.burst(a.x, .1, a.z, 16, 3.4, .09); snd.play('splash'); p.dispose(); await wait(.6); pier.scene.remove(G.titleG); G.titleG.traverse((q) => { if (q.geometry) q.geometry.dispose(); }); G.titleG = null;
    ui.top.hidden = false; G.night = LC.hourName() === 'night'; const w = G.awayInfo; G.toPier(); if (w && w.min > 20 && (w.purse > 0 || w.gena)) { await ui.paper({ title: 'Пока тебя не было', img: w.gena ? 'gena2' : 'home', text: [w.purse > 0 ? T.fmt(T.tank.visit, { n: Math.max(1, Math.round(w.min / 14)), m: LC.num(w.purse) }) : '', w.gena ? 'Второй Геннадий наловил: ' + w.gena + '. Сложил в ведро. Молчит.' : ''].filter(Boolean).join(' ') }); G.refill(); }
    if (S().onHook) return G.resumeCatch();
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
  G.open = function (what, tab, focus) {
    if (ui.veil || (G.mode !== 'pier' && G.mode !== 'panel')) return; G.mode = 'panel'; G.hang(); ui.dock(false); ui.hint(null); ui.act(null); ui.hush(); const wide = G.w > G.h, bye = () => { G.mode = 'pier'; pier.lookAt('sea', 4.5); ui.dock(true); ui.sync(); G.afterPanel(); };
    if (what === 'radio') {
      pier.lookAt(wide ? { yaw: -1.73, pitch: -.34, x: .66, z: .28, fov: .76 } :
        { yaw: -1.29, pitch: -.35, x: .1, z: .44, fov: .96 }, 4);
      LC.ether.open(bye, tab, focus);
    }
    if (what === 'shop') { const s = pier.SPOT.kiosk; pier.lookAt(wide ? { yaw: s.yaw - .34, pitch: s.pitch, x: s.x, z: s.z, fov: .95 } : { yaw: s.yaw, pitch: s.pitch - .3, x: s.x, z: s.z, fov: 1.02 }, 5); ui.shop(tab, bye); if (!G.hiZ || LC.time.t - G.hiZ > 25 || S().flags.counter != null) {
      G.hiZ = LC.time.t;
      const panel = ui.panel;
      LC.after(.55, () => {
        if (ui.panel !== panel || ui.veil || snd.speaking()) return;
        const st = S(), f = st.flags;
        let line = f.counter;
        if (line == null && !f.receipt && st.caught >= 2 && !st.album.admiral) { line = 0; f.receipt = 1; }
        if (line == null && st.bucket.some((r) => r.sp === 'diver')) line = 10;
        if (line == null && st.bucket.some((r) => r.sp === 'photographer')) line = 11;
        if (line == null && LC.forecast() === 'mail' && chance(.5)) line = 9;
        if (line == null && LC.tuesday()) line = 8;
        if (line == null) G.zina(tab === 'sell' && !st.bucket.length ? pick(T.zina.none) : pick(T.zina.hi));
        else {
          delete f.counter; LC.save();
          G.zina(T.counter[line]);
          if (line === 0) {
            let time = 0;
            for (let i = 1; i < 4; i++) {
              time += Math.max(3, snd.duration(T.counter[i - 1])) + .6;
              LC.after(time, () => { if (ui.panel === panel && !ui.veil && !snd.speaking()) G.zina(T.counter[i]); });
            }
          }
        }
      });
    } }
    if (what === 'bucket') { const s = pier.bucketSpot(wide ? 1 - Math.min(560, G.w * .54) / G.w : 1); pier.lookAt(wide ? { yaw: s.yaw, pitch: s.pitch, x: s.x, y: s.y, z: s.z, fov: s.fov } : { yaw: s.yaw, pitch: s.pitch - .24, x: s.x, y: s.y, z: s.z, fov: s.fov }, 5); ui.bucket(bye); }
    if (what === 'baits') ui.baits(bye);
    if (what === 'album') { pier.lookAt({ yaw: -.3, pitch: -.35 }, 4); ui.album(bye, tab); }
    if (what === 'below') { pier.lookAt(wide ? { yaw: -.62, pitch: -.92, fov: .9 } : { yaw: -.32, pitch: -1.2, fov: .95 }, 5); snd.play('gone'); ui.below(bye); LC.after(.7, () => { if (ui.panel && ui.panel.id === 'below') G.belowSay(pick(T.below.hi)); }); }
  };
  G.afterPanel = function () { if (G.rodTalk !== undefined) { const n = G.rodTalk; G.rodTalk = undefined; LC.after(.7, () => { if (G.mode === 'pier') { pier.lookAt('gena', 4); G.gena(T.gena.rod[n]); LC.after(3.4, () => { if (G.mode === 'pier' && pier.look.spot === 'gena') pier.lookAt('sea', 4); }); } }); } };

  /* кто где говорит */
  const headOf = (f, y) => () => { const v = f.root.getWorldPosition(V3()); v.y += y; return v; };
  const at = { gena: () => headOf(pier.gena, 1.62)(), zina: () => { const v = V3(); pier.kiosk.zina.b.head.getWorldPosition(v); v.y += .78; return v; }, phone: () => { const v = pier.phone.getWorldPosition(V3()); v.y += 1.66; return v; }, radio: () => { const v = pier.props.radio.getWorldPosition(V3()); v.y += .3; return v; }, below: () => V3(-.35, .62, -.55) };
  const talkF = (f, d) => { if (!f) return; f.talk = 1; clearTimeout(f._t); f._t = setTimeout(() => { f.talk = 0; }, d * 1000 + 100); };
  G.gena = (t) => { if (G.scene !== 'pier') return; ui.say(at.gena, t, { key: 'gena' }); talkF(pier.gena, snd.gena(t) || t.length * .06); };
  G.zina = (t) => { const low = G.w > G.h && G.h < 480; ui.say(low ? () => at.zina().add(V3(0, -1.5, 0)) : at.zina, t, { key: 'zina', kind: 'big', flip: low }); talkF(pier.kiosk.zina, snd.zina(t) || t.length * .06); };
  G.belowSay = (t) => { ui.say(at.below, t, { key: 'below', kind: 'dark' }); snd.below(t); };
  G.radio = () => LC.ether.play(LC.tide.tune(), 'radio', true);
  G.sold = (list) => { const f = S().flags; f.gone = (f.gone || []).concat(list.map((r) => Object.assign({}, r, { sold: 1 }))).slice(-8); G.refill(); if (ui.panel) ui.badges(); LC.save(); };
  G.mute = () => { const m = !snd.muted; snd.init(); snd.mute(m); S().mute = m ? 1 : 0; ui.muteIcon(m); LC.save(); };

  /* потрогать пирс */
  const TOUCH = [
    ['signal', () => LC.weather?.signalPoint?.(), .53],
    ['gena', () => headOf(pier.gena, .8)(), .62], ['zina', () => at.zina().add(V3(0, -.7, 0)), .8], ['bucket', () => pier.bucket.getWorldPosition(V3()).add(V3(0, .2, 0)), .34], ['phone', () => pier.phone.getWorldPosition(V3()).add(V3(0, .5, 0)), .42], ['radio', () => pier.props.radio.getWorldPosition(V3()).add(V3(0, .1, 0)), .26],
    ['home', () => pier.home.g ? pier.home.g.getWorldPosition(V3()).add(V3(0, 1.5, 0)) : null, 1.5], ['sun', () => pier.sun.sun.position.clone(), 6], ['isle', () => pier.island.position.clone().add(V3(0, 3, 0)), 9], ['below', () => (S().flags.below ? V3(-.35, .55, -.55) : null), .3], ['gnome', () => (pier.dec.gnome ? pier.dec.gnome.position.clone().add(V3(0, .3, 0)) : null), .35], ['gena2', () => (pier.dec.gena2 ? headOf(pier.dec.gena2, .8)() : null), .6],
    ['sign', () => pier.sign.localToWorld(V3(0, 1.34, 0)), .55], ['buoy', () => pier.buoy.position.clone().add(V3(0, .3, 0)), .5], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ['cloud' + i, () => pier.clouds[i].position.clone(), 3.2])
  ];
  /* всё, что ткнули, вздрагивает */
  const JOLT = { gena: () => LC.jelly(pier.gena.root, .55), gena2: () => LC.jelly(pier.dec.gena2.root, .55), zina: () => LC.jelly(pier.kiosk.zina.root, .55), home: () => LC.jelly(pier.home.g, .35), sun: () => { LC.jelly(pier.sun.sun, .6); LC.jelly(pier.sun.moon, .6); }, isle: () => LC.jelly(pier.island, .22), gnome: () => LC.jelly(pier.dec.gnome, .8), radio: () => LC.jelly(pier.props.radio, .8), phone: () => { LC.jelly(pier.phone, .3); pier.phone.userData.sw && pier.phone.userData.sw.kick(2.2); }, bucket: () => pier.bucketKick(1.3) };
  const swing = (o, k, c, v) => { const D = o.userData; (D.sw || (D.sw = new LC.Spring(k, c))).kick(v); };
  const SELF = { sun: ['Горячее. Мягкое. С отпечатками.', 'Его опять повесили криво.', 'Не смотри долго. Оно тоже смотрит.'], isle: ['Просто остров. Лежит. Дышит.', 'Острова не моргают. Наверное.', 'Вчера он был дальше.'], gnome: ['Садовый человек. Стоит. Вчера стоял не тут.', 'Глаза нарисованные. Мокрые.'], night: ['Луна. С лицом. Лицо знакомое.'] };
  G.tapPier = function (nx, ny) {
    const k = P.sceneScale(nx, ny, pier.cam.aspect);
    nx *= k; ny *= k;
    const c = pier.cam, f = Math.tan(c.fov * Math.PI / 360); let best = null, bd = 1; for (const [id, get, r] of TOUCH) { const v = get(); if (!v) continue; const z = v.clone().sub(c.position).length(); v.project(c); if (v.z > 1) continue; const R = r / (z * f), d = Math.hypot((v.x - nx) * c.aspect, v.y - ny) / Math.max(R, .09); if (d < bd) { bd = d; best = id; } } if (!best) return; const st = S(), late = st.day > 12, sd = nx > 0 ? -1 : 1; if (JOLT[best]) JOLT[best](); if (best === 'sign') { swing(pier.sign, 110, 3.2, sd * 1.6); snd.play('tok', .9); return; } if (best === 'buoy') { swing(pier.buoy, 26, 1.1, sd * 4); snd.play('splish'); return; } if (/^cloud/.test(best)) { const o = pier.clouds[+best.slice(5)]; swing(o, 2.6, .5, sd * rr(2.6, 3.8)); LC.jelly(o, .5); snd.play('boing', .15); return; }
    if (best === 'signal') {
      LC.weather.nudge();
      const s = LC.tide.signal();
      if (s) { snd.play(s.fx); ui.hint(LC.reel.hints[s.sp]); G.tutT = 5; }
      return;
    }
    if (best === 'gena') { snd.play('tap'); G.gena(pick(late && chance(.5) ? T.gena.late : st.day > 4 && chance(.45) ? T.gena.odd : T.gena.base)); } else if (best === 'zina') G.open('shop', 'sell'); else if (best === 'bucket') G.open('bucket'); else if (best === 'home') G.home(); else if (best === 'below') G.open('below'); else if (best === 'gena2') G.gena(pick(T.gena.two));
    else if (best === 'phone') { if (pier.ringing) G.answer(); else { snd.play('pick'); ui.say(at.phone, 'Гудки. Кто-то дышит в такт.', { key: 'phone', kind: 'dim' }); } } else if (best === 'radio') G.open('radio'); else { const k = best === 'sun' && G.night ? 'night' : best, v = TOUCH.find((q) => q[0] === best)[1]; ui.say(v, pick(SELF[k]), { key: 'self', kind: 'dim' }); snd.play('bubble'); }
  };

  /* ------------------------------------------------------------------ */
  /* Заброс                                                               */
  /* ------------------------------------------------------------------ */
  G.cast = async function () {
    if (G.mode !== 'pier' || ui.panel || ui.veil) return;
    const st = S(), rod = pier.rod; G.mode = 'cast'; G.sky = LC.forecast();
    G.clue = null;
    if (LC.expedition && LC.tide.lock(LC.tide.signal())) LC.tide.arm(null);
    st.casts++; ui.big(null); ui.toasts.replaceChildren(); ui.dock(false); ui.hint(null); ui.act(null); ui.hush(); G.hang(); snd.init(); pier.look.free = false; pier.lookAt('sea', 8); const far = Math.abs(pier.look.yaw) > .5; if (far) await wait(.35);
    await tw(.36, (t) => { rod.swing = t; }, LC.ease.out); snd.play('cast'); const a = rod.end.clone(), b = V3(rr(-.5, .5), 0, -6.6); pier.hookHeld = true; rod.slack = .2; LC.tween(.2, (t) => { rod.swing = lerp(1, -.6, t); }, null, LC.ease.in);
    await tw(.66, (t, k) => { rod.end.set(lerp(a.x, b.x, k), lerp(a.y, LC.wave(b.x, b.z, LC.time.sm), k) + Math.sin(k * Math.PI) * 2.0, lerp(a.z, b.z, k)); }, (t) => t);
    snd.play('plop'); pier.splash.burst(b.x, .05, b.z, 16, 3.2, .07); ring(b.x, b.z, .5, 1); LC.tween(.5, (t) => { rod.swing = lerp(-.6, 0, t); }); pier.lookAt({ yaw: 0, pitch: -.22, z: -.1, fov: .62 }, 3.4); await tw(.5, (t) => { rod.end.y = LC.wave(b.x, b.z, LC.time.sm) - t * 1.2; });
    snd.play('dive'); await black(1, .28); G.dive();
  };
  const ring = (x, z, r, k) => { const u = pier.seaU.uFoam.value; LC.tween(1.1, (t) => u.set(x, z, r + t * .9, k * (1 - t)), null, LC.ease.out); };
  G.dive = function () {
    const st = S(), ch = st.charm; G.mode = 'under'; under.passed = !!st.flags.passed; under.linked = false; under.view = null; under.slow = 1; under.knock = false; under.lock = null; G.notes = G.notes || []; G.lastFriend = null;
    under.start({ signal: LC.tide.signal(), weather: G.sky ?? LC.forecast(st.casts - 1), up: st.up, hookVal: LC.val('hook'), sinkVal: LC.val('sink'), lampVal: Math.min(5, st.up.lamp), feeder: LC.has('feeder'), charm: ch, bait: st.bait, lineC: LC.LINEC[Math.min(4, st.up.line)][1], maxDepth: LC.maxDepth(), brave: (ch === 'duck' ? 1.4 : 1) * (LC.has('umbrella') ? 1.25 : 1), night: LC.hourName() === 'night', x: 0 });
    /* кто-то из отпущенных может ждать внизу */
    G.friendT = !LC.expedition && chance(.24) && LC.pickFriend(null, true) ? rr(5, 12) : 1e9; G.set('under'); ui.top.hidden = true; ui.deep(true, LC.maxDepth()); drops(); black(0, .45); G.deepest = 0; if (!st.tut) ui.hint(G.touch ? T.tut.under : 'Веди крючок мышью с зажатой кнопкой или стрелками. Отпусти, чтобы замереть.', true);
    if (LC.expedition) { ui.hint('По следу сигнала…'); snd.play('hull'); }
    G.tutT = 0;
  };
  under.roll = (z) => { const st = S(), f = st.flags; if (chance(.05) && st.casts > 6) { const L = st.friends.filter((q) => !LC.species[q.rec.sp].legend && (q.rec.z || 0) === z && st.casts - q.at > 2 && !under.list.some((o) => o.info.id === q.rec.id)); if (L.length) return pick(L).rec; } if (chance(.03) && f.gone && f.gone.length > 3) { const q = f.gone.find((r) => !LC.species[r.sp].legend && (r.z || 0) === z); if (q) { f.gone.splice(f.gone.indexOf(q), 1); return q; } } return LC.roll(z, under.list.map((o) => o.info.sp), under.o.weather); };
  under.noteReady = (z) => !G.notes.length && LC.nextNote(z) >= 0;
  G.lift = async function () { if (G.mode !== 'under') return; G.mode = 'lift'; ui.hint(null); ui.act(null); under.point(null); under.open = false; under.lock = 1; snd.play('up'); const y = under.hook.position.y; LC.tween(.75, (t) => { under.hook.position.y = y + t * 8; }, null, LC.ease.in); await wait(.42); await black(1, .3); G.leaveWater(); ui.top.hidden = false; await black(0, .4); ui.toast(LC.expedition ? 'Сигнал остался в приёмнике.' : pick(T.empty)); await G.after(false); };
  G.leaveWater = function () { pier.still(); S().best.depth = Math.max(S().best.depth, G.deepest); under.stop(); under.zoom = 0; under.lock = null; under.view = null; under.slow = 1; ui.deep(false); G.set('pier'); pier.look.x = pier.look.tx = 0; pier.lookAt('sea', 99); pier.rod.swing = 0; drops(); };

  /* события под водой */
  LC.on('say', (o, t, kind) => { if (G.scene !== 'under') return; ui.say(() => (under.live && !o.dead ? o.p.over(V3(), o.down) : null), t, { key: 's' + o.id, kind: kind === 'mumble' ? 'dim' : '', flip: o.down }); snd.person(o.info, t, kind === 'mumble' ? { vol: .43, wet: .3 } : { wet: .15, ambient: true }); });
  LC.on('live', (g, t) => { ui.say(() => (room.on && room.folk.includes(g) ? g.p.over(V3()) : null), t, { key: 'g' + g.rec.id }); snd.person(g.rec, t, { vol: .75, wet: .25 }); });
  LC.on('sfx', (n) => snd.play(n));
  LC.on('hand', (n) => { if (G.scene === 'pier') snd.play('hand' + n); });
  LC.on('stare', (on) => { if (on) { snd.play('gone'); ui.hush(); ui.toast(T.tank.night, null, 'plum'); } });
  LC.on('findHint', () => { ui.toast('Золотой ободок! Подведи крючок к пузырю.', null, 'yellow', 3.2); });
  LC.on('signal', (s) => {
    if (G.mode !== 'under') return;
    ui.hint('Замри. ' + T.sp[s.sp].n + ' рядом.');
    G.tutT = 2.8;
    if (ui.dp) ui.dp.lastChild.textContent = 'Сигнал найден';
    snd.play(s.sp === 'admiral' ? 'duck' : s.fx);
  });
  LC.on('zone', (z, old) => { snd.zone = z; if (G.mode !== 'under' || old === undefined || LC.expedition) return; const st = S(), k = 'z' + z; if (z > old) { snd.play('zone', z); ui.big(LC.zones[z].name, !st.flags[k] ? ['', 'Тут живут этажами.', 'Тут работают. Всегда.', 'Оно спит. Не шуми.', 'Ниже некуда. Говорят.', 'Небо. Но не то.'][z] : ''); st.flags[k] = 1; } });
  LC.on('lineEnd', () => { if (G.mode === 'under') { ui.toast(S().up.line >= 4 ? T.bottom : T.lineEnd, S().up.line >= 4 ? null : 'line' + Math.min(4, S().up.line + 1)); snd.play('thud'); } });
  LC.on('scared', () => { if (G.mode === 'under' && S().tut < 1) { ui.hint(T.tut.calm, true); G.tutT = 4; } });
  LC.on('drop', (kind, pos, depth) => { const z = under.zoneAt(pos.y);
    if (LC.tide.curios[kind]) {
      const n = LC.tide.find(kind), [title, img] = LC.tide.curios[kind];
      if (n) {
        snd.play(kind === 'letter' ? 'parcel' : 'stamp');
        ui.toast(title + '  ·  +' + n + '  ·  в альбоме', img, 'yellow');
      }
      return;
    }
    if (kind === 'note') { const i = LC.nextNote(z); if (i >= 0) { G.notes.push(i); LC.findNote(i); ui.toast('Бутылка. Внутри записка.', 'bottle'); snd.play('gift'); } } else { const n = Math.round([rr(1, 3), rr(3, 8), rr(9, 24), rr(30, 80), rr(90, 220), rr(150, 420)][z] * (kind === 'gold' ? 8 : 1)); LC.money(n, 'drop'); snd.play('money', n); const v = pos.clone(); v.y += .2; ui.say(() => v, '+' + LC.num(n), { sec: 1.1 }); } void depth; });
  LC.on('friend', async (o) => {
    const f = o.wasFriend; if (!f || G.mode !== 'under') return; const st = S(), fr = st.friends.find((q) => q.rec === f.info); if (!fr) return;
    if (o.friend === 'good') { const g = LC.giftFor(fr); o.say(T.by('gift', f.info), '', true); snd.play('gift'); LC.dropFriend(fr); await wait(1); G.giveGift(g); }
    else { o.say('Помнишь меня?', '', true); G.mode = 'cut'; under.open = false; under.point(null); await wait(1.1); snd.play('snap'); under.shake = 1; P.k.flash = .5; LC.tween(.4, (t) => { P.k.flash = .5 * (1 - t); }); LC.dropFriend(fr); st.snaps++; await wait(.5); await black(1, .3); G.leaveWater(); pier.tear(true); pier.hook.visible = false; ui.top.hidden = false; await black(0, .4); await ui.paper({ title: 'Перекусил!', text: T.fmt(T.revengeCut, { name: LC.nameOf(f.info) || LC.kindOf(f.info), g: LC.gen(f.info), why: fr.rough ? 'В прошлый раз было больно.' : 'В прошлый раз крючок был холодный.' }) }); pier.tear(false); snd.play('tok'); await wait(.35); await G.after(false); }
  });
  G.giveGift = function (g) { LC.takeGift(g); if (g.kind === 'money') { ui.toast('Подарок: ' + LC.num(g.n) + ' чешуи.', 'gift', 'yellow'); snd.play('money', g.n); } if (g.kind === 'soul') { ui.toast('Подарок: спасибо. Просто спасибо.', 'soul'); snd.play('soul'); } if (g.kind === 'note') G.pop = g.i; if (g.kind === 'bait') { ui.toast('Подарок: ' + LC.BAITS[g.id].name.toLowerCase() + '. Теперь твоя.', g.id, 'yellow'); ui.badges(); } if (g.kind === 'person') { ui.toast(T.fmt(pick(T.giftBring), { name: LC.nameOf(g.rec) || LC.kindOf(g.rec), g: LC.gen(g.rec) }), 'person:' + g.rec.sp + ':' + g.rec.seed + ':' + g.rec.v); G.refill(); } if (g.kind === 'note' && G.scene === 'under') { G.notes.push(-1); ui.toast('Подарок: бутылка с запиской.', 'bottle'); } };

  /* ------------------------------------------------------------------ */
  /* Клюнул!                                                              */
  /* ------------------------------------------------------------------ */
  LC.on('bite', (sw) => { if (G.mode === 'under') G.bite(sw); });
  G.bite = async function (sw) {
    G.mode = 'bite'; const st = S(), rec = sw.info; ui.hint(null); ui.act(null); under.point(null); under.open = false; under.slow = .35; under.shake = .7; ui.hush(); if (ui.upB) ui.upB.hidden = true; snd.play('bite'); snd.play('slow'); const hk = under.hook, an = under.anchor = { x: hk.position.x, y: hk.position.y };
    /* наживку едят в три укуса: летят крошки, крючок дёргается */
    let ate = 0; const nom = () => { const v = V3(), a = ate; ate++; hk.baitAt(v); LC.tween(.1, (t) => { if (!hk.bared) hk.eat((a + t) * .31); }); under.dust.puff(v.x, v.y, v.z + .12, ate === 1 ? 14 : 9, 1.1, .022, 1.1); snd.play('nom'); under.tug(-sw.side * rr(.8, 1.4), rr(-1.2, .5)); }; nom();
    LC.tween(.4, (t) => { under.zoom = t; }); P.k.flash = .35; LC.tween(.3, (t) => { P.k.flash = .35 * (1 - t); });
    const dur = (st.tut < 1 ? 2.4 : 1.25) * (st.charm === 'clock' ? 1.7 : 1); let good = false, over = false; const w = ui.tap(pick(T.slowmo), () => { if (!over) { good = true; stop(); } }); let stop; G.tapNow = () => { if (!over) { good = true; stop(); } };
    await new Promise((ok) => { stop = () => { over = true; tt.stop(); ok(); }; const tt = LC.tween(dur, (t, k) => { w.set(1 - k); if (k > ate * .36 && ate < 3) nom(); }, () => { over = true; ok(); }, (t) => t); }); G.tapNow = null; w.end(); snd.play(good ? 'hook' : 'nope'); under.slow = 1; /* подсекли: крючок рвётся вверх и хватает за одежду или за шапку */ sw.snag(); const y0 = an.y; LC.tween(.17, (t) => { an.y = y0 + (good ? .42 : .26) * t; }, null, LC.ease.out); under.tug(rr(-1, 1), good ? 2.6 : 1.4); snd.play('boing', good ? .8 : .4); if (good) { under.shake = 1; under.bub.puff(sw.x, sw.y - .1, -.1, 20, 2.3, .03, .9); } ui.big(good ? pick(T.hookGood) : pick(T.hookOk), '', 1.1); await wait(.95);
    under.lock = 1; snd.play('up'); const y = an.y; LC.tween(.8, (t) => { an.y = y + t * 9; }, null, LC.ease.in); await wait(.42); await black(1, .32); G.reel(rec, good); await black(0, .4);
  };

  /* ------------------------------------------------------------------ */
  /* Тянем                                                                */
  /* ------------------------------------------------------------------ */
  const learned = new Set();
  // Эти жесты задают только часть костей. На крючке сначала возвращаем
  // тело в позу пловца, иначе наклон от качки накапливается каждый кадр.
  for (const pose of ['wave', 'glass', 'jelly', 'fist', 'give']) {
    LC.POSE_HUNG[pose] = (b, t, k) => {
      LC.POSE.float(b, t);
      LC.POSE[pose](b, t, k);
    };
  }

  function reelHint(r) {
    ui.hint(null);
    const steer = G.touch ? 'Прижми палец к экрану со стороны стрелки.' : 'Тяни мышью по стрелке или зажми пробел и ← / →.';
    const help = {
      dash: steer, admiral: steer, traffic: LC.reel.hints.traffic, moon: LC.reel.hints.moon,
      float: 'Держи поплавок в золотой полоске — улов подплывёт быстрее.',
      echo: 'Отпусти натянутую леску. С той стороны тоже тянут.',
      beat: 'Тяни в такт. На паузе отпускай.'
    };
    const text = r.novice
      ? (G.touch ? 'Прижми палец к экрану.' : 'Держи кнопку мыши или пробел.') + ' Краснеет леска — отпусти.'
      : (r.legend || !learned.has(r.kind)) && help[r.kind];
    if (text) {
      learned.add(r.kind);
      ui.hint(text);
      G.tutT = r.tuesday ? 2.8 : 4.3;
    }
  }

  G.reel = function (rec, good) {
    G.leaveWater(); ui.big(null); ui.toasts.replaceChildren(); G.mode = 'reel'; snd.setPlace('reel'); ui.top.hidden = false;
    const Q = LC.Q;
    LC.Q = LC.lowEnd ? .72 : 1;
    const p = new LC.Person(rec);
    LC.Q = Q;
    p.mesh.castShadow = p.mesh.receiveShadow = true;
    pier.scene.add(p.root); rig(p);
    const r = G.r = LC.reel.make(rec, good);
    r.p = p; r.o = V3(); r.ck = r.spray = r.vx = 0;
    r.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    r.up = (p.peak.tip[1] - (p.m.neck || p.height * .62)) * p.k
      + p.height * p.k * (rec.sp === 'admiral' ? .26 : .155);
    r.say = r.legend ? 1.48 : .8;
    const role = snd.actor(rec);
    if (role && !snd.muted) snd.preload(role);
    pier.hookHeld = pier.rod.both = true;
    ui.rope(rec); reelHint(r);
    place(r, 0);
    r.hg = new LC.Hang(p, { line: 0, g: 4.4, air: 2.2, face: 0, turnMax: r.legend ? .49 : .76, lx: .48 });
    r.hg.reset(r.o);
    pier.lookAt({ yaw: 0, pitch: -.14, fov: .81 }, 5);
    G.hold = !!G.down;
    ui.ropeSet(r, pier.rod.crank);
  };

  function place(r, dt) {
    const z = -(2.74 + 3.64 * r.D);
    // В узком окне оставляем запас для борта ванны и развевающихся рук.
    const half = (pier.EYEZ - z) * Math.tan(pier.baseFov() * .81 * Math.PI / 360) * pier.cam.aspect;
    const portrait = pier.cam.aspect < 1;
    const x = r.side * Math.min(.38 + 1.44 * r.D, half * (portrait ? .43 : .55))
      - (portrait ? Math.min(.43, .165 * half) : 0);
    const lift = .034 * Math.sin(r.time * 4.3) + .05 * r.t - .088 * r.pulse;
    const y = LC.wave(x, z, LC.time.sm) + r.up + lift, o = r.o;
    if (!dt) { o.set(x, y, z); return; }
    const before = o.x;
    o.set(damp(o.x, x, 6, dt), damp(o.y, y, 12, dt), damp(o.z, z, 6, dt));
    r.vx = (o.x - before) / dt;
    pier.look.tp = -.13 - .13 * (1 - r.D);
  }

  function reelEvent(r) {
    const hg = r.hg, o = hg.m;
    switch (r.event) {
      case 'start':
        if (r.tuesday) snd.play('windClock');
        else if (r.kind === 'admiral') snd.play('quack');
        break;
      case 'warn':
        snd.play(r.bell ? 'bell' : r.kind === 'shy' ? 'pick' : 'tok', .55);
        break;
      case 'tack': case 'surge':
        snd.play('surge'); snd.play('splash');
        hg.push(-r.dir * 1.1, -.58, -1.32, r.dir * 2.9);
        pier.rod.twang(4);
        pier.splash.burst(o.x, .05, o.z, 13, 3.2, .08);
        break;
      case 'pop':
        snd.play('boing', .52); hg.push(0, .87, .84, r.dir * 1.26); pier.rod.twang(-3);
        break;
      case 'glide': snd.play('splish'); break;
      case 'tick': case 'stop': snd.play('tok', .32); break;
      case 'beat': snd.play('pick'); break;
      case 'tear': snd.play(r.bell ? 'bell' : 'creak'); break;
      case 'page':
        snd.play('page'); pier.rod.twang(-2);
        if (r.page < 3) reelHint(r);
        break;
      case 'rewind': snd.play('windClock'); break;
    }
  }

  function reelPose(r, dt) {
    const { hg, p, phase, kind, hold, t, pulse, time } = r, o = hg.m;
    const fight = pulse > .32 || t > .86 || phase === 'snag' || phase === 'dash';
    let pose = hold ? 'dangle' : 'float';
    if (kind === 'dash') pose = 'dog';
    if (kind === 'echo') pose = hold ? 'give' : 'fist';
    if (kind === 'beat') pose = phase === 'pull' ? 'dance' : 'dangle';
    if (kind === 'shy') pose = phase === 'shy' ? 'glass' : 'dangle';
    if (kind === 'traffic') pose = r.signal === 2 ? 'walk' : 'fist';
    if (kind === 'admiral') pose = phase === 'turn' ? 'wave' : 'sitfloat';
    if (kind === 'moon' || kind === 'float') pose = 'jelly';
    p.setPose(fight ? 'struggle' : pose, hold ? .7 : .2);
    p.scare = fight || phase === 'warn' ? 1 : 0;
    p.look(-r.side, hold ? .52 : .12);
    if (r.rec.sp === 'traffic') p.signal = r.signal;
    place(r, dt);
    hg.at.copy(r.o);
    hg.f.set(-r.vx * 1.56 + Math.sin(time * 9) * (fight ? 5 : 1), 0, -(1 + t + pulse * 1.9));
    hg.w += Math.sin(time * 6.3) * dt * (fight ? 15 : 3.7);
    hg.step(dt);
    pier.seaU.uFoam.value.set(o.x, o.z, .41 + .15 * pulse, .71);
    if ((r.spray -= dt) <= 0) {
      r.spray = fight ? .16 : hold ? .43 : .65;
      pier.splash.burst(o.x + rr(-.16, .16), .03, o.z + .1, fight ? 6 : 2, fight ? 2.5 : 1.3, .06);
      if (!fight && chance(.32)) snd.play('splish');
    }
  }

  function reelSpeech(r) {
    const rec = r.rec, mem = rec.mem || rec.sold;
    const remain = LC.reel.secondsLeft(r);
    if (remain < .88 || r.phase === 'tear' || snd.speaking()) { r.say = .38; return; }
    const rate = rec.v === 'huge' || r.tuesday ? .93 : 1;
    const fits = (s) => s && s !== r.lastLine && snd.hasLine(rec, s) && snd.duration(s) / rate + .3 < remain;
    const recorded = T.own(rec, 'say').filter(fits), short = snd.reaction(rec);
    let text;
    if (!r.lastLine && mem) text = T.by(rec.sold ? 'sold' : 'again', rec);
    else if (fits(short) && (!recorded.length || chance(.38))) text = short;
    else if (recorded.length && chance(.8)) text = pick(recorded);
    else text = T.by('pull', rec);
    if (text === r.lastLine || (snd.hasLine(rec, text) && !fits(text))) { r.say = 1.2; return; }
    r.lastLine = text;
    ui.say(() => (G.r === r && r.hg ? V3().copy(r.hg.h).add(V3(0, .2, 0)) : null), text, { key: 'r' });
    r.p.talk = 1;
    const duration = snd.person(rec, text);
    LC.after(duration + .1, () => { if (G.mode === 'reel' && G.r === r) r.p.talk = 0; });
    r.say = Math.max(rr(3.9, 5.3), duration + 1.4);
  }

  function reelStep(dt) {
    const r = G.r, rod = pier.rod, hold = !!(G.hold || G.keys[' ']);
    const keys = (G.keys.d ? 1 : 0) - (G.keys.a ? 1 : 0);
    const axis = keys || (G.down ? clamp(G.nx * 1.8, -1, 1) : 0);
    const outcome = LC.reel.step(r, dt, hold, axis);
    if (r.event) reelEvent(r);
    if (outcome) {
      const down = rod.down;
      LC.tween(.42, (v) => { rod.down = down * (1 - v); });
      r.p.signal = undefined; r.p.talk = r.p.scare = 0; r.p.look(0, 0);
      if (outcome === 'land') return G.land();
      ui.hush();
      return G.lost(outcome);
    }
    const rewind = r.phase === 'rewind';
    rod.bend = damp(rod.bend, r.t * .95 + r.pulse * .18, 10, dt);
    // Оставляем катушку ниже лица, особенно когда тянем влево.
    const lower = .27 + .245 * (1 - r.D) + Math.max(0, -r.lean) * .235;
    rod.down = damp(rod.down, lower, 8, dt);
    rod.lift = damp(rod.lift, hold ? .36 : .1 - r.pulse * .09, 6, dt);
    // В портрете нейтральное положение удочки правее крючка.
    // Держим лицо на виду, но даём махнуть через кадр при смене галса.
    rod.lean = pier.cam.aspect < 1 ? .32 + r.lean * (r.lean < 0 ? 1.05 : .42) : r.lean * .78;
    rod.reeling = hold || rewind;
    rod.slack = lerp(1.16, .04, sat(r.t * 1.6));
    if (rod.reeling) {
      rod.crank += dt * (rewind ? -12 : (r.phase === 'snag' ? .72 : 7.6) * Math.sqrt(Math.min(5, r.gear)));
      if ((r.ck += dt) > .086 && r.phase !== 'snag') { r.ck = 0; snd.play('crank'); }
    }
    snd.tension = r.t;
    if (!r.reduced) pier.shake = Math.max(pier.shake || 0, .18 * r.pulse, .27 * sat((r.t - .83) * 5));
    reelPose(r, dt);
    if ((r.say -= dt) <= 0) reelSpeech(r);
    ui.ropeSet(r, rod.crank);
  }
  G.restRod = () => { const rod = pier.rod; rod.reeling = rod.both = false; snd.tension = 0; LC.tween(.5, ((a, b, c) => (t) => { rod.bend = lerp(a, 0, t); rod.lift = lerp(b, 0, t); rod.lean = lerp(c, 0, t); })(rod.bend, rod.lift, rod.lean)); pier.seaU.uFoam.value.w = 0; };
  /* порвал леску и уплывает с крючком в шапке: грузило болтается сбоку */
  const cU = new THREE.Euler(), cS = V3(), cT = V3();
  G.lost = async function (why) {
    const r = G.r; G.mode = 'lost'; ui.rope(null); ui.hint(null); G.r = null; const st = S(); st.snaps += why === 'snap' ? 1 : 0; snd.play(why); G.restRod(); pier.hookHeld = false; pier.shake = why === 'snap' ? .9 : .3; pier.load = null; pier.rod.over = null; pier.rod.twang(why === 'snap' ? -9 : -5); r.p.drop(); r.p.hg = null; const torn = why === 'snap'; if (torn) { G.stuck = r.p; pier.tear(true); } const o = r.p.root.position, q0 = r.p.root.quaternion.clone(), q1 = new THREE.Quaternion(); G.air = r.p; LC.tween(.5, (t) => { if (G.air === r.p && !r.dv) r.p.root.quaternion.slerpQuaternions(q0, q1, t); }, null, LC.ease.back); ui.say(() => r.p.crown(V3()), why === 'snap' ? pick(['Свобода!', 'Ха!', 'Адью!']) : pick(['Пока-пока.', 'Ну, я пошёл.', 'Всего доброго.']), { sec: 1.4 }); r.p.scare = 0; r.p.setPose('wave'); const y = o.y; await wait(.9); r.dv = 1; r.p.setPose('crawl'); await tw(.6, (t) => { o.y = y - t * 1.3; o.z -= .02; r.p.root.rotation.x = -t; }); G.air = G.stuck = null; if (torn) pier.hook.visible = false; pier.splash.burst(o.x, .05, o.z, 10, 2.4, .07); snd.play('splash'); r.p.dispose(); ui.toast(pick(T[why]), why === 'snap' ? 'line' + Math.min(4, st.up.line) : 'hook' + Math.min(5, st.up.hook));
    if (r.q > 2.3 && why === 'snap') LC.after(2.2, () => ui.toast('Этот человек сильнее твоей удочки. Загляни в «Апгрейд».', 'rod:' + Math.min(5, st.up.rod + 1), 'yellow')); LC.save(); await wait(.7); if (torn) { pier.tear(false); snd.play('tok'); await wait(.35); } await G.after(false);
  };

  /* ------------------------------------------------------------------ */
  /* Вытащил: висит перед лицом и всё понимает                            */
  /* ------------------------------------------------------------------ */
  G.resumeCatch = function () {
    const st = S(), held = st.onHook;
    if (!held || G.mode !== 'pier') return;
    ui.dock(false); ui.hint(null); ui.act(null); ui.hush();
    G.sky = LC.forecast(Math.max(0, st.casts - 1));
    G.deepest = 0;
    LC.expedition = LC.tide.signal(held.rec.sp)?.sp || null;
    G.reel(held.rec, true);
    return G.land(held);
  };
  G.land = async function (held) {
    const r = G.r, p = r.p; G.mode = 'land'; ui.rope(null); ui.hint(null); ui.hush(); snd.play('splash'); snd.tension = 0; snd.setPlace('pier'); const hg = r.hg, o = r.o; pier.splash.burst(hg.m.x, .1, hg.m.z, 22, 4, .1); ring(hg.m.x, hg.m.z, .5, 1); p.setPose('dangle', 1); const rod = pier.rod; rod.reeling = rod.both = false; rod.show = true;
    const spot = G.hangSpot(p), a = o.clone(), l0 = rod.lift, b0 = rod.bend, n0 = rod.lean; pier.lookAt(spot.look, 5); hg.f.set(0, 0, 0); hg.face = faceOf(p); hg.front = .15; hg.turnMax = p.sp.long ? .6 : 0; hg.tk = 6; hg.tc = 1.5; hg.w = clamp(hg.w, -3, 3) + rr(-5, 5) * (p.sp.long ? .3 : /^(closet|face|meeting)$/.test(r.rec.sp) ? .45 : 1); rod.over = V3(spot.x, spot.y, spot.z); await tw(.62, (t, k) => { o.set(lerp(a.x, spot.x, t), lerp(a.y, spot.y, t) + Math.sin(k * Math.PI) * .32, lerp(a.z, spot.z, t)); hg.at.copy(o); hg.line = .7 * t; hg.g = lerp(4.4, LC.GMAN, t); hg.air = lerp(2.2, G.w > G.h ? .7 : 1.1, t); hg.side = lerp(3, spot.side, t); { const q = Math.min(1, k * 2.5); hg.lx = lerp(1, .32, q); hg.lz = lerp(.6, .16, q); } rod.lift = lerp(l0, 1, t); rod.bend = lerp(b0, .26, t); rod.lean = lerp(n0, 0, t); rod.slack = .04; });
    drops(.6, .9);
    if (held) {
      r.res = { isNew: !!held.first, rec: false, bonus: 0, variant: '' };
      r.rough = held.rough;
      G.clue = held.first ? LC.tide.signal(r.rec.sp) : null;
    } else {
      snd.play('fan');
      r.res = LC.toAlbum(r.rec);
      G.clue = LC.tide.landed(r);
      r.rough = sat(r.heat / Math.max(3, r.time * .45));
      S().onHook = { rec: r.rec, first: r.res.isNew, rough: r.rough };
    }
    r.kick = 3.4; r.wild = 0; r.talkT = .28; r.i = 0;
    const ownLines = T.own(r.rec, 'say');
    const freshLines = ownLines.filter((t) => t !== r.lastLine);
    const voiced = freshLines.filter((t) => snd.hasLine(r.rec, t));
    const first = pick(voiced.length && (r.res.isNew || chance(.68)) ? voiced : freshLines.length ? freshLines : ownLines);
    r.lines = [first, ...ownLines.filter((t) => t !== first)];
    G.mode = 'catch'; ui.card(r.rec, r.res, G.decide, S().tut < 1 ? T.tut.caught : ''); if (r.res.isNew || r.res.variant) snd.play('stamp'); if (r.res.bonus) { LC.money(r.res.bonus, 'new'); LC.after(.7, () => snd.play('money', r.res.bonus)); }
    if (S().tut < 1) S().tut = 1; if (S().caught % 3 === 1 && S().caught > 1) LC.after(2.6, () => { if (G.mode === 'catch' && !snd.speaking()) G.r && G.gena(T.by('gena', G.r.rec)); }); LC.save(true);
  };
  /* где висеть, чтобы влез в экран и не закрылся карточкой */
  G.hangSpot = function (p) {
    const wide = G.w > G.h, short = wide && G.h < 480, fk = wide ? .92 : .9, f = Math.tan(pier.baseFov() * fk * Math.PI / 360), H = (p.height * (p.sp.long ? 1.1 : 1)) * p.k + p.peakH + .2, top = short ? .56 : .84, cd = ui.cd, low = short ? -.92 : wide ? -.8 : Math.max(-.3, Math.min(.1, cd ? 1.04 - 2 * cd.offsetTop / G.h : -.24)), d = clamp(Math.max(H / (f * (top - low)), wide ? 0 : (p.wide() * 1.62 + .05) / (f * pier.cam.aspect)), 1.05, 3.6), vh = f * d;
    return { side: Math.max(.06, Math.min(vh * pier.cam.aspect * (wide ? .2 : .4), vh * pier.cam.aspect * .93 - p.round() * 1.1)), x: -vh * pier.cam.aspect * (wide ? .3 : .1), y: pier.EYE + vh * (top + low) / 2 + H / 2 - .2, z: pier.EYEZ - d, look: { yaw: 0, pitch: 0, fov: fk } };
  };
  /* сказать, пока висит: пузырь сбоку от крючка, чтобы не закрывал ни шапку, ни лицо */
  G.cry = function (t) { const r = G.r; if (!r || !r.hg) return; ui.say(() => (G.r === r && r.hg ? r.p.lips(V3()) : null), t, { key: 'r', who: r.p }); r.p.talk = 1; LC.after((snd.person(r.rec, t) || .8) + .1, () => { r.p.talk = 0; }); r.talkT = Math.max(r.talkT, 3.5); };
  /* качнулся об удочку: стукнулся и отлетел, удочка дрогнула. Насквозь не проходит ни живот, ни рука с гантелей: он либо за удочкой, либо слева от неё */
  const cN = V3(), cR = V3(), cB = V3(), RP = [];
  function bumpRod(hg) {
    const rod = pier.rod, p = hg.p, m = hg.m; if (!rod.f) return; for (let i = 0; i <= 20; i++) RP[i] = rod.f(.16 + .042 * i); p.root.updateMatrixWorld(true); let deep = 0;
    for (const s of LC.blobs(p, true)) {
      let d = .6, x = 0, y = 0, z = 0, ux = -1, uy = 0; for (let i = 1; i <= 20; i++) { const a = RP[i - 1], b = RP[i], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = clamp(((s.x - a[0]) * dx + (s.y - a[1]) * dy + (s.z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1), ex = s.x - a[0] - dx * t, ey = s.y - a[1] - dy * t, ez = s.z - a[2] - dz * t, l = Math.sqrt(ex * ex + ey * ey + ez * ez); if (l < d) { d = l; x = ex; y = ey; z = ez; const w = Math.hypot(dx, dy) || 1; ux = -dy / w; uy = dx / w; } }
      if (d >= .6) continue; const R = s.r + .03; let q = R - d; if (z > 0) { /* ближе к глазам, чем удочка */ const l = R - x * ux - y * uy, b = R + z; q = Math.min(l, b); if (q <= deep) continue; if (l < b) cB.set(ux, uy * .4, -.2); else cB.set(0, 0, -1); } else { if (q <= deep) continue; cB.set(x, y, z); }
      deep = q; cN.copy(cB).normalize(); cR.set(s.x - m.x, s.y - m.y, s.z - m.z);
    }
    if (!deep) return; m.addScaledVector(cN, Math.min(deep, .1)); const v = hg.vm.dot(cN); if (v >= 0) return; hg.vm.addScaledVector(cN, -v * 1.4); hg.w = clamp(hg.w - v * 5 * (cR.z * cN.x - cR.x * cN.z), -9, 9);
    if (v < -.5 && (G.bumpT || 0) < LC.time.t) { G.bumpT = LC.time.t + .25; rod.twang(-v * 1.6); snd.play('bonk', sat(-v / 3)); snd.play('tok', .6); p.scare = 1; LC.after(.4, () => { if (!G.grab) p.scare = 0; }); }
  }
  /* висит перед лицом: качается от ветра, иногда брыкается */
  function catchStep(dt) {
    const r = G.r, p = r.p, hg = r.hg, s = G.hangSpot(p), rod = pier.rod, T0 = LC.time.t; hg.at.set(damp(hg.at.x, s.x, 5, dt), damp(hg.at.y, s.y, 6, dt), damp(hg.at.z, s.z, 5, dt)); if (rod.over) rod.over.copy(hg.at); hg.side = s.side; hg.wind = pier.wind * 1.3;
    /* дрыгается, пока есть силы, потом повисает и отдыхает */
    if (!G.grab && (r.kick -= dt) < 0) { r.kick = rr(6, 10); r.wild = rr(1, 1.8); p.setPose('struggle'); hg.push(rr(-.7, .7), .5, rr(-.3, .3), rr(-2.4, 2.4)); rod.twang(2.2); snd.play('creak'); }
    if (r.wild > 0) { r.wild -= dt; hg.push(Math.sin(T0 * 8.6) * dt * 3.2, 0, Math.cos(T0 * 7) * dt * 1.2, Math.sin(T0 * 5) * dt * 9); if (r.wild <= 0) p.setPose('dangle', .8); } else if (p.pose === 'dangle') p.power = damp(p.power || 0, .07, .55, dt);
    rod.bend = damp(rod.bend, .2 + .055 * Math.min(4, hg.pull), 14, dt); pier.seaU.uFoam.value.w *= .95;
    if ((r.talkT -= dt) < 0) { const L = r.lines, x = r.i === 0 && r.rec.sold ? T.by('sold', r.rec) : r.i === 0 && r.rec.mem ? T.by('again', r.rec) : L[r.i % L.length]; r.i++; r.talkT = rr(5.5, 8.5); G.cry(x); }
  }
  G.decide = async function (what) {
    const r = G.r; if (G.mode !== 'catch' || !r) return; const st = S(), p = r.p, rec = r.rec, rod = pier.rod; G.mode = 'decide'; ui.hint(null); const wish = what === 'free' && LC.species[rec.sp].wish;
    const v = wish ? await ui.paper({ title: 'Золотой', img: 'person:' + rec.sp + ':' + rec.seed + ':', text: 'Отпустишь — исполню желание. Одно. Выбирай, рыба.', acts: T.wish.map((w, i) => [w, ['yellow', 'moss', 'plum'][i], i + 1]) }) : 0;
    const grantWish = () => { if (v === 1) { LC.money(3500, 'wish'); snd.play('money', 3500); ui.toast('Чешуя посыпалась с неба. Чья — не спрашивай.', 'scale', 'yellow'); } if (v === 2) { LC.soul(20); snd.play('soul'); ui.toast('Совесть чиста. Скрипит.', 'soul'); } if (v === 3) { st.flags.tueNext = 1; ui.toast('Завтра будет вторник. Никому не говори.', 'key', 'plum'); snd.play('gone'); } };
    /* снять с крючка и бросить: летит по дуге и кувыркается. Пустой крючок отскакивает */
    ui.card(null); ui.hush(); G.letGo(); const throwTo = async (to, sec, w, each) => { const fly = LC.toss(p, to, sec, w); r.hg = null; pier.load = null; pier.hookHeld = false; rod.show = false; rod.over = null; rod.twang(-4); snd.play('whoosh'); await tw(sec, (t, k) => { fly(k); if (each) each(k); }, (t) => t); }, back = () => { delete st.onHook; G.restRod(); pier.hookHeld = false; p.dispose(); G.r = null; }, a = r.hg.m.clone();
    if (what === 'free') {
      const t = LC.species[rec.sp].legend ? T.own(rec, 'rel')[0] : chance(.76) ? pick(T.own(rec, 'rel')) : T.by('promise', rec); G.cry(t); await wait(Math.max(1.35, snd.duration(t) / (rec.sp === 'tuesday' || rec.v === 'huge' ? .93 : 1) + .16)); p.talk = 0; ui.hush(); p.setPose('struggle'); pier.lookAt('sea', 5); LC.after(.3, () => p.setPose('wave')); await throwTo(V3(.3, -.35, -7), 1.05, [-6.5, 0, rr(-3, 3)], (k) => { rod.lift = lerp(1, .2, k); }); pier.splash.burst(.3, .1, -7, 18, 3.6, .09); ring(.3, -7, .5, 1); snd.play('splash'); back(); if (wish) grantWish(); const q = LC.release(rec, r.rough); snd.play('soul'); refund(q, rec, T.fmt('{Он|Она|Оно} тебя запомнил{|а|о}.', { g: LC.gen(rec) })); if (rec.mem.n > 2) LC.after(2, () => ui.toast('Ты отпускаешь ' + ['его', 'её', 'его'][LC.gen(rec)] + ' ' + rec.mem.n + '-й раз. Это уже отношения.')); await wait(.9);
    } else if (what === 'bucket') {
      const b = pier.bucket.position; p.setPose('struggle'); pier.lookAt('bucket', 6); await throwTo(V3(b.x, b.y + .3, b.z), .66, [rr(-7, -4), rr(-3, 3), rr(-3, 3)], (k) => p.root.scale.setScalar(lerp(1, .4, k))); back(); LC.toBucket(rec); G.refill(); pier.bucketAdd(); pier.bucketKick(2.6); pier.splash.burst(b.x, b.y + .3, b.z, 12, 1.7, .035); snd.play('splash'); snd.play('bonk'); if (st.bucket.length >= LC.val('bucket')) ui.toast(T.full, 'bucket' + Math.min(4, st.up.bucket)); await wait(1.25);
    } else {
      const side = what === 'home' ? 1 : -1; p.setPose('struggle'); await throwTo(V3(a.x + side * 3.4, a.y + .1, a.z + (side > 0 ? -.3 : 2.3)), .62, [rr(2, 5), 0, -side * 7]); back();
      if (what === 'home') { LC.nameOf(rec); LC.toTank(rec); snd.play('splish'); ui.toast(pick(['Теперь живёт у тебя. Уже ищет пульт.', 'Теперь живёт у тебя. Просит вай-фай.', 'Дома. Соседи принесли пирог. Мокрый.']), 'home'); } else { const n = Math.max(1, Math.round(LC.sellPrice(rec) * .8)); st.sold++; const q = st.album[rec.sp]; if (q) q.sold = (q.sold || 0) + 1; G.sold([rec]); LC.money(n, 'sell'); snd.play('money', n); ui.toast('Зинаида дотянулась с ларька. Дала ' + LC.num(n) + '.', 'scale', 'yellow'); } await wait(.7);
    }
    LC.save(true); await G.after(true);
  };
  function refund(q, rec, ending) {
    const f = S().flags;
    let message = '+' + q.soul + ' ' + LC.plural(q.soul, 'совесть', 'совести', 'совести') + '. ';
    if (q.fare) {
      message += 'В маршрутке до дна трое. За рейс +' + LC.num(q.fare) + ' чешуи.';
      snd.play('money', q.fare);
    } else if (LC.returnFee(rec) && !f.trips) {
      message += f.passengers === 1 ? 'Ещё двое, и маршрутка до дна заплатит тебе за рейс.' : 'В маршрутке до дна осталось одно место.';
    } else message += ending;
    ui.toast(message, q.fare ? 'scale' : 'soul', q.fare ? 'yellow' : 'dough');
  }
  G.freeFromBucket = function (r) { const st = S(), i = st.bucket.indexOf(r); if (i < 0) return; st.bucket.splice(i, 1); const q = LC.release(r, .1); snd.play('soul'); snd.play('splish'); refund(q, r, 'Человек ушёл пешком по дну.'); G.refill(); };

  /* ------------------------------------------------------------------ */
  /* После улова: время идёт, вокруг что-то происходит                    */
  /* ------------------------------------------------------------------ */
  G.after = async function (ok) {
    G.mode = 'after';
    const signal = LC.tide.signal(), skyBefore = G.sky;
    G.sky = null; LC.tide.arm(null);
    const st = S(), h = LC.nextHour(); if (!pier.look.spot || pier.look.spot !== 'sea') pier.lookAt('sea', 4); snd.night = h.to === 'night'; G.night = h.to === 'night';
    if (st.casts <= 1) { /* в первый раз небо не трогаем */ } if (h.to === 'night' && h.from !== 'night') sky(0, 'night'); else if (h.from === 'night' && h.to !== 'night') sky(1, G.moodOf()); else if (h.from !== h.to) pier.setMood(G.moodOf(), 5);
    if (h.newDay) { pier.day = st.day; pier.gnomeAt(st.day); pier.makeGena(clamp(.1 + st.day * .045, .12, 1)); if (st.flags.tueNext) { st.flags.tueNext = 0; st.flags.tue = st.day; } LC.after(st.flags.handSeen > 1 ? 1.4 : 4.6, () => { if (G.mode === 'pier' && !ui.veil && !ui.onAir) ui.big(LC.dayName(), LC.tuesday() ? 'За улов платят вдвое. Даже за знакомых.' : st.day === 2 ? T.dayJoke[0] : pick(T.dayJoke), 2.6); }); }
    if (G.pop !== undefined || (G.notes && G.notes.length)) { const L = (G.notes || []).slice(); G.notes = []; if (G.pop !== undefined) { L.push(G.pop); G.pop = undefined; } for (const i of L) { if (i < 0) continue; LC.findNote(i); await ui.paper({ title: 'Записка из бутылки', text: T.notes[i], small: 'Лежит в альбоме.', acts: [['Понятно', 'yellow', 1]] }); } }
    if (G.clue) {
      const s = G.clue, end = s.sp === 'tuesday';
      const next = end && LC.tuesday() ? 'Уже вторник. Теперь он будет возвращаться каждую неделю. По вторникам за улов платят вдвое.' : s.next;
      G.clue = null;
      await ui.paper({ title: s.titleFound, text: s.found, img: s.token, small: next, sfx: end ? 'windClock' : 'stamp',
        acts: [[end ? 'До завтра' : 'В журнал', 'yellow', 1]] });
    }
    LC.save(true); G.toPier();
    const run = G.run;
    await wait(.35);
    if (G.mode !== 'pier' || G.run !== run || ui.veil || LC.expedition) return;
    if (signal) {
      if (!ok) {
        ui.act([['Ещё попытка', 'yellow', () => { ui.act(null); LC.tide.arm(signal); G.cast(); }],
          ['Отдохнуть', 'dough', () => ui.act(null)]]);
      } else if (signal.sp === 'tuesday') {
        LC.ether.play('Ты вернул вторник. А теперь он знает, где ты живёшь.', 'below', true);
      } else if (LC.tide.stage() < LC.tide.signals.length && !st.flags.quietRadio && !st.heard.includes('a' + LC.tide.stage())) {
        LC.ether.play('a' + LC.tide.stage(), 'radio', true);
      }
      return;
    }
    if (skyBefore !== LC.forecast() && !st.flags.quietRadio && st.tut) {
      LC.ether.announce();
      if (st.caught >= 2 && !st.flags.firstWave) {
        st.flags.firstWave = 1; LC.save();
        ui.hint('Радио уловило сигнал. Загляни во «Вторник».'); G.tutT = 6;
      }
    } else G.event(ok);
  };
  function sky(day, mood) { const st = S(), n = st.flags.handSeen || 0; st.flags.handSeen = n + 1; if (n < 2) { pier.lookAt('sky', 3); LC.after(4.4, () => { if (G.mode === 'pier' && pier.look.spot === 'sky') pier.lookAt('sea', 3); }); } pier.swapSun(day, mood); }

  /* не больше одного происшествия за раз */
  G.event = function (ok) {
    const st = S(), f = st.flags, R = st.casts, big = !f.evAt || R - f.evAt > 2; const once = (k, c) => c && !f[k] && (f[k] = 1); LC.save();
    if (once('gena1', st.caught >= 1)) return LC.after(.8, () => { if (G.mode === 'pier' && !LC.expedition && !ui.veil) { pier.lookAt('gena', 3.5); G.gena(T.gena.base[0]); LC.after(4, () => { if (G.mode === 'pier' && pier.look.spot === 'gena') { pier.lookAt('sea', 3.5); ui.hint(st.bucket.length ? 'Людей из ведра покупает Зинаида. Ларёк сзади.' : ''); G.tutT = 6; } }); } });
    if (once('shop1', st.money >= 35 && !st.up.rod && !st.up.reel)) { ui.hint('Чешуи хватает на обновку. Загляни в «Апгрейд».'); G.tutT = 7; return; }
    if (once('below', st.soul >= 3)) return G.psst();
    if (once('order1', st.orders.length && st.sold > 1)) { ui.toast('У Зинаиды появился заказ. Платят больше.', 'shop', 'yellow'); return; }
    if (LC.expedition || ui.veil) return;
    if (st.caught >= 2 && !f.firstWave) { f.firstWave = 1; ui.hint('В радио кто-то скребётся. Ищи вкладку «Вторник».'); G.tutT = 6; return; }
    if (big) { f.evAt = R; const L = [['', 2.1]];
      if (R >= 4 && LC.ether.hasEvent()) L.push(['find', R - (f.findAt || 0) >= 9 ? 25 : 4.2]); const fr = LC.pickFriend(); if (fr) L.push(['visit', 2.4]); if (R > 4) L.push(['phone', 1.3], ['gena', 2], ['radio', 1.2]); if (st.day > 1) L.push(['shadow', .9], ['glitch', .9], ['stare', .6]); if (st.day > 3) L.push(['isle', .8]); if (st.day > 3 && st.money > 60 && R - (f.eyeAt || 0) > 16) L.push(['eye', 1.1]); const e = LC.rnd.weighted(L); if (e) return EV[e](fr, ok); f.evAt = R - 2; }
    else if (chance(.3)) EV.gena();
  };
  const EV = {
    gena() { const st = S(); G.gena(pick(st.day > 12 && chance(.5) ? T.gena.late : st.day > 3 && chance(.45) ? T.gena.odd : T.gena.base)); },
    radio() { if (!S().flags.quietRadio) G.radio(); },
    find() { S().flags.findAt = S().casts; LC.ether.event(); },
    phone() { pier.ringing = true; G.ringT = 0; G.ringN = 0; ui.act([['Ответить', 'sea', G.answer]]); },
    shadow() { LC.after(1, () => { if (G.mode !== 'pier') return; snd.play('gone'); const run = G.run; if (pier.look.spot === 'sea') pier.lookAt({ yaw: 0, pitch: -.36 }, 1.6); pier.bigShadow(() => { if (G.mode === 'pier' && G.run === run && !pier.look.spot) pier.lookAt('sea', 2); }); }); },
    glitch() { LC.after(rr(1, 3), () => { if (G.mode === 'pier') { pier.lookAt('sea', 4); pier.handGlitch(); } }); },
    stare() { pier.townStare = true; LC.after(25, () => { pier.townStare = false; }); },
    isle() { pier.lookAt('isle', 2.2); LC.after(1.5, () => { snd.play('gone'); LC.tween(1.2, (t) => { pier.isleEye = t; }, () => LC.after(1.6, () => LC.tween(.35, (t) => { pier.isleEye = 1 - t; }))); }); LC.after(5.2, () => { if (G.mode === 'pier' && pier.look.spot === 'isle') { pier.lookAt('sea', 3); G.gena('Не подавай виду.'); } }); },
    visit(fr) {
      // Не прячем посылку под забросом. К знакомому можно подойти позже.
      ui.act([[fr.kind === 'good' ? 'Гость с подарком' : 'Кто-то обижен', 'yellow', async () => {
        if (G.mode !== 'pier' || ui.veil || !S().friends.includes(fr)) return;
        G.mode = 'visit'; ui.act(null); ui.hint(null); ui.hush(); ui.dock(false);
        await G.visit(fr);
        pier.lookAt('sea', 4); LC.save(true); G.toPier();
      }], ['Потом', 'dough', () => ui.act(null)]]);
    }, eye() { G.skyHook(); }
  };
  /* шёпот из-под досок */
  G.psst = function () { snd.play('knock'); LC.after(1.2, () => { if (G.mode !== 'pier') return; pier.lookAt('below', 3); G.belowSay(T.below.first); ui.act([['Заглянуть', 'plum', () => G.open('below')], ['Не сейчас', 'dough', () => { ui.act(null); pier.lookAt('sea', 4); ui.hint('Захочешь заглянуть — нажми на совесть наверху.'); G.tutT = 5; }]]); }); };
  G.answer = async function () { if (!pier.ringing) return; pier.ringing = false; ui.act(null); snd.play('pick'); const st = S(), L = T.calls.map((x, i) => i).filter((i) => !st.calls.includes(i)), i = pick(L.length ? L : T.calls.map((x, q) => q)); if (!st.calls.includes(i)) st.calls.push(i); pier.lookAt('phone', 4); const run = G.run; await wait(.6); if (G.mode !== 'pier' || run !== G.run) return; ui.say(at.phone, T.calls[i], { key: 'phone', kind: 'dark', sec: 2.4 + T.calls[i].length * .06 }); const d = snd.phone(T.calls[i]) || 2; await wait(Math.max(3, d + 1.6)); if (G.run === run && G.mode === 'pier' && pier.look.spot === 'phone') { snd.play('pick'); pier.lookAt('sea', 4); } LC.save(); };
  G.hang = () => { pier.ringing = false; };

  /* отпущенный приплыл к пирсу: с подарком или с претензией */
  G.visit = async function (fr) {
    const st = S(), rec = fr.rec, nm = LC.nameOf(rec) || LC.kindOf(rec), g = LC.gen(rec);
    if (fr.kind === 'bad') {
      const fine = Math.min(Math.round(st.money * .16), Math.round(LC.price(rec) * 1.4) + 3);
      const opts = [['Выслушать', 'sea', 'listen'], ['Принять отзыв', 'dough', 'review']];
      if (fine > 0) opts.push(['Штраф ' + LC.num(fine), 'yellow', 'fine']);
      const k = await ui.paper({
        title: nm, img: 'person:' + rec.sp + ':' + rec.seed + ':' + (rec.v || ''),
        text: '«Меня отпустили. А крючок я до сих пор чувствую. Особенно в четверг».',
        small: 'Можно выслушать до конца или принять жалобу. За плохой отзыв до утра платят на десятую часть меньше.',
        acts: opts
      });
      LC.dropFriend(fr);
      if (k === 'listen') {
        snd.play('knock');
        await ui.paper({ title: 'Восемнадцать страниц', img: 'note',
          text: '«А ведь я тогда сам клюнул. Понимаешь, я просто хотел, чтобы меня кто-то вытащил». На последней странице след от круглой чашки.',
          small: 'Заявление отозвано. Ведро на месте.', acts: [['Прости', 'moss', 1]] });
      } else {
        if (k === 'fine') LC.money(-fine, 'fine');
        else st.stars = 1;
        snd.play('bad');
        await ui.paper({ title: T.fmt('{Он|Она|Оно} запомнил{|а|о}', { g }),
          img: k === 'fine' ? 'stamp' : 'star', text: T.fmt(T.revenge[k], { name: nm, g, n: LC.num(fine) }) });
      }
      return;
    }
    const Q = LC.Q; LC.Q = .7; const p = new LC.Person(rec); LC.Q = Q; p.pivot(p.hook); p.setPose('give'); p.mesh.castShadow = true; const o = p.root.position; o.set(-.55, -1.2, -3.1); pier.scene.add(p.root); G.vis = p; snd.play('splash'); pier.lookAt({ yaw: .12, pitch: -.2, fov: .85 }, 3.5); pier.splash.burst(-.55, .05, -3.1, 12, 2.6, .07); await tw(.6, (t) => { o.y = lerp(-1.2, LC.wave(o.x, o.z, LC.time.sm) + .42, t); }, LC.ease.back); G.visY = 1; const t = T.by('gift', rec); ui.say(() => (G.vis === p ? o.clone().add(V3(0, .42, 0)) : null), t, { sec: 3 }); p.talk = 1; const duration = snd.person(rec, t); await wait(Math.max(1.5, duration)); p.talk = 0; const gift = LC.giftFor(fr); LC.dropFriend(fr); G.giveGift(gift); snd.play('gift'); await wait(1.7); p.setPose('wave'); await wait(.8); G.visY = 0; await tw(.55, (k) => { o.y -= .05; }); snd.play('splash'); pier.splash.burst(-.55, .05, -3.1, 10, 2.2, .06); G.vis = null; p.dispose(); if (G.pop !== undefined && G.scene === 'pier') { const i = G.pop; G.pop = undefined; await ui.paper({ title: 'Записка из бутылки', text: T.notes[i], small: 'Лежит в альбоме.', acts: [['Понятно', 'yellow', 1]] }); }
  };

  /* с неба спускается крючок. На нём червяк: наверху тоже рыбачат */
  G.skyHook = async function () {
    const st = S(), rod = pier.rod, A = .38, X = -.12 - 3 * Math.sin(A), Z = pier.EYEZ - 3 * Math.cos(A); st.flags.eyeAt = st.casts; G.mode = 'eye'; ui.dock(false); ui.hint(null); pier.look.free = false; pier.lookAt({ yaw: A, pitch: .3 }, 2.2); snd.play('hand0');
    /* свою удочку опускаем, чтобы не мешала смотреть */
    LC.tween(.6, (t) => { rod.down = 2.4 * t; }, () => { if (G.mode === 'eye') rod.hidden = true; });
    const h = LC.makeHook(), line = new LC.Rope(6, 7, '#8a6240', LC.mat.still, {}); h.setGear({ hook: 2, sink: 0, lamp: 0 }); h.setBait('worm'); h.setLine('#8a6240'); h.scale.setScalar(3.1); pier.scene.add(h, line.mesh); let y = 13;
    const lay = () => { const t = LC.time.t, w = h.userData.bait; h.position.set(X + .05 * Math.sin(t * 1.3), y, Z); h.rotation.set(0, A + .3 * Math.sin(t * .6), .05 * Math.sin(t * 1.1)); const q = (h.top - .02) * 3.1, o = -Math.sin(h.rotation.z) * q; line.set((k) => [h.position.x + o * Math.cos(h.rotation.y) * (1 - k), y + q + k * 22, Z - o * Math.sin(h.rotation.y) * (1 - k)], () => .02); if (LC.time.tick) { w.rotation.z = .12 * Math.sin(t * 5.2); w.scale.set(1 + .05 * Math.sin(t * 6.1), 1 - .09 * Math.sin(t * 6.1), 1); } }; G.each = lay;
    await tw(3.2, (t) => { y = lerp(13, 2.5, t); }, LC.ease.out); pier.lookAt({ yaw: A, pitch: .04 }, 3); ui.hint(T.bigEye.hint, 'top'); const v = await new Promise((ok) => ui.act([['Клюнуть', 'red', () => ok(1)], ['Не клевать', 'dough', () => ok(0)]], true)); ui.act(null); ui.hint(null);
    const back = () => { rod.hidden = false; LC.tween(.7, (t) => { rod.down = 2.4 * (1 - t); }); };
    if (v) { snd.play('chomp'); await tw(.28, (t) => { pier.look.tx = -Math.sin(A) * 1.1 * t; pier.look.tz = pier.EYEZ - Math.cos(A) * 1.1 * t; y = 2.5 - .5 * t; }); await lids(1); snd.play('hook'); rod.hidden = true; pier.look.y = 1.72; pier.lookAt({ yaw: 0, pitch: -1.35, y: 15, z: -1.6, fov: 1.25 }, 1.6); G.each = null; h.visible = false; line.mesh.visible = false; await lids(0); snd.play('up'); await wait(2.2); snd.play('hand1'); await black(1, .6); const good = st.soul >= 8 || st.released > st.sold; await ui.paper({ title: T.bigEye.title, img: 'worm', text: good ? T.bigEye.high : T.bigEye.low, acts: [['Ой', 'yellow', 1]] }); let txt = ''; if (good) { const n = Math.round(30 + st.money * .12); txt = T.fmt(T.bigEye.highEnd, { n: LC.num(n) + ' чешуи' }); LC.money(n, 'eye'); } else { const n = Math.min(Math.round(st.money * .18), 6000); txt = T.fmt(T.bigEye.lowEnd, { n: LC.num(n) }); LC.money(-n, 'eye'); } pier.look.y = pier.EYE; pier.look.z = pier.EYEZ; pier.look.pitch = -.1; pier.lookAt('sea', 99); back(); await wait(.4); await black(0, 1); ui.toast(txt, null, 'dough', 5); }
    else { snd.play('no'); ui.toast('Наверху вздохнули.', null, 'plum'); await tw(1.6, (t) => { y = lerp(2.5, 14, t); }, LC.ease.in); back(); }
    G.each = null; pier.scene.remove(h, line.mesh); G.toPier(); pier.lookAt('sea', 3);
  };

  /* ------------------------------------------------------------------ */
  /* Дно и люк. За люком не конец, а просто ещё глубже                    */
  /* ------------------------------------------------------------------ */
  LC.on('hatch', (on) => {
    if (!on) { ui.act(null); under.knock = false; return; } if (G.mode !== 'under') return; const st = S(); under.knock = true; snd.play('knock'); if (!st.flags.knock) { st.flags.knock = 1; ui.big(T.bottom, '', 3); LC.save(); LC.after(3.2, () => { if (G.mode === 'under') ui.toast('Заперто. Кто-то под пирсом торгует ключами.', 'key', 'plum'); }); } else if (st.flags.key) ui.act([['Открыть ключом', 'yellow', G.openHatch]]); else ui.toast('Заперто. Ключ у того, кто под пирсом.', 'key', 'plum');
  });
  G.openHatch = async function () { if (G.mode !== 'under') return; const st = S(); G.mode = 'fall'; ui.act(null); ui.hint(null); under.open = false; under.point(null); under.lock = 1; st.flags.passed = 1; under.passed = true; LC.save(true); snd.play('thud'); ui.big(T.hatch.open[0], T.hatch.open[1], 3.4); under.view = { x: 1.7, y: under.BOT + .7, d: 3.4 }; await wait(2.4); under.view = null; G.fall(); };
  LC.on('pass', () => { if (G.mode === 'under') G.fall(); });
  LC.on('floor', () => { if (G.mode === 'under') ui.toast('Дальше через люк. Он справа.', 'key', 'plum'); });
  G.fall = async function () { G.mode = 'fall'; under.open = false; under.lock = 1; under.point(null); const h = under.hook.position, a = h.clone(); snd.play('dive'); LC.tween(.7, (t) => { h.lerpVectors(a, V3(1.7, under.BOT - .1, -.5), t); }, null, LC.ease.in); await wait(.3); await black(1, .4); under.through(); under.lock = null; under.minY = -1e9; under.open = true; G.mode = 'under'; G.waved = 0; G.himT = 1.2; drops(); snd.zone = 5; snd.play('zone', 5); ui.big(LC.zones[5].name, pick(T.hatch.sky), 2.4); await black(0, .6); };
  /* сосед снизу. Сидит вверх ногами и тоже ловит */
  function neighbour(dt) {
    const h = under.him; if (!under.passed || !h || under.hook.position.y > under.BOT - 2) return; const p = under.hook.position, d = Math.hypot(p.x - 2.35, p.y - (under.BOT - 7.2)), near = d < 3.4; G.himT -= dt;
    if (near && G.himT < 0) { G.himT = rr(7, 11); const t = pick(T.him.hi), at2 = () => (under.live ? h.over(V3(), true) : null); ui.say(at2, t, { key: 'him', kind: 'big', flip: 1 }); h.talk = 1; LC.after((snd.him(t) || 1) + .1, () => { h.talk = 0; }); }
    if (near && !G.waved && !ui.ac) ui.act([['Помахать', 'sea', () => { G.waved = 1; ui.act(null); h.setPose('wave'); LC.after(2.4, () => h.setPose('sit')); snd.play('gift'); const i = LC.rnd.int(0, T.him.wave.length - 1); LC.after(.8, () => { ui.toast(T.him.wave[i], null, 'plum'); if (i === 2) { const n = Math.round(rr(200, 700)); LC.money(n, 'him'); snd.play('money', n); } }); }]]); else if (!near && ui.ac && !under.atHatch) ui.act(null);
  }

  /* ------------------------------------------------------------------ */
  /* Дом                                                                  */
  /* ------------------------------------------------------------------ */
  G.home = async function (storyId) {
    if (G.mode !== 'pier' || ui.veil) return; const st = S(); G.mode = 'go'; ui.hush(); ui.dock(false); ui.hint(null); ui.act(null); G.hang(); pier.lookAt('home', 5); await wait(.45); await lids(1); room.enter(st.tank, Math.min(4, st.up.tank), LC.hourName() === 'night'); G.mode = 'room'; G.set('room'); ui.sync();
    const acts = { back: G.leaveHome, stories: () => LC.aquarium.open(), feed: () => { if (st.fed === st.casts) { ui.toast('Они сыты. Смотрят на крошки молча.'); return; } if (!st.tank.length) { ui.toast(T.tank.empty); return; } st.fed = st.casts; room.feed(); snd.play('water'); const n = Math.max(1, Math.round(LC.tankRate() * 12)); st.purse += n; ui.toast(pick(T.tank.feed), 'cookie'); LC.save(); ui.home(true, acts); }, purse: () => { const n = LC.takePurse(); if (n) { snd.play('money', n); ui.sync(); } else { snd.play('no'); ui.toast('Гости пока только дышат на стекло.'); } ui.home(true, acts); } }; G.homeActs = acts; ui.home(true, acts); if (!st.tank.length) ui.toast(T.tank.empty, 'home'); else if (!st.flags.home1) { st.flags.home1 = 1; ui.toast('Гости приходят смотреть и оставляют чешую. Чем реже жилец, тем больше.', 'scale', 'yellow', 7); } await lids(0);
    if (storyId && G.mode === 'room') LC.aquarium.open(storyId);
  };
  G.leaveHome = async function () { if (G.mode !== 'room') return; G.mode = 'go'; ui.home(false); ui.guest(null); await lids(1); room.leave(); G.set('pier'); pier.look.yaw = -1.4; pier.lookAt('sea', 4); G.refill(); G.toPier(); await lids(0); };
  G.tapRoom = function (nx, ny) {
    if (room.pick) { room.pick = null; ui.guest(null); ui.home(true, G.homeActs); return; } const g = room.tap(nx, ny); if (!g) { snd.play('pick'); return; } const st = S(), rec = g.rec, off = () => { room.pick = null; ui.guest(null); ui.home(true, G.homeActs); }; ui.home(false); snd.play('tap'); const L = T.own(rec, 'live'); if (L && L.length) g.speak(pick(L));
    ui.guest(rec, { stay: off, free: () => { LC.fromTank(rec); const q = LC.release(rec, 0); room.remove(rec); snd.play('soul'); refund(q, rec, 'Тапочки уплыли следом.'); off(); void st; }, bucket: () => { if (S().bucket.length >= LC.val('bucket')) { snd.play('no'); ui.toast(T.full, 'bucket' + Math.min(4, S().up.bucket)); return; } LC.fromTank(rec); LC.toBucket(rec); room.remove(rec); snd.play('splish'); ui.toast('Вещи собраны. Их не было.', 'bucket' + Math.min(4, S().up.bucket)); off(); } });
  };

  /* ------------------------------------------------------------------ */
  /* Палец, мышь, клавиши                                                 */
  /* ------------------------------------------------------------------ */
  G.pointer = function (kind, nx, ny) {
    const dx = nx - G.nx, dy = ny - G.ny; G.nx = nx; G.ny = ny; const m = G.mode;
    if (kind === 'down') { G.down = true; G.hold = m === 'reel'; G.moved = 0; G.t0 = performance.now(); if (m === 'under') under.point(nx, ny); else if (m === 'catch' && G.r && G.r.hg) G.catchHold(G.r.hg, nx, ny); else if (m === 'title' && G.dh && !G.catchHold(G.dh, nx, ny) && G.titleG) G.letter = G.pickLetter(nx, ny); return; }
    if (kind === 'move') { if (!G.down) return; G.moved += Math.hypot(dx * G.w / 2, dy * G.h / 2); if (m === 'under') under.point(nx, ny); else if (m === 'pier') { if (G.moved > 8) { pier.pan(dx * .75 * Math.min(1.4, G.w / G.h + .35), -dy * .5); ui.act && 0; } } else if (m === 'room') { if (G.moved > 8 && !room.pick) { room.pan(dx); room.stir(nx, ny, dx, dy); } } else if ((m === 'catch' || m === 'title') && !G.grab && !G.letter) { const hg = m === 'title' ? G.dh : G.r && G.r.hg; if (hg) hg.w += dx * 13; } return; }
    /* up */
    const tap = G.moved < 9 && performance.now() - G.t0 < 420; G.down = false; G.hold = false; under.point(null); if (G.letter) { const D = G.letter.o.userData; if (tap) { D.vx += rr(1.2, 2.2) * (nx > 0 ? -1 : 1); D.va += rr(-6, 6); D.vw += rr(-7, 7); snd.play('tok', .8); } else if (Math.abs(D.y) > .08) snd.play('boing', .4); G.letter = null; } const hg = G.grab && G.grab.hg; G.letGo(); if (!tap) return; if (m === 'title') { if (hg) { G.jab(hg, nx); const line = (chance(.6) && snd.reaction(hg.p.info)) || pick(['Ай!', 'Нажми на кнопку!', 'Я тут вишу вообще-то.', 'Не раскачивай.']); snd.person(hg.p.info, line); ui.say(() => (G.dh === hg ? hg.p.lips(V3()) : null), line, { key: 'dang', who: hg.p }); hg.p.talk = 1; LC.after(.6, () => { hg.p.talk = 0; }); } return; } if (m === 'pier') G.tapPier(nx, ny); else if (m === 'room') G.tapRoom(nx, ny); else if (m === 'catch' && G.r) G.poke();
  };
  /* мышь просто проводит: буквы разлетаются, а над тем, что можно взять, курсор — рука */
  G.hover = function (nx, ny) {
    const dx = nx - G.nx, dy = ny - G.ny, m = G.mode; G.nx = nx; G.ny = ny; let c = ''; if (m === 'title' && G.titleG) { const f = G.pickLetter(nx, ny); if (f) { c = 'grab'; const D = f.o.userData, w = dx * G.w / G.h; D.vx = clamp(D.vx + clamp(w * 9, -1.6, 1.6), -5, 5); D.vy = clamp(D.vy + clamp(dy * 7, -1.2, 1.2), -4, 4); D.va += clamp(w * 14, -2, 2) * (f.r < -.5 ? 1 : -.6); D.vw += clamp(w * 12, -2, 2); } else if (G.dh && over(G.dh, nx, ny)) c = 'grab'; } else if (m === 'catch' && G.r && G.r.hg && over(G.r.hg, nx, ny)) c = 'grab'; if (c !== G.cur) { G.cur = c; LC.cv.style.cursor = c; }
  };
  G.poke = function () { const r = G.r, t = (chance(.44) && r.rec.v !== 'blank' && snd.reaction(r.rec)) || T.by('poke', r.rec); if (!r.hg) return; G.jab(r.hg, G.nx); G.cry(t); r.talkT = 5; };
  G.key = function (k, on, rep) {
    G.keys[k] = on; if (rep) return; const m = G.mode; if (m === 'under') under.keys = [(G.keys.d ? 1 : 0) - (G.keys.a ? 1 : 0), (G.keys.w ? 1 : 0) - (G.keys.s ? 1 : 0)]; if (!on || ui.veil) return; if (k === 'Escape') { if (ui.veil) return; if (ui.panel) ui.close(); else if (m === 'pier' && LC.expedition) { LC.tide.arm(null); ui.hint(null); ui.badges(); }
    else if (m === 'story') LC.aquarium.close();
    else if (m === 'room') { if (room.pick) G.tapRoom(0, 0); else G.leaveHome(); } else if (m === 'under') G.lift(); return; } if (k === ' ') { if (G.tapNow) G.tapNow(); else if (m === 'pier' && document.activeElement && !/BUTTON/.test(document.activeElement.tagName)) G.cast(); }
  };

  /* ------------------------------------------------------------------ */
  /* Каждый кадр                                                          */
  /* ------------------------------------------------------------------ */
  G.update = function (dt) {
    const W = G.world(), tick = LC.time.tick, m = G.mode; G.t += dt;
    if (G.tutT > 0 && (G.tutT -= dt) <= 0) ui.hint(null);
    if (m === 'under') { const d = under.depthOf(under.hook.position.y); G.deepest = Math.max(G.deepest || 0, d); ui.depth(d); if ((G.friendT -= dt) < 0) { G.friendT = 1e9; const f = LC.pickFriend(null, true); if (f) { under.friendNext = { info: f.rec, kind: f.kind }; under.spT = 0; } } if (!S().tut && under.age > 5 && ui.hn && !G.calmed && under.list.some((o) => o.st === 'come' || o.st === 'sniff')) { G.calmed = 1; ui.hint(T.tut.calm, true); G.tutT = 5; } }
    if (m === 'under' && !LC.expedition) neighbour(dt);
    const rain = snd.ready && G.scene === 'pier' && G.weatherId() === 'rain';
    if (G.rain !== rain) { G.rain = rain; snd.rain(rain); }
    if (m === 'reel') reelStep(dt);
    /* кто висит, тот качается: крючок потом встаёт туда, где человек */
    grabStep(dt); const hr = G.r && G.r.hg; if (hr && m !== 'reel') { if (m === 'catch') catchStep(dt); if (G.r.hg) hr.step(dt); if (m === 'catch') bumpRod(hr); }
    if (G.dh && G.dang) { const h = G.dh, tip = pier.rod.tip; h.at.set(tip.x, tip.y - h.line, tip.z); h.wind = pier.wind * 1.6; if (m === 'title' && !G.grab && (G.kick -= dt) < 0) { G.kick = rr(5, 9); h.push(rr(-.5, .5), .35, rr(-.2, .2), rr(-2.4, 2.4)); G.dang.setPose('struggle'); pier.rod.twang(2); LC.after(1.2, () => { if (G.dang && G.mode === 'title') G.dang.setPose('dangle', .5); }); } else if (G.dang.pose === 'dangle') G.dang.power = damp(G.dang.power || 0, .1, .5, dt); h.step(dt); if (m === 'title') bumpRod(h); }
    const hold = (G.r && G.r.hg) || (G.dang && G.dh); pier.load = hold ? hold.h : null; if (G.titleG) lettersStep(dt); LC.jellyStep(dt);
    if (pier.ringing && G.scene === 'pier') { if ((G.ringT -= dt) < 0) { G.ringT = 2.3; snd.play('ring'); if (++G.ringN > 7) { pier.ringing = false; if (m === 'pier') ui.act(null); } } }
    if (tick) { if (G.r) { G.r.p.step(LC.time.sm); LC.needShadow = true; } if (G.vis) { G.vis.step(LC.time.sm); if (G.visY) G.vis.root.position.y = LC.wave(-.55, -3.1, LC.time.sm) + .42; } if (G.dang) G.dang.step(LC.time.sm); if (G.air) G.air.step(LC.time.sm); LC.tankTick(1 / 12 / 60); if (ui.hm) ui.homePurse(); }
    if (G.stuck) { const h = pier.hook; h.quaternion.setFromEuler(cU.set(2.2 + .12 * Math.sin(LC.time.t * 5.3), 0, .6 + .2 * Math.sin(LC.time.t * 7.1))); h.position.copy(G.stuck.crown(cS)).sub(h.hangOff(cT).applyQuaternion(h.quaternion)); } pier.hook.bare(!!pier.load || !!G.stuck); W.update(dt); if (G.each) G.each();
    if (tick) W.step(); if (G.dig && ui.veil && tick && LC.time.frame % 4 === 0) { if (!under.prebuild(LC.maxDepth())) G.dig = 0; }
    ui.bubbles(dt, G.cam(), G.w, G.h); snd.step(dt);
  };
  G.render = function () { const W = G.world(); W.apply(); P.render(W.scene, W.cam); };
  LC.on('money', () => { if (!ui.top.hidden) ui.sync(); }); LC.on('soul', () => { if (!ui.top.hidden) ui.sync(); });
  void smooth;
})();
