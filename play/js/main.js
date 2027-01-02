/* The order of the day. */
const PROGRAM = /Electron/.test(navigator.userAgent);                       // running as a program (desktop/), not in a browser
const Title = {
  async run() {
    Stage.clear(); Scenery.set('title'); Sound.play('rain'); const w = $('#world'), old = Save.get(); w.className = 'title';
    w.innerHTML = `<p class="motto">A closed file is a kindness</p><h1><span>Reasonable</span><span>Doubt</span></h1>
      <div class="menu"><button class="start">${old ? `Go on<small>${CASES[old.day - 1].title}, ${partOf(old)}</small>` : 'Open the file'}</button><button class="parttwo2">Part Two<small>Nobody can go home</small></button><button class="cases">Cases and saves</button><button class="book">Casebook</button><button class="how">How to play</button><button class="who">Credits</button>${PROGRAM ? '<button class="quit">Quit</button>' : ''}</div>
      <div class="lineup" aria-hidden="true">${['sayaka', 'kei', 'hinata', 'takahashi', 'akihito', 'mizuki', 'syuri'].map((c, i) => `<div style="--r:${[-5, 3, -2, 6, -4, 2, -6][i]}deg"><i class="clip"></i><img src="${pic(`photo/${c}.png`)}" alt=""></div>`).join('')}</div>`;
    Stage.black(false);                                  // nobody has to wait for the light to click on something
    const page = html => { const s = el('div', 'sheet', `<div class="rulebook"><button class="shut">Close</button>${html}</div>`); w.append(s); Sound.paper(); s.onclick = e => { if (e.target === s || e.target.closest('.shut')) s.remove(); }; return s; };
    if (PROGRAM) $('.quit').onclick = () => { Sound.click(); setTimeout(() => close(), 120); };
    $('.how').onclick = () => { const s = page(`<h2>How to play</h2><ol class="plain"><li><p><b>Morning.</b> Reading is free. You have a number of checks: the magnifier, holding two papers together, or testing one against the rulebook. A useful check gives you a note. The blue pencil shows where there is something to find.</p></li>
      <li><p><b>Afternoon.</b> Lines of testimony cross the room. Grab the marked words, then press for more, or object with a paper that proves them wrong. When you are stuck, think. Sometimes the best question is to say nothing.</p></li>
      <li><p><b>Papers and notes.</b> A paper can stop a line, but the Prosecutor will argue with it. A note ends the argument, and lights a candle. Notes also open questions that nobody else can ask: look for the marked corner.</p></li>
      <li><p><b>Standing.</b> Five candles. Every mistake puts one out. On Easy there are none, and mistakes cost nothing.</p></li>
      <li><p><b>The last word.</b> Before the truth comes out there is a word to catch, a story to stamp apart, or somebody to point at. Then everybody talks at once: object to what is wrong, and agree with what is right. In the end you put it all in order. You can skip any of these.</p></li>
      <li><p><b>Settings.</b> The small wheel in the corner: how hard it is, how fast people talk, how loud it is, and whether the screen shakes. Next to it: everything that was said, to read again.</p></li>
      <li><p><b>The stamp.</b> All three verdicts are always yours to give. Nobody will tell you if you were right.</p></li>
      <li><p><b>The days between.</b> Four free evenings after every case, and people to spend them with. They remember what you did, in court and out of it. Friends help. One of them may become more than that.</p></li></ol><div class="row"><button class="teachme">Play the tutorial</button></div><p class="fine">Mouse or touch. In talk, Enter goes on, and S skips what you have read before. In court, the arrow keys change the line. ${PROGRAM ? `${/Mac/.test(navigator.userAgent) ? 'Control, Command and F' : 'F11'} is full screen. ` + 'The game saves itself. The code under Cases and saves takes it somewhere else, and brings it here from a browser.' : 'The game saves itself in this browser. The code under Cases and saves takes it somewhere else.'} Best with sound.</p>`); const t = $('.teachme', s); t.onclick = () => { Sound.click(); if (old && !t.classList.contains('sure')) { t.classList.add('sure'); t.textContent = 'It begins case one again. Start?'; return; } s.remove(); Teach.start(); }; };
    $('.book').onclick = () => page(`<div class="casebook">${Book.html()}</div>`);
    $('.who').onclick = () => page(`<h2>Credits</h2><p>A game by <b>Mikado</b><br>mxkaodo@gmail.com</p><p>The portraits were made with the Picrew image maker <b lang="ja">たょ錬成</b> by <b lang="ja">そんたょ</b>.</p><p class="fine">Typefaces: Dela Gothic One, Courier Prime, Jersey 10, Reenie Beanie, all under the SIL Open Font License. Every place is drawn, and all of the music is made, while you play.</p>`);
    const go = await new Promise(r => {
      $('.start').onclick = () => { Sound.click(); r(old || 1); };
      Teach.start = () => { Settings.told.teach = 1; Settings.put(); r(1); };
      /* Part Two: its six cases, or how to get to them. It has a button of its own, and is in the long list as well */
      const carry = old && Object.keys(old.flags).some(f => f.startsWith('end_')) && old.day !== 8, two = () => `<h2 class="parttwo">Part Two</h2><p class="fine">Everybody has gone home. It is in the book.</p>${Book.second() || carry ? `<ol>${CASES.map((c, i) => c.part !== 2 ? '' : `<li><p><b>${c.title}</b><br>${i === PART2 - 1 ? carry ? 'It goes on where your game has ended.' : 'It begins here. The gate falls shut.' : 'Can be opened first.'}</p><button data-case="${i + 1}">Open</button></li>`).join('')}</ol>` : `<ol><li><p><b>Not open yet</b><br>It opens by itself when the seventh case is closed. It gives away how that one ends.</p><button class="unlock">Open it anyway</button></li></ol>`}`;
      const opens = (s, from) => {
        $$('[data-case]', s).forEach(b => b.onclick = async () => { Sound.click(); const n = +b.dataset.case; if (CASES[n - 1].walk || await Title.warn(n)) r(n === PART2 && carry ? { ...fresh(), name: old.name, day: n, scene: 'morning', flags: old.day >= PART2 ? { ...FROM(old) } : { ...old.flags } } : n); });
        const u = $('.unlock', s); if (u) u.onclick = e => { e.stopPropagation(); Sound.click(); Settings.told.part2 = 1; Settings.put(); s.remove(); $(from).click(); };
      };
      $('.parttwo2').onclick = () => { Sound.click(); const s = page(`<div class="only2">${two()}${old ? `<p class="fine">Opening a case here replaces your present game. If you still need that one, keep it first.</p>${Slots.html()}` : ''}</div>`), play = s.onclick; s.onclick = e => { if (!Slots.click(e, s)) play(e); }; Slots.onplay = r; opens(s, '.parttwo2'); };
      if (location.hash === '#part-two') { history.replaceState(null, '', location.pathname + location.search); $('.parttwo2').click(); }
      $('.cases').onclick = () => { const s = page(`<h2>Cases</h2><ol>${CASES.map((c, i) => c.part === 2 ? '' : c.bonus ? Book.drawer() ? `<li><p><b>${c.title}</b><br>One more file. It was in the bottom drawer.</p><button data-case="${i + 1}">Open</button></li>` : '<li><p><b>?</b><br>There is one more file, in the bottom drawer. It opens when the seventh one is closed.</p></li>' : `<li><p><b>${c.title}</b><br>${i ? `Can be opened first. It then begins ${c.begins}.` : 'Where it begins.'}</p><button data-case="${i + 1}">Open</button></li>`).join('')}</ol>${two()}<p class="fine">${old ? 'Opening a case here starts over, and replaces your present game. If you still need that one, keep it first.' : 'What you do in one case is remembered in the next.'}</p>${Slots.html()}${Save.html(old)}`);
        const play = s.onclick; s.onclick = e => { if (!Slots.click(e, s)) play(e); }; Slots.onplay = r;
        Save.bind(s, old, r); opens(s, '.cases'); };
    });
    Slots.onplay = null; if (!Settings.chosen) await Settings.ask();
    await Stage.black(true);
    if (typeof go === 'object') { G = go; return go.scene; }
    G = { ...fresh(), name: G.name || old?.name || '', day: go }; (CASES[go - 1].before || []).forEach(f => G.flags[f] = 1);
    return 'morning';
  },
};
/* only what has happened in Part One, for somebody who begins Part Two again */
const FROM = old => Object.fromEntries(Object.keys(old.flags).filter(f => !/^(p2_|n_|went_|night|round|trace|gut|seen_n_|(guilty|notguilty|pending|week|agreed_)(9|1\d)$)/.test(f) && !Object.keys(CASES[CASES.length - 1].endings).includes(f)).map(f => [f, 1]));
/* a few words before a file that isn't for everybody. Nobody has to open it */
Title.warn = n => { const c = CASES[n - 1]; if (!c.warning) return true; return new Promise(r => { const s = el('div', 'sheet', `<div class="rulebook warn"><h2>${c.title}</h2>${c.warning.map((x, i) => `<p>${i ? x : `<b>${x}</b>`}</p>`).join('')}<div class="row"><button class="go">Open the file</button><button class="no">Leave it closed</button></div></div>`), end = v => { Sound.click(); s.remove(); r(v); }; $('#world').append(s); Sound.paper(); $('.go', s).onclick = e => { e.stopPropagation(); end(true); }; $('.no', s).onclick = e => { e.stopPropagation(); end(false); }; $('.no', s).focus({ preventScroll: true }); }); };
const partOf = g => CASES[g.day - 1]?.walk && g.scene === 'desk' ? 'the search' : CASES[g.day - 1]?.walk && g.scene === 'week' ? 'the evening' : PARTS[g.scene] || '';
const PARTS = { morning: 'the morning', desk: 'the desk', trial: 'the trial', recon: 'putting it in order', verdict: 'the stamp', evening: 'the evening', report: 'the report', week: 'the days between', end: 'the end of the day' };

