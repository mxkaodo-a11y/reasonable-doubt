city($('#city'));
/* the button is the download. What to do with it is said afterwards */
const NEXT = { windows: ['Windows', 'Open the file when it is there, and the game starts. If Windows asks, click "More info", and then "Run anyway".'], mac: ['Mac', 'Open the file when it is there, and drag the game into your Applications.'], android: ['Android', 'Open the file when it is there, and tap "Install".'] }[DEVICE];
const begun = () => { const n = $('#begun'); $('p', n).textContent = NEXT[1]; $('a', n).href = 'download.html#' + DEVICE; n.hidden = false; n.animate([{ opacity: 0, transform: 'translate(-50%, 24px)' }, { opacity: 1, transform: 'translate(-50%, 0)' }], { duration: 260, easing: 'cubic-bezier(.23, 1, .32, 1)' }); };
$('#begun button').onclick = () => { $('#begun').hidden = true; };
if (MINE) { $('#get').href = MINE; $('#get span').textContent = ` for ${NEXT[0]}`; $('#get').addEventListener('click', begun); }

/* ---------- the hand of cards ---------- */
{
  const hero = $('#hero'), hand = $('#hand'), folder = $('#folder'), WHO = [['sayaka', 'grin'], ['kei', 'stern'], ['akihito', 'neutral'], ['hinata', 'smile'], ['syuri', 'neutral'], ['takahashi', 'worried'], ['mizuki', 'neutral']];
  hand.insertAdjacentHTML('beforeend', WHO.map(([id, face], i) => { const p = PEOPLE[id]; return `<div class="card" data-i="${i}" style="--c1:${p.ink[0]};--c2:${p.ink[1]}"><div class="tilt"><div class="turn">
    <button class="front" aria-label="${p.name}, ${esc(p.role)}. Turn the card over"><img src="img/cast/${id}-${face}.webp" alt="" width="600" height="600"><b class="${p.name.length > 7 ? 'long' : ''}">${p.name}</b><small>${esc(p.role.replace('The ', '').split(/[,.]/)[0])}</small><i class="glare"></i></button>
    <div class="rear" inert><div class="seal"><span><i>e</i></span></div><div class="peek"><img src="img/cast/${id}-${p.faces[id === 'sayaka' ? 2 : 1][0]}.webp" alt="" width="600" height="600" loading="lazy"><h3>${p.name}</h3></div><p class="who">${esc(p.role)}, ${p.age}</p><blockquote>“${esc(p.quote)}”</blockquote><p class="bio">${esc(p.bio[0])}</p><div class="row"><button class="hear">Hear it</button><a href="scrapbook.html#${id}">In the scrapbook</a></div></div>
  </div></div></div>`; }).join(''));
  const cards = $$('.card', hand); const small = () => innerWidth < 861, rows = () => innerWidth < 600, scale = () => rows() ? innerWidth * .345 / cards[0].offsetWidth : small() ? .76 : Math.max(.7, Math.min(.92, innerHeight / 1130)), rest = () => -1; let up = -1, picked = -1, dealt = false, running = [];
  const place = () => {
    const w = hand.clientWidth, cw = cards[0].offsetWidth, ch = cards[0].offsetHeight, few = rows(), k = scale(), gap = Math.min(cw * k * .84, (w - cw * k * 1.12) / 6), hr = (hand.style.setProperty('--k', k), hand.getBoundingClientRect()), box = hero.getBoundingClientRect();
    cards.forEach((c, i) => {
      const front = few && i % 2 === 0, d = few ? (front ? i / 2 - 1.5 : (i - 3) / 2) : i - 3; let x = d * (few ? w * (front ? .235 : .3) : gap), y = d * d * (few ? 6 : 7) + ch * (k - 1) / 2 + (few ? (front ? ch * k * .55 : 6) : 18), r = d * (few ? 5.5 : 4.6), s = k, z = front ? i + 10 : i;
      if (picked === i) { const mid = Math.max(box.top + ch / 2 + 8, Math.min(innerHeight / 2, box.bottom - ch / 2 - 8)); x = 0; y = mid - hr.top - ch / 2; r = 0; s = 1; z = 50; }
      else if (picked >= 0) { y += ch * .2; }
      else if (up === i) { y -= few ? 34 : 64; r *= .25; s = k * (few ? 1.25 : 1.1); z = 20; }
      else if (up >= 0) x += Math.sign(i - up) * (few ? 5 : gap * .3 / Math.abs(i - up));
      c.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`; c.style.zIndex = z; c.classList.toggle('up', up === i || picked === i); c.classList.toggle('picked', picked === i);
      $('.rear', c).inert = picked !== i; $('.front', c).tabIndex = picked < 0 ? 0 : -1;
    });
    hero.classList.toggle('open', picked >= 0);
  };
  const settle = () => { running.forEach(a => a.cancel()); running = []; folder.style.visibility = 'hidden'; if (!dealt) { dealt = true; cards.forEach(c => c.classList.add('seen')); } };
  const pick = i => { settle(); Say.stop(); picked = i; up = i < 0 ? rest() : -1; place(); if (i >= 0) { const c = cards[i]; setTimeout(() => picked === i && $('.hear', c).focus({ preventScroll: true }), 420); } };
  const close = () => { if (picked < 0) return; const c = cards[picked]; pick(-1); $('.front', c).focus({ preventScroll: true, focusVisible: false }); };
  hand.addEventListener('click', e => {
    const c = e.target.closest('.card'); if (!c) return picked >= 0 && close(); const i = +c.dataset.i; if (slid) return;
    if (e.target.closest('.hear')) { const b = $('.hear', c), id = WHO[i][0]; if (b.classList.contains('talks')) return Say.stop(); b.classList.add('talks'); Say.line(PEOPLE[id].line, () => b.classList.remove('talks')); return; }
    if (e.target.closest('a')) return; if (picked === i) return e.target.closest('.rear') ? 0 : close(); pick(i);
  });
  $('#scrim').onclick = close; addEventListener('keydown', e => { if (e.key === 'Escape') close(); if (picked >= 0 && /^Arrow(Left|Right)$/.test(e.key)) pick((picked + (e.key === 'ArrowRight' ? 1 : 6)) % 7); });
  addEventListener('resize', place); let from = 0; addEventListener('scroll', () => { if (picked < 0) from = scrollY; else if (Math.abs(scrollY - from) > 140) close(); }, { passive: true });

  /* a mouse lifts a card. A finger slides over the hand, and the card under it comes up */
  let slid = false, down = null;
  const under = (x, y) => { const far = cards.map(c => { const r = c.getBoundingClientRect(); return Math.hypot(r.x + r.width / 2 - x, (r.y + r.height * .3 - y) * (rows() ? 1 : 0)); }); return far.indexOf(Math.min(...far)); };
  const lift = i => { if (i !== up && picked < 0) { up = i; place(); } };
  if (fine) { cards.forEach((c, i) => { c.addEventListener('pointerenter', () => dealt && lift(i)); }); hand.addEventListener('pointerleave', () => lift(-1)); }
  hand.addEventListener('focusin', e => { const c = e.target.closest('.front:focus-visible')?.closest('.card'); if (c) lift(+c.dataset.i); });
  hand.addEventListener('pointerdown', e => { slid = false; if (e.pointerType !== 'mouse') down = e.clientX; });
  hand.addEventListener('pointermove', e => { if (down === null || picked >= 0) return; if (Math.abs(e.clientX - down) > 10) slid = true; if (slid) lift(under(e.clientX, e.clientY)); });
  const letGo = () => { down = null; }; hand.addEventListener('pointerup', letGo); hand.addEventListener('pointercancel', letGo);

  /* the card that is up leans toward the mouse, like something with weight */
  if (fine) {
    let to = [0, 0], at = [0, 0], who = null, going = false;
    const step = () => { at = at.map((a, i) => a + (to[i] - a) * .16); if (who) { $('.tilt', who).style.transform = `perspective(1100px) rotateX(${-at[1] * 15}deg) rotateY(${at[0] * 17}deg)`; $('.glare', who).style.transform = `translate(${at[0] * 60}%, ${at[1] * 60}%)`; } if (Math.abs(to[0] - at[0]) + Math.abs(to[1] - at[1]) > .002) requestAnimationFrame(step); else going = false; };
    const go = () => { if (!going) { going = true; requestAnimationFrame(step); } };
    hand.addEventListener('pointermove', e => { const i = picked >= 0 ? picked : up, c = cards[i]; if (!c) { to = [0, 0]; return go(); } if (who && who !== c) { $('.tilt', who).style.transform = ''; at = [0, 0]; } who = c; const r = c.getBoundingClientRect(); to = [(e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5].map(v => Math.max(-.6, Math.min(.6, v)) * (picked >= 0 ? .45 : 1)); go(); });
    hand.addEventListener('pointerleave', () => { to = [0, 0]; go(); });
  }

  /* how it begins: a file lands on the desk, opens, and deals them out. Not again for somebody who only comes back from the next page */
  place(); const how = performance.getEntriesByType('navigation')[0]?.type, before = how === 'back_forward' || (how !== 'reload' && document.referrer.startsWith(location.origin + '/'));
  if (before) settle();
  else {
    const OUT = 'cubic-bezier(.23, 1, .32, 1)', DRAWER = 'cubic-bezier(.32, .72, 0, 1)', go = (el, frames, o) => { const a = el.animate(frames, { fill: 'backwards', easing: OUT, ...o }); running.push(a); return a; }, [one, two] = $$('h1 span');
    folder.style.visibility = 'visible';
    go(folder, [{ transform: 'translateY(-70vh) rotate(-16deg) scale(1.5)' }, { transform: 'translateY(0) rotate(-4deg) scale(1)' }], { duration: 430, easing: DRAWER });
    go(one, [{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 260, delay: 330 }); go(two, [{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 260, delay: 480 });
    go($('.hero .go'), [{ opacity: 0 }, { opacity: 1 }], { duration: 350, delay: 620 });
    go($('s', folder), [{ transform: 'rotateY(0)' }, { transform: 'rotateY(-168deg)' }], { duration: 460, delay: 430, easing: 'cubic-bezier(.77, 0, .175, 1)', fill: 'both' }); go($('u', folder), [{ opacity: 1 }, { opacity: 0 }], { duration: 120, delay: 540, fill: 'both' });
    /* the one in the middle first, then outward, and always a little quicker */
    const order = [3, 2, 4, 1, 5, 0, 6], wait = [660, 750, 825, 890, 945, 990, 1030], k = scale(); let last;
    cards.forEach((c, i) => { const n = order.indexOf(i), end = c.style.transform; go(c, [{ transform: `translate(0px, ${-c.offsetHeight * .1}px) rotate(${(i - 3) * 2 - 4}deg) scale(${k * .78})`, opacity: 0 }, { opacity: 1, offset: .06 }, { transform: end, opacity: 1 }], { duration: 720, delay: wait[n], easing: DRAWER }); last = go($('.turn', c), [{ transform: 'rotateY(180deg)' }, { transform: 'rotateY(0deg)' }], { duration: 620, delay: wait[n] + 60, easing: 'cubic-bezier(.77, 0, .175, 1)' }); });
    go(folder, [{ transform: 'translateY(0) rotate(-4deg)' }, { transform: 'translateY(130%) rotate(-9deg)' }], { duration: 480, delay: 1000, composite: 'replace', fill: 'forwards', easing: DRAWER });
    Promise.all(running.map(a => a.finished)).then(settle).catch(() => { /* somebody was quicker */ });
  }
}

/* ---------- the last bun: two small lies, three papers ---------- */
{
  const stand = $('#stand'), face = $('#face'), heard = $('#heard'), hint = $('#hint'), slash = $('#slash');
  const LINES = [['desk', 'I have been ', 'at my desk since eight', '.'], ['bun', 'I saw ', 'nobody near the buns', '.'], ['jam', 'I don\'t even ', 'like jam', '.']];
  const PAPERS = [['ticket', 'Tram ticket', 'Line 4, harbor to court. Punched at 09:40, this morning.', '', 'desk', 'I may have taken a later tram. By accident.'], ['rain', 'The weather', 'Rain until noon. Then more rain.', '', '', ''], ['card', 'Canteen card', 'Hinata: one jam bun, Monday. One jam bun, Tuesday.', 'Wednesday: two!!', 'jam', 'They are for a friend.']];
  const NO = [['hinata-wrong-1', 'Oh, very good. Very sharp. Do go on like that.'], ['hinata-wrong-2', 'Excellent instinct! I told them you had instinct.'], ['hinata-wrong-3', 'Now that is what this court has been missing.']];
  let held = '', won = 0, misses = 0, busy = false; const look = f => { face.src = `img/cast/hinata-${f}.webp`; };
  $('#lines').innerHTML = LINES.map(([k, a, b, c]) => `<li><button data-k="${k}">${a}<span>${b}</span>${c}</button></li>`).join('');
  $('#papers').innerHTML = PAPERS.map(([k, t, x, pen], i) => `<button data-k="${k}" aria-pressed="false" style="--r:${[-2.4, 1.3, 2.6][i]}deg"><b>${t}</b><p>${x}</p>${pen ? `<p class="pen">${pen}</p>` : ''}</button>`).join('');
  const hold = k => { held = k; stand.classList.toggle('holding', !!k); $$('#papers button').forEach(b => { b.classList.toggle('held', b.dataset.k === k); b.setAttribute('aria-pressed', String(b.dataset.k === k)); }); };
  ['laugh', 'neutral', 'weary', 'shy'].forEach(f => { new Image().src = `img/cast/hinata-${f}.webp`; });
  const object = async (k, paper) => {
    if (busy) return; const p = PAPERS.find(x => x[0] === paper), line = $(`#lines [data-k=${k}]`); hold('');
    if (p[4] !== k) { const [v, t] = NO[misses++ % 3]; look('laugh'); heard.textContent = `“${t}”`; Say.line(v, () => look('smile')); if (!Say.on) setTimeout(() => look('smile'), 1600); hint.textContent = 'He is being very nice to you. That is a bad sign. Try another one.'; return; }
    busy = true; won++; heard.textContent = ''; Say.line('me-objection'); slash.style.visibility = 'visible';
    const b = $('b', slash), a = b.animate([{ transform: 'translateX(-105%) rotate(-7deg)' }, { transform: 'translateX(0) rotate(-7deg)', offset: .2, easing: 'linear' }, { transform: 'translateX(1.5%) rotate(-7deg)', offset: .78, easing: 'cubic-bezier(.77, 0, .175, 1)' }, { transform: 'translateX(108%) rotate(-7deg)' }], { duration: 1150, easing: 'cubic-bezier(.23, 1, .32, 1)' });
    setTimeout(() => { look('neutral'); line.disabled = true; $(`#papers [data-k=${paper}]`).disabled = true; }, 420); await a.finished.catch(() => 0); slash.style.visibility = 'hidden'; busy = false; heard.textContent = `“${p[5]}”`;
    if (won === 1) hint.textContent = 'That is one. There is another lie in there.';
    else { look('weary'); $$('#lines button, #papers button').forEach(x => { x.disabled = true; }); setTimeout(() => { look('shy'); heard.innerHTML = '“All right. It was me. It was a very good bun.”<br><a class="main" href="download.html">Take a real case</a>'; hint.textContent = 'That is how it works. In the game there are seven cases, and the lies are better.'; }, 1700); }
  };
  $('#lines').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (held) object(b.dataset.k, held); else hint.textContent = 'Pick up one of the papers first. Then come back to this sentence.'; };
  /* a paper can be tapped, or carried to a sentence */
  let drag = null; const over = e => document.elementsFromPoint(e.clientX, e.clientY).find(x => x.closest('#lines button:not([disabled])'))?.closest('button');
  $$('#papers button').forEach(b => {
    b.onpointerdown = e => { if (b.disabled || busy || e.button) return; drag = { b, x: e.clientX, y: e.clientY, far: false }; b.setPointerCapture(e.pointerId); };
    b.onpointermove = e => { if (!drag || drag.b !== b) return; const x = e.clientX - drag.x, y = e.clientY - drag.y; if (!drag.far && Math.hypot(x, y) < 7) return; if (!drag.far) { drag.far = true; hold(b.dataset.k); b.classList.add('drag'); } b.style.transform = `translate(${x}px, ${y}px) rotate(${Math.max(-7, Math.min(7, x / 40))}deg)`; const o = over(e); $$('#lines button').forEach(l => l.classList.toggle('over', l === o)); };
    const end = e => { if (!drag || drag.b !== b) return; const d = drag, o = d.far && e.type === 'pointerup' ? over(e) : null; drag = null; b.classList.remove('drag'); b.style.transform = ''; $$('#lines button').forEach(l => l.classList.remove('over')); if (d.far) { b.dataset.carried = '1'; if (o) object(o.dataset.k, b.dataset.k); else hold(''); } };
    b.onpointerup = b.onpointercancel = end; b.onclick = () => { if (b.dataset.carried) { delete b.dataset.carried; return; } hold(held === b.dataset.k ? '' : b.dataset.k); hint.textContent = held ? 'Now tap the sentence that it proves wrong.' : 'Pick up a paper.'; };
  });
}

/* ---------- a day at court ---------- */
{
  const DAY = [['08:00', 'Read', 'papers', 'Hold two papers together. If they don\'t fit, somebody is lying.'], ['10:00', 'Object', 'objection', 'Stop a witness in the middle of a lie, and show what proves it.'], ['14:00', 'Argue', 'debate', 'They all talk at once. One of them is wrong, and one of them is right.'], ['17:00', 'Decide', 'verdict', 'All three stamps are always yours to give. Nobody will tell you if you were right.'], ['20:00', 'Go out', 'evening', 'Make friends, or something more. They will remember it in court.']], times = $('#times'), screen = $('#screen');
  times.innerHTML = DAY.map(([t, n], i) => `<button role="tab" id="t${i}" aria-controls="d${i}"><small>${t}</small>${n}</button>`).join(''); screen.innerHTML = DAY.map(([, n, f, x], i) => `<figure role="tabpanel" id="d${i}" aria-labelledby="t${i}"><img src="img/${f}.webp" alt="${n}" loading="lazy"><figcaption>${x}</figcaption></figure>`).join('');
  const show = (i, focus) => { $$('button', times).forEach((b, n) => { b.setAttribute('aria-selected', String(n === i)); b.tabIndex = n === i ? 0 : -1; if (n === i && focus) b.focus(); }); $$('figure', screen).forEach((f, n) => f.classList.toggle('on', n === i)); }; let now = 0;
  times.onclick = e => { const b = e.target.closest('button'); if (b) show(now = +b.id.slice(1)); }; times.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: 4 }[e.key]; if (d) { e.preventDefault(); show(now = (now + d) % 5, true); } }; show(0);
}

