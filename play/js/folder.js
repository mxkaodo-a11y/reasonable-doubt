/* The file, opened: every paper and every note. In court an objection comes from here, and so does
   "both true", which needs two of them: what disagrees, and why it doesn't. */
const Folder = {
  title: k => isDoc(k) ? Case().docs[k].name : Case().notes[k].t,
  page(k) { return isDoc(k) ? paper(k) : el('div', 'notecard', `<small>Note, ${Case().notes[k].from}</small><b>${Case().notes[k].t}</b><p>${Case().notes[k].x}</p>${this.use(k)}`); },
  /* whom a note is good for, for everybody who wants to know */
  use(k) { const w = Level().tray ? Hint.goodFor(k) : ''; return w ? `<p class="use">Worth showing to ${w}.</p>` : ''; },
  /* gives back nothing, one key (object), or two (both) */
  /* `few`: only these, unless somebody asks for the rest. `start`: these two are in place already */
  open({ tab = 'docs', object = false, show: belongs = false, both = '', slam = 'It belongs to this', few = null, start = [] } = {}) {
    $$('.found').forEach(n => n.remove());
    return new Promise(done => {
      const keys = [...Object.keys(Case().docs).filter(d => d !== Case().late || G.hasLog), ...G.notes];
      if (few && !few.length) few = null; const slots = [start[0] || null, start[1] || null], blank = ['a paper that disagrees', 'the reason why']; let now = null, slot = slots[0] ? 1 : 0;
      const s = el('div', 'sheet folder' + (both ? ' both' : ''), `<div class="file" data-name="${esc(Case().accused)}"><button class="shut">${object || belongs || both ? 'Back' : 'Close'}</button>
        ${both ? `<p class="claim"><q>${esc(both)}</q> and <button data-slot="0"></button> are both true, because of <button data-slot="1"></button></p>` : ''}
        <div class="list">${keys.map(k => `<button data-k="${k}" class="${isDoc(k) ? 'doc' : 'note'}"${few && !few.includes(k) ? ' hidden' : ''}><b>${this.title(k)}</b><small>${isDoc(k) ? 'Paper' : 'Note, ' + Case().notes[k].from}</small></button>`).join('')}${few ? '<button class="every">Show the whole file</button>' : ''}${G.notes.length || few ? '' : '<p class="none">No notes. Useful checks end up here.</p>'}</div>
        <div class="view"></div>${object ? '<button class="slam">Object with this</button>' : belongs ? `<button class="slam calm">${slam}</button>` : both ? '<button class="slam calm">Both are true</button>' : ''}</div>`);
      const show = k => {
        now = k; $$('.list button', s).forEach(b => b.classList.toggle('on', b.dataset.k === k));
        $('.view', s).replaceChildren(this.page(k)); $('.view', s).scrollTop = 0;
      };
      const mark = () => {
        if (!both) return;
        $$('[data-slot]', s).forEach((b, i) => { b.textContent = slots[i] ? this.title(slots[i]) : blank[i]; b.classList.toggle('full', !!slots[i]); b.classList.toggle('on', i === slot); });
        $('.slam', s).disabled = !(slots[0] && slots[1]);
      };
      const put = k => {
        if (slots[1 - slot] === k) slots[1 - slot] = null;
        const first = !slots[slot]; slots[slot] = k; if (first && !slots[1 - slot]) slot = 1 - slot; mark();
      };
      const end = v => { s.remove(); removeEventListener('keydown', esc_); done(v); };
      const esc_ = e => { if (e.key === 'Escape') { e.stopImmediatePropagation(); end(null); } };
      addEventListener('keydown', esc_, true);
      s.onclick = e => {
        const b = e.target.closest('[data-k]'), q = e.target.closest('[data-slot]');
        if (b) { Sound.paper(); show(b.dataset.k); if (both) put(now); }
        else if (q) { Sound.click(); slot = +q.dataset.slot; if (slots[slot]) show(slots[slot]); mark(); }
        else if (e.target.closest('.every')) { Sound.paper(); $$('.list [hidden]', s).forEach(x => { x.hidden = false; }); e.target.closest('.every').remove(); }
        else if (e.target.closest('.slam')) end(both ? slots : now);
        else if (e.target === s || e.target.closest('.shut')) { Sound.click(); end(null); }
      };
      $('#world').append(s); Sound.paper(); mark();
      show(slots[0] || (few ? few[0] : tab === 'notes' && G.notes.length ? G.notes[G.notes.length - 1] : 'A'));
    });
  },
};
