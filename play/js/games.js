/* What happens in court besides talking: a word out of letters, a duel on the beat, pointing at somebody, and putting a night back together.
   The case files say where, and what about. A witness has one of these as their `finale`, just before the truth comes out:
     { kind: 'word', q, a, after }              the letters of `a` drift by (capital letters, without J, Q, X, Y and Z)
     { kind: 'who', q, of: 'some names', a, no, after }  one of these people. 'me' is the examiner, 'nobody' is nobody
     { kind: 'last', title, q, lines: [[text, face]], final: [the pieces of the last sentence, in order], who, after }
   `knows`: only if that witness has told the truth before.
   And a case has a `recon` for a trial in which everybody has told the truth in the end:
     { cards: [{ at, scene, who, face, t, gap }], wrong: [cards that never happened], end }
   None of them can be lost, and all of them can be skipped. */
const Games = {
  now: null,                                            // what is being played. Tests win it with Games.now.win()
  async run(g) { if (!g || (g.knows && !G.broke[g.knows])) return; await Trial.turn(Trial.seat(Trial.w.id)); await this.how(g.kind); await this[g.kind](g); if (g.after) await Talk.run(g.after); },
  /* explained once, and it only begins when the player says so */
  async how(kind) { if (Settings.told['how_' + kind] || (window.__fast && !window.__teach)) return; Settings.told['how_' + kind] = 1; Settings.put(); await Trial.lesson({ ...HOW[kind], b: 'Ready' }); },
  frame(cls, title, q, tip) {
    const f = el('div', 'game ' + cls, `<header><small>${title}</small><h3>${q}</h3><p role="status">${tip}</p></header><div class="play"></div><button class="pass">Skip this</button>`);
    $('#world').append(f); return f;
  },
  /* the end of a game, for the buttons, for the keyboard and for tests */
  play(f, keys, off) {
    return new Promise(done => {
      const key = e => { if ($('#panel') || e.metaKey || e.ctrlKey || e.altKey || !keys || keys(e) === false) return; e.preventDefault(); e.stopImmediatePropagation(); };
      const me = this.now = { f, win: () => { if (this.now !== me) return; this.now = null; removeEventListener('keydown', key, true); if (off) off(); f.classList.add('over'); setTimeout(() => { f.remove(); done(); }, 260 / FAST); } };
      addEventListener('keydown', key, true); $('.pass', f).onclick = () => { Sound.click(); me.win(); };
    });
  },
  no(f) { f.classList.remove('no'); void f.offsetWidth; f.classList.add('no'); Sound.miss(); },
  /* only for those who want it hard, and never the last one */
  cost() { if (Settings.level === 'hard' && G.standing > 1) Trial.lose(); },
  async bang(f, ms = 1300) { f.classList.add('done'); Sound.slam(); Stage.flash(); Stage.shake(true); await wait(ms); if (this.now && this.now.f === f) this.now.win(); },

  /* everybody against the Prosecutor: he has a reason, and somebody in the room has an answer to it
     { q, rounds: [{ t, face, by: { who, t, face } }], after } */
  async scrum({ q, rounds, after }) {
    const f = this.frame('scrum', 'All of them', q, 'Choose who should answer him.'), play = $('.play', f), mix = [...rounds].sort((a, b) => seed(a.by.t.length) - seed(b.by.t.length)); let at = 0, miss = 0, busy = false;
    play.innerHTML = `<div class="ground"></div><img class="him" src="${pic(`cast/${mien('hinata', rounds[0].face)}.webp`)}" alt="Hinata"><img class="her" alt=""><p class="says"></p><p class="reply"></p><div class="ours">${mix.map(({ by }) => `<button data-who="${by.who}"><img src="${pic(`photo/${CAST[by.who].as || by.who}.png`)}" alt=""><b>${esc(called(by.who))}</b><span>${esc(by.t)}</span></button>`).join('')}</div>`;
    const claim = $('.says', play), reply = $('.reply', play), her = $('.her', play), pop = n => { if (!calm()) n.animate([{ transform: 'scale(1.6) rotate(-4deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 200 / FAST, easing: 'cubic-bezier(.1,.9,.2,1)' }); };
    const say = () => { const r = rounds[at]; $('.him', play).src = pic(`cast/${mien('hinata', r.face)}.webp`); claim.textContent = r.t; claim.classList.remove('gone'); f.classList.remove('answered'); pop(claim); Sound.thud(); Log.add('talked', called('hinata'), r.t); Voice.say('hinata', r.t); };
    $$('.ours button', play).forEach(b => b.onclick = async () => {
      if (busy) return; const r = rounds[at]; if (b.dataset.who !== r.by.who) { this.no(f); miss++; this.cost(); if (Settings.level === 'easy' || (Settings.level === 'normal' && miss > 1)) $(`[data-who=${r.by.who}]`, play).classList.add('next'); return; }
      busy = true; miss = 0; b.disabled = true; b.classList.remove('next'); b.classList.add('gone'); her.src = pic(`cast/${mien(r.by.who, r.by.face)}.webp`); reply.textContent = r.by.t; Log.add('talked', called(r.by.who), r.by.t); f.classList.add('answered'); pop(reply); Sound.slam(); Stage.flash(); Stage.shake(); claim.classList.add('gone');
      const v = Voice.say(r.by.who, r.by.t); at++; play.style.setProperty('--push', at / rounds.length); for (let t = 0; t < 1900 || (v && Voice.now === v && t < 7000); t += 100) await wait(100); if (this.now?.f !== f) return; busy = false; if (at < rounds.length) say(); else this.bang(f, 1100);
    });
    say(); await this.play(f); Voice.stop(); if (after) await Talk.run(after);
  },

  /* the letters of a word drift by, and have to be caught in the right order */
  word({ q, a }) {
    const lv = Level(), f = this.frame('letters', 'Find the word', q, calm() ? 'Choose the letters in the right order.' : 'Catch the letters in the right order.'), play = $('.play', f), abc = 'ABCDEFGHIKLMNOPRSTUVW'; let at = 0, miss = 0, last = performance.now(), n = 0, timer = null;
    const box = el('div', 'slots', [...a].map(() => '<i></i>').join('')); f.insertBefore(box, play); const slots = $$('i', box);
    const glow = () => $$('.key', play).forEach(k => k.classList.toggle('next', k.dataset.c === a[at] && (Settings.level === 'easy' || (Settings.level === 'normal' && performance.now() - last > 4500))));
    const hit = c => {
      if (at >= a.length) return true;
      if (c !== a[at]) { last -= 3000; this.no(f); if (++miss % 3 === 0) this.cost(); return false; }
      slots[at].textContent = c; slots[at].className = 'in'; at++; last = performance.now(); Sound.key(.6); glow();
      if (at === a.length) { clearInterval(timer); play.replaceChildren(); this.bang(f); } return true;
    };
    const key = (c, stay) => { const k = el('button', 'key', c), go = () => { if (hit(c) && !stay) k.remove(); }; k.dataset.c = c; if (!stay) k.onpointerdown = e => { e.preventDefault(); go(); }; k.onclick = e => { if (stay || e.detail === 0) go(); }; return k; };
    if (calm()) {
      play.classList.add('grid'); const more = Array.from({ length: 2 + lv.decoys * 2 }, (_, i) => abc[Math.floor(seed(i * 3 + a.length) * abc.length)]);
      [...new Set([...a, ...more])].sort((x, y) => seed(x.charCodeAt(0)) - seed(y.charCodeAt(0))).forEach(c => play.append(key(c, true))); glow();
    } else {
      const send = () => {
        const soon = $$('.key', play).some(k => k.dataset.c === a[at] && (k.getAnimations()[0]?.effect.getComputedTiming().progress ?? 1) < .5), r = Math.random();
        const c = !soon || r < .25 ? a[at] : r < .55 ? a[Math.floor(Math.random() * a.length)] : abc[Math.floor(Math.random() * abc.length)], k = key(c), W = play.offsetWidth, back = n % 2, turn = () => Math.random() * 40 - 20;
        k.style.top = `${[2, 36, 70][n++ % 3]}%`; play.append(k);
        k.animate([{ transform: `translateX(${back ? -90 : W + 20}px) rotate(${turn()}deg)` }, { transform: `translateX(${back ? W + 20 : -90}px) rotate(${turn()}deg)` }], { duration: (Stage.tall ? 5000 : 7800) / lv.slow / FAST }).onfinish = () => k.remove(); glow();
      };
      send(); timer = setInterval(send, 620 / lv.slow / FAST);
    }
    return this.play(f, e => /^[a-z]$/i.test(e.key) ? void (e.repeat || hit(e.key.toUpperCase())) : false, () => clearInterval(timer));
  },

  /* somebody holds on to the story. Stamp on the beat until the words come off, and then say the one sentence that ends it */
  last({ who, lines, final, title = 'The last word', q = 'Every word of it.', tip = 'Stamp when the ring meets the circle.', then = 'The words come off.' }) {
    const lv = Level(), id = who || Trial.w.id, f = this.frame('last', title, q, calm() ? 'Stamp, until the words come off.' : tip), play = $('.play', f), say = $('header p', f), period = lv.beat, t0 = performance.now(); let hits = 0, used = 0, raf = 0, sung = 0;
    Sound.hush(.2); play.innerHTML = `<p class="cry"></p><button class="beat" aria-label="Stamp"><i class="ring"></i><b></b></button><div class="pips">${'<i></i>'.repeat(lv.beats)}</div>`;
    const cry = $('.cry', play), ring = $('.ring', play), beat = $('.beat', play), pips = () => $$('.pips i', play).forEach((x, i) => x.classList.toggle('on', i < hits));
    const speak = () => { const l = lines[Math.min(lines.length - 1, Math.floor(hits / lv.beats * lines.length))]; if (cry.textContent !== l[0]) { cry.textContent = l[0]; Trial.face(id, l[1]); if (!calm()) cry.animate([{ transform: 'scale(1.7) rotate(-6deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 190 }); } cry.style.setProperty('--gone', hits / lv.beats); };
    const sentence = () => {
      if (!this.now || this.now.f !== f) return; f.classList.add('say'); $('h3', f).textContent = then; say.textContent = 'Now say it, piece by piece, in the right order.';
      const mixed = final.map((t, i) => [t, i]); if (mixed.length > 1) mixed.push(...mixed.splice(0, 1)); if (Settings.level === 'hard') mixed.reverse();
      play.innerHTML = `<p class="spoken"></p><div class="pieces">${mixed.map(([t, i]) => `<button data-i="${i}">${esc(t)}</button>`).join('')}</div>`; let at = 0; const next = () => $(`[data-i="${at}"]`, play);
      $$('.pieces button', play).forEach(b => b.onclick = () => {
        if (+b.dataset.i !== at) { this.no(f); if (Settings.level !== 'hard') next().classList.add('next'); return; }
        at++; b.classList.remove('next'); b.classList.add('gone'); b.disabled = true; Sound.thud(); $('.spoken', play).append(el('b', '', esc(final[at - 1]) + (at === final.length ? '.' : ' '))); if (at < final.length) return;
        Sound.shatter(); this.bang(f, 1500);
      });
      if (Settings.level === 'easy') next().classList.add('next');
    };
    const stamp = () => {
      if (hits >= lv.beats) return; const p = (performance.now() - t0) / period, n = Math.round(p);
      if (calm() || (Math.abs(p - n) < lv.near && n !== used && n > 0)) { used = n; hits++; Sound.thud(); Sound.key(.6); Stage.shake(); beat.classList.remove('hit'); void beat.offsetWidth; beat.classList.add('hit'); if (hits >= lv.beats) { cancelAnimationFrame(raf); Stage.shake(true); setTimeout(sentence, 420 / FAST); } }
      else { if (Settings.level === 'hard') hits = Math.max(0, hits - 1); this.no(f); }
      pips(); speak();
    };
    const tick = () => {
      const p = (performance.now() - t0) / period, k = p - Math.floor(p); const now = k < lv.near && p > 1; ring.style.transform = `scale(${now ? 1 : 1 + (1 - k) * 1.9})`; ring.classList.toggle('near', now || 1 - k < lv.near);          // it rests on the circle for as long as a stamp still counts
     
      if (Math.floor(p) !== sung) { sung = Math.floor(p); Sound.tone({ len: .14, vol: .34, f: 96, f2: 48, type: 'sine' }); Sound.hiss({ len: .03, vol: .1, f: 3600 }); } raf = requestAnimationFrame(tick);
    };
    beat.onpointerdown = e => { e.preventDefault(); stamp(); }; beat.onclick = e => { if (e.detail === 0) stamp(); }; speak(); if (calm()) ring.hidden = true; else raf = requestAnimationFrame(tick);
    return this.play(f, e => !f.classList.contains('say') && (e.key === ' ' || e.key === 'Enter') && !e.target.closest('.pass') ? void (e.repeat || stamp()) : false, () => cancelAnimationFrame(raf));
  },

  /* one of these people */
  who({ q, of, a, no = 'No. It doesn\'t fit.' }) {
    const f = this.frame('point', 'Point at somebody', q, 'Choose one of them.'), play = $('.play', f), done = this.play(f); let tries = 0;
    const face = id => id === 'me' ? `<span class="shots self hand">${esc((G.name || 'Me').split(/\s+/)[0])}</span><b>The examiner</b>` : id === 'nobody' ? '<span class="shots self"></span><b>Nobody</b>' : `<span class="shots"><img src="${pic(`photo/${CAST[id].as || id}.png`)}" alt=""></span><b>${esc(called(id))}</b>`;
    play.innerHTML = of.split(' ').map((id, i) => `<button class="pin" data-who="${id}" style="--r:${[-2, 1.6, -1.2, 2.2][i % 4]}deg"><i class="clip"></i>${face(id)}</button>`).join('');
    $$('.pin', play).forEach(b => b.onclick = () => {
      if (f.classList.contains('done')) return; if (b.dataset.who === a) { b.classList.add('that'); this.bang(f); return; }
      b.disabled = true; b.classList.add('cold'); this.no(f); this.cost(); $('header p', f).textContent = no; if (++tries > 1 && Settings.level !== 'hard') $(`[data-who="${a}"]`, play).classList.add('next');
    });
    return done;
  },

  /* a night in pictures, with holes in it */
  panel(c) {
    const b = el('div', 'panel', `<canvas width="112" height="64"></canvas>${c.who ? `<img src="${pic(`cast/${mien(c.who, c.face || CAST[c.who].face)}.webp`)}" alt="">` : ''}<p>${c.t}</p>`);
    Scenery.sail = .8; Scenery.print($('canvas', b), c.scene, 4.2); return b;
  },
  async recon() {
    const r = Case().recon; if (!r || Object.keys(G.broke).length < Case().witnesses.length) return;
    const w = $('#world'); Stage.clear(); w.className = 'evening'; Scenery.set('verdict'); Sound.play('rain');
    await Stage.black(false); await Talk.run([['', 'Before I take the stamp I put it in order, once, from the beginning.']]);
    await this.how('recon'); const f = this.frame('recon', 'What happened', '', ''), play = $('.play', f), gaps = r.cards.filter(c => c.gap), ask = $('h3', f), say = $('header p', f); let at = 0, tries = 0;
    play.innerHTML = '<ol class="strip"></ol><div class="pool"></div>'; const strip = $('.strip', play), pool = $('.pool', play), lis = r.cards.map(c => { const li = el('li', '', `<time>${c.at}</time>`); li.append(c.gap ? el('div', 'panel hole', '<b>?</b>') : this.panel(c)); strip.append(li); return li; });
    const next = () => {
      tries = 0; const c = gaps[at]; lis.forEach((li, i) => li.classList.toggle('on', r.cards[i] === c)); ask.textContent = c ? `What happened here? (${c.at})` : 'That is all of it.'; say.textContent = c ? 'Choose the picture that belongs in the gap.' : '';
      if (c) { const li = lis[r.cards.indexOf(c)]; strip.scrollTo({ left: li.offsetLeft - strip.clientWidth / 2 + li.offsetWidth / 2, behavior: 'smooth' }); }
    };
    const done = this.play(f); next();
    [...gaps, ...r.wrong.slice(0, Level().decoys)].map((c, i) => [c, seed(i * 3 + c.t.length)]).sort((x, y) => x[1] - y[1]).forEach(([c]) => {
      const b = el('button', 'card'); b.append(this.panel(c)); b.of = c; pool.append(b);
      b.onclick = () => {
        const want = gaps[at]; if (!want) return;
        if (c !== want) { this.no(f); say.textContent = r.wrong.includes(c) ? 'No. Nobody who was there has said that.' : 'That happened, but not then.'; if (++tries > 1 && Settings.level !== 'hard') $$('.card', pool).find(x => x.of === want).classList.add('next'); return; }
        Sound.thud(); lis[r.cards.indexOf(want)].replaceChildren(el('time', '', want.at), this.panel(want)); b.remove(); at++; next(); if (at === gaps.length) { pool.remove(); Sound.bell(); setTimeout(() => { if (this.now && this.now.f === f) this.now.win(); }, 1300 / FAST); }
      };
    });
    await done;
    /* and now all of it, once, without holes */
    Talk.onspeak = null;
    for (const c of r.cards) { await Stage.black(true); w.innerHTML = ''; Scenery.sail = .8; Scenery.set(c.scene); w.append(el('p', 'where when', c.at)); if (c.who) Evening.person(c.who, c.face || CAST[c.who].face); await Stage.black(false); await Talk.run([['', c.t]]); }
    Book.add('order' + G.day);
    await Stage.black(true); w.innerHTML = ''; Scenery.set('verdict'); await Stage.black(false); await Talk.run(r.end); await Stage.black(true);
  },
};
