/* What people think of the player, and the free evenings between two cases. The words are in js/meets.js.
   Nothing in here is counted along the way: it is all worked out from the flags, so an old save has a reputation, too. */
const Bond = {
  gave: { ...TREAT },
  all: Object.entries(MEETS).flatMap(([k, m]) => [...m.meets, ...(m.or ? m.or.meets : []), ...(m.sorry ? [m.sorry] : [])].flatMap(x => x.choose.map(o => [k, o]))),
  points(who) { return Object.keys(G.flags).reduce((n, f) => n + ((this.gave[f] || {})[who] || 0), 0); },
  repute(which) { return Object.keys(G.flags).reduce((n, f) => n + (typeof REPUTE[which][f] === 'number' ? REPUTE[which][f] : 0), 0); },
  /* only one at a time: whoever was asked last. Asking somebody else ends it with the one before */
  heart(who) { return Object.keys(G.flags).filter(f => f.endsWith('_heart') && MEETS[f.slice(0, -6)]).pop() === who + '_heart' && this.points(who) >= 0; },
  love() { return Object.keys(MEETS).find(k => this.heart(k)); },
  /* syuri+  syuri++  syuri*  syuri-  city+  court-  love */
  before(who) { return this.points(who); }, wasHeart(who) { return this.heart(who); },
  test(k) {
    if (Case()?.part === 2) { const [, who, sign] = k.match(/^(\w+?)(\+\+|\+|-|\*)$/) || []; return k === 'love' ? Tie.open.some(x => Tie.heart(x)) : Tie.people.includes(who) && Tie.test(who, sign); }
    if (k === 'love') return !!this.love();
    const [, who, sign] = k.match(/^(\w+?)(\+\+|\+|-|\*)$/) || [];
    if (REPUTE[who]) { const n = this.repute(who); return sign === '+' ? n >= 3 : sign === '-' ? n <= -3 : false; }
    if (!MEETS[who]) return false; const n = this.points(who);
    return sign === '*' ? this.heart(who) : sign === '-' ? n < 0 : n >= (sign === '++' ? 7 : 4);
  },
  word(who) { const n = this.points(who); return this.heart(who) ? 'Something more' : n < 0 ? 'Careful around you' : n < 2 ? 'Hardly knows you' : n < 4 ? 'Knows you' : n < 7 ? 'A friend' : 'A close friend'; },
  name: who => MEETS[who].name || called(who),
  tone(who, kind) { const m = MEETS[who][kind]; return this.heart(who) ? m.heart : m.friend; },
  said(which) { const n = this.repute(which); return REPUTE[which].say.find(([at]) => n >= at)[1]; },
  called() { return CALLED.find(c => c.any.filter(f => G.flags[f]).length >= c.n).t; },
  /* who helps in court: a friend, or whoever has come along (js/walk.js) */
  helps(who) { return !(Case().mute || []).includes(who) && (this.test(who + '+') || !!G.done['with.' + who]); },
  remember(flag) { if (TIES[flag]) return Tie.tell(flag); if (Case().part === 2) return; const who = Object.entries(this.gave[flag] || {}).find(([k, n]) => n && MEETS[k]); if (who) toast(`${esc(this.name(who[0]))} will remember that.`, 2600, 'minds'); },
  /* a friend who has come to watch, and has nothing to do with the case */
  gallery() {
    if (Case().part === 2) return;
    const c = Case(), busy = [c.dock, ...c.witnesses.flatMap(w => w.pair || [w.id])].map(id => CAST[id]?.as || id);
    return Object.keys(MEETS).filter(k => MEETS[k].gallery && when(MEETS[k].gallery.free) && this.test(k + '+') && G.day > (MEETS[k].from || 1) - 1 && !(MEETS[k].who || [k]).some(id => busy.includes(id))).sort((a, b) => this.points(b) - this.points(a))[0];
  },
};
Bond.all.forEach(([k, o]) => { Bond.gave[o.flag] = { ...Bond.gave[o.flag], [k]: o.bond }; });
/* something the player did, for good. Whoever minds will say so */
const mark = flag => { if (!flag || G.flags[flag]) return; G.flags[flag] = 1; Bond.remember(flag); };

const FAVOR = {
  akihito: 'As a friend, he has your first mistake of a trial taken out of the record.', hinata: 'As a friend, he shakes his head at a wrong answer, once in every trial.', mizuki: 'As a friend, she puts back your clock: one more check in the morning.',
  other: 'Friends come to watch. In court you can look up at one of them, once in every trial.',
};

