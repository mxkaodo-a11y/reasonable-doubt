/* Every place is drawn small in greys and then printed in six inks, like a bad newspaper photograph. */
const Scenery = {
  tolled: -9, open: false, out: 0, underdoor: false, draw: null, t: 0, last: 0, k: 3, yaw: 0, args: null, strip: 0,
  inks: [[13, 12, 13], [31, 30, 33], [56, 55, 60], [92, 88, 82], [142, 134, 114], [208, 198, 166]],
  size() {
    const c = $('#place');
    this.h0 = this.strip ? Math.min(this.strip, Stage.H) : Stage.H;
    c.width = Math.ceil(Stage.W / this.k); c.height = Math.ceil(this.h0 / this.k);
    c.style.width = c.width * this.k + 'px'; c.style.height = c.height * this.k + 'px';
    this.last = 0;
  },
  set(name, strip = 0) { this.draw = Places[name] || null; this.name = name; this.strip = strip; this.size(); this.paint(performance.now(), true); },
  paint(now, force) {
    if (!this.draw) return;
    const gap = this.moving ? 30 : 90;
    if (!force && now - this.last < gap) return;
    this.last = now; this.t = now / 1000;
    this.ink($('#place'), this.draw, calm() ? 1 : this.t);
  },
  /* one place on a canvas of its own, standing still */
  print(c, name, t) { if (Places[name]) this.ink(c, Places[name], t); },
  ink(c, draw, t) {
    const g = c.getContext('2d', { willReadFrequently: true }), w = c.width, h = c.height;
    if (!w || !h) return;
    g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    draw(g, w, h, t);
    g.restore();
    const img = g.getImageData(0, 0, w, h), d = new Uint32Array(img.data.buffer), n = this.inks.length - 1;
    const ink = this.inks.map(([r, gg, b]) => (255 << 24 | b << 16 | gg << 8 | r) >>> 0);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      const v = LIFT[d[i] & 255] * n + BAYER[(y & 3) << 2 | x & 3];
      d[i] = ink[v < 0 ? 0 : v > n ? n : v | 0];
    }
    g.putImageData(img, 0, 0);
  },
};
const LIFT = Array.from({ length: 256 }, (_, i) => Math.pow(i / 255, .74));      // cheap paper drinks the black
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => .12 + v / 16 * .76);
const grey = v => { v = Math.max(0, Math.min(255, v | 0)); return `rgb(${v},${v},${v})`; };
const box = (g, x, y, w, h, v) => { g.fillStyle = typeof v === 'number' ? grey(v) : v; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const poly = (g, pts, v) => { g.fillStyle = typeof v === 'number' ? grey(v) : v; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); };
const ramp = (g, x0, y0, x1, y1, a, b) => { const r = g.createLinearGradient(x0, y0, x1, y1); r.addColorStop(0, grey(a)); r.addColorStop(1, grey(b)); return r; };
const glow = (g, x, y, r, v, a = 1) => { const c = g.createRadialGradient(x, y, 0, x, y, r); c.addColorStop(0, `rgba(${v},${v},${v},${a})`); c.addColorStop(1, `rgba(${v},${v},${v},0)`); g.fillStyle = c; g.fillRect(x - r, y - r, r * 2, r * 2); };
const seed = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

/* weather and the city */
function city(g, x, y, w, h, t, light) {
  const gone = Scenery.out ? (performance.now() - Scenery.out) / 1000 : 0; if (gone) light = Math.max(26, light - gone * 22);
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  box(g, x, y, w, h, ramp(g, 0, y, 0, y + h, light * .55, light));
  for (let layer = 0; layer < 3; layer++) {
    const v = light * (.62 - layer * .22);
    for (let i = -1, px = x - 4; px < x + w; i++) {
      const bw = 9 + seed(i + layer * 31) * 15, bh = h * (.22 + seed(i * 3 + layer * 7) * .34) * (1 - layer * .14), by = y + h - bh;
      box(g, px, by, bw, bh, v);
      if (seed(i + layer * 9) > .6) { box(g, px + bw * .6, by - 7, 3, 8, v);
        for (let s = 0; s < 4; s++) glow(g, px + bw * .6 + 2 + s * 4 + Math.sin(t * .5 + s) * 1.5, by - 10 - s * 5, 5 + s * 1.6, light * .5, .5); }
      if (layer) for (let k = 0; k < 6; k++) if (seed(i * 11 + k + layer * 5) > .72 && seed(i * 5 + layer) * 6 + .4 > gone) box(g, px + 2 + (k % 3) * 4, by + 4 + (k / 3 | 0) * 6, 2, 2, 225);
      px += bw + 1;
    }
  }
  for (let i = 0; i < w * h / 130; i++) {
    const rx = (seed(i) * w + t * 14) % w, ry = (seed(i + 500) * h + t * (90 + seed(i) * 60)) % h;
    box(g, x + rx, y + ry, 1, 4, 170);
  }
  g.restore();
}
function windowOn(g, x, y, w, h, t, light) {
  box(g, x - 5, y - 5, w + 10, h + 10, 34); box(g, x - 3, y - 3, w + 6, h + 6, 78);
  city(g, x, y, w, h, t, light);
  box(g, x + w / 2 - 1, y, 3, h, 60); box(g, x, y + h * .42, w, 3, 60);
  box(g, x - 9, y + h + 5, w + 18, 5, 98); box(g, x - 9, y + h + 10, w + 18, 2, 14);
}
function coat(g, x, y, s) {                                     // still on its hook
  box(g, x - 9 * s, y - 2, 18 * s, 3, 92); box(g, x - 1, y - 5, 3, 7, 150);
  poly(g, [[x - 5 * s, y + 2], [x + 5 * s, y + 2], [x + 13 * s, y + 12 * s], [x + 15 * s, y + 46 * s], [x + 10 * s, y + 47 * s], [x + 11 * s, y + 66 * s], [x - 11 * s, y + 66 * s], [x - 10 * s, y + 47 * s], [x - 15 * s, y + 46 * s], [x - 13 * s, y + 12 * s]], 17);
  poly(g, [[x - 4 * s, y + 3], [x, y + 20 * s], [x + 4 * s, y + 3]], 52);
  box(g, x - .5, y + 20 * s, 1, 44 * s, 48); box(g, x + 3 * s, y + 28 * s, 2, 2, 130); box(g, x + 3 * s, y + 38 * s, 2, 2, 130);
  poly(g, [[x - 8 * s, y - 4], [x + 8 * s, y - 4], [x + 5 * s, y - 6], [x + 4 * s, y - 12 * s], [x - 4 * s, y - 12 * s], [x - 5 * s, y - 6]], 22);
}
function radiator(g, x, y, w, h) { for (let i = 0; i < w; i += 7) { box(g, x + i, y, 5, h, 74); box(g, x + i, y, 2, h, 112); } box(g, x - 3, y + h - 8, w + 6, 3, 58); box(g, x - 6, y + 5, 6, 3, 90); }
function lamp(g, x, y, s) { glow(g, x, y + 8, 95 * s, 235, .55); box(g, x - 1, y, 3, 46 * s, 30); box(g, x - 11 * s, y + 45 * s, 22 * s, 4, 24); poly(g, [[x - 7 * s, y - 6 * s], [x + 7 * s, y - 6 * s], [x + 17 * s, y + 9 * s], [x - 17 * s, y + 9 * s]], 20); box(g, x - 13 * s, y + 9 * s, 26 * s, 3, 250); }
function cup(g, x, y, s, t) {
  poly(g, [[x - 9 * s, y], [x + 9 * s, y], [x + 7 * s, y + 13 * s], [x - 7 * s, y + 13 * s]], 226);
  g.strokeStyle = grey(200); g.lineWidth = 2 * s; g.beginPath(); g.arc(x + 10 * s, y + 6 * s, 4 * s, -1.4, 1.6); g.stroke();
  box(g, x - 9 * s, y, 18 * s, 2 * s, 120); box(g, x - 13 * s, y + 13 * s, 26 * s, 2 * s, 190);
  for (let i = 0; i < 5; i++) glow(g, x + Math.sin(t * 1.3 + i * .9) * 4 * s, y - 6 * s - i * 6 * s - (t * 7 % 6) * s, (4 + i) * s, 200, .28 - i * .045);
}
function defender(g, x, y, s, v = 12) {
  poly(g, [[x - 26 * s, y], [x - 22 * s, y - 34 * s], [x - 9 * s, y - 43 * s], [x + 9 * s, y - 43 * s], [x + 22 * s, y - 34 * s], [x + 26 * s, y]], v);
  g.fillStyle = grey(v); g.beginPath(); g.ellipse(x, y - 52 * s, 9 * s, 12 * s, 0, 0, 7); g.fill();
  box(g, x - 17 * s, y - 60 * s, 34 * s, 3 * s, v); box(g, x - 10 * s, y - 71 * s, 20 * s, 12 * s, v); box(g, x - 10 * s, y - 62 * s, 20 * s, 2 * s, 60);
  poly(g, [[x - 5 * s, y - 42 * s], [x, y - 28 * s], [x + 5 * s, y - 42 * s]], 120); box(g, x - 1 * s, y - 38 * s, 2 * s, 14 * s, 30);
}
function archivist(g, x, y, s, v) {                               // small, bent over something, long hair, a big white bow
  g.fillStyle = grey(v); g.beginPath(); g.ellipse(x - 5 * s, y - 50 * s, 8 * s, 10 * s, -.3, 0, 7); g.fill(); poly(g, [[x - 12 * s, y - 52 * s], [x + 5 * s, y - 56 * s], [x + 13 * s, y - 22 * s], [x + 2 * s, y - 20 * s]], v); poly(g, [[x - 2 * s, y - 60 * s], [x - 13 * s, y - 67 * s], [x - 11 * s, y - 55 * s], [x - 2 * s, y - 59 * s], [x + 8 * s, y - 52 * s], [x + 11 * s, y - 64 * s]], 205);
  poly(g, [[x - 17 * s, y], [x - 20 * s, y - 28 * s], [x - 8 * s, y - 41 * s], [x + 8 * s, y - 40 * s], [x + 18 * s, y - 27 * s], [x + 16 * s, y]], v);
  box(g, x - 22 * s, y - 27 * s, 26 * s, 17 * s, 200); box(g, x - 22 * s, y - 22 * s, 26 * s, 1.5 * s, 90); box(g, x - 7 * s, y - 20 * s, 8 * s, 6 * s, v);
}
/* the harbor: night, water, and the light on the Point */
function water(g, w, h, y, t) { box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 40, 12)); for (let i = 0; i < 60; i++) { const q = seed(i), yy = y + 3 + q * q * (h - y), x = (seed(i + 40) * w + Math.sin(t * .5 + i) * 6 + t * (2 + q * 6)) % (w + 30) - 15; box(g, x, yy, 6 + q * 22, 1, 62 + seed(i + 7) * 40); } }
function fog(g, w, H, t, a) { const h = Math.min(H, w * .8); for (let i = 0; i < 9; i++) { const x = (seed(i) * w * 1.6 + t * (4 + seed(i + 3) * 7)) % (w * 1.7) - w * .35, y = H * (.2 + seed(i + 11) * .6); g.save(); g.translate(x, y); g.scale(3.4, 1); glow(g, 0, 0, h * (.16 + seed(i + 5) * .12), 150, a); g.restore(); } }
function point(g, w, h, t, lit) {
  const sea = h * .62, x = w * .7, by = h * .5, s = h / 210, top = by - 74 * s;
  box(g, 0, 0, w, h, ramp(g, 0, 0, 0, sea, 8, 40)); for (let i = 0; i < 50; i++) box(g, seed(i) * w, seed(i + 9) * h * .4, 1, 1, 90 + seed(i + 4) * 110);
  if (lit) { const a = t * Math.PI / 6, c = Math.cos(a), reach = w * 1.1; for (const d of [1, -1]) { const e = c * d * reach, sp = (16 + 70 * Math.abs(Math.sin(a))) * s; poly(g, [[x, top - 2], [x + e, top - sp], [x + e, top + sp]], 'rgba(235,235,235,.2)'); poly(g, [[x, top - 1], [x + e, top - sp * .45], [x + e, top + sp * .45]], 'rgba(245,245,245,.28)'); } glow(g, x, top, (34 + 60 * Math.pow(Math.abs(Math.sin(a)), 8)) * s, 255, .95); }
  water(g, w, h, sea, t);
  poly(g, [[x - 88 * s, sea + 4], [x - 62 * s, by + 14 * s], [x - 26 * s, by + 2], [x + 30 * s, by], [x + 74 * s, by + 12 * s], [w + 20, by + 20 * s], [w + 20, sea + 8]], 14);
  poly(g, [[x - 11 * s, by + 4], [x - 7 * s, top + 10 * s], [x + 7 * s, top + 10 * s], [x + 11 * s, by + 4]], 150); for (let i = 0; i < 3; i++) box(g, x - (9.6 - i) * s, by - 14 * s - i * 19 * s, (19.2 - i * 2) * s, 8 * s, 70);
  box(g, x - 11 * s, top + 6 * s, 22 * s, 4 * s, 36); box(g, x - 7 * s, top - 7 * s, 14 * s, 13 * s, lit ? 255 : 18); box(g, x - 1, top - 7 * s, 1, 13 * s, 30); poly(g, [[x - 9 * s, top - 7 * s], [x, top - 17 * s], [x + 9 * s, top - 7 * s]], 26); box(g, x + 18 * s, by - 13 * s, 22 * s, 14 * s, 44); box(g, x + 23 * s, by - 8 * s, 4 * s, 9 * s, lit ? 210 : 16);
  if (lit) for (let i = 0; i < 16; i++) box(g, x - 8 * s + Math.sin(t * 2 + i) * 6 * s, sea + 4 + i * 4 * s, (4 + seed(i) * 13) * s, 1, 190 - i * 7);
  box(g, 0, h * .86, w, h, 22); box(g, 0, h * .86, w, 2, 104); for (let i = 0; i < w / 40; i++) { box(g, i * 40 + 12, h * .76, 4, h * .1, 20); box(g, i * 40 + 12, h * .76, 1, h * .1, 88); } box(g, 0, h * .765, w, 2, 74);
}
function street(g, w, h, t) {
  box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h * .7, 18, 62));
  for (let i = 0, x = -6; x < w; i++) { const bw = 26 + seed(i + 3) * 30, top = h * (.1 + seed(i + 8) * .2); box(g, x, top, bw, h, 22 + seed(i) * 14);
    for (let k = 0; k < 12; k++) if (seed(i * 7 + k) > .74) box(g, x + 5 + k % 3 * 9, top + 8 + (k / 3 | 0) * 14, 4, 6, 120); x += bw; }
  box(g, 0, h * .76, w, h, ramp(g, 0, h * .76, 0, h, 86, 40));
}
function snow(g, w, h, t) { for (let i = 0; i < w * h / 420; i++) box(g, (seed(i) * w + Math.sin(t + i) * 5 + t * 5) % w, (seed(i + 90) * h + t * (12 + seed(i) * 14)) % h, 1 + (i % 5 === 0), 1 + (i % 5 === 0), 235); }

