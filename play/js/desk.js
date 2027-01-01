/* The morning: a file of papers, eight checks. Reading is free, checking is not. */
const Desk = {
  mode: 'hand', first: null, rule: null, pos: {}, top: 10, lifted: null,
  async run() {
    Stage.clear(); Scenery.set('booth', Stage.tall ? 132 : 150); Sound.play('rain');
    this.mode = 'hand'; this.first = this.rule = this.lifted = null; this.pos = {};
    const w = $('#world'); w.className = 'desk';
    w.innerHTML = `
      <div class="surface"><div class="dim"></div></div>
      <div class="lens" hidden><div class="glass"></div></div>
      <nav class="tools" aria-label="Tools">
        <button data-m="hand"><i class="ic hand"></i>Read</button>
        <button data-m="mag"><i class="ic mag"></i>Magnify</button>
        <button data-m="cmp"><i class="ic cmp"></i>Compare</button>
        <button data-m="rules"><i class="ic book"></i>Rulebook</button>
        <button data-m="notes"><i class="ic note"></i>Notes <b class="count"></b></button>
        <button data-m="think"><i class="ic think">?</i>Think <b class="left"></b></button>
        <button class="go" data-m="go">To court</button>
      </nav>
      <p class="tip" role="status"></p>`;
    $('#hud').innerHTML = `<div class="hours"><b class="time"></b><span class="tickets"></span><small></small></div>`;
    $$('.tools button', w).forEach(b => b.onclick = () => this.tool(b.dataset.m));
    const teach = Teach.wants('desk'), all = Object.keys(Case().docs).filter(id => id !== Case().late || G.hasLog); (teach ? Teach.papers : all).forEach(id => this.lay(id));
    this.bind(); this.sync(); this.tool('hand'); this.meter();
    Stage.onfit = () => this.place();
    const late = () => { if (!G.hasLog) this.timer = setTimeout(() => this.deliver(), (teach ? 75000 : 45000) / FAST); };
    Stage.black(false);
    if (!G.heard.brief && ((!window.__fast && !window.__jump) || window.__teach)) { G.heard.brief = 1; await this.card1(); }
    if (teach) Teach.desk().then(() => { all.filter(id => !Teach.papers.includes(id)).forEach((id, i) => setTimeout(() => { if ($('.surface')) { this.lay(id, true); Sound.paper(); } }, i * 260 / FAST)); late(); }); else late();
    if (!teach && Settings.first('desk')) Trial.lesson({ t: 'The morning', x: ['Something in these papers isn\'t true. Read them, and find out where they don\'t fit together.',
      'Papers with something on them carry a <b>blue number</b>. ' + (Level().marks === 'lines' ? 'The lines that matter are <b>underlined in blue</b>.' : 'It says how much there is to find.'),
      'Use the <b>magnifier</b> on one line, or <b>compare</b> two lines on different papers. What you find becomes a note, and notes win trials.', 'If you are stuck, <b>Think</b>.'] });
    await new Promise(r => this.leave = r);
    clearTimeout(this.timer); Stage.onfit = null;
  },
  /* what has happened, who is who, and what there is to find out. Once every morning, and then in the log */
  brief(again) {
    const b = Case().brief; return `<div class="brief"><p>${esc(b.what)}</p><ul>${b.who.map(w => Array.isArray(w) ? w : ['', w.x, w.name]).map(([id, x, name]) => `<li>${id ? `<img src="${pic(`photo/${id}.png`)}" alt="">` : '<i></i>'}<span><b>${esc(name || called(id))}</b>${esc(x)}</span></li>`).join('')}</ul><p class="ask"><small>What I have to find out</small>${esc(b.ask)}</p>${again ? '' : '<p class="fine">You can read this again at any time, behind the three lines in the corner.</p>'}</div>`;
  },
  card1() {
    return new Promise(r => { const s = el('div', 'sheet', `<div class="rulebook lesson briefing"><h2>The case in short</h2>${this.brief()}<button class="yes">To the papers</button></div>`); $('#world').append(s); Sound.paper(); $('.yes', s).focus({ preventScroll: true }); $('.yes', s).onclick = () => { Sound.click(); s.remove(); r(); }; });
  },
  lay(id, slide) {
    const p = paper(id); $('.surface').append(p); this.pos[id] = null; this.place(id); this.marks();
    if (slide) p.animate([{ translate: '0 -420px' }, { translate: '0 0' }], { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)' });
  },
  place(only) {
    const s = $('.surface'); if (!s) return;
    const W = s.clientWidth, H = s.clientHeight, tall = Stage.tall;
    $$('.paper', s).forEach(p => {
      const id = p.dataset.doc, d = Case().docs[id]; if (only && only !== id) return;
      const max = [W - p.offsetWidth - 4, H - 90];
      const at = this.pos[id] || (tall ? { x: d.t[0] * W, y: d.t[1] * H } : { x: d.x * W, y: d.y * H });
      this.move(p, Math.max(-40, Math.min(max[0] + 30, at.x)), Math.max(-10, Math.min(max[1], at.y)), !this.pos[id]);
    });
  },
  move(p, x, y, soft) {
    const id = p.dataset.doc; if (!soft) this.pos[id] = { x, y };
    p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.rotate = Case().docs[id].r + 'deg';
  },
  meter() {
    /* on an easier day there are more checks, and each of them takes less time */
    const base = Case().checks || 8, t = Math.round((9 * 60 + (base + G.bonus - G.checks) * 30 * base / (base + G.bonus)) / 5) * 5;
    $('#hud .time').textContent = `${String(t / 60 | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
    $('#hud .tickets').innerHTML = Array.from({ length: Math.max(G.checks, base + G.bonus + (Bond.test('mizuki+') ? 1 : 0)) }, (_, i) => `<i class="${i < G.checks ? '' : 'off'}"></i>`).join('');
    $('#hud small').textContent = G.checks ? `${G.checks} check${G.checks > 1 ? 's' : ''} before court` : 'Court is waiting';
    $('.count').textContent = G.notes.length || '';
    $('.left').textContent = Level().thoughts < 99 ? Hint.left() : ''; $('.go').classList.toggle('ready', !G.checks); this.marks();
  },
  /* as many checks as the level gives, also when it is changed in the middle of the morning */
  sync() { const more = Level().checks; G.checks = Math.max(0, G.checks + more - G.bonus); G.bonus = more; },
  refresh() { this.sync(); this.meter(); },
  /* the blue pencil: how much there is still to find on a paper, and on which lines */
  marks() {
    const how = Level().marks, t = how ? Hint.todo() : null, fits = how === 'lines' && this.first ? Hint.fits(this.first) : [], is = (p, v) => p === v || (p.endsWith('*') && p[0] === v[0]); $('.glass').dataset.of = '';
    $$('.surface .paper').forEach(p => {
      const n = t && t.docs[p.dataset.doc]?.size, tag = $('.tag', p); if (tag) tag.remove(); if (n) p.append(el('i', 'tag', String(n)));
      $$('[data-h]', p).forEach(h => { const k = h.dataset.h, on = how === 'lines'; h.classList.toggle('m-mag', on && t.mag.has(k)); h.classList.toggle('m-cmp', on && t.cmp.has(k)); h.classList.toggle('fits', fits.some(f => is(f, k))); });
    });
  },
  /* what to look at next, with the right tool in hand */
  async think() {
    if (!Hint.spend()) { Sound.miss(); toast('I have thought about it as hard as I can. From here on I just have to try.'); return; }
    const h = Hint.desk(); this.drop(); this.meter(); Sound.found(); toast(h.t, 9000, 'idea');
    if (h.how === 'mag' || h.how === 'cmp') this.tool(h.how); $$('.here').forEach(n => n.classList.remove('here'));
    if (h.doc) this.front($(`.surface [data-doc=${h.doc}]`));
    h.spots.forEach(s => { $$('.surface [data-h]').filter(n => n.dataset.h === s || (s.endsWith('*') && n.dataset.h[0] === s[0])).forEach(n => { this.front(n.closest('.paper')); n.classList.add('here'); setTimeout(() => n.classList.remove('here'), 9000); }); });
  },
  tip(t) { $('.tip').innerHTML = t; },
  async tool(m) {
    Sound.click();
    if (m === 'notes') return Folder.open({ tab: 'notes' });
    if (m === 'rules') return this.rulebook();
    if (m === 'go') return this.go();
    if (m === 'think') return this.think();
    this.mode = m; this.unpick(); if (m !== 'rule') this.rule = null;
    $('#world').dataset.mode = m; $('.lens').hidden = true;
    $$('.tools button').forEach(b => b.classList.toggle('on', b.dataset.m === m || (m === 'rule' && b.dataset.m === 'rules')));
    this.tip({ hand: 'Drag the papers around. Tap one to hold it up. Reading is free.',
      mag: 'Slide the glass over a paper. Tap a line to examine it: one check.',
      cmp: 'Tap a line, then a line on another paper. Holding them together costs one check.',
      rule: 'Tap the paper this rule should be tested on: one check.' }[m]);
  },
  async go() {
    $$('.toast.idea').forEach(t => t.remove());
    if (G.checks || Level().tray) {
      if (this.asking) return; this.asking = true;
      const n = await Talk.ask([['Stay', G.checks ? 'There is morning left.' : 'I want to read something again.'], ['Go to court', G.checks ? `${G.checks} check${G.checks > 1 ? 's' : ''} unused.` : 'I am ready.']], { head: Level().tray ? Hint.ready() : '' });
      this.asking = false; if (!n) return;
    }
    if (!G.hasLog) await this.deliver();
    this.drop(); this.leave();
  },
  /* the Archivist brings the right file by mistake */
  async deliver() {
    while ($('.sheet')) await wait(200);                 // not while the player is reading
    if (G.hasLog) return; G.hasLog = true; clearTimeout(this.timer);
    this.drop(); $('#world').inert = true; Sound.knock(); await wait(900);
    const visit = async lines => {                       // they stand there while they talk, and not a moment longer
      $('#world').classList.add('company'); Talk.onspeak = (who, face) => Evening.person(who, face); await Talk.run(lines);
      Talk.onspeak = null; $('#world').classList.remove('company'); $$('.visitor').forEach(v => v.remove());
    };
    await visit(Case().delivery.slice(0, 1));
    if (Case().byhand === 'none') { this.lay(Case().late, true); this.front($(`[data-doc=${Case().late}]`)); Sound.paper(); await wait(900); await visit(Case().delivery.slice(1)); $('#world').inert = false; return; }
    const h = el('div', 'inkhand', `<img src="${pic('cast/mizuki-hand.webp')}" alt="">`); $('.surface').append(h); Sound.paper(); this.lay(Case().late, true); this.front($(`[data-doc=${Case().late}]`));
    h.animate([{ transform: 'translateY(-420px)' }, { transform: 'translateY(0)', offset: .42 }, { transform: 'translateY(0)', offset: .6 }, { transform: 'translateY(-440px)' }], { duration: 1900 / FAST, easing: 'ease-in-out' }).onfinish = () => h.remove();
    await wait(1500);
    await visit(Case().delivery.slice(1)); $('#world').inert = false;
  },
  front(p) { p.style.zIndex = ++this.top; },
  lift(p) {
    this.drop(); this.lifted = p; this.front(p); p.style.zIndex = 9000; Sound.paper();
    const s = $('.surface'), W = s.clientWidth, H = s.clientHeight;
    const foot = Stage.tall ? 0 : 38, k = Math.min(1.75, (W - 24) / p.offsetWidth, (H - foot - 16) / p.offsetHeight);          // clear of the line of help
    p.classList.add('lifted'); s.classList.add('up'); p.style.rotate = '0deg'; p.style.scale = k;
    p.style.left = (W - p.offsetWidth) / 2 + 'px'; p.style.top = (H - foot - p.offsetHeight) / 2 + 'px';
  },
  drop() {
    const p = this.lifted; if (!p) return; this.lifted = null; this.front(p);
    p.classList.remove('lifted'); $('.surface').classList.remove('up'); p.style.scale = ''; this.place(p.dataset.doc);
  },
  bind() {
    const s = $('.surface'); let d = null;
    const spot = e => document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-h]');
    s.onpointerdown = e => {
      $$('.found').forEach(n => n.remove());
      const p = e.target.closest('.paper'), at = Stage.at(e);
      if (!p) { d = null; if (this.lifted) this.drop(); return; }
      if (this.mode === 'mag') { this.lens(e); if (e.pointerType !== 'mouse') s.setPointerCapture(e.pointerId); d = { p, tap: true, at }; return; }
      if (p !== this.lifted) this.front(p);
      d = { p, tap: true, at, x: p.offsetLeft, y: p.offsetTop };
      if (this.mode === 'hand') s.setPointerCapture(e.pointerId);
    };
    s.onpointermove = e => {
      if (this.mode === 'mag') {
        if (e.pointerType === 'mouse' || d) this.lens(e);
        const m = Stage.at(e); if (d && Math.hypot(m.x - d.at.x, m.y - d.at.y) > 12) d.tap = false;      // looking around, not examining
        return;
      }
      if (!d || this.mode !== 'hand' || this.lifted) return;
      const at = Stage.at(e), dx = at.x - d.at.x, dy = at.y - d.at.y;
      if (d.tap && Math.hypot(dx, dy) < 7) return;
      if (d.tap) { d.tap = false; d.p.classList.add('drag'); Sound.paper(); }
      const W = s.clientWidth, H = s.clientHeight;
      this.move(d.p, Math.max(-d.p.offsetWidth * .6, Math.min(W - 70, d.x + dx)), Math.max(-d.p.offsetHeight * .5, Math.min(H - 50, d.y + dy)));
    };
    s.onpointerup = e => {
      const c = d; d = null; if (!c) return; c.p.classList.remove('drag');
      const h = spot(e);
      if (this.mode === 'mag') { if (e.pointerType !== 'mouse') $('.lens').hidden = true; if (h && c.tap) this.examine(h.dataset.h); return; }
      if (!c.tap) return;
      if (this.mode === 'hand') return this.lifted === c.p ? this.drop() : this.lift(c.p);
      if (this.mode === 'cmp') return h ? this.pick(h) : 0;
      if (this.mode === 'rule') return this.test(c.p.dataset.doc);
    };
    s.onpointercancel = () => { d = null; };
    s.onpointerleave = () => { if (this.mode === 'mag') $('.lens').hidden = true; };
  },
  lens(e) {
    const L = $('.lens'), glass = $('.glass'), p = document.elementFromPoint(e.clientX, e.clientY)?.closest('.paper');
    $$('.hot').forEach(n => n.classList.remove('hot'));
    if (!p) { L.hidden = true; return; }
    const at = Stage.at(e), touch = e.pointerType !== 'mouse', z = 2.5, R = 96;
    L.hidden = false; L.style.left = at.x + 'px'; L.style.top = at.y - (touch ? 130 : 0) + 'px';
    if (glass.dataset.of !== p.dataset.doc) { const c = p.cloneNode(true); c.removeAttribute('style'); c.className = 'paper ' + Case().docs[p.dataset.doc].cls; c.style.width = p.style.width; glass.replaceChildren(c); glass.dataset.of = p.dataset.doc; }
    const r = p.getBoundingClientRect(), k = (p === this.lifted ? parseFloat(p.style.scale) || 1 : 1), a = -(parseFloat(p.style.rotate) || 0) * Math.PI / 180;
    const dx = (e.clientX - r.left - r.width / 2) / Stage.scale / k, dy = (e.clientY - r.top - r.height / 2) / Stage.scale / k;
    const lx = dx * Math.cos(a) - dy * Math.sin(a) + p.offsetWidth / 2, ly = dx * Math.sin(a) + dy * Math.cos(a) + p.offsetHeight / 2;
    glass.firstChild.style.transform = `translate(${R - lx * z}px,${R - ly * z}px) scale(${z})`;
    const h = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-h]');
    if (h) { h.classList.add('hot'); $$(`[data-h="${h.dataset.h}"]`, glass).forEach(n => n.classList.add('hot')); }
  },
  /* pay for a check once; the same one again is free */
  async spend(key, found) {
    $$('.toast.idea').forEach(t => t.remove()); $$('.here').forEach(n => n.classList.remove('here'));
    if (!(key in G.done)) {
      if (!G.checks) { Sound.miss(); toast('There is no morning left to check anything.'); return; }
      if (!Teach.on) G.checks--; G.done[key] = 1; this.meter(); Sound.key();
    }
    if (Case().notes[found]) {
      if (known(found)) this.meter();
      Sound.found(); this.card(found);
    } else toast(found, 4600);
    if (!G.hasLog && !Teach.on) { await wait(2600); if ($('.desk')) await this.deliver(); }
  },
  card(id) {
    $$('.found').forEach(n => n.remove());
    const n = Case().notes[id], c = el('div', 'found', `<small>Note, ${n.from}</small><b>${n.t}</b><p>${n.x}</p>${Folder.use(id)}`);
    c.setAttribute('role', 'status'); $('#fx').append(c); c.onclick = () => c.remove(); setTimeout(() => c.remove(), 7000);
  },
  examine(h) { const r = Case().magnify[h]; this.spend(Case().notes[r] ? 'mag:' + r : 'mag:' + h, r); },
  unpick() { $$('.picked').forEach(n => n.classList.remove('picked')); this.first = null; this.marks(); },
  pick(h) {
    Sound.click(); const id = h.dataset.h;
    if (!this.first || this.first === id) { const same = this.first === id; this.unpick(); if (!same) { this.first = id; $$(`.surface [data-h="${id}"]`).forEach(n => n.classList.add('picked')); this.marks(); this.tip('Now a line on another paper. Tap the first line again to let go.'); if (this.lifted) this.drop(); } return; }
    if (this.first[0] === id[0]) { toast('That is the same sheet. I need a second one.'); return; }
    const [a, b] = [this.first, id].sort(), is = (p, v) => p === v || (p.endsWith('*') && p[0] === v[0]);
    const m = Case().compare.find(([x, y]) => (is(x, a) && is(y, b)) || (is(x, b) && is(y, a)));
    this.unpick();
    [a, b].forEach(i => $$(`.surface [data-h="${i}"]`).forEach(n => n.animate([{ background: '#efe7c8' }, { background: 'transparent' }], 700)));
    this.spend(m && Case().notes[m[2]] ? 'cmp:' + m[2] : `cmp:${a}+${b}`, m ? m[2] : COMPARE_NOTHING);
    this.tip('Tap a line, then a line on another paper. Holding them together costs one check.');
  },
  rulebook() {
    this.drop(); $$('.found').forEach(n => n.remove());
    const s = el('div', 'sheet', `<div class="rulebook"><button class="shut" aria-label="Close">Close</button><h2>Regulations</h2><p class="sub">Court of Closure, for examiners</p><ol>${
      Case().rules.map(r => `<li><p>${r.t}${Level().marks === 'lines' && Hint.todo().rule[r.id] ? '<em class="worth">Worth testing</em>' : ''}</p><button data-r="${r.id}">Test a paper</button></li>`).join('')}</ol>
      <p class="fine">Not every error is a crime. Some papers are wrong because the city is tired.</p></div>`);
    $('#world').append(s); Sound.paper();
    s.onclick = e => { const b = e.target.closest('[data-r]'); if (b || e.target === s || e.target.closest('.shut')) s.remove(); if (b) { this.rule = b.dataset.r; this.tool('rule'); } };
  },
  test(doc) { const r = Case().rules.find(x => x.id === this.rule); this.spend(`rule:${r.id}:${doc}`, r.hit[doc] || r.none); this.tool('hand'); },
};
