/* The stage, talk, and small helpers everything else leans on. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const FAST = window.__fast || 1;                       // tests speed the game up with this
const wait = (ms, pace = 1) => new Promise(r => setTimeout(r, ms * pace / FAST / (Talk.fast ? 5 : 1)));
const calm = () => Settings.still || matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}
/* where a picture is. In the one-file version (tools/onefile.js) they are all inside. */
const pic = p => (window.ART && window.ART[p]) || 'img/' + p;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

/* What the player has done: what a day starts with, and what outlives it (name, day, flags). */
const today = () => ({ checks: 8, done: {}, notes: [], hasLog: false, standing: 5, got: {}, broke: {}, heard: {}, asked: {}, verdict: '', held: 0, free: 4, thought: 0, bonus: 0 });
const fresh = () => ({ scene: 'title', day: 1, name: '', flags: {}, dawn: null, ...today() });
let G = fresh();
const Case = () => CASES[G.day - 1];
/* where Part Two begins (js/case9.js and after, js/walk.js, js/nights.js) */
const PART2 = 9;
const when = w => !w || w.split(' ').every(k => { const no = k[0] === '!', key = no ? k.slice(1) : k; return no !== (key === 'love' || /\W$/.test(key) ? Bond.test(key) : !!G.flags[key]); });
/* which picture somebody wears for a face. Some people only get cleaned up later (see `clean` in js/story.js). */
const mien = (who, face) => `${CAST[who].as || who}-${face}${CAST[who].clean && (G.day > 1 || G.scene === 'week' || G.flags[CAST[who].clean]) ? 'clean' : ''}`;
/* what somebody is called by now */
const called = who => { const c = CAST[who]; return c.later && G.flags[c.later[0]] ? c.later[1] : c.name; };
const isDoc = k => k in Case().docs;
/* how many checks there are today, as a word */
const COUNT = 'no one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen'.split(' ');
const checksToday = () => (Case().checks || 8) + Level().checks;
const known = n => { G.flags[n] = 1; if (!G.notes.includes(n)) { G.notes.push(n); return true; } };

const Stage = {
  W: 1138, H: 640, scale: 1, tall: false,
  fit() {
    const w = innerWidth, h = innerHeight, a = w / h;
    this.tall = a < 1;
    if (this.tall) { this.H = Math.max(800, Math.min(1080, 480 / a)); this.W = Math.max(480, this.H * a); }
    else { this.W = Math.min(1480, Math.max(900, 640 * a)); this.H = Math.max(640, Math.min(900, this.W / a)); }
    this.scale = Math.min(w / this.W, h / this.H);
    const s = $('#stage');
    s.style.width = this.W + 'px'; s.style.height = this.H + 'px';
    s.style.transform = `translate(-50%,-50%) scale(${this.scale})`;
    s.classList.toggle('tall', this.tall); s.style.setProperty('--up', Math.max(1, Math.min(1.5, .84 / this.scale)));      // what has to be read or hit on a small screen grows by this much
    Scenery.size();
    this.onfit && this.onfit();
  },
  /* pointer to stage units */
  at(e) {
    const r = $('#stage').getBoundingClientRect();
    return { x: (e.clientX - r.left) / this.scale, y: (e.clientY - r.top) / this.scale };
  },
  shake(big) {
    if (calm()) return;
    const n = big ? 14 : 6;
    $('#shaker').animate(Array.from({ length: 9 }, (_, i) => ({
      transform: i === 8 ? 'none' : `translate(${(Math.random() - .5) * n * 2}px,${(Math.random() - .5) * n}px) rotate(${(Math.random() - .5) * (big ? 1.4 : .5)}deg)` })),
      { duration: big ? 420 : 240 });
  },
  flash(color = '#e9dfc0', ms = 260) {
    if (calm()) return;
    const f = el('div', 'flash'); f.style.background = color; $('#fx').append(f);
    f.animate([{ opacity: .9 }, { opacity: 0 }], { duration: ms, easing: 'ease-out' }).onfinish = () => f.remove();
  },
  async black(on) {
    const c = $('#curtain');
    c.classList.toggle('on', on);
    await wait(on ? 520 : 420);
  },
  clear() { $('#world').innerHTML = ''; $('#world').className = ''; $('#hud').innerHTML = ''; this.onfit = null; },
};