const Morning = {
  async run() {
    if (Case().walk && Case().warning) { Stage.clear(); Scenery.set('verdict'); await Stage.black(false); const ok = await Title.warn(G.day); await Stage.black(true); if (!ok) return 'title'; }
    /* a day that is opened again begins as it did the first time */
    if (!G.dawn || G.dawn.day !== G.day) G.dawn = { day: G.day, flags: { ...G.flags } };
    Object.assign(G, today(), { flags: { ...G.dawn.flags } });
    const c = Case(), m = c.morning, w = $('#world'); Stage.clear(); Scenery.set('none'); w.className = 'morning evening';
    G.bonus = Level().checks; G.checks = checksToday() + (c.part !== 2 && Bond.test('mizuki+') ? 1 : 0);
    if (m.calendar) { Sound.hush(.5); await Evening.days(m.calendar.from, m.calendar.days, m.calendar.label); }
    if (m.prologue && m.prologue.steps && !G.name && !c.register) { w.innerHTML = ''; Scenery.set('office'); await Stage.black(false); await this.sign(); }
    Talk.long = true; if (m.prologue) await this[m.prologue.kind](m.prologue.words, m.prologue.steps);
    await Stage.black(true); w.innerHTML = ''; Scenery.set('office'); Sound.play('rain');
    Talk.onspeak = (who, face) => Evening.person(who, face);
    await Stage.black(false); await Talk.run(m.before); Talk.long = Talk.leap = false;
    if (c.register || !G.name) await this.sign();
    if (c.part !== 2) await Talk.run(Week.greeting());
    await Talk.run(m.after);
    for (const x of c.gifts || []) if (when(x.when)) { $$('.visitor').forEach(v => v.remove()); await Talk.run(x.talk); known(x.note); }
    Talk.onspeak = null; await Stage.black(true);
  },
  async sign() {
    const f = el('form', 'register', `<h2>Register of examiners</h2><p class="struck hand">E. Lindqvist</p><p class="struck hand">M. Oder</p><p class="struck hand">J. Haas</p>
      <label for="signature">Sign on the next line</label><input id="signature" class="hand" maxlength="22" autocomplete="off" spellcheck="false" value="${esc(G.name)}" placeholder="Your name"><button>Sign</button>`);
    $('#world').append(f); Sound.paper(); if (matchMedia('(hover:hover)').matches) $('#signature').focus({ preventScroll: true });
    await new Promise(r => f.onsubmit = e => { e.preventDefault(); const v = $('#signature').value.trim(); if (!v) { toast('The register needs a name.'); return; } G.name = v; Sound.key(); r(); });
    f.remove();
  },
  /* what happened the day before: places, people, and perhaps something to decide */
  async yesterday(words, steps) {
    const w = $('#world'); Talk.onspeak = (who, face) => Evening.person(who, face);
    for (const s of steps) {
      if (s.scene && !Talk.leap) { await Stage.black(true); w.innerHTML = ''; Scenery.set(s.scene); Sound.play('rain'); await Stage.black(false); }
      if (s.talk) await Talk.run(s.talk);
      if (s.choose) await Talk.decide(s.choose);
      if (s.days) { Sound.hush(.5); await Evening.days(s.days.from, s.days.days, s.days.label); }
    }
    Talk.onspeak = null;
  },
  /* a ship, a bell, and then no bell. A tap goes past it. */
  async sea(words) {
    let past = false; const nap = async ms => { for (let t = 0; t < ms && !past; t += 60) { if (t0) Scenery.sail = (performance.now() - t0) * FAST / 12500; await wait(60); } }; let t0 = 0;
    await Stage.black(true); $('#world').innerHTML = `<p class="where">${words}</p>`; Scenery.sail = 0; Scenery.tolled = -1e6; Scenery.set('sea'); Scenery.moving = true; Sound.hush(.3); t0 = performance.now();
    Talk.click().then(() => { past = true; }); await Stage.black(false); await nap(900);
    for (let i = 0; i < 5 && !past; i++) { Scenery.tolled = performance.now(); Sound.toll(.34); await nap(1650); }
    await nap(3600);
    if (!past) { Sound.crunch(); Stage.shake(true); $('#curtain').style.transition = 'none'; $('#curtain').classList.add('on'); await wait(1900); $('#curtain').style.transition = ''; }
    Talk.skip = null; Scenery.moving = false; await Stage.black(true);
  },
  /* somebody typing, somebody at a drawer, and somebody whistling on the way down */
  async stairs(words) {
    let past = false; const nap = async ms => { for (let t = 0; t < ms && !past; t += 60) await wait(60); }, skip = () => Talk.click().then(() => { past = true; });
    await Stage.black(true); $('#world').innerHTML = `<p class="where">${words}</p>`; Scenery.underdoor = true; Scenery.set('stairs'); Sound.hush(.3); skip();
    await Stage.black(false); Sound.under(true); await nap(4600);
    if (!past) Sound.clank(); Sound.under(false); await nap(700); Scenery.underdoor = false; Sound.click(); await nap(1700);
    for (let i = 0; i < 7 && !past; i++) { Sound.step(); Sound.whistle(i); await nap(560); }
    if (!past) { Sound.clank(); await nap(1300); }
    if (!past) { Talk.skip = null; await Talk.run([['porter', 'Who\'s there?']]); skip(); await nap(900); for (let i = 0; i < 4 && !past; i++) { Sound.step(); await nap(820); } }
    Talk.skip = null; await Stage.black(true); Scenery.underdoor = false; await wait(700);
  },
};

