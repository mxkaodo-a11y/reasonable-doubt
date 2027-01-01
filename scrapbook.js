/* ---------- the pages: who is on them, and what else is glued in ---------- */
const TICKET = '<div class="scrap ticket" style="left:60%;top:5%;--r:5deg"><b>Line 4</b><span>Harbor to court</span><small>Punched</small></div>';
const PAGES = [
  ['hinata', 'akihito', '<div class="scrap slip" style="left:59%;top:9%;--r:3deg"><b>Coffee</b><p>Me: milk<br>Akihito: silence<br>Judge: <s>sugar</s></p></div><i class="ring" style="left:75%;top:20%"></i>'],
  ['syuri', 'kei', '<div class="scrap cloth" style="left:62%;top:8%;--r:-4deg"><i>S</i></div><div class="scrap slip" style="left:5%;top:72%;--r:-3deg"><b>Ward</b><p>Beds: 12<br>Patients: 11<br>Doors: 1</p></div>'],
  ['sayaka', 'takahashi', '<div class="scrap slip" style="left:59%;top:7%;--r:4deg"><b>Jam buns</b><p>Butter. Jam.<br>More butter.<br>Start at four.</p></div><i class="jam" style="left:87%;top:22%"></i><div class="scrap tag" style="left:5%;top:76%;--r:-6deg"><b>Room 4</b><span>Urgent. I ran.</span></div>'],
  ['mizuki', 'nozomi', '<div class="scrap strip" style="left:60%;top:13%;--r:-2deg">n<i>e</i>v<i>e</i>r b<i>e</i>tt<i>e</i>r</div><div class="scrap slip" style="left:5%;top:72%;--r:2deg"><b>Meeting</b><p>Two o\'clock.<br>Door closed.</p></div>'],
  ['chiyo', 'gate', '<div class="scrap slip" style="left:59%;top:8%;--r:3deg"><b>Canteen</b><p>Cups: 200<br>Good cups: 1</p></div><i class="ring" style="left:76%;top:18%"></i><div class="scrap slip" style="left:5%;top:72%;--r:-2deg"><b>The gate</b><p>In: 07:00<br>Out: 17:00<br>Still here: 0</p></div>'],
  ['saal', 'orr', `<svg class="scrap knot" style="left:60%;top:5%;--r:4deg" viewBox="0 0 120 90" aria-hidden="true"><path d="M4 30c30 0 40 34 62 34s24-36 4-36-20 38 6 38 26-26 40-30M4 62c24 0 30-8 40-18" fill="none" stroke="#a97f45" stroke-width="8" stroke-linecap="round"/><path d="M4 30c30 0 40 34 62 34s24-36 4-36-20 38 6 38 26-26 40-30M4 62c24 0 30-8 40-18" fill="none" stroke="#6f4f26" stroke-width="8" stroke-dasharray="1.5 6"/></svg><div class="scrap slip" style="left:5%;top:72%;--r:-3deg"><b>Tides</b><p>High 03:12<br>High 15:40<br>Ship 31: late</p></div>`],
  ['ada', 'ida', '<div class="scrap slip" style="left:59%;top:10%;--r:-3deg"><b>Registry</b><p>Lund, Ada Ida<br>Persons: 1</p></div><i class="dye" style="left:6%;top:70%;--d:#3f7a5a"></i><i class="dye" style="left:22%;top:78%;--d:#a13c4f"></i>'],
  ['toma', 'fumi', '<div class="scrap slip" style="left:59%;top:8%;--r:4deg"><b>Library</b><p>Allowed: 3<br>Borrowed: 4<br>Late: a little</p></div><div class="scrap strip" style="left:4%;top:74%;--r:-4deg">shh</div>'],
  ['haas', '', '<i class="mint" style="left:62%;top:14%"></i><i class="mint" style="left:76%;top:24%;rotate:40deg"></i><div class="spare"><span>Room for one more.<br>You?</span></div>'],
];
const photoOf = (id, n) => { const p = PEOPLE[id]; return `<button class="photo p${n}" data-who="${id}" style="--c1:${p.ink[0]};--c2:${p.ink[1]}"><span class="pic"><img src="img/cast/${id}-${p.faces[0][0]}.webp" alt="" width="600" height="600"></span><b class="${p.name.length > 12 ? 'long' : ''}">${p.name}</b></button><p class="pencil n${n}">${esc(p.note)}</p>`; };
const sheet = ([a, b, scraps], n) => `<div class="leafpage"><div class="in">${scraps.replace(/<div class="scrap ticket".*?<\/div>/, '')}${photoOf(a, 1)}${b ? photoOf(b, 2) : ''}</div></div>`;
const title = `<div class="leafpage"><div class="in first"><h2>Persons of Varn</h2><p class="pencil big">Things that I kept.</p><p>Tap a photograph to read what I know about them. The black bars were the court's idea. Most of them come off if you tap them.</p>${TICKET}<p class="pencil low">If lost, please don't return to the court.</p></div></div>`;
const cover = '<div class="leafpage cover"><div class="in"><span class="label"><b>Scrapbook</b><i>Examiner, room 4</i></span><em>Not a court document</em></div></div>';
const faces = [cover, title, ...PAGES.map(sheet), '<div class="leafpage cover"><div class="in"></div></div>'];

