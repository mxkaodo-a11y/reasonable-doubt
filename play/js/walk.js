/* PART TWO. The building itself is the scene of the crime: rooms to walk through, things to look at, people to ask, and somebody to take along.
   A case of Part Two has a `walk` instead of a morning at the desk:
     walk: {
       intro   what is thought before the plan of the building is opened
       goals   [[notes or papers], 'the question that they answer']. Court begins when every goal has all of its keys
       rooms   { key out of PLAN: { things: [...], people: { who: {...} } } }
       bell    what is said on the way to court
     }
   a thing   { id, t, x, y (parts of the room), p (a drawing out of Props), talk, gives, game, after, when, needs, no, with: { who: [lines] }, choose }
   somebody  { x, face, hi, topics: [{ q, talk, gives, flag, tie, needs, when, choose }] }
     gives   one note or paper, or several
     needs   a note or paper that has to be there first. Without it a thing says `no`, and a question isn't shown
     tie     { who: [friendship, romance] }. Anything with a `tie` needs a `flag`, and is counted from that, like everything else in here */

const PLAN = {
  roof:    { n: 'The roof', s: 'roof' },            chamber: { n: 'The Judge\'s room', s: 'chamber' }, office:  { n: 'My office', s: 'office' },
  library: { n: 'The library', s: 'library' },      ward:    { n: 'The sickroom', s: 'ward' },         robing:  { n: 'The sewing room', s: 'atelier' },
  court:   { n: 'The courtroom', s: 'court' },
  hall:    { n: 'The entrance hall', s: 'hall' },   gate:    { n: 'The gate', s: 'gate' },             canteen: { n: 'The canteen', s: 'hatch' },
  cells:   { n: 'The cells', s: 'cells' },          stairs:  { n: 'The lower stairs', s: 'stairs' },   stacks:  { n: 'The stacks', s: 'stacks' },
};

/* ---------- what there is between people: two bars, from 0 to 100 ---------- */
const TIES = {};
const Tie = {
  /* whoever can become more than a friend */
  open: ['akihito', 'hinata', 'toma', 'fumi', 'syuri', 'takahashi'],
  people: ['akihito', 'hinata', 'toma', 'fumi', 'syuri', 'takahashi', 'kei', 'sayaka', 'twins', 'silas', 'gate'],
  gone: { mizuki: 9, takahashi: 10, syuri: 11, sayaka: 12, kei: 12, fumi: 13 },
  alive(who) { const d = this.gone[who]; return !d || G.day < d || (G.day === d && G.scene === 'title'); },
  name: who => who === 'twins' ? 'Ada and Ida' : called(who),
  sum(who, i) { return Object.keys(G.flags).reduce((n, f) => n + ((TIES[f] || {})[who]?.[i] || 0), 0); },
  /* what was between them in Part One is where it begins */
  friend(who) { const old = MEETS[who] ? 20 + Bond.before(who) * 5 : { toma: 20, fumi: 15 }[who] || 0; return Math.max(0, Math.min(100, Math.max(0, Math.min(45, old)) + this.sum(who, 0))); },
  love(who) { return this.open.includes(who) ? Math.max(0, Math.min(100, (MEETS[who] && Bond.wasHeart(who) ? 25 : 0) + this.sum(who, 1))) : 0; },
  /* only one: whoever is dearest */
  heart(who) { const n = this.love(who); return n >= 40 && this.open.every(k => k === who || this.love(k) < n || (this.love(k) === n && this.open.indexOf(k) >= this.open.indexOf(who))); },
  test(who, sign) { const n = this.friend(who); return sign === '*' ? this.heart(who) : sign === '-' ? n < 15 : n >= (sign === '++' ? 75 : 50); },
  word(who) { const n = this.friend(who); return this.heart(who) ? 'Something more' : n < 15 ? 'Careful around you' : n < 35 ? 'Knows you' : n < 50 ? 'Trusts you a little' : n < 75 ? 'A friend' : 'A close friend'; },
  bars(who) {
    const bar = (k, t, n) => `<span class="tie ${k}"><small>${t}</small><i style="--n:${n}%"></i><b>${n}</b></span>`;
    return `<span class="ties">${bar('friend', 'Friendship', this.friend(who))}${this.open.includes(who) ? bar('love', 'Romance', this.love(who)) : ''}</span>`;
  },
  /* said out loud, every time */
  tell(flag) {
    const t = Object.entries(TIES[flag]).filter(([, [f, r]]) => f || r); if (!t.length) return;
    const n = v => (v > 0 ? '+' : '') + v; toast(t.map(([who, [f, r]]) => `${esc(this.name(who))}: ${[f ? `friendship ${n(f)}` : '', r ? `<em>romance ${n(r)}</em>` : ''].filter(Boolean).join(', ')}`).join('<br>'), 3200, 'minds tied'); this.show();
  },
  /* the bars of whoever one is talking to */
  show(who = this.now) { this.now = who; $$('.tiebox').forEach(n => n.remove()); if (who) $('#world').append(el('div', 'tiebox', `<b>${esc(this.name(who))}</b>${this.bars(who)}`)); },
  load() { const go = o => { if (!o || typeof o !== 'object') return; if (o.tie && o.flag) TIES[o.flag] = o.tie; Object.values(o).forEach(go); }; go(CASES.filter(c => c.walk)); go(NIGHTS); },
  /* who can come along today */
  company() { return ['akihito', 'hinata', 'toma', 'fumi'].filter(k => this.alive(k) && !(Case().busy || []).includes(k)); },
  with: () => Object.keys(PERK).find(k => G.done['with.' + k]),
};
/* what somebody who comes along is good for */
const PERK = {
  akihito: { x: 'Your first mistake in court is taken out of the record.', say: [['akihito', 'I will walk behind you. It is easier to think behind somebody.', 'neutral']] },
  hinata: { x: 'Once in court, he shakes his head at a wrong answer.', say: [['hinata', 'I know where everything is kept in here. I am sorry to say that that is useful now.', 'weary']] },
  toma: { x: 'He finds things. Nothing in a room stays hidden from him.', say: [['toma', 'I used to run through all of this in eleven minutes. I can do it slower.', 'smile']] },
  fumi: { x: 'She remembers what you have read. Three more thoughts, except on Hard.', say: [['fumi', '(I will come. I don\'t take up much room.)', 'calm']] },
};
const HAS = k => isDoc(k) ? !Case().walk ? k !== Case().late || G.hasLog : !!G.done['doc' + k] : G.notes.includes(k);

