/* What the player has read, and what they have found. All of it is kept in this browser, next to the save, and outlives every single game. */
const Shelf = {
  get(k, or) { try { return JSON.parse(localStorage.getItem('reasonable-doubt-' + k)) ?? or; } catch (e) { return or; } },
  put(k, v) { try { localStorage.setItem('reasonable-doubt-' + k, JSON.stringify(v)); } catch (e) { /* then not */ } },
};

/* Lines that have been read before, in any game. Those can be skipped */
const Read = {
  all: null, fresh: false,
  key(who, text) { let h = 5381; for (const c of who + '|' + text) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); },
  load() { const s = Shelf.get('read', ''); this.all = new Set(typeof s === 'string' ? s.split(',').filter(Boolean) : []); addEventListener('pagehide', () => this.put()); },
  /* true if it isn't new */
  mark(who, text) { const k = this.key(who, text), old = this.all.has(k); if (!old) { this.all.add(k); this.fresh = true; } return old; },
  put() { if (this.fresh) { this.fresh = false; Shelf.put('read', [...this.all].join(',')); } },
};

/* What has been said since the game was opened, to scroll back through */
const Log = {
  lines: [], last: '',
  add(kind, name, text) {
    const at = G.scene === 'title' ? '' : `${Case().title}, ${partOf(G)}`, was = this.lines[this.lines.length - 1];
    if (was && was.text === text && was.name === name) return; if (at !== this.last) { this.last = at; if (at) this.lines.push({ kind: 'at', name: '', text: at }); }
    this.lines.push({ kind, name, text }); if (this.lines.length > 600) this.lines.splice(0, 100);
  },
  open() {
    if ($('#panel')) return Settings.shut(); Sound.paper(); if (Trial.hold) Trial.hold(true);
    const p = el('div', 'sheet', `<div class="rulebook logbook"><button class="shut">Close</button>${G.scene !== 'title' && Case() ? `<details><summary>The case in short</summary>${Desk.brief(true)}</details>` : ''}<h2>What was said</h2><div class="said-list" tabindex="0">${this.lines.map(l => l.kind === 'at' ? `<h3>${esc(l.text)}</h3>` : `<p class="${l.kind}">${l.name ? `<b>${esc(l.name)}</b>` : ''}${esc(l.text)}</p>`).join('') || '<p>Nothing yet.</p>'}</div></div>`); p.id = 'panel';
    $('#stage').append(p); const list = $('.said-list', p); list.scrollTop = list.scrollHeight; list.focus({ preventScroll: true });
    p.onclick = e => { e.stopPropagation(); if (e.target === p || e.target.closest('.shut')) { Sound.click(); Settings.shut(); } };
  },
};

