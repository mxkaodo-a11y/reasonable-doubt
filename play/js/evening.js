/* The stamp, and what it did. Nobody here will ever say whether it was right. */
const Verdict = {
  async run() {
    if (Case().unfinished) { G.verdict = 'pending'; G.flags['pending' + G.day] = 1; return; }          // nobody is left to stamp
    Stage.clear(); Scenery.set('verdict'); Sound.play('rain'); const w = $('#world'), name = Case().accused; w.className = 'verdict';
    w.innerHTML = `<div class="case"><h2>${name}</h2><p>File opened today. To be closed today.</p><div class="well"><span>Verdict</span></div><i class="tab">${name[0]}</i></div>
      <button class="reread">Read the file</button>
      <div class="stamps">${Object.entries(VERDICTS).map(([k, v]) => `<button data-v="${k}"><i class="grip"></i><b>${v.t}</b><small>${v.x}</small></button>`).join('')}</div>`;
    $('.reread').onclick = () => Folder.open();
    await Stage.black(false); const t0 = performance.now();
    const v = await new Promise(done => {
      let armed = null, d = null; const file = $('.case');
      const over = e => { const r = file.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; };
      const arm = b => { armed = b; $$('.stamps button').forEach(x => x.classList.toggle('armed', x === b)); file.classList.toggle('waiting', !!b); if (b) toast('Bring it down on the file.', 2200); };
      $$('.stamps button').forEach(b => {
        b.onpointerdown = e => { d = { b, at: Stage.at(e), moved: false }; b.setPointerCapture(e.pointerId); };
        b.onpointermove = e => { if (!d) return; const a = Stage.at(e), dx = a.x - d.at.x, dy = a.y - d.at.y; if (Math.hypot(dx, dy) > 8) { if (!d.moved) Sound.click(); d.moved = true; } if (d.moved) { b.style.transform = `translate(${dx}px,${dy}px)`; b.classList.add('air'); file.classList.toggle('waiting', over(e)); } };
        b.onpointerup = e => { const c = d; d = null; if (!c || !c.moved) return; b.dataset.dragged = 1; setTimeout(() => delete b.dataset.dragged, 50); if (over(e)) return done(b.dataset.v); b.style.transform = ''; b.classList.remove('air'); file.classList.remove('waiting'); };
        b.onpointercancel = () => { d = null; b.style.transform = ''; b.classList.remove('air'); };
        b.onclick = () => { if (b.dataset.dragged) return; Sound.click(); if (armed === b && b.matches(':focus-visible')) return done(b.dataset.v); arm(b); };
      });
      file.onclick = () => armed && done(armed.dataset.v);
    });
    G.verdict = v; G.held = Math.round((performance.now() - t0) / 1000); G.flags[v + G.day] = 1;
    for (const [flag, is] of Object.entries(Case().sums || {})) if (is()) G.flags[flag] = 1;
    const m = el('div', 'stamp red big', VERDICTS[v].t); $('.well').append(m); $('.stamps').classList.add('gone'); $('.reread').remove(); $$('.toast').forEach(t => t.remove()); $('.case').classList.remove('waiting');
    Sound.hush(.02); Sound.thud(); Stage.shake(true); await wait(2100); await Stage.black(true);
  },
};

