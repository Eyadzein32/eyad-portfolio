/* The desk player: an original synthwave loop made live with the Web Audio API (no audio files, nothing licensed).
   window.roomMusic.toggle() starts or pauses it; level() gives 0..1 for the visuals. */
(function () {
  let ctx, master, comp, an, data, delay, fb, wet, timer = null, playing = false, step = 0, nextT = 0;
  const BPM = 92, S16 = 60 / BPM / 4, LOOK = 0.12;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  // A minor, midnight-blue: Am9 · Fmaj7 · Cmaj7 · G6 (one bar each, 4-bar loop)
  const CH = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 67], [48, 52, 55, 59, 64], [55, 59, 62, 64, 67]];
  const BASS = [33, 29, 36, 31];
  const ARP = [0, 2, 3, 4, 3, 2, 1, 2];
  const LISTENERS = new Set();

  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0;
    comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3;
    an = ctx.createAnalyser(); an.fftSize = 256; data = new Uint8Array(an.frequencyBinCount);
    master.connect(comp); comp.connect(an); an.connect(ctx.destination);
    // dotted-eighth echo for the pluck
    delay = ctx.createDelay(1); delay.delayTime.value = S16 * 3;
    fb = ctx.createGain(); fb.gain.value = 0.32; wet = ctx.createGain(); wet.gain.value = 0.28;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
    delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(wet); wet.connect(master);
  }
  const env = (g, t, a, peak, d, sus, r, end) => {
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.setTargetAtTime(sus, t + a, d); g.gain.setTargetAtTime(0.0001, end, r);
  };
  let noiseBuf;
  const noise = () => {
    if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; return s;
  };

  function pad(notes, t, len) {
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 2;
    f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1500, t + len * 0.5); f.frequency.linearRampToValueAtTime(700, t + len);
    const g = ctx.createGain(); env(g, t, 0.35, 0.05, 0.6, 0.04, 0.4, t + len - 0.1);
    f.connect(g); g.connect(master);
    notes.forEach(n => [-7, 7].forEach(det => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(n); o.detune.value = det; o.connect(f); o.start(t); o.stop(t + len + 1.5); }));
  }
  function bass(n, t, len) {
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = hz(n);
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = hz(n - 12);
    const g = ctx.createGain(); env(g, t, 0.01, 0.32, 0.15, 0.2, 0.05, t + len);
    o.connect(g); o2.connect(g); g.connect(master); o.start(t); o2.start(t); o.stop(t + len + 0.4); o2.stop(t + len + 0.4);
  }
  function pluck(n, t) {
    const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = hz(n + 12);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(400, t + 0.25);
    const g = ctx.createGain(); env(g, t, 0.005, 0.06, 0.08, 0.0001, 0.05, t + 0.3);
    o.connect(f); f.connect(g); g.connect(master); g.connect(delay); o.start(t); o.stop(t + 0.5);
  }
  function kick(t) {
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.7, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.4);
  }
  function snare(t) {
    const s = noise(); const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.8;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.22, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    s.connect(f); f.connect(g); g.connect(master); g.connect(delay); s.start(t, Math.random() * 0.5); s.stop(t + 0.25);
  }
  function hat(t, open) {
    const s = noise(); const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000;
    const g = ctx.createGain(); g.gain.setValueAtTime(open ? 0.06 : 0.035, t); g.gain.exponentialRampToValueAtTime(0.001, t + (open ? 0.2 : 0.05));
    s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * 0.5); s.stop(t + 0.22);
  }

  function schedule() {
    while (nextT < ctx.currentTime + LOOK) {
      const bar = Math.floor(step / 16) % 4, s = step % 16, phrase = Math.floor(step / 64) % 4, t = nextT;
      if (s === 0) { pad(CH[bar], t, S16 * 16); }
      if (s % 4 === 0 || s === 14) bass(BASS[bar] + (s === 14 ? 12 : 0), t, S16 * (s === 14 ? 1.5 : 3));
      if (phrase > 0 && s % 2 === 0) pluck(CH[bar][ARP[(s / 2) % 8]], t);
      if (phrase > 0) {
        if (s === 0 || s === 10 || (s === 7 && bar === 3)) kick(t);
        if (s === 4 || s === 12) snare(t);
        if (s % 2 === 0) hat(t, s === 14);
      }
      step++; nextT += S16 * (s % 2 ? 0.94 : 1.06); // a little swing
    }
  }

  function play() {
    if (!ctx) init();
    ctx.resume();
    if (gOn) guitar(false);
    if (!playing) { step = 0; nextT = ctx.currentTime + 0.08; timer = setInterval(schedule, 25); schedule(); }
    playing = true;
    master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0.55, ctx.currentTime, 0.4);
    LISTENERS.forEach(f => f(true));
  }
  function pause() {
    if (!ctx || !playing) return;
    playing = false;
    master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
    setTimeout(() => { if (!playing) { clearInterval(timer); timer = null; if (!gOn) ctx.suspend(); } }, 700);
    LISTENERS.forEach(f => f(false));
  }
  function level() {
    if (!an || !playing) return 0;
    an.getByteFrequencyData(data); let s = 0; for (let i = 2; i < 40; i++) s += data[i]; return s / (38 * 255);
  }
  function bands(n) {
    const out = new Array(n).fill(0); if (!an || !playing) return out;
    an.getByteFrequencyData(data); const per = Math.floor(64 / n);
    for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < per; j++) s += data[2 + i * per + j]; out[i] = s / (per * 255); }
    return out;
  }
  // ---------- the guitar he plays on the bean bag: plucked strings (Karplus-Strong), strummed Am F C G ----------
  let gOn = false, gTimer = null, gStep = 0, gNext = 0, gStart = 0, gBus = null;
  const G_EIGHTH = 60 / 88 / 2;
  const GCH = [[45, 52, 57, 60, 64], [41, 48, 53, 57, 60, 65], [48, 52, 55, 60, 64], [43, 47, 50, 55, 59, 67]];
  const PATTERN = [[0, 1], [2, 1], [3, -1], [5, -1], [6, 1], [7, -1]];   // eighth, direction (1 down, -1 up)
  const strCache = {};
  function stringBuf(m) {
    if (strCache[m]) return strCache[m];
    const sr = ctx.sampleRate, f = hz(m), len = Math.floor(sr * 2.6), b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0);
    const N = Math.max(2, Math.round(sr / f)), ring = new Float32Array(N);
    let last = 0; for (let i = 0; i < N; i++) { const r = Math.random() * 2 - 1; ring[i] = (r + last) * 0.5; last = r; }
    const decay = 0.4985 + Math.min(0.0012, f / 400000);
    for (let i = 0, j = 0; i < len; i++) { const a = ring[j], nj = (j + 1) % N; d[i] = a; ring[j] = (a + ring[nj]) * decay; j = nj; }
    return (strCache[m] = b);
  }
  const ringing = [];
  function strum(chord, dir, t, vel) {
    const notes = dir > 0 ? chord : chord.slice(-4).reverse();
    notes.forEach((m, i) => {
      const si = chord.indexOf(m), prev = ringing[si];
      if (prev) { prev.g.gain.setTargetAtTime(0.0001, t + i * 0.011, 0.03); prev.s.stop(t + i * 0.011 + 0.3); }
      const src = ctx.createBufferSource(); src.buffer = stringBuf(m);
      const g = ctx.createGain(); g.gain.value = vel * (dir > 0 ? 1 : 0.7) * (0.85 + Math.random() * 0.3);
      src.connect(g); g.connect(gBus); src.start(t + i * (dir > 0 ? 0.012 : 0.009));
      ringing[si] = { s: src, g };
    });
  }
  function gSchedule() {
    while (gNext < ctx.currentTime + 0.15) {
      const bar = Math.floor(gStep / 8) % 4, e = gStep % 8, hit = PATTERN.find(p => p[0] === e);
      if (hit) strum(GCH[bar], hit[1], gNext, e === 0 ? 0.36 : 0.26);
      gStep++; gNext += G_EIGHTH;
    }
  }
  function guitar(on) {
    if (on) {
      if (!ctx) init(); ctx.resume();
      if (playing) pause();
      if (gOn) return; gOn = true;
      if (!gBus) {
        gBus = ctx.createGain(); gBus.gain.value = 0;
        const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 3800;
        const body = ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = 180; body.gain.value = 4;
        gBus.connect(body); body.connect(tone); tone.connect(comp); tone.connect(delay);
      }
      gBus.gain.cancelScheduledValues(ctx.currentTime); gBus.gain.setTargetAtTime(0.9, ctx.currentTime, 0.2);
      gStep = 0; gStart = gNext = ctx.currentTime + 0.1; gTimer = setInterval(gSchedule, 25); gSchedule();
    } else {
      if (!gOn) return; gOn = false;
      gBus.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
      setTimeout(() => { if (!gOn) { clearInterval(gTimer); gTimer = null; if (!playing) ctx.suspend(); } }, 1200);
    }
  }
  const guitarBeat = () => (gOn && ctx ? Math.max(0, (ctx.currentTime - gStart) / G_EIGHTH) : -1);
  const prime = () => { if (!ctx) init(); ctx.resume(); };
  // a small pill so the music can be paused from anywhere on the site
  let pill;
  LISTENERS.add(on => {
    if (!pill) {
      pill = document.createElement('button'); pill.type = 'button'; pill.className = 'np-pill';
      pill.innerHTML = '<i class="np-eq"><b></b><b></b><b></b></i><span><small>Now playing</small>Night Shift</span><em>Pause</em>';
      pill.addEventListener('click', () => (playing ? pause() : play()));
      const st = document.createElement('style');
      st.textContent = '.np-pill{position:fixed;left:16px;bottom:16px;z-index:150;display:flex;align-items:center;gap:12px;padding:9px 16px 9px 12px;border-radius:999px;border:1px solid var(--line);background:color-mix(in srgb,var(--surface) 88%,transparent);backdrop-filter:blur(10px);color:var(--fg);font:600 14px/1.15 var(--body);cursor:pointer;text-align:left;box-shadow:0 10px 30px rgba(0,0,0,.4);transition:opacity .3s,transform .3s}.np-pill[hidden]{display:flex;opacity:0;transform:translateY(12px);pointer-events:none}.np-pill small{display:block;font:500 10px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--accent2);margin-bottom:3px}.np-pill em{font:500 11px/1 var(--mono);font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding-left:10px;border-left:1px solid var(--line)}.np-pill:hover em{color:var(--accent)}.np-eq{display:flex;align-items:flex-end;gap:2px;width:16px;height:16px}.np-eq b{flex:1;background:var(--accent);border-radius:1px;animation:npEq .9s ease-in-out infinite}.np-eq b:nth-child(2){animation-delay:-.3s}.np-eq b:nth-child(3){animation-delay:-.6s}.np-pill.paused .np-eq b{animation:none;height:30%}@keyframes npEq{0%,100%{height:25%}50%{height:100%}}html.embed .np-pill{display:none}@media (prefers-reduced-motion:reduce){.np-eq b{animation:none;height:60%}}';
      document.head.appendChild(st); document.body.appendChild(pill);
    }
    pill.hidden = false; pill.classList.toggle('paused', !on);
    pill.querySelector('em').textContent = on ? 'Pause' : 'Play';
  });
  window.roomMusic = { toggle: () => (playing ? pause() : play()), play, pause, level, bands, get playing() { return playing; }, on: f => LISTENERS.add(f), guitar, guitarBeat, prime, title: 'Night Shift', artist: 'an original loop for this room' };
})();