const ORDER = { title: ['morning', () => Title.run()], morning: ['desk', () => Morning.run()], desk: ['trial', async () => { await (Case().walk ? Walk.run() : Desk.run()); await Stage.black(true); }],
  trial: ['recon', () => Trial.run()], recon: ['verdict', () => Games.recon()], verdict: ['evening', () => Verdict.run()], evening: ['report', () => Evening.run()], report: ['end', () => Report.run()], end: ['title', () => End.run()], week: ['morning', () => Week.run()] };

async function play(from) {
  let s = from;
  for (;;) {
    G.scene = s; Talk.hide(); Talk.onspeak = null; $('#fx').innerHTML = '';
    if (s !== 'title') Save.put();
    if (window.Online) Online.keep(() => Settings.leaving ? null : { g: G });
    const go = await ORDER[s][1](); s = go || ORDER[s][0];
  }
}
function start(saved) {
  if (window.__missing) return;                         // a part of the game didn't arrive. index.html says so, and has a button
  if (saved && saved.g && ORDER[saved.g.scene]) G = Object.assign(fresh(), saved.g);
  if (window.__jump) Object.assign(G, window.__jump);
  Settings.load(); Tie.load(); Read.load(); Book.load(); Stage.fit(); addEventListener('resize', () => Stage.fit()); $('#gear').onclick = () => Settings.open(); $('#said').onclick = () => Log.open(); $('#skip').onclick = () => Talk.hurry();
  $('#mute').onclick = () => { const on = Sound.toggle(); $('#mute').classList.toggle('off', !on); $('#mute').setAttribute('aria-pressed', !on); $('#mute').title = on ? 'Sound on' : 'Sound off'; };
  /* have every face the cases ask for ready */
  const text = JSON.stringify([CASES, MEETS, NIGHTS], (k, v) => k === 'busy' || k === 'mute' ? undefined : v), want = new Set(['hinata-smile', 'hinata-laugh']);
  const need = (who, face) => { if (!CAST[who]?.face) return; want.add(`${CAST[who].as || who}-${face || CAST[who].face}`); if (CAST[who].clean) want.add(`${CAST[who].as || who}-${face || CAST[who].face}clean`); };
  for (const [, who, face] of text.matchAll(/\["(\w+)","(?:[^"\\]|\\.)*","(\w+)"/g)) need(who, face);
  CASES.forEach(c => { [...c.recon.cards, ...c.recon.wrong].forEach(x => need(x.who, x.face)); const deep = l => { if (l) { need(l.who, l.face); deep(l.adds); } }; c.debate.lines.forEach(deep); (c.debate.scrum?.rounds || []).forEach(r => { need('hinata', r.face); need(r.by.who, r.by.face); }); c.witnesses.forEach(w => [].concat(w.finale || []).forEach(f => { (f.lines || []).forEach(l => need(f.who || w.id, l[1])); (f.rounds || []).forEach(r => need(r.who || w.id, r.face)); })); });
  CASES.forEach(c => Object.values(c.walk?.rooms || {}).forEach(r => Object.entries(r.people || {}).forEach(([k, p]) => need(k, p.face)))); WRONG2.forEach(l => need(l[0], l[2]));
  window.__keep = [...want].map(f => { const i = new Image(); i.src = pic(`cast/${f}.webp`); return i; });

  $('#opening')?.remove(); window.__open = true; play(G.scene);
}
const boot = () => window.Online ? Online.boot(start) : start();
(document.fonts ? Promise.race([Promise.all(['20px Dela', '20px Courier', '20px Pixel', '20px Reenie'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]) : Promise.resolve()).then(boot, boot);
