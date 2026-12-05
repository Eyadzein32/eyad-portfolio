/* Eyad's journal — a scrapbook notebook. window.openJournal() opens it. */
(function () {
  const W = 540, H = 740;
  let root, leaf, under, counter, prevB, nextB, reader, page = 0, busy = false, lastFocus = null;

  // ---------- little drawings ----------
  const svg = (vb, body) => '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body + '</svg>';
  const ART = {
    istanbul: svg('0 0 200 200', '<rect width="200" height="200" fill="#f7c58a"/><rect y="120" width="200" height="80" fill="#3d7fb3"/><circle cx="150" cy="58" r="22" fill="#fff1c9"/><path d="M40 120V88a30 30 0 0 1 60 0v32z" fill="#7a4e3a"/><rect x="28" y="56" width="6" height="64" fill="#7a4e3a"/><path d="M31 50l-5 8h10z" fill="#7a4e3a"/><rect x="106" y="56" width="6" height="64" fill="#7a4e3a"/><path d="M109 50l-5 8h10z" fill="#7a4e3a"/><circle cx="70" cy="80" r="14" fill="#8d5c45"/><path d="M0 140q25-8 50 0t50 0 50 0 50 0" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/><path d="M120 150l40-4-6 8h-30z" fill="#fff"/>'),
    bosphorus: svg('0 0 200 200', '<rect width="200" height="200" fill="#9fd0ef"/><rect y="110" width="200" height="90" fill="#2e6fa6"/><path d="M0 110l200-40v40z" fill="#5a7d4a"/><path d="M20 112h160" stroke="#c7372f" stroke-width="4"/><path d="M40 112V70M160 112V70" stroke="#c7372f" stroke-width="5"/><path d="M40 72q60 40 120 0" stroke="#c7372f" stroke-width="2" fill="none"/><path d="M60 150h50l-8 10H66z" fill="#fff"/><rect x="74" y="140" width="18" height="10" fill="#fff"/><circle cx="40" cy="40" r="16" fill="#fff6d0"/>'),
    germany: svg('0 0 200 200', '<rect width="200" height="200" fill="#efe7d6"/><rect x="20" y="40" width="160" height="40" fill="#1d1d1d"/><rect x="20" y="80" width="160" height="40" fill="#d0312d"/><rect x="20" y="120" width="160" height="40" fill="#f2c230"/><text x="100" y="186" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="22" fill="#5a4a33">soon…</text>'),
    desk: svg('0 0 200 200', '<rect width="200" height="200" fill="#20242e"/><rect x="18" y="40" width="80" height="52" rx="4" fill="#3a6df0"/><rect x="104" y="40" width="80" height="52" rx="4" fill="#7c4dff"/><rect x="54" y="92" width="8" height="18" fill="#555"/><rect x="140" y="92" width="8" height="18" fill="#555"/><rect y="110" width="200" height="90" fill="#6b4a33"/><rect x="40" y="124" width="90" height="16" rx="3" fill="#2a2a2a"/><rect x="146" y="122" width="22" height="30" rx="10" fill="#2a2a2a"/><rect x="170" y="60" width="18" height="50" rx="3" fill="#111"/><circle cx="179" cy="72" r="5" fill="#ff4d8d"/><circle cx="179" cy="88" r="5" fill="#4dd2ff"/>'),
    vr: svg('0 0 200 200', '<rect width="200" height="200" fill="#dde6f2"/><rect x="36" y="72" width="128" height="62" rx="28" fill="#f8f8f8" stroke="#333" stroke-width="3"/><rect x="50" y="84" width="100" height="38" rx="18" fill="#1d2430"/><path d="M36 100H14M164 100h22" stroke="#333" stroke-width="6" stroke-linecap="round"/><circle cx="78" cy="103" r="5" fill="#64c7ff"/><circle cx="122" cy="103" r="5" fill="#64c7ff"/>'),
    camera: svg('0 0 200 200', '<rect width="200" height="200" fill="#efd9c7"/><rect x="30" y="66" width="140" height="88" rx="10" fill="#222"/><rect x="50" y="52" width="40" height="18" rx="4" fill="#333"/><circle cx="104" cy="110" r="34" fill="#444"/><circle cx="104" cy="110" r="24" fill="#111"/><circle cx="96" cy="102" r="6" fill="#fff" fill-opacity=".5"/><circle cx="152" cy="80" r="5" fill="#e23b3b"/>'),
    timeline: svg('0 0 200 200', '<rect width="200" height="200" fill="#1b1d26"/><rect x="12" y="20" width="176" height="80" rx="4" fill="#2b2f3d"/><rect x="12" y="112" width="176" height="72" fill="#232633"/><rect x="18" y="120" width="60" height="12" rx="2" fill="#6a8cff"/><rect x="82" y="120" width="44" height="12" rx="2" fill="#6a8cff"/><rect x="130" y="120" width="52" height="12" rx="2" fill="#6a8cff"/><rect x="30" y="138" width="80" height="12" rx="2" fill="#b96aff"/><rect x="18" y="158" width="164" height="10" rx="2" fill="#3fc48a"/><rect x="100" y="112" width="2" height="72" fill="#ff5050"/><path d="M60 40l40 22-40 22z" fill="#fff" fill-opacity=".8"/>'),
    mic: svg('0 0 200 200', '<rect width="200" height="200" fill="#d6e5d2"/><rect x="74" y="30" width="52" height="86" rx="26" fill="#2a2a2a"/><path d="M80 50h40M80 64h40M80 78h40M80 92h40" stroke="#555" stroke-width="3"/><path d="M60 92q0 46 40 46t40-46" stroke="#2a2a2a" stroke-width="7" fill="none"/><rect x="96" y="138" width="8" height="30" fill="#2a2a2a"/><rect x="70" y="166" width="60" height="8" rx="4" fill="#2a2a2a"/>'),
  };
  const STK = {
    plane: svg('0 0 120 80', '<path d="M8 44l100-34-28 60-20-20-18 14 4-22z" fill="#fff" stroke="#2f2a22" stroke-width="3" stroke-linejoin="round"/><path d="M60 50l48-40" stroke="#2f2a22" stroke-width="3"/><path d="M4 70q20-14 40-6" stroke="#2f2a22" stroke-width="2" stroke-dasharray="4 5" fill="none"/>'),
    pad: svg('0 0 140 90', '<path d="M30 14h80c18 0 28 12 28 30 0 22-8 40-22 40-12 0-16-14-26-14H50c-10 0-14 14-26 14C10 84 2 66 2 44 2 26 12 14 30 14z" fill="#7c4dff" stroke="#fff" stroke-width="6"/><path d="M34 34v22M23 45h22" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="36" r="6" fill="#fff"/><circle cx="114" cy="50" r="6" fill="#fff"/><circle cx="88" cy="50" r="6" fill="#fff"/><circle cx="100" cy="62" r="6" fill="#fff"/>'),
    badge: svg('0 0 120 120', '<circle cx="60" cy="60" r="54" fill="#ffcf3d" stroke="#fff" stroke-width="6"/><circle cx="60" cy="60" r="42" fill="none" stroke="#2f2a22" stroke-width="2" stroke-dasharray="3 4"/><text x="60" y="56" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="18" fill="#2f2a22">EGYcon</text><text x="60" y="78" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="18" fill="#2f2a22">press pass</text>'),
    clap: svg('0 0 120 110', '<rect x="10" y="40" width="100" height="62" rx="4" fill="#222" stroke="#fff" stroke-width="5"/><path d="M10 40l96-26 6 18-96 26z" fill="#fff" stroke="#222" stroke-width="3"/><path d="M28 34l10 14M52 28l10 14M76 22l10 14" stroke="#222" stroke-width="6"/><text x="60" y="82" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="14" fill="#fff">TAKE 1</text>'),
    star: svg('0 0 100 100', '<path d="M50 6l13 28 30 4-22 21 6 30-27-15-27 15 6-30L7 38l30-4z" fill="#ff8a3d" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>'),
    heart: svg('0 0 100 90', '<path d="M50 84S8 58 8 30C8 14 20 6 32 6c9 0 15 5 18 12 3-7 9-12 18-12 12 0 24 8 24 24 0 28-42 54-42 54z" fill="#ff5c8a" stroke="#fff" stroke-width="6"/>'),
    code: svg('0 0 120 80', '<rect x="4" y="4" width="112" height="72" rx="14" fill="#16a34a" stroke="#fff" stroke-width="6"/><text x="60" y="52" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="28" fill="#fff">&lt;/&gt;</text>'),
    printer: svg('0 0 120 110', '<rect x="12" y="10" width="96" height="90" rx="6" fill="#fafafa" stroke="#2f2a22" stroke-width="4"/><path d="M12 30h96" stroke="#2f2a22" stroke-width="4"/><rect x="50" y="30" width="20" height="12" fill="#ff8a3d"/><path d="M60 42v24" stroke="#2f2a22" stroke-width="3"/><path d="M40 80l20-12 20 12z" fill="#4dd2ff" stroke="#2f2a22" stroke-width="3"/>'),
  };

  // ---------- helpers ----------
  const pos = (s) => 'style="' + s + '"';
  const rot = (x, y, r, extra) => pos('left:' + x + 'px;top:' + y + 'px;--t:rotate(' + r + 'deg);transform:rotate(' + r + 'deg);' + (extra || ''));
  const pol = (art, cap, x, y, w, r, tape) => '<figure class="j-pol j-corner" data-photo ' + rot(x, y, r, 'width:' + w + 'px;margin:0') + '>' + (tape ? '<i class="j-tape" style="--c:' + tape + '"></i>' : '') + '<span class="j-ph">' + art + '</span><figcaption>' + cap + '</figcaption></figure>';
  const stk = (k, x, y, w, r) => '<span class="j-stk" ' + rot(x, y, r, 'width:' + w + 'px') + '>' + STK[k] + '</span>';
  const note = (id, small, text, x, y, r, bg) => '<button class="j-note" data-note="' + id + '" ' + rot(x, y, r, bg ? 'background:' + bg : '') + '><small>' + small + '</small>' + text + '</button>';
  const lbl = (t, x, y, cls) => '<div class="j-lbl ' + (cls || '') + '" ' + pos('left:' + x + 'px;top:' + y + 'px') + '>' + t + '</div>';
  const txt = (html, x, y, w) => '<div class="j-txt" ' + pos('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px') + '>' + html + '</div>';
  const tag = (small, t, x, y, bg, r) => '<div class="j-tag" ' + rot(x, y, r || 0, 'background:' + bg) + '><span><small>' + small + '</small>' + t + '</span></div>';

  const NOTES = {
    brag: { h: 'a small brag', b: '<ul><li>100K+ followers across TikTok, YouTube and Instagram</li><li>872.7K likes on TikTok</li><li>21 brands I’ve worked with, from MSI to Haier</li><li>two companies of my own: AuraCode and Darsify</li></ul>' },
    next: { h: 'what’s next', b: '<p>Finish my degree, grow AuraCode and Darsify, and keep making videos people actually finish watching.</p><p>And travel more. Germany is first on the list.</p>' },
    stop: { h: 'next stop', b: '<p>Germany. I’m learning German so I can get around properly when I go.</p><p>Turkey in 2018 is still one of my favourite memories, and I want more trips like it.</p>' },
    viral: { h: 'my most viral video', b: '<p>737.9K views on one TikTok.</p><p>What I learned: the first second decides everything. Show the thing, then explain it.</p>' },
    edit: { h: 'how I edit', b: '<ul><li>Cut tight first, polish later</li><li>Sound carries half the video</li><li>Every shot should answer “why is this here?”</li></ul>' },
  };

  const PAGES = [
    // cover
    () => '<div class="j-pg j-cover"><i class="j-stitch"></i><i class="j-band"></i><div class="j-plate"><b>JOURNAL</b><span>of Eyad Zein</span></div><div class="j-hello">turn the page →</div></div>',
    // who is Eyad
    () => '<div class="j-pg">' + lbl('Who is Eyad?', 40, 40) +
      txt('Hi, I’m <mark>Eyad</mark>. I study software engineering, edit videos, make tech content and build things for the web.<br>I like making things people actually use.', 44, 108, 290) +
      pol(ART.desk, 'my desk, my lab', 350, 96, 150, 6, '#f3b6c8') +
      tag('studying', 'Software Engineering · GUC', 40, 330, '#d9e6f5', -2) +
      tag('speaks', 'Arabic · English · German (learning)', 40, 400, '#f6dcc4', 1) +
      tag('makes', 'videos · content · websites', 40, 470, '#d8ead0', -1) +
      note('brag', 'OPEN ME', 'a small brag', 330, 430, 5) +
      stk('heart', 400, 600, 70, -10) + stk('code', 150, 580, 90, 8) +
      '<span class="j-num">1</span></div>',
    // journey
    () => '<div class="j-pg">' + lbl('My journey', 40, 40, 'j-dark') +
      '<ol class="j-tl"><li><b>2019</b>taught myself video editing</li><li><b>2020</b>started freelancing</li><li><b>2021</b>started my tech channel, @eyadzeinyt</li><li><b>2022</b>Ebhar Misr: a 3D printer for $120</li><li><b>2023</b>covered EGYcon</li><li><b>2024</b>Software Engineering at GUC</li><li><b>2025</b>Paragon, then OG-Bees</li><li><b>2026</b>AuraCode, Darsify &amp; Glassroom</li></ol>' +
      stk('printer', 400, 300, 80, 8) + stk('star', 420, 90, 60, 12) +
      note('next', 'OPEN ME', 'what’s next?', 320, 560, -4, '#cfe3f1') +
      '<span class="j-hand" ' + pos('left:60px;top:600px') + '>still writing it ✎</span>' +
      '<span class="j-num">2</span></div>',
    // travel
    () => '<div class="j-pg j-grid">' + lbl('Little trips', 40, 40) +
      pol(ART.istanbul, 'Istanbul, 2018', 46, 110, 190, -5, '#f6d38a') +
      pol(ART.bosphorus, 'the Bosphorus', 270, 150, 180, 4, '#b9cfa6') +
      '<div class="j-stamp j-round" ' + rot(380, 400, -12, '--sc:#2a5aa0') + '>CAIRO<br><i>✈</i><br>EGYPT</div>' +
      '<div class="j-stamp" ' + rot(60, 400, 6) + '>ISTANBUL<br>TÜRKİYE<br>2018</div>' +
      '<div class="j-stamp j-dash" ' + rot(210, 450, -4, '--sc:#3d7a3d') + '>GERMANY<br>· SOON ·</div>' +
      stk('plane', 220, 380, 100, -12) +
      txt('one of my favourite memories. next up: <mark>Germany</mark>.', 46, 560, 260) +
      note('stop', 'OPEN ME', 'next stop', 330, 560, 4, '#f3cfd6') +
      '<span class="j-num">3</span></div>',
    // setup, gaming & tech
    () => '<div class="j-pg">' + lbl('Setup, gaming & tech', 40, 40, 'j-green') +
      pol(ART.desk, 'where it all happens', 40, 110, 200, -3, '#cfe3f1') +
      pol(ART.vr, 'Pico 4 days', 300, 130, 160, 5, '#f6d38a') +
      txt('I’ve built PCs from <mark>3K to 315K EGP</mark>, reviewed gear from 21 brands, and still can’t stop changing my setup.', 44, 410, 300) +
      stk('pad', 360, 380, 110, 10) + stk('badge', 380, 500, 96, -8) +
      note('viral', 'OPEN ME', 'my most viral video', 60, 570, -3) +
      '<span class="j-num">4</span></div>',
    // behind the camera
    () => '<div class="j-pg j-grid">' + lbl('Behind the camera', 40, 40, 'j-dark') +
      pol(ART.camera, 'always rolling', 40, 110, 165, -4, '#f3b6c8') +
      pol(ART.timeline, 'Premiere, since 2019', 220, 96, 165, 3, '#b9cfa6') +
      pol(ART.mic, 'podcast days', 340, 300, 150, -5, '#f6d38a') +
      stk('clap', 70, 330, 100, -8) +
      txt('Editing in <mark>Premiere Pro and After Effects</mark> since 2019. Glassroom, Paragon and OG-Bees all went through my timeline.', 44, 480, 290) +
      note('edit', 'OPEN ME', 'how I edit', 340, 560, 4, '#cfe3f1') +
      '<span class="j-num">5</span></div>',
    // back
    () => '<div class="j-pg">' + lbl('To be continued…', 40, 40) +
      txt('More pages coming: real photos, more trips, and whatever I build next.<br><br>Want to make something together?', 44, 120, 420) +
      '<div class="jn-links"><a href="mailto:eyadzeinbuisness@gmail.com">Email me</a><a href="https://wa.me/201205162798" target="_blank" rel="noopener">WhatsApp</a><a href="https://instagram.com/eyadzein32" target="_blank" rel="noopener">Instagram</a><a href="https://www.tiktok.com/@eyadzeinyt" target="_blank" rel="noopener">TikTok</a></div>' +
      stk('heart', 230, 560, 80, -6) + '<span class="j-hand" ' + pos('left:180px;top:660px') + '>— Eyad</span>' +
      '<span class="j-num">6</span></div>',
  ];

  function fonts() {
    if (document.getElementById('jn-fonts')) return;
    const l = document.createElement('link');
    l.id = 'jn-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&family=Special+Elite&display=swap';
    document.head.appendChild(l);
  }

  function build() {
    root = document.createElement('div');
    root.className = 'jn'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Eyad’s journal');
    root.innerHTML = '<div class="jn-scrim"></div><p class="jn-hint">swipe to turn · tap a note to read it</p>' +
      '<button class="jn-close" aria-label="Close journal">✕</button>' +
      '<div class="jn-stage"><div class="jn-cover-shadow"></div><i class="jn-ribbon"></i><div class="jn-under"></div><div class="jn-leaf"></div></div>' +
      '<div class="jn-ctl"><button class="jn-prev" aria-label="Previous page">‹</button><span class="jn-count"></span><button class="jn-next" aria-label="Next page">›</button></div>' +
      '<div class="jn-reader" hidden><div class="jn-card" role="document"><button class="j-x" aria-label="Close note">✕</button><div class="jn-card-b"></div></div></div>';
    document.body.appendChild(root);
    leaf = root.querySelector('.jn-leaf'); under = root.querySelector('.jn-under');
    counter = root.querySelector('.jn-count'); prevB = root.querySelector('.jn-prev'); nextB = root.querySelector('.jn-next');
    reader = root.querySelector('.jn-reader');
    prevB.onclick = () => go(-1); nextB.onclick = () => go(1);
    root.querySelector('.jn-close').onclick = close;
    root.querySelector('.jn-scrim').onclick = close;
    reader.onclick = (e) => { if (e.target === reader || e.target.closest('.j-x')) reader.hidden = true; };
    root.addEventListener('click', (e) => {
      const n = e.target.closest('[data-note]'); if (!n) return;
      const d = NOTES[n.dataset.note];
      root.querySelector('.jn-card-b').innerHTML = '<h4>' + d.h + '</h4>' + d.b;
      reader.hidden = false; reader.querySelector('.j-x').focus();
    });
    // swipe
    let sx = null, sy = 0;
    const stage = root.querySelector('.jn-stage');
    stage.addEventListener('pointerdown', (e) => { if (e.target.closest('button,a')) return; sx = e.clientX; sy = e.clientY; });
    stage.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    });
    document.addEventListener('keydown', (e) => {
      if (!root.classList.contains('on')) return;
      if (e.key === 'Escape') { if (!reader.hidden) reader.hidden = true; else close(); }
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    });
    window.addEventListener('resize', fit);
  }

  function fit() {
    if (!root) return;
    const s = Math.min((innerWidth - 24) / W, (innerHeight - 150) / H, 1.15);
    root.querySelector('.jn-stage').style.transform = 'scale(' + Math.max(.3, s) + ')';
  }

  function show(i) {
    leaf.className = 'jn-leaf'; leaf.innerHTML = PAGES[i]();
    under.innerHTML = '';
    counter.textContent = 'page ' + (i + 1) + ' of ' + PAGES.length;
    prevB.disabled = i === 0; nextB.disabled = i === PAGES.length - 1;
  }

  function go(d) {
    const n = page + d;
    if (busy || n < 0 || n >= PAGES.length) return;
    busy = true; reader.hidden = true;
    if (d > 0) {
      under.innerHTML = PAGES[n]();
      leaf.classList.add('turn-next');
      setTimeout(() => { page = n; show(n); busy = false; }, 700);
    } else {
      // bring the previous page back over the current one
      under.innerHTML = PAGES[page]();
      leaf.innerHTML = PAGES[n]();
      leaf.classList.add('turn-prev');
      setTimeout(() => { page = n; show(n); busy = false; }, 700);
    }
    counter.textContent = 'page ' + (n + 1) + ' of ' + PAGES.length;
  }

  function open() {
    if (!root) build();
    lastFocus = document.activeElement;
    show(page); fit();
    root.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => nextB.focus(), 50);
  }
  function close() {
    if (!root) return;
    root.classList.remove('on'); reader.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.openJournal = open;
  window.closeJournal = close;
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-journal]'); if (b) { e.preventDefault(); open(); } });
})();