const Evening = {
  async run() {
    Stage.clear(); Scenery.set('none'); const w = $('#world'); w.className = 'evening';
    Talk.onspeak = (who, face) => this.person(who, face);
    for (const s of Case().evening[G.verdict]) {
      if (!when(s.when)) continue; if (s.flag) mark(s.flag);
      if (s.scene) { await Stage.black(true); w.innerHTML = ''; Scenery.set(s.scene); Sound.play('rain'); await Stage.black(false); }
      if (s.sound) { Sound.hush(.8); await wait(900); Sound[s.sound](); await wait(4300); }
      if (s.paper) await this.newspaper(s.paper);
      if (s.days) await this.days(Case().date, s.days, s.label);
      if (s.letter) await this.letter(s.letter);
      if (s.sheet) await this.table(s.sheet, (s.choose || []).length);
      if (s.talk) await Talk.run(s.talk);
      if (s.choose) await Talk.decide(s.choose);
    }
    Talk.onspeak = null; await Stage.black(true);
  },
  person(who, face) {
    const c = CAST[who], w = $('#world'), side = c && c.side || ''; if (!c || !c.face) return;
    /* one visitor at a time, except for people who come in twos: those have a side */
    $$('.visitor', w).forEach(v => { if (!side || !v.dataset.side) if (v.dataset.side !== side) v.remove(); });
    let a = $(`.visitor[data-side="${side}"]`, w);
    if (!a) { a = el('div', 'visitor', '<img alt="">'); a.dataset.side = side; w.append(a); }
    const all = $$('.visitor', w); all.forEach(v => { v.classList.toggle('duo', all.length > 1); v.classList.toggle('away', v !== a); });
    $('img', a).src = pic(`cast/${mien(who, face)}.webp`); $('img', a).alt = `${CAST[who].name}, ${face}`;
  },
  /* the court has never once spelled an examiner's name right */
  misname(n) {
    if (Bond.test('court+')) return n;                  // unless it is very pleased
    const a = [...n], low = c => c && c !== c.toUpperCase(), from = n.lastIndexOf(' ') + 1;
    for (const k0 of [from + 2, from + 1, 1]) for (let k = k0; k < a.length - 1; k++)
      if (low(a[k]) && low(a[k + 1]) && a[k] !== a[k + 1]) { [a[k], a[k + 1]] = [a[k + 1], a[k]]; return a.join(''); }
    return n + (n.at(-1) || '');
  },
  async newspaper(k) {
    const p = Case().papers[k], w = $('#world'), n = el('div', 'news', `<header><small>Evening edition</small><h1>The Varn Notice</h1><small>Two coins</small></header><h2>${p.head}</h2>
      <div class="cols"><p>${p.lead.replace('{misname}', esc(this.misname(G.name))).replace('{name}', esc(G.name))}</p><p>${p.more}</p></div><aside>${p.side.map(s => `<div><b>${s[0]}</b><p>${s[1]}</p></div>`).join('')}</aside>`);
    await Stage.black(true); w.innerHTML = ''; Scenery.set('verdict'); w.append(n); await Stage.black(false); Sound.paper(); n.classList.add('in'); await wait(900); await this.tap();
  },
  async tap() { const h = el('p', 'goon', 'Tap to go on'); $('#world').append(h); Talk.open = true; await Talk.click(); Talk.open = false; h.remove(); },
  async letter(l) { const n = el('div', 'letter', `<h3>${l[0]}</h3>${l.slice(1).map(t => `<p>${t}</p>`).join('')}`); $('#world').append(n); Sound.paper(); await wait(500); await this.tap(); },
  /* one paper from the file, alone on the table */
  async table(k, choices = 2) {
    const w = $('#world'); await Stage.black(true); w.innerHTML = ''; Scenery.set('verdict'); const many = choices > 2, t = el('div', 'table' + (many ? ' beside' : '')), p = paper(k); t.append(p); w.append(t);
    p.style.zoom = Math.min(1.8, (Stage.W - 40) / p.offsetWidth, (Stage.H - (Stage.tall ? many ? 440 : 330 : 230)) / p.offsetHeight); await Stage.black(false); Sound.paper();
  },
  async days(from, n, label) {
    await Stage.black(true); $('#world').innerHTML = ''; Scenery.set('none');
    const c = el('div', 'calendar', '<div class="pad"></div>'); $('#world').append(c);
    const page = d => `<small>${d > 59 ? 'March' : d > 31 ? 'February' : 'January'}</small><b>${d > 59 ? d - 59 : d > 31 ? d - 31 : d}</b>`; $('.pad', c).innerHTML = page(from); await Stage.black(false); await wait(500);
    for (let i = 1; i <= n; i++) { const t = el('div', 'pad torn', page(from + i - 1)); $('.pad', c).innerHTML = page(from + i); c.append(t); Sound.paper(); t.animate([{ transform: 'none' }, { transform: 'translate(120px,420px) rotate(48deg)', opacity: 0 }], { duration: 700 / FAST, easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'forwards' }); await wait(n > 5 ? 270 : 520); }
    c.append(el('p', '', label)); await wait(1500);
  },
};