/* five sheets of card, each with two sides. A page is turned by turning the sheet */
const book = $('#book'), LAST = PAGES.length; book.innerHTML = Array.from({ length: faces.length / 2 }, (_, i) => `<div class="leaf" data-i="${i}"><div class="side">${faces[i * 2]}</div><div class="side back">${faces[i * 2 + 1]}</div></div>`).join('');
const leaves = $$('.leaf', book), sides = $$('.side', book), MAX = leaves.length - 1; let at = 0, narrow = false, page = 0;
/* a phone looks at one half of the open book: page 1 is on the left, page 2 on the right */
const lay = () => {
  leaves.forEach((l, i) => { const gone = i < at; l.style.transform = `rotateY(${gone ? -180 : 0}deg) translateZ(${(gone ? at - i - 9 : at - i + 8) * 1.2}px)`; });
  book.style.transform = `translateX(${narrow ? (page % 2 ? 25 : -25) : at ? 0 : -25}%)`; sides.forEach((s, n) => { s.inert = narrow ? n !== page : n % 2 ? n >> 1 !== at - 1 : n >> 1 !== at; }); label();
};
const label = () => { const n = narrow ? page : at, end = narrow ? sides.length - 2 : MAX; $('#back').disabled = n <= 0; $('#on').disabled = n >= end; $('#where').textContent = n <= 0 ? 'Closed' : narrow ? `Page ${n} of ${end}` : `Pages ${n * 2 - 1} and ${n * 2} of ${LAST + 1}`; };
const turn = d => { if (narrow) { page = Math.max(0, Math.min(sides.length - 2, page + d)); at = Math.ceil(page / 2); } else at = Math.max(0, Math.min(MAX, at + d)); lay(); };
const mode = () => { const was = narrow; narrow = innerWidth < 861; document.body.classList.toggle('narrow', narrow); if (narrow && !was) page = at ? at * 2 - 1 : 0; lay(); };
const open = id => { page = PAGES.findIndex(p => p.includes(id)) + 2; at = Math.ceil(page / 2); lay(); };
let finger = null, wiped = false; book.addEventListener('pointerdown', e => { wiped = false; finger = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY]; });
book.addEventListener('pointermove', e => { if (!finger || wiped) return; const x = e.clientX - finger[0], y = e.clientY - finger[1]; if (Math.abs(x) > 28 && Math.abs(x) > Math.abs(y) * 1.3) { wiped = true; turn(x < 0 ? 1 : -1); } });
$('#back').onclick = () => turn(-1); $('#on').onclick = () => turn(1); addEventListener('resize', mode);
/* the edge of a page turns it, and so does the cover */
book.addEventListener('click', e => { if (wiped) { wiped = false; return; } const ph = e.target.closest('.photo'); if (ph) return show(ph.dataset.who, ph); if (narrow) return page ? 0 : turn(1); const r = book.getBoundingClientRect(); if (at === 0) turn(1); else if (e.clientX > r.left + r.width * .5) turn(1); else turn(-1); });
mode(); book.classList.add('still'); requestAnimationFrame(() => requestAnimationFrame(() => book.classList.remove('still')));

