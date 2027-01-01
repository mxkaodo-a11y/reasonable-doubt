/* The game on a Home Screen. Everything is saved on the device the first time, and after that it works without the internet */
if ('serviceWorker' in navigator) {
  const said = t => { const s = document.createElement('p'); s.setAttribute('role', 'status'); s.textContent = t; s.style.cssText = 'position:fixed;z-index:99;left:50%;bottom:18px;translate:-50% 0;margin:0;padding:10px 16px 12px;background:#0d0c0d;color:#e9dfc0;border:2px solid #8f8877;font:20px/1.2 Pixel,monospace;text-align:center;width:max-content;max-width:90vw'; document.body.append(s); setTimeout(() => s.remove(), 4200); };
  const app = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone;
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(r => { const w = r.installing; if (w && !navigator.serviceWorker.controller) w.addEventListener('statechange', () => { if (w.state === 'activated' && app) said('Saved on this device. It works without the internet now.'); }); }).catch(() => { /* then it needs the internet, like any other page */ }));
}
