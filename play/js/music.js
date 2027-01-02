/* The music: one theme for every case, made while it plays. Numbers are half tones above the root, a dot is a rest, and a bar has sixteen steps.
   The desk hears a few slow notes of the same theme. In court it gets fuller the closer the player is, and a debate is faster.
     root     the lowest note (Hz)                bars     four chords: [half tones above the root, minor or major]
     bass     steps of a bar, above the chord     tune     four bars
     echo     a second voice, so many steps later mirror   the second half is the first one, backwards
     kick, snare, keys    the drums, and the typewriter */
const SCORE = {
  /* the tune that somebody hums, two bars of it, a little out */
  hum: { root: 65.4, tempo: 72, out: 1.012, tune: '7 . . . 16 . . . 14 . . . 12 . . . 9 . . . 12 . . . 11 . . . 7 . . .' },
  1: { root: 55, tempo: 96, bars: [[0, 'm'], [-4, 'M'], [5, 'm'], [-5, 'M']], bass: '0 0 . 0 12 . 0 . 0 0 . 0 7 . 12 .', kick: [0, 6, 10], snare: [4, 12], keys: [0, 2, 3, 5, 6, 8, 10, 11, 14],
    tune: '0 . . 3 . . 7 . 3 . . 0 . . . . 8 . . 7 . . 5 . 3 . . 5 . . . . 5 . . 8 . . 12 . 8 . . 5 . . . . 7 . . 11 . . 14 . 11 . 8 . 7 . . .' },
  /* a shanty, and a bell */
  2: { root: 73.4, tempo: 84, bars: [[0, 'm'], [-2, 'M'], [-4, 'M'], [-5, 'M']], bass: '0 . . 7 . . 0 . . 7 . . 12 . 7 .', kick: [0, 6, 12], snare: [8], keys: [0, 3, 6, 9, 12, 14], bell: 588,
    tune: '0 . 3 . 5 . 7 . . . 5 . 3 . . . -2 . 2 . 5 . 7 . . . 5 . 2 . . . 8 . 7 . 5 . 3 . . . 5 . 8 . . . 7 . . . 2 . . . -1 . . . . . . .' },
  /* two voices that say the same */
  3: { root: 82.4, tempo: 92, bars: [[0, 'm'], [3, 'M'], [-2, 'M'], [0, 'm']], bass: '0 . 0 . . 0 . . 0 . 0 . . 7 . .', kick: [0, 5, 8], snare: [4, 12], keys: [0, 1, 4, 6, 8, 9, 12, 14], echo: 8,
    tune: '0 . 3 . 7 . . . 5 . 3 . . . . . 3 . 5 . 10 . . . 7 . 5 . . . . . 10 . 7 . 5 . . . 3 . 5 . . . . . 7 . 5 . 3 . . . 0 . . . . . . .' },
  /* a music box. It is the same from the end */
  4: { root: 49 * 2, tempo: 88, bars: [[0, 'm'], [7, 'M'], [7, 'M'], [0, 'm']], bass: '0 . . . 7 . . . 12 . . . 7 . . .', kick: [0, 8], snare: [4, 12], keys: [0, 2, 4, 6, 8, 10, 12, 14], mirror: true, box: true,
    tune: '0 . 3 . 7 . 3 . 0 . 7 . 3 . 0 . 2 . 7 . 11 . 7 . 5 . 2 . -1 . 2 .' },
  /* a heart, or a tram */
  5: { root: 87.3, tempo: 72, bars: [[0, 'm'], [-4, 'M'], [5, 'm'], [-5, 'M']], bass: '0 . . 0 . . . . 0 . . 0 . . . .', kick: [0, 3], snare: [], keys: [0, 3, 8, 11],
    tune: '7 . . . . . . . 3 . . . . . . . 8 . . . . . . . 7 . . . . . . . 8 . . . 5 . . . 0 . . . . . . . 2 . . . . . -1 . . . . . . . . .' },
  /* forty stamps before it begins again, and a key that sticks */
  6: { root: 61.7, tempo: 100, bars: [[0, 'm'], [-4, 'M'], [5, 'm'], [-5, 'M']], bass: '0 . 0 . 0 . 0 . 0 . 0 . 0 . 7 .', kick: [0, 4, 8, 12], snare: [7], keys: [0, 2, 4, 7, 8, 10, 12, 15],
    tune: '0 0 . 0 3 . 0 . 7 7 . 3 0 . 3 . 8 8 . 8 7 . 8 . 3 3 . 7 8 . 7 . 5 5 . 5 8 . 5 . 12 12 . 8 5 . 8 . 7 7 . 7 11 . 7 . 14 14 . 11 7 . 6 .' },
  /* PART TWO. A lullaby that stops on the wrong note */
  9: { root: 58.3, tempo: 66, bars: [[0, 'm'], [1, 'M'], [-4, 'M'], [-5, 'M']], bass: '0 . . . 7 . . . 0 . . . . . 7 .', kick: [0, 10], snare: [], keys: [0, 4, 7, 12], box: true,
    tune: '12 . . . 7 . . . 15 . . . . . 14 . 13 . . . 8 . . . 12 . . . . . . . 8 . . . 12 . . . 15 . . . 12 . . . 11 . . . 7 . . . 8 . . . . . . .' },
  /* somebody who runs the last bit */
  10: { root: 65.4, tempo: 112, bars: [[0, 'm'], [-4, 'M'], [-2, 'M'], [-5, 'M']], bass: '0 . 0 0 . 0 . 0 0 . 0 0 . 7 . 12', kick: [0, 3, 8, 11], snare: [4, 12], keys: [0, 1, 2, 4, 6, 8, 9, 10, 12, 14],
    tune: '0 . 3 . 7 . 12 . . . 10 . 7 . 3 . 0 . 3 . 8 . 12 . . . 8 . 3 . . . -2 . 2 . 5 . 10 . . . 8 . 5 . 2 . 7 . 11 . 14 . . . . . . . . . . . . .' },
  /* a wheel, a pedal, and a thread */
  11: { root: 69.3, tempo: 90, bars: [[0, 'm'], [5, 'm'], [-4, 'M'], [-5, 'M']], bass: '0 . 7 . 0 . 7 . 0 . 7 . 0 . 7 .', kick: [0, 8], snare: [], keys: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], echo: 4,
    tune: '7 . . 8 . . 7 . 3 . . . . . . . 8 . . 12 . . 8 . 5 . . . . . . . 3 . . 7 . . 3 . 0 . . . . . . . 2 . . -1 . . 2 . 7 . . . . . . .' },
  /* the heart, slower */
  12: { root: 51.9, tempo: 54, bars: [[0, 'm'], [-4, 'M'], [5, 'm'], [0, 'm']], bass: '0 . 0 . . . . . . . . . . . . .', kick: [0, 2], snare: [], keys: [0, 9],
    tune: '12 . . . . . . . 10 . . . . . . . 8 . . . . . . . 7 . . . . . . . 5 . . . . . . . 3 . . . . . . . 2 . . . . . . . 0 . . . . . . .' },
  /* two voices that want to be two */
  13: { root: 82.4, tempo: 96, bars: [[0, 'm'], [3, 'M'], [-2, 'M'], [-5, 'M']], bass: '0 . 0 . . 0 . . 0 . 0 . . 7 . .', kick: [0, 5, 8, 13], snare: [4, 12], keys: [0, 1, 4, 6, 8, 9, 12, 14], echo: 2,
    tune: '0 . 3 . 7 . . . 5 . 3 . . . . . 3 . 5 . 10 . . . 7 . 5 . . . . . 10 . 7 . 5 . . . 3 . 2 . . . . . 11 . 7 . 2 . . . -1 . . . . . . .' },
  /* good evening, nine times */
  14: { root: 55, tempo: 84, bars: [[0, 'm'], [-4, 'M'], [3, 'M'], [-5, 'M']], bass: '0 . . 0 . . 7 . 0 . . 12 . . 7 .', kick: [0, 6, 8], snare: [4, 12], keys: [0, 2, 4, 7, 8, 10, 12, 14], box: true, bell: 440,
    tune: '12 . . . 12 . 15 . . . . . 19 . . . 12 . . . 12 . 15 . . . . . 20 . . . 12 . . . 12 . 15 . . . . . 22 . . . 23 . . . 19 . . . 14 . . . 11 . . .' },
  /* a waltz that somebody has stopped in the middle */
  8: { root: 65.4, tempo: 78, bars: [[0, 'm'], [5, 'm'], [-4, 'M'], [-5, 'M']], bass: '0 . . 7 . . 7 . 0 . . 7 . . . .', kick: [0, 8], snare: [], keys: [0, 3, 6, 8, 11, 14], box: true,
    tune: '12 . . 15 . . 19 . . . . . 15 . . . 17 . . 20 . . 17 . . . . . 12 . . . 8 . . 12 . . 15 . . . . . 12 . . . 11 . . 14 . . 7 . . . . . . . . .' },
  /* the hum, at last with everybody else in it */
  7: { root: 65.4, tempo: 80, bars: [[0, 'M'], [-3, 'm'], [5, 'M'], [-5, 'M']], bass: '0 . . 0 . . 7 . 0 . . 12 . . 7 .', kick: [0, 6, 8], snare: [4, 12], keys: [0, 2, 4, 7, 8, 10, 12, 14], box: true,
    tune: '7 . . . 16 . . . 14 . . . 12 . . . 9 . . . 12 . . . 11 . . . 7 . . . 12 . . . 17 . . . 16 . . . 12 . . . 11 . . . 14 . . . 7 . . . . . . .' },
};
Object.values(SCORE).forEach(s => {
  const list = t => t.split(' ').map(x => x === '.' ? null : +x); s.tune = list(s.tune); if (s.mirror) s.tune = [...s.tune, ...s.tune.map((_, i) => s.tune[30 - i + i % 2 * 2] ?? null)]; if (s.bass) s.bass = list(s.bass);
});