/* ---------- things, drawn small, in the same greys as the rooms. x and y are the middle of the lower edge ---------- */
const Props = {
  none(g, x, y, s) { /* the room has it already */ },
  paper(g, x, y, s) { poly(g, [[x - 9 * s, y - 2 * s], [x + 6 * s, y - 5 * s], [x + 10 * s, y + 2 * s], [x - 5 * s, y + 5 * s]], 225); for (let i = 0; i < 3; i++) box(g, x - 5 * s + i, y - 1 * s + i * 2 * s, 9 * s, .8 * s, 90); },
  book(g, x, y, s) { poly(g, [[x - 11 * s, y - 2 * s], [x, y], [x + 11 * s, y - 2 * s], [x + 11 * s, y - 8 * s], [x, y - 5 * s], [x - 11 * s, y - 8 * s]], 220); box(g, x - .5 * s, y - 6 * s, s, 6 * s, 60); poly(g, [[x - 12 * s, y], [x, y + 2 * s], [x + 12 * s, y], [x, y + 3.4 * s]], 30); },
  cup(g, x, y, s) { box(g, x - 4 * s, y - 7 * s, 8 * s, 7 * s, 222); g.strokeStyle = grey(222); g.lineWidth = 1.4 * s; g.beginPath(); g.arc(x + 5 * s, y - 4 * s, 2.4 * s, 0, 7); g.stroke(); box(g, x - 7 * s, y, 14 * s, 1.4 * s, 180); box(g, x - 3 * s, y - 7 * s, 6 * s, 1.2 * s, 60); },
  coat(g, x, y, s) { box(g, x - 1 * s, y - 42 * s, 2 * s, 5 * s, 190); poly(g, [[x - 5 * s, y - 38 * s], [x + 5 * s, y - 38 * s], [x + 12 * s, y - 30 * s], [x + 10 * s, y - 14 * s], [x + 12 * s, y], [x - 12 * s, y], [x - 10 * s, y - 14 * s], [x - 12 * s, y - 30 * s]], 62); box(g, x - .6 * s, y - 36 * s, 1.2 * s, 36 * s, 20); for (let i = 0; i < 3; i++) box(g, x + 2 * s, y - (30 - i * 7) * s, 1.6 * s, 1.6 * s, 190); },
  shelf(g, x, y, s) { box(g, x - 18 * s, y - 30 * s, 36 * s, 30 * s, 70); for (let r = 0; r < 3; r++) { box(g, x - 16 * s, y - (28 - r * 10) * s, 32 * s, 8 * s, 14); for (let i = 0; i < 9; i++) box(g, x - (15 - i * 3.4) * s, y - (27 - r * 10 - seed(i + r * 9) * 2) * s, 2.4 * s, (7 - seed(i + r * 9) * 2) * s, 90 + seed(i * 3 + r) * 110); } },
  fallen(g, x, y, s) { poly(g, [[x - 34 * s, y], [x - 30 * s, y - 12 * s], [x + 26 * s, y - 20 * s], [x + 34 * s, y - 7 * s]], 66); for (let i = 0; i < 12; i++) poly(g, [[x - (40 - i * 7) * s, y + (4 + seed(i) * 6) * s], [x - (34 - i * 7) * s, y + (1 + seed(i) * 6) * s], [x - (31 - i * 7) * s, y + (5 + seed(i) * 6) * s]], 120 + seed(i * 2) * 110); },
  lock(g, x, y, s) { box(g, x - 7 * s, y - 16 * s, 14 * s, 16 * s, 150); g.fillStyle = grey(10); g.beginPath(); g.arc(x, y - 10 * s, 2.6 * s, 0, 7); g.fill(); box(g, x - 1 * s, y - 9 * s, 2 * s, 6 * s, 10); },
  key(g, x, y, s) { g.strokeStyle = grey(225); g.lineWidth = 2 * s; g.beginPath(); g.arc(x - 6 * s, y - 4 * s, 3.4 * s, 0, 7); g.stroke(); box(g, x - 3 * s, y - 5 * s, 13 * s, 2 * s, 225); box(g, x + 6 * s, y - 4 * s, 1.6 * s, 4 * s, 225); },
  photo(g, x, y, s) { box(g, x - 9 * s, y - 14 * s, 18 * s, 14 * s, 225); box(g, x - 7 * s, y - 12 * s, 14 * s, 9 * s, 50); for (const d of [-3, 3]) { g.fillStyle = grey(190); g.beginPath(); g.arc(x + d * s, y - 8 * s, 1.8 * s, 0, 7); g.fill(); box(g, x + (d - 2) * s, y - 6 * s, 4 * s, 3 * s, 170); } },
  chair(g, x, y, s) { box(g, x - 9 * s, y - 32 * s, 18 * s, 22 * s, 48); box(g, x - 11 * s, y - 12 * s, 22 * s, 4 * s, 110); box(g, x - 10 * s, y - 8 * s, 2 * s, 8 * s, 90); box(g, x + 8 * s, y - 8 * s, 2 * s, 8 * s, 90); },
  machine(g, x, y, s) { box(g, x - 20 * s, y - 2 * s, 40 * s, 3 * s, 150); box(g, x - 17 * s, y, 2 * s, 16 * s, 90); box(g, x + 15 * s, y, 2 * s, 16 * s, 90); box(g, x + 6 * s, y - 18 * s, 7 * s, 16 * s, 34); poly(g, [[x + 13 * s, y - 20 * s], [x + 13 * s, y - 14 * s], [x - 14 * s, y - 13 * s], [x - 14 * s, y - 18 * s]], 34); box(g, x - 13 * s, y - 14 * s, 3 * s, 10 * s, 34); g.strokeStyle = grey(200); g.lineWidth = 1.4 * s; g.beginPath(); g.arc(x + 16 * s, y - 14 * s, 4.6 * s, 0, 7); g.stroke(); },
  radio(g, x, y, s) { box(g, x - 6 * s, y - 16 * s, 12 * s, 16 * s, 80); box(g, x + 3 * s, y - 28 * s, 1.4 * s, 12 * s, 200); for (let i = 0; i < 4; i++) box(g, x - 4 * s, y - (13 - i * 2) * s, 8 * s, 1 * s, 15); box(g, x - 4 * s, y - 4 * s, 3 * s, 2 * s, 220); },
  bottle(g, x, y, s) { box(g, x - 4 * s, y - 12 * s, 8 * s, 12 * s, 190); box(g, x - 2 * s, y - 16 * s, 4 * s, 4 * s, 150); box(g, x - 4 * s, y - 8 * s, 8 * s, 4 * s, 240); box(g, x - 3 * s, y - 6.6 * s, 6 * s, 1 * s, 30); },
  tray(g, x, y, s) { box(g, x - 15 * s, y - 2 * s, 30 * s, 2.4 * s, 200); box(g, x - 10 * s, y - 9 * s, 6 * s, 7 * s, 225); box(g, x + 2 * s, y - 7 * s, 9 * s, 5 * s, 120); },
  bed(g, x, y, s) { box(g, x - 30 * s, y - 12 * s, 60 * s, 8 * s, 205); box(g, x - 30 * s, y - 22 * s, 3 * s, 22 * s, 120); box(g, x + 28 * s, y - 16 * s, 3 * s, 16 * s, 120); box(g, x - 26 * s, y - 16 * s, 13 * s, 5 * s, 235); },
  box(g, x, y, s) { box(g, x - 11 * s, y - 13 * s, 22 * s, 13 * s, 130); box(g, x - 1 * s, y - 13 * s, 2 * s, 13 * s, 70); box(g, x - 11 * s, y - 8 * s, 22 * s, 1.4 * s, 70); },
  bow(g, x, y, s) { poly(g, [[x, y - 4 * s], [x - 10 * s, y - 10 * s], [x - 9 * s, y]], 150); poly(g, [[x, y - 4 * s], [x + 10 * s, y - 9 * s], [x + 8 * s, y + s]], 150); box(g, x - 2 * s, y - 6 * s, 4 * s, 4 * s, 90); },
  knife(g, x, y, s) { poly(g, [[x - 13 * s, y - 2 * s], [x + 4 * s, y - 5 * s], [x + 4 * s, y - 1 * s]], 230); box(g, x + 4 * s, y - 5 * s, 9 * s, 4 * s, 60); },
  lamp(g, x, y, s) { glow(g, x, y - 14 * s, 34 * s, 230, .5); poly(g, [[x - 8 * s, y - 10 * s], [x + 8 * s, y - 10 * s], [x + 4 * s, y - 19 * s], [x - 4 * s, y - 19 * s]], 225); box(g, x - 1 * s, y - 10 * s, 2 * s, 9 * s, 120); box(g, x - 5 * s, y - 1 * s, 10 * s, 1.6 * s, 120); },
  slate(g, x, y, s) { box(g, x - 11 * s, y - 15 * s, 22 * s, 15 * s, 120); box(g, x - 9 * s, y - 13 * s, 18 * s, 11 * s, 16); box(g, x - 6 * s, y - 9 * s, 4 * s, 1.4 * s, 230); box(g, x, y - 7 * s, 5 * s, 1.4 * s, 230); },
  steps(g, x, y, s) { for (let i = 0; i < 5; i++) { g.fillStyle = grey(190); g.beginPath(); g.ellipse(x + (i % 2 ? 4 : -4) * s + i * 2, y - i * 6 * s, 2 * s, 3.6 * s, .2, 0, 7); g.fill(); } },
  buttons(g, x, y, s) { box(g, x - 13 * s, y - 9 * s, 26 * s, 9 * s, 44); for (let i = 0; i < 3; i++) { g.fillStyle = grey(225); g.beginPath(); g.arc(x + (i - 1) * 8 * s, y - 4.6 * s, 2.6 * s, 0, 7); g.fill(); } },
  plant(g, x, y, s) { box(g, x - 5 * s, y - 8 * s, 10 * s, 8 * s, 120); for (let i = 0; i < 5; i++) poly(g, [[x, y - 8 * s], [x + (i - 2) * 5 * s - s, y - (18 + seed(i) * 6) * s], [x + (i - 2) * 5 * s + s, y - (17 + seed(i) * 6) * s]], 80); },
  light(g, x, y, s, t) { glow(g, x, y, (10 + 8 * Math.abs(Math.sin(t * .8))) * s, 255, .9); box(g, x - s, y - s, 2 * s, 2 * s, 255); },
  pot(g, x, y, s) { box(g, x - 11 * s, y - 13 * s, 22 * s, 13 * s, 100); box(g, x - 13 * s, y - 14 * s, 26 * s, 2.4 * s, 190); box(g, x - 15 * s, y - 10 * s, 3 * s, 2 * s, 190); box(g, x + 12 * s, y - 10 * s, 3 * s, 2 * s, 190); },
};
Object.assign(Places, {
  /* the hall: a big door that is shut, a bench, and a clock */
  hall(g, w, h, t) {
    box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h * .8, 34, 78)); for (let i = 0; i < 9; i++) box(g, w * i / 8 - 1, 0, 2, h * .74, 24);
    const cx = w * .5, dw = Math.min(w * .32, h * .6), dh = h * .6, by = h * .76; box(g, cx - dw / 2 - 8, by - dh - 8, dw + 16, dh + 8, 104); box(g, cx - dw / 2, by - dh, dw, dh, 22);
    for (let i = 0; i < 9; i++) box(g, cx - dw / 2 + dw * (i + .5) / 9 - 1, by - dh, 2.4, dh, 120); for (const k of [.25, .6]) box(g, cx - dw / 2, by - dh * (1 - k), dw, 4, 130); box(g, cx - 4, by - dh * .42, 8, 12, 190);
    glow(g, cx, by - dh - 22, h * .3, 235, .5); g.fillStyle = grey(220); g.beginPath(); g.arc(cx, by - dh - 24, 11, 0, 7); g.fill(); g.strokeStyle = grey(10); g.lineWidth = 1.4; const m = t / 60; g.beginPath(); g.moveTo(cx, by - dh - 24); g.lineTo(cx + Math.sin(m) * 8, by - dh - 24 - Math.cos(m) * 8); g.moveTo(cx, by - dh - 24); g.lineTo(cx - 4, by - dh - 20); g.stroke();
    box(g, 0, by, w, h, ramp(g, 0, by, 0, h, 96, 36)); for (let i = -6; i < 7; i++) poly(g, [[cx + i * w * .07, by], [cx + i * w * .07 + 2, by], [cx + i * w * .2 + 3, h], [cx + i * w * .2, h]], 44);
    box(g, w * .06, by - 20, w * .17, 5, 140); box(g, w * .08, by - 15, 4, 20, 90); box(g, w * .2, by - 15, 4, 20, 90);
  },
  /* the room behind the curtain */
  chamber(g, w, h, t) {
    box(g, 0, 0, w, h, ramp(g, 0, 0, w, 0, 30, 58)); const by = h * .78; for (let i = 0; i < 24; i++) box(g, w * .66 + i * w * .0145, 0, w * .008, by, 30 + 40 * Math.abs(Math.sin(i * 1.3)));
    glow(g, w * .5, h * .2, h * .6, 190, .35); const s = h / 200, cx = w * .46; box(g, cx - 24 * s, by - 104 * s, 48 * s, 80 * s, 46); box(g, cx - 20 * s, by - 100 * s, 40 * s, 70 * s, 74); box(g, cx - 30 * s, by - 46 * s, 60 * s, 9 * s, 110); box(g, cx - 28 * s, by - 37 * s, 5 * s, 37 * s, 90); box(g, cx + 23 * s, by - 37 * s, 5 * s, 37 * s, 90);
    poly(g, [[cx - 19 * s, by - 92 * s], [cx + 19 * s, by - 92 * s], [cx + 27 * s, by - 20 * s], [cx - 27 * s, by - 20 * s]], 16); poly(g, [[cx - 5 * s, by - 92 * s], [cx + 5 * s, by - 92 * s], [cx, by - 74 * s]], 205);
    box(g, w * .08, by - 44 * s, w * .2, 5 * s, 120); box(g, w * .1, by - 39 * s, 4 * s, 39 * s, 80); box(g, w * .25, by - 39 * s, 4 * s, 39 * s, 80); box(g, 0, by, w, h, ramp(g, 0, by, 0, h, 80, 26));
    for (let i = 0; i < 26; i++) { const a = t * .05 + seed(i) * 7; box(g, (seed(i * 3) * w + Math.sin(a) * 9) % w, (seed(i * 5) * by + a * 6) % by, 1, 1, 190); }
  },
  /* her side of the gate */
  lodge(g, w, h, t) {
    box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 40, 70)); const by = h * .72, s = h / 200; box(g, w * .3, h * .1, w * .4, h * .4, 12); for (let i = 1; i < 8; i++) box(g, w * (.3 + .05 * i) - 1, h * .1, 2.4, h * .4, 130); glow(g, w * .5, h * .3, h * .3, 120, .4);
    box(g, w * .74, h * .14, w * .18, h * .34, 88); for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { const x = w * (.765 + i * .032), y = h * (.18 + r * .075); box(g, x - 1, y, 2, 2, 210); if (seed(r * 5 + i) > .3) box(g, x - .8, y + 2, 1.6, 9 * s, 200); }
    box(g, 0, by, w, 8 * s, 150); box(g, 0, by + 8 * s, w, h, ramp(g, 0, by, 0, h, 62, 24)); g.fillStyle = grey(200); g.beginPath(); g.arc(w * .16, h * .26, 15 * s, 0, 7); g.fill(); box(g, w * .16 - 1, h * .26 - 11 * s, 2, 11 * s, 10); box(g, w * .16, h * .26 - 1, 8 * s, 2, 10);
  },
  /* what lies about in a room belongs to the room, and is always under its button */
  searched(g, w, h, t) { Places[Walk.place](g, w, h, t); const s = Math.min(w / 230, h / 190) * 1.25; for (const o of Walk.seen()) if (Props[o.p] && o.p !== 'none') { g.globalAlpha = 1; glow(g, o.x * w, o.y * h, 20 * s, 8, .55); Props[o.p](g, o.x * w, o.y * h, s, t); } },
});