const Report = {
  async run() {
    Stage.clear(); Scenery.set('verdict'); Sound.play('rain'); const w = $('#world'); w.className = 'report' + (G.flags.end_key && Case().last || Case().leans ? ' leans' : '');
    w.innerHTML = `<div class="platen"><div class="sheetp"><p class="typed"></p></div><i class="roller"></i></div><p class="goon">Type your report. Any key, or tap.</p>`;
    await Stage.black(false); const out = $('.typed', w), text = Case().report, all = [...typeof text === 'function' ? text() : text]; let n = 0, word = null, last = performance.now();
    await new Promise(done => {
      const hit = () => { last = performance.now(); const c = all[n++]; if (c == null) return; const s = el('span', c === 'e' ? 'e' : ''); s.textContent = c; if (c === ' ') { word = null; out.append(s); } else { if (!word) out.append(word = el('span', 'w')); word.append(s); } c === ' ' ? Sound.key(.15) : Sound.key(.5); if (n >= all.length) { Sound.bell(); off(); setTimeout(done, 700 / FAST); } };
      const type = () => { for (let i = 0; i < 2; i++) hit(); }, key = e => { if (!e.metaKey && !e.ctrlKey && e.key !== 'Tab') type(); }, tap = () => type();
      const idle = setInterval(() => { if (performance.now() - last > 1500 / FAST) { hit(); last = performance.now() - 1380 / FAST; } }, 60);
      const off = () => { removeEventListener('keydown', key); removeEventListener('pointerdown', tap); clearInterval(idle); };
      addEventListener('keydown', key); addEventListener('pointerdown', tap);
    });
    $('.goon').remove(); Sound.hush(.8);
    await (Case().ending ? this.night() : this.letter(out));
    await Stage.black(true);
  },
  /* day one: the camera rests on a perfectly straight "e" */
  async letter(out) {
    const es = $$('.e', out), e = es[Math.floor(es.length / 2)], p = $('.platen'), r = e.getBoundingClientRect(), c = p.getBoundingClientRect();
    p.style.transformOrigin = `${(r.left + r.width / 2 - c.left) / Stage.scale}px ${(r.top + r.height * .5 - c.top) / Stage.scale}px`;
    const st = $('#stage').getBoundingClientRect(); p.style.transform = `translate(${(st.left + st.width / 2 - r.left - r.width / 2) / Stage.scale}px,${(st.top + st.height * .4 - r.top - r.height / 2) / Stage.scale}px) scale(11)`;
    await wait(3200); await Talk.run(Case().after);
  },
  /* later days end in the office. 'outage': the city goes dark, and this building does not. 'forty': something under the door. 'lining': something in the coat. */
  async night() {
    const w = $('#world'); await Stage.black(true); w.innerHTML = ''; w.className = 'evening'; Scenery.set('office'); await Stage.black(false); await wait(800);
    if (Case().ending === 'outage') { Scenery.out = performance.now(); Sound.out_(); }
    Talk.onspeak = (who, face) => Evening.person(who, face);
    for (const l of Case().after) {
      if (l[0] !== '*') { await Talk.run([l]); continue; }
      if (l[1] === 'typing') { await wait(900); Sound.under(true); await wait(2200); }
      if (l[1] === 'stop') { Sound.under(false); await wait(1600); }
      if (l[1] === 'sheet') { w.append(el('div', 'forty', `<p>${'<i class="e">e</i>'.repeat(40)}</p>`)); Sound.paper(); await wait(1500); }
      if (l[1] === 'rewind') { await wait(700); Sound.rewind(); await wait(2300); }
      if (l[1] === 'lining') { $$('.visitor').forEach(v => v.remove()); w.append(el('div', 'lining', '<p class="hand">Don\'t drink the tea.</p>')); Sound.hush(.03); Sound.paper(); await wait(3200); }
    }
    Talk.onspeak = null; Sound.under(false); await Stage.black(true); Scenery.out = 0;
  },
};

