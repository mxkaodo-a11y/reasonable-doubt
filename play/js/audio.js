/* All sound is made here, except for the voices (js/voice.js). (And except, in the story, for the Judge's.) */
const Sound = {
  ctx: null, on: true, box: null, heat: 0,
  wake() {
    if (!this.on) return;
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      const c = this.ctx = new C();
      this.out = c.createGain(); this.out.gain.value = .8;
      const squeeze = c.createDynamicsCompressor();
      this.out.connect(squeeze); squeeze.connect(c.destination);
      this.fx = c.createGain(); this.fx.connect(this.out); this.band = c.createGain(); this.band.connect(this.out); this.loud();
      this.music = c.createGain(); this.music.connect(this.band);
      const n = this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const want = this.want; this.want = null; if (want) this.play(want);
    }
    if (this.ctx.state !== 'running') this.ctx.resume();
  },
  /* the two sliders in the settings. Seven is how it was meant */
  loud() { if (this.fx) { this.fx.gain.value = (Settings.sounds / 7) ** 2; this.band.gain.value = (Settings.music / 7) ** 2 * (this.low ? .4 : 1); } },
  /* the music steps back while somebody speaks */
  low: false, duck(on) { this.low = on; if (this.band) this.band.gain.setTargetAtTime((Settings.music / 7) ** 2 * (on ? .4 : 1), this.t, on ? .06 : .35); },
  toggle() {
    this.on = !this.on; if (!this.on) Voice.stop();
    if (this.on) { this.wake(); if (this.out) this.out.gain.value = .8; } else if (this.out) this.out.gain.value = 0;
    return this.on;
  },
  get t() { return this.ctx.currentTime; },
  /* building blocks */
  hiss({ at = 0, len = .1, vol = .3, type = 'highpass', f = 2000, f2, q = 1, to }) {
    if (!this.ctx) return;
    const c = this.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), t = this.t + at;
    s.buffer = this.noise; s.loop = true; fl.type = type; fl.Q.value = q;
    fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + len);
    s.connect(fl).connect(g).connect(to || this.fx); s.start(t, Math.random()); s.stop(t + len + .02);
  },
  tone({ at = 0, len = .1, vol = .2, f = 440, f2, type = 'square', to, cut }) {
    if (!this.ctx) return;
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(), t = this.t + at;
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + len);
    let last = o;
    if (cut) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = cut; o.connect(fl); last = fl; }
    last.connect(g).connect(to || this.fx); o.start(t); o.stop(t + len + .02);
  },
  /* effects */
  click() { this.hiss({ len: .03, vol: .25, f: 3000 }); this.tone({ len: .03, vol: .06, f: 300 }); },
  key(vol = .3) { this.hiss({ len: .025, vol, f: 2600 + Math.random() * 1500 }); this.tone({ len: .03, vol: vol * .3, f: 160 + Math.random() * 50, type: 'triangle' }); },
  bell() { this.tone({ len: 1.1, vol: .13, f: 2093, type: 'sine' }); this.tone({ len: .8, vol: .05, f: 4310, type: 'sine' }); },
  paper() { this.hiss({ len: .16, vol: .16, type: 'bandpass', f: 1800, f2: 5200, q: .8 }); },
  thud() { this.tone({ len: .28, vol: .9, f: 130, f2: 38, type: 'sine' }); this.hiss({ len: .09, vol: .5, type: 'lowpass', f: 900 }); this.hiss({ at: .1, len: .12, vol: .06, f: 1500 }); },
  slam() { this.tone({ len: .5, vol: 1, f: 180, f2: 30, type: 'sine' }); this.hiss({ len: .3, vol: .8, type: 'lowpass', f: 4000, f2: 200 }); this.tone({ len: .22, vol: .16, f: 92, type: 'sawtooth', cut: 900 }); },
  shatter() { for (let i = 0; i < 16; i++) this.tone({ at: Math.random() * .35, len: .1 + Math.random() * .3, vol: .06, f: 1800 + Math.random() * 4200, type: 'triangle' }); this.hiss({ len: .5, vol: .4, f: 3500 }); },
  miss() { this.tone({ len: .3, vol: .2, f: 110, f2: 70, type: 'sawtooth', cut: 700 }); },
  out_() { this.hiss({ len: .35, vol: .18, type: 'bandpass', f: 900, f2: 300 }); },
  found() { this.tone({ len: .12, vol: .1, f: 587, type: 'triangle' }); this.tone({ at: .09, len: .3, vol: .1, f: 880, type: 'triangle' }); },
  knock() { [0, .16, .5].forEach(at => { this.tone({ at, len: .08, vol: .5, f: 170, f2: 90, type: 'sine' }); this.hiss({ at, len: .03, vol: .2, type: 'lowpass', f: 1200 }); }); },
  whoosh() { this.hiss({ len: .26, vol: .22, type: 'bandpass', f: 400, f2: 2600, q: 1.4 }); },
  blip(who) {
    const v = CAST[who].voice;
    if (!v) return this.key(.2);
    this.tone({ len: .045, vol: who === 'judge' ? .12 : .055, f: v * (1 + (Math.random() - .5) * .09), type: who === 'judge' ? 'sawtooth' : 'square', cut: who === 'judge' ? 700 : 2600 });
  },
  crackle(on) {
    if (!this.ctx) return;
    clearInterval(this.cr);
    if (on) { this.hiss({ len: .3, vol: .15, f: 1200 }); this.cr = setInterval(() => this.hiss({ len: .012 + Math.random() * .05, vol: .1 * Math.random(), f: 1800 }), 45); }
  },
  /* a tape, being wound back */
  rewind() { this.tone({ len: .03, vol: .3, f: 900 }); this.hiss({ len: .04, vol: .4, f: 2600 }); for (let i = 0; i < 26; i++) this.tone({ at: .25 + i * .055, len: .05, vol: .035, f: 420 + i * 46 + (i * 977 % 260), type: 'sawtooth', cut: 2400 }); this.tone({ at: 1.75, len: .03, vol: .3, f: 760 }); this.hiss({ at: 1.75, len: .05, vol: .4, f: 2200 }); },
  /* the same cough every time, to the sample */
  cough() {
    [[0, .16, .6], [.22, .12, .4], [.4, .24, .5]].forEach(([at, len, vol]) => {
      this.hiss({ at, len, vol, type: 'bandpass', f: 620, f2: 380, q: 2.2 });
      this.tone({ at, len: len * .7, vol: .1, f: 120, f2: 82, type: 'sawtooth', cut: 500 });
    });
  },
  /* the bell on the Comb, a ship, a hull, and somebody under the floor */
  toll(vol = .3) { [[196, 1, 3.4], [392.6, .5, 2.4], [466, .36, 1.9], [588, .24, 1.4], [823, .12, .8]].forEach(([f, v, len]) => this.tone({ len, vol: vol * v, f, type: 'sine' })); this.hiss({ len: .04, vol: vol * .4, type: 'bandpass', f: 1400 }); },
  horn() { [0, 2.1].forEach(at => [87, 88.3, 130.8].forEach(f => this.tone({ at, len: 1.7, vol: .14, f, type: 'sawtooth', cut: 330 }))); },
  crunch() { for (let i = 0; i < 7; i++) this.hiss({ at: i * .17 + Math.random() * .06, len: .5, vol: .55 - i * .06, type: 'lowpass', f: 500 + Math.random() * 500, f2: 90 }); this.tone({ len: 2.2, vol: .5, f: 62, f2: 28, type: 'sawtooth', cut: 200 }); },
  under(on) {
    clearInterval(this.limp); if (!on || !this.ctx) return;
    let n = 0; const tack = tock => { this.hiss({ len: .05, vol: tock ? .34 : .2, type: 'lowpass', f: tock ? 420 : 760 }); this.tone({ len: .06, vol: tock ? .22 : .1, f: tock ? 88 : 140, type: 'triangle' }); };
    this.limp = setInterval(() => { const s = n++ % 13; if (s === 5 || s === 11 || s === 12) return; if (s === 4 || s === 10) setTimeout(() => tack(true), 70); else tack(false); }, 165);
  },
  /* the stairs: iron on a drawer, a shoe on stone, and Mr. Wenk */
  clank() { [0, .16].forEach((at, i) => { [733, 1187, 1910].forEach(f => this.tone({ at, len: .5 - i * .2, vol: .07, f: f * (1 - i * .06), type: 'triangle' })); this.hiss({ at, len: .05, vol: .3, f: 2200 }); }); },
  step() { this.tone({ len: .1, vol: .34, f: 118, f2: 60, type: 'sine' }); this.hiss({ len: .05, vol: .13, type: 'lowpass', f: 900 }); this.hiss({ at: .07, len: .06, vol: .04, f: 2600 }); },
  whistle(i) { const n = [1175, 1319, 1175, 988, 1047, 1175, 880][i % 7]; this.tone({ at: .05, len: .42, vol: .06, f: n * .985, f2: n, type: 'sine' }); this.hiss({ at: .05, len: .3, vol: .012, type: 'bandpass', f: n, q: 9 }); },
  /* rooms: 'rain' (everywhere but in court), 'trial', 'debate', ''. What is played there is in js/music.js */
  play(what) {
    if (!this.ctx) { this.want = what; return; }
    if (this.now === what) return;
    this.hush(what ? .4 : .05);
    this.now = what;
    if (what === 'rain') { this.rain(); this.far(); }
    if (what === 'trial' || what === 'debate') this.drums(what === 'debate');
  },
  hush(sec = .05) {
    if (!this.ctx) { this.want = ''; return; }
    this.now = '';
    clearInterval(this.loop); clearInterval(this.cr); clearInterval(this.limp); clearInterval(this.box);
    const g = this.music; this.music = this.ctx.createGain(); this.music.connect(this.band);
    g.gain.setValueAtTime(g.gain.value, this.t); g.gain.linearRampToValueAtTime(0, this.t + sec);
    setTimeout(() => g.disconnect(), sec * 1000 + 100);
  },
  rain() {
    const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; s.loop = true; f.type = 'lowpass'; f.frequency.value = 1300; g.gain.value = .055;
    s.connect(f).connect(g).connect(this.music); s.start();
    let n = 0; const m = this.music;
    this.loop = setInterval(() => {
      n++;
      this.hiss({ len: .02, vol: .07, f: n % 2 ? 4200 : 3300, to: m });                        // clock
      if (n % 17 === 0) for (let i = 0; i < 3; i++) this.tone({ at: i * .19, len: .3, vol: .035, f: 420 - i * 30, type: 'triangle', to: m });   // radiator
    }, 1000);
  },
};

/* A phone that is put away is quiet: no music goes on in a pocket */
document.addEventListener('visibilitychange', () => { if (!Sound.ctx || !matchMedia('(pointer: coarse)').matches) return; if (document.hidden) { Voice.stop(); Sound.ctx.suspend(); } else Sound.ctx.resume(); });