const Walk = {
  room: null, place: 'hall', busy: false,
  get data() { return Case().walk; },
  dark: null,
  seen() { if (this.dark) return this.dark; const r = this.room && this.data.rooms[this.room]; return r ? r.things.filter(o => when(o.when)) : []; },
  key: (r, o) => r + '.' + o.id,
  keys(goal) { return goal[0].split(' '); },
  open(goal) { return this.keys(goal).filter(k => !HAS(k)); },
  ready() { return this.data.goals.every(g => !this.open(g).length); },
  /* how much there is left in a room: what hasn't been looked at, and what somebody hasn't been asked */
  left(r) {
    const d = this.data.rooms[r]; return d.things.filter(o => when(o.when) && !G.done[this.key(r, o)]).length + Object.entries(d.people || {}).filter(([, p]) => when(p.when)).reduce((n, [who, p]) => n + p.topics.filter((q, i) => this.can(who, q, i)).length, 0);
  },
  can(who, q, i) { return !G.done[`${who}.${i}`] && when(q.when) && (!q.needs || q.needs.split(' ').every(HAS)); },
  async run() {
    Stage.clear(); Sound.play('rain'); this.room = null; this.busy = false; const w = $('#world');
    if (!G.done.walk) {
      w.className = 'evening'; Scenery.set('office'); await Stage.black(false); Talk.onspeak = (who, face) => Evening.person(who, face); await Talk.run(this.data.intro); Talk.onspeak = null;
      if (Settings.first('walk')) await Trial.lesson({ t: 'Look around', x: ['There is no file today. There is only the building, and what has been left lying about in it.', 'Go into a room. <b>Tap the things</b> that catch your eye, and <b>talk to people</b>. When you have something, ask them about it.', 'You can take somebody along. They help in court, and they get to know you: watch the two bars.', 'When every question on your list has an answer, <b>ring the bell</b>.'] });
      const all = Tie.company(); if (all.length) await this.company(all); G.done.walk = 1; Save.put(); await Stage.black(true);
    }
    await new Promise(r => { this.leave = r; this.map(); });
    this.room = null; Tie.show(null); Stage.onfit = null;
  },
  async company(all) {
    const i = await Talk.ask([...all.map(k => [esc(Tie.name(k)), PERK[k].x]), ['Nobody', 'I think better alone.']], { head: 'Who should come along?' }); if (!all[i]) return; const k = all[i];
    G.done['with.' + k] = 1; TIES['went_' + k + G.day] = { [k]: [5, 0] }; Talk.onspeak = (who, face) => Evening.person(who, face); mark('went_' + k + G.day); await Talk.run(PERK[k].say); if (this.data.with?.[k]) await Talk.run(this.data.with[k]); Talk.onspeak = null; $$('.visitor').forEach(v => v.remove());
  },
  goals() { return `<ol class="goals">${this.data.goals.map(g => `<li class="${this.open(g).length ? '' : 'got'}">${esc(g[1])}</li>`).join('')}</ol>`; },
  bar(inside) {
    const can = this.ready(), n = Hint.left();
    return `<nav class="walkbar" aria-label="Search">${inside ? '<button data-w="map"><b>The building</b></button><button data-w="look"><b>Look around</b></button>' : ''}<button data-w="file"><b>What I have</b><small>${G.notes.length + Object.keys(Case().docs).filter(HAS).length}</small></button>${Level().thoughts ? `<button data-w="think"><b>Think</b>${n < 99 ? `<small>${n}</small>` : ''}</button>` : ''}<button data-w="bell" class="bell${can ? ' ready' : ''}"><b>Ring the bell</b><small>${can ? 'I am ready' : 'Not yet'}</small></button></nav>`;
  },
  bindbar() { $$('.walkbar button').forEach(b => b.onclick = e => { e.stopPropagation(); if (!this.busy) this.tool(b.dataset.w); }); },
  async tool(k) {
    Sound.click();
    if (k === 'map') { this.busy = true; await Stage.black(true); this.busy = false; return this.map(); }
    if (k === 'look') return this.look();
    if (k === 'file') { const have = [...Object.keys(Case().docs).filter(HAS), ...G.notes]; if (!have.length) return toast('I don\'t have anything yet.'); this.busy = true; await Folder.open({ tab: 'notes' }); this.busy = false; return; }
    if (k === 'think') return this.think();
    if (!this.ready()) { const g = this.data.goals.find(g => this.open(g).length); return toast(`Not yet. I still don't know this: ${esc(g[1])}`, 4200, 'idea'); }
    this.busy = true; if (await Talk.ask([['Go on looking', 'There may be something else.'], ['Ring the bell', 'Everybody comes when it rings.']], { head: this.rest() ? 'There are things that I haven\'t looked at.' : 'I have seen everything that there is.' })) {
      await this.gut(); await Stage.black(true); this.room = null; const w = $('#world'); w.className = 'evening'; w.innerHTML = ''; Scenery.set('hall'); await Stage.black(false); Sound.bell(); await wait(900); Talk.onspeak = (who, face) => Evening.person(who, face); await Talk.run(this.data.bell); Talk.onspeak = null; await Stage.black(true); this.leave();
    }
    this.busy = false;
  },
  rest() { return Object.keys(this.data.rooms).reduce((n, r) => n + this.left(r), 0); },
  /* where the next answer is: the first thing or question that helps, and isn't done */
  next() {
    const want = this.data.goals.flatMap(g => this.open(g)), gives = o => [].concat(o.gives || []).concat([].concat(o.choose || []).flatMap(c => c.gives || []));
    const all = Object.entries(this.data.rooms).flatMap(([r, d]) => [...d.things.filter(o => when(o.when) && !G.done[this.key(r, o)]).map(o => ({ r, o, t: o.t })), ...Object.entries(d.people || {}).filter(([, p]) => when(p.when)).flatMap(([who, p]) => p.topics.map((o, i) => ({ r, o, who, i })).filter(x => !G.done[`${who}.${x.i}`] && when(x.o.when)))]);
    const find = (k, deep = 0) => { const x = all.find(x => gives(x.o).includes(k)); if (!x || deep > 5) return x; const miss = (x.o.needs || '').split(' ').filter(n => n && !HAS(n))[0]; return miss ? find(miss, deep + 1) : x; };
    for (const k of want) { const x = find(k); if (x) return x; } return null;
  },
  think() {
    if (!Hint.spend()) { Sound.miss(); toast('I have thought about it as hard as I can. From here on I just have to try.'); return; }
    const x = this.next(); Sound.found(); $$('.hinted').forEach(n => n.classList.remove('hinted'));
    toast(!x ? 'I have an answer to every question. I can ring the bell.' : x.who ? `I should talk to ${esc(called(x.who))}. ${PLAN[x.r].n}.` : x.r === this.room ? `I should look at this: ${esc(x.t.toLowerCase())}.` : `There is something in this room that I have to look at: ${PLAN[x.r].n.toLowerCase()}.`, 7000, 'idea');
    if (x) ($(x.who && x.r === this.room ? `[data-p=${x.who}]` : x.r === this.room ? `[data-o="${x.o.id}"]` : `[data-r=${x.r}]`))?.classList.add('hinted'); const b = $('[data-w=think] small'); if (b) b.textContent = Hint.left();
  },
  /* the building, cut open */
  async map() {
    this.room = null; Tie.show(null); const w = $('#world'); w.className = 'plan'; Scenery.set('verdict'); const rooms = this.data.rooms, pal = Tie.with();
    w.innerHTML = `<div class="house"><header><h2>${Case().title}</h2>${pal ? `<p class="pal"><img src="${pic(`photo/${pal}.png`)}" alt="">With ${esc(called(pal))}</p>` : ''}</header><div class="floors">${Object.keys(PLAN).filter(r => rooms[r]).map(r => { const n = this.left(r), p = Object.entries(rooms[r].people || {}).filter(([, x]) => when(x.when)).map(([k]) => k); return `<button class="room${n ? '' : ' empty'}" data-r="${r}"><canvas width="128" height="72"></canvas><b>${rooms[r].n || PLAN[r].n}</b>${p.length ? `<span class="who">${p.map(k => `<img src="${pic(`photo/${CAST[k].as || k}.png`)}" alt="${esc(called(k))}">`).join('')}</span>` : ''}${Level().marks && n ? `<i class="tag">${n}</i>` : n ? '' : '<i class="tag ok">✓</i>'}</button>`; }).join('')}</div><aside><h3>What I have to find out</h3>${this.goals()}</aside></div>${this.bar(false)}`;
    $$('.room', w).forEach(b => { Scenery.print($('canvas', b), rooms[b.dataset.r].s || PLAN[b.dataset.r].s, 3); b.onclick = () => { if (this.busy) return; Sound.step(); this.enter(b.dataset.r); }; }); this.bindbar(); Stage.onfit = null; await Stage.black(false);
  },
  async enter(r) {
    this.busy = true; await Stage.black(true); this.room = r; this.draw(); await Stage.black(false); const d = this.data.rooms[r];
    if (d.first && !G.done['in.' + r]) { G.done['in.' + r] = 1; Talk.onspeak = (who, face) => Evening.person(who, face); await Talk.run(d.first); Talk.onspeak = null; $$('.visitor').forEach(v => v.remove()); } this.busy = false;
  },
  draw() {
    const r = this.room, d = this.data.rooms[r], w = $('#world'); w.className = 'inroom evening'; this.place = d.s || PLAN[r].s; Scenery.set('searched');
    const open = Settings.level !== 'hard' || G.done['with.toma'];
    w.innerHTML = `<h2 class="roomname">${d.n || PLAN[r].n}</h2><div class="folk">${Object.entries(d.people || {}).filter(([, p]) => when(p.when)).map(([k, p]) => { const n = p.topics.filter((q, i) => this.can(k, q, i)).length; return `<button class="folkone${n ? ' new' : ''}" data-p="${k}" style="left:${p.x * 100}%"><img src="${pic(`cast/${mien(k, p.face || CAST[k].face)}.webp`)}" alt=""><b>${esc(called(k))}</b></button>`; }).join('')}</div>
      <div class="seeks${open ? '' : ' dark'}">${this.seen().map(o => `<button class="seek${G.done[this.key(r, o)] ? ' done' : ''}" data-o="${o.id}" style="left:${o.x * 100}%;top:${o.y * 100}%" aria-label="${esc(o.t)}"><i></i><b>${esc(o.t)}</b></button>`).join('')}</div>${this.bar(true)}`;
    $$(".seek", w).forEach(b => b.onclick = e => { e.stopPropagation(); if (!this.busy) this.touch(this.seen().find(o => o.id === b.dataset.o)); });
    $$('.folkone', w).forEach(b => b.onclick = e => { e.stopPropagation(); if (!this.busy) this.talk(b.dataset.p); }); this.bindbar();
  },
  look() { const s = $(".seeks"); s.classList.remove('shown'); void s.offsetWidth; s.classList.add('shown'); Sound.whoosh(); clearTimeout(this.lit); this.lit = setTimeout(() => s.classList.remove('shown'), 3200 / FAST); },
  give(k) { for (const n of [].concat(k || [])) { if (HAS(n)) continue; if (isDoc(n)) G.done['doc' + n] = 1; else known(n); Sound.found(); toast(`<small>${isDoc(n) ? 'Paper' : 'Note'}</small> ${esc(Folder.title(n))}`, 3200, 'found2'); } },
  /* everybody steps aside while something is looked at */
  async alone(f) { this.busy = true; $('#world').classList.add('close'); Talk.onspeak = (who, face) => Evening.person(who, face); await f(); Talk.onspeak = null; Save.put(); await Stage.black(true); if (this.room) this.draw(); await Stage.black(false); this.busy = false; },
  async touch(o) {
    const key = this.key(this.room, o), again = G.done[key]; Sound.paper();
    if (o.needs && !o.needs.split(' ').every(HAS)) return this.alone(async () => { await Talk.run(o.no || [['', 'I don\'t know yet what I should be looking for here.']]); });
    if (again) return this.alone(async () => { await Talk.run(o.again || o.talk.filter(l => !l[0]).slice(-1)); });
    await this.alone(async () => {
      await Talk.run(o.talk); if (o.game) { await Games.how(o.game.kind); await Games[o.game.kind](o.game); await Talk.run(o.after); }
      const pal = Tie.with(); if (pal && o.with?.[pal]) await Talk.run(o.with[pal]);
      if (o.choose) await Talk.decide(o.choose); if (o.flag) mark(o.flag); G.done[key] = 1; this.give(o.gives); if (o.gives) await wait(700);
    });
  },
  async talk(who) {
    const p = this.data.rooms[this.room].people[who]; Sound.step();
    await this.alone(async () => {
      const face = p.face || CAST[who].face, tie = who === 'ada' || who === 'ida' ? 'twins' : who; Evening.person(who, face); if (Tie.people.includes(tie)) Tie.show(tie);
      if (p.hi && !G.done[who + '.hi']) { G.done[who + '.hi'] = 1; await Talk.run(p.hi); }
      for (;;) {
        const can = p.topics.map((q, i) => [q, i]).filter(([q, i]) => this.can(who, q, i)); if (!can.length) { if (!p.hi || G.done[who + '.end']) await Talk.run(p.bye || [['', 'There is nothing else that I could ask.']]); G.done[who + '.end'] = 1; break; }
        Evening.person(who, face); const n = await Talk.ask([...can.map(([q]) => [q.q, q.x || '']), ['Leave it at that']], { head: esc(called(who)) }); if (!can[n]) break; const [q, i] = can[n];
        G.done[`${who}.${i}`] = 1; await Talk.run(q.talk); if (q.flag) mark(q.flag); if (q.choose) await Talk.decide(q.choose); this.give(q.gives);
      }
      Tie.show(null);
    });
  },
};

