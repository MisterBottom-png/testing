/* То, что предсказывает радио. У моря всё буквально, вплоть до почты.
   Декорации лепим один раз, отдельно от улова, без игровой случайности. */
(function () {
  'use strict';
  const LC = window.LC, { S, pier, under, clamp, lerp, smooth, damp, wave } = LC;
  const W = LC.weather = {}, { sin, cos, PI } = Math;
  const cream = '#fff1cb', ink = '#302039', red = '#d4323d', gold = '#ffbf40';
  const clay = (n, lump = .004) => new LC.Sculpt(4100 + n, { lump, freq: 5 });
  function ball(sc, color, at, scale, gloss = 0, glow = 0) {
    sc.add(S.ball(10, 7), { color, at, scale, gloss, glow, lump: 0 });
  }
  function line(sc, color, path, r) {
    sc.add(S.tube(path, r, { radial: 6, segs: path.length * 2 }), { color, lump: .001 });
  }
  function mesh(sc) {
    const m = sc.mesh(LC.mat.still, { cell: .03, ao: .6 });
    m.castShadow = false;
    return m;
  }

  /* Плавная смена погоды поверх рассвета, заката и тумана. */
  const levels = { rain: 0, mail: 0, shoal: 0, odd: 0 };
  const tints = {
    rain: { top: '#486988', mid: '#88a7be', hi: '#b3c9ce', lo: '#82939e', sea: '#235469', crest: '#86bdc0', key: '#dbedff', rim: '#badde9', sky: '#cde4ed' },
    mail: { top: '#a7587e', mid: '#f0845b', hi: '#ffcb91', sea: '#385a78', crest: '#ffbf99' },
    shoal: { top: '#529caa', mid: '#8fdbcb', hi: '#deefbd', sea: '#156775', crest: '#85dfb6' },
    odd: { top: '#361f62', mid: '#8d4a90', hi: '#e8a7ac', lo: '#a76b87', sea: '#362b60', crest: '#b093ce', key: '#d3bfe8', rim: '#e3b2fb', sky: '#dcc3ea' }
  };
  const paint = {}, tint = new THREE.Color();
  for (const id in tints) {
    for (const key in tints[id]) {
      tints[id][key] = new THREE.Color(tints[id][key]);
      if (!paint[key]) paint[key] = new THREE.Color();
    }
  }
  W.colour = (base) => {
    const { rain, odd } = levels;
    const night = 1 - .935 * base.lamp;
    for (const key in base) {
      if (paint[key]?.isColor) paint[key].copy(base[key]);
      else paint[key] = base[key];
    }
    for (const id in levels) {
      if (levels[id] < .001) continue;
      const weight = levels[id] * (id === 'rain' ? .85 : id === 'odd' ? .77 : .51);
      for (const key in tints[id]) paint[key].lerp(tint.copy(tints[id][key]).multiplyScalar(night), weight);
    }
    paint.kI *= 1 - rain * .31 - odd * .17;
    paint.ff *= 1 - rain * .38 - odd * .2;
    paint.fn *= 1 - rain * .53;
    paint.lamp = Math.max(base.lamp, .32 * rain, .19 * odd);
    paint.sun = 1 - rain * .85;
    return paint;
  };

  /* Ветер складывает вчерашнюю газету в кораблик. Из щели кто-то выглядывает. */
  function boat() {
    const sc = clay(1);
    const fold = (pts, color, z) => sc.add(S.puff(pts, .05), { at: [0, .14, z], color });
    fold([[-.7,.26],[-.37,-.21],[.4,-.23],[.69,.2],[0,.05]], '#bd845c', -.11);
    fold([[-.42,-.07],[-.07,.6],[.39,-.07]], '#f2cea1', -.03);
    for (const i of [-1, 1]) {
      ball(sc, cream, [i * .06, .34, .07], [.069,.09,.062]);
      ball(sc, ink, [i * .049, .34, .123], .035);
    }
    fold([[-.7,.27],[-.37,-.22],[.1,-.22],[.02,-.04]], '#fce3a8', .125);
    fold([[.7,.24],[.39,-.23],[-.12,-.23],[-.03,-.05]], '#ffedca', .14);
    for (let i = 0; i < 3; i++) line(sc, '#9b7153', [[-.49+i*.035,.23-i*.04,.155],[-.25,.148-i*.032,.155]], .008);
    line(sc, '#794831', [[-.07,.32,0],[-.09,.92,0]], .019);
    sc.add(S.puff([[-.2,.09],[.19,.02],[-.2,-.088]], .049), { at: [.108,.855,0], color: red });
    return mesh(sc);
  }

  /* Один геометрический образец на целую стаю. */
  const dummy = new THREE.Object3D();
  function batch(scene, sc, count, material = LC.mat.still) {
    const m = new THREE.InstancedMesh(sc.geometry({ ao: 0 }), material, count);
    m.frustumCulled = false;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.visible = false; scene.add(m);
    return m;
  }
  function put(m, i, x, y, z, rx, ry, rz, sx, sy = sx, sz = sx) {
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    m.setMatrixAt(i, dummy.matrix);
  }

  /* У каждой капли есть точка удара. Колечки следуют за волной, как поплавок. */
  const drops = [];
  let streak, rings, below;
  function rainKit() {
    const sc = clay(2, 0), ring = clay(3, .003), bubble = clay(4, 0);
    sc.add(S.ball(5, 4), { scale: [.012,.108,.012], color: '#b6deeb', gloss: .78, glow: .16 });
    ring.add(S.torus(.17, .013, 12, 4), { color: '#d7eae4', gloss: .38, glow: .13 });
    bubble.add(S.ball(6, 4), { scale: [.025,.038,.025], color: '#c3e0ee', gloss: .86 });
    const n = LC.lowEnd ? 105 : 178, rng = new LC.Rng(91317);
    streak = batch(pier.scene, sc, n);
    rings = batch(pier.scene, ring, n);
    below = batch(under.scene, bubble, LC.lowEnd ? 33 : 56);
    for (let i = 0; i < n; i++) {
      const a = i % 4 === 1 ? rng.range(-PI, PI) : rng.range(-.86, .86);
      const d = rng.range(3.2, 14);
      drops.push({ x: sin(a) * d, z: -cos(a) * d, k: rng.range(.73, 1.24), phase: rng.next(), h: 5 + d * .45 });
    }
  }
  function rain(t, k, submerged) {
    let count = 0;
    const max = submerged ? below.count : drops.length;
    for (let i = 0; i < max; i++) {
      const d = drops[i], p = (t * 6.7 * d.k / d.h + d.phase) % 1;
      if (submerged) {
        const x = (i * 3.13 % 15) - 7;
        const size = k * (1 - p * .91) * d.k;
        put(below, count++, x + .08 * sin(p * 4 + i), -.03 - p * 1.62, -.8 - (i * 2.82 % 1.92), 0, 0, 0, size);
      } else {
        const h = (1 - p) * d.h, s = k * d.k;
        put(streak, i, d.x - h * .22, h, d.z, 0, 0, .22, s);
        if (p < .33 && d.z < -2) {
          const y = wave(d.x, d.z, t);
          const ax = (y - wave(d.x, d.z + .1, t)) * 10, az = (wave(d.x + .1, d.z, t) - y) * 10;
          const radius = (.25 + p * 3) * s;
          put(rings, count++, d.x, y + .022 - .07 * p, d.z, ax, 0, az, radius, s, radius);
        }
      }
    }
    const m = submerged ? below : rings;
    m.count = count; m.instanceMatrix.needsUpdate = true;
    if (!submerged) streak.instanceMatrix.needsUpdate = true;
  }

  function envelope() {
    const sc = clay(5, .002);
    sc.add(S.plank(.64, .415, .072, .023), { color: '#ffedc3' });
    for (const s of [-1, 1]) {
      line(sc, '#986544', [[s*.3,.178,.034],[s*.14,.065,.044],[0,-.045,.044]], .014);
      line(sc, '#c39168', [[s*.29,-.18,.032],[s*.067,-.007,.043]], .009);
    }
    sc.add(S.puff([[-.29,.097],[0,-.102],[.29,.097]], .043), { at: [0,.088,.036], color: '#fff6db' });
    ball(sc, '#d13538', [0,-.046,.058], [.062,.062,.025], .42);
    ball(sc, '#ff9972', [-.013,-.024,.08], .012);
    sc.add(S.box(.09,.109,.013,.012,1), { at: [-.223,.116,-.036], color: '#b54131', rot: [0,0,.13] });
    for (const y of [-.076,-.131]) line(sc, '#72575b', [[-.18,y,-.04],[.073,y,-.04]], .008);
    return sc;
  }
  function swimmer() {
    const sc = clay(6);
    ball(sc, '#eab592', [0,0,0], [.189,.23,.176]);
    ball(sc, '#f46c3c', [0,.131,-.027], [.2,.156,.186], .23);
    ball(sc, '#ffcf5a', [0,.09,-.027], [.196,.035,.178]);
    for (const s of [-1, 1]) {
      ball(sc, ink, [.076*s,.021,.156], [.083,.063,.039]);
      ball(sc, '#82c6c7', [.076*s,.021,.175], [.059,.045,.036], .5);
      ball(sc, cream, [.076*s-.017,.038,.21], .015, .4, .4);
    }
    ball(sc, '#f98a64', [0,-.029,.184], [.049,.056,.055]);
    return sc;
  }
  function eye() {
    const sc = clay(7);
    sc.add(S.ball(15, 11), { scale: [.38,.31,.29], color: '#ffe5ae', gloss: .57 });
    ball(sc, '#ce6143', [0,.014,.235], [.19,.187,.081], .5);
    ball(sc, ink, [0,.014,.277], [.122,.135,.071], .58);
    ball(sc, '#fff3d4', [-.056,.087,.331], .034, .9, .32);
    return sc;
  }

  /* Под водой у стены дрейфуют письма и забытые ласты. */
  function fins() {
    const sc = clay(8);
    for (const s of [-1, 1]) {
      sc.add(S.puff([[-.13,.19],[-.08,-.16],[.09,-.16],[.125,.19],[0,.132]], .071), {
        color: s > 0 ? '#de803d' : '#dbab4a', at: [s*.102,.032,0], rot: [.18,s*.13,-s*.245]
      });
      ball(sc, '#523532', [s*.08,-.072,.036], [.055,.068,.018]);
    }
    return sc;
  }
  const sea = {}, deep = {};
  function drift(id, m, t, k, submerged) {
    for (let i = 0; i < m.count; i++) {
      const a = t * .83 + i * 2.71, dir = i % 2 ? 1 : -1;
      if (submerged) {
        const c = under.cam.position, fy = under.zone === 5 ? -1 : 1;
        const y = i * 4.838 + t * .21 * fy + .27 * sin(a * .54);
        const Y = y - Math.round((y - c.y) / 12) * 12;
        const x = i * 3.31 + .59 * sin(a * .54);
        const X = x - Math.round((x - c.x) / 14) * 14;
        const scale = smooth(.13, 1, -Y) * (.44 + .1 * sin(i)) * k;
        put(m, i, X, Y, -2.65 + .22 * sin(a), .28 * cos(a), id === 'odd' ? -.3 * dir : .47 * sin(a),
          id === 'shoal' ? 1.25 + .24 * sin(a) : .33 * sin(a), scale, scale * (id === 'odd' ? .75 : 1));
      } else if (id === 'mail') {
        const x = ((i * 4.02 + t * .89) % 25) - 12.5;
        const z = -6.4 - (i * 5 % 7);
        const y = .4 + (i % 3) * 1.36 + .33 * sin(a) + .09 * cos(a * 2);
        put(m, i, x, y, z, -.35 + .26 * sin(a), .74 * sin(a * .63), .48 * sin(a), k * (.82 + .25 * cos(i)));
      } else {
        const swim = id === 'shoal', near = i < 3, q = (i + 1) % 4;
        const x = swim ? ((i % 4) * .92 + t * .57 + 6.1 * Math.floor(i / 4)) % 18.3 - 9.15 : dir * (1.3 + q * 1.33) + .32 * sin(a * .49);
        const z = swim ? -7.93 - (i % 2) * .53 - Math.floor(i / 4) * .8 : -(near ? 7.9 : 12.2) + .4 * cos(a);
        const y = wave(x, z, t) + .025 + (swim ? .075 : .12) * sin(a + i * 2.89);
        const st = k * (swim ? smooth(9.15, 8.53, Math.abs(x)) : .79 + .38 * sin(i * 3.57));
        const blink = swim ? 1 : 1 - .95 * smooth(.93, 1, cos(a * 1.6));
        put(m, i, x, y - .36 * (1-k), z, -.17, (swim ? .48 : .22 * sin(a * .8)) + Math.atan2(-x, -z),
          .08 * cos(a), st, st * blink, st);
      }
    }
    m.instanceMatrix.needsUpdate = true;
  }

  /* Четыре улики. Утка дослужилась до бескозырки, буй сдал на права. */
  function duck() {
    const sc = clay(11), lemon = '#ffd130';
    sc.add(S.ball(20, 13), { at: [0,.126,0], scale: [.412,.248,.292], color: lemon, gloss: .42 });
    sc.add(S.tube([[-.24,.14,0],[-.387,.195,0],[-.463,.33,0]], [.166,.113,.028], {
      up: [0,0,1], radial: 10, flat: 1.14
    }), { color: lemon, gloss: .36 });
    sc.add(S.ball(18, 12), { at: [.188,.418,0], scale: [.223,.221,.208], color: '#ffdb3a', gloss: .42 });
    ball(sc, '#be4c26', [.425,.367,0], [.127,.045,.112], .44);
    ball(sc, '#ff7628', [.42,.407,0], [.145,.052,.123], .54);
    for (const s of [-1, 1]) {
      ball(sc, ink, [.286,.46,s*.174], [.037,.046,.026], .63);
      ball(sc, cream, [.297,.474,s*.195], .011, .4, .5);
      ball(sc, '#ed872a', [.216,.399,s*.192], [.043,.021,.013]);
      sc.add(S.ball(13, 8), { at: [-.075,.169,s*.252], rot: [0,0,-.23], scale: [.216,.113,.067], color: '#ffb417', gloss: .22 });
      for (let j = 0; j < 2; j++) line(sc, '#ffe266', [[-.192,.193-j*.044,s*.308],[-.059,.168-j*.045,s*.315]], .012);
    }
    const hat = [.13,.603,0];
    sc.add(S.lathe([[0,0],[.165,0],[.152,.061],[.18,.076],[0,.089]], 17), { color: '#243659', at: hat, rot: [0,0,.24] });
    sc.add(S.lathe([[0,.01],[.181,.02],[.206,.059],[.185,.084],[.104,.094],[0,.099]], 17), {
      color: cream, at: [.119,.649,0], rot: [0,0,.23]
    });
    sc.add(S.puff(S.star(5,.048,.024), .027), { at: [.146,.648,.173], color: red });
    line(sc, '#303457', [[-.018,.606,0],[-.086,.602,0],[-.174,.575,-.03],[-.259,.601,-.05]], .023);
    return mesh(sc);
  }

  function traffic() {
    const sc = clay(12), bulbs = [];
    sc.add(S.lathe([[0,-.12],[.265,-.11],[.313,.063],[.277,.135],[.128,.223],[0,.236]], 18), { color: red, gloss: .36 });
    sc.add(S.torus(.294,.042,18,6), { at: [0,.08,0], color: cream });
    sc.add(S.box(.399,.806,.227,.072,3), { color: '#24414c', at: [0,.585,0] });
    const colours = ['#fa3035','#ffbd27','#27e996'];
    for (let i = 0; i < 3; i++) {
      const y = .832 - i * .248;
      sc.add(S.torus(.112,.019,13,6), { at: [0,y,.128], color: '#11152a', rot: [PI*.5,0,0] });
      ball(sc, LC.shade(colours[i], .19), [0,y,.118], [.101,.101,.038], .54);
      sc.add(S.box(.282,.034,.138,.016,2), { at: [0,y+.115,.153], rot: [.18,0,0], color: '#375965' });
      const lamp = clay(21 + i);
      ball(lamp, colours[i], [0,y,.154], [.093,.093,.041], .8, .52);
      ball(lamp, '#fffbce', [-.031,y+.032,.186], .019, .82, .64);
      bulbs.push(mesh(lamp));
    }
    sc.add(S.torus(.072,.018,12,5), { color: gold, at: [0,1.023,0], rot: [PI*.5,0,.04] });
    const root = mesh(sc);
    root.add(...bulbs);
    root.userData.animate = (t) => {
      const stage = t % 5.3, who = stage < 1.75 ? 0 : stage < 2.45 ? 1 : 2;
      for (let i = 0; i < bulbs.length; i++) bulbs[i].visible = i === who;
    };
    return root;
  }

  function crescent() {
    const sc = clay(13), path = [], radii = [];
    for (let i = 0; i <= 21; i++) {
      const s = i / 21, a = (s - .5) * 4.12;
      path.push([.101-.314*cos(a)+.11*Math.abs(sin(a)), .475+.414*sin(a), 0]);
      radii.push(.014 + .224 * Math.pow(sin(PI * s), .86));
    }
    sc.add(S.tube(path, radii, { radial: 17, segs: 32 }), {
      color: LC.marble('#ffd15d','#ffe296',5), glow: .23, gloss: .09
    });
    ball(sc, '#ed9b52', [-.296,.413,.18], [.061,.038,.02]);
    ball(sc, '#ffe68c', [-.016,.46,.15], [.074,.052,.038]);
    line(sc, ink, [[-.306,.564,.174],[-.226,.527,.212],[-.163,.517,.219],[-.1,.548,.21]], .022);
    line(sc, ink, [[-.285,.552,.183],[-.326,.556,.181]], .015);
    line(sc, ink, [[-.268,.54,.193],[-.302,.506,.19]], .012);
    line(sc, '#974946', [[-.214,.388,.222],[-.148,.354,.217],[-.066,.374,.207]], .016);
    for (const [x,y,z] of [[-.267,.636,.126],[-.316,.328,.095],[-.044,.788,.14]]) ball(sc, '#efac55', [x,y,z], .038);
    const star = clay(14);
    line(star, gold, [[0,0,0],[.006,-.208,0]], .01);
    star.add(S.puff(S.star(5,.136,.065), .062), { color: cream, glow: .65, at: [0,-.312,0] });
    const root = mesh(sc), charm = mesh(star); charm.position.set(.352,.84,0); root.add(charm);
    root.userData.animate = (t) => { charm.rotation.z = .125 * sin(t * 1.61) - root.rotation.z * .83; };
    return root;
  }

  function calendar() {
    const sc = clay(15);
    sc.add(S.box(.728,.805,.104,.032,3), { at: [0,.4,-.048], color: '#7c2538', rot: [0,0,-.06] });
    sc.add(S.box(.712,.827,.07,.029,3), { at: [0,.411,.016], color: '#ddaf78', rot: [0,0,.05] });
    const edge = [[-.354,.416],[-.354,-.386],[-.27,-.364],[-.12,-.41],[-.073,-.365],[-.043,-.402],[.128,-.343],[.164,-.366],[.199,-.315],[.27,-.294],[.35,-.222],[.354,.416]];
    sc.add(S.puff(edge,.059,{ edge:.96 }), { at: [0,.439,.075], color: cream });
    sc.add(S.puff([[.21,-.3],[.189,-.195],[.35,-.217]], .046, { mid: [.25,-.239] }), {
      at: [0,.439,.099], rot: [.22,0,-.026], color: '#e5c28d'
    });
    sc.add(S.box(.736,.154,.104,.026,3), { color: red, at: [0,.793,.082] });
    for (const s of [-1, 1]) {
      sc.add(S.torus(.09,.022,14,6), { color: '#3e4158', at: [s*.211,.853,.093], rot: [PI*.5,.1,s*.14], gloss: .6 });
    }
    LC.text3d(sc, '2', { at: [0,.457,.124], color: red, h: .358, r: .046, wob: .55 });
    for (let i = 0; i < 7; i++) {
      sc.add(S.plank(.043, .033, .018, .008, 1), { at: [-.232+i*.071,.175,.1], color: i === 1 ? red : ink });
    }
    return mesh(sc);
  }

  const signals = Object.create(null), spring = new LC.Spring(48, 3.9);
  let ship, signal, age = 0, width, height, dockY;
  W.signalPoint = () => LC.game.scene === 'pier' && signal?.visible ? signal.localToWorld(new THREE.Vector3(0, .39, 0)) : null;
  W.nudge = () => { if (signal && Math.abs(spring.v) < 3) spring.kick(3.35); };

  function showSignal(m, t, dt) {
    if (m !== signal) {
      if (signal) signal.visible = false;
      signal = m; age = 0; width = 0; spring.x = spring.v = 0;
    }
    if (!m) return;
    age += dt;
    // На низких экранах отодвигаем улику за кнопки, левее наживки.
    const { w, h } = LC.game;
    if (width !== w || height !== h) {
      width = w; height = h; dockY = LC.ui.dk.offsetTop / h || 1;
    }
    const a = smooth(.45, 1.2, pier.cam.aspect), size = lerp(.75, .91, a);
    const range = lerp(4.14,5.38,a), tiltY = .1 + Math.max(0, dockY - .543) * Math.tan(PI/360 * pier.baseFov()) * 1.68;
    const dist = clamp(1.79 / tiltY, range, 8.4);
    const left = lerp(.598, 1.32, a) + smooth(.78,.68,dockY) * .32;
    const x = -left * dist / range + .051 * sin(t * .93), z = .5 - dist + .072 * cos(t * 1.13);
    const slope = (wave(x+.32,z,t)-wave(x-.32,z,t))/.64;
    const tilt = spring.step(dt), rise = LC.ease.back(Math.min(1, age * 1.46));
    const yaw = m === signals.admiral ? -.28 : Math.atan2(-x,-z);
    m.visible = true; m.scale.setScalar(size);
    m.position.set(x, wave(x,z,t) - (1 - rise) * size * 1.15 - .23 * Math.abs(tilt), z);
    m.rotation.set(-.087 + .07 * sin(t * 1.56), yaw + .147 * sin(t * .66), .52 * slope + .068 * cos(t * 1.28) + tilt);
    const r = size * (.36 + .14 * Math.abs(tilt));
    pier.seaU.uWake.value.set(x, z, r, r * (m === signals.traffic ? .91 : .63));
    if (m.userData.animate) m.userData.animate(t);
  }

  W.build = function () {
    if (ship) return;
    ship = boat(); ship.visible = false; pier.scene.add(ship);
    for (const [id, make] of Object.entries({ admiral: duck, traffic, moon: crescent, tuesday: calendar })) {
      const m = signals[id] = make();
      // Немного фосфора, чтобы и в полночь различать цвет и цифру.
      const coat = m.geometry.getAttribute('aClay');
      for (let i = 0; i < coat.count; i++) coat.setZ(i, Math.max(.108, coat.getZ(i)));
      m.visible = false; pier.scene.add(m);
    }
    rainKit();
    const letter = envelope(), eyelet = eye();
    sea.mail = batch(pier.scene, letter, 7);
    sea.shoal = batch(pier.scene, swimmer(), 11);
    sea.odd = batch(pier.scene, eyelet, 6);
    deep.mail = batch(under.scene, letter, 9);
    deep.shoal = batch(under.scene, fins(), 9);
    deep.odd = batch(under.scene, eyelet, 8);
  };

  let lastFrame, lastScene, lastId;
  W.update = function (dt, id, clue) {
    if (!ship) return;
    const { scene, mode } = LC.game, t = LC.time.sm;
    if (scene !== 'pier' && scene !== 'under') return;
    const submerged = scene === 'under', calm = !levels.hasOwnProperty(id);
    for (const key in levels) levels[key] = damp(levels[key], id === key ? 1 : 0, 3.4, dt);
    if (!submerged) {
      const clouds = LC.mat.cloud.userData.u;
      clouds.uTint.value.set('#4d617b'); clouds.uTintK.value = levels.rain * .52;
      pier.waveA = 1 + .26 * levels.rain + .12 * levels.shoal;
      pier.seaU.uWake.value.z = 0;
      showSignal(mode === 'pier' || mode === 'panel' || mode === 'cast' ? signals[clue] : null, t, dt);
      ship.visible = calm && !signal;
      if (ship.visible) {
        const a = smooth(.45, 1.2, pier.cam.aspect), x = lerp(-1.39,-1.84,a) + .29 * sin(t * .29);
        const z = -8.13 + .24 * cos(t * .32);
        ship.position.set(x, wave(x,z,t) + .014, z);
        ship.rotation.set(.044 * cos(t), .29 * sin(t * .46), .09 * cos(t * 1.64));
        ship.scale.setScalar(lerp(.66,.83,a));
        pier.seaU.uWake.value.set(x,z,ship.scale.x * .445,ship.scale.x * .204);
      }
    }
    if (lastFrame === LC.time.frame && lastScene === scene && lastId === id) return;
    lastFrame = LC.time.frame; lastScene = scene; lastId = id;
    const wet = levels.rain > .05;
    if (submerged) below.visible = wet && under.cam.position.y > -6;
    else streak.visible = rings.visible = wet;
    if (wet && (!submerged || below.visible)) rain(t, levels.rain, submerged);
    const group = submerged ? deep : sea;
    for (const key in group) {
      const m = group[key], k = levels[key];
      m.visible = k > .05;
      if (m.visible) drift(key, m, t, k, submerged);
    }
  };
})();
