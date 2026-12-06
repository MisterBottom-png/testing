export class Sound {
  ctx: AudioContext | null = null;
  volume = 0.65;
  music = 0.4;
  effects = 0.65;
  speech = 0.8;
  muted = true;
  bed: GainNode | null = null;
  master: GainNode | null = null;
  toneFilter: BiquadFilterNode | null = null;
  clip: HTMLAudioElement | null = null;
  clipURL = "";
  last = -1;
  async unlock() {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.connect(this.ctx.destination);
      const len = this.ctx.sampleRate * 3,
        b = this.ctx.createBuffer(1, len, this.ctx.sampleRate),
        d = b.getChannelData(0);
      let v = 0;
      for (let i = 0; i < len; i++) {
        v = (v + Math.random() * 0.06 - 0.03) / 1.018;
        d[i] = v * 3;
      }
      const n = this.ctx.createBufferSource();
      n.buffer = b;
      n.loop = true;
      this.toneFilter = this.ctx.createBiquadFilter();
      this.toneFilter.type = "lowpass";
      this.toneFilter.frequency.value = 1300;
      this.bed = this.ctx.createGain();
      this.bed.gain.value = 0.22;
      n.connect(this.toneFilter).connect(this.bed).connect(this.master);
      n.start();
    }
    await this.ctx.resume();
    this.update();
  }
  update() {
    if (this.master && this.ctx)
      this.master.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.08,
      );
    if (this.clip)
      this.clip.volume = this.muted ? 0 : this.volume * this.speech;
  }
  note(
    hz: number,
    duration = 0.3,
    level = 0.07,
    type: OscillatorType = "sine",
    pan = 0,
    delay = 0,
  ) {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.ctx.currentTime + delay,
      o = this.ctx.createOscillator(),
      g = this.ctx.createGain(),
      p = this.ctx.createStereoPanner();
    o.type = type;
    o.frequency.value = hz;
    p.pan.value = Math.max(-1, Math.min(1, pan));
    g.gain.setValueAtTime(0.00001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.00002, level), t + 0.023);
    g.gain.exponentialRampToValueAtTime(0.00001, t + duration);
    o.connect(g).connect(p).connect(this.master);
    o.start(t);
    o.stop(t + duration + 0.01);
    o.onended = () => {
      o.disconnect();
      g.disconnect();
      p.disconnect();
    };
  }
  noise(duration: number, frequency: number, level: number, pan = 0) {
    if (!this.ctx || !this.master || this.muted) return;
    const ctx = this.ctx,
      b = ctx.createBuffer(
        1,
        Math.ceil(ctx.sampleRate * duration),
        ctx.sampleRate,
      ),
      d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++)
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
    const source = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      gain = ctx.createGain(),
      p = ctx.createStereoPanner();
    source.buffer = b;
    filter.type = "bandpass";
    filter.frequency.value = frequency;
    filter.Q.value = 0.7;
    gain.gain.value = level * this.effects;
    p.pan.value = pan;
    source.connect(filter).connect(gain).connect(p).connect(this.master);
    source.start();
    source.onended = () => {
      source.disconnect();
      filter.disconnect();
      p.disconnect();
      gain.disconnect();
    };
  }
  /** A footstep; the surface changes its pitch and grit. */
  step(surface: "wood" | "cobbles" | "flags" | "gravel" | boolean) {
    const k =
      surface === true ? "wood" : surface === false ? "cobbles" : surface;
    const tone = { wood: 87, cobbles: 61, flags: 70, gravel: 55 }[k],
      grit = { wood: 480, cobbles: 1700, flags: 1250, gravel: 3200 }[k];
    this.note(tone, 0.12, this.effects * (k === "gravel" ? 0.06 : 0.12), "triangle");
    this.noise(k === "gravel" ? 0.2 : 0.13, grit, k === "gravel" ? 0.26 : 0.21);
  }
  door() {
    this.note(132, 0.34, this.effects * 0.037, "sawtooth");
    this.noise(0.15, 560, 0.18);
    this.note(73, 0.12, this.effects * 0.11, "triangle", 0, 0.28);
  }
  cue(k: string) {
    if (k === "turn" || k === "seal" || k === "trace")
      this.noise(0.35, 1850, 0.12);
    if (k === "pole") this.noise(0.7, 980, 0.3, -0.25);
    if (k === "count" || k === "pay" || k === "errand") {
      for (let i = 0; i < 3; i++)
        this.note(
          980 + i * 143,
          0.13,
          this.effects * 0.035,
          "sine",
          0,
          i * 0.085,
        );
    }
    if (k === "room" || k === "sit")
      this.note(99, 0.28, 0.033 * this.effects, "sawtooth");
  }

  phrase() {
    [220, 261.63, 293.66, 261.63, 196].forEach((f, i) =>
      this.note(f, 0.47, this.music * 0.11, "triangle", 0.3, i * 0.33),
    );
  }
  scene(t: number, x: number, z: number, indoor: boolean, rain: boolean) {
    if (!this.ctx || this.muted) return;
    const n = Math.floor(t * 4);
    if (n === this.last) return;
    this.last = n;
    if (this.toneFilter)
      this.toneFilter.frequency.setTargetAtTime(
        indoor ? 415 : rain ? 1600 : 860,
        this.ctx.currentTime,
        0.2,
      );
    if (this.bed)
      this.bed.gain.setTargetAtTime(
        this.effects * (rain ? 0.55 : 0.2),
        this.ctx.currentTime,
        0.3,
      );
    const wheel = Math.max(0, 1 - Math.hypot(x + 42, z + 5) / 55);
    if (n % 3 === 0 && t % 1440 < 1095)
      this.note(74, 0.23, 0.09 * wheel * this.effects, "triangle", -0.65);
    if (
      n % 24 === 0 &&
      Math.hypot(x, z) < 22 &&
      t % 1440 > 1047 &&
      t % 1440 < 1095
    )
      this.phrase();
    if (rain && n % 2 === 0)
      this.noise(0.07, indoor ? 960 : 2300, 0.043, Math.sin(n * 0.7) * 0.7);
    // Rain on what is overhead or near: a dull drum on the roof indoors,
    // a soft thud on the market awnings, a bright tick on roof tiles.
    if (rain && n % 3 === 1) {
      if (indoor) this.noise(0.16, 420, 0.05, Math.sin(n) * 0.3);
      else if (Math.abs(x) < 12 && z > -19 && z < 11)
        this.noise(0.12, 640, 0.06, Math.sin(n * 1.3) * 0.5);
      else this.noise(0.04, 3600, 0.035, Math.cos(n * 0.9) * 0.8);
    }
    if (!indoor && n % 49 === 0) this.noise(0.42, 460, 0.07, -0.4);
    if (indoor && n % 21 === 0) this.noise(0.09, 1600, 0.08, 0.25);
    if (n % 240 === 0) this.note(196, 3, 0.12 * this.effects, "sine", -0.15);
  }
  stopVoice() {
    if (this.clip) {
      this.clip.pause();
      this.clip = null;
    }
    if (this.clipURL) {
      URL.revokeObjectURL(this.clipURL);
      this.clipURL = "";
    }
  }
  play(blob: Blob) {
    this.stopVoice();
    this.clipURL = URL.createObjectURL(blob);
    this.clip = new Audio(this.clipURL);
    this.update();
    void this.clip.play().catch(() => this.stopVoice());
  }
}