Object.assign(Sound, {
  score: () => SCORE[G.day] || SCORE[1],
  up: (root, n) => root * 2 ** (n / 12),
  /* one note of a tune: struck, or from the music box */
  note(f, at, len, vol, to, box) {
    this.tone({ at, len: len * (box ? 1.6 : 1), vol, f, type: box ? 'sine' : 'triangle', to }); if (box) this.tone({ at, len: .16, vol: vol * .5, f: f * 4, type: 'sine', to }); else this.tone({ at, len: len * .6, vol: vol * .22, f: f * 2, type: 'square', cut: 1800, to });
  },
  /* in court. `fast` is a debate */
  drums(fast) {
    let step = 0, next = this.t + .05; const m = this.music, s = this.score();
    this.loop = setInterval(() => {
      if (!this.ctx) return; if (next < this.t - .3) next = this.t + .05;        // the tab was asleep
      while (next < this.t + .15) {
        const at = Math.max(0, next - this.t), i = step % 16, n = step % 64, h = Math.max(this.heat, fast ? 2 : 0), [up, kind] = s.bars[n >> 4], chord = this.up(s.root, up), beat = 60 / (s.tempo + h * 6 + (fast ? 10 : 0)) / 4;
        if (s.kick.includes(i) || (h > 1 && i === 13)) this.tone({ at, len: .2, vol: .46, f: 120, f2: 42, type: 'sine', to: m });
        if (s.snare.includes(i) || (fast && i === 12)) { this.hiss({ at, len: .13, vol: .18, type: 'bandpass', f: 1500, to: m }); this.tone({ at, len: .08, vol: .09, f: 190, type: 'triangle', to: m }); }
        if (s.keys.includes(i) || (h > 1 && i % 2) || h > 2) this.hiss({ at, len: .022, vol: i % 4 ? .07 : .12, f: 3400 + (i * 733 % 1200), to: m });
        if (n === 63) this.tone({ at, len: .7, vol: .045, f: 2093, type: 'sine', to: m }); if (s.bell && n % 32 === 0) this.tone({ at, len: 1.8, vol: .05, f: s.bell, type: 'sine', to: m });
        if (s.bass[i] != null) this.tone({ at, len: beat * 1.7, vol: .12, f: this.up(chord, s.bass[i]), type: 'sawtooth', cut: 360 + h * 130, to: m });
        if (h > 0 && (i === 2 || i === 10)) [0, kind === 'm' ? 3 : 4, 7].forEach(x => this.tone({ at, len: beat * (h > 1 ? 3 : 1.6), vol: .021, f: this.up(chord * 4, x), type: 'sawtooth', cut: 1300 + h * 300, to: m }));
        /* the tune comes in when something has been found out, and after a while anyway */
        if (h > 0 || step >= 128) { const t = s.tune[n], e = s.echo ? s.tune[(n + 64 - s.echo) % 64] : null; if (t != null) this.note(this.up(s.root * 4, t), at, beat * 2.4, h > 1 ? .062 : .045, m, s.box); if (e != null) this.note(this.up(s.root * 8, e), at, beat * 1.8, .022, m, true); }
        next += beat; step++;
      }
    }, 50);
  },
  /* at the desk, and in the evenings: a bar of the same tune now and then, slowly, as if somebody had left a music box open downstairs */
  far(first = 9) {
    clearInterval(this.box); const m = this.music, title = G.scene === 'title', s = title ? SCORE.hum : this.score(); let wait_ = first, bar = 0;
    this.box = setInterval(() => {
      if (!this.ctx || this.music !== m) return clearInterval(this.box); if (--wait_ > 0) return; const from = bar * 32 % s.tune.length, beat = title ? .19 : .24; bar++; wait_ = title ? 13 : 19;
      s.tune.slice(from, from + 32).forEach((n, i) => { if (n != null) { const f = this.up(s.root * 4, n) * (s.out && i % 8 === 4 ? s.out : 1); this.tone({ at: .1 + i * beat, len: 1.5, vol: .026, f, type: 'sine', to: m }); this.tone({ at: .1 + i * beat, len: .3, vol: .006, f: f * 4, type: 'sine', to: m }); } });
    }, 1000);
  },
});
