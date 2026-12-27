/* Сопротивление у поверхности. Никаких таймеров браузера: движение тела,
   звук и подсказка смотрят на одни часы. Всё живёт только до конца улова. */
(function () {
  'use strict';
  const LC = window.LC, { clamp, sat, damp } = LC;
  const hints = {
    admiral: 'Тяни по стрелке. Веди палец или мышь влево и вправо, либо жми ← и → с пробелом.',
    traffic: 'Тяни на зелёный. На жёлтый и красный отпускай.',
    moon: 'Тяни и отпускай, чтобы поплавок оставался в лунном свете.',
    tuesday: 'На трёх листках повторятся манёвры ванны, светофор и лунный свет. При слове «Сорви!» отпусти, иначе время пойдёт назад.'
  };
  const styles = {
    drift: ['plankton', 'babushka', 'tourist', 'student'],
    dash: ['courier', 'trainer', 'gold', 'post', 'lifeguard'],
    snag: ['dachnik', 'gribnik', 'plumber', 'boss', 'hand', 'guard', 'miner', 'closet', 'diver'],
    beat: ['buh', 'ticket', 'queue', 'meeting', 'tamada', 'upstairs', 'alarm', 'phone'],
    shy: ['photographer', 'blogger', 'ex', 'clown', 'tv'],
    float: ['baker', 'bride', 'medium', 'cosmonaut', 'psy', 'nobody'],
    echo: ['fisher', 'you', 'face']
  };
  const kinds = {};
  for (const style in styles) for (const id of styles[style]) kinds[id] = style;
  const pages = ['admiral', 'traffic', 'moon'];
  const length = [1, 1.22, 1.5, 1.8, 2.12, 2.5];
  const legendSpeed = { admiral: .154, traffic: .156, moon: .111, tuesday: .084 };

  function make(rec, good) {
    const z = rec.z ?? LC.species[rec.sp].zone, novice = !LC.st.tut && !LC.st.caught;
    const legend = !!hints[rec.sp], tuesday = rec.sp === 'tuesday';
    const style = legend ? rec.sp : kinds[rec.sp] || 'drift';
    const gear = LC.val('reel'), q = LC.pullOf(rec) / LC.val('rod') * (good ? .90 : 1);
    // Даже за люком со старой палкой можно вытащить человека, если не спешить.
    const strength = clamp(Math.sqrt(q), .2, 2.25);
    const start = good ? .84 : 1;
    const speed = legend
      ? legendSpeed[style] * clamp(Math.pow(gear / LC.gearStep('reel', z).val, .34), .81, 1.26)
      : clamp(.18 * Math.pow(gear, .84) / length[z] / (.78 + .22 * strength), .08, .315);
    const rng = new LC.Rng(rec.seed ^ 0x7a46bd31);
    const r = {
      rec, good, novice, legend, tuesday, style, rng, q, strength, speed, gear, start, D: start,
      t: .26, time: 0, age: 0, waiting: true, loose: 0, over: 0, heat: 0,
      slackMax: (novice ? 5 : legend ? 2.85 : 3.7) * Math.min(LC.val('hook'), 2.5),
      chair: LC.has('chair'), bell: LC.charmOn('bell'), dir: rng.sign(),
      side: 0, lean: 0, page: 0, phase: '', hold: false, pulse: 0, flash: 0
    };
    nextPage(r);
    return r;
  }

  function phase(r, name, duration) {
    r.phase = name;
    r.left = r.period = duration;
    r.restFor = 0;
  }
  function nextPage(r) {
    r.kind = r.tuesday ? pages[r.page] : r.style;
    r.from = r.start * (r.tuesday ? (3 - r.page) / 3 : 1);
    r.to = r.tuesday ? r.start * (2 - r.page) / 3 : 0;
    r.D = r.from;
    r.age = 0;
    r.t = .26;
    r.rest = false;
    r.low = r.high = null;
    r.signal = null;
    r.turns = 0;
    switch (r.kind) {
      case 'admiral': phase(r, 'tack', 2.15); break;
      case 'traffic': light(r, 2); break;
      case 'beat': phase(r, 'pull', 1.28); break;
      case 'snag': case 'shy': case 'dash': calm(r); break;
      default: phase(r, 'free', 0);
    }
    band(r);
  }
  function calm(r) {
    const random = r.rng.range(0, .54);
    phase(r, 'cruise', (r.kind === 'dash' ? 1.35 : r.kind === 'shy' ? 1.58 : 2.2) + random);
  }
  function light(r, signal) {
    r.signal = signal; // Номер кости лампы в locals.js. Ноль сверху.
    const duration = signal === 2 ? r.rng.range(1.65, 2.15)
      : signal === 1 ? .65 + (r.bell ? .4 : 0) : r.rng.range(.94, 1.45);
    phase(r, ['red', 'yellow', 'green'][signal], duration);
  }
  function band(r) {
    if (r.kind !== 'float' && r.kind !== 'moon') return;
    const moon = r.kind === 'moon';
    const middle = .48 + (moon ? .165 * Math.sin(r.age * 1.21) : .064 * Math.sin(r.age * 1.64));
    const radius = moon ? (r.tuesday ? .148 : .169) : .225;
    r.low = middle - radius;
    r.high = middle + radius;
    // Подсказка разворачивается чуть раньше края, чтобы успеть отнять палец.
    if (r.t > middle + radius * .45) r.rest = true;
    if (r.t < middle - radius * .45) r.rest = false;
  }
  function transition(r) {
    switch (r.phase) {
      case 'cruise':
        phase(r, 'warn', .7 + (r.bell ? .45 : 0));
        r.event = 'warn';
        break;
      case 'warn':
        phase(r, r.kind, r.kind === 'snag' ? 1.4 : 1.18);
        r.event = r.kind === 'shy' ? 'glide' : 'surge';
        break;
      case 'snag': case 'shy': case 'dash':
        r.dir *= -1;
        calm(r);
        break;
      case 'pull': phase(r, 'rest', .7); r.event = 'tick'; break;
      case 'rest': phase(r, 'pull', 1.21); r.event = 'beat'; break;
      case 'tack': phase(r, 'turn', .92 + (r.bell ? .35 : 0)); r.event = 'warn'; break;
      case 'turn':
        r.dir *= -1;
        r.turns++;
        phase(r, 'tack', r.rng.range(1.85, 2.33));
        r.event = 'tack';
        break;
      case 'green': light(r, 1); r.event = 'warn'; break;
      case 'yellow': light(r, 0); r.event = 'stop'; break;
      case 'red': light(r, 2); r.event = 'beat'; break;
    }
  }

  // Во вторник каждый листок — свой отрезок лески. Опоздал с отрывом —
  // отматывается только текущий листок, пойманные дни остаются на месте.
  function calendar(r, dt, hold) {
    r.left -= dt;
    r.t = damp(r.t, .3, 5, dt);
    if (r.phase === 'tear') {
      if (!hold) r.torn = true;
      if (r.torn && r.left < r.period - .46) {
        r.page++;
        r.event = 'page';
        if (r.page === 3) return 'land';
        nextPage(r);
      } else if (r.left <= 0) {
        phase(r, 'rewind', .94);
        r.event = 'rewind';
      }
    } else {
      r.D = r.to + (r.from - r.to) * LC.smooth(0, 1, 1 - r.left / r.period);
      if (r.left <= 0) nextPage(r);
    }
  }

  function step(r, dt, hold, axis) {
    r.time += dt;
    r.event = '';
    r.flash = Math.max(0, r.flash - dt);
    r.pulse = Math.max(0, r.pulse - 2.2 * dt);
    r.lean = damp(r.lean, axis, 9.5, dt);
    const pressed = hold && !r.hold;
    r.hold = hold;
    // Время на чтение, пока игрок ещё не взялся за катушку.
    if (r.waiting) {
      if (!hold) {
        if (r.time < (r.novice || r.legend ? 7 : 3)) return;
        r.t = Math.max(0, r.t - .65 * dt);
        if (!r.t && (r.loose += dt) > r.slackMax) return 'slip';
        return;
      }
      r.waiting = false;
      if (r.legend) r.event = 'start';
    }
    if (r.phase === 'tear' || r.phase === 'rewind') return calendar(r, dt, hold);

    r.age += dt;
    if (r.period && (r.left -= dt) <= 0) transition(r);
    const { kind, age, strength, phase: p } = r;
    const steer = clamp(r.dir * r.lean * 1.5, -1, 1);
    const fast = steer > .32;
    const strain = (.108 + .116 * strength) * (r.chair ? .84 : 1);
    const effort = clamp(strain / .224, .66, 1.35);
    // gain — скорость подмотки. rise / ease — скорость изменения натяжения.
    let gain = hold ? 1 : -.035, rise = strain, ease = .69, safe = false;
    let swing = Math.sin(age * 1.35) * .37 * r.dir;

    switch (kind) {
      case 'drift': {
        const wave = Math.sin(age * 2.3 + r.rec.seed % 7);
        rise *= .64 + .14 * wave;
        gain = hold ? 1.06 - .24 * wave : -.025;
        swing *= .6;
        break;
      }
      case 'dash':
        swing = -r.dir * (p === 'dash' ? 1 : p === 'warn' ? .74 : .4);
        if (hold) {
          gain = (1 + .26 * steer) * (p === 'dash' ? (fast ? 1.58 : .3) : 1);
          rise *= p === 'dash' ? (fast ? .32 : 3) : 1 - .45 * steer;
        } else if (p === 'dash') gain = -.19;
        break;
      case 'snag':
        if (p === 'snag') {
          gain = 0;
          rise = 1.02 * effort;
          swing = -.18 * r.dir;
          if (!hold && (r.restFor += dt) >= .31) {
            r.D -= .08;
            r.event = 'pop';
            r.flash = .53;
            r.dir *= -1;
            calm(r);
          } else if (hold) r.restFor = 0;
        }
        break;
      case 'beat':
        swing = r.dir * Math.sin(age * 3.28) * .52;
        if (p === 'pull') {
          if (pressed && r.left > r.period - .49) r.flash = r.left;
          gain = hold ? (r.flash ? 1.79 : 1.34) : -.04;
          rise *= 1.12;
        } else {
          gain = hold ? .16 : 0;
          rise *= 2.35;
        }
        break;
      case 'shy':
        if (p === 'shy') {
          // В тишине сами плывут за наживкой. Для фотографии надо замереть.
          gain = hold ? -.24 : 1.39;
          rise *= 2.4;
          swing = 0;
          safe = true;
        }
        break;
      case 'echo':
        // Рыбак напротив повторяет движение с задержкой, тянет за двоих.
        rise *= 1.68;
        ease = .46;
        gain = hold ? .46 : r.t > .08 ? 1.96 : -.11;
        swing = r.lean * .64;
        break;
      case 'float': case 'moon': {
        const moon = kind === 'moon';
        const inside = r.t >= r.low && r.t <= r.high;
        rise = moon ? .345 * clamp(effort, .86, 1.18) : strain * 1.43;
        ease = moon ? .31 : .42;
        gain = inside ? (moon ? 1 : hold ? 1.48 : .77) : moon ? -.065 : (hold ? .46 : -.04);
        swing = (r.low + r.high - 1) * 1.55;
        break;
      }
      case 'admiral':
        swing = p === 'turn' ? .1 * r.dir : -.93 * r.dir;
        if (p === 'turn') {
          rise = .91 * effort;
          gain = hold ? -.34 : 0;
          safe = true;
        } else {
          rise = (fast ? .176 : .48) * effort;
          gain = hold ? (fast ? 1 : -.084) : -.025;
        }
        break;
      case 'traffic':
        swing = p === 'green' ? r.dir * .49 * Math.sin(age * 2.4) : 0;
        rise = (p === 'green' ? .19 : p === 'yellow' ? .31 : 1.4) * effort;
        gain = !hold ? 0 : p === 'green' ? 1 : p === 'yellow' ? 0 : -.8;
        safe = p !== 'green';
        break;
    }
    if (r.event === 'surge' || r.event === 'tack' || r.event === 'pop') r.pulse = 1;
    r.side = damp(r.side, swing, r.pulse > 0 ? 3.7 : 2.12, dt);
    r.t = clamp(r.t + dt * (hold ? rise : -ease), 0, 1.12);
    r.D = clamp(r.D - dt * gain * r.speed, r.to, r.tuesday ? r.from : 1.05);
    // Обязательная пауза не расходует запас крючка и не обнуляет его.
    // Бездействие через несколько циклов всё равно заканчивается сходом.
    if (hold || r.t >= .05) r.loose = 0;
    else if (!safe) r.loose += dt;
    r.over = r.t >= 1 ? r.over + dt : 0;
    if (r.t > .8) r.heat += dt;
    if (r.kind === 'moon' || r.kind === 'float') band(r);
    else if (kind === 'echo') {
      if (r.t > .68) r.rest = true;
      if (r.t < .16) r.rest = false;
    } else {
      if (r.t > .77) r.rest = true;
      if (r.t < .31) r.rest = false;
    }
    // Первая скрепка пружинит, пока осваиваешь хват.
    if (r.novice && !r.legend && r.over > .32) {
      r.over = 0;
      r.t = .29;
      r.rest = false;
      r.event = 'pop';
    }
    if (r.over > (r.legend ? .39 : .55)) return 'snap';
    if (r.loose > r.slackMax) return 'slip';
    if (r.D <= r.to) {
      if (!r.tuesday) return 'land';
      phase(r, 'tear', 1.16 + (r.bell ? .32 : 0));
      r.torn = false;
      r.low = r.high = r.signal = null;
      r.loose = r.over = 0;
      r.event = 'tear';
    }
  }

  const pull = (text, axis = 0, tone = 'go') => ({ hold: true, axis, text, tone });
  const letGo = (text, tone = 'wait') => ({ hold: false, axis: 0, text, tone });
  function guide(r) {
    const { phase: p, kind, t } = r;
    if (p === 'tear') return letGo(r.torn ? 'Есть листок!' : 'Сорви! Отпусти!', r.torn ? 'go' : 'stop');
    if (p === 'rewind') return letGo('Время назад…', 'stop');
    if (t >= .89) return letGo('Отпусти! Лопнет!', 'stop');
    if (kind === 'traffic') {
      if (p === 'green') return pull('Тяни!');
      return p === 'yellow' ? letGo('Отпусти!') : letGo('Стой!', 'stop');
    }
    if (kind === 'admiral' && p === 'turn') return letGo('Поворот! Отпусти!');
    if ((p === 'warn' && kind !== 'dash') || p === 'shy' || p === 'snag') {
      if (kind === 'shy') return letGo(r.rec.sp === 'photographer' ? 'Замри! Снимают' : 'Замри! Подплывает');
      return letGo(p === 'warn' ? 'Упрётся! Отпусти' : 'Зацеп! Не тяни');
    }
    if (r.loose > r.slackMax * .44) return pull('Тяни! Сорвётся!', 0, 'stop');
    if (p === 'rest') return letGo('Пауза! Отпусти');
    if (kind === 'echo') return r.rest ? letGo('Отпусти! Тянет сам') : pull('Натяни леску');
    if (kind === 'moon' || kind === 'float') {
      return r.rest ? letGo('Отпусти') : pull('Тяни');
    }
    if (r.rest) return letGo('Дай слабину', 'stop');
    if (kind === 'dash' || kind === 'admiral') {
      if (r.turns && r.D > r.from - .025) {
        return pull(r.dir < 0 ? '← Зажми слева' : 'Зажми справа →', r.dir);
      }
      return pull(r.dir < 0 ? '← Тяни влево' : 'Тяни вправо →', r.dir);
    }
    if (p === 'pull') return pull(r.flash ? 'В такт!' : 'Тяни в такт');
    if (r.flash) return pull('Свободно! Тяни');
    return pull(r.waiting ? 'Жми и держи' : 'Тяни');
  }

  // Считаем по самому быстрому ходу, чтобы голос не обрывался при подъёме.
  const maxGain = { drift: 1.3, dash: 2, beat: 1.79, shy: 1.39, echo: 1.96, float: 1.48 };
  function secondsLeft(r) {
    // Зацеп может отпустить прямо сейчас и ещё раз через 3,2 секунды.
    if (r.kind === 'snag') return Math.max(0, r.D - .08) / (r.speed + .08 / 3.2);
    return r.D / r.speed / (maxGain[r.kind] || 1);
  }
  LC.reel = { make, step, guide, hints, secondsLeft };
})();
