/* The afternoon: lines cross the room, and some of them can be stopped.
   A paper is enough to stop one, but then the Prosecutor argues. A note ends the argument. */
const Trial = {
  w: null, tapes: 0, lit: false, redraw: null, hold: null, spin: null, view: [], tried: {},
  async run() {
    Stage.clear(); Scenery.set('court'); Scenery.yaw = SEATS.judge; Scenery.open = false; this.tapes = 0; this.w = null; this.tried = {};
    $('#world').className = 'court'; this.people();
    $('#hud').innerHTML = `<div class="standing" role="img"></div>`;
    this.candles(); Stage.onfit = () => this.track();
    Talk.onspeak = (who, face) => this.speak(who, face);
    Sound.hush(.4); await Stage.black(false);
    Voice.ready(); const c = Case(); await Talk.run(c.open);
    for (const w of c.witnesses) { if (G.standing <= 0) break; await this.stand(w); }
    if (c.debate && G.standing > 0) { await this.stand(this.ring(c.debate)); this.w = null; await Stage.black(true); this.people(); Scenery.yaw = SEATS.def; this.track(); await Stage.black(false); }
    this.w = null; $$('.actor').forEach(a => a.classList.remove('empty', 'ghost')); await this.turn(this.seat('hinata')); Sound.hush(1);
    const n = Object.keys(G.broke).length;
    if (G.standing <= 0 && !Level().again) await Talk.run(EMPTY);
    await Talk.run(n === 0 ? c.closing.none : n < c.witnesses.length ? c.closing.some : c.closing.all);
    await Talk.run(c.closing.always);
    Talk.onspeak = null; Stage.onfit = null; await Stage.black(true);
  },
  /* the four who are always there */
  people() {
    Object.keys(SEATS).filter(k => /^ring/.test(k)).forEach(k => delete SEATS[k]);
    const stand = (seat, face) => `<div class="actor" data-seat="${seat}"><img alt=""${face ? ` src="${pic(`cast/${face}.webp`)}" data-want="${face}"` : ''}><div class="lectern"></div></div>`;
    $('#world').innerHTML = stand('witness') + stand('pros', Case().seats?.hinata ? '' : Case().part === 2 ? 'hinata-neutral' : 'hinata-smile') + stand('def', Case().def || 'akihito-neutral') + (CAST[Case().dock]?.face ? stand('dock', mien(Case().dock, CAST[Case().dock].face)) : '');
    this.track();
  },
  /* everybody at once: a debate, played like one witness with many mouths. Some of it is wrong, and has to be stopped. Some of it is right, and nobody has noticed */
  ring: d => ({ id: 'debate', ring: d.people.split(' '), goal: d.q, open: d.open, lines: d.lines, rule: RULES[d.rule], scrum: d.scrum, named: d.named, objections: d.object, shows: d.agree, needs: [...d.object, ...d.agree].map(o => o.id), broken: d.end, leave: d.leave || [['hinata', 'Well! That was refreshing. Nobody is any the wiser.', 'smile']],
    answer: { act: 'Agree', x: 'Show why', slam: 'That is why', fits: 'Agreed' }, nothing: [['', 'It is a good paper. It doesn\'t say what I would like it to say.']], wait: d.wait || [{ talk: [['', 'I say nothing. Nobody notices. They are all talking.']] }] }),
  async around(w) {
    await Stage.black(true); Sound.hush(.3); this.w = null; const n = w.ring.length; w.ring.forEach((_, i) => { SEATS['ring' + i] = i * 2 * Math.PI / n; });
    $('#world').innerHTML = w.ring.map((id, i) => { const f = mien(id, CAST[id].face); return `<div class="actor" data-seat="ring${i}"><img src="${pic(`cast/${f}.webp`)}" data-want="${f}" alt="${esc(CAST[id].name)}"><div class="lectern"></div></div>`; }).join('');
    this.w = w; this.spin = {}; Scenery.yaw = 0; this.track(); Scenery.paint(performance.now(), true); Sound.heat = 0; this.tune(); await Stage.black(false);
    const plate = el('div', 'banner', `<small>Debate</small><b>${w.goal}</b>${w.rule ? `<span>${w.rule.name}</span>` : ''}`); $('#world').append(plate); Sound.slam();
    /* once round the room, so that one knows who is there */
    if (!calm()) { Scenery.moving = true; const t0 = performance.now(), len = 2600 / FAST; await new Promise(r => { const go = now => { const k = Math.min(1, (now - t0) / len); Scenery.yaw = 2 * Math.PI * k * k * (3 - 2 * k); this.track(); k < 1 ? requestAnimationFrame(go) : r(); }; requestAnimationFrame(go); }); Scenery.moving = false; Scenery.yaw = 0; this.track(); } else await wait(1700);
    plate.classList.add('off'); setTimeout(() => plate.remove(), 400); await Talk.run(w.open);
    /* how a debate goes, once, and the rule of this one, once */
    const told = Settings.told, r = w.rule, key = 'rule_' + (r ? r.name : ''), first = !told.debate, x = [...(first ? ['They all talk now, and the room turns to whoever is speaking. One of them is wrong. And one of them is right, and nobody has noticed.', '<b>Object</b> to what is wrong. <b>Agree</b> with what is right. Both of them need a paper from the file.'] : []), ...(r && !told[key] ? r.x : [])];
    if (x.length) { told.debate = told[key] = 1; Settings.put(); await this.lesson({ t: first ? 'Everybody at once' : r.t, x }); }
    if (w.scrum) await Games.scrum(w.scrum);
  },
  candles(change) {
    const s = $('.standing'); if (!s) return;
    s.innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < G.standing ? 'lit' : ''}${change === -1 && i === G.standing ? ' out' : ''}"></i>`).join('');
    s.setAttribute('aria-label', `Standing: ${G.standing} of 5`);
  },
  lose() { if (!Level().candles) { Sound.miss(); return; } G.standing = Math.max(0, G.standing - 1); this.candles(-1); Sound.out_(); },
  /* somebody minds. Not on Easy: mistakes cost nothing there, and that goes for friends, too */
  hurt(who) { if (Level().candles) mark('hurt_' + who); },
  gain() { if (G.standing < 5) { G.standing++; this.candles(1); } },
  /* put the people where the camera thinks they are */
  track() {
    $$('.actor').forEach(a => {
      const p = look(Stage.W, Stage.H, SEATS[a.dataset.seat], 5, 0);
      const on = p && Math.abs(p[3]) < 1.1; a.style.visibility = on ? '' : 'hidden';
      if (on) a.style.transform = `translateX(${p[0] - Stage.W / 2}px)`;
    });
  },
  async turn(seat) {
    const to = SEATS[seat], from = Scenery.yaw; if (to == null) return;
    const d = Math.atan2(Math.sin(to - from), Math.cos(to - from)); if (Math.abs(d) < .01) return;
    Sound.whoosh(); Scenery.moving = true; const me = this.spin = {}, t0 = performance.now(), len = (calm() ? 1 : 460) / FAST;
    await new Promise(r => { const step = now => { if (this.spin !== me) return r(); const k = Math.min(1, Math.max(0, (now - t0) / len)), e = 1 - Math.pow(1 - k, 3.4);
      Scenery.yaw = from + d * e; this.track(); k < 1 ? requestAnimationFrame(step) : r(); }; requestAnimationFrame(step); });
    if (this.spin === me) { Scenery.moving = false; Scenery.paint(performance.now(), true); }
  },
  /* which of two people on the stand somebody is */
  spot(who) { return this.w && this.w.pair ? this.w.pair.indexOf(who) : -1; },
  /* where somebody is. The Prosecutor can be a witness, too */
  seat(who) { const n = this.w?.ring ? this.w.ring.indexOf(who) : -1; return n >= 0 ? 'ring' + n : who === 'judge' ? 'judge' : this.w && this.w.id === who ? 'witness' : Case().seats?.[who] || CAST[who].seat; },
  async face(who, face) {
    const all = $$(`[data-seat=${this.seat(who)}] img`), n = this.spot(who), im = all[Math.max(0, n)], want = mien(who, face), src = pic(`cast/${want}.webp`);
    if (n >= 0) all.forEach(x => x.classList.toggle('away', x !== im));
    if (!im || im.dataset.want === want) return;
    im.dataset.want = want; const next = new Image(); next.src = src;
    try { await next.decode(); } catch (e) { /* show it anyway */ }
    if (im.dataset.want !== want) return;               // a newer face got there first
    im.src = src; im.alt = `${CAST[who].name}, ${face}`;
    if (!calm()) im.animate([{ transform: 'scale(1.03,.96)' }, { transform: 'scale(.99,1.02)' }, { transform: 'none' }], { duration: 210 });
  },
  async speak(who, face) {
    if (!who && this.w?.pair) $$('[data-seat=witness] img').forEach(i => i.classList.remove('away'));       // a thought about both of them
    /* a thought that looks up at the bench. Once the curtain is open it stays open */
    if (!who && face === 'curtain') { Scenery.open = true; Scenery.paint(performance.now(), true); $('#world').classList.add('lit'); await this.turn('judge'); return; }
    $('#world').classList.remove('lit');
    const c = CAST[who]; if (!c || !c.seat) return;
    if (c.face && face) this.face(who, face);
    await this.turn(this.seat(who));
  },

  /* one witness, and a second try if all the candles go out */
  async stand(w) {
    await this.witness(w);
    while (G.standing <= 0 && Level().again) {
      await Talk.run(EMPTY); if (await Talk.ask([['Take a breath', 'Three candles are lit again, and the questions go on.'], ['Leave it at that', 'No more questions today.']])) return;
      G.standing = 3; this.candles(1); await this.witness(w, true);
    }
  },
  async enter(w) {
    if (w.ring) return this.around(w); if (w.id === 'judge') return this.above(w);
    /* whoever is called is still in their own place while they are being called */
    /* the player has never been in a picture */
    const self = w.id === 'me', c = self ? { ...CAST.me, name: esc(G.name || 'The examiner') } : CAST[w.id], people = w.pair || [w.id]; this.w = null; $('[data-seat=witness]').classList.remove('ghost'); $('[data-seat=pros]').classList.remove('empty'); if (w.call) await Talk.run(w.call); this.w = w;
    Sound.heat = 0; Sound.play('trial');
    const dock = $('[data-seat=dock]'); if (dock) dock.classList.toggle('empty', [Case().dock, CAST[Case().dock].as].includes(w.id)); $('[data-seat=pros]').classList.toggle('empty', w.id === 'hinata');          // nobody is in two places
    const stand = $('[data-seat=witness]'); stand.style.opacity = 0; await this.turn('witness');
    stand.classList.toggle('ghost', !!w.ghost); stand.classList.toggle('pair', !!w.pair); stand.innerHTML = (self ? `<div class="selfcard"><i class="clip"></i><span class="hand">${esc(G.name || 'Me')}</span><small>No photograph supplied</small></div>` : people.map(() => '<img alt="">').join('')) + '<div class="lectern"></div>';
    /* the photograph comes loose from the file */
    const card = el('div', 'loose', `<div class="idcard"><i class="clip"></i>${self ? '<span class="noface"></span>' : `<img src="${pic(`photo/${w.photo || w.id}.png`)}" alt="">`}<b>${c.name}</b><small>${c.role}</small></div>`);
    $('#world').append(card); Sound.paper(); await wait(950);
    card.classList.add('fly'); Sound.whoosh(); await wait(380);
    await Promise.all(people.map(p => this.face(p, w.pair ? CAST[p].face : w.lines[0].face))); $$('img', stand).forEach(i => i.classList.remove('away'));
    Stage.flash(); Sound.slam(); Stage.shake(true); stand.style.opacity = 1; card.remove();
    const plate = el('div', 'banner', `<small>${w.plate}</small><b>${c.name}</b><span>${c.role}</span>`); $('#world').append(plate); await wait(1700); plate.classList.add('off'); setTimeout(() => plate.remove(), 400);
    await Talk.run(w.enter);
    if (w.choice) { await this.turn('witness'); await Talk.run(w.choice.talk); await Talk.decide(w.choice.choose); }
    if (Case().lesson && !G.heard.lesson) { G.heard.lesson = 1; await this.lesson(Case().lesson); }
    if (w.lesson) await this.lesson(w.lesson);
  },
  /* somebody who is only a voice from above. There is nothing to look at but a speaker and a curtain */
  async above(w) {
    this.w = null; await Talk.run(w.call); this.w = w; Sound.heat = 0; Sound.play('trial'); await this.turn('judge'); Stage.flash(); Sound.slam(); Stage.shake(true);
    const plate = el('div', 'banner', `<small>${w.plate}</small><b>${CAST.judge.name}</b><span>${CAST.judge.role}</span>`); $('#world').append(plate); await wait(1700); plate.classList.add('off'); setTimeout(() => plate.remove(), 400); await Talk.run(w.enter);
  },
  async witness(w, again) {
    if (!again) await this.enter(w); else this.tune();
    if (w.rule?.begin) w.rule.begin(); this.lit = !!again;                                  // whoever needs a second try gets to see where
    const front = w.lines.map(l => ({ ...l })), back = (w.backwards || []).map(l => ({ ...l })), moves = [...(w.objections || []), ...(w.both || []), ...(w.shows || [])];
    let lines = front, told = false;
    const settle = o => [front, back].forEach(ls => { const n = o.becomes ? ls.findIndex(l => l.id === o.becomes.id) : -1; if (n >= 0) ls[n] = { ask: ls[n].ask, ...o.becomes }; });
    const add = (l, where) => { if (lines.some(x => x.id === l.id)) return false; lines.splice(where, 0, { ...l }); if (!w.ring) toast('A new line in the testimony.'); return true; };
    const finished = () => w.needs.every(n => G.got[n]) || (w.enough || []).some(n => G.got[n]);
    moves.filter(o => G.got[o.id]).forEach(settle);      // an earlier witness may have cleared something up already
    let waits = 0, at = 0, broke = false, last = moves[0];
    while (G.standing > 0) {
      if (finished()) { broke = true; if (w.ring) { Sound.hush(.5); await Talk.run(w.broken); break; } await Games.run(w.finale); await this.broken(w, last); break; }
      const teach = !w.ring && w === Case().witnesses[0] && Teach.wants('court'); if (!teach && !Teach.on && !w.ring && Settings.first('court')) await this.lesson({ t: 'In court', x: ['Something in this testimony isn\'t true, and there is a paper in the file that says so.', 'Tap the big words in a line to stop it, and choose <b>Object</b>. Then show the paper that proves them wrong. The ones that may help are next to the testimony.', 'If you are stuck, <b>Think</b>.'] });
      const other = lines === back ? front : back, a = await this.testimony(lines, at, back.length && (lines === back ? 'From the beginning' : 'From the end'), other), l = a.line; at = Math.max(0, lines.indexOf(l));
      if (a.do === 'end') break; if (a.do === 'redraw') continue; if (a.do === 'say') { this.gain(); await Talk.run(a.talk); continue; }
      if (a.do === 'think') { const about = await this.think(w, lines, other); if (about) at = lines.indexOf(about); continue; }
      if (a.do === 'flip') {
        lines = lines === back ? front : back; at = 0; Sound.whoosh(); if (!told) { told = true; await Talk.run(w.turn); }
      } else if (a.do === 'look') {
        G.heard.gallery = 1; await this.gallery(moves.filter(o => !G.got[o.id] && (w.needs.includes(o.id) || (w.enough || []).includes(o.id))), lines, lines === back ? front : back);
      } else if (a.do === 'wait') {
        const x = w.wait[Math.min(waits++, w.wait.length - 1)]; mark(x.flag); await this.silence(); await Talk.run(x.talk);
        if (x.add && add(x.add, lines.length)) at = lines.length - 1;
      } else if (a.do === 'press') {
        const key = w.id + l.id, again = G.heard[key] && l.again; G.heard[key] = 1; mark(l.flag); if (w.rule?.asking) w.rule.asking(l);
        await Talk.run(again || l.press); if (again && l.againCosts) { this.lose(); Stage.shake(); this.hurt(l.who || w.id); }
        if (l.adds && add(l.adds, at + 1)) at++; else if (!this.question(l)) at = (at + 1) % lines.length;
      } else if (a.do === 'ask') {
        const q = this.question(l); G.asked[w.id + q.note] = 1; mark(q.flag); await Talk.run(q.talk);
      } else {
        const o = await ({ both: () => this.reconcile(w, a), show: () => this.show(w, a), object: () => this.objection(w, a) })[a.do]();
        if (o) { G.got[o.id] = 1; mark(o.flag); last = o; Sound.heat = Math.min(3, Sound.heat + 1); await Talk.run(o.talk); settle(o); }
      }
    }
    if (broke) w.ring ? mark('agreed_' + G.day) : G.broke[w.id] = 1;
    if (G.standing > 0) await Talk.run(broke ? w.ring ? [] : w.leave.slice(0, 1) : w.leave);
    Sound.hush(.5); await wait(300);
  },
  /* a friend up there knows which line to stop, and can't say so out loud */
  async gallery(open, here, there) {
    const who = Bond.gallery(), g = MEETS[who].gallery, find = ls => { for (const o of open) { const l = ls.find(l => this.on(o, l)); if (l) return l; } }, l = find(here);
    await Talk.run([['', g.say], ['', l ? `When it comes to "${this.phrase(l)}", ${g.does}.` : find(there) ? g.turn : 'Nothing that has been said so far seems to bother them. Perhaps something is still missing.']]);
  },
  /* a thought about what is being said: which line, then why, then what to show */
  async think(w, here, there) {
    if (!Hint.spend()) { Sound.miss(); toast('I have thought about it as hard as I can. From here on I just have to try.'); return; }
    const s = Hint.step(w, here, there), key = 'think_' + w.id + (s.o ? s.o.id + s.line.id : s.do), n = G.heard[key] || 0; G.heard[key] = n + 1; this.lit = true; Sound.found();
    await Talk.run(Hint.think(w, here, there, n + (Settings.level === 'easy' ? 1 : 0)).map(t => ['', t])); return s.line;
  },
  async silence() { Sound.hush(.3); await wait(900); Sound.bell(); await wait(500); this.tune(); },
  tune() { Sound.play(this.w?.ring ? 'debate' : 'trial'); },
  /* only the eyes, across the whole room, and a word */
  async eyes(who, face, word = '') {
    const c = el('div', 'stare', `<div><img src="${pic(`cast/${mien(who, face)}.webp`)}" alt=""></div>${word ? `<b>${word}</b>` : ''}`); $('#fx').append(c); Sound.whoosh(); if (word) { Sound.thud(); Voice.say(who, word); } await wait(word ? 1050 : 850); c.classList.add('off'); await wait(200); c.remove();
  },
  /* a question only somebody with the right note can ask */
  question(l) { return [].concat(l.ask || []).find(q => G.notes.includes(q.note) && !G.asked[this.w.id + q.note]); },
  on: (o, l) => o.line === l.id || o.also === l.id,

  /* `why`: what was the matter with it, for everybody who wants help */
  async wrong(before, why) { await this.scold(before); if (Level().thoughts) { this.lit = true; if (why) await Talk.run([['', why]]); } },
  async scold(before) {
    if (Bond.helps('akihito') && !G.heard.shield) { G.heard.shield = 1; if (before) await Talk.run(before); await this.eyes('akihito', 'neutral', 'Struck out'); await Talk.run(Case().part === 2 ? [['akihito', 'That wasn\'t said. I have the record here, and I can\'t find it.', 'neutral']] : Bond.tone('akihito', 'court')); return; }
    const over = G.standing <= 1; this.lose(); const n = this.tapes++;
    if (before) await Talk.run(before);
    const wrong = Case().part === 2 ? WRONG2 : WRONG; await Talk.run([wrong[n % wrong.length]]);
    if (!over && n % 2 === 0 && !Case().silent) await Talk.run([['judge', TAPES.wrong]]);
    if (n === 0 && Bond.test('city-')) await Talk.run(REPUTE.city.jeer);
    if (G.standing === 1 && Bond.test('city+') && !G.heard.match) { G.heard.match = 1; await Talk.run(REPUTE.city.match); this.gain(); }
  },
  /* the Prosecutor has an answer to every plain paper. True if the player has one, too. */
  async argue(o) {
    if (!o.rebut) return true;
    const by = o.rebut.talk[0][0]; await this.eyes(by, o.rebut.talk[0][2] || 'neutral', o.rebut.word || 'If I may'); await Talk.run(o.rebut.talk);
    let struck = -1; if (Bond.helps('hinata') && !G.heard.struck) { G.heard.struck = 1; const no = o.rebut.answers.map((a, i) => a[1] ? -1 : i).filter(i => i >= 0); struck = no[no.length - 1]; await Talk.run(Case().part === 2 ? [['', 'Hinata looks at one of my answers, and shakes his head. Hardly anybody could have seen it.']] : Bond.tone('hinata', 'court')); }
    /* what has been tried already doesn't have to be tried again. On Easy there is another go right away */
    const tried = this.tried[o.id + o.line] = this.tried[o.id + o.line] || [];
    for (;;) {
      const n = await Talk.ask(o.rebut.answers.map((a, i) => [a[0], '', i === struck || (tried.includes(i) && Settings.level !== 'hard')]), { head: by === 'hinata' && Case().part !== 2 ? 'Answer the Prosecutor' : `Answer ${esc(called(by))}`, file: true }), [text, right] = o.rebut.answers[n];
      await Talk.run([['me', text]]); if (right) return true; tried.push(n);
      if (Level().candles) { await this.wrong([['', 'It sounded better before I said it. The line stands.']]); return false; }
      await Talk.run([['', 'It sounded better before I said it. I can still say something else.']]);
    }
  },

  async objection(w, a) {
    const k = a.with, o = (w.objections || []).find(x => !G.got[x.id] && this.on(x, a.line) && x.with.includes(k)), soft = (w.soft || []).find(x => this.on(x, a.line) && x.with.includes(k));
    if (!o && soft) { await Talk.run(soft.talk); return; }
    if (!o) {
      const real = Case().hint && (w.both || []).some(x => !G.got[x.id] && this.on(x, a.line) && [x.papers, x.reasons, x.whole].flat().includes(k));
      await this.cutin(a, 'miss');
      if (real && !G.heard.hint) { G.heard.hint = 1; await Talk.run(Case().hint); return; }
      if (Case().honest && !w.ring) await Talk.run([[w.id, 'I am telling you what I know, examiner.', Case().honest[w.id]]]), this.hurt(w.id);
      await this.wrong(null, Hint.why(w, a.line, 'object')); return;
    }
    if (!isDoc(k)) { await this.cutin(a, 'break'); this.gain(); return o; }
    await this.cutin(a, 'hold'); if (!await this.argue(o)) return;
    await this.turn(this.seat(a.line.who || w.id));
    await this.burst(a); return o;
  },
  async reconcile(w, a) {
    const [p, r] = a.with, o = (w.both || []).find(x => !G.got[x.id] && this.on(x, a.line) && (
      (x.papers.includes(p) && x.reasons.includes(r)) || (x.papers.includes(r) && x.reasons.includes(p)) || [[p, r], [r, p]].some(([i, j]) => x.whole.includes(i) && [...x.papers, ...x.reasons].includes(j))));
    if (!o) { await this.join(a, false); await this.wrong([['', 'I hold them next to each other. They don\'t explain anything.']], Hint.why(w, a.line, 'both')); return; }
    const noted = !isDoc(p) || !isDoc(r); await this.join(a, true, noted ? 'Both true' : '');
    if (noted) { this.gain(); return o; }
    return await this.argue(o) ? o : undefined;
  },
  /* an answer that belongs to another question, and the paper that question is about */
  async show(w, a) {
    const k = a.with, o = w.shows.find(x => !G.got[x.id] && this.on(x, a.line) && x.with.includes(k));
    await this.join(a, !!o, w.answer ? w.answer.fits : 'It belongs to this');
    if (!o) { await Talk.run(w.nothing); await this.wrong(null, Hint.why(w, a.line, 'show')); return; }
    if (!isDoc(k)) { this.gain(); return o; }
    return o.free || await this.argue(o) ? o : undefined;
  },
  lesson(l) {
    return new Promise(r => {
      const s = el('div', 'sheet', `<div class="rulebook lesson"><h2>${l.t}</h2>${l.x.map(t => `<p>${t}</p>`).join('')}<button class="yes">${l.b || 'All right'}</button></div>`);
      $('#world').append(s); Sound.paper(); $('.yes', s).focus({ preventScroll: true }); $('.yes', s).onclick = () => { Sound.click(); s.remove(); r(); };
    });
  },

  /* one loop of the testimony, until the player does something */
  testimony(lines, start, flip, other) {
    return new Promise(async done => {
      const w = this.w, lv = Level(); if (!w.ring) await this.turn(this.seat(w.id)); this.view = [w, lines, other]; const tray = Hint.tray(w), open = Hint.open(w), load = [], can = w.both ? 2 : 1;
      const ui = el('div', 'debate' + (w.ring ? ' round' : ''), `<div class="air"></div><div class="bar"><div class="pips"></div><div class="acts"></div></div>`); $('#world').append(ui);
      /* what lies ready: the question, a few papers, and a way to think about it */
      if (tray.length) ui.append(el('aside', 'tray', `<p class="goal">${w.goal || ''}</p><div class="cards">${tray.map(k => `<button data-t="${k}" class="${isDoc(k) ? 'doc' : 'note'}" aria-pressed="false">${Folder.title(k)}</button>`).join('')}</div>${lv.thoughts ? `<button class="think" data-a="think">Think${lv.thoughts < 99 ? ` <b>${Hint.left()}</b>` : ''}</button>` : ''}`), el('div', 'peek'));
      const hold = k => {
        const at = load.indexOf(k); if (at >= 0) load.splice(at, 1); else { load.push(k); if (load.length > can) load.shift(); }
        $$('[data-t]', ui).forEach(b => { const on = load.includes(b.dataset.t); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $('.peek', ui).replaceChildren(...(load.includes(k) ? [Folder.page(k)] : []));
      };
      const air = $('.air', ui), acts = $('.acts', ui), rule = w.rule; let i = start, anim = null, chosen = null, dead = false, seen = 0;
      /* what the rule of a debate gets to see (js/rules.js) */
      const c = { w, ui, air, lines, held: () => !!chosen, flying: () => !chosen && !!anim && anim.state() === 'running', done: () => anim ? anim.at() : 0, say: talk => finish({ do: 'say', talk, line: lines[i] }) };
      const tilt = (r, s) => { if (calm()) return; $('#place').style.transform = r ? `rotate(${r}deg) scale(${s})` : ''; $$('[data-seat=witness] img').forEach(x => { x.style.transform = r ? `rotate(${r * .6}deg)` : ''; }); };
      const finish = r => { if (dead) return; dead = true; Voice.stop(); this.redraw = this.hold = null; tilt(0); anim && anim.cancel(); removeEventListener('keydown', keys); ui.remove(); done(r); };
      const act = (a, t, s = '', c = '') => `<button data-a="${a}" class="${c}"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</button>`;
      const idle = () => {
        chosen = null; ui.classList.remove('held');
        const up = !G.heard.gallery && Bond.gallery(); acts.innerHTML = act('wait', 'Say nothing') + (up ? act('look', 'Look up at ' + esc(Bond.name(up)), '', 'noted') : '') + (flip ? act('flip', flip, '', 'pale') : '') + act('file', 'Read the file') + act('end', w.ring ? 'Enough of this' : 'No further questions');
      };
      const grab = (l = lines[i], p = null) => {
        if (chosen) return; chosen = l; $$('.line', air).forEach(x => x.classList.toggle('mine', x === (p || $('.line', air)))); anim && anim.pause(); Sound.click(); ui.classList.add('held'); const q = this.question(chosen);
        acts.innerHTML = (rule?.press && chosen.adds ? act('press', rule.press, rule.pressx, 'pale') : act('press', 'Press', 'Ask for more')) + (q ? act('ask', 'Ask', q.q, 'noted') : '')
          + (w.shows ? act('show', w.answer ? w.answer.act : 'Show', w.ring && load.length ? `Because of "${Folder.title(load[load.length - 1])}"` : w.answer ? w.answer.x : 'What it belongs to', 'pale') : '') + (w.shows && !w.ring ? '' : (w.both ? act('both', 'Both true', load.length > 1 ? 'Because of these two' : 'Find the reason', 'pale') : '') + act('object', 'Object', load.length ? `With "${Folder.title(load[load.length - 1])}"` : 'Show a paper or note', 'red')) + act('back', 'Let it go');
        $('button', acts).focus({ preventScroll: true });
      };
      const fly = () => {
        if (dead) return; const l = lines[i]; air.dataset.line = l.id; Log.add('testimony', called(l.who || w.id), rule?.plain ? rule.plain(l) : plain(l)); Voice.testify(l.who || w.id, plain(l)); this.face(l.who || w.id, l.face || 'neutral'); if (w.ring) this.turn(this.seat(l.who)); const l2 = rule?.two && lines.length > 1 ? lines[(i + 1) % lines.length] : null; if (l2) this.face(l2.who, l2.face || 'neutral');
        $('.pips', ui).innerHTML = `<button data-s="-1" aria-label="Previous line">‹</button>${lines.map((x, n) => `<i class="${n === i || x === l2 ? 'on' : ''}${this.question(x) ? ' ask' : ''}"></i>`).join('')}<button data-s="1" aria-label="Next line">›</button>`;
        const make = l => { const tag = w.ring ? called(l.who) : l.asked; const words = l.t.split(/(\{[^}]+\})/).filter(s => s.trim()).map(s => s[0] === '{' ? `<button class="grab${this.question(l) ? ' ask' : ''}${(lv.weak === 'always' || (lv.weak && this.lit)) && open.some(o => this.on(o, l)) ? ' weak' : ''}">${esc(s.slice(1, -1))}</button>` : `<span>${esc(s)}</span>`).join(' ');
          const html = words.replace(/(<button[^>]*>[^<]*<\/button>) <span>([.,!?;:]+)\s?/g, '<span class="nb">$1$2</span> <span>'); return el('p', 'line' + (l.t.length > 62 ? ' long' : ''), (tag ? `<small class="asked">${esc(tag)}</small>` : '') + (rule?.words ? rule.words(l, html) : html)); };
        const n = make(l), m = l2 && make(l2); air.replaceChildren(n); if (m) { n.classList.add('one'); m.classList.add('two'); air.append(m); }
        const paths = [[90, -30, -90, 10, -4, -2], [-120, 40, 90, 0, 3, 2], [0, 90, 0, -60, -2, 1], [110, 50, -70, -30, 4, 2], [-90, -40, 100, 40, -3, -5]], [x0, y0, x1, y1, r0, r1] = paths[(i + (l.id.length % 3)) % paths.length], q = Stage.tall ? .28 : 1;
        const lean = w.pair ? (CAST[l.who].side === 'left' ? -1 : 1) * (Stage.tall ? 0 : 120) : 0;        // from the side of the one who says it
        const pose = (x, y, r, s, sk = 0) => `translate(${x * q * (w.pair ? .5 : 1) + lean}px,${y * .4}px) rotate(${r}deg) scale(${s}) skewX(${sk}deg)`;
        const len = (w.ring ? 5600 : 6400) / lv.slow;
        const go = (n, x0, y0, x1, y1, r0, r1) => calm() ? n.animate([{ opacity: 0 }, { opacity: 1, offset: .05 }, { opacity: 1, offset: .95 }, { opacity: 0 }], { duration: len / FAST }) : n.animate([
          { transform: pose(x0 * 5, y0, r0 * 3, 1.7, -24), opacity: 0, easing: 'cubic-bezier(.1,.9,.2,1)' },
          { transform: pose(x0, y0, r0, 1), opacity: 1, offset: .09 },
          { transform: pose(x1, y1, r1, 1.06), opacity: 1, offset: .93, easing: 'ease-in' },
          { transform: pose(x1 * 5, y1, r1 * 3, .7, 24), opacity: 0 }], { duration: len / FAST });
        const fl = [go(n, x0, y0, x1, y1, r0, r1)]; if (m) fl.push(go(m, -x0, -y0 / 2, -x1, -y1 / 2, -r0, -r1));
        anim = { pause: () => fl.forEach(a => a.pause()), play: () => fl.forEach(a => a.play()), cancel: () => fl.forEach(a => a.cancel()), rate: r => fl.forEach(a => a.updatePlaybackRate(r)), state: () => fl[0].playState, at: () => fl[0].effect.getComputedTiming().progress ?? 0 };
        Sound.key(.4); tilt([-2.6, 2.2, -1.4, 3][i % 4], 1.12);
        /* somebody who has heard it all twice, and hasn't done anything, gets a little light */
        fl[0].onfinish = () => { i = (i + 1) % lines.length; if (++seen === lines.length * 2) { this.lit = true; $('.think', ui)?.classList.add('nudge'); } fly(); };
        [[n, l], [m, l2]].forEach(([n, l]) => { const g = n && $('.grab', n); if (g) { g.onpointerenter = () => !chosen && anim.rate(.3); g.onpointerleave = () => anim.rate(1); g.onpointerdown = e => { e.preventDefault(); grab(l, n); }; g.onclick = () => grab(l, n); } });
        c.n = n; c.l = l; if (rule?.fly) rule.fly(c);
      };
      const skip = d => { if (chosen) return; anim && anim.cancel(); i = (i + d + lines.length) % lines.length; fly(); };
      const keys = e => { if (dead || $('.sheet') || $('.choices')) return; if (e.key === 'ArrowRight') skip(1); if (e.key === 'ArrowLeft') skip(-1); if (e.key === 'Escape' && chosen) { idle(); anim.play(); } };
      addEventListener('keydown', keys);
      ui.onclick = async e => {
        const s = e.target.closest('[data-s]'); if (s) return skip(+s.dataset.s);
        const t = e.target.closest('[data-t]'); if (t && !dead) { hold(t.dataset.t); if (chosen) { const l = chosen, p = $('.line.mine', air); chosen = null; grab(l, p); } else Sound.paper(); return; }
        const b = e.target.closest('[data-a]'); if (!b || dead) return; const a = b.dataset.a; Sound.click();
        if (a === 'back') { idle(); anim.play(); return; }
        if (a === 'file') { anim.pause(); await Folder.open(); if (!dead && !chosen) anim.play(); return; }
        if (a === 'object' || a === 'show' || a === 'both') { const k = a === 'both' ? load.length > 1 ? [...load] : await Folder.open({ both: this.phrase(chosen), few: tray, start: load }) : load.length ? load[load.length - 1] : await Folder.open({ [a]: true, slam: w.answer?.slam, few: tray }); if (k) finish({ do: a, line: chosen, with: k }); return; }
        if (a === 'end') { anim.pause(); ui.style.visibility = 'hidden'; const n = await Talk.ask(w.ring ? [['Let them talk'], ['Enough of this', 'Nobody will say it all again.']] : [['One more question'], ['Dismiss the witness', 'There is no calling them back.']]); ui.style.visibility = ''; if (n) finish({ do: 'end' }); else anim.play(); return; }
        finish({ do: a, line: chosen || lines[i] });
      };
      this.now = { line: () => air.dataset.line, at: () => anim ? anim.at() : 0, seek: id => { const n = lines.findIndex(l => l.id === id); if (n >= 0 && !chosen && !dead) { anim && anim.cancel(); i = n; fly(); } } };
      if (!w.ring && w === Case().witnesses[0] && Teach.wants('court')) Teach.court(w);
      this.redraw = () => { if (!$('#world .sheet') && !$('.choices')) finish({ do: 'redraw', line: lines[i] }); };
      this.hold = on => { if (anim && !chosen && !$('#world .sheet')) on ? anim.pause() : anim.play(); };
      if (rule?.start) rule.start(c); idle(); fly();
      if (rule?.tick) { const beat = now => { if (dead) return; rule.tick(c, now); requestAnimationFrame(beat); }; requestAnimationFrame(beat); }
    });
  },
  phrase: l => (l.t.match(/\{([^}]+)\}/) || [, l.t])[1],

  /* the slam, the line, and the paper thrown at it: 'break', 'hold' (it cracks, but the Prosecutor is talking) or 'miss' */
  async cutin(a, how) {
    const c = el('div', 'cutin', `<div class="slash"></div><b class="word">Objection</b>`); $('#fx').append(c); Sound.slam(); Voice.say('me', 'Objection'); Stage.shake(true); await wait(900); c.classList.add('off'); setTimeout(() => c.remove(), 260);
    const hit = el('div', 'hit'), t = el('b', 'phrase', esc(this.phrase(a.line))), ev = el('div', 'thrown'); ev.append(Folder.page(a.with));
    hit.append(t, ev); $('#fx').append(hit); await wait(520);
    if (how === 'break') { await this.shatter(hit, t); } else if (how === 'hold') { Sound.thud(); Stage.shake(); t.classList.add('cracked'); await wait(900); } else { Sound.miss(); ev.classList.add('drop'); t.classList.add('stands'); await wait(850); }
    hit.remove();
  },
  async burst(a) { const hit = el('div', 'hit'), t = el('b', 'phrase cracked', esc(this.phrase(a.line))); hit.append(t); $('#fx').append(hit); await wait(260); await this.shatter(hit, t); hit.remove(); },
  async shatter(hit, t) {
    Sound.shatter(); Sound.slam(); Stage.flash('#e9dfc0'); Stage.shake(true); t.style.visibility = 'hidden';
    const r = { w: t.offsetWidth, x: t.offsetLeft, y: t.offsetTop };
    for (let n = 0; n < 14; n++) { const s = el('b', 'phrase shard', t.innerHTML), x = n % 7 / 7 * 100, y = n < 7 ? 0 : 50, w = 100 / 7, k = (seed(n) - .5) * 9;
      s.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;transform:none;clip-path:polygon(${x + k}% ${y}%,${x + w + 3}% ${y}%,${x + w - k}% ${y + 52}%,${x - 2}% ${y + 52}%)`; hit.append(s);
      s.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${(x - 45) * 9}px,${(seed(n + 5) - .3) * 520}px) rotate(${(seed(n + 9) - .5) * 260}deg)`, opacity: 0 }], { duration: 900 / FAST, easing: 'cubic-bezier(.1,.6,.4,1)', fill: 'forwards' }); }
    await wait(1000);
  },
  /* the opposite of a slam: papers are laid down next to a line, and they fit, or they don't */
  async join(a, fits, words) {
    const [p, r] = [].concat(a.with), j = el('div', 'join' + (r ? '' : ' one'), `<b class="phrase">${esc(this.phrase(a.line))}</b><div class="two"><div class="l"></div><i class="pin"></i><div class="r"></div></div>`);
    $('.l', j).append(Folder.page(p)); if (r) $('.r', j).append(Folder.page(r)); $('#fx').append(j); Sound.hush(.25); Sound.paper(); await wait(900);
    if (fits) { j.classList.add('fits'); Sound.thud(); Sound.toll(.22); await wait(words ? 700 : 1100); if (words) { Voice.say('me', words); $('.two', j).insertAdjacentHTML('afterend', `<em>${words}</em>`); await wait(1500); } }
    else { j.classList.add('apart'); Sound.miss(); await wait(800); }
    j.classList.add('off'); await wait(260); j.remove(); this.tune();
  },

  /* everything stops. Where nobody was lying nothing breaks, the room just gets quiet. */
  async broken(w, o) {
    const quiet = w.quiet || Case().honest, [who, face] = w.breaks || [w.id, 'broken']; Sound.hush(.03);
    if (!quiet) {
      const b = el('div', 'break'), p = paper([].concat(o.show)[0]); b.append(p); $('#fx').append(b);
      p.style.zoom = Math.min(2, (Stage.H - 70) / p.offsetHeight, (Stage.W - 40) / p.offsetWidth);
      await wait(1900); b.classList.add('off'); await wait(300); b.remove(); await this.eyes(who, face);
    }
    $('#world').classList.add('still'); await this.face(who, face); await this.turn(this.seat(w.id)); if (quiet) { Sound.toll(.2); await wait(1700); } else await wait(700);
    await Talk.run(w.broken);
    if (w.fork) {
      const f = w.fork, n = await Talk.ask([['Press', f.press.t], ['Wait', f.wait.t]]), way = n ? f.wait : f.press;
      if (n) await wait(1800);
      if (way.unless && G.flags[way.unless]) await Talk.run(way.refused); else { mark(way.flag); await Talk.run(way.talk); }
    }
    $('#world').classList.remove('still');
  },
};
