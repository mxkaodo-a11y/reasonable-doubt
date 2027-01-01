/* The tutorial: one thing at a time, on the real papers of case one. It points at something, and waits until it has been done.
   Settings.told.teach: 1 somebody wants it, 2 they have done the desk, 3 they have done all of it. Asked once, and it can be started again under "How to play".
   A step: { t, at, until }   what to do, the thing to do it with, and how one can tell that it has been done
           { t, at, next: 1 } something to read, with a button. `tick` runs all the time, `quiet` shows nothing and only waits, `go` comes first */
const Teach = {
  on: false, start: null,
  wants(part) { const n = Settings.told.teach; return G.day === 1 && !this.on && (part === 'desk' ? n === 1 : n === 1 || n === 2); },
  done(n) { Settings.told.teach = Math.max(n, Settings.told.teach || 0); Settings.told.desk = 1; if (n > 2) Settings.told.court = 1; Settings.put(); },

  async steps(list, from = 0, of = 0) {
    const box = el('div', 'coach'), ring = el('div', 'spot'); let live = true, now = null; $('#stage').append(ring, box); const count = of || list.filter(s => !s.quiet).length; let n = from;
    const find = s => typeof s.at === 'function' ? s.at() : s.at ? $(s.at) : null, skip = new Promise(r => { this.skip = () => r('skip'); });
    /* while something is being shown, nothing else can be touched by accident */
    const guard = e => {
      if (!now || now.quiet || Talk.open || !$('#stage').contains(e.target) || e.target.closest('.coach, #panel, .logbook, #gear, #said, #mute, #skip, .choices')) return; const at = find(now); if (!now.next && at && at.contains(e.target)) return;
      e.stopPropagation(); e.preventDefault(); if (e.type === 'click') { box.classList.remove('nudge'); void box.offsetWidth; box.classList.add('nudge'); }
    };
    ['pointerdown', 'click'].forEach(t => addEventListener(t, guard, true));
    const place = () => {
      if (!live) return; const at = now && !now.quiet && !Talk.open && !$('#panel') ? find(now) : null, r = at && at.getBoundingClientRect(), st = $('#stage').getBoundingClientRect(), k = Stage.scale; ring.hidden = !r || !r.width; box.hidden = !now || !!now.quiet || Talk.open || !!$('#panel');
      if (!ring.hidden) { const p = now.pad ?? 7; ring.style.cssText = `left:${(r.left - st.left) / k - p}px;top:${(r.top - st.top) / k - p}px;width:${r.width / k + 2 * p}px;height:${r.height / k + 2 * p}px`; }
      if (!box.hidden) {      // not on top of what it is talking about
        const h = box.offsetHeight, w = box.offsetWidth, a = r && r.width ? [(r.left - st.left) / k, (r.top - st.top) / k, (r.right - st.left) / k, (r.bottom - st.top) / k] : null, W = Stage.W, H = Stage.H;
        const spots = [[(W - w) / 2, H - h - 14], [(W - w) / 2, 62], [14, H - h - 14], [14, 62], [W - w - 14, 62], [W - w - 14, H - h - 14], ...(a ? [[a[0] - w - 18, a[1]], [a[2] + 18, a[1]], [(a[0] + a[2] - w) / 2, a[1] - h - 18], [(a[0] + a[2] - w) / 2, a[3] + 18]].map(([x, y]) => [Math.max(8, Math.min(W - w - 8, x)), Math.max(8, Math.min(H - h - 8, y))]) : [])], hit = ([x, y]) => a ? Math.max(0, Math.min(x + w, a[2] + 12) - Math.max(x, a[0] - 12)) * Math.max(0, Math.min(y + h, a[3] + 12) - Math.max(y, a[1] - 12)) : 0;
        const best = spots.reduce((m, s) => hit(s) < hit(m) ? s : m); box.style.left = best[0] + 'px'; box.style.top = best[1] + 'px';
      }
      requestAnimationFrame(place);
    };
    place(); let out = 'done';
    for (const s of list) {
      if (s.when && !s.when()) { if (!s.quiet) n++; continue; } now = s; if (s.go) s.go(); if (!s.quiet) n++;
      box.innerHTML = s.quiet ? '' : `<small>Tutorial, ${n} of ${count}</small><p role="status">${s.t}</p><div>${s.next ? `<button class="on">${s.b || 'Next'}</button>` : ''}<button class="off">Skip the tutorial</button></div>`; const b = $('.on', box), no = $('.off', box); if (!s.quiet) { box.classList.remove('fresh'); void box.offsetWidth; box.classList.add('fresh'); } if (b) b.focus({ preventScroll: true });
      if (no) no.onclick = () => { Sound.click(); this.skip(); };
      const ok = new Promise(r => { if (s.next) b.onclick = () => { Sound.click(); r(); }; const look = () => { if (!live || now !== s) return; if (s.tick && !Talk.open && !$('#panel')) s.tick(); if (!s.next && s.until()) return r(); setTimeout(look, 60); }; look(); });
      if (await Promise.race([ok, skip]) === 'skip') { out = 'skip'; break; } if (!s.next && !s.quiet) Sound.found();
    }
    live = false; now = null; ['pointerdown', 'click'].forEach(t => removeEventListener(t, guard, true)); box.remove(); ring.remove(); return out;
  },

  /* ---------- the morning: two papers first, and the others when one knows what to do with them ---------- */
  papers: ['B', 'C'],
  async desk() {
    this.on = true; const doc = k => `.surface [data-doc=${k}]`, line = h => () => $(`.surface [data-h="${h}"]`), up = k => Desk.lifted?.dataset.doc === k, front = k => () => { Desk.drop(); Desk.front($(doc(k))); };
    const out = await this.steps([
      { at: doc('B'), pad: 2, t: 'This is what a witness has told the police. <b>Tap it</b> to read it.', go: front('B'), until: () => up('B') },
      { at: '.paper.lifted', pad: 2, t: 'She says that the bakery was <b>bright as day at 07:10</b>. Remember that, and tap the paper again to put it down.', until: () => !Desk.lifted },
      { at: doc('C'), pad: 2, t: 'This is a notice from the electric company. <b>Tap it</b>, too.', go: front('C'), until: () => up('C') },
      { at: '.paper.lifted', pad: 2, t: 'The power was off <b>from 06:00 to 07:30</b>. So how can the bakery have been bright at 07:10? One of them is wrong! Put it down again.', until: () => !Desk.lifted },
      { at: '[data-m=cmp]', t: 'When two papers don\'t fit together, use <b>Compare</b>.', until: () => Desk.mode === 'cmp' },
      { at: line('B.light'), t: 'First, tap what she says about the light.', go: front('B'), until: () => Desk.first === 'B.light' || G.notes.includes('dark') },
      { at: line('C.hours'), t: 'Then tap the line that doesn\'t fit together with it.', go: () => Desk.front($(doc('C'))), until: () => G.notes.includes('dark') },
      { at: () => $('.found') || $('[data-m=notes]'), next: 1, t: 'You have found something! It is a <b>note</b> now. Notes win arguments in court, so they are what you are looking for.' },
      { at: '[data-m=mag]', t: 'The other way to find one is to look very closely. Choose <b>Magnify</b>.', go: () => $$('.found').forEach(f => f.remove()), until: () => Desk.mode === 'mag' },
      { at: line('B.sign'), t: 'Tap her signature.', go: front('B'), until: () => G.notes.includes('blind') },
      { at: '#hud .hours', next: 1, t: 'Every check takes a little of the morning. The squares are the ones that you have left. These two were free.' },
      { at: '[data-m=think]', when: () => !!$('[data-m=think]')?.offsetWidth, next: 1, t: 'If you don\'t know what to do, <b>Think</b>. It shows you where to look next.' },
      { at: '[data-m=go]', next: 1, t: 'When you have seen enough, go <b>To court</b>. You don\'t have to find everything.' },
      { next: 1, b: 'Show me', t: 'Here come the other papers. It is the same with all of them: read them, and look for things that don\'t fit together. Take your time.', go: () => { $$('.found').forEach(f => f.remove()); Desk.tool('hand'); } },
    ]);
    this.on = false; this.done(out === 'skip' ? 3 : 2);
  },

  /* ---------- the afternoon: the first objection ---------- */
  async court(w) {
    this.on = true; const o = w.objections[0], l = o.line, T = () => Trial.now, key = () => Hint.best(o)[0], tray = () => $(`.tray [data-t="${key()}"]`), stop = () => { const t = T(); if (!t || $('.debate.held')) return; if (t.line() !== l) t.seek(l); else if (t.at() > .2) Trial.hold(true); };
    let out = await this.steps([{ at: '.pips', next: 1, go: () => Trial.hold && Trial.hold(true), t: 'A witness says a few lines, again and again. With the arrows you can go from one to the next. <b>One of these lines isn\'t true.</b>' }], 0, 7);
    for (let n = 1; out !== 'skip';) {
      out = await this.steps([
        { at: '.grab', t: 'The lamps were blazing? But there was no power! <b>Tap the big words</b> to stop her.', tick: stop, until: () => !!$('.debate.held') },
        { at: tray, when: () => !!tray(), t: 'Choose what proves that it isn\'t true.', until: () => !tray() || tray().classList.contains('on') },
        { at: '[data-a=object]', t: 'And now: <b>Object!</b>', until: () => !$('[data-a=object]') || !!$('.folder') },
        { at: () => $(`.folder [data-k="${key()}"]`), when: () => !!$('.folder'), t: 'Choose what proves that it isn\'t true.', until: () => !$('.folder') || $(`.folder [data-k="${key()}"]`).classList.contains('on') },
        { at: '.slam', when: () => !!$('.folder'), t: 'Show it to everybody.', until: () => !$('.folder') },
        { quiet: 1, until: () => !$('.debate') }, { quiet: 1, until: () => !!$('.debate') && !Talk.open },
      ], n, 7); if (G.got[o.id] || G.standing <= 0) break; n = 1;
    }
    if (out !== 'skip') await this.steps([
      { at: '.standing', next: 1, go: () => Trial.hold && Trial.hold(true), t: Level().candles ? 'That is how you win an argument! These candles are your standing. A wrong objection puts one out, and a good note lights it again.' : 'That is how you win an argument! And don\'t worry about mistakes: on Easy they cost you nothing.' },
      { at: '[data-a=wait]', next: 1, b: 'I am ready', t: 'You can also stop a line and <b>Press</b>, to hear more about it. Or <b>Say nothing</b>, and see what happens. She isn\'t finished yet, and neither are you!' },
    ], 5, 7);
    if (Trial.hold) Trial.hold(false); this.on = false; this.done(3);
  },
};

/* what to do in each of the small games, before the first one of its kind begins. Nothing moves until one is ready */
const HOW = {
  word: { t: 'Find the word', x: ['Letters are going to fly past. <b>Tap them in the right order</b>, and they spell the answer to the question at the top.', 'If you miss one, it comes back. On a keyboard you can also type them.'] },
  last: { t: 'The last word', x: ['The witness holds on to the story. You have to shake it off.', 'A ring closes in on a circle. <b>Tap when the two meet</b>, until all the words have come off. Then put the last sentence together, piece by piece.'] },
  who: { t: 'Point at somebody', x: ['There is a question at the top, and there are some people. <b>Choose the one who is the answer.</b>'] },
  recon: { t: 'What happened', x: ['This is the whole story in pictures, and some of them are missing. <b>Choose the picture that belongs in the gap.</b>', 'Be careful: some of these pictures never happened.'] },
};
