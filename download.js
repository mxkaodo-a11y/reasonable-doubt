/* ---------- small drawings of what one sees on the way ---------- */
const box = (head, text, ...buttons) => `<div class="mock win"><b>${head}</b><p>${text}</p><div>${buttons.map(b => b[0] === '*' ? `<u class="yes">${b.slice(1)}</u>` : `<u>${b}</u>`).join('')}</div></div>`;
const ICON = '<img src="img/icon.png" alt="" width="64" height="64">', SHARE = '<svg viewBox="0 0 24 24"><path d="M12 15V3m0 0L8 7m4-4 4 4M8 10H5v11h14V10h-3" fill="none" stroke="currentColor" stroke-width="2"/></svg>', PLUS = '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM12 8v8m-4-4h8" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const WHERE = {
  windows: { name: 'Windows', small: '10 and 11', get: () => [['Download for Windows', url('Windows', 'exe'), '130 MB']], about: 'One file, and everything is in it. There is nothing to unpack.', steps: [
    ['Open the file', 'Double-click it when the download is done. If your browser isn\'t sure about it, choose "Keep".', `<div class="mock files">${ICON}<span>Reasonable Doubt</span></div>`],
    ['Windows asks, once', 'It says "Windows protected your PC". Click "More info", and then "Run anyway".', box('Windows protected your PC', 'SmartScreen prevented an unrecognized app from starting. <i class="yes">More info</i>', '*Run anyway')],
    ['Play', 'The game opens by itself. From now on it has its own icon on your desktop.', `<div class="mock home">${ICON}<span>Reasonable Doubt</span></div>`]] },
  mac: { name: 'Mac', small: 'M chip or Intel', get: () => { const a = ['Mac with an M chip', url('Mac-M-chip'), '146 MB'], b = ['Mac with an Intel chip', url('Mac-Intel'), '153 MB']; return DEVICE === 'mac' && chip() === 'intel' ? [b, a] : [a, b]; }, about: 'From 2020 or newer? Then it almost certainly has an M chip. To be sure, open the Apple menu, and then About This Mac.', steps: [
    ['Put it into Applications', 'Double-click the zip file. Then drag "Reasonable Doubt" into your Applications folder.', `<div class="mock files">${ICON}<span>to</span><em>Applications</em></div>`],
    ['Open it, and be refused', 'The first time, the Mac says that it can\'t check this app. Click "Done". It isn\'t deleted.', box('"Reasonable Doubt" Not Opened', 'Apple could not verify that it is free of malware.', '*Done', 'Trash')],
    ['Say that you know it', 'Open System Settings, then Privacy & Security. Scroll down, and click "Open Anyway". You only do this once.', box('Privacy & Security', '"Reasonable Doubt" was blocked to protect your Mac.', '*Open Anyway')]] },
  android: { name: 'Android', small: 'Phone or tablet', get: () => [['Download for Android', url('Android', 'apk'), '26 MB']], about: 'For Android 8 and newer. The app has no permissions at all, not even for the internet.', steps: [
    ['Download it', 'Tap the button on your phone. Your browser may say that this kind of file can be harmful. Tap "Download anyway".', box('File might be harmful', 'Do you want to download it anyway?', 'Cancel', '*Download anyway')],
    ['Allow your browser to install it', 'Open the file. The phone sends you to its settings, once. Turn on "Allow from this source", and go back.', `<div class="mock win"><b>Install unknown apps</b><p class="switch">Allow from this source <i></i></p></div>`],
    ['Install', 'Tap "Install". If Play Protect asks as well, tap "More details", and then "Install anyway".', `<div class="mock win"><b class="withicon">${ICON}Reasonable Doubt</b><p>Do you want to install this app?</p><div><u>Cancel</u><u class="yes">Install</u></div></div>`]] },
  iphone: { name: 'iPhone', small: 'And iPad', get: () => [['Open the game', 'play/', '26 MB']], about: 'Apple only allows apps from its own store. So this one goes straight from Safari to your Home Screen. There it has its own icon, fills the screen, and works without the internet.', steps: [
    ['Open the game in Safari', 'Use the button on your iPhone or iPad. Then tap Share. In newer versions it is behind the three dots at the bottom.', `<div class="mock bar"><span>play</span><u class="yes">${SHARE}</u></div>`],
    ['Add to Home Screen', 'Scroll down in the list, tap "Add to Home Screen", and then "Add".', `<div class="mock menu"><p>Copy</p><p>Add Bookmark</p><p class="yes">Add to Home Screen ${PLUS}</p></div>`],
    ['Open it from there', 'Stay online the first time. After a moment it says that it is saved on your device. From then on it also works on a plane.', `<div class="mock home">${ICON}<span>Doubt</span></div>`]] },
  browser: { name: 'Browser', small: 'Nothing to install', get: () => [['Play now', 'play/', '']], about: 'For a first look, or for a computer that isn\'t yours. Your game is saved in this browser.', steps: [
    ['Press play', 'It works in every browser that is up to date, and on a phone as well.', `<div class="mock files">${ICON}<span>That was all</span></div>`]] },
};
/* the game in the browser is always the newest one. The files to download may take a little longer */
if (VERSION !== '1.3.1') $('.intro').insertAdjacentHTML('beforeend', `<p class="newer"><b>Looking for Part Two?</b> It is in every version. In the files to download it is under "Cases and saves", all the way down. In the browser it has a button of its own. <a href="play/#part-two">Play Part Two in the browser</a></p>`);
const QA = [
  ['Why does my computer warn me?', 'Windows, Mac and Android warn about every program from somebody they don\'t know. Being known costs money every year, and this is a free game. The warning appears once.'],
  ['Can I take my game from one device to another?', 'Yes. In the game, open "Cases and saves" and copy your code. On the other device, open "Cases and saves" and paste it there.'],
  ['I have played in Safari. Is my game on the Home Screen too?', 'Not by itself: an iPhone keeps the two apart. Take your code with you, as above.'],
  ['There is a new version. Do I lose my game?', 'No. Simply open the new file. On a Mac, drag the new app over the old one. On Android, don\'t uninstall the old one first.'],
  ['How long is it?', 'There are seven cases in Part One, and six in Part Two. Most of them take about half an hour. Then there are the evenings.'],
  ['Is it too difficult for me?', 'You choose how difficult it is, and you can change your mind at any time. There are also settings for bigger patience: slower text, less movement, and less noise.'],
  ['Is there a language other than English?', 'The text is English. The voices are Japanese, and you can change them to English in the settings.'],
  ['How do I get rid of it?', 'On Windows, remove it in the settings, under Apps. On a Mac, drag the app to the Trash. On a phone, remove it like any other app.'],
];
const devices = $('#devices'), form = $('#form'), KEYS = Object.keys(WHERE);
devices.innerHTML = KEYS.map(k => `<button role="tab" id="tab-${k}" data-k="${k}" aria-controls="form"><b>${WHERE[k].name}</b><span>${WHERE[k].small}</span></button>`).join(''); form.setAttribute('role', 'tabpanel');
const choose = (k, focus, move) => {
  const w = WHERE[k]; $$('button', devices).forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); }); form.setAttribute('aria-labelledby', 'tab-' + k);
  form.innerHTML = `<div class="order"><h2>${w.name}</h2><div class="gets">${w.get().map(([t, u, s], i) => `<a class="${i ? 'second' : 'main'}" href="${u}">${t}${s ? `<small>${s}</small>` : ''}</a>`).join('')}</div>${w.about ? `<p>${w.about}</p>` : ''}${k === DEVICE && k !== 'browser' ? '<p class="this">That is what you are using right now.</p>' : ''}</div><ol>${w.steps.map(([t, x, pic]) => `<li>${pic.replace('class="mock', 'aria-hidden="true" class="mock')}<h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>`;
  if (move) form.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.23, 1, .32, 1)' });
};
devices.onclick = e => { const b = e.target.closest('button'); if (!b) return; choose(b.dataset.k, false, true); history.replaceState(null, '', '#' + b.dataset.k); };
devices.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: KEYS.length - 1 }[e.key]; if (!d) return; e.preventDefault(); choose(KEYS[(KEYS.findIndex(k => $('#tab-' + k).getAttribute('aria-selected') === 'true') + d) % KEYS.length], true); };
const fromHash = () => choose(Object.hasOwn(WHERE, location.hash.slice(1)) ? location.hash.slice(1) : DEVICE); addEventListener('hashchange', fromHash); fromHash();
$('#qa').innerHTML = QA.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
