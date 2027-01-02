/* The game on a Home Screen. Everything is saved on the device the first time, and after that it works without the internet */
if ('serviceWorker' in navigator) {
  const look = 'position:fixed;z-index:99;left:50%;bottom:18px;translate:-50% 0;margin:0;padding:10px 16px 12px;background:#0d0c0d;color:#e9dfc0;border:2px solid #8f8877;font:20px/1.2 Pixel,monospace;text-align:center;width:max-content;max-width:90vw', note = (tag, t) => { document.getElementById('said2')?.remove(); const s = document.createElement(tag); s.id = 'said2'; s.setAttribute('role', 'status'); s.textContent = t; s.style.cssText = look; document.body.append(s); return s; };
  const said = (t, ms = 4200) => { const s = note('p', t); setTimeout(() => s.remove(), ms); };
  const app = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone, sw = navigator.serviceWorker, had = !!sw.controller;
  /* somebody who has been here before gets what is saved at once, and the newest version right after it. On the first page it changes by itself. In the middle of a case it asks */
  sw.addEventListener('message', e => { if (e.data === 'who' && e.ports[0]) e.ports[0].postMessage('me'); }); sw.startMessages?.();
  sw.addEventListener('controllerchange', () => {
    if (!had) return; if (G.scene === 'title' && !document.querySelector('.sheet')) return location.reload();
    const b = note('button', 'There is a new version. Load it'); b.style.cursor = 'pointer'; b.onclick = e => { e.stopPropagation(); location.reload(); };
  });
  addEventListener('load', () => sw.register('sw.js').then(r => {
    const w = r.installing; if (w && had) { said('A new version is on its way.', 9000); return; }
    if (w) w.addEventListener('statechange', () => { if (w.state === 'activated' && app) said('Saved on this device. It works without the internet now.'); });
  }).catch(() => { /* then it needs the internet, like any other page */ }));
}