/* ---------- the book at the gate. What one writes into it stays on this page ---------- */
$('#gatebook').onsubmit = e => {
  e.preventDefault(); const f = e.currentTarget, n = $('#who').value.trim(), a = $('.answer', f), you = $('.you', f); if (!n) { $('#who').focus(); return; }
  you.textContent = n; you.append(Object.assign(document.createElement('span'), { textContent: '17:00' })); you.hidden = false; you.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 700, easing: 'steps(14)' });
  $('.sign', f).hidden = true; setTimeout(() => { $('img', f).src = 'img/cast/gate-grin.webp'; a.textContent = '“You\'ve gone home.”'; a.hidden = false; Say.line('p2-gate-gone'); }, 900);
};

/* ---------- some photographs, and the stamp ---------- */
$('#pile').innerHTML = [['toma', 'smile', 2, 6, -9], ['ada', 'smile', 27, 0, 4], ['orr', 'wave', 55, 5, -5], ['gate', 'grin', 9, 46, 6], ['fumi', 'calm', 36, 42, -4], ['saal', 'calm', 64, 44, 8]].map(([p, f, x, y, r]) => `<div style="left:${x}%;top:${y}%;--r:${r}deg;--c1:${PEOPLE[p].ink[0]};--c2:${PEOPLE[p].ink[1]}"><img src="img/cast/${p}-${f}.webp" alt="" loading="lazy" width="600" height="600"></div>`).join('');
$('#take').onclick = () => { $('#well strong').hidden = false; if (MINE) { location.href = MINE; begun(); } else setTimeout(() => { location.href = 'download.html'; }, 620); }; addEventListener('pageshow', () => { $('#well strong').hidden = true; });
