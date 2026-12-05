/* Eyad's journal: an open book with two pages side by side (one page on phones).
   Drag a page or click it to turn; tap photos, stickers, stamps and anything marked ✦ to see more.
   window.openJournal() opens it. */
(function () {
  const PW = 480, PH = 640;
  const BRANDS = [{"n":"MSI","f":"brands/msi.svg","us":"With MSI Middle East: full PC bundles and deals, the Versa 300 wireless mouse, an SSD buying guide, the Stealth 15M unboxing and coverage of MSI gaming events in Alexandria."},{"n":"TECNO","f":"brands/tecno.svg","us":"With TECNO Egypt: the slimmest budget phone on the market, 462.7K views on TikTok."},{"n":"Pico","f":"brands/pico.svg","us":"A Pico 4 VR video with Invision Technology, 276.9K views on TikTok, plus VR fitness on YouTube."},{"n":"Haier","f":"brands/haier.svg","us":"Content made with Haier for my channels."},{"n":"Hollyland","f":"brands/hollyland.png","us":"Creator gear content with Hollyland."},{"n":"Maono","f":"brands/maono.svg","us":"Unboxed and street-tested the Maono WM820 A2 wireless mic, on TikTok and YouTube."},{"n":"Xtrike Me","f":"brands/xtrike.webp","us":"Reviews of the GH-605 and GH-904 headsets and the GMP-290 mouse and pad bundle."},{"n":"HyperX","f":"brands/hyperx.webp","us":"Gaming gear content with HyperX."},{"n":"GameSir","f":"brands/gamesir.png","us":"Controller content with GameSir."},{"n":"Keychron","f":"brands/keychron.svg","us":"Keyboard and setup content with Keychron."},{"n":"Cammus","f":"brands/cammus.png","us":"Sim racing content with Cammus."},{"n":"TeraBox","f":"brands/terabox.png","us":"My two biggest TikToks ever: free phone storage (737.9K views) and a free 1 TB (607.1K views)."},{"n":"Build","f":"brands/build.webp","us":"A PC build series (the 125K and 40K EGP builds hit 55.5K and 38.3K views) and an RTX 5060 Ti review."},{"n":"Technozone","f":"brands/technozone.png","us":"Reviews of the V5, V6 and V62 mice, the K38, K75 and K78 headsets and the E32 keyboard."},{"n":"PlayVital","f":"brands/playvital.png","us":"Console accessory videos: 246K views on TikTok, 20K and 17K on YouTube Shorts."},{"n":"Fifine","f":"brands/fifine.png","us":"Unboxed the Ampligame A8 gaming mic, 12K views on YouTube Shorts.","dark":1},{"n":"ARCTIC","f":"brands/arctic.png","us":"Unboxed the ARCTIC Summair fan."},{"n":"PXN","f":"brands/pxn.svg","us":"The PXN V3 wheel review: 80K views on YouTube and 152K on Shorts."},{"n":"Onikuma","f":"brands/onikuma.png","us":"Reviews of the K19 and K1B headsets."},{"n":"ADCB","f":"brands/adcb.svg","us":"With ADCB Egypt: a credit card that keeps giving you discounts."},{"n":"iDO lighting","f":"brands/ido.webp","us":"The smartest fairy lights you can buy."}];
  let root, book, leftS, rightS, leaf, fFront, fBack, counter, prevB, nextB, reader, bubble = null;
  let cur = 0, busy = false, lastFocus = null, drag = null;
  const ST = { checks: { de: 1, cam: 1 } };

  // ---------- drawings ----------
  const svg = (vb, body) => '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body + '</svg>';
  const ART = {
    istanbul: svg('0 0 200 200', '<rect width="200" height="200" fill="#f7c58a"/><rect y="120" width="200" height="80" fill="#3d7fb3"/><circle cx="150" cy="58" r="22" fill="#fff1c9"/><path d="M40 120V88a30 30 0 0 1 60 0v32z" fill="#7a4e3a"/><rect x="28" y="56" width="6" height="64" fill="#7a4e3a"/><path d="M31 50l-5 8h10z" fill="#7a4e3a"/><rect x="106" y="56" width="6" height="64" fill="#7a4e3a"/><path d="M109 50l-5 8h10z" fill="#7a4e3a"/><circle cx="70" cy="80" r="14" fill="#8d5c45"/><path d="M0 140q25-8 50 0t50 0 50 0 50 0" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/><path d="M120 150l40-4-6 8h-30z" fill="#fff"/>'),
    bosphorus: svg('0 0 200 200', '<rect width="200" height="200" fill="#9fd0ef"/><rect y="110" width="200" height="90" fill="#2e6fa6"/><path d="M0 110l200-40v40z" fill="#5a7d4a"/><path d="M20 112h160" stroke="#c7372f" stroke-width="4"/><path d="M40 112V70M160 112V70" stroke="#c7372f" stroke-width="5"/><path d="M40 72q60 40 120 0" stroke="#c7372f" stroke-width="2" fill="none"/><path d="M60 150h50l-8 10H66z" fill="#fff"/><rect x="74" y="140" width="18" height="10" fill="#fff"/><circle cx="40" cy="40" r="16" fill="#fff6d0"/>'),
    germany: svg('0 0 200 200', '<rect width="200" height="200" fill="#1a2540"/><rect x="24" y="44" width="152" height="36" fill="#111"/><rect x="24" y="80" width="152" height="36" fill="#d0312d"/><rect x="24" y="116" width="152" height="36" fill="#f2c230"/><text x="100" y="182" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="18" fill="#9cc0ff">SOON</text>'),
    desk: svg('0 0 200 200', '<rect width="200" height="200" fill="#20242e"/><rect x="18" y="40" width="80" height="52" rx="4" fill="#3a6df0"/><rect x="104" y="40" width="80" height="52" rx="4" fill="#7c4dff"/><rect x="54" y="92" width="8" height="18" fill="#555"/><rect x="140" y="92" width="8" height="18" fill="#555"/><rect y="110" width="200" height="90" fill="#2a3150"/><rect x="40" y="124" width="90" height="16" rx="3" fill="#11141f"/><rect x="146" y="122" width="22" height="30" rx="10" fill="#11141f"/><rect x="170" y="60" width="18" height="50" rx="3" fill="#111"/><circle cx="179" cy="72" r="5" fill="#ff4d8d"/><circle cx="179" cy="88" r="5" fill="#4dd2ff"/>'),
    vr: svg('0 0 200 200', '<rect width="200" height="200" fill="#dde6f2"/><rect x="36" y="72" width="128" height="62" rx="28" fill="#f8f8f8" stroke="#333" stroke-width="3"/><rect x="50" y="84" width="100" height="38" rx="18" fill="#1d2430"/><path d="M36 100H14M164 100h22" stroke="#333" stroke-width="6" stroke-linecap="round"/><circle cx="78" cy="103" r="5" fill="#64c7ff"/><circle cx="122" cy="103" r="5" fill="#64c7ff"/>'),
    camera: svg('0 0 200 200', '<rect width="200" height="200" fill="#efd9c7"/><rect x="30" y="66" width="140" height="88" rx="10" fill="#222"/><rect x="50" y="52" width="40" height="18" rx="4" fill="#333"/><circle cx="104" cy="110" r="34" fill="#444"/><circle cx="104" cy="110" r="24" fill="#111"/><circle cx="96" cy="102" r="6" fill="#fff" fill-opacity=".5"/><circle cx="152" cy="80" r="5" fill="#e23b3b"/>'),
    timeline: svg('0 0 200 200', '<rect width="200" height="200" fill="#1b1d26"/><rect x="12" y="20" width="176" height="80" rx="4" fill="#2b2f3d"/><rect x="12" y="112" width="176" height="72" fill="#232633"/><rect x="18" y="120" width="60" height="12" rx="2" fill="#6a8cff"/><rect x="82" y="120" width="44" height="12" rx="2" fill="#6a8cff"/><rect x="130" y="120" width="52" height="12" rx="2" fill="#6a8cff"/><rect x="30" y="138" width="80" height="12" rx="2" fill="#b96aff"/><rect x="18" y="158" width="164" height="10" rx="2" fill="#3fc48a"/><rect x="100" y="112" width="2" height="72" fill="#ff5050"/><path d="M60 40l40 22-40 22z" fill="#fff" fill-opacity=".8"/>'),
    mic: svg('0 0 200 200', '<rect width="200" height="200" fill="#d6e5d2"/><rect x="74" y="30" width="52" height="86" rx="26" fill="#2a2a2a"/><path d="M80 50h40M80 64h40M80 78h40M80 92h40" stroke="#555" stroke-width="3"/><path d="M60 92q0 46 40 46t40-46" stroke="#2a2a2a" stroke-width="7" fill="none"/><rect x="96" y="138" width="8" height="30" fill="#2a2a2a"/><rect x="70" y="166" width="60" height="8" rx="4" fill="#2a2a2a"/>'),
  };
  const STK = {
    plane: svg('0 0 120 80', '<path d="M8 44l100-34-28 60-20-20-18 14 4-22z" fill="#fff" stroke="#05070d" stroke-width="3" stroke-linejoin="round"/><path d="M60 50l48-40" stroke="#05070d" stroke-width="3"/><path d="M4 70q20-14 40-6" stroke="#9cc0ff" stroke-width="2" stroke-dasharray="4 5" fill="none"/>'),
    pad: svg('0 0 140 90', '<path d="M30 14h80c18 0 28 12 28 30 0 22-8 40-22 40-12 0-16-14-26-14H50c-10 0-14 14-26 14C10 84 2 66 2 44 2 26 12 14 30 14z" fill="#7c4dff" stroke="#fff" stroke-width="6"/><path d="M34 34v22M23 45h22" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="36" r="6" fill="#fff"/><circle cx="114" cy="50" r="6" fill="#fff"/><circle cx="88" cy="50" r="6" fill="#fff"/><circle cx="100" cy="62" r="6" fill="#fff"/>'),
    badge: svg('0 0 120 120', '<circle cx="60" cy="60" r="54" fill="#ffcf3d" stroke="#fff" stroke-width="6"/><circle cx="60" cy="60" r="42" fill="none" stroke="#05070d" stroke-width="2" stroke-dasharray="3 4"/><text x="60" y="58" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="17" font-weight="700" fill="#05070d">EGYcon</text><text x="60" y="78" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" fill="#05070d">PRESS 2023</text>'),
    clap: svg('0 0 120 110', '<rect x="10" y="40" width="100" height="62" rx="4" fill="#222" stroke="#fff" stroke-width="5"/><path d="M10 40l96-26 6 18-96 26z" fill="#fff" stroke="#222" stroke-width="3"/><path d="M28 34l10 14M52 28l10 14M76 22l10 14" stroke="#222" stroke-width="6"/><text x="60" y="82" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="14" fill="#fff">TAKE 1</text>'),
    star: svg('0 0 100 100', '<path d="M50 6l13 28 30 4-22 21 6 30-27-15-27 15 6-30L7 38l30-4z" fill="#3b6bff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>'),
    heart: svg('0 0 100 90', '<path d="M50 84S8 58 8 30C8 14 20 6 32 6c9 0 15 5 18 12 3-7 9-12 18-12 12 0 24 8 24 24 0 28-42 54-42 54z" fill="#ff5c8a" stroke="#fff" stroke-width="6"/>'),
    code: svg('0 0 120 80', '<rect x="4" y="4" width="112" height="72" rx="14" fill="#3b6bff" stroke="#fff" stroke-width="6"/><text x="60" y="52" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="28" fill="#fff">&lt;/&gt;</text>'),
    printer: svg('0 0 120 110', '<rect x="12" y="10" width="96" height="90" rx="6" fill="#fafafa" stroke="#05070d" stroke-width="4"/><path d="M12 30h96" stroke="#05070d" stroke-width="4"/><rect x="50" y="30" width="20" height="12" fill="#ff8a3d"/><path d="M60 42v24" stroke="#05070d" stroke-width="3"/><path d="M40 80l20-12 20 12z" fill="#4dd2ff" stroke="#05070d" stroke-width="3"/>'),
  };

  // ---------- building blocks ----------
  const esc = s => String(s).replace(/"/g, '&quot;');
  const pos = s => 'style="' + s + '"';
  const rot = (x, y, r, extra) => pos('left:' + x + 'px;top:' + y + 'px;--r:' + r + 'deg;' + (extra || ''));
  const pol = (art, cap, backTxt, x, y, w, r) => '<figure class="j-pol j-corner" data-flip ' + rot(x, y, r, 'width:' + w + 'px') + '><i class="j-tape"></i><div class="j-pol-in"><div class="j-pf"><span class="j-ph">' + art + '</span><figcaption>' + cap + '</figcaption></div><div class="j-pb"><p>' + backTxt + '</p><small>tap to flip back</small></div></div><i class="j-tip">tap to flip</i></figure>';
  const stk = (k, x, y, w, r, more) => '<span class="j-stk"' + (more ? ' data-more="' + esc(more) + '"' : '') + ' ' + rot(x, y, r, 'width:' + w + 'px') + '>' + STK[k] + '</span>';
  const note = (id, text, x, y, r) => '<button class="j-note" data-note="' + id + '" ' + rot(x, y, r) + '><small>OPEN ME</small>' + text + '</button>';
  const lbl = (t, x, y, cls) => '<div class="j-lbl ' + (cls || '') + '" ' + pos('left:' + x + 'px;top:' + y + 'px') + '>' + t + '</div>';
  const txt = (html, x, y, w) => '<div class="j-txt" ' + pos('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px') + '>' + html + '</div>';
  const tag = (small, t, more, x, y, r) => '<button class="j-tag" data-more="' + esc(more) + '" ' + rot(x, y, r || 0) + '><span><small>' + small + ' ✦</small>' + t + '</span></button>';
  const stamp = (html, cls, more, x, y, r) => '<button class="j-stamp ' + (cls || '') + '" data-more="' + esc(more) + '" ' + rot(x, y, r) + '>' + html + '</button>';
  const tl = (rows, top) => '<ol class="j-tl" ' + pos('top:' + top + 'px') + '>' + rows.map(([y, t, m]) => '<li><button data-tl><b>' + y + '</b><span>' + t + ' <i>+</i></span></button><p>' + m + '</p></li>').join('') + '</ol>';
  const hand = (t, x, y) => '<span class="j-hand" ' + pos('left:' + x + 'px;top:' + y + 'px') + '>' + t + '</span>';

  const NOTES = {
    brag: { h: 'a small brag', b: '<ul><li>100K+ followers across TikTok, YouTube and Instagram</li><li>872.7K likes on TikTok</li><li>21 brands I’ve worked with, from MSI to Haier</li><li>two companies of my own: AuraCode and Darsify</li></ul>' },
    next: { h: 'what’s next', b: '<p>Finish my degree, grow AuraCode and Darsify, and keep making videos people actually finish watching.</p><p>And travel more. Germany is first on the list.</p>' },
    stop: { h: 'next stop', b: '<p>Germany. I’m learning German so I can get around properly when I go.</p><p>Turkey in 2018 is still one of my favourite memories, and I want more trips like it.</p>' },
    viral: { h: 'my most viral video', b: '<p>737.9K views on one TikTok: how to free up your phone’s storage for free.</p><p>What I learned: the first second decides everything. Show the thing, then explain it.</p>' },
    edit: { h: 'how I edit', b: '<ul><li>Cut tight first, polish later</li><li>Sound carries half the video</li><li>Every shot should answer “why is this here?”</li></ul>' },
  };

  const CHECK = [['de', 'learn German basics'], ['cam', 'pack the camera and the mic'], ['spots', 'a list of tech spots to film'], ['tix', 'book the ticket']];

  // each page: [extra classes, html]
  const PAGES = [
    () => ['j-cover', '<i class="j-stitch"></i><i class="j-band"></i><div class="j-plate"><b>JOURNAL</b><span>of Eyad Zein</span></div><div class="j-hello">drag the page or click it to open →</div>'],
    () => ['j-grid', lbl('This journal belongs to', 40, 44, 'j-dark') +
      '<div class="j-big" ' + pos('left:40px;top:120px') + '>Eyad<br>Zein</div>' +
      txt('Software engineering student, content creator and video editor, from Cairo.', 42, 290, 380) +
      '<div class="j-how" ' + pos('left:40px;top:400px;width:400px') + '><b>How to read it</b><span>drag a page or click it to turn</span><span>tap photos to flip them over</span><span>tap anything with a ✦ to see more</span></div>' +
      stk('star', 380, 60, 60, 12, 'Hi! Thanks for opening my journal.')],
    () => ['', lbl('Who is Eyad?', 40, 40) +
      txt('Hi, I’m <mark>Eyad</mark>. I study software engineering, edit videos, make tech content and build things for the web. I like making things people actually use.', 42, 104, 250) +
      pol(ART.desk, 'my desk, my lab', 'Two monitors, a lot of cables, and almost every video I’ve made since 2019 started here.', 300, 92, 150, 6) +
      tag('studying', 'Software Engineering · GUC', 'B.S. at the German University in Cairo, since October 2024.', 40, 330, -2) +
      tag('speaks', 'Arabic · English · German', 'Arabic is my first language, English is advanced, and German is the one I’m learning now.', 40, 396, 1) +
      tag('makes', 'videos · content · websites', 'The three screens on my desk: Video, Content and Code.', 40, 462, -1) +
      note('brag', 'a small brag', 300, 420, 5) +
      stk('code', 70, 540, 84, 8, 'I write code for the web: this whole site is hand-made HTML, CSS and JavaScript.') + stk('heart', 360, 560, 60, -10, 'Made with a lot of late nights.')],
    () => ['', lbl('My journey', 40, 40, 'j-dark') + hand('tap a year to open it', 250, 52) +
      tl([['2019', 'taught myself video editing', 'Summer 2019, with Premiere Pro and a lot of tutorials. I haven’t stopped since.'],
        ['2020', 'started freelancing', 'Editing, shooting and design for clients across different industries.'],
        ['2021', 'my tech channel, @eyadzeinyt', 'Tech tips and reviews on TikTok, YouTube and Instagram. Today it’s 100K+ followers.'],
        ['2022', 'Ebhar Misr: a 3D printer for $120', 'A grant for gifted students. I competed with a low-cost 3D printer priced at $120.']], 116) +
      stk('printer', 360, 530, 80, 8, 'The $120 3D printer: proof that good ideas don’t need big budgets.')],
    () => ['', hand('…and then', 40, 52) +
      tl([['2023', 'covered EGYcon', 'EGYcon X and the Summer Cosplay event: coverage of cosplay, gaming and fans.'],
        ['2024', 'Software Engineering at GUC', 'Started my degree at the German University in Cairo in October.'],
        ['2025', 'Paragon, then OG-Bees', 'Content creator at Paragon Developments from August, and UGC creator for OG-Bees from November.'],
        ['2026', 'AuraCode, Darsify & Glassroom', 'Co-founded AuraCode and Darsify, and started editing podcasts for Glassroom.']], 100) +
      note('next', 'what’s next?', 290, 500, -4) + hand('still writing it ✎', 44, 560)],
    () => ['j-grid', lbl('Little trips', 40, 40) +
      pol(ART.istanbul, 'Istanbul, 2018', 'Turkey, 2018: the old streets and the mosques on the skyline. Still one of my best memories.', 36, 108, 190, -5) +
      pol(ART.bosphorus, 'the Bosphorus', 'On the water, between Europe and Asia.', 254, 140, 180, 4) +
      stamp('ISTANBUL<br>TÜRKİYE<br>2018', '', 'Stamped in 2018.', 50, 420, 6) +
      stamp('CAIRO<br><i>✈</i><br>EGYPT', 'j-round', 'Home base.', 330, 420, -12) +
      stk('plane', 190, 440, 100, -12, 'Next flight: Germany.')],
    () => ['', lbl('Next stop: Germany', 40, 40, 'j-green') +
      pol(ART.germany, 'Germany, soon', 'I’m learning German so I can get around properly when I go.', 290, 100, 150, 5) +
      '<div class="j-list" ' + pos('left:40px;top:120px;width:230px') + '><b>before I go ✦</b>' + CHECK.map(([k, t]) => '<button data-check="' + k + '" class="' + (ST.checks[k] ? 'on' : '') + '"><i></i>' + t + '</button>').join('') + '</div>' +
      stamp('GERMANY<br>· SOON ·', 'j-dash', 'Not stamped yet.', 60, 420, -4) +
      note('stop', 'next stop', 290, 470, 4)],
    () => ['', lbl('Setup, gaming & tech', 40, 40, 'j-green') +
      pol(ART.desk, 'where it happens', 'I’ve built PCs from 3K to 315K EGP for my channel, and I still can’t stop changing my own setup.', 36, 108, 190, -3) +
      pol(ART.vr, 'Pico 4 days', 'A Pico 4 VR video with Invision Technology: 276.9K views on TikTok.', 264, 130, 170, 5) +
      stk('pad', 50, 430, 110, 10, 'Games and anime are a big part of what I watch, play and make content about.') +
      stk('badge', 190, 440, 96, -8, 'EGYcon 2023: I covered it as a content creator.') +
      note('viral', 'my most viral video', 300, 470, -3)],
    () => ['j-grid', lbl('Brands I’ve worked with', 40, 40) + hand('tap a logo', 330, 52) +
      '<div class="j-brands">' + BRANDS.map(b => '<button class="j-brand' + (b.dark ? ' dk' : '') + '" data-more="' + esc('<b>' + b.n + '</b>' + b.us) + '" title="' + esc(b.n) + '"><img src="' + b.f + '" alt="' + esc(b.n) + '" loading="lazy"></button>').join('') + '</div>'],
    () => ['j-grid', lbl('Behind the camera', 40, 40, 'j-dark') +
      pol(ART.camera, 'always rolling', 'Self-taught since 2019. I plan, shoot and edit my own content.', 36, 104, 160, -4) +
      pol(ART.timeline, 'my timeline', 'Premiere Pro and After Effects, every day.', 230, 96, 160, 3) +
      pol(ART.mic, 'podcast days', 'Long episodes and the short clips cut from them, for Glassroom.', 280, 330, 150, -5) +
      stk('clap', 60, 360, 100, -8, 'Take 1 is never the one.') +
      note('edit', 'how I edit', 60, 500, 3)],
    () => ['', lbl('Things I’ve built', 40, 40) +
      '<div class="j-cards">' +
      '<button class="j-card" data-more="' + esc('<b>AuraCode</b>The studio I co-founded. I lead its business direction and operations. <a href="https://auraacode.com" target="_blank" rel="noopener">auraacode.com ↗</a>') + '"><small>CO-FOUNDER · CEO</small><b>AuraCode</b><span>a studio for websites and apps ✦</span></button>' +
      '<button class="j-card" data-more="' + esc('<b>Darsify</b>An education platform for classes, payments, attendance, assessments and student progress. I lead the product.') + '"><small>CO-FOUNDER · CEO</small><b>Darsify</b><span>education, made simple ✦</span></button>' +
      '<button class="j-card" data-more="' + esc('<b>DashZone</b>A Cairo delivery marketplace on SQL Server, built by a team of five. I built the whole customer side. <a href="https://github.com/KiritoBloom/dashzone-milestone-3" target="_blank" rel="noopener">code ↗</a>') + '"><small>UNI PROJECT</small><b>DashZone</b><span>one cart, many shops ✦</span></button>' +
      '<button class="j-card" data-more="' + esc('<b>This site</b>A 3D room you can walk around, three portfolios on the screens, and this journal. All hand-made.') + '"><small>YOU ARE HERE</small><b>This portfolio</b><span>a room, three screens ✦</span></button>' +
      '</div>'],
    () => ['', lbl('To be continued…', 40, 40) +
      txt('More pages coming: real photos, more trips, and whatever I build next.<br>Want to make something together?', 42, 110, 390) +
      '<div class="jn-links" ' + pos('left:40px;top:260px;width:400px') + '><a href="mailto:eyadzeinbuisness@gmail.com">Email me</a><a href="https://wa.me/201205162798" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.instagram.com/eyadzein32/" target="_blank" rel="noopener">Instagram</a><a href="https://www.tiktok.com/@eyadzeinyt" target="_blank" rel="noopener">TikTok</a></div>' +
      stk('heart', 200, 430, 80, -6, 'Thanks for reading this far.') + hand('— Eyad', 200, 540)],
    () => ['j-cover j-back', '<i class="j-stitch"></i><div class="j-mono">EZ</div><div class="j-hello">thanks for reading</div>'],
  ];
  const N = PAGES.length;

  // ---------- render ----------
  const two = () => innerWidth >= 760;
  const maxCur = () => (two() ? Math.floor(N / 2) : N - 1);
  const pg = (i, side) => {
    if (i === 'blank') return '<div class="j-pg j-' + side + '"></div>';
    if (i < 0 || i >= N) return '';
    const [cls, html] = PAGES[i]();
    const num = i > 0 && i < N - 1 ? '<span class="j-num">' + i + '</span>' : '';
    return '<div class="j-pg j-' + side + ' ' + cls + '" data-i="' + i + '">' + html + num + '</div>';
  };
  function render() {
    hideBubble();
    const t = two(), R = t ? 2 * cur : cur;
    book.classList.toggle('one', !t);
    book.classList.toggle('closed', t && cur === 0);
    leftS.innerHTML = t ? pg(R - 1, 'L') : '';
    rightS.innerHTML = pg(R, 'R');
    leaf.hidden = true;
    counter.textContent = t ? (cur === 0 ? 'cover' : (R - 1) + (R < N ? '–' + R : '') + ' of ' + (N - 2)) : (cur === 0 ? 'cover' : cur + ' of ' + (N - 2));
    if (t && R >= N - 1) counter.textContent = 'the end';
    if (!t && cur === N - 1) counter.textContent = 'the end';
    prevB.disabled = cur === 0; nextB.disabled = cur >= maxCur();
    fit();
  }
  function setAngle(a) {
    leaf.style.transform = 'rotateY(' + a + 'deg)';
    const p = Math.abs(a) / 180, sh = Math.sin(p * Math.PI);
    leaf.style.setProperty('--shf', (sh * 0.45 + p * 0.25).toFixed(3));
    leaf.style.setProperty('--shb', (sh * 0.45 + (1 - p) * 0.25).toFixed(3));
  }
  function setup(dir) {
    hideBubble();
    const t = two(), R = t ? 2 * cur : cur;
    leaf.style.transition = 'none'; leaf.hidden = false;
    if (dir > 0) {
      fFront.innerHTML = pg(R, 'R'); fBack.innerHTML = t ? pg(R + 1, 'L') : pg('blank', 'L');
      rightS.innerHTML = pg(t ? R + 2 : R + 1, 'R'); setAngle(0);
      if (t && cur === 0) book.classList.remove('closed');
    } else {
      fFront.innerHTML = pg(t ? R - 2 : cur - 1, 'R'); fBack.innerHTML = t ? pg(R - 1, 'L') : pg('blank', 'L');
      if (t) leftS.innerHTML = pg(R - 3, 'L');
      setAngle(-180);
    }
  }
  function finish(dir, done) {
    leaf.style.transition = 'transform .55s cubic-bezier(.3,.1,.25,1)';
    requestAnimationFrame(() => setAngle(done ? (dir > 0 ? -180 : 0) : (dir > 0 ? 0 : -180)));
    setTimeout(() => { if (done) cur += dir; busy = false; render(); }, 580);
  }
  function go(dir) {
    if (busy || drag) return;
    if ((dir > 0 && cur >= maxCur()) || (dir < 0 && cur <= 0)) return;
    busy = true; setup(dir);
    requestAnimationFrame(() => finish(dir, true));
  }

  // ---------- little "see more" bubbles ----------
  function hideBubble() { if (bubble) { bubble.remove(); bubble = null; } }
  function showBubble(el, html) {
    const page = el.closest('.j-pg'); if (!page) return;
    if (bubble && bubble._for === el) { hideBubble(); return; }
    hideBubble();
    const s = scale(), pr = page.getBoundingClientRect(), r = el.getBoundingClientRect();
    bubble = document.createElement('div'); bubble.className = 'j-bubble'; bubble._for = el; bubble.innerHTML = html;
    page.appendChild(bubble);
    const bw = 230, x = Math.min(PW - bw - 14, Math.max(14, (r.left - pr.left) / s + (r.width / s) / 2 - bw / 2));
    let y = (r.bottom - pr.top) / s + 8;
    bubble.style.left = x + 'px'; bubble.style.width = bw + 'px';
    const bh = bubble.offsetHeight;
    if (y + bh > PH - 16) y = Math.max(14, (r.top - pr.top) / s - bh - 8);
    bubble.style.top = y + 'px';
  }

  // ---------- interactions ----------
  const INTERACTIVE = '[data-flip],[data-more],[data-note],[data-check],[data-tl],a,button,.j-bubble';
  function onClick(e) {
    const t = e.target;
    if (t.closest('.j-bubble a')) return;
    if (t.closest('.j-bubble')) { hideBubble(); return; }
    const f = t.closest('[data-flip]'); if (f) { f.classList.toggle('flip'); hideBubble(); return; }
    const n = t.closest('[data-note]');
    if (n) { const d = NOTES[n.dataset.note]; root.querySelector('.jn-card-b').innerHTML = '<h4>' + d.h + '</h4>' + d.b; reader.hidden = false; reader.querySelector('.j-x').focus(); return; }
    const c = t.closest('[data-check]');
    if (c) { const k = c.dataset.check; ST.checks[k] = !ST.checks[k]; c.classList.toggle('on', !!ST.checks[k]); return; }
    const l = t.closest('[data-tl]');
    if (l) { l.parentElement.classList.toggle('open'); return; }
    const m = t.closest('[data-more]');
    if (m) { m.classList.remove('pop'); void m.offsetWidth; m.classList.add('pop'); showBubble(m, m.dataset.more); return; }
  }
  function pointerDown(e) {
    if (busy || e.button > 0 || e.target.closest(INTERACTIVE)) return;
    drag = { x: e.clientX, y: e.clientY, dir: 0, p: 0, id: e.pointerId };
  }
  function pointerMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.dir) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      const dir = dx < 0 ? 1 : -1;
      if ((dir > 0 && cur >= maxCur()) || (dir < 0 && cur <= 0)) { drag = null; return; }
      drag.dir = dir; busy = true; setup(dir);
      try { book.setPointerCapture(e.pointerId); } catch (_) {}
    }
    const w = PW * scale() * (two() ? 1.1 : 0.9);
    drag.p = Math.max(0, Math.min(1, -dx * drag.dir / w));
    setAngle(drag.dir > 0 ? -180 * drag.p : -180 * (1 - drag.p));
  }
  function pointerUp(e) {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.dir) { finish(d.dir, d.p > 0.3); return; }
    // a plain click on the paper turns the page
    const r = book.getBoundingClientRect(), right = e.clientX > r.left + r.width / 2;
    if (Math.abs(e.clientX - d.x) < 6 && Math.abs(e.clientY - d.y) < 6 && !e.target.closest(INTERACTIVE)) go(right ? 1 : -1);
  }

  function scale() { return parseFloat(book.dataset.s || '1'); }
  function fit() {
    if (!root) return;
    const w = two() ? PW * 2 : PW;
    const s = Math.max(0.3, Math.min((innerWidth - 32) / w, (innerHeight - 150) / PH, 1.25));
    book.dataset.s = s;
    book.style.width = w + 'px'; book.style.marginLeft = -w / 2 + 'px';
    book.style.transform = 'scale(' + s + ')';
  }

  function build() {
    root = document.createElement('div');
    root.className = 'jn'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Eyad’s journal');
    root.innerHTML = '<div class="jn-scrim"></div><p class="jn-hint">drag or click a page to turn · tap things to see more</p>' +
      '<button class="jn-close" aria-label="Close journal">✕</button>' +
      '<div class="jn-book"><div class="jn-board"></div><div class="jn-slot jn-sL"></div><div class="jn-slot jn-sR"></div>' +
      '<div class="jn-leaf" hidden><div class="jn-face jn-ff"></div><div class="jn-face jn-fb"></div></div><i class="jn-spine"></i><i class="jn-ribbon"></i></div>' +
      '<div class="jn-ctl"><button class="jn-prev" aria-label="Previous page">‹</button><span class="jn-count"></span><button class="jn-next" aria-label="Next page">›</button></div>' +
      '<div class="jn-reader" hidden><div class="jn-card" role="document"><button class="j-x" aria-label="Close note">✕</button><div class="jn-card-b"></div></div></div>';
    document.body.appendChild(root);
    book = root.querySelector('.jn-book'); leftS = root.querySelector('.jn-sL'); rightS = root.querySelector('.jn-sR');
    leaf = root.querySelector('.jn-leaf'); fFront = root.querySelector('.jn-ff'); fBack = root.querySelector('.jn-fb');
    counter = root.querySelector('.jn-count'); prevB = root.querySelector('.jn-prev'); nextB = root.querySelector('.jn-next');
    reader = root.querySelector('.jn-reader');
    prevB.onclick = () => go(-1); nextB.onclick = () => go(1);
    root.querySelector('.jn-close').onclick = close;
    root.querySelector('.jn-scrim').onclick = close;
    reader.onclick = (e) => { if (e.target === reader || e.target.closest('.j-x')) reader.hidden = true; };
    book.addEventListener('click', onClick);
    book.addEventListener('pointerdown', pointerDown);
    book.addEventListener('pointermove', pointerMove);
    book.addEventListener('pointerup', pointerUp);
    book.addEventListener('pointercancel', () => { if (drag && drag.dir) finish(drag.dir, false); drag = null; });
    document.addEventListener('keydown', (e) => {
      if (!root.classList.contains('on')) return;
      if (e.key === 'Escape') { if (!reader.hidden) reader.hidden = true; else if (bubble) hideBubble(); else close(); }
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    });
    let lastTwo = two();
    window.addEventListener('resize', () => {
      if (!root.classList.contains('on')) return;
      const t = two();
      if (t !== lastTwo) { cur = t ? Math.ceil(cur / 2) : Math.max(0, 2 * cur - 1); lastTwo = t; }
      if (!busy) render(); else fit();
    });
  }

  function open() {
    if (!root) build();
    lastFocus = document.activeElement;
    if (cur > maxCur()) cur = maxCur();
    render();
    root.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => nextB.focus(), 50);
  }
  function close() {
    if (!root) return;
    root.classList.remove('on'); reader.hidden = true; hideBubble();
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.openJournal = open;
  window.closeJournal = close;
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-journal]'); if (b) { e.preventDefault(); open(); } });
})();