/* ---------- one person: a portrait, an identity card, and everything else ---------- */
const file = $('#file'), order = PAGES.flatMap(p => p.slice(0, 2)).filter(Boolean); let who = '';
const number = id => { let n = 7; for (const c of id) n = (n * 31 + c.charCodeAt(0)) % 99991; return n; }, lines = id => { let n = number(id), s = ''; for (let i = 0, x = 0; x < 180; i++) { const w = 1 + n % 4, g = 1 + (n >> 3) % 4; s += `<rect x="${x}" width="${w}" height="30"/>`; x += w + g; n = (n * 1103 + 12345) % 99991; } return `<svg viewBox="0 0 180 30" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`; };
const draw = id => {
  const p = PEOPLE[id], plain = p.card || p.name, kind = id === 'haas' || id === 'toma' ? 'Withdrawn' : id === 'gate' ? 'No entry' : 'Valid';
  file.style.cssText = `--c1:${p.ink[0]};--c2:${p.ink[1]}`; file.innerHTML = `<div class="top"><button class="prev" aria-label="The one before"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="4"/></svg></button><button class="next" aria-label="The next one"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" fill="none" stroke="currentColor" stroke-width="4"/></svg></button><button class="shut">Put it back</button></div>
  <div class="spread">
    <section class="left">
      <div class="portrait"><img id="big" src="img/cast/${id}-${p.faces[0][0]}.webp" alt="${p.name}" width="600" height="600"><h2 id="name" class="${p.name.length > 9 ? 'long' : ''}">${p.name}</h2></div>
      ${p.faces.length > 1 ? `<div class="moods" style="--n:${p.faces.length}" role="group" aria-label="Other photographs">${p.faces.map(([f, t], i) => `<button data-face="${f}" aria-pressed="${!i}"><span><img src="img/cast/${id}-${f}.webp" alt="" width="600" height="600"></span>${esc(t)}</button>`).join('')}</div>` : `<p class="only">${esc(p.faces[0][1])}</p>`}
      ${p.voices.length ? `<div class="says">${p.voices.map(([v, t]) => `<button data-voice="${v}"><i></i>${esc(t)}</button>`).join('')}</div>` : ''}
    </section>
    <section class="right">
      <div class="pocket"><button class="id" aria-label="Identity card. Turn it over" aria-pressed="false"><span class="flip">
        <span class="idf"><span class="head"><b>City of Varn</b><i>Registry of persons</i></span><span class="shot"><img src="img/photo/${id}.png" alt=""></span>
          <span class="rows"><span><i>Name</i>${esc(plain)}</span><span><i>Occupation</i>${esc(id === 'gate' ? 'Gatekeeper' : p.role.replace(/^(The|A) /, '').split('.')[0].replace(/^./, c => c.toUpperCase()))}</span><span class="two"><span><i>Age</i>${esc(p.age)}</span><span><i>Number</i>${p.no}</span></span><span><i>Marks</i>${esc(p.marks.split('. ')[0])}</span></span>
          <span class="sign">${esc(p.name === 'The gatekeeper' || p.name === 'The canteen lady' ? 'x' : p.name)}</span><span class="stampmark ${kind === 'Valid' ? '' : 'bad'}">${kind}</span></span>
        <span class="idb"><span class="strip"></span><span class="rules"><b>Carry this card.</b> Without it, you aren't there. If it says something about you that isn't true, apply in writing. Until then it is true.</span><span class="coal"><i>Coal</i>${[1, 2, 3, 4, 5, 6].map(n => `<u class="${n <= number(id) % 6 ? 'used' : ''}"></u>`).join('')}</span><span class="code">${lines(id)}</span><em>A closed file is a kindness</em></span>
      </span></button><div class="sleeve"><span>${esc(p.home)}</span></div></div>
      <div class="typedpage"><p class="meta">${esc(p.role)} · ${p.he}</p>${p.bio.map(b => `<p>${barred(b)}</p>`).join('')}<p class="pencil">${esc(p.note)}</p></div>
      <div class="cols"><div><h3>Likes</h3><ul>${p.likes.map(x => `<li>${barred(x)}</li>`).join('')}</ul></div><div><h3>Doesn't like</h3><ul>${p.hates.map(x => `<li>${barred(x)}</li>`).join('')}</ul></div><div><h3>In the pockets</h3><ul>${p.pocket.map(x => `<li>${barred(x)}</li>`).join('')}</ul></div></div>
      ${p.knows.length ? `<h3>Knows</h3><div class="knows">${p.knows.map(([k, t]) => `<div style="--k1:${PEOPLE[k].ink[0]}"><button data-go="${k}" aria-label="${PEOPLE[k].name}"><img src="img/cast/${k}-${PEOPLE[k].faces[0][0]}.webp" alt="" width="600" height="600"></button><p><b>${PEOPLE[k].name}</b>${barred(t)}</p></div>`).join('')}</div>` : ''}
    </section>
  </div>`;
  file.scrollTop = 0; who = id;
};
const swap = f => { if (document.startViewTransition) { const t = document.startViewTransition(f); t.ready.catch(() => { /* somebody is quicker than it */ }); return t; } f(); return null; };
const show = (id, from) => {
  Say.stop(); if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id); const pic = from && $('.pic', from); if (pic) pic.style.viewTransitionName = 'portrait';
  const t = swap(() => { if (pic) pic.style.viewTransitionName = ''; draw(id); if (!file.open) file.showModal(); document.documentElement.classList.add('held'); $('.portrait', file).style.viewTransitionName = 'portrait'; }); const over = () => { const p = $('.portrait', file); if (p) p.style.viewTransitionName = ''; }; if (t) t.finished.then(over, over); else over(); open(id);
};
const shut = () => { if (!file.open) return; Say.stop(); const back = $(`.photo[data-who=${who}]`); file.close(); document.documentElement.classList.remove('held'); history.replaceState(null, '', location.pathname); if (back) back.focus({ preventScroll: true }); };
file.addEventListener('cancel', e => { e.preventDefault(); shut(); }); const step = d => show(order[(order.indexOf(who) + d + order.length) % order.length]);
file.addEventListener('click', e => {
  const b = e.target.closest('button'); if (e.target === file) return shut(); if (!b) return;
  if (b.matches('.shut:not(.bar)')) shut(); else if (b.matches('.prev')) step(-1); else if (b.matches('.next')) step(1); else if (b.dataset.go) show(b.dataset.go);
  else if (b.matches('.id')) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  else if (b.dataset.face) { $('#big').src = `img/cast/${who}-${b.dataset.face}.webp`; $$('[data-face]', file).forEach(x => x.setAttribute('aria-pressed', String(x === b))); }
  else if (b.dataset.voice) { const on = b.classList.contains('talks'); Say.stop(); if (!on) { b.classList.add('talks'); Say.line(b.dataset.voice, () => b.classList.remove('talks')); } }
  else if (b.matches('.bar.shut')) { b.classList.add('no'); b.ariaLabel = 'Removed by the court. Only the game tells you this'; setTimeout(() => b.classList.remove('no'), 380); told(b); }
  else if (b.matches('.bar')) { b.classList.add('open'); b.setAttribute('aria-expanded', 'true'); b.removeAttribute('aria-label'); }
});
const told = b => { $$('.nope', file).forEach(x => x.remove()); const s = document.createElement('span'); s.className = 'nope'; s.setAttribute('role', 'status'); s.textContent = 'Not here. Play the game.'; b.after(s); setTimeout(() => s.remove(), 2600); };
addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || e.altKey || e.ctrlKey || e.metaKey) return; if (file.open) step(d); else turn(d); });
file.addEventListener('scroll', () => file.classList.toggle('down', file.scrollTop > 240), { passive: true });
const fromHash = () => { const id = location.hash.slice(1); if (Object.hasOwn(PEOPLE, id)) show(id); }; addEventListener('hashchange', fromHash);
/* the book opens by itself, once one has seen that it is a book */
if (location.hash) fromHash(); else setTimeout(() => { if (at === 0 && !file.open) turn(1); }, 850);
