/* Every debate has a rule of its own, and it is always something out of that case. The case file says which: `debate: { rule: 'fog', ... }`
     noise   the gallery shouts over everybody             fog    one only sees what the lamp is pointing at
     pair    two people talk at once                       chain  nobody did anything: who told them to?
     name    somebody's name has been struck out           fire   the lines burn while one is reading them
     rockets the lamps are out, and one reads by the light of the fireworks
     scrum   everybody against the Prosecutor. That one is a game (js/games.js), and the debate goes on behind it
   A rule never decides who is right. Objecting and agreeing work like they always do, and nobody can get stuck in one.
     name, t, x        on the banner, and what is said about it the first time
     start(c)          when the lines begin, and whenever they begin again after an interruption
     words(l, html)    the line, before it is shown
     fly(c)            a new line is in the air
     tick(c, now)      as long as it is
     press             what the button is called
   `c`: { w, ui, air, n (the line that is flying), l, lines, held(), flying(), done() (how much of its way it has made, 0 to 1) } */
const by = (easy, normal, hard) => ({ easy, normal, hard })[Settings.level];
const RULES = {
  noise: {
    name: 'The gallery has opinions', t: 'The gallery has opinions', x: ['The gallery shouts over everybody, and the words get in the way. Tap a shout, and somebody is quiet. If you are strict with them, they all are.'],
    shouts: ['Jam!', 'The bun!', 'Shame!', 'Poor man!', 'Sit down!', 'Butter?', 'I can\'t see!', 'Who is that?', 'Oh!', 'Quite right!', 'With jam!', 'Louder!'],
    begin() { this.hushed = 0; this.n = 0; },
    start(c) { c.crowd = el('div', 'crowd'); c.ui.append(c.crowd); c.next = performance.now() + 700 / FAST; },
    tick(c, now) {
      const quiet = this.hushed >= by(4, 6, 10); if (quiet || now < c.next || c.held() || !c.flying()) return; c.next = now + by(1500, 1050, 700) / FAST;
      const b = el('button', 'shout', this.shouts[this.n % this.shouts.length]), k = this.n++, W = c.crowd.offsetWidth, H = c.crowd.offsetHeight; b.style.cssText = `left:${W * (.14 + .7 * seed(k * 3 + 1))}px;top:${H * (.1 + .72 * seed(k * 7 + 2))}px;--r:${(seed(k) - .5) * 22}deg`; c.crowd.append(b);
      const g = $('.grab', c.air)?.getBoundingClientRect(), r = b.getBoundingClientRect(); if (g && Settings.level === 'easy' && r.left < g.right && r.right > g.left && r.top < g.bottom && r.bottom > g.top) { b.remove(); return; }
      const t = setTimeout(() => b.remove(), 3200 / FAST);
      b.onpointerdown = b.onclick = e => { e.stopPropagation(); e.preventDefault(); if (b.disabled) return; b.disabled = true; clearTimeout(t); Sound.key(.5); b.classList.add('hush'); setTimeout(() => b.remove(), 220); if (++this.hushed === by(4, 6, 10)) { Sound.bell(); $$('.shout', c.crowd).forEach(x => x.classList.add('hush')); toast('The gallery is quiet.'); } };
    },
  },
  fog: {
    name: 'Fog', t: 'Fog in the courtroom', x: ['The fog has come in from the harbor, and it lies on everything that is said. You have a lamp. Point it at the words.'],
    start(c) {
      c.fog = el('div', 'fog', '<i></i><i></i>'); c.ui.prepend(c.fog); c.ui.classList.add('foggy'); c.ui.style.setProperty('--lamp', by(210, 165, 125) * (Stage.tall ? .8 : 1) + 'px'); c.moved = -9999;
      c.ui.addEventListener('pointermove', e => { const r = c.air.getBoundingClientRect(); c.moved = performance.now(); c.x = (e.clientX - r.left) / r.width; c.y = (e.clientY - r.top) / r.height; });
    },
    /* nobody is holding the lamp: it turns by itself, like the big one does */
    tick(c, now) {
      if (now - c.moved > 1600) { const t = now / 1000; if (calm()) { c.x = .5; c.y = .5; } else { const to = .5 + .36 * Math.sin(t * 1.25); c.x = (c.x ?? .5) + (to - (c.x ?? .5)) * .09; c.y = (c.y ?? .5) + (.5 - (c.y ?? .5)) * .09; } }
      c.air.style.setProperty('--lx', c.x * 100 + '%'); c.air.style.setProperty('--ly', c.y * 100 + '%'); c.fog.style.setProperty('--lx', c.x * 100 + '%');
    },
  },
  pair: {
    name: 'Two at a time', t: 'Two at a time', x: ['Nobody waits for anybody in here. There are always two lines in the air, from two people. Stop the one that you want.'],
    two: true,
  },
  chain: {
    name: 'Who told you?', t: 'Nobody did anything', x: ['Everybody here has only done as they were told. So ask them: <b>Who told you?</b> Then somebody else has to speak up. Go on asking until there is nobody left to ask.'],
    press: 'Who told you?', pressx: 'Ask who is behind it',
    begin() { this.asked = []; },
    start(c) { c.climb = el('div', 'climb'); c.ui.append(c.climb); this.draw(c); },
    draw(c) { const top = c.lines.some(l => l.id === 'told'), face = k => `<img src="${pic(`photo/${CAST[k].as || k}.png`)}" alt="${esc(called(k))}">`; c.climb.innerHTML = this.asked.map(k => face(k) + '<b>›</b>').join('') + `<span>${top ? '<i class="seal"></i>' : '?'}</span>`; },
    asking(l) { if (l.adds && !this.asked.includes(l.who)) this.asked.push(l.who); },
  },
  name: {
    name: 'Somebody', t: 'Somebody', x: ['They all know who they are talking about, and none of them says it. Wherever his name ought to be there is a black bar.', 'Tap the bar, and put his name back.'],
    begin() { this.done = new Set(); },
    who: 'J. Haas',
    words(l, html) { return html.replace(/\[([^\]]+)\]/, this.done.has(l.id) ? `<em class="named">${this.who}</em>` : `<button class="struck" aria-label="${'$1'}, struck out. Put the name back">$1</button>`); },
    fly(c) {
      const b = $('.struck', c.n); if (!b) return;
      b.onpointerdown = b.onclick = e => {
        e.stopPropagation(); e.preventDefault(); if (this.done.has(c.l.id)) return; this.done.add(c.l.id); Sound.thud(); const em = el('em', 'named fresh', this.who); b.replaceWith(em); Log.add('testimony', called(c.l.who), this.plain(c.l));
        if (this.done.size === c.lines.length && !G.heard.hisname) { G.heard.hisname = 1; c.say(c.w.named); }
      };
    },
    plain(l) { return l.t.replace(/\[([^\]]+)\]/, this.done.has(l.id) ? this.who : '$1').replace(/[{}]/g, ''); },
  },
  fire: {
    name: 'The lines are burning', t: 'It burns', x: ['What they say here burns like the books did. Read it before it is gone.', 'A line that you hold on to stops burning.'],
    words: (l, html) => `<span class="burn">${html}</span><i class="ember"></i>`,
    /* it begins at the far end, so that what matters goes last */
    fly(c) { const g = $('.grab', c.n), b = $('.burn', c.n); c.left = g.offsetLeft + g.offsetWidth / 2 > b.offsetLeft + b.offsetWidth / 2 - 1; c.n.classList.toggle('back', !c.left); c.at = -1; },
    tick(c) {
      const end = by(.62, .96, 1.04), from = by(.42, .3, .2), k = c.held() ? 0 : Math.max(0, (c.done() - from) / (.94 - from)) * end, v = Math.round(k * 50) / 50; if (v === c.at) return;
      if (c.at <= 0 && v > 0) Sound.hiss({ len: 1.4, vol: .05, f: 900, f2: 3200 }); c.at = v; c.n.style.setProperty('--b', v * 100 + '%'); c.n.classList.toggle('lit', v > 0);
    },
  },
  rockets: {
    name: 'By the light of the rockets', t: 'The lamps are out', x: ['It is dark in the courtroom, and there are fireworks in the yard. You can only read what somebody says while a rocket is burning.', 'A line that you hold on to stays in the light.'],
    begin() { this.n = 0; },
    start(c) { c.sky = el('div', 'rockets'); c.ui.prepend(c.sky); c.ui.classList.add('night'); c.next = performance.now() + 250 / FAST; c.lit = 0; },
    /* a soft light and no white flash. For people who want things to keep still it only gets a little darker, and nothing flies */
    tick(c, now) {
      const low = calm() ? .62 : by(.34, .16, .07), long = by(2300, 1800, 1300) / FAST;
      if (now > c.next && !c.held()) {
        c.next = now + (long + by(250, 600, 950) / FAST); c.lit = now; const k = this.n++; if (!c.quiet || now - c.quiet > 900) { Sound.hiss({ len: .5, vol: .1, type: 'lowpass', f: 420, f2: 90 }); c.quiet = now; }
        if (!calm()) { const r = el('i'); r.style.cssText = `left:${12 + 76 * seed(k * 3 + 1)}%;top:${4 + 30 * seed(k * 5 + 2)}%;--d:${long}ms`; c.sky.append(r); setTimeout(() => r.remove(), long); }
      }
      const age = (now - c.lit) / long, v = c.held() ? 1 : Math.max(low, 1 - Math.max(0, age - .45) / .55); c.ui.style.setProperty('--lit', v.toFixed(2));
    },
  },
  scrum: { name: 'All of them', t: 'All of them', x: ['The Prosecutor is alone today, and you aren\'t. He says why everything has to stay as it is, and somebody in this room has an answer. Choose who.'] },
};
/* what somebody says, without the signs that are only there for the game */
const plain = l => l.t.replace(/[{}[\]]/g, '');
