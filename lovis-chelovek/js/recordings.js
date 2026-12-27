/* Реплики актёров и шумы. Каждый банк — отдельный MP3 внутри скрипта,
   чтобы и с диска (file://) не требовались fetch, CORS и сервер. */
(function () {
  'use strict';
  const LC = window.LC;
  const roles = {
    "youth": ["courier", "ex", "cosmonaut", "photographer", "lifeguard"],
    "student": ["student", "blogger", "bride", "post"],
    "uncle": ["dachnik", "tourist", "trainer", "plumber", "upstairs", "baker"],
    "official": ["boss", "meeting", "face", "guard", "traffic"],
    "aunt": ["buh", "psy", "queue", "ticket"],
    "captain": ["gribnik", "tamada", "fisher", "gold", "admiral"],
    "night": ["medium", "phone", "moon", "alarm"],
    "shadow": ["clown", "miner", "closet", "you", "diver", "tuesday", "tv"],
    "grandma": ["babushka"]
  };
  const who = {};
  for (const id in roles) for (const sp of roles[id]) who[sp] = id;
  const reactions = {
    youth: ['Ой, полегче!', 'Не раскачивай.', 'А куда это?!'],
    student: ['Ой, щекотно!', 'Я тут вишу вообще-то.'],
    uncle: ['Пустите!', 'Полегче!'],
    official: ['Протестую!'],
    aunt: ['Что за безобразие!', 'Пустите!'],
    captain: ['Полный назад!'],
    night: ['Тише…'],
    grandma: ['Ай, щекотно, окаянная рыба!']
  };

  LC.addRecordings = function (A, get) {
    const banks = Object.create(null), pending = Object.create(null);
    const cues = LC.cues || {}, times = {};
    for (const id in cues) {
      if (id === 'fx') continue;
      for (const [t, cue] of Object.entries(cues[id])) times[t] = Math.max(times[t] || 0, cue[1]);
    }
    const actor = (r) => r.sp === 'plankton' ? LC.gen(r) ? 'student' : 'youth' : who[r.sp];
    A.duration = (text) => times[text] || 0;
    A.actor = actor;
    A.hasLine = (r, text) => !!cues[actor(r)]?.[text];
    A.reaction = (r) => {
      const options = r.v !== 'blank' && reactions[actor(r)];
      return options ? LC.rnd.pick(options) : null;
    };
    LC.recording = (id, mp3) => {
      if (!pending[id]) return;
      const done = pending[id];
      delete pending[id];
      try {
        const raw = atob(mp3), data = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) data[i] = raw.charCodeAt(i);
        const decoding = get().C.decodeAudioData(data.buffer, done, () => done(null));
        if (decoding) decoding.catch(() => done(null));
      } catch (_) { done(null); }
    };
    /* В распакованном виде все голоса заняли бы около 140 МБ.
       Оставляем шумы и последних собеседников. Начатый звук доиграет сам. */
    const recent = [];
    function remember(id) {
      if (id === 'fx') return;
      const i = recent.indexOf(id);
      if (i !== -1) recent.splice(i, 1);
      recent.push(id);
      if (recent.length > (LC.lowEnd ? 2 : 4)) delete banks[recent.shift()];
    }
    function load(id) {
      if (!cues[id] || !A.ready) return Promise.resolve(null);
      if (!banks[id]) {
        banks[id] = new Promise((done) => {
          pending[id] = done;
          /* Однофайловое издание хранит тот же MP3 как данные страницы. */
          const inline = document.getElementById('voice-' + id);
          if (inline) { LC.recording(id, inline.textContent); return; }
          const el = document.createElement('script');
          const clean = () => {
            el.remove();
            if (pending[id]) { delete pending[id]; done(null); }
          };
          el.onload = el.onerror = clean;
          el.src = 'audio/' + id + '.js';
          document.head.append(el);
        }).then((buf) => {
          if (buf) remember(id);
          return buf;
        });
      } else if (recent.includes(id)) remember(id);
      return banks[id];
    }
    A.preload = load;
    A.warm = () => { if (!A.muted) load('fx'); A.rain(); };
    let speech = null, rain = null, rainy = false;
    const stop = (job, sec = .036) => {
      if (!job) return;
      job.cancel = true;
      if (job.src) {
        const now = get().C.currentTime;
        job.g.gain.cancelScheduledValues(now);
        job.g.gain.setTargetAtTime(0, now, sec / 3);
        job.src.stop(now + sec * 1.6);
      }
    };
    A.hush = () => { stop(speech); speech = null; };
    function start(id, text, opt = {}) {
      const cue = cues[id]?.[text];
      if (!cue || !A.ready || A.muted) return null;
      const job = {};
      load(id).then((buf) => {
        if (job.cancel || !buf || A.muted) { if (speech === job) speech = null; return; }
        const { C, out, dry, wet } = get(), now = C.currentTime;
        const src = job.src = C.createBufferSource(), g = job.g = C.createGain();
        src.buffer = buf;
        src.playbackRate.value = opt.rate || 1;
        const gain = opt.vol === undefined ? 1 : opt.vol;
        if (opt.radio) {
          const hp = C.createBiquadFilter(), lp = C.createBiquadFilter();
          hp.type = 'highpass'; hp.frequency.value = 350;
          lp.type = 'lowpass'; lp.frequency.value = 4100;
          src.connect(hp); hp.connect(lp); lp.connect(g);
        } else src.connect(g);
        g.gain.value = opt.loop ? 0 : gain;
        g.connect(id === 'fx' ? dry : out);
        if (opt.wet) {
          const send = C.createGain();
          send.gain.value = opt.wet; g.connect(send); send.connect(wet);
        }
        src.onended = () => {
          if (job === speech) speech = null;
          src.disconnect(); g.disconnect();
        };
        if (opt.loop) {
          src.loopStart = cue[0]; src.loopEnd = cue[0] + cue[1]; src.loop = true;
          g.gain.setTargetAtTime(gain, now, .24);
          src.start(now, cue[0]);
        } else src.start(now, cue[0], cue[1]);
      });
      return job;
    }
    A.rain = (on = rainy) => {
      rainy = !!on;
      if (rainy && !A.muted) {
        if (!rain) rain = start('fx', 'rain', { loop: true, vol: .45 });
      } else if (rain) { stop(rain, .68); rain = null; }
    };
    A.sample = (id) => {
      if (!cues.fx?.[id]) return false;
      start('fx', id, { vol: id === 'dial' ? .34 : .68 });
      return true;
    };
    function speak(id, t, opt = {}) {
      const clip = cues[id]?.[t];
      const sec = clip ? clip[1] / (opt.rate || 1) : Math.min(3.2, .28 + String(t).length * .048);
      if (opt.ambient && speech) return sec;
      if (clip || !opt.ambient) A.hush();
      if (clip) speech = start(id, t, opt);
      return sec;
    }
    A.speaking = () => !!speech;
    A.person = (rec, t, opts = {}) => {
      const opt = Object.assign({}, opts);
      if (rec.sp === 'hand' && /^\(/.test(t)) A.play('thud');
      if (rec.sp === 'phone' || rec.sp === 'tv') opt.radio = true;
      if (rec.v === 'small') opt.rate = 1.1;
      if (rec.v === 'huge' || rec.sp === 'tuesday') opt.rate = .93;
      if (rec.sp === 'diver' || rec.sp === 'moon') opt.wet = .55;
      if (opt.vol < 1) opt.ambient = true;
      return speak(actor(rec), t, opt);
    };
    A.gena = (t) => speak('gena', t, { rate: .96 });
    A.zina = (t) => speak('zina', t);
    A.below = (t) => speak('below', t, { wet: .55 });
    A.radio = (t) => speak('radio', t, { radio: true, vol: 1.25 });
    A.phone = (t) => speak(Object.keys(roles).find((id) => cues[id]?.[t]), t, { radio: true, vol: 1.2 });
    A.him = (t) => speak('shadow', t, { rate: .91, wet: .8 });
  };
})();
