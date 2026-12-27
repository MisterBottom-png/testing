/* Привычки в воде. У каждой повадки есть наблюдаемый жест и польза для рыбака.
   Даже привереду можно выманить обычной печенькой, если немного подождать. */
(function () {
  'use strict';
  const LC = window.LC, { clamp } = LC;
  const type = {}, notes = {};
  function family(ids, name, text) {
    for (const id of ids.split(' ')) { type[id] = name; notes[id] = text; }
  }
  family('plankton queue meeting', 'school', 'Тянется за первым в очереди. Если один испугался, остальные мнутся рядом.');
  family('courier post trainer', 'sprint', 'Бросается вдогонку. Проведи наживкой перед носом и остановись.');
  family('baker babushka gribnik dachnik', 'taste', 'Сначала отломит крошку, потом попробует ещё. Не дёргай.');
  family('student tourist cosmonaut', 'sleep', 'Дремлет на ходу. Любимая наживка будит с первого раза.');
  family('lifeguard plumber', 'rescue', 'Спешит на помощь к испуганным. Движение крючка принимает за сигнал бедствия.');
  family('ticket buh face hand', 'stamp', 'Проверяет наживку дважды. Подержи неподвижно, пока не поставит печать.');
  family('photographer blogger bride ex', 'camera', 'Делает круг для хорошего ракурса. На миг замри перед снимком.');
  family('tamada gold', 'dance', 'Приближается зигзагом и кружится вокруг наживки. Не гоняйся за ним.');
  family('tv phone alarm', 'pulse', 'Плывёт короткими рывками. За звонком следует поклёвка.');
  family('diver miner', 'light', 'Идёт на свет. С фонарём видит наживку издалека.');
  family('psy upstairs closet nobody', 'mirror', 'Повторяет движения крючка. Остановись, и подойдёт ближе.');
  family('clown guard medium fisher you', 'blink', 'Стоит неподвижно. Когда моргнёшь, окажется на шаг ближе.');
  family('boss', 'hunt', 'Гоняется за планктоном. После обеда становится тяжелее и дороже.');
  family('admiral traffic moon tuesday', 'signal', 'Узнаёт волну приёмника. Выходит на связь только по приглашению.');
  const B = LC.habits = { type, notes };

  B.reset = (o) => {
    o.style = type[o.info.sp];
    o.phase = (o.info.seed % 61) * .1;
    o.detail = 0;
    o.lured = false;
    o.jam = o.gave = 0;
    o.from = null;
  };
  B.range = (o, base, U) => {
    if (o.style === 'signal') return 9;
    if (o.style === 'light') return base + .4 * U.up.lamp;
    if (o.style === 'sprint' && U.hv > .6) return base + 1.2;
    if (o.style === 'rescue' && U.shock > 1.5) return base + 1.45;
    if (o.style === 'sleep' && !o.love()) return base * .8;
    if (o.style === 'taste' && U.bait === 'cookie') return base + .35;
    return base;
  };
  B.swim = (o, T, dt, U) => {
    const f = o.style, t = T + o.phase, H = U.hook.position;
    if (o.friend || o.lured || o.sp.stare || o.boss) return false;
    if (f === 'sprint' && o.info.sp === 'post') {
      const letter = U.drops.find((d) => d.kind === 'note' || d.kind === 'letter');
      if (letter) { o.swim(letter.x - .42, letter.y - .15, -.64, 1.35, dt); o.p.setPose('give'); return true; }
    }
    if (f === 'rescue') {
      const lost = U.list.find((q) => !q.dead && q.st === 'flee' && q.fast && q !== o);
      if (lost) {
        o.swim(lost.x, lost.y + .5, lost.z - .28, 1.7, dt);
        o.p.setPose('frog'); o.p.look(Math.sign(lost.x - o.x), -.3); return true;
      }
    }
    if (f === 'mirror' && U.hv > .25 && Math.abs(o.x - H.x) < 3.8) {
      o.swim(clamp(o.x + U.vx, -6.4, 6.4), o.y + U.vy * .6, -.9, U.hv * .63, dt);
      o.p.setPose(o.sp.swim); o.p.look(Math.sign(H.x - o.x), 0); return true;
    }
    if (f === 'sleep' && Math.sin(t * .93) < -.12 && !o.love()) {
      o.vx *= .8; o.vy *= .8; o.y += .09 * dt * Math.sin(t * 2.2); o.p.setPose('sitfloat'); o.p.look(.1, -.8); return true;
    }
    if (f === 'pulse' && Math.sin(t * 4.4) < 0) {
      o.vx *= .3; o.vy *= .3; o.p.setPose('stand'); o.p.look(Math.sign(H.x - o.x), 0); return true;
    }
    if (f === 'light' && Math.sin(t * 3) > .97) U.bub.puff(o.x, o.y + o.h * .4, o.z + .16, 3, .36, .025, 1.4);
    return false;
  };
  B.pause = (o) => {
    if (o.style === 'signal') return 1.12;
    if (o.style === 'sprint' || o.style === 'rescue') return .22;
    if (o.style === 'sleep') return o.love() ? .25 : 1;
    return o.style === 'camera' ? .74 : .48;
  };
  B.notice = (o, U) => {
    const id = o.info.sp;
    if (o.sp.stare) return;
    if (o.style === 'camera') {
      o.p.setPose('glass');
      if (!o.detail && o.t > .45) {
        o.detail = 1; LC.emit('sfx', 'pick');
        U.bub.puff(o.x, o.y + .08, o.z + .22, 6, .65, .025, .48);
      }
    } else if (o.style === 'rescue' || id === 'admiral') o.p.setPose('wave');
    else if (o.style === 'stamp') o.p.setPose('knock');
    else if (o.style === 'pulse') {
      o.p.setPose('fist');
      if (!o.detail) { o.detail = 1; LC.emit('sfx', id === 'tv' ? 'static' : 'notice'); }
    } else if (id === 'traffic') { o.p.signal = o.t > .75 ? 2 : o.t > .4 ? 1 : 0; o.p.setPose('fist'); }
    else if (id === 'moon' || id === 'tuesday') o.p.setPose('sitfloat');
    else o.p.setPose('float');
  };
  B.approach = (o, tx, ty, d, dt, U) => {
    let v = .58 + o.sp.v * .56, z = -.08;
    const t = o.t, gap = clamp((d - .64) * 1.2, 0, 1);
    switch (o.style) {
      case 'sprint': v *= t < .76 ? 1.66 : 1.14; break;
      case 'rescue': v *= 1.38; ty += .22 * gap; break;
      case 'camera': ty += Math.sin(Math.min(t * 2.4, Math.PI)) * .5 * gap; z -= gap * .48; break;
      case 'dance': ty += Math.sin(t * 4.2 + o.phase) * gap * .44; v *= 1.35; break;
      case 'pulse': v *= Math.sin(t * 8) > 0 ? 2.12 : .23; break;
      case 'light': v *= 1 + .1 * U.up.lamp; break;
      case 'signal':
        v = 1.04;
        if (o.info.sp === 'admiral') { ty += .23 * gap * Math.sin(t * 4); o.roll.kick(.05 * Math.sin(t * 4)); }
        if (o.info.sp === 'traffic') { o.p.signal = 2; v *= 1.5; }
        if (o.info.sp === 'moon') { ty += gap * .45; z -= gap * .68; }
        if (o.info.sp === 'tuesday') v *= t % .82 < .35 ? .18 : 1.85;
        break;
    }
    if (o.love()) v *= 1.17;
    if (o.lured || o.friend || t > 3.5) v = Math.max(v, 1.15);
    o.p.setPose(o.style === 'dance' ? 'dance' : o.sp.swim);
    return o.swim(tx, ty, z, v, dt);
  };
  B.sniff = (o, U) => {
    if (o.style === 'stamp') o.p.setPose('knock');
    if (o.style === 'dance') o.p.setPose('dance');
    if (o.style === 'taste') o.p.setPose('give');
    if (o.info.sp === 'traffic') o.p.signal = 2;
    if (o.style !== 'taste' && o.style !== 'stamp') return;
    const n = o.int > .72 ? 2 : o.int > .27 ? 1 : 0;
    if (n > o.detail) {
      o.detail = n;
      U.tug(-.32 * o.side, -.38);
      if (o.style === 'taste') U.dust.puff(U.hook.position.x, U.hook.position.y - .23, .14, 4, .45, .012, .66);
      LC.emit('sfx', o.style === 'stamp' ? 'tok' : 'nom');
    }
  };

  /* В долго стоящей воде один из ближайших решается подплыть. Никакого
     броска в самый крючок при спуске. Наводка отменяется при смене глубины. */
  B.invite = (U, dt) => {
    if (!U.calm || U.biter || U.suitors()) { U.stillTime = 0; return; }
    U.stillTime += dt;
    if (U.stillTime < (LC.st.tut ? 3.5 : .85)) return;
    const H = U.hook.position;
    let best, dist = Infinity;
    for (const o of U.list) {
      if (o.dead || o.st !== 'roam' || o.friend || o.cool > .7) continue;
      const d = Math.hypot(H.x - o.x, H.y - o.y);
      if (d > 7 || o.sp.stare && d > 4.3) continue;
      const score = d - (o.love() ? 1 : 0) - (LC.st.album[o.info.sp] ? 0 : .65);
      if (score < dist) { best = o; dist = score; }
    }
    if (!best) return;
    best.lured = true; best.cool = 0; best.rest = false; best.boss = null;
    best.goal = [H.x - best.side * .88, H.y - .52, -.65]; best.gt = 5;
    U.stillTime = 0;
  };
  B.fear = (o, U) => U.nerve * ({rescue:1.55, sprint:1.35, signal:Infinity, camera:.95}[o.style] || 1);
})();
