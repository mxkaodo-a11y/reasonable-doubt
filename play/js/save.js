/* One save, in this browser only: written at the start of every part of a day.
   As a code it can be carried to another browser, or into the downloaded game. */
const Save = {
  key: 'reasonable-doubt',
  put() { try { localStorage.setItem(this.key, JSON.stringify(G)); } catch (e) { /* then not */ } Read.put(); Book.keep(); },
  get() { try { return this.clean(JSON.parse(localStorage.getItem(this.key))); } catch (e) { return null; } },
  code(g) { return 'VARN-' + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(g)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  read(text) {
    try {
      const t = String(text).replace(/\s+/g, ''), at = t.indexOf('VARN-'); if (at < 0) return null;
      const raw = atob(t.slice(at + 5).replace(/[^\w-].*$/, '').replace(/-/g, '+').replace(/_/g, '/'));
      return this.clean(JSON.parse(new TextDecoder().decode(Uint8Array.from(raw, c => c.charCodeAt(0)))));
    } catch (e) { return null; }
  },
  /* a save may come from an older version, or from somebody else: take only what fits */
  clean(g) {
    if (!g || typeof g !== 'object' || !CASES[g.day - 1] || !Object.hasOwn(PARTS, g.scene)) return null;
    const c = CASES[g.day - 1], n = fresh(), num = (v, max, or) => Number.isFinite(v) ? Math.max(0, Math.min(max, Math.round(v))) : or;
    const marks = o => Object.fromEntries(Object.keys(o && typeof o === 'object' ? o : {}).slice(0, 700).filter(k => o[k]).map(k => [k, 1]));
    n.day = +g.day; n.scene = g.scene; n.name = typeof g.name === 'string' ? g.name.slice(0, 22) : '';
    for (const k of ['flags', 'done', 'got', 'broke', 'heard', 'asked']) n[k] = marks(g[k]);
    if (g.dawn && g.dawn.day === n.day) n.dawn = { day: n.day, flags: marks(g.dawn.flags) };
    n.bonus = num(g.bonus, 6, 0); n.checks = num(g.checks, 9 + n.bonus, 8); n.thought = num(g.thought, 99, 0); n.free = num(g.free, 4, 4); n.standing = num(g.standing, 5, 5); n.held = num(g.held, 86400, 0); n.hasLog = !!g.hasLog;
    n.notes = [...new Set(Array.isArray(g.notes) ? g.notes : [])].filter(k => typeof k === 'string' && Object.hasOwn(c.notes, k));
    n.verdict = Object.hasOwn(VERDICTS, g.verdict) ? g.verdict : '';
    return n.scene === 'evening' && !n.verdict ? null : n;
  },
  /* the lower half of "Cases and saves" */
  html(old) {
    return `<h3>Take your game with you</h3><p>${old ? `This code is your game: ${CASES[old.day - 1].title}, ${PARTS[old.scene]}. Copy it, then paste it into this box wherever you want to play on.` : 'Paste a code from another browser, or from the downloaded game, to play on here.'}</p>
      <label for="code">${old ? 'Your code' : 'Code'}</label><textarea id="code" rows="4" spellcheck="false" autocomplete="off">${old ? this.code(old) : ''}</textarea><p class="said" role="status"></p>
      <div class="two">${old ? '<button class="copy">Copy my code</button><button class="clear">Empty the box</button>' : ''}<button class="load">Load this code</button></div>`;
  },
  bind(s, old, play) {
    const box = $('#code', s), said = t => { $('.said', s).textContent = t; };
    if (old) {
      $('.copy', s).onclick = async () => {
        Sound.click(); box.value = this.code(old); box.focus(); box.select();
        try { await navigator.clipboard.writeText(box.value); said('Copied.'); } catch (e) {
          let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { /* by hand, then */ }
          said(ok ? 'Copied.' : 'It is selected. Copy it with your keyboard, or by holding it.');
        }
      };
      $('.clear', s).onclick = () => { Sound.click(); box.value = ''; box.focus(); said(''); };
    }
    $('.load', s).onclick = () => { Sound.click(); const g = this.read(box.value); if (g) play(g); else said('I can\'t read that. The whole code is needed, from VARN to the end.'); };
  },
};

/* Three places to keep a game in. What is kept is the start of the part of the day that the player is in. */
const Slots = {
  get(i) { const s = Shelf.get('slot' + i, null), g = s && Save.clean(s.g); return g ? { g, at: s.at } : null; },
  row(i, can) {
    const s = this.get(i), at = s && new Date(s.at), when_ = s && Number.isFinite(s.at) ? `${at.getDate()} ${at.toLocaleString('en-US', { month: 'long' })}, ${String(at.getHours()).padStart(2, '0')}:${String(at.getMinutes()).padStart(2, '0')}` : '';
    return `<li data-slot="${i}"><p>${s ? `<b>${CASES[s.g.day - 1].title}, ${PARTS[s.g.scene]}</b><br>${esc(s.g.name || 'No name yet')}<small>${when_}</small>` : '<b>Empty</b>'}</p>${can ? `<button class="into">${s ? 'Save over' : 'Save here'}</button>` : ''}${s ? '<button class="from">Load</button>' : ''}</li>`;
  },
  html(head = true) { const can = !!Save.get(); return `${head ? '<h3>Saved games</h3>' : ''}<ol class="slots3">${[1, 2, 3].map(i => this.row(i, can)).join('')}</ol>`; },
  /* true if the click was meant for one of the three. Replacing something asks once more */
  click(e, root) {
    const li = e.target.closest('[data-slot]'), b = e.target.closest('button'); if (!li || !b || !li.closest('.slots3')) return false; const i = li.dataset.slot; Sound.click();
    if (b.classList.contains('into')) {
      if (this.get(i) && !b.classList.contains('sure')) { $$('.sure', root).forEach(x => { x.classList.remove('sure'); x.textContent = 'Save over'; }); b.classList.add('sure'); b.textContent = 'Really?'; return true; }
      Shelf.put('slot' + i, { at: Date.now(), g: Save.get() }); $('.slots3', root).outerHTML = this.html(false); Sound.thud(); toast('Saved.');
    } else { const s = this.get(i); if (s) { if (this.onplay) this.onplay(s.g); else { try { localStorage.setItem(Save.key, JSON.stringify(s.g)); } catch (err) { /* then not */ } Settings.leaving = true; location.reload(); } } }
    return true;
  },
  onplay: null,
};