/* ---------- talk ---------- */
const Talk = {
  onspeak: null, skip: null, open: false, fast: false,
  /* leap: somebody doesn't want to hear this. It ends with the conversation, or, while `long` is set, with the whole scene */
  leap: false, long: false, deep: 0,
  async say(who, text, face) {
    /* going fast ends at the first line that is new */
    if (this.leap) return; const box = $('#talk'), c = CAST[who], old = Read.mark(who, text); if (!old) this.fast = false; $('#skip').textContent = old ? 'Skip what I know' : this.long ? 'Skip the story' : 'Skip';
    if (this.onspeak) await this.onspeak(who, face);
    text = text.replace('{name}', G.name || 'examiner').replace('{Checks}', () => { const n = COUNT[checksToday()]; return n[0].toUpperCase() + n.slice(1); });
    Log.add(who ? 'talked' : 'thought', who ? called(who) : '', text.replace('*khm*', '(coughs)'));
    box.className = 'on ' + (who ? 'who-' + who : 'thought') + (old ? ' old' : '') + (old || this.deep ? ' way' : '');
    $('#talk .plate').innerHTML = who ? `<b>${esc(called(who))}</b>` : '';
    const out = $('#talk .words');
    out.innerHTML = '';
    // every letter is placed at once so that lines never jump while they are typed
    const parts = [...text.replace('*khm*', '\u0001')].map(ch => {
      const s = document.createElement('span');
      if (ch === '\u0001') { s.textContent = '(coughs)'; s.className = 'cough'; } else s.textContent = ch;
      s.style.visibility = 'hidden';
      return [ch, s];
    });
    out.append(...parts.map(p => p[1]));
    $('#talk .more').style.visibility = 'hidden';
    this.open = true;
    if (this.fast) {
      parts.forEach(p => { p[1].style.visibility = ''; }); await Promise.race([this.click(), new Promise(r => setTimeout(r, 55 / FAST))]);
      if (this.fast) { this.skip = null; this.open = false; return; } await this.click(); this.open = false; return;
    }
    let done = false;
    const voice = Voice.say(who, text);        // somebody's own voice, if there is a recording
    const rest = ch => /[.!?]/.test(ch) ? 190 : ch === ',' ? 90 : who === 'judge' ? 46 : 24, whole = voice ? parts.reduce((n, [ch]) => n + rest(ch), 0) : 0;
    const pace = Settings.pace, typing = (async () => {
      let n = 0;
      if (who === 'judge') Sound.crackle(true);
      for (const [ch, s] of parts) {
        if (done) break;
        s.style.visibility = '';
        if (ch === '\u0001') { Sound.cough(); await wait(900 * Math.min(1, pace)); continue; }
        if (!pace) continue;
        if (!voice && /\w/.test(ch) && n++ % 2 === 0) who ? Sound.blip(who) : Sound.key(.12);
        await wait(rest(ch), voice ? Math.max(pace, Voice.slow(voice, whole)) : pace);
      }
      done = true;
    })();
    await Promise.race([typing, this.click()]);
    if (this.leap) { done = true; Voice.stop(); if (who === 'judge') Sound.crackle(false); this.open = false; return; }
    if (!done) { done = true; parts.forEach(p => p[1].style.visibility = ''); }
    if (who === 'judge') Sound.crackle(false);
    $('#talk .more').style.visibility = '';
    await this.click(); Voice.stop();
    this.open = false;
  },
  click() { return new Promise(r => { this.skip = r; }); },
  /* a click stops it, and leaves the line standing */
  next() { this.fast = false; if (this.skip) { const f = this.skip; this.skip = null; f(); return true; } },
  async run(lines) {
    this.deep++; for (const [who, text, face, w] of lines || []) if (when(w)) await this.say(who, text, face || CAST[who]?.face);
    this.deep--; this.hide(); if (!this.long && !this.deep) this.leap = false;
  },
  /* past everything that has been read before, to the next new line, or to the next thing to do */
  hurry() { if (!this.open) return; Sound.click(); if (!$('#talk').classList.contains('old')) { if (!this.deep) return; this.leap = true; const f = this.skip; this.skip = null; if (f) f(); return; } this.fast = true; const f = this.skip; this.skip = null; if (f) { f(); setTimeout(() => { if (this.fast && this.skip) { const g = this.skip; this.skip = null; g(); } }, 0); } },
  hide() { $('#talk').className = ''; this.skip = null; },
  /* a decision out of the case files: something set, something said */
  async decide(list) {
    const can = list.filter(o => when(o.when)), c = can[await this.ask(can.map(o => [o.t, o.x]))]; mark(c.flag);
    if (c.fill) { $('.gap').textContent = c.fill; Sound.key(.5); await wait(900); }
    await this.run(c.talk);
  },
  /* a small question with a few buttons; `head` stands above them, `file` lets the player look things up first */
  ask(options, { head = '', file = false } = {}) {
    this.fast = this.leap = false; return new Promise(r => {
      const m = el('div', 'choices' + (file ? ' words' : ''), head ? `<h3>${head}</h3>` : '');
      options.forEach((o, i) => {
        const b = el('button', o[2] ? 'struck' : '', `<b>${o[0]}</b>${o[1] ? `<small>${o[1]}</small>` : ''}`); b.disabled = !!o[2];
        b.onclick = () => { Sound.click(); Log.add('choice', '', o[0]); m.remove(); r(i); };
        m.append(b);
      });
      if (file) { const f = el('button', 'look', 'Read the file first'); f.onclick = () => { Sound.click(); Folder.open(); }; m.append(f); }
      $('#world').append(m);
      $('button:enabled', m).focus({ preventScroll: true });
    });
  },
};