const Week = {
  people: () => Object.keys(MEETS).filter(k => G.day >= (MEETS[k].from || 1) && when(MEETS[k].free)),
  data(k) { const m = MEETS[k]; return m.or && when(m.or.when) ? { ...m, sorry: null, ...m.or, key: k + '_or' } : { ...m, key: k }; },
  /* the next evening with somebody: an apology first, if there has to be one */
  next(k) {
    const d = this.data(k); if (d.sorry && Bond.points(k) < 0 && !G.flags[k + '_sorry']) return { t: 'Something has to be said first', ...d.sorry, again: true };
    const n = d.meets.findIndex((m, i) => !G.flags[`seen_${d.key}_${i + 1}`]); if (n < 0 || G.day < (d.meets[n].from || 1)) return null;
    return { ...d.meets[n], seen: `seen_${d.key}_${n + 1}` };
  },
  facts(k) { const d = this.data(k); return d.meets.filter((m, i) => G.flags[`seen_${d.key}_${i + 1}`]).map(m => m.fact); },
  async run() {
    if (Case().part === 2) return Nights.run();
    Stage.clear(); Sound.play('rain');
    while (G.free > 0) {
      const who = await this.board(); if (!who) break;
      await this.evening(who); G.free--; Save.put();
    }
    G.flags['week' + G.day] = 1; await Stage.black(true);
    if (!CASES[G.day]) return 'end';
    G.day++; G.dawn = null; return 'morning';
  },
  photo: k => `<span class="shots">${(MEETS[k].who || [k]).map(id => `<img src="${pic(`photo/${id}.png`)}" alt="">`).join('')}</span>`,
  async board() {
    const w = $('#world'); w.className = 'week'; Scenery.set('verdict'); const left = ['', 'One free evening', 'Two free evenings', 'Three free evenings', 'Four free evenings'][G.free];
    const scale = n => `<i class="scale" style="--at:${Math.max(-6, Math.min(6, n)) / 12 + .5}"></i>`;
    w.innerHTML = `<div class="board"><header><h2>The days between</h2><p>${left} <span class="moons">${Array.from({ length: 4 }, (_, i) => `<i class="${i < G.free ? 'lit' : ''}"></i>`).join('')}</span></p></header>
      <div class="pins">${this.people().map((k, i) => `<button class="pin${this.next(k) ? ' new' : ''}${Bond.points(k) < 0 ? ' cold' : ''}" data-who="${k}" style="--r:${[-2, 1.4, -1, 2.2, -1.6, 1][i % 6]}deg"><i class="clip"></i>${this.photo(k)}<b>${esc(Bond.name(k))}</b><small>${this.data(k).where}</small><em>${Bond.word(k)}</em></button>`).join('')}</div>
      <aside class="varn"><h3>In Varn you are</h3><p class="hand">${Bond.called()}</p><dl><dt>The court</dt><dd>${scale(Bond.repute('court'))}${Bond.said('court')}</dd><dt>The city</dt><dd>${scale(Bond.repute('city'))}${Bond.said('city')}</dd></dl><button class="tomorrow">${CASES[G.day] ? 'Go on to the next case' : 'Leave it at that'}</button></aside></div>`;
    await Stage.black(false);
    const who = await new Promise(done => {
      $('.tomorrow', w).onclick = async () => { Sound.click(); if (await Talk.ask([['Stay', 'There is somebody I could see.'], ['Go on', `${left} unused.`]])) done(null); };
      $$('.pin', w).forEach(b => b.onclick = () => { Sound.click(); this.card(b.dataset.who, () => done(b.dataset.who)); });
    });
    await Stage.black(true); return who;
  },
  /* one photograph, held up: what the player knows about them */
  card(k, go) {
    const n = this.next(k), facts = this.facts(k), id = (MEETS[k].who || [k])[0];
    const s = el('div', 'sheet', `<div class="rulebook person"><button class="shut">Close</button><div class="face"><i class="clip"></i>${this.photo(k)}</div><h2>${esc(Bond.name(k))}</h2><p>${CAST[id].role}</p><p class="hand">${Bond.word(k)}</p>
      ${facts.length ? `<ul>${facts.map(f => `<li>${f}</li>`).join('')}</ul>` : '<p>You don\'t know anything about them yet that isn\'t in a file.</p>'}
      <p class="fine">${FAVOR[k] || FAVOR.other}</p><button class="yes">Spend the evening${n ? `<small>${n.t}</small>` : '<small>Nothing in particular</small>'}</button></div>`);
    $('#world').append(s); Sound.paper(); $('.yes', s).focus({ preventScroll: true });
    s.onclick = e => { if (e.target === s || e.target.closest('.shut')) s.remove(); else if (e.target.closest('.yes')) { Sound.click(); go(); } };
  },
  async evening(k) {
    const d = this.data(k), m = this.next(k), at = (m && m.scene) || d.scene, w = $('#world');
    w.innerHTML = ''; w.className = 'evening'; Scenery.set(typeof at === 'string' ? at : at.find(([f]) => when(f))[1]); Talk.onspeak = (who, face) => Evening.person(who, face); await Stage.black(false);
    const say = async lines => { for (const l of lines || []) if (l[0] === '*') $$('.visitor', w).forEach(v => v.remove()); else await Talk.run([l]); };
    if (!m) { const [one, two] = MEETS[k].who || [k]; for (const id of [one, two].filter(Boolean)) Evening.person(id, CAST[id].face); await say([['', AGAIN[k]]]); }
    else {
      await say(m.talk); if (m.flag) mark(m.flag); if (m.seen) G.flags[m.seen] = 1;
      await Talk.decide(m.choose); await say(m.after); await wait(500);
    }
    Talk.onspeak = null; await Stage.black(true);
  },
  /* the next morning: what they say about the player, and what a friend has left on the desk. Everything only once, except for the clock */
  greeting() {
    const lines = [], once = (key, l) => { if (G.flags['said_' + key]) return false; G.flags['said_' + key] = 1; lines.push(...l); return true; };
    for (const r of ['city', 'court']) for (const [sign, kind] of [['+', 'good'], ['-', 'bad']]) if (!lines.length && Bond.test(r + sign)) once(r + kind, [['', REPUTE[r].morning[kind]]]);
    if (Bond.test('mizuki+') && !once('clock' + (Bond.heart('mizuki') ? '2' : ''), Bond.tone('mizuki', 'morning'))) lines.push(['', 'The clock in my office has been put back again. One more check.']);
    const free = this.people(), dear = Object.keys(MEETS).filter(k => k !== 'mizuki' && MEETS[k].morning && free.includes(k) && Bond.test(k + '+') && !(MEETS[k].or && when(MEETS[k].or.when))).sort((a, b) => Bond.heart(b) - Bond.heart(a) || Bond.points(b) - Bond.points(a));
    dear.some(k => once(k + (Bond.heart(k) ? '2' : ''), Bond.tone(k, 'morning')));
    return lines;
  },
};
