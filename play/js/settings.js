/* How hard it is, and how fast people talk. Kept in this browser, next to the save, and never part of a save code. */
const LEVELS = {
  /* checks: more of them in the morning. thoughts: how often "Think" helps in one case. tray: how many papers lie ready in court.
     marks: what the blue pencil marks on the desk. weak: when the words that don't fit light up. again: a second try without candles.
     slow, beats, beat, near, decoys: how fast and how many in the games (js/games.js) */
  easy: { name: 'Easy', x: 'Clues are marked, and words that don\'t fit light up. Mistakes cost nothing. Think as often as you like.',
    checks: 6, thoughts: 99, tray: 4, marks: 'lines', weak: 'always', candles: false, again: true, slow: .72, beats: 5, beat: 1350, near: .26, decoys: 1 },
  normal: { name: 'Normal', x: 'Papers with clues are marked. Five candles, and a second try if they go out. Six thoughts for every case.',
    checks: 2, thoughts: 6, tray: 6, marks: 'papers', weak: 'later', candles: true, again: true, slow: .88, beats: 7, beat: 1120, near: .21, decoys: 2 },
  hard: { name: 'Hard', x: 'Nothing is marked, and nobody helps you. Every mistake puts out a candle, and five are all there is.',
    checks: 0, thoughts: 0, tray: 0, marks: '', weak: '', candles: true, again: false, slow: 1, beats: 9, beat: 920, near: .17, decoys: 3 },
};
const SPEEDS = { slow: ['Slow', 1.7], normal: ['Normal', 1], fast: ['Fast', .4], now: ['All at once', 0] };
const Settings = {
  key: 'reasonable-doubt-settings', level: 'normal', chosen: false, speed: 'normal', still: false, music: 7, sounds: 7, voices: 9, tongue: 'ja', told: {}, leaving: false,
  load() {
    try {
      const s = JSON.parse(localStorage.getItem(this.key)) || {}; if (Object.hasOwn(LEVELS, s.level)) { this.level = s.level; this.chosen = true; }
      if (Object.hasOwn(SPEEDS, s.speed)) this.speed = s.speed; this.still = !!s.still; for (const k of ['music', 'sounds', 'voices']) if (Number.isFinite(s[k])) this[k] = Math.max(0, Math.min(10, s[k])); if (s.told && typeof s.told === 'object') this.told = s.told;
      if (Object.hasOwn(TONGUES, s.speaks)) this.tongue = s.speaks;          // `tongue` was saved before anybody had chosen it
    } catch (e) { /* then the usual */ }
    if (window.__level || window.__fast || window.__jump) { this.level = window.__level || 'hard'; this.chosen = true; }          // tests know what they are doing
    this.show();
  },
  put() { try { localStorage.setItem(this.key, JSON.stringify({ level: this.level, speed: this.speed, still: this.still, music: this.music, sounds: this.sounds, voices: this.voices, speaks: this.tongue, told: this.told })); } catch (e) { /* then not */ } },
  show() { const s = $('#stage'); Object.keys(LEVELS).forEach(k => s.classList.toggle('level-' + k, k === this.level)); s.classList.toggle('quiet', this.still); },
  get pace() { return SPEEDS[this.speed][1]; },
  set(k, v) {
    this[k] = v; if (k === 'level') this.chosen = true; this.show(); this.put();
    if (k === 'level') { if ($('.desk')) Desk.refresh(); if (Trial.redraw) Trial.redraw(); }
  },
  /* true once, ever, and never for somebody who doesn't want any help */
  first(what) { if (!Level().tray || this.told[what]) return false; this.told[what] = 1; this.put(); return true; },
  levels() { return Object.entries(LEVELS).map(([k, l]) => `<button class="level${this.chosen && this.level === k ? ' on' : ''}" data-level="${k}" aria-pressed="${this.chosen && this.level === k}"><b>${l.name}</b><small>${l.x}</small></button>`).join(''); },
  /* the panel behind the small wheel. It can be opened at any time */
  open() {
    if ($('#panel')) return this.shut(); Sound.paper(); if (Trial.hold) Trial.hold(true);
    const p = el('div', 'sheet'), mid = !['title', 'end'].includes(G.scene); p.id = 'panel';
    const row = (key, now, all) => `<div class="row">${all.map(([v, t]) => `<button data-${key}="${v}" class="${now === v ? 'on' : ''}" aria-pressed="${now === v}">${t}</button>`).join('')}</div>`;
    const draw = () => {
      p.innerHTML = `<div class="rulebook settings"><button class="shut">Close</button><h2>Settings</h2><h3>How hard is it?</h3><div class="levels">${this.levels()}</div>
        <h3>How fast do they talk?</h3>${row('speed', this.speed, Object.entries(SPEEDS).map(([k, [t]]) => [k, t]))}<div class="pairs"><div><h3>Shaking and flashing</h3>${row('still', this.still ? '1' : '0', [['0', 'On'], ['1', 'Off']])}${Voice.tongues().length > 1 ? `<h3>Spoken language</h3>${row('tongue', Voice.tongue, Voice.tongues().map(k => [k, TONGUES[k]]))}` : ''}</div><div><h3>How loud is it?</h3>${[['music', 'Music'], ['sounds', 'Sounds'], ...(Voice.tongues().length ? [['voices', 'Voices']] : [])].map(([k, t]) => `<label class="loud">${t}<input type="range" min="0" max="10" data-loud="${k}" value="${this[k]}"></label>`).join('')}</div></div>
        <p class="fine">You can change this at any time, in the middle of a trial, too.${mid ? ' The game also saves itself, at the start of every part of a day.' : ''}</p>${mid ? `<div class="row"><button class="leave">Back to the title</button><button class="keep">Save or load</button></div><div class="kept" hidden>${Slots.html(false)}</div>` : ''}</div>`;
    };
    draw(); $('#stage').append(p); $('.level', p).focus({ preventScroll: true });
    p.oninput = e => { const k = e.target.dataset?.loud; if (!k) return; this[k] = +e.target.value; Sound.loud(); this.put(); if (k === 'sounds') Sound.click(); };
    p.onclick = e => {
      e.stopPropagation(); if (Slots.click(e, p)) return; if (e.target.closest('.keep')) { Sound.click(); const k = $('.kept', p); k.hidden = !k.hidden; if (!k.hidden) k.scrollIntoView({ block: 'end' }); return; } const at = k => e.target.closest(`[data-${k}]`)?.dataset[k], l = at('level'), s = at('speed'), q = at('still'), t = at('tongue');
      if (t) { Sound.click(); this.set('tongue', t); Voice.ready(); draw(); $(`[data-tongue=${t}]`, p).focus({ preventScroll: true }); Voice.say('me', 'Objection'); }
      else if (l || s || q) { Sound.click(); l ? this.set('level', l) : s ? this.set('speed', s) : this.set('still', q === '1'); draw(); $(l ? `[data-level=${l}]` : s ? `[data-speed=${s}]` : `[data-still="${q}"]`, p).focus({ preventScroll: true }); }
      else if (e.target.closest('.leave')) { this.leaving = true; location.reload(); } else if (e.target === p || e.target.closest('.shut')) { Sound.click(); this.shut(); }
    };
  },
  shut() { $('#panel')?.remove(); if (Trial.hold) Trial.hold(false); },
  /* asked once, before the first file is opened */
  ask() {
    return new Promise(done => {
      const m = el('div', 'sheet', `<div class="rulebook settings first"><h2>How hard should it be?</h2><div class="levels">${this.levels()}</div><p class="fine">You can change your mind at any time. It is behind the small wheel in the corner.</p></div>`);
      $('#world').append(m); Sound.paper(); $('.level', m).focus({ preventScroll: true });
      m.onclick = e => { const l = e.target.closest('[data-level]'), t = e.target.closest('[data-teach]'); if (t) { Sound.click(); this.told.teach = +t.dataset.teach; if (this.told.teach > 1) Teach.done(3); this.put(); m.remove(); done(); return; } if (!l) return; Sound.click(); this.set('level', l.dataset.level);
        $('.first', m).innerHTML = `<h2>Is this your first time here?</h2><div class="levels both2"><button class="level" data-teach="1"><b>Show me how</b><small>A short tutorial. You learn everything while you do it, one step at a time.</small></button><button class="level" data-teach="3"><b>I know how</b><small>No tutorial. You can find it later, under "How to play".</small></button></div>`; $('[data-teach]', m).focus({ preventScroll: true }); };
    });
  },
};
const Level = () => LEVELS[Settings.level];