/* The casebook: notes, evenings, debates and stamps, from every game that was ever played in here. It counts. It never says what was right. */
const Book = {
  has: null,
  load() { this.has = new Set([].concat(Shelf.get('book', [])).filter(k => typeof k === 'string')); },
  /* everything worth remembering that is in the present game */
  keep() {
    const n = this.has.size, add = k => this.has.add(k); G.notes.forEach(k => add(`note${G.day}:${k}`));
    Object.keys(G.flags).forEach(f => { if (/^(guilty|notguilty|pending)\d+$/.test(f) || /^(seen|agreed|end)_/.test(f) || /_heart$/.test(f)) add(f); });
    Object.keys(G.broke).forEach(k => add(`truth${G.day}:${k}`)); if (this.has.size !== n) Shelf.put('book', [...this.has]);
  },
  /* the bottom drawer: open for everybody who has reached an ending, in any game */
  drawer() { return [...this.has].some(k => k.startsWith('end_')); },
  /* and Part Two, or for somebody who has asked for it */
  second() { return this.drawer() || !!Settings.told.part2; },
  add(k) { if (this.has.has(k)) return; this.has.add(k); Shelf.put('book', [...this.has]); },
  tale(i) {
    const c = CASES[i], d = i + 1, yes = k => this.has.has(k), notes = Object.keys(c.notes), found = notes.filter(n => yes(`note${d}:${n}`)), truth = c.witnesses.filter(w => yes(`truth${d}:${w.id}`)), stamps = Object.keys(VERDICTS).filter(v => yes(v + d));
    const got = found.length + truth.length + stamps.length + (yes('agreed_' + d) ? 1 : 0) + (yes('order' + d) ? 1 : 0) + Object.keys(c.endings || {}).filter(yes).length, all = notes.length + c.witnesses.length + 3 + (c.debate ? 1 : 0) + (c.recon ? 1 : 0) + Object.keys(c.endings || {}).length; return { c, d, yes, notes, found, truth, stamps, got, all };
  },
  week() { const all = Object.entries(MEETS).map(([k, m]) => ({ k, keys: [...m.meets.map((_, i) => `seen_${k}_${i + 1}`), ...(m.or ? m.or.meets.map((_, i) => `seen_${k}_or_${i + 1}`) : [])] })); return all.map(x => ({ ...x, got: x.keys.filter(k => this.has.has(k)).length })); },
  total() { const w = this.week(), t = CASES.map((c, i) => c.bonus || c.part === 2 ? null : this.tale(i)).filter(Boolean), got = t.reduce((n, x) => n + x.got, 0) + w.reduce((n, x) => n + x.got, 0), all = t.reduce((n, x) => n + x.all, 0) + w.reduce((n, x) => n + x.keys.length, 0); return Math.floor(got / all * 100); },
  html() {
    const bar = (a, b) => `<i class="bar2"><i style="width:${b ? a / b * 100 : 0}%"></i></i><small>${a} of ${b}</small>`, open = t => t.got > 0;
    const page = t => { const { c, d, yes, notes, found, truth, stamps } = t; if ((c.bonus || c.part === 2) && !this.second()) return ''; const no = c.part === 2 ? `Part Two, ${d - PART2 + 1}` : d; if (!open(t)) return `<section class="closed"><h3>${no}. ${c.title}</h3><p class="fine2">Not opened yet.</p></section>`;
      return `<section><h3>${no}. ${c.title}</h3><div class="sofar">${bar(t.got, t.all)}</div><p class="stampsrow">${Object.entries(VERDICTS).map(([v, x]) => `<span class="${stamps.includes(v) ? 'on' : ''}">${stamps.includes(v) ? x.t : '?'}</span>`).join('')}</p>${c.endings ? `<ul class="ways2">${Object.entries(c.endings).map(([k, e]) => yes(k) ? `<li><b>${e.t}</b> ${e.x}</li>` : '<li class="no">Another way out</li>').join('')}</ul>` : ''}
        <details><summary>Notes, ${found.length} of ${notes.length}</summary><ul>${notes.map(n => yes(`note${d}:${n}`) ? `<li><b>${c.notes[n].t}</b> ${c.notes[n].x}</li>` : '<li class="no">?</li>').join('')}</ul></details>
        <details><summary>In court, ${truth.length + (yes('agreed_' + d) ? 1 : 0) + (yes('order' + d) ? 1 : 0)} of ${c.witnesses.length + (c.debate ? 1 : 0) + (c.recon ? 1 : 0)}</summary><ul>${c.witnesses.map(w => yes(`truth${d}:${w.id}`) ? `<li>${esc((w.id === 'me' ? 'You' : CAST[w.id].name.split(',')[0]))} told the truth.</li>` : '<li class="no">?</li>').join('')}${c.debate ? yes('agreed_' + d) ? '<li>The debate was settled.</li>' : '<li class="no">?</li>' : ''}${c.recon ? yes('order' + d) ? '<li>The night was put in order.</li>' : '<li class="no">?</li>' : ''}</ul></details></section>`; };
    const week = this.week();
    return `<h2>Casebook</h2><p class="fine2">Everything that you have found out, in every game. It counts what is there. It doesn't know what was right.</p><p class="whole">${this.total()}%</p>${CASES.map((_, i) => page(this.tale(i))).join('')}
      <section><h3>The days between</h3><ul class="people">${week.map(x => `<li class="${x.got ? '' : 'no'}"><span>${x.got ? esc(MEETS[x.k].name || CAST[x.k].name) : '?'}</span>${bar(x.got, x.keys.length)}</li>`).join('')}</ul></section>`;
  },
};