/* a point on the wall of the round courtroom */
function look(w, h, a, r, y) {
  let d = a - Scenery.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
  const z = r * Math.cos(d), f = Math.max(w * .62, h * .9);
  return z < .4 ? null : [w / 2 + f * r * Math.sin(d) / z, h * .46 - f * y / z, f / z, d];
}
const SEATS = { witness: 0, pros: 1.75, judge: Math.PI, dock: -1.45, def: -2.35 };

const Places = {
  title(g, w, h, t) {
    const cx = w / 2, by = h * .86, dw = Math.min(w * .24, h * .3), dh = h * .5;
    box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 6, 44));
    for (let r = 0; r < h / 15; r++) for (let c = -1; c < w / 30 + 1; c++) box(g, c * 30 + (r % 2) * 15, r * 15, 29, 14, 20 + seed(r * 40 + c) * 14 + r * 1.4);
    glow(g, cx, by - dh * .4, h * .75, 170, .5);
    for (const s of [-1, 1]) for (const k of [1.25, 2.3]) { const x = cx + s * dw * k, pw = dw * .26;
      box(g, x - pw, h * .1, pw * 2, by - h * .1, ramp(g, x - pw, 0, x + pw, 0, 96 / k, 22));
      for (let i = 0; i < 4; i++) box(g, x - pw + 3 + i * pw * .5, h * .14, 1, by - h * .2, 16);
      box(g, x - pw * 1.35, h * .08, pw * 2.7, h * .035, 112 / k); box(g, x - pw * 1.35, by - h * .04, pw * 2.7, h * .04, 100 / k); }
    poly(g, [[cx - dw - 9, by], [cx - dw - 9, by - dh - 9], [cx + dw + 9, by - dh - 9], [cx + dw + 9, by]], 90);
    box(g, cx - dw, by - dh, dw * 2, dh, 10);
    for (const s of [0, 1]) { const x = cx - dw + s * dw; box(g, x + 1, by - dh, dw - 2, dh, 38); for (let i = 0; i < 3; i++) { box(g, x + 6, by - dh + 7 + i * dh * .33, dw - 12, dh * .27, 20); box(g, x + 8, by - dh + 9 + i * dh * .33, dw - 14, dh * .27 - 3, 52); } }
    glow(g, cx, by - dh * .3, dh * .5, 255, .5 + Math.sin(t * 2) * .05); box(g, cx - 1, by - dh, 2, dh, 250);
    box(g, cx - 7, by - dh * .48, 3, 6, 190); box(g, cx + 5, by - dh * .48, 3, 6, 190);
    for (let i = 0; i < 6; i++) box(g, cx - dw * (1.5 + i * .35), by + i * h * .025, dw * (3 + i * .7), h * .026, 120 - i * 14);
    for (let i = 0; i < w * h / 190; i++) box(g, (seed(i) * w + t * 20) % w, (seed(i + 300) * h + t * (150 + seed(i) * 90)) % h, 1, 5, 120);
  },
  office(g, w, h, t) {
    const by = h * .72;
    box(g, 0, 0, w, h, ramp(g, 0, 0, w, 0, 66, 36)); box(g, 0, h * .45, w, h, ramp(g, 0, 0, w, 0, 42, 22)); box(g, 0, h * .45, w, 3, 86);
    const ww = Math.min(w * .32, h * .6), wx = w * .09;
    windowOn(g, wx, h * .1, ww, h * .36, t, 150);
    poly(g, [[wx, h * .56], [wx + ww, h * .56], [wx + ww * 1.7, h], [wx + ww * .3, h]], 'rgba(190,190,190,.10)');
    radiator(g, wx + ww * .12, h * .53, ww * .7, h * .16);
    coat(g, w * .9, h * .2, h / 210);
    const sx = w * .76; box(g, sx - 9, h * .1, 18, 18, 24); box(g, sx - 7, h * .1 + 2, 14, 14, 200);
    const a = t / 20; g.strokeStyle = grey(10); g.lineWidth = 1; g.beginPath(); g.moveTo(sx, h * .1 + 9); g.lineTo(sx + Math.sin(a) * 6, h * .1 + 9 - Math.cos(a) * 6); g.moveTo(sx, h * .1 + 9); g.lineTo(sx - 3, h * .1 + 6); g.stroke();
    box(g, 0, by + h * .08, w, h, ramp(g, 0, by, 0, h, 58, 12)); box(g, 0, by + h * .08, w, 2, 128);
    lamp(g, w * .7, by - h * .13, h / 220);
  },
  /* the strip above the desk */
  booth(g, w, h, t) {
    box(g, 0, 0, w, h, ramp(g, 0, 0, w, 0, 60, 32)); box(g, 0, h * .8, w, h * .2, 26);
    const ww = Math.min(w * .3, 120);
    windowOn(g, w * .05 + 6, h * .13, ww, h * .62, t, 150 + (8 - G.checks) * 7);
    coat(g, w * .68, h * .2, h / 78);
    lamp(g, w * .52, h * .32, h / 80);
    box(g, 0, h - 3, w, 3, 120);
  },
  court(g, w, h, t) {
    box(g, 0, 0, w, h * .46, ramp(g, 0, 0, 0, h * .46, 8, 30)); box(g, 0, h * .46, w, h * .6, ramp(g, 0, h * .46, 0, h, 24, 74));
    const N = 18, P = (a, r, y) => look(w, h, a, r, y), quad = (a, b, r, y0, y1, v) => {
      const p = [P(a, r, y0), P(b, r, y0), P(b, r, y1), P(a, r, y1)]; if (p.every(Boolean)) poly(g, p, v); };
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2 + .174, b = a + Math.PI * 2 / N, s = Math.PI * 2 / N;
      quad(a, b, 10, -2.4, 7.4, 34 + (i % 2) * 5);
      quad(a, b, 10, -2.4, -.4, 22); quad(a, b, 10, -.4, -.2, 96);
      quad(a, b, 10, 5.9, 6.2, 84); quad(a, b, 10, 6.2, 7.6, 24);
      if (i % 3 !== 1) { quad(a + s * .2, b - s * .2, 9.9, .5, 5.2, 72); quad(a + s * .25, b - s * .25, 9.88, .7, 5, 150 + Math.sin(t * .4 + i) * 10);
        quad(a + s * .48, a + s * .52, 9.86, .7, 5, 40); quad(a + s * .25, b - s * .25, 9.86, 2.7, 2.85, 40); }
      else { quad(a + s * .22, b - s * .22, 9.9, .2, 5.4, 16); quad(a + s * .3, b - s * .3, 9.88, .2, 5, 26); }
      quad(a - s * .1, a + s * .1, 9.5, -2.4, 6, ramp(g, 0, 0, 0, h, 96, 40)); quad(a - s * .15, a + s * .15, 9.45, 5.4, 6, 118);
    }
    // the gallery: rows of heads that never have faces
    for (let r = 0; r < 2; r++) for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2 + r * .05; if (Math.abs(Math.atan2(Math.sin(a - Math.PI), Math.cos(a - Math.PI))) < .5) continue;
      const p = P(a, 8.6 - r * .9, -.55 - r * .55 + Math.sin(t * .8 + i * 2) * .015); if (!p) continue; const k = p[2] * (.26 + seed(i) * .06);
      g.fillStyle = grey(12 + r * 5); g.beginPath(); g.arc(p[0], p[1], k, 0, 7); g.fill(); box(g, p[0] - k * 1.7, p[1] + k * .8, k * 3.4, k * 4, 12 + r * 5); }
    // light from the windows
    for (let i = 0; i < N; i += 3) { const a = i / N * 6.283 + .35, p = P(a, 9.8, 5), q = P(a + .24, 9.8, 5), r1 = P(a + .1, 4.4, -2.4), r2 = P(a + .5, 4.4, -2.4); if (p && q && r1 && r2) poly(g, [p, q, r2, r1], 'rgba(235,235,235,.055)'); }
    // the Judge: a bench, a curtain, a brass horn
    const j = P(SEATS.judge, 8, 1.6);
    if (j) { const k = j[2], x = j[0], y = j[1];
      box(g, x - k * 2.6, y - k * 4.2, k * 5.2, k * 5, 14); for (let i = -6; i < 7; i++) box(g, x + i * k * .4 - 1, y - k * 4.2, k * .16, k * 5, 40);
      const talk = $('#talk').classList.contains('who-judge') && Sound.cr ? Math.sin(t * 40) * .04 : 0;
      [[1.32, 28], [1.22, 176], [1.05, 90], [.86, 150], [.6, 60], [.4, 120], [.24, 8]].forEach(([r, v]) => { g.fillStyle = grey(v); g.beginPath(); g.arc(x, y - k * .4, k * r * (1 + talk), 0, 7); g.fill(); });
      if (Scenery.open) {                                              // a chair, a robe that sits up straight, and a machine
        box(g, x - k * 2.6, y - k * 4.2, k * 5.2, k * 5.3, 46); glow(g, x + k * .8, y - k * .9, k * 2.4, 245, .85);
        for (const q of [-1, 1]) for (let i = 0; i < 4; i++) box(g, x + q * k * (2.0 + i * .22) - k * .1, y - k * 4.2, k * .2, k * 5.2, i % 2 ? 40 : 12);
        box(g, x - k * 1.6, y - k * 1.55, k * 1.8, k * 2.6, 74); box(g, x - k * 1.74, y - k * 1.7, k * .16, k * 2.8, 150); box(g, x + k * .18, y - k * 1.7, k * .16, k * 2.8, 150); box(g, x - k * 1.74, y - k * 1.76, k * 2.08, k * .18, 176);
        poly(g, [[x - k * 1.52, y + k], [x - k * 1.42, y - k * .52], [x - k * 1.02, y - k * 1.04], [x - k * .7, y - k * 1.14], [x - k * .38, y - k * 1.04], [x + k * .02, y - k * .52], [x + k * .12, y + k]], 8); poly(g, [[x - k * .9, y - k * 1.1], [x - k * .7, y - k * .3], [x - k * .5, y - k * 1.1]], 88);
        box(g, x + k * .55, y - k * .02, k * 1.42, k * 1.1, 96); box(g, x + k * .5, y - k * .06, k * 1.52, k * .1, 190); box(g, x + k * .62, y - k * .78, k * 1.02, k * .72, 186); box(g, x + k * .62, y - k * .22, k * 1.02, k * .08, 70);
        for (const dx of [.88, 1.38]) { g.fillStyle = grey(26); g.beginPath(); g.arc(x + k * dx, y - k * .5, k * .2, 0, 7); g.fill(); for (let i = 0; i < 3; i++) { const a = t * 2.4 + i * 2.09; box(g, x + k * dx + Math.cos(a) * k * .11 - 1, y - k * .5 + Math.sin(a) * k * .11 - 1, 2, 2, 235); } }
        cup(g, x + k * 1.82, y - k * .28, k / 66, t); }
      box(g, x - k * 3.4, y + k * 1, k * 6.8, k * 4, 58); box(g, x - k * 3.6, y + k * .9, k * 7.2, k * .28, 142); for (let i = -3; i < 3; i++) box(g, x + i * k + k * .15, y + k * 1.5, k * .7, k * 2, 34); }
    // the dock, and the Defender's bench
    const d = P(SEATS.dock, 6, -1.9); if (d) { const k = d[2] / 24; if (Case().dock === 'coat') { glow(g, d[0], d[1] - k * 56, k * 62, 235, .62); box(g, d[0] - 1, d[1] - k * 98, 2, k * 8, 120); coat(g, d[0], d[1] - k * 88, k * 1.12); } if (!CAST[Case().dock]?.face) for (let i = -4; i <= 4; i++) { box(g, d[0] + i * k * 9 - 1, d[1] - k * 98, Math.max(2, k * 1.6), k * 104, 8); box(g, d[0] + i * k * 9 - 1, d[1] - k * 98, 1, k * 104, 110); } box(g, d[0] - k * 42, d[1] - k * 32, k * 84, k * 40, 48); box(g, d[0] - k * 44, d[1] - k * 34, k * 88, k * 4, 130); }
    const f = P(SEATS.def, 6, -1.9); if (f) { const k = f[2] / 21; box(g, f[0] - k * 40, f[1] - k * 20, k * 80, k * 40, 44); box(g, f[0] - k * 42, f[1] - k * 22, k * 84, k * 4, 128); }
  },
  /* desks and streets of the evening */
  verdict(g, w, h, t) {
    box(g, 0, 0, w, h, 9); glow(g, w / 2, h * .42, Math.max(w, h) * .56, 120, .8);
    for (let y = 0; y < h; y += 13) box(g, 0, y + seed(y) * 4, w, 1, 'rgba(0,0,0,.35)');
  },
  boarded(g, w, h, t) { street(g, w, h, t); shop(g, w, h, t, true); snow(g, w, h, t); },
  /* in front of the gate */
  outside(g, w, h, t) { street(g, w, h, t); },
  doorstep(g, w, h, t) {
    box(g, 0, 0, w, h, 26); for (let r = 0; r < h / 12; r++) for (let c = -1; c < w / 24 + 1; c++) box(g, c * 24 + (r % 2) * 12, r * 12, 23, 11, 28 + seed(r * 31 + c) * 14);
    const cx = w / 2, dw = Math.min(w * .5, h * .5), y = h * .74; box(g, cx - dw / 2 - 6, 0, dw + 12, y, 74); box(g, cx - dw / 2, 0, dw, y, 40);
    for (let i = 0; i < 2; i++) { box(g, cx - dw * .4, h * .05 + i * h * .34, dw * .8, h * .28, 22); box(g, cx - dw * .4 + 2, h * .05 + i * h * .34 + 2, dw * .8 - 3, h * .28 - 3, 50); }
    box(g, cx + dw * .36, h * .36, 5, 5, 200); box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 116, 50)); box(g, 0, y, w, 2, 160);
    glow(g, cx, y + h * .08, h * .3, 220, .4);
    const s = h / 200, ly = y + h * .1; g.fillStyle = grey(205); g.beginPath(); g.ellipse(cx, ly, 34 * s, 15 * s, 0, 0, 7); g.fill(); poly(g, [[cx - 40 * s, ly + 17 * s], [cx - 33 * s, ly], [cx + 33 * s, ly], [cx + 40 * s, ly + 17 * s]], 232);
    g.fillStyle = grey(134); g.beginPath(); g.ellipse(cx, ly - 4 * s, 28 * s, 11 * s, 0, Math.PI, 0); g.fill(); for (let i = -1; i < 2; i++) poly(g, [[cx + i * 14 * s - 5 * s, ly - 6 * s], [cx + i * 14 * s + 4 * s, ly - 12 * s], [cx + i * 14 * s + 6 * s, ly - 11 * s], [cx + i * 14 * s - 3 * s, ly - 5 * s]], 230);
    for (let i = 0; i < 4; i++) glow(g, cx + Math.sin(t + i) * 5 + (i - 1.5) * 13, ly - 20 * s - i * 6, 10 * s, 210, .22); snow(g, w, h, t);
  },
  secondcup(g, w, H, t) {
    const h = Math.min(H, w * 1.15);
    box(g, 0, 0, w, H, ramp(g, 0, 0, w, 0, 14, 40)); const cx = w / 2, y = H * .6; windowOn(g, cx - h * .4, y - h * .54, h * .3, h * .36, t, 110);
    box(g, 0, y, w, H, ramp(g, 0, y, 0, H, 92, 24)); box(g, 0, y, w, 2, 160); lamp(g, cx + h * .34, y - h * .24, h / 190);
    poly(g, [[cx - h * .34, y + 4], [cx - h * .28, y - h * .14], [cx - h * .16, y - h * .2], [cx - h * .02, y - h * .14], [cx + h * .02, y + 4]], 12);   // someone asleep, one hopes
    g.fillStyle = grey(16); g.beginPath(); g.ellipse(cx - h * .03, y - h * .045, h * .065, h * .055, .3, 0, 7); g.fill(); poly(g, [[cx - h * .1, y + 2], [cx + h * .15, y + 1], [cx + h * .16, y + 7], [cx - h * .1, y + 9]], 14);
    cup(g, cx + h * .24, y - h * .04, h / 190, t);
  },
  stacks(g, w, h, t) {
    box(g, 0, 0, w, h, 8); const cx = w / 2, cy = h * .42;
    for (let i = 7; i > 0; i--) for (const s of [-1, 1]) { const a = h * 1.1 / i, b = h * 1.1 / (i + 1), v = 74 - i * 7;
      poly(g, [[cx + s * a, cy - a * .9], [cx + s * b, cy - b * .9], [cx + s * b, cy + b * .9], [cx + s * a, cy + a * .9]], v * .5);
      for (let r = 0; r < 5; r++) { const k = -.8 + r * .36; if (i === 2 && s === 1 && r === 2) continue; poly(g, [[cx + s * a * .99, cy + a * k], [cx + s * b * 1.02, cy + b * k], [cx + s * b * 1.02, cy + b * (k + .28)], [cx + s * a * .99, cy + a * (k + .28)]], v + r % 2 * 14 + 14); } }
    glow(g, cx, cy, h * .4, 150, .5); if (!(G.day > 8) || (G.day === 9 && G.scene !== 'evening' && G.scene !== 'week')) archivist(g, cx, cy + h * .24, h / 330, 8); glow(g, cx, h * .1, h * .5, 200, .25);
  },
  key(g, w, h, t) {
    box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 40, 66)); for (let y = 0; y < h; y += 11) box(g, 0, y + seed(y) * 5, w, 1, 28); const cx = w / 2, cy = h * .42, s = h / 170; glow(g, cx, cy, h * .55, 225, .6);
    g.strokeStyle = grey(8); g.lineWidth = 8 * s; g.beginPath(); g.arc(cx - 26 * s, cy, 13 * s, 0, 7); g.stroke(); box(g, cx - 13 * s, cy - 4 * s, 58 * s, 8 * s, 8); box(g, cx + 30 * s, cy, 6 * s, 15 * s, 8); box(g, cx + 40 * s, cy, 5 * s, 11 * s, 8); box(g, cx - 12 * s, cy - 3 * s, 54 * s, 2 * s, 120);
    for (let i = 0; i < 5; i++) { g.strokeStyle = grey(14); g.lineWidth = 1.4; g.beginPath(); g.ellipse(cx + 76 * s, cy + 16 * s, (3 + i * 2.6) * s, (4 + i * 3.6) * s, .3, .4 + i * .1, 5.7); g.stroke(); }
  },
  sea(g, w, h, t) {
    const y = h * .56, s = Math.min(h / 210, w / 260), rx = w * .74, ago = (performance.now() - Scenery.tolled) / 1000;
    box(g, 0, 0, w, h, ramp(g, 0, 0, 0, y, 20, 66)); water(g, w, h, y, t);
    for (let r = 0; r < 3; r++) { const k = ago * 60 * s - r * 13 * s; if (k > 0 && ago < 1.5) { g.strokeStyle = `rgba(230,230,230,${.6 * (1 - ago / 1.5)})`; g.lineWidth = 1.5; g.beginPath(); g.arc(rx, y - 26 * s, k, 0, 7); g.stroke(); } }
    poly(g, [[rx - 64 * s, y + 8 * s], [rx - 40 * s, y - 5 * s], [rx - 30 * s, y + 2 * s], [rx - 12 * s, y - 12 * s], [rx + 9 * s, y - 9 * s], [rx + 20 * s, y + 1], [rx + 42 * s, y - 8 * s], [rx + 72 * s, y + 9 * s]], 10);
    poly(g, [[rx - 13 * s, y - 9 * s], [rx - 3 * s, y - 45 * s], [rx + 3 * s, y - 45 * s], [rx + 13 * s, y - 9 * s], [rx + 10 * s, y - 9 * s], [rx, y - 40 * s], [rx - 10 * s, y - 9 * s]], 20);
    g.save(); g.translate(rx, y - 38 * s); g.rotate(ago < 1.4 ? Math.sin(ago * 9) * .5 * (1 - ago / 1.4) : 0); poly(g, [[-2 * s, 0], [2 * s, 0], [5 * s, 12 * s], [8 * s, 16 * s], [-8 * s, 16 * s], [-5 * s, 12 * s]], ago < 1.4 ? 210 : 96); g.restore();
    const bx = w * .1 + Math.min(1, (Scenery.sail || 0)) * w * .4, by = y + 6 * s + Math.sin(t) * 1.5;
    poly(g, [[bx - 40 * s, by - 9 * s], [bx + 44 * s, by - 12 * s], [bx + 34 * s, by + 6 * s], [bx - 34 * s, by + 6 * s]], 13); box(g, bx - 26 * s, by - 26 * s, 20 * s, 16 * s, 16); box(g, bx - 18 * s, by - 40 * s, 6 * s, 15 * s, 16); box(g, bx + 18 * s, by - 34 * s, 2 * s, 24 * s, 16); box(g, bx - 22 * s, by - 21 * s, 4 * s, 4 * s, 240); glow(g, bx + 19 * s, by - 34 * s, 11 * s, 250, .8); glow(g, bx - 20 * s, by - 19 * s, 9 * s, 240, .5);
    fog(g, w, h, t, .34);
  },
  point(g, w, h, t) { point(g, w, h, t, true); },
  pointdark(g, w, h, t) { point(g, w, h, t, false); fog(g, w, h, t, .16); },
  /* the lower stairs, seen from the top. The line of light is under a door. */
  stairs(g, w, h, t) {
    const cx = w / 2, m = Math.min(h, w * 1.05), top = h * .98, N = 19, at = i => { const k = Math.pow(1 - i / (N + 2), 1.9); return [m * (.1 + k * .82), h * .3 + (top - h * .3) * k]; };
    box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 7, 26));
    for (const s of [-1, 1]) { const a = at(0), b = at(N); poly(g, [[cx + s * a[0], h], [cx + s * w, h], [cx + s * w, 0], [cx + s * b[0], h * .06], [cx + s * b[0], b[1]]], s < 0 ? 30 : 22); }
    for (let i = 0; i < N; i++) { const a = at(i), b = at(i + 1), v = 74 * Math.pow(1 - i / N, 1.5) + 12, broken = i === N - 3;
      poly(g, [[cx - a[0], a[1]], [cx + a[0], a[1]], [cx + b[0], b[1]], [cx - b[0], b[1]]], v); box(g, cx - a[0], a[1], a[0] * 2, Math.max(1, (a[1] - b[1]) * .34), v * 1.6);
      if (broken) poly(g, [[cx + a[0] * .1, a[1] - 1], [cx + a[0] * .46, a[1] - 1], [cx + a[0] * .3, a[1] + 3]], 5); }
    const d = at(N), dh = m * .16; box(g, cx - d[0] * .8, d[1] - dh, d[0] * 1.6, dh, 15); box(g, cx - d[0] * .7, d[1] - dh * .94, d[0] * 1.4, dh * .94, 24);
    if (Scenery.underdoor) { box(g, cx - d[0] * .7, d[1] - 2, d[0] * 1.4, 2, 255); glow(g, cx, d[1], m * .16, 230, .55 + Math.sin(t * 9) * .04); }
    box(g, cx - m * .86, h * .5, 3, h * .5, 40); poly(g, [[cx - m * .9, h * .62], [cx - at(N)[0] * 1.05, d[1] - dh * .7], [cx - at(N)[0] * 1.05, d[1] - dh * .66], [cx - m * .9, h * .66]], 62);
  },
  cells(g, w, h, t) {
    const n = Math.max(3, Math.round(w / (h * .52))), cw = w / n, y = h * .14, b = h * .8; box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 26, 48));
    for (let r = 0; r < h / 14; r++) for (let c = -1; c < w / 28 + 1; c++) box(g, c * 28 + (r % 2) * 14, r * 14, 27, 13, 32 + seed(r * 17 + c) * 12);
    for (let i = 0; i < n; i++) { const x = i * cw + cw * .14, ww = cw * .72, open = i === (n >> 1); box(g, x - 4, y - 4, ww + 8, b - y + 4, 78); box(g, x, y, ww, b - y, ramp(g, 0, y, 0, b, 6, 24));
      windowOn(g, x + ww * .3, y + 14, ww * .4, h * .12, t, 120); box(g, x + ww * .1, b - h * .12, ww * .8, 4, 66);
      if (!open || G.verdict !== 'pending') for (let k = 0; k <= 6; k++) { box(g, x + k * ww / 6 - 1, y, 3, b - y, 16); box(g, x + k * ww / 6 - 1, y, 1, b - y, 124); }
      else for (let k = 0; k <= 6; k++) box(g, x - 5 - k * 3, y + k * 2, 2, b - y - k * 2, 110);
      box(g, x, y + (b - y) * .5, open && G.verdict === 'pending' ? 0 : ww, 5, 60); }
    box(g, 0, b, w, h, ramp(g, 0, b, 0, h, 92, 34)); box(g, 0, b, w, 2, 130); glow(g, w / 2, h * .1, h * .5, 210, .35);
  },
  dyeworks(g, w, h, t) {
    box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 18, 58)); const y = h * .66;
    for (let i = 0; i < 4; i++) glow(g, w * (.14 + i * .25), h * .1, h * .34, 200, .4);
    for (let i = 0; i < Math.ceil(w / 34); i++) { const x = i * 34 + 4, sw = Math.sin(t * .7 + i * .8) * 3, len = h * (.2 + seed(i + 2) * .2); box(g, x - 4, h * .07, 34, 2, 100); poly(g, [[x, h * .07], [x + 24, h * .07], [x + 24 + sw, h * .07 + len], [x + sw, h * .07 + len + 3]], [120, 60, 150, 88][i % 4]); box(g, x + 7, h * .07, 1, len, 40); }
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 76, 24));
    for (let i = 0, n = Math.ceil(w / (h * .5)); i < n; i++) { const x = (i + .5) * w / n, r = h * .19; poly(g, [[x - r, y - h * .06], [x + r, y - h * .06], [x + r * .86, y + h * .17], [x - r * .86, y + h * .17]], 44); for (let k = -2; k < 3; k++) box(g, x + k * r * .4, y - h * .05, 2, h * .21, 22);
      box(g, x - r, y - h * .02, r * 2, 3, 104); g.fillStyle = grey(16); g.beginPath(); g.ellipse(x, y - h * .06, r, h * .035, 0, 0, 7); g.fill(); g.fillStyle = grey(i % 2 ? 150 : 88); g.beginPath(); g.ellipse(x, y - h * .055, r * .88, h * .026, 0, 0, 7); g.fill();
      for (let k = 0; k < 5; k++) glow(g, x + Math.sin(t * .8 + k * 1.7 + i) * r * .5, y - h * .1 - ((t * 11 + k * 17) % (h * .4)), h * (.05 + k * .012), 190, .2); }
  },
  /* a Sunday, for once */
  tram(g, w, h, t) {
    box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h * .7, 176, 112)); const y = h * .76, m = Math.min(h, w * .9);
    for (let i = 0, x = -10; x < w; i++) { const bw = 34 + seed(i + 21) * 34, top = h * (.12 + seed(i + 5) * .2); box(g, x, top, bw, h, 74 + seed(i + 2) * 30); box(g, x, top, bw, 2, 150); for (let k = 0; k < 18; k++) { const wx = x + 6 + k % 3 * 11, wy = top + 9 + (k / 3 | 0) * 15; if (wx < x + bw - 7) box(g, wx, wy, 6, 8, seed(i * 9 + k) > .5 ? 40 : 190); } x += bw + 1; }
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 150, 92)); box(g, 0, y, w, 2, 200); box(g, 0, h * .87, w, 2, 60); box(g, 0, h * .92, w, 2, 60);
    const tw = m * .95, x = w * .5 - tw / 2 + Math.sin(t * .22) * w * .3, ty = y - m * .27; box(g, 0, h * .2, w, 1, 50); poly(g, [[x + tw * .5, ty], [x + tw * .42, h * .2], [x + tw * .44, h * .2], [x + tw * .52, ty]], 30);
    box(g, x, ty, tw, m * .3, 34); box(g, x, ty, tw, 4, 120); box(g, x, ty + m * .19, tw, 3, 150); for (let i = 0; i < 7; i++) { box(g, x + tw * (.035 + i * .137), ty + m * .045, tw * .11, m * .12, 205); if (seed(i + 60) > .45) { g.fillStyle = grey(44); g.beginPath(); g.arc(x + tw * (.09 + i * .137), ty + m * .115, m * .025, 0, 7); g.fill(); box(g, x + tw * (.055 + i * .137), ty + m * .135, tw * .07, m * .03, 44); } }
    for (const k of [.2, .8]) { g.fillStyle = grey(14); g.beginPath(); g.arc(x + tw * k, ty + m * .31, m * .035, 0, 7); g.fill(); } snow(g, w, h, t);
  },
  /* the corridor outside the office, before and after */
  bench(g, w, h, t, after) {
    const s = h / 200, y = h * .8, dw = h * .34, dx = Math.min(w - dw * 1.12, w / 2 + h * .5), bw = Math.min(h * .95, dx - 14 * s), bx = dx - bw - h * .06, sy = y - 30 * s;
    box(g, 0, 0, w, h, ramp(g, 0, 0, w, 0, 44, 66)); box(g, 0, h * .46, w, h, ramp(g, 0, 0, w, 0, 24, 40)); box(g, 0, h * .46, w, 2 * s, 96); for (let x = 6 * s; x < w; x += 24 * s) box(g, x, h * .5, 1, y - h * .5, 14);
    if (w > h) windowOn(g, w * .06, h * .1, h * .28, h * .27, t, 130);
    glow(g, dx - h * .1, -h * .05, h * .8, 220, .42); box(g, dx - h * .1 - 1, 0, 2, h * .05, 20); poly(g, [[dx - h * .1 - 13 * s, h * .08], [dx - h * .1 + 13 * s, h * .08], [dx - h * .1 + 6 * s, h * .045], [dx - h * .1 - 6 * s, h * .045]], 235);
    box(g, dx - 5 * s, h * .13 - 5 * s, dw + 10 * s, y - h * .13 + 5 * s, 84); box(g, dx, h * .13, dw, y - h * .13, 44); box(g, dx + dw * .08, h * .18, dw * .84, h * .22, ramp(g, 0, h * .18, 0, h * .4, 178, 132)); box(g, dx + dw * .14, h * .46, dw * .72, h * .26, 34);
    g.fillStyle = grey(22); g.font = `${dw * .1 | 0}px Dela`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXAMINER', dx + dw / 2, h * .29); box(g, dx + dw * .1, h * .49, 5 * s, 5 * s, 205);
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 96, 34)); box(g, 0, y, w, 2, 140);
    for (let i = 0; i < 3; i++) box(g, bx, sy - (12 + i * 10) * s, bw, 6 * s, 58 + i * 14); box(g, bx, sy, bw, 6 * s, 132); box(g, bx, sy + 6 * s, bw, 3 * s, 20);
    for (const k of [.05, .5, .93]) { box(g, bx + bw * k, sy - 38 * s, 4 * s, 38 * s, 34); box(g, bx + bw * k, sy + 6 * s, 5 * s, 27 * s, 24); }
    if (!after) return;
    const tx = bx + bw * .8, ty = sy - 2 * s; box(g, tx - 24 * s, ty, 48 * s, 3 * s, 215); box(g, tx - 26 * s, ty - 2 * s, 3 * s, 4 * s, 215); box(g, tx + 23 * s, ty - 2 * s, 3 * s, 4 * s, 215);
    for (const k of [-12, 10]) { poly(g, [[tx + (k - 7) * s, ty - 11 * s], [tx + (k + 7) * s, ty - 11 * s], [tx + (k + 5) * s, ty], [tx + (k - 5) * s, ty]], 236); box(g, tx + (k - 7) * s, ty - 11 * s, 14 * s, 2 * s, 60); }
  },
  benchafter(g, w, h, t) { Places.bench(g, w, h, t, true); },
  /* the canteen, from this side of it. The tin is on the top shelf */
  hatch(g, w, h, t) {
    const s = h / 200, ow = Math.min(w * .74, h * 1.05), x = w / 2 - ow / 2, y = h * .17, b = h * .68;
    box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 40, 24)); for (let r = 0; r < h / (10 * s); r++) for (let c = -1; c < w / (20 * s) + 1; c++) box(g, (c * 20 + r % 2 * 10) * s, r * 10 * s, 19 * s, 9 * s, 34 + seed(r * 23 + c) * 12);
    box(g, x - 6 * s, y - 6 * s, ow + 12 * s, b - y + 6 * s, 16); box(g, x, y, ow, b - y, ramp(g, 0, y, 0, b, 172, 104)); glow(g, w / 2, y + h * .08, h * .5, 240, .5);
    for (let i = 0; i < 4; i++) { box(g, x, y + i * 5 * s, ow, 4 * s, 58 + i * 6); }
    for (const [k, n] of [[.44, 9], [.66, 11]]) { const sy = y + (b - y) * k; box(g, x + 6 * s, sy, ow - 12 * s, 3 * s, 48); for (let i = 0; i < n; i++) { const cx = x + 14 * s + i * (ow - 28 * s) / (n - 1); if (seed(i * 7 + n) > .24) poly(g, [[cx - 5 * s, sy - 9 * s], [cx + 5 * s, sy - 9 * s], [cx + 4 * s, sy], [cx - 4 * s, sy]], i % 3 ? 206 : 150); } }
    const tx = x + ow * .86, ty = y + (b - y) * .44; box(g, tx - 9 * s, ty - 20 * s, 18 * s, 20 * s, 52); box(g, tx - 10 * s, ty - 22 * s, 20 * s, 4 * s, 84); box(g, tx - 7 * s, ty - 14 * s, 14 * s, 6 * s, 220);
    const kx = x + ow * .14, ky = b - 2 * s; g.fillStyle = grey(26); g.beginPath(); g.ellipse(kx, ky - 13 * s, 17 * s, 14 * s, 0, 0, 7); g.fill(); box(g, kx - 5 * s, ky - 31 * s, 10 * s, 5 * s, 26); poly(g, [[kx + 12 * s, ky - 16 * s], [kx + 27 * s, ky - 27 * s], [kx + 30 * s, ky - 24 * s], [kx + 14 * s, ky - 8 * s]], 26);
    for (let i = 0; i < 6; i++) glow(g, kx + (31 + Math.sin(t * 1.1 + i) * 4) * s, ky - (30 + i * 8 + t * 6 % 8) * s, (5 + i * 1.8) * s, 235, .3 - i * .04);
    box(g, x - 12 * s, b, ow + 24 * s, 7 * s, 178); box(g, x - 12 * s, b + 7 * s, ow + 24 * s, 3 * s, 14); g.fillStyle = grey(196); g.font = `${11 * s | 0}px Dela`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CANTEEN', w / 2, h * .085);
    const px = Math.min(w - 26 * s, x + ow + 12 * s), py = h * .3; box(g, px, py, 22 * s, 30 * s, 210); for (let i = 0; i < 4; i++) box(g, px + 3 * s, py + (5 + i * 4) * s, (i === 3 ? 9 : 16) * s, 1, 60); g.fillStyle = grey(74); g.beginPath(); g.arc(px + 16 * s, py + 24 * s, 3.4 * s, 0, 7); g.fill(); box(g, px + 10 * s, py - 2 * s, 3 * s, 3 * s, 20);
    box(g, 0, h * .9, w, h, ramp(g, 0, h * .9, 0, h, 70, 34)); box(g, 0, h * .9, w, 2, 110);
  },
  /* where people are when they aren't in court */
  atelier(g, w, h, t) {
    const s = h / 200, y = h * .74, m = Math.min(w, h * 1.5), x0 = w / 2 - m / 2; box(g, 0, 0, w, h, ramp(g, 0, 0, w, 0, 58, 34)); for (let x = 0; x < w; x += 16 * s) box(g, x, 0, 1, y, 28);
    windowOn(g, w / 2 - h * .24, h * .1, h * .48, h * .4, t, 150); for (const k of [-1, 1]) { const x = w / 2 + k * h * .3; poly(g, [[x - k * h * .1, h * .05], [x + k * h * .1, h * .05], [x + k * h * .13, h * .6], [x + k * h * .01, h * .58]], 118); for (let i = 0; i < 3; i++) box(g, x + (i - 1) * 7 * s, h * .07, 2, h * .5, 84); }
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 98, 38)); box(g, 0, y, w, 2, 160);
    const mx = x0 + m * .16, my = y; box(g, mx - 26 * s, my - 5 * s, 52 * s, 5 * s, 18); box(g, mx + 12 * s, my - 32 * s, 9 * s, 28 * s, 20); box(g, mx - 22 * s, my - 34 * s, 43 * s, 9 * s, 20); box(g, mx - 22 * s, my - 26 * s, 7 * s, 12 * s, 20); box(g, mx - 19 * s, my - 14 * s, 1, 10 * s, 190); g.strokeStyle = grey(60); g.lineWidth = 2 * s; g.beginPath(); g.arc(mx + 25 * s, my - 26 * s, 8 * s, 0, 7); g.stroke();
    const dx = x0 + m * .86; poly(g, [[dx - 13 * s, y - 62 * s], [dx + 13 * s, y - 62 * s], [dx + 10 * s, y - 34 * s], [dx + 17 * s, y - 8 * s], [dx - 17 * s, y - 8 * s], [dx - 10 * s, y - 34 * s]], 150); box(g, dx - 1.5 * s, y - 8 * s, 3 * s, 30 * s, 24); box(g, dx - 3 * s, y - 70 * s, 6 * s, 8 * s, 120); poly(g, [[dx - 13 * s, y - 62 * s], [dx, y - 62 * s], [dx - 3 * s, y - 8 * s], [dx - 17 * s, y - 8 * s], [dx - 10 * s, y - 34 * s]], 96);
    lamp(g, x0 + m * .34, y - 48 * s, s);
  },
  ward(g, w, h, t) {
    const y = h * .76, s = h / 200; box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 24, 60)); box(g, 0, h * .5, w, y - h * .5, ramp(g, 0, h * .5, 0, y, 74, 54)); box(g, 0, h * .5, w, 2, 120);
    for (let i = 0, n = Math.ceil(w / (h * .5)); i < n; i++) windowOn(g, (i + .5) * w / n - h * .09, h * .1, h * .18, h * .26, t, 105);
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 104, 40)); box(g, 0, y, w, 2, 150);
    for (let i = 0, bw = h * .46, n = Math.ceil(w / (bw * 1.16)) + 1; i < n; i++) { const x = i * bw * 1.16 - bw * .3, b = y + 8 * s; box(g, x, b - 44 * s, 3 * s, 50 * s, 170); box(g, x + bw - 3 * s, b - 32 * s, 3 * s, 38 * s, 170); for (let k = 0; k < 4; k++) box(g, x, b - (42 - k * 6) * s, 1, 6 * s, 150);
      box(g, x + 3 * s, b - 20 * s, bw - 6 * s, 11 * s, 186); poly(g, [[x + 22 * s, b - 20 * s], [x + 30 * s, b - 27 * s], [x + bw * .7, b - 25 * s], [x + bw - 4 * s, b - 20 * s]], i === n - 2 ? 186 : 148); g.fillStyle = grey(232); g.beginPath(); g.ellipse(x + 13 * s, b - 22 * s, 9 * s, 5 * s, 0, 0, 7); g.fill(); if (i !== n - 2) { g.fillStyle = grey(70); g.beginPath(); g.arc(x + 14 * s, b - 26 * s, 5 * s, 0, 7); g.fill(); } }
    lamp(g, w * .5, h * .47, s * .9);
  },
  bakery(g, w, h, t) {
    const s = h / 200, y = h * .74, m = Math.min(w, h * 1.6), x0 = w / 2 - m / 2; box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 50, 84)); for (let r = 0; r < y / (9 * s); r++) for (let c = -1; c < w / (18 * s) + 1; c++) box(g, (c * 18 + r % 2 * 9) * s, r * 9 * s, 17 * s, 8 * s, 56 + seed(r * 19 + c) * 18);
    const ox = x0 + m * .2; g.fillStyle = grey(24); g.beginPath(); g.arc(ox, y - 34 * s, 34 * s, Math.PI, 0); g.fill(); box(g, ox - 34 * s, y - 34 * s, 68 * s, 34 * s, 24); const f = 1 + Math.sin(t * 7) * .06 + Math.sin(t * 3.1) * .05; g.fillStyle = grey(236); g.beginPath(); g.arc(ox, y - 30 * s, 22 * s, Math.PI, 0); g.fill(); box(g, ox - 22 * s, y - 30 * s, 44 * s, 18 * s, 236); glow(g, ox, y - 24 * s, 90 * s * f, 255, .6); for (let i = 0; i < 3; i++) { g.fillStyle = grey(96); g.beginPath(); g.ellipse(ox + (i - 1) * 13 * s, y - 14 * s, 6 * s, 4 * s, 0, Math.PI, 0); g.fill(); }
    for (const k of [.24, .44]) { box(g, x0 + m * .5, h * k + 14 * s, m * .46, 3 * s, 30); for (let i = 0; i < 7; i++) { const lx = x0 + m * .53 + i * m * .062, v = 150 + seed(i + k * 9) * 60; g.fillStyle = grey(v); g.beginPath(); g.ellipse(lx, h * k + 13 * s, 7 * s, (i % 3 ? 5 : 8) * s, 0, Math.PI, 0); g.fill(); box(g, lx - 3 * s, h * k + 8 * s, 6 * s, 1, v * .6); } }
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 168, 78)); box(g, 0, y, w, 3, 220); for (let i = 0; i < 40; i++) box(g, seed(i + 3) * w, y + 5 + seed(i + 50) * h * .2, 1 + seed(i) * 3, 1, 236);
    for (let i = 0; i < 3; i++) { const kx = x0 + m * (.66 + i * .07); poly(g, [[kx, y - 27 * s], [kx + 5 * s, y - 24 * s], [kx + 5 * s, y - 4 * s], [kx, y - 4 * s]], 205); box(g, kx, y - 4 * s, 5 * s, 8 * s, 20); }
  },
  library(g, w, h, t) {
    const s = h / 200, y = h * .72; box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 16, 44));
    for (let r = 0; r < 5; r++) { const sy = h * .06 + r * h * .13; box(g, 0, sy + h * .115, w, 3 * s, 70); for (let x = 2, i = 0; x < w; i++) { const bw = (3 + seed(i * 3 + r * 41) * 5) * s, bh = h * (.07 + seed(i + r * 17) * .04); if (seed(i * 7 + r) > .07) box(g, x, sy + h * .115 - bh, bw - 1, bh, 34 + seed(i + r * 29) * 74); x += bw; } }
    for (let x = w * .02; x < w; x += h * .62) box(g, x, 0, 6 * s, y, 26);
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 88, 30)); box(g, 0, y, w, 2, 150);
    for (let i = 0, n = Math.max(2, Math.round(w / (h * .6))); i < n; i++) { const x = (i + .5) * w / n; glow(g, x, y - 20 * s, 62 * s, 235, .5); poly(g, [[x - 15 * s, y - 24 * s], [x + 15 * s, y - 24 * s], [x + 11 * s, y - 33 * s], [x - 11 * s, y - 33 * s]], 120); box(g, x - 13 * s, y - 24 * s, 26 * s, 2 * s, 250); box(g, x - 1, y - 24 * s, 2, 22 * s, 30); box(g, x - 7 * s, y - 3 * s, 14 * s, 3 * s, 24); box(g, x + 22 * s, y - 5 * s, 20 * s, 5 * s, 130); box(g, x + 24 * s, y - 9 * s, 17 * s, 4 * s, 84); }
  },
  supper(g, w, h, t) {
    const s = h / 200, y = h * .76, m = Math.min(w, h * 1.5), x0 = w / 2 - m / 2; box(g, 0, 0, w, h, ramp(g, 0, 0, w, 0, 40, 26)); box(g, 0, h * .52, w, y, 20); box(g, 0, h * .52, w, 2, 80);
    windowOn(g, w / 2 - h * .34, h * .09, h * .68, h * .36, t, 135); g.fillStyle = grey(44); g.font = `${13 * s | 0}px Dela`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(w / 2, h * .2); g.scale(-1, 1); g.fillText('SOUP', 0, 0); g.restore();
    for (const k of [.12, .88]) { const x = x0 + m * k; box(g, x - 1, 0, 2, h * .2, 14); poly(g, [[x - 5 * s, h * .2], [x + 5 * s, h * .2], [x + 14 * s, h * .27], [x - 14 * s, h * .27]], 60); box(g, x - 12 * s, h * .27, 24 * s, 2 * s, 250); glow(g, x, h * .3, 76 * s, 235, .5); }
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 126, 50)); box(g, 0, y, w, 3, 190);
    for (const k of [.24, .76]) { const x = x0 + m * k; g.fillStyle = grey(224); g.beginPath(); g.ellipse(x, y + 5 * s, 19 * s, 5 * s, 0, 0, 7); g.fill(); g.fillStyle = grey(110); g.beginPath(); g.ellipse(x, y + 3 * s, 13 * s, 3 * s, 0, 0, 7); g.fill(); for (let i = 0; i < 4; i++) glow(g, x + Math.sin(t + i + k * 9) * 4 * s, y - (6 + i * 8 + t * 5 % 8) * s, (6 + i * 1.6) * s, 215, .24 - i * .04); }
    const cx = w / 2; box(g, cx - 2 * s, y - 20 * s, 4 * s, 20 * s, 215); poly(g, [[cx - 2 * s, y - 21 * s], [cx + 2 * s, y - 21 * s], [cx + Math.sin(t * 5) * s, y - 30 * s]], 255); glow(g, cx, y - 25 * s, 44 * s, 245, .5);
  },
  roof(g, w, h, t) {
    const s = h / 200, y = h * .74; city(g, 0, 0, w, y, t, 104);
    for (let i = 0; i < w / 7; i++) { const x = seed(i + 71) * w, ry = h * (.42 + seed(i + 13) * .28); box(g, x, ry, 2, 2, 150 + seed(i) * 105); }
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 70, 26)); box(g, 0, y - 13 * s, w, 13 * s, 40); box(g, 0, y - 15 * s, w, 3 * s, 142); for (let x = 0; x < w; x += 30 * s) box(g, x, y - 12 * s, 3 * s, 12 * s, 22);
    const cx = w * .84; box(g, cx, y - 62 * s, 22 * s, 62 * s, 24); box(g, cx - 3 * s, y - 66 * s, 28 * s, 6 * s, 50); for (let i = 0; i < 6; i++) glow(g, cx + 11 * s + Math.sin(t * .5 + i) * 5 * s + i * 4 * s, y - (74 + i * 11) * s, (7 + i * 2.6) * s, 120, .32 - i * .04);
    box(g, w * .1, y - 34 * s, 2 * s, 34 * s, 20); box(g, w * .1 - 9 * s, y - 34 * s, 20 * s, 2 * s, 20); box(g, w * .1 - 6 * s, y - 28 * s, 14 * s, 2 * s, 20);
  },
  /* the way out, ten past six */
  gate(g, w, h, t) {
    const s = h / 200, y = h * .78, gw = Math.min(w * .62, h * .74), cx = w / 2 - (w > h ? h * .08 : 0), x = cx - gw / 2, top = h * .12; box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 30, 62));
    for (let r = 0; r < y / (13 * s); r++) for (let c = -1; c < w / (30 * s) + 1; c++) box(g, (c * 30 + r % 2 * 15) * s, r * 13 * s, 29 * s, 12 * s, 40 + seed(r * 13 + c) * 14);
    g.save(); g.beginPath(); g.moveTo(x, y); g.lineTo(x, top + gw * .5); g.arc(cx, top + gw * .5, gw / 2, Math.PI, 0); g.lineTo(x + gw, y); g.closePath(); g.lineWidth = 8 * s; g.strokeStyle = grey(96); g.stroke(); g.clip(); city(g, x, top, gw, y - top, t, 96); box(g, x, y - h * .1, gw, h * .1, ramp(g, 0, y - h * .1, 0, y, 60, 120));
    const tx = x + (t * 9 % (gw * 2.6)) - gw * .8; box(g, tx, y - h * .19, gw * .62, h * .1, 26); for (let i = 0; i < 4; i++) box(g, tx + (4 + i * gw * .15), y - h * .17, gw * .11, h * .045, 225); glow(g, tx + gw * .3, y - h * .13, h * .16, 220, .3);
    for (let i = 0; i <= 10; i++) { box(g, x + i * gw / 10 - 1.5 * s, top, 3 * s, y - top, 9); box(g, x + i * gw / 10 - 1.5 * s, top, 1, y - top, 78); } for (const k of [.4, .72, .94]) box(g, x, top + (y - top) * k, gw, 4 * s, 12); g.restore();
    box(g, cx - 6 * s, top + (y - top) * .68, 12 * s, 15 * s, 130); box(g, cx - 1.5 * s, top + (y - top) * .73, 3 * s, 5 * s, 10);
    const kx = cx, ky = top - 1 * s; g.fillStyle = grey(200); g.beginPath(); g.arc(kx, ky, 11 * s, 0, 7); g.fill(); g.strokeStyle = grey(10); g.lineWidth = 1.6 * s; g.beginPath(); g.moveTo(kx, ky); g.lineTo(kx + 1 * s, ky + 6 * s); g.moveTo(kx, ky); g.lineTo(kx + 7 * s, ky - 4 * s); g.stroke();
    if (w > h * .9) { const lx = x + gw + h * .09, lw = h * .34; box(g, lx, h * .24, lw, h * .3, 24); box(g, lx + 4 * s, h * .24 + 4 * s, lw - 8 * s, h * .3 - 8 * s, ramp(g, 0, h * .24, 0, h * .54, 210, 130)); box(g, lx - 5 * s, h * .54, lw + 10 * s, 5 * s, 150); poly(g, [[lx + lw * .2, h * .54], [lx + lw * .24, h * .5], [lx + lw * .74, h * .5], [lx + lw * .78, h * .54]], 235); box(g, lx + lw * .49, h * .5, 2, h * .04, 60); lamp(g, lx + lw * .84, h * .39, s * .55); }
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 100, 36)); box(g, 0, y, w, 2, 150); const bx = Math.max(6 * s, x - h * .52), bw = Math.min(h * .44, x - bx - 6 * s); if (bw > 20 * s) { box(g, bx, y - 22 * s, bw, 5 * s, 130); box(g, bx, y - 40 * s, bw, 5 * s, 84); box(g, bx, y - 32 * s, bw, 4 * s, 70); for (const k of [.06, .9]) { box(g, bx + bw * k, y - 42 * s, 3 * s, 44 * s, 26); } }
  },
  /* where the tram stops: a wall, a bench, and what is left of the snow */
  /* the registry, nine years ago, from the other side of the square */
  fire(g, w, h, t) {
    box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h * .8, 10, 70)); for (let i = 0; i < 9; i++) glow(g, w * (.46 + Math.sin(t * .3 + i) * .05 + i * .012), h * (.3 - i * .045), 20 + i * 9, 120 - i * 8, .3);
    const x = w * .28, bw = w * .44, y = h * .26, b = h * .8; box(g, x, y, bw, b - y, 26); poly(g, [[x - 8, y], [x + bw / 2, y - h * .13], [x + bw + 8, y]], 18); box(g, x - 6, b - 5, bw + 12, 7, 44);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const lit = r === 0 || (r === 1 && c > 2), f = .72 + .28 * Math.sin(t * (7 + c * 1.7) + r * 3 + c * 5), wx = x + bw * (.08 + c * .18), wy = y + h * (.05 + r * .155); if (lit) glow(g, wx + bw * .05, wy + h * .05, bw * .16, 235, .5 * f); box(g, wx, wy, bw * .1, h * .1, lit ? 150 + 105 * f : 12); box(g, wx + bw * .047, wy, 1, h * .1, 20); }
    for (let i = 0; i < 7; i++) { const f = Math.sin(t * 6 + i * 2.1); poly(g, [[x + bw * (.1 + i * .12), y - 2], [x + bw * (.15 + i * .12), y - h * (.09 + .05 * f)], [x + bw * (.2 + i * .12), y - 2]], 215 + 30 * f); }
    for (let i = 0; i < 40; i++) { const k = (seed(i) + t * (.09 + seed(i + 7) * .1)) % 1; box(g, x + bw * seed(i + 20) + Math.sin(t + i) * 14 * k, y - k * h * .32, 1 + (i % 4 === 0), 1, 245 - k * 160); }
    box(g, 0, h * .8, w, h, ramp(g, 0, h * .8, 0, h, 74, 24)); glow(g, w * .5, h * .84, w * .3, 190, .35); for (let i = 0; i < 9; i++) { const px = w * (.08 + i * .105 + seed(i) * .03), s = h * .011; poly(g, [[px - 5 * s, h * .97], [px - 4 * s, h * .88], [px + 4 * s, h * .88], [px + 5 * s, h * .97]], 8); g.fillStyle = grey(8); g.beginPath(); g.ellipse(px, h * .86, 2.4 * s, 3 * s, 0, 0, 7); g.fill(); }
  },
  terminus(g, w, h, t) {
    const s = h / 200, y = h * .74, m = Math.min(w, h * 1.5), x0 = w / 2 - m / 2; box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h * .6, 150, 104));
    box(g, 0, h * .34, w, y - h * .34, 58); for (let r = 0; r < (y - h * .34) / (8 * s); r++) for (let c = -1; c < w / (18 * s) + 1; c++) box(g, (c * 18 + r % 2 * 9) * s, h * .34 + r * 8 * s, 17 * s, 7 * s, 60 + seed(r * 11 + c) * 22); box(g, 0, h * .325, w, 5 * s, 196);
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 176, 110)); for (let i = 0; i < 26; i++) { const x = seed(i + 4) * w, r = (6 + seed(i) * 22) * s; g.fillStyle = grey(i % 3 ? 222 : 74); g.beginPath(); g.ellipse(x, y + seed(i + 30) * h * .24, r, r * .24, 0, 0, 7); g.fill(); }
    const px = Math.max(20 * s, x0 + m * .1); box(g, px, h * .2, 3 * s, y - h * .2, 26); box(g, px - 12 * s, h * .16, 27 * s, 20 * s, 30); box(g, px - 10 * s, h * .16 + 2 * s, 23 * s, 16 * s, 214); g.fillStyle = grey(20); g.font = `${9 * s | 0}px Dela`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('END', px + 1.5 * s, h * .16 + 10 * s);
    const bw = m * .5, bx = w / 2 - bw / 2 + m * .12, by = y - 20 * s; box(g, bx, by, bw, 6 * s, 30); box(g, bx, by - 18 * s, bw, 5 * s, 38); box(g, bx, by - 10 * s, bw, 4 * s, 34); for (const k of [.05, .5, .92]) box(g, bx + bw * k, by - 20 * s, 4 * s, 44 * s, 20); g.fillStyle = grey(238); g.beginPath(); g.ellipse(bx + bw * .86, by, bw * .14, 5 * s, 0, Math.PI, 0); g.fill();
    for (const k of [.89, .95]) { box(g, 0, h * k, w * .62, 2 * s, 40); } box(g, w * .62, h * .85, 4 * s, h * .13, 26); box(g, w * .62 - 5 * s, h * .87, 14 * s, 5 * s, 60);
    for (let i = 0; i < 14; i++) box(g, seed(i + 60) * w, h * .345 + ((t * 24 + seed(i) * 90) % (y - h * .345)), 1, 3 * s, 220);
  },
  /* the wedding: the ballroom, the second floor, and the terrace */
  ballroom(g, w, h, t) {
    const s = h / 200, y = h * .74, m = Math.min(w, h * 1.7), x0 = w / 2 - m / 2; box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 46, 88)); for (let x = 0; x < w; x += 44 * s) { box(g, x, h * .12, 3 * s, y - h * .12, 62); box(g, x + 8 * s, h * .2, 28 * s, y - h * .28, 58); }
    for (let i = 0; i < 9; i++) { const a = x0 + i * m / 8, b = a + m / 8; g.strokeStyle = grey(30); g.lineWidth = 2 * s; g.beginPath(); g.moveTo(a, h * .1); g.quadraticCurveTo((a + b) / 2, h * .2, b, h * .1); g.stroke(); for (let k = 1; k < 4; k++) { const u = k / 4; poly(g, [[a + (b - a) * u - 4 * s, h * (.1 + .1 * 2 * u * (1 - u) )], [a + (b - a) * u + 4 * s, h * (.1 + .1 * 2 * u * (1 - u))], [a + (b - a) * u, h * (.14 + .1 * 2 * u * (1 - u))]], k % 2 ? 220 : 150); } }
    const cx = w / 2; box(g, cx - 1, 0, 2, h * .2, 20); for (let i = -3; i <= 3; i++) { box(g, cx + i * 11 * s, h * (.24 - Math.abs(i) * .008), 3 * s, 9 * s, 240); glow(g, cx + i * 11 * s, h * .23, 22 * s, 240, .25 + .05 * Math.sin(t * 5 + i)); } box(g, cx - 36 * s, h * .28, 75 * s, 3 * s, 120); glow(g, cx, h * .26, h * .6, 230, .3);
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 128, 52)); box(g, 0, y, w, 2, 180); for (let i = 0; i < 46; i++) box(g, seed(i + 9) * w, y + 6 + seed(i + 40) * h * .2, 2, 1, seed(i) > .5 ? 230 : 40);
    const tx = x0 + m * .74; box(g, tx - 44 * s, y - 20 * s, 88 * s, 26 * s, 214); box(g, tx - 47 * s, y - 22 * s, 94 * s, 4 * s, 244); for (let i = 0; i < 4; i++) { const r = (26 - i * 6) * s; box(g, tx - r, y - (34 + i * 12) * s, r * 2, 11 * s, 240 - i * 4); box(g, tx - r, y - (24 + i * 12) * s, r * 2, 1, 120); } box(g, tx - 3 * s, y - 80 * s, 2 * s, 8 * s, 20); box(g, tx + 1 * s, y - 80 * s, 2 * s, 8 * s, 200);
  },
  hotel(g, w, h, t) {
    const s = h / 200, y = h * .8, dw = h * .3, gap = h * .26, cx = w / 2; box(g, 0, 0, w, h, ramp(g, 0, 0, 0, h, 58, 40)); for (let x = 0; x < w; x += 15 * s) box(g, x, 0, 7 * s, y, 50); box(g, 0, h * .58, w, y, 30); box(g, 0, h * .58, w, 2 * s, 110);
    [-1, 1].forEach((k, i) => { const x = cx + k * (dw / 2 + gap / 2) - dw / 2; box(g, x - 6 * s, h * .16 - 6 * s, dw + 12 * s, y - h * .16 + 6 * s, 96); box(g, x, h * .16, dw, y - h * .16, i ? 34 : 24); for (const q of [.06, .52]) box(g, x + dw * .14, h * .16 + (y - h * .16) * q, dw * .72, (y - h * .16) * .38, i ? 46 : 34); box(g, x + dw * (i ? .1 : .84), h * .5, 4 * s, 4 * s, 220); box(g, x + dw / 2 - 11 * s, h * .2, 22 * s, 14 * s, 210); g.fillStyle = grey(20); g.font = `${11 * s | 0}px Dela`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i ? '12' : '11', x + dw / 2, h * .2 + 7.5 * s); if (!i) { box(g, x, y - 2 * s, dw, 2 * s, 245); glow(g, x + dw / 2, y, dw * .7, 220, .4); } });
    box(g, cx - 7 * s, h * .3, 14 * s, 5 * s, 130); poly(g, [[cx - 10 * s, h * .3], [cx + 10 * s, h * .3], [cx + 6 * s, h * .23], [cx - 6 * s, h * .23]], 236); glow(g, cx, h * .28, h * .42, 230, .5);
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 86, 36)); box(g, 0, y, w, 2, 150); box(g, 0, h * .87, w, h * .09, 52); box(g, 0, h * .87, w, 2, 150); box(g, 0, h * .955, w, 2, 150);
  },
  terrace(g, w, h, t) {
    const s = h / 200, y = h * .78; city(g, 0, 0, w, y, t, 52);
    for (let i = 0; i < 5; i++) { const n = Math.floor(t * .55 + i * .37), k = (t * .55 + i * .37) % 1, x = w * (.1 + .8 * seed(n * 3 + i * 11)), cy = h * (.12 + .3 * seed(n * 7 + i)), r = h * (.05 + .2 * Math.min(1, k * 2.4)), v = 255 * Math.max(0, 1 - k * 1.05); if (v < 20) continue; glow(g, x, cy, r * 1.3, v, .4); for (let a = 0; a < 18; a++) { const q = a / 18 * 6.283; for (const f of [.55, .8, 1]) box(g, x + Math.cos(q) * r * f, cy + Math.sin(q) * r * f + k * k * 12 * s * f, 2, 2, v); } }
    box(g, 0, y, w, h, ramp(g, 0, y, 0, h, 90, 34)); box(g, 0, y - 26 * s, w, 4 * s, 170); for (let x = 4 * s; x < w; x += 13 * s) { box(g, x, y - 22 * s, 4 * s, 22 * s, 120); } box(g, 0, y, w, 2, 170);
  },
  none() {},
};
function shop(g, w, h, t, shut) {
  const cx = w / 2, sw = Math.min(w * .8, h * .85), x = cx - sw / 2, y = h * .3, b = h * .8;
  box(g, x, y - h * .1, sw, b - y + h * .1, 52); box(g, x, y, sw, h * .09, 18); g.fillStyle = grey(200); g.font = `${h * .075 | 0}px Dela`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SAYAKA', cx, y + h * .048);
  const wy = y + h * .14, wh = h * .28, ww = sw * .52; box(g, x + sw * .06, wy, ww, wh, 14); box(g, x + sw * .68, wy, sw * .24, b - wy, 20); box(g, x + sw * .68, wy, sw * .24, 2, 90);
  for (let i = 0; i < 4; i++) { const p = wy + i * wh * .26; g.save(); g.translate(x + sw * .06 + ww / 2, p + wh * .11); g.rotate((seed(i) - .5) * .12); box(g, -ww * .54, -wh * .1, ww * 1.08, wh * .19, 116); box(g, -ww * .54, -wh * .1, ww * 1.08, 1, 170); box(g, -ww * .5, 0, 2, 2, 10); box(g, ww * .5, 0, 2, 2, 10); g.restore(); }
  g.save(); g.translate(x + sw * .8, wy + h * .2); g.rotate(-.7); box(g, -sw * .19, -4, sw * .38, 9, 110); g.rotate(1.4); box(g, -sw * .19, -4, sw * .38, 9, 124); g.restore();
  glow(g, x + sw * .8, b + 4, 26, 220, .5);
}
(function loop(now) { Scenery.paint(now || 0); requestAnimationFrame(loop); })();