/* What to do next. All of it is worked out from the case files: which line can be stopped, with what, and where that can be found.
   The words of the notes say why. So a new case has hints as soon as it has notes. */
const Hint = {
  left: () => Math.max(0, Level().thoughts - (Level().thoughts < 99 ? G.thought : 0) + (Level().thoughts && Level().thoughts < 99 && G.done['with.fumi'] ? 3 : 0)),
  spend() { if (!this.left()) return false; if (Level().thoughts < 99) G.thought++; return true; },
  moves: w => [...(w.objections || []), ...(w.both || []), ...(w.shows || [])],
  /* object to it, say that both are true, show what it belongs to (or agree with it) */
  kind: (w, o) => o.papers ? 'both' : (w.shows || []).includes(o) ? 'show' : 'object',
  must: w => [...w.needs, ...(w.enough || [])],
  open(w) { return this.moves(w).filter(o => !G.got[o.id] && this.must(w).includes(o.id)); },
  keys: o => [...new Set([...(o.with || []), ...(o.whole || []), ...(o.papers || []), ...(o.reasons || [])])],
  has: k => HAS(k),
  /* the best thing in the file for one move: a note, if there is one. "Both true" takes two */
  best(o) {
    const pick = l => l.find(k => !isDoc(k) && this.has(k)) || [].concat(o.show || []).find(k => l.includes(k) && this.has(k)) || l.find(k => this.has(k));
    if (!o.papers) return [pick(o.with)];
    const doc = l => l.find(k => isDoc(k) && this.has(k)), whole = o.whole.find(k => this.has(k)); return whole ? [doc([...o.papers, ...o.reasons]), whole] : [doc(o.papers) || pick(o.papers), pick(o.reasons)];
  },
  name: w => w.id === 'me' ? 'myself' : w.id === 'judge' ? 'the Judge' : w.call ? 'somebody who comes later' : w.pair ? 'the twins' : called(w.id),
  list: a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1],

  /* ---------- the morning ---------- */
  /* what can still be found: by the glass, by holding two together, by a rule. `docs` counts for every paper */
  todo() {
    const c = Case(), lines = Object.values(c.docs).flatMap(d => [...d.html.matchAll(/data-h="([^"]+)"/g)].map(m => m[1])), t = { mag: new Set(), cmp: new Set(), rule: {}, docs: {} }, left = n => c.notes[n] && !G.notes.includes(n);
    const at = (d, n) => (t.docs[d] = t.docs[d] || new Set()).add(n), all = h => h.endsWith('*') ? lines.filter(x => x[0] === h[0]) : [h];
    Object.entries(c.magnify).forEach(([h, n]) => { if (left(n)) { t.mag.add(h); at(h[0], n); } });
    c.compare.forEach(([a, b, n]) => { if (left(n)) [a, b].forEach(h => { all(h).forEach(x => t.cmp.add(x)); at(h[0], n); }); });
    c.rules.forEach(r => Object.entries(r.hit).forEach(([d, n]) => { if (left(n)) { (t.rule[r.id] = t.rule[r.id] || []).push(d); at(d, n); } }));
    return t;
  },
  /* what goes together with a line that has been picked */
  fits(h) {
    const is = (p, v) => p === v || (p.endsWith('*') && p[0] === v[0]), out = [];
    Case().compare.forEach(([a, b, n]) => { if (!Case().notes[n] || G.notes.includes(n)) return; if (is(a, h)) out.push(b); if (is(b, h)) out.push(a); }); return out;
  },
  goodFor(n) { return this.list([...new Set(Case().witnesses.filter(w => this.moves(w).some(o => this.keys(o).includes(n))).map(this.name))]); },
  /* before court: who is there something for, and who not */
  ready() {
    const has = w => this.moves(w).some(o => this.must(w).includes(o.id) && this.keys(o).some(k => G.notes.includes(k))), all = Case().witnesses, names = l => this.list([...new Set(l.map(this.name))]), yes = all.filter(has), no = all.filter(w => !has(w));
    return (yes.length ? `I have a note for ${names(yes)}.` : 'I don\'t have a note for any of the witnesses yet.') + (yes.length && no.length ? ` Nothing yet for ${names(no)}.` : '');
  },
  /* the most useful note that is still missing, and how to get it */
  desk() {
    const c = Case(), want = c.witnesses.flatMap(w => this.moves(w).filter(o => this.must(w).includes(o.id)).flatMap(o => { const n = this.keys(o).filter(k => c.notes[k]); return n.some(k => G.notes.includes(k)) ? [] : n; }));
    const doc = d => `"${c.docs[d].name}"`, here = h => this.has(h[0]);
    for (const n of new Set([...want, ...Object.keys(c.notes)])) {
      if (G.notes.includes(n)) continue;
      const m = Object.keys(c.magnify).find(h => c.magnify[h] === n && here(h)); if (m) return { how: 'mag', spots: [m], t: `Something about ${doc(m[0])} is odd. I should look at it through the magnifier.` };
      const p = c.compare.find(x => x[2] === n && here(x[0]) && here(x[1])); if (p) return { how: 'cmp', spots: [p[0], p[1]], t: `${doc(p[0][0])} and ${doc(p[1][0])} don't quite fit together. I should compare them.` };
      for (const r of c.rules) for (const d in r.hit) if (r.hit[d] === n && here(d)) return { how: 'rule', rule: r.id, spots: [], doc: d, t: `The rulebook has something to say about ${doc(d)}. I should test it.` };
    }
    return { spots: [], t: 'I think that I have seen everything that matters. I can go to court.' };
  },

  /* ---------- the trial ---------- */
  /* the next thing to do: { do, line, o, keys } */
  step(w, here, there) {
    const T = Trial, open = this.open(w), at = (o, ls) => ls.find(l => T.on(o, l)), o = open.find(o => at(o, here));
    if (o) return { do: this.kind(w, o), o, line: at(o, here), keys: this.best(o) };
    if (open.some(o => at(o, there))) return { do: 'flip' };
    /* somebody knows who knows */
    const on = l => !!l && (open.some(o => T.on(o, l)) || on(l.adds)), by = here.find(l => l.adds && !here.some(x => x.id === l.adds.id) && on(l.adds)); return by ? { do: 'press', line: by } : { do: 'wait' };
  },
  /* said in up to three parts: which line, what is wrong with it, what to show */
  think(w, here, there, deep) {
    const s = this.step(w, here, there), c = Case(), title = k => `"${Folder.title(k)}"`, cap = t => t[0].toUpperCase() + t.slice(1);
    if (s.do === 'flip') return ['Told like this it holds together. I should hear it from the end.'];
    if (s.do === 'press' && w.rule?.press) return [`${called(s.line.who)} has only done as they were told. I should ask who told them.`];
    if (s.do === 'press') return [`"${cap(Trial.phrase(s.line))}." There is more behind that. I should press for it.`];
    if (s.do === 'wait') return ['Something hasn\'t been said yet. I should say nothing for a while, and wait.'];
    const why = [...s.keys, ...this.keys(s.o)].find(k => c.notes[k]);
    const say = [`"${cap(Trial.phrase(s.line))}." ` + (s.do === 'both' ? 'I believe that. But there is a paper that says something else, and I believe that as well.' : s.do === 'show' ? w.ring ? 'That is right. Somebody should say so, and say why.' : w.answer ? 'He would have had an answer to that.' : 'That is an answer. It only belongs to another question.' : 'That can\'t be right.')];
    if (deep > 0 && why) say.push(c.notes[why].x);
    if (deep > 1) say.push(s.do === 'both' ? `Both true. ${title(s.keys[0])} says otherwise, and ${title(s.keys[1])} is the reason why both are right.` : `I should ${s.do === 'object' ? 'object with' : w.ring ? 'agree, because of' : w.answer ? 'answer with' : 'show'} ${title(s.keys[0])}.`);
    return say;
  },
  /* after a mistake: was it the line, or the paper, or neither? */
  why(w, line, did) {
    const here = this.open(w).filter(o => Trial.on(o, line)); if (!here.length) return 'There is nothing the matter with that line. I should listen for a different one.';
    if (w.ring && !here.some(o => this.kind(w, o) === did)) return did === 'show' ? 'No. I don\'t agree with that at all. I should object to it.' : 'But that is right. I shouldn\'t object to it, I should agree.';
    if (!w.ring && !here.some(o => (o.papers ? 'both' : 'object') === (did === 'both' ? 'both' : 'object'))) return did === 'both' ? 'No. These can\'t both be true. That line needs an objection.' : 'I don\'t think that this was a lie. Perhaps both can be true.';
    return `It was the right line. ${did === 'both' ? 'Only not the right two papers.' : 'It just wasn\'t the right paper for it.'}`;
  },
  /* what lies ready next to the testimony: everything that helps, and a few that don't */
  tray(w) {
    const size = Level().tray; if (!size) return []; const docs = Object.keys(Case().docs).filter(this.has), all = [...docs, ...G.notes], out = new Set(this.open(w).flatMap(o => this.best(o)).filter(Boolean));
    const mix = k => seed(k.length * 7.3 + k.charCodeAt(0) + k.charCodeAt(k.length - 1) * 3.1 + w.id.length), rest = all.filter(k => !out.has(k)).sort((a, b) => mix(a) - mix(b));
    while (out.size < size && rest.length) out.add(rest.shift());
    return all.filter(k => out.has(k));
  },
};