/* ---------- small puzzles on things. Like all the others they can be skipped ---------- */
Object.assign(HOW, {
  rub: { t: 'Rub it', x: ['Something is there, and one can\'t see it yet. Hold down and <b>rub over it</b> until you can read it.'] },
  order: { t: 'Put it in order', x: ['These belong together, and they have got mixed up. Tap them <b>one after the other</b>, beginning with the first.'] },
  dial: { t: 'A lock with numbers', x: ['Turn every wheel with the arrows. The right number is written somewhere in this room.'] },
});
Object.assign(Games, {
  rub({ q, tip = 'Rub over it.', under, look = 'pencil' }) {
    const f = this.frame('rub ' + look, 'Look closer', q, tip), play = $('.play', f), W = 560, H = 230; play.innerHTML = `<div class="pad2"><p>${under}</p><canvas width="${W}" height="${H}"></canvas></div>`;
    const c = $('canvas', play), g = c.getContext('2d'), grid = new Set(), all = 14 * 6; let last = null, over = false; g.fillStyle = look === 'dust' ? '#2b2a2d' : '#d9cfae'; g.fillRect(0, 0, W, H); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${look === 'dust' ? '208,198,166' : '60,55,45'},${seed(i) * .16})`; g.fillRect(seed(i * 3) * W, seed(i * 7) * H, 2, 2); } g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round'; g.lineWidth = 58;
    const to = (x, y) => { g.beginPath(); g.moveTo(...(last || [x, y])); g.lineTo(x + .1, y); g.stroke(); last = [x, y]; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const i = Math.floor(x / W * 14) + a, j = Math.floor(y / H * 6) + b; if (i >= 0 && i < 14 && j >= 0 && j < 6) grid.add(i + ',' + j); } if (!over && grid.size > all * .66) { over = true; c.classList.add('gone'); this.bang(f, 1500); } };
    const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }; let n = 0;
    c.onpointerdown = e => { c.setPointerCapture(e.pointerId); last = null; to(...at(e)); }; c.onpointermove = e => { if (e.pointerType === 'mouse' && !e.buttons) return; to(...at(e)); if (n++ % 7 === 0) Sound.hiss({ len: .09, vol: .06, f: 2600 }); }; c.onpointerup = () => { last = null; };
    return this.play(f, e => (e.key === ' ' || e.key === 'Enter') && !e.target.closest('.pass') ? void (last = null, to(40 + n * 47 % W, 40 + (n++ * 90) % H), to(90 + n * 47 % W, 190)) : false);
  },
  order({ q, tip = 'Begin with the first.', items }) {
    const f = this.frame('inorder', 'Look closer', q, tip), play = $('.play', f); let at = 0, miss = 0; play.innerHTML = `<ol class="laid"></ol><div class="loosely">${items.map((t, i) => [t, i]).sort((a, b) => seed(a[1] * 5 + 2) - seed(b[1] * 5 + 2)).map(([t, i]) => `<button data-i="${i}">${t}</button>`).join('')}</div>`;
    $$('.loosely button', play).forEach(b => b.onclick = () => { if (+b.dataset.i !== at) { this.no(f); if (++miss > 1 && Settings.level !== 'hard') $(`[data-i="${at}"]`, play).classList.add('next'); return; } miss = 0; at++; b.remove(); $('.laid', play).append(el('li', '', b.innerHTML)); Sound.thud(); if (at === items.length) this.bang(f, 1500); }); return this.play(f);
  },
  dial({ q, tip, code }) {
    const f = this.frame('dial', 'Look closer', q, tip), play = $('.play', f), now = [...code].map((_, i) => (i * 3 + 4) % 10); let over = false;
    play.innerHTML = `<div class="wheels">${now.map((n, i) => `<span><button data-d="${i}" data-s="1" aria-label="Wheel ${i + 1} up">▲</button><b>${n}</b><button data-d="${i}" data-s="-1" aria-label="Wheel ${i + 1} down">▼</button></span>`).join('')}</div>`;
    $$('[data-d]', play).forEach(b => b.onclick = () => { if (over) return; const i = +b.dataset.d; now[i] = (now[i] + +b.dataset.s + 10) % 10; $$('.wheels b', play)[i].textContent = now[i]; Sound.key(.6); if (now.join('') === code) { over = true; Sound.clank(); this.bang(f, 1200); } }); return this.play(f);
  },
});

/* ---------- somebody who fights back. Every claim has one answer, and there isn't much time ----------
     { kind: 'duel', q, rounds: [{ who, t, face, a: [the right answer, two others] }], after } */
HOW.duel = { t: 'Head to head', x: ['Now they fight back. They throw something at you, and there is <b>one answer</b> that takes it apart.', 'You don\'t have long. A wrong answer, or none, gives them ground. Push them all the way back.'] };
Games.duel = function ({ q, rounds, who }) {
  const id = who || Trial.w.id, f = this.frame('duel', 'Head to head', q, calm() ? 'Choose the answer that takes it apart.' : 'Choose quickly.'), play = $('.play', f), long = by(17000, 11000, 7500) / FAST; let at = 0, lost = 0, t0 = 0, raf = 0, busy = false, tried = [];
  play.innerHTML = `<div class="rope"><i></i></div><img class="them" alt=""><p class="claim2"></p><div class="fuse"><i></i></div><div class="replies"></div>`;
  const them = $('.them', play), claim = $('.claim2', play), box = $('.replies', play), rope = () => play.style.setProperty('--rope', Math.max(6, Math.min(94, 30 + at / rounds.length * 64 - lost * 9)) + '%'), pop = (n, from) => { if (!calm()) n.animate([{ transform: from, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 210 / FAST, easing: 'cubic-bezier(.1,.9,.2,1)' }); };
  const say = again => {
    const r = rounds[at], by_ = r.who || id; them.src = pic(`cast/${mien(by_, r.face)}.webp`); claim.textContent = r.t; if (!again) { tried = []; Log.add('talked', called(by_), r.t); Voice.say(by_, r.t); pop(them, 'translateX(-60px)'); } pop(claim, 'scale(1.5) rotate(-3deg)'); Sound.thud();
    const mixed = r.a.map((t, i) => [t, i]).sort((x, y) => seed(x[1] * 7 + at * 3 + r.t.length) - seed(y[1] * 7 + at * 3 + r.t.length)); box.innerHTML = mixed.map(([t, i]) => `<button data-i="${i}"${tried.includes(i) && Settings.level !== 'hard' ? ' disabled' : ''}>${esc(t)}</button>`).join('');
    $$('button', box).forEach(b => b.onclick = () => hit(+b.dataset.i, b)); if (Settings.level === 'easy' && tried.length) $('[data-i="0"]', box).classList.add('next'); t0 = performance.now(); busy = false; rope();
  };
  const back = text => { lost = Math.min(3, lost + 1); this.no(f); this.cost(); Stage.shake(); $('header p', f).textContent = text; rope(); };
  const hit = async (i, b) => {
    if (busy || at >= rounds.length) return; if (i) { tried.push(i); back('That doesn\'t touch them.'); say(true); return; }
    busy = true; b.classList.add('that'); Log.add('talked', G.name || 'You', rounds[at].a[0]); Sound.slam(); Stage.flash(); Stage.shake(true); claim.classList.add('cracked'); at++; lost = Math.max(0, lost - 1); rope(); $('header p', f).textContent = at < rounds.length ? 'They give way.' : 'That was the last one.'; await wait(820); if (this.now?.f !== f) return; claim.classList.remove('cracked');
    if (at < rounds.length) say(); else { cancelAnimationFrame(raf); this.bang(f, 900); }
  };
  const tick = now => { const left = busy ? 1 : 1 - (now - t0) / long; play.style.setProperty('--fuse', Math.max(0, left) * 100 + '%'); play.classList.toggle('short', left < .3); if (left <= 0 && !busy && !$('#panel')) { back('Too slow. They go on talking.'); say(true); } raf = requestAnimationFrame(tick); };
  say(); if (calm()) play.classList.add('untimed'); else raf = requestAnimationFrame(tick);
  return this.play(f, e => /^[1-3]$/.test(e.key) ? void $$('button', box)[e.key - 1]?.click() : false, () => { cancelAnimationFrame(raf); Voice.stop(); });
};
/* more than one game at the end of somebody's testimony, one after the other */
{ const one = Games.run; Games.run = async function (g) { for (const x of [].concat(g || [])) await one.call(this, x); }; }

/* ---------- a name on a slip of paper. Nobody will say whether it was the right one, but it is remembered ---------- */
Walk.gut = async function () {
  const s = this.data.suspects; if (!s) return; const f = Games.frame('point gut', 'Before the trial', s[0], 'I write one name on a slip of paper. Nobody is going to see it.'), play = $('.play', f); $('.pass', f).textContent = 'Write nothing';
  play.innerHTML = s[1].split(' ').map((id, i) => `<button class="pin" data-who="${id}" style="--r:${[-2, 1.6, -1.2, 2.2, -1.6][i % 5]}deg"><i class="clip"></i><span class="shots"><img src="${pic(`photo/${CAST[id].as || id}.png`)}" alt=""></span><b>${esc(called(id))}</b></button>`).join('');
  const done = Games.play(f); $$('.pin', play).forEach(b => b.onclick = () => { if (f.classList.contains('done')) return; f.classList.add('done'); b.classList.add('that'); Sound.key(.6); G.flags[`gut${G.day}_${b.dataset.who}`] = 1; $('header p', f).textContent = 'I fold it twice, and put it into my pocket.'; setTimeout(() => Games.now?.f === f && Games.now.win(), 1300 / FAST); }); await done;
};
Walk.slip = () => { const k = Object.keys(G.flags).find(f => f.startsWith(`gut${G.day}_`)); return k ? called(k.split('_')[1]) : ''; };
