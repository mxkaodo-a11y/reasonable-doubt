/* What all the pages share: the sound, the city in the rain, and things that know which computer this is */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const keepIt = { get(k) { try { return localStorage.getItem('rd-site-' + k); } catch (e) { return null; } }, put(k, v) { try { localStorage.setItem('rd-site-' + k, v); } catch (e) { /* then not */ } } };

/* ---------- voices: one at a time, and only after a tap ---------- */
const Say = {
  on: keepIt.get('sound') !== 'off', now: null, done: null,
  line(file, done) { this.stop(); if (!this.on || !file) { done && done(); return null; } const a = new Audio(`voice/${file}.mp3`); this.now = a; this.done = done; a.onended = a.onerror = () => this.now === a && this.stop(); a.play().catch(() => this.now === a && this.stop()); return a; },
  stop() { const d = this.done; if (this.now) this.now.pause(); this.now = this.done = null; d && d(); },
};
const quiet = $('#sound'), mark = () => { quiet.setAttribute('aria-pressed', String(!Say.on)); quiet.title = quiet.ariaLabel = Say.on ? 'Turn the voices off' : 'Turn the voices on'; };
quiet.onclick = () => { Say.on = !Say.on; keepIt.put('sound', Say.on ? 'on' : 'off'); if (!Say.on) Say.stop(); mark(); }; mark();

/* ---------- which computer. Everything here moves for everybody, whatever the computer is set to ---------- */
const FILES = 'https://github.com/mxkaodo-a11y/reasonable-doubt/releases/latest/download', VERSION = '1.0.1', ua = navigator.userAgent, url = (k, end = 'zip') => `${FILES}/Reasonable-Doubt-${VERSION}-${k}.${end}`;
const chip = () => { try { const g = document.createElement('canvas').getContext('webgl'), x = g.getExtension('WEBGL_debug_renderer_info'), r = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); return /Intel|AMD|Radeon/.test(r) ? 'intel' : 'm'; } catch (e) { return 'm'; } };
const DEVICE = /Android/.test(ua) ? 'android' : /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'iphone' : /Windows/.test(ua) ? 'windows' : /Mac/.test(ua) ? 'mac' : 'browser';

/* one click, one file: the download for this device, or nothing if there is none (an iPhone takes the game from the browser) */
const MINE = { windows: () => url('Windows', 'exe'), mac: () => url(chip() === 'intel' ? 'Mac-Intel' : 'Mac-M-chip'), android: () => url('Android', 'apk') }[DEVICE]?.() || '';

/* ---------- Varn, in the rain: drawn small, in six inks, like in the game ---------- */
function city(c) {
  const g = c.getContext('2d'), inks = [[13, 12, 13], [31, 30, 33], [56, 55, 60], [92, 88, 80], [143, 136, 119], [207, 197, 163]], B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], rnd = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
  let W = 0, H = 0, back = null, on = true;
  const size = () => {
    const r = c.getBoundingClientRect(), k = innerWidth < 700 ? 2.4 : 3.4; W = c.width = Math.ceil(r.width / k); H = c.height = Math.ceil(r.height / k); const v = new Float32Array(W * H), box = (x, y, w, h, l) => { for (let j = Math.max(0, y | 0); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x | 0); i < Math.min(W, x + w); i++) v[j * W + i] = l; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) v[y * W + x] = 30 + 62 * Math.max(0, 1 - Math.abs(y / H - .6) * 1.9);
    for (let layer = 0; layer < 3; layer++) { const base = H * [.64, .72, .84][layer], l = [58, 34, 10][layer]; for (let x = -6, n = layer * 90; x < W; n++) { const w = 14 + rnd(n) * 26, h = H * [.2, .17, .12][layer] * (.45 + rnd(n + 7) * .9); box(x, base - h, w, H, l); if (rnd(n + 3) > .74) box(x + w * .4, base - h - 7, 2, 7, l); if (rnd(n + 4) > .8) box(x + 3, base - h - 4, 7, 4, l);
      for (let wy = base - h + 5; wy < H; wy += 7) for (let wx = x + 4; wx < x + w - 4; wx += 5) if (rnd(wx * 3.17 + wy * 7.73 + n * 1.3) > [.84, .87, .9][layer]) box(wx, wy, 2, 3, [110, 165, 225][layer]); x += w + (rnd(n + 5) > .75 ? 4 : 0); } }
    back = v;
  };
  const paint = t => {
    const im = g.createImageData(W, H), d = im.data, v = back.slice(); for (let i = 0; i < W * H / 260; i++) { const sp = 90 + rnd(i) * 120, x = (rnd(i + 9) * W + t * 14) % W | 0, y = (rnd(i + 300) * H + t * sp) % H | 0, l = 60 + rnd(i + 5) * 80; for (let j = 0; j < 4 + sp / 40; j++) if (y + j < H) v[(y + j) * W + x] = Math.max(v[(y + j) * W + x], l); }
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const q = v[i] / 255 * 5.6 + (B[(y & 3) * 4 + (x & 3)] / 16 - .5) * .9, k = inks[Math.max(0, Math.min(5, Math.round(q)))]; d[i * 4] = k[0]; d[i * 4 + 1] = k[1]; d[i * 4 + 2] = k[2]; d[i * 4 + 3] = 255; } g.putImageData(im, 0, 0);
  };
  size(); paint(1); let wide = innerWidth; addEventListener('resize', () => { if (innerWidth === wide) return; wide = innerWidth; size(); paint(1); });
  { new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(c); let last = 0; const go = now => { if (on && now - last > 80) { last = now; paint(now / 1000); } requestAnimationFrame(go); }; requestAnimationFrame(go); }
}