function toast(text, ms = 3600, cls = '') {
  $$('.toast').forEach(t => t.remove());
  const t = el('div', 'toast ' + cls, text); t.setAttribute('role', 'status');
  $('#fx').append(t);
  setTimeout(() => t.classList.add('off'), ms / FAST);
  setTimeout(() => t.remove(), ms / FAST + 400);
}

/* ---------- papers ---------- */
/* wraps every typed "e" of the bent key */
function bend(root) {
  $$('.crook', root).forEach(n => {
    const walk = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), list = [];
    while (walk.nextNode()) list.push(walk.currentNode);
    list.forEach(t => {
      if (!t.data.includes('e')) return;
      const s = document.createElement('span');
      s.innerHTML = esc(t.data).replace(/[^\s]*e[^\s]*/g, w => /[&]/.test(w) ? w : `<span class="w">${w.replace(/e/g, '<i class="e">e</i>')}</span>`);
      t.replaceWith(...s.childNodes);
    });
  });
  return root;
}
function paper(id) {
  const d = Case().docs[id], p = el('article', 'paper ' + d.cls);
  p.dataset.doc = id;
  p.style.width = d.w + 'px';
  p.innerHTML = d.html.replace('{more}', d.more && when(d.more[0]) ? d.more[1] : '').replace('<figure>', () => d.big ? `<figure><img src="${pic(`photo/${d.big}.png`)}" alt="Photograph of ${esc(CAST[d.big].name)}" draggable="false">` : '<figure>').replace('{name}', () => esc(G.name || 'Examiner')).replace('{initials}', () => esc((G.name || 'X').split(/\s+/).map(n => [...n][0] + '.').join(' '))) + (d.photo ? `<img class="idphoto" src="${pic(`photo/${d.photo}.png`)}" alt="Photograph of ${esc(CAST[d.photo].name)}" draggable="false"><i class="clip"></i>` : '');
  p.setAttribute('aria-label', d.name);
  return bend(p);
}

addEventListener('click', e => {
  Sound.wake();
  if (e.target.closest('button,input,a,.sheet')) return;
  Talk.next();
});
addEventListener('keydown', e => {
  Sound.wake(); if ($('#panel')) { if (e.key === 'Escape') Settings.shut(); return; }
  if (e.key === 's' && Talk.open && $('#talk').classList.contains('old') && !e.target.closest('input,textarea')) return Talk.hurry();
  if ((e.key === 'Enter' || e.key === ' ') && Talk.open && !e.target.closest('input') ) {
    if (!e.repeat) Talk.next();
    e.preventDefault();
  }
});