const End = {
  async run() {
    Stage.clear(); Scenery.set('title'); Sound.play('rain'); const w = $('#world'), more = CASES[G.day], spent = G.flags['week' + G.day], s = G.held % 60, m = G.held / 60 | 0, many = (n, t) => `${n} ${t}${n === 1 ? '' : 's'}`; w.className = 'fin';
    if (Case().last) return this.last(w, m, s, many);
    /* a file that isn't part of anything goes back into its drawer */
    if (Case().bonus) { w.innerHTML = `<h2>The drawer is closed</h2><p>You held the stamp for ${m ? many(m, 'minute') + ' and ' : ''}${many(s, 'second')}.</p><p>There is nothing else in it.</p><div><button class="again">Open this file again</button><button class="home">Leave the building</button></div>`; const go = await this.pick(); return go === 'home' ? 'title' : 'morning'; }
    if (Case().part === 2) { const left = { 9: 13, 10: 12, 11: 11, 12: 9, 13: 8 }[G.day]; w.innerHTML = `<small class="partof">Part Two</small><h2>${Case().title}</h2><p>${Case().unfinished ? 'You have put the stamp away.' : `You held the stamp for ${m ? many(m, 'minute') + ' and ' : ''}${many(s, 'second')}.`}</p>${Walk.slip() ? `<p>Before the trial you had written down one name: ${esc(Walk.slip())}.</p>` : ''}<p>${COUNT[left] ? COUNT[left][0].toUpperCase() + COUNT[left].slice(1) : left} of you are left.</p><div><button class="next">${spent ? 'Go on to the next day' : 'Go on to the evening'}</button><button class="again">Open this file again</button><button class="home">Leave it for now</button></div>`; }
    else w.innerHTML = `<h2>End of the ${Case().day} day</h2><p>You held the stamp for ${m ? many(m, 'minute') + ' and ' : ''}${many(s, 'second')}.</p>
      ${spent && !more ? '<p>The next file is still being typed.</p>' : ''}<div>${!spent ? '<button class="next">Go on to the days between</button>' : more ? '<button class="next">Go on to the next day</button>' : ''}<button class="again">Open this file again</button><button class="home">Leave the building</button></div>`;
    const go = await this.pick();
    if (go === 'next' && !spent) return 'week';
    if (go === 'next') { G.day++; G.dawn = null; }
    return go === 'home' ? 'title' : 'morning';
  },
  /* the buttons work while the light is still coming up */
  pick() { const go = new Promise(r => $$('.fin button').forEach(b => b.onclick = () => { Sound.click(); r(b.className); })); Stage.black(false); return go; },
  /* the last page of all. It says how it has ended, and not whether that was right */
  async last(w, m, s, many) {
    const all = Case().endings, k = Object.keys(all).find(f => G.flags[f]) || 'end_goat', seen = Object.keys(all).filter(f => Book.has.has(f)).length; w.classList.add('last-page');
    w.innerHTML = `<small>Reasonable Doubt</small><h2>${all[k].t}</h2><p>${all[k].x}</p><p>You held the stamp for ${m ? many(m, 'minute') + ' and ' : ''}${many(s, 'second')}.</p><p class="ways">There are four ways out of ${Case().part === 2 ? 'this gate' : 'this building'}. ${seen >= 4 ? 'You have found all of them.' : `You have found ${COUNT[seen]}.`}</p>
      ${Case().part === 2 ? '' : `<p class="drawer"><b>A week and a half later the gate falls shut.</b> That is Part Two. What you have done comes with you. And there is one more file, in the bottom drawer, under "Cases and saves".</p>`}
      <p class="by">The city of Varn and its story by Mikado. The portraits were made with the Picrew image maker <span lang="ja">たょ錬成</span> by <span lang="ja">そんたょ</span>.</p><div>${Case().part === 2 ? '' : '<button class="next">Go on to Part Two</button>'}<button class="again">Open this file again</button><button class="home">Leave the building</button></div>`;
    const go = await this.pick(); if (go === 'next') { G.day = PART2; G.dawn = null; } return go === 'home' ? 'title' : 'morning';
  },
};
