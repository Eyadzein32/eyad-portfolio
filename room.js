// Eyad's room: a 3D gaming room that leads into the three portfolios.
// Left monitor = Code, center = Video editing, right = Content creation.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const root = document.documentElement;
const section = document.getElementById('room');
const canvas = document.getElementById('roomGl');
const tagsEl = document.getElementById('roomTags');
const hint = document.getElementById('roomHint');
const pop = document.getElementById('roomPop'), popT = document.getElementById('roomPopT'), popB = document.getElementById('roomPopB');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(hover: none)').matches;
const small = () => section.clientWidth < 700;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, powerPreference: 'high-performance' });
} catch (e) {
  hint.textContent = 'Pick a portfolio below';
  throw e;
}
const MAX_DPR = Math.min(devicePixelRatio, coarse ? 1.25 : 2);   // sharp on Retina; lowered on the fly only while the frame rate suffers
let dpr = Math.min(MAX_DPR, 1.5); renderer.setPixelRatio(dpr);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.55;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x03050a);
scene.fog = new THREE.Fog(0x03050a, 6, 13);
const camera = new THREE.PerspectiveCamera(38, 1, 0.08, 30);

// ---------- helpers ----------
const RB = (w, h, d, r = 0.02, s = 3) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3));
const M = (c, r = 0.6, m = 0, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...extra });
const glow = [];  // emissive materials whose brightness follows the power-on animation
const E = (c, i = 1) => { const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), toneMapped: false }); mat.userData.base = mat.color.clone(); glow.push(mat); return mat; };
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
const lights = [];
const L = (light) => { light.userData.base = light.intensity; lights.push(light); scene.add(light); return light; };
const canvasTex = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return { c, ctx: c.getContext('2d'), t }; };

// ---------- room shell ----------
const floor = add(new THREE.PlaneGeometry(16, 12), M(0x1a1d27, 0.55, 0.12));
floor.rotation.x = -Math.PI / 2;
const rug = add(new THREE.CircleGeometry(1.5, 64), M(0x1a2442, 0.95), 0.2, 0.006, 1.1);
rug.rotation.x = -Math.PI / 2;
add(new THREE.PlaneGeometry(16, 6), M(0x262d44, 0.9), 0, 3, -0.86);
const lwall = add(new THREE.PlaneGeometry(12, 6), M(0x232a3e, 0.9), -3.4, 3, 2);
lwall.rotation.y = Math.PI / 2;

// soft blue wash on the wall behind the monitors
const washC = canvasTex(256, 256);
{
  const g = washC.ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(70,120,255,0.9)'); g.addColorStop(0.45, 'rgba(50,90,230,0.35)'); g.addColorStop(1, 'rgba(40,60,200,0)');
  washC.ctx.fillStyle = g; washC.ctx.fillRect(0, 0, 256, 256); washC.t.needsUpdate = true;
}
const washMat = new THREE.MeshBasicMaterial({ map: washC.t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.55 });
add(new THREE.PlaneGeometry(3.8, 1.9), washMat, 0, 1.15, -0.85);

// warm softbox spill on the back wall, left side
const warmC = canvasTex(256, 256);
{
  const g = warmC.ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,190,120,0.55)'); g.addColorStop(0.5, 'rgba(255,170,100,0.18)'); g.addColorStop(1, 'rgba(255,160,90,0)');
  warmC.ctx.fillStyle = g; warmC.ctx.fillRect(0, 0, 256, 256); warmC.t.needsUpdate = true;
}
add(new THREE.PlaneGeometry(3.6, 3), new THREE.MeshBasicMaterial({ map: warmC.t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.6 }), -1.9, 1.5, -0.845);

// hexagon wall lights
const hexes = [];
{
  const R = 0.15, grid = [[0, 0], [1, 0.5], [1, -0.5], [2, 0], [3, 0.5], [3, -0.5], [2, 1], [-1, 0.5]];
  grid.forEach(([c, r], i) => {
    const x = -0.5 + c * R * 1.55, y = 2.12 + r * R * 1.78;
    const base = add(new THREE.CylinderGeometry(R, R, 0.03, 6), M(0x0b0f1c, 0.5, 0.3), x, y, -0.84);
    base.rotation.x = Math.PI / 2;
    const face = add(new THREE.CylinderGeometry(R * 0.86, R * 0.86, 0.032, 6), E(0x3b6bff, 1.6), x, y, -0.835);
    face.rotation.x = Math.PI / 2;
    hexes.push({ mat: face.material, ph: i * 0.7 });
  });
}

// shelf with books and a plant
add(RB(1.0, 0.03, 0.22, 0.01), M(0x161b2c, 0.6, 0.2), -1.55, 1.78, -0.74);
[[0x1d3a8a, 0.26], [0x2f5bea, 0.22], [0x0e1f52, 0.28], [0x9cc0ff, 0.2], [0x14286b, 0.25]].forEach(([c, h], i) => add(RB(0.045, h, 0.17, 0.006), M(c, 0.7), -1.95 + i * 0.055, 1.795 + h / 2, -0.74));
add(new THREE.CylinderGeometry(0.06, 0.05, 0.1, 20), M(0xdfe6f5, 0.5), -1.25, 1.845, -0.74);
add(new THREE.SphereGeometry(0.1, 16, 12), M(0x1f4d3a, 0.8), -1.25, 1.95, -0.74).scale.set(1, 1.15, 1);
add(RB(0.1, 0.13, 0.08, 0.03), M(0x3b6bff, 0.35, 0.2), -1.5, 1.86, -0.74);

// ---------- tools wall: a keychain for every tool and skill (click it to zoom in, grab a keychain to look at it) ----------
const DEV = 'https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/', SI = 'https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/', LU = 'https://cdn.jsdelivr.net/npm/lucide-static@1.88.0/icons/';
const dv = n => DEV + n + '/' + n + '-original.svg', lu = n => [LU + n + '.svg', null];
const KIT = [
  { title: 'Video editing', accent: '#5B8CFF', w: 0.3, per: 4,
    tools: [['Premiere Pro', dv('premierepro')], ['After Effects', dv('aftereffects')], ['DaVinci Resolve', [SI + 'davinciresolve.svg', '#233A51']], ['CapCut', [LU + 'scissors.svg', '#0b1224']], ['Blender', dv('blender')]],
    skills: [['Video editing', lu('film')], ['Storytelling', lu('book-open')], ['Motion graphics', lu('sparkles')], ['Color grading', lu('palette')], ['Sound design', lu('audio-waveform')], ['Videography', lu('video')], ['Podcast editing', lu('mic')], ['AI video', lu('bot')]] },
  { title: 'Content creation', accent: '#F5B95B', w: 0.3, per: 4,
    tools: [['Photoshop', dv('photoshop')], ['Canva', dv('canva')], ['Notion', dv('notion')]],
    skills: [['Campaigns', lu('megaphone')], ['Strategy', lu('target')], ['Directing shoots', lu('clapperboard')], ['Full productions', lu('camera')], ['Page management', lu('layout-dashboard')], ['Idea to launch', lu('rocket')], ['Copywriting', lu('pen-line')], ['UGC', lu('smartphone')], ['Graphic design', lu('pen-tool')], ['Event coverage', lu('party-popper')]] },
  { title: 'Code', accent: '#9CC0FF', w: 0.4, per: 5,
    tools: [['VS Code', dv('vscode')], ['Visual Studio', dv('visualstudio')], ['GitHub', dv('github')], ['Claude', dv('claude')], ['Python', dv('python')],
      ['JavaScript', dv('javascript')], ['HTML', DEV + 'html5/html5-original.svg'], ['CSS', DEV + 'css3/css3-original.svg'], ['Node.js', dv('nodejs')], ['Three.js', [DEV + 'threejs/threejs-original.svg', '#0b1224']],
      ['C', dv('c')], ['C++', dv('cplusplus')], ['C#', dv('csharp')], ['Java', dv('java')], ['SQL', [LU + 'database.svg', '#2f5bea']],
      ['OpenGL', dv('opengl')], ['MATLAB', dv('matlab')], ['Haskell', dv('haskell')], ['Prolog', dv('prolog')], ['VHDL', [LU + 'cpu.svg', '#2f5bea']]],
    skills: [['Web design', lu('layout-template')], ['Full-stack apps', lu('layers')], ['Real-time systems', lu('radio')], ['3D graphics', lu('box')], ['Automation', lu('workflow')], ['Algorithms', lu('git-branch')], ['Databases', lu('database')], ['AI tools', lu('brain-circuit')], ['Networking', lu('network')], ['Digital logic', lu('binary')]] }
];
const PBW = 1.72, PBH = 1.26, KW = 0.094, KH = 0.112, ROW = 0.15;
const peg = new THREE.Group(); peg.position.set(1.95, 1.8, -0.835); scene.add(peg);
const pegC = canvasTex(1720, 1260);
const PY = y => (PBH / 2 - y) * 1000;
const COLS = []; { let x0 = -PBW / 2; KIT.forEach(k => { const w = PBW * k.w; COLS.push({ x0, w, cx: x0 + w / 2 }); x0 += w; }); }
// keychain positions, worked out once so the board drawing and the 3D keychains agree
KIT.forEach((k, ci) => {
  const c = COLS[ci], step = (c.w - 0.06) / k.per; let y = PBH / 2 - 0.2;
  k.toolsLabel = y + 0.035;
  k.pos = [];
  const lay = (list, kind) => list.forEach((it, i) => { if (i && i % k.per === 0) y -= ROW; k.pos.push({ name: it[0], src: it[1], kind, x: c.x0 + 0.03 + step * ((i % k.per) + 0.5), y }); });
  lay(k.tools, 'tool'); y -= ROW + 0.06; k.skillsLabel = y + 0.035; lay(k.skills, 'skill');
  k.bottom = y - 0.03 - KH - 0.13;
});
{
  const x = pegC.ctx;
  x.fillStyle = '#0d1120'; x.fillRect(0, 0, 1720, 1260);
  x.fillStyle = '#04060b';
  for (let gy = 20; gy < 1260; gy += 28) for (let gx = 20; gx < 1720; gx += 28) { x.beginPath(); x.arc(gx, gy, 4, 0, 7); x.fill(); }
  KIT.forEach((k, ci) => {
    const c = COLS[ci], cx = (c.cx + PBW / 2) * 1000, hw = c.w * 500 - 26;
    x.fillStyle = '#05070d'; x.beginPath(); x.roundRect(cx - hw, 22, hw * 2, 74, 12); x.fill();
    x.fillStyle = k.accent; x.fillRect(cx - hw, 90, hw * 2, 6);
    x.fillStyle = '#eef2fa'; x.font = '700 32px Unbounded, Archivo, system-ui, sans-serif'; x.textAlign = 'center';
    x.fillText(k.title.toUpperCase(), cx, 71);
    if (ci) { x.fillStyle = 'rgba(156,192,255,.12)'; x.fillRect(c.x0 * 1000 + 860 - 2, 120, 4, 1110); }
    x.font = '700 20px JetBrains Mono, monospace'; x.fillStyle = 'rgba(238,242,250,.55)';
    x.fillText('TOOLS', cx, PY(k.toolsLabel)); x.fillStyle = k.accent; x.fillText('WHAT I CAN DO', cx, PY(k.skillsLabel));
  });
  pegC.t.needsUpdate = true;
}
add(RB(PBW + 0.05, PBH + 0.05, 0.025, 0.012), M(0x0a0c16, 0.6, 0.2), 0, 0, -0.012, peg);
const pegFace = add(new THREE.PlaneGeometry(PBW, PBH), new THREE.MeshStandardMaterial({ map: pegC.t, roughness: 1, emissiveMap: pegC.t, emissive: 0xffffff, emissiveIntensity: 0.22 }), 0, 0, 0.002, peg);
pegFace.userData = { kind: 'kit' };
function keychainTexture(name, src, kind, accent) {
  const c = canvasTex(256, 304), x = c.ctx, dark = kind === 'skill';
  x.fillStyle = dark ? '#0e1730' : '#ffffff'; x.beginPath(); x.roundRect(0, 0, 256, 304, 36); x.fill();
  if (dark) { x.strokeStyle = accent; x.lineWidth = 10; x.beginPath(); x.roundRect(5, 5, 246, 294, 32); x.stroke(); }
  x.fillStyle = dark ? '#ffffff' : '#0b1224'; let size = 34; x.font = '800 ' + size + 'px Archivo, system-ui, sans-serif'; x.textAlign = 'center';
  while (x.measureText(name).width > 228 && size > 20) { size -= 2; x.font = '800 ' + size + 'px Archivo, system-ui, sans-serif'; }
  x.fillText(name, 128, 276);
  const url = Array.isArray(src) ? src[0] : src, tint = Array.isArray(src) ? (src[1] || accent) : null;
  const img = new Image(); img.crossOrigin = 'anonymous';
  img.onload = () => {
    const S = 172, ox = 42, oy = 26;
    if (tint) {
      const o = document.createElement('canvas'); o.width = o.height = S; const g = o.getContext('2d');
      g.drawImage(img, 0, 0, S, S); g.globalCompositeOperation = 'source-in'; g.fillStyle = tint; g.fillRect(0, 0, S, S);
      x.drawImage(o, ox, oy, S, S);
    } else x.drawImage(img, ox, oy, S, S);
    c.t.needsUpdate = true;
  };
  img.src = url;
  c.t.anisotropy = 8; c.t.needsUpdate = true; return c.t;
}
const pegTags = [], keyPick = [];
const keyFrameMat = { tool: M(0xe6eaf3, 0.4, 0.05), skill: M(0x1a2342, 0.45, 0.2) };
KIT.forEach((k, ci) => k.pos.forEach((p, i) => {
  add(new THREE.CylinderGeometry(0.005, 0.005, 0.045, 8), M(0xb7c0d6, 0.3, 0.8), p.x, p.y, 0.02, peg).rotation.x = Math.PI / 2;
  const pivot = new THREE.Group(); pivot.position.set(p.x, p.y, 0.034); peg.add(pivot);
  add(new THREE.TorusGeometry(0.012, 0.0028, 8, 20), M(0xd5dcec, 0.2, 0.95), 0, -0.01, 0, pivot);
  add(new THREE.TorusGeometry(0.0055, 0.002, 6, 14), M(0xd5dcec, 0.2, 0.95), 0, -0.025, 0, pivot).rotation.y = Math.PI / 2;
  add(RB(KW + 0.008, KH + 0.008, 0.012, 0.016), keyFrameMat[p.kind], 0, -0.03 - KH / 2, 0, pivot);
  const kmat = new THREE.MeshBasicMaterial({ map: keychainTexture(p.name, p.src, p.kind, k.accent), transparent: true, color: 0xd4d8e2 });
  const face = add(new THREE.PlaneGeometry(KW, KH), kmat, 0, -0.03 - KH / 2, 0.0065, pivot);
  add(new THREE.PlaneGeometry(KW, KH), kmat, 0, -0.03 - KH / 2, -0.0065, pivot).rotation.y = Math.PI;
  const tag = { pivot, ph: ci * 1.7 + i * 0.9, amp: 0.03, rest: pivot.position.clone(), held: 0, name: p.name };
  face.userData = { kind: 'key', tag }; keyPick.push(face);
  pegTags.push(tag);
}));
{ // little figures on ledges under the two creative sections
  [0, 1].forEach(ci => add(RB(COLS[ci].w - 0.12, 0.014, 0.07, 0.005), M(0x1a2033, 0.5, 0.3), COLS[ci].cx, KIT[ci].bottom, 0.04, peg));
  const clap = new THREE.Group(); clap.position.set(COLS[0].cx, KIT[0].bottom + 0.053, 0.05); clap.rotation.y = 0.3; peg.add(clap);
  add(RB(0.13, 0.085, 0.016, 0.004), M(0x111522, 0.5), 0, 0, 0, clap);
  add(RB(0.135, 0.022, 0.016, 0.004), M(0xeef2fa, 0.5), -0.002, 0.058, 0, clap).rotation.z = 0.25;
  [-0.04, 0, 0.04].forEach(x => add(new THREE.BoxGeometry(0.018, 0.022, 0.017), M(0x111522, 0.5), x, 0.058 + x * 0.25, 0, clap).rotation.z = 0.25);
  const cam = new THREE.Group(); cam.position.set(COLS[1].cx, KIT[1].bottom + 0.043, 0.05); cam.rotation.y = -0.35; peg.add(cam);
  add(RB(0.1, 0.065, 0.05, 0.012), M(0x1a1f33, 0.45, 0.3), 0, 0, 0, cam);
  add(new THREE.CylinderGeometry(0.026, 0.03, 0.05, 20), M(0x0b0d14, 0.35, 0.5), 0.01, 0, 0.045, cam).rotation.x = Math.PI / 2;
  add(new THREE.CircleGeometry(0.02, 20), E(0x5b8cff, 0.6), 0.01, 0, 0.0705, cam);
}

// ---------- my CV, framed on the wall (click it to read) ----------
const CVW = 0.3, CVH = 0.42;
const cvG = new THREE.Group(); cvG.position.set(-1.62, 1.3, -0.84); scene.add(cvG);
const cvC = canvasTex(600, 840);
{
  const x = cvC.ctx;
  x.fillStyle = '#f7f5f0'; x.fillRect(0, 0, 600, 840);
  x.fillStyle = '#0b1224'; x.font = '800 46px Unbounded, Archivo, sans-serif'; x.fillText('EYAD ZEIN', 44, 96);
  x.fillStyle = '#3b6bff'; x.font = '600 20px JetBrains Mono, monospace'; x.fillText('SOFTWARE ENG · CREATOR · EDITOR', 44, 132);
  x.fillStyle = '#3b6bff'; x.fillRect(44, 156, 512, 4);
  let y = 200;
  [['EXPERIENCE', 6], ['EDUCATION', 2], ['SKILLS', 3]].forEach(([h, n]) => {
    x.fillStyle = '#0b1224'; x.font = '700 22px JetBrains Mono, monospace'; x.fillText(h, 44, y); y += 30;
    for (let i = 0; i < n; i++) { x.fillStyle = '#c9ccd6'; x.fillRect(44, y, 512 - (i * 67) % 180, 12); y += 26; }
    y += 26;
  });
  cvC.t.needsUpdate = true;
}
add(RB(CVW + 0.04, CVH + 0.04, 0.02, 0.006), M(0x14161d, 0.45, 0.4), 0, 0, -0.005, cvG);
const cvPaper = add(new THREE.PlaneGeometry(CVW, CVH), new THREE.MeshStandardMaterial({ map: cvC.t, color: 0xaaa69e, roughness: 1 }), 0, 0, 0.0065, cvG);
cvPaper.userData = { kind: 'cv' };
add(RB(0.06, 0.02, 0.012, 0.004), M(0x9aa6c2, 0.3, 0.8), 0, CVH / 2 + 0.012, 0.012, cvG);   // little clip

// ---------- desk ----------
add(RB(2.5, 0.05, 0.86, 0.02), M(0x141828, 0.42, 0.25), 0, 0.74, 0);
[[-1.17, -0.36], [1.17, -0.36], [-1.17, 0.36], [1.17, 0.36]].forEach(([x, z]) => add(new THREE.BoxGeometry(0.05, 0.72, 0.05), M(0x0d1020, 0.4, 0.6), x, 0.36, z));
const ledStrip = add(new THREE.BoxGeometry(2.4, 0.012, 0.012), E(0x3b6bff, 2.4), 0, 0.775, -0.42);   // LED strip behind monitors
add(new THREE.BoxGeometry(2.44, 0.008, 0.008), E(0x6b7dff, 2), 0, 0.71, 0.43);       // under-desk edge glow
add(RB(1.16, 0.004, 0.44, 0.002), E(0x3b6bff, 0.9), 0, 0.766, 0.16);                 // desk mat glow edge
add(RB(1.12, 0.008, 0.42, 0.003), M(0x0b0f1d, 0.95), 0, 0.768, 0.16);               // desk mat
add(RB(0.47, 0.004, 0.17, 0.002), E(0x5b8cff, 1.1), 0.05, 0.772, 0.18);              // keyboard underglow
add(RB(0.44, 0.022, 0.15, 0.008), M(0x1a1f33, 0.5, 0.2), 0.05, 0.782, 0.18);        // keyboard
const keysC = canvasTex(512, 176);
{
  const x = keysC.ctx; x.fillStyle = '#10131f'; x.fillRect(0, 0, 512, 176);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 15; c++) {
    x.fillStyle = (r + c) % 7 === 0 ? '#3b6bff' : '#1d2338'; x.fillRect(6 + c * 33.5, 8 + r * 33, 29, 29);
  }
  keysC.t.needsUpdate = true;
}
const keyTop = add(new THREE.PlaneGeometry(0.42, 0.135), new THREE.MeshStandardMaterial({ map: keysC.t, roughness: 0.5, emissive: 0x1b2a66, emissiveIntensity: 0.4 }), 0.05, 0.7935, 0.18);
keyTop.rotation.x = -Math.PI / 2;
const mouse = add(new THREE.CapsuleGeometry(0.022, 0.04, 6, 12), M(0x1a1f33, 0.45, 0.2), 0.42, 0.785, 0.2);
mouse.rotation.x = Math.PI / 2; mouse.scale.set(1.2, 1, 0.55);
// ---------- the desk music player: click it to play an original synthwave loop (music.js) ----------
const player = new THREE.Group(); player.position.set(0.8, 0.766, 0.26); player.rotation.y = -0.35; player.scale.setScalar(1.5); scene.add(player);
add(RB(0.2, 0.03, 0.11, 0.012), M(0x10142a, 0.4, 0.3), 0, 0.015, 0, player);                       // body
const pScreenBody = new THREE.Group(); pScreenBody.position.set(-0.02, 0.03, -0.01); pScreenBody.rotation.x = -0.9; player.add(pScreenBody);
add(RB(0.15, 0.09, 0.012, 0.008), M(0x0b0e1c, 0.35, 0.3), 0, 0.045, 0, pScreenBody);
const pTex = canvasTex(384, 224);
const pScreen = add(new THREE.PlaneGeometry(0.136, 0.078), new THREE.MeshBasicMaterial({ map: pTex.t, toneMapped: false }), 0, 0.045, 0.0065, pScreenBody);
add(new THREE.CylinderGeometry(0.022, 0.024, 0.016, 28), M(0xc3c9d6, 0.25, 0.9), 0.072, 0.038, 0.01, player);  // dial
add(new THREE.CylinderGeometry(0.016, 0.016, 0.002, 28), M(0x1a2040, 0.5, 0.3), 0.072, 0.0465, 0.01, player);
const pLedMat = new THREE.MeshBasicMaterial({ color: 0x3b6bff, toneMapped: false });
add(new THREE.BoxGeometry(0.18, 0.004, 0.003), pLedMat, 0, 0.004, 0.056, player);                   // front light bar
const pHit = add(new THREE.BoxGeometry(0.22, 0.12, 0.14), new THREE.MeshBasicMaterial({ visible: false }), 0, 0.05, 0, player);
pHit.userData = { kind: 'hot', id: 'music' };
const drawPlayer = (bands) => {
  const x = pTex.ctx, W = 384, H = 224, on = window.roomMusic && window.roomMusic.playing;
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0d1633'); g.addColorStop(1, '#05070d'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = '#3b6bff'; x.fillRect(20, 20, 64, 64); x.fillStyle = '#9cc0ff';
  x.beginPath(); x.arc(52, 52, 18, 0, Math.PI * 2); x.fill(); x.fillStyle = '#05070d'; x.beginPath(); x.arc(52, 52, 5, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#eef2fa'; x.font = '700 26px Archivo, system-ui, sans-serif'; x.fillText('Night Shift', 100, 46);
  x.fillStyle = '#8c97b2'; x.font = '500 17px ui-monospace, monospace'; x.fillText(on ? 'NOW PLAYING' : 'CLICK TO PLAY', 100, 74);
  const n = 16, bw = (W - 40) / n;
  for (let i = 0; i < n; i++) { const v = on ? Math.max(0.06, (bands && bands[i]) || 0) : 0.06 + 0.04 * Math.sin(i * 0.8); const h = v * 100; x.fillStyle = i % 5 === 0 ? '#9cc0ff' : '#3b6bff'; x.fillRect(20 + i * bw + 2, 196 - h, bw - 5, h); }
  x.fillStyle = on ? '#eef2fa' : '#3b6bff';
  if (on) { x.fillRect(W - 50, 26, 8, 30); x.fillRect(W - 36, 26, 8, 30); } else { x.beginPath(); x.moveTo(W - 50, 24); x.lineTo(W - 24, 41); x.lineTo(W - 50, 58); x.fill(); }
  pTex.t.needsUpdate = true;
};
drawPlayer();
add(new THREE.CylinderGeometry(0.04, 0.036, 0.1, 24), M(0x8a93a8, 0.6), -0.42, 0.82, 0.3);       // mug
add(new THREE.TorusGeometry(0.025, 0.007, 8, 16), M(0xdfe6f5, 0.4), -0.38, 0.82, 0.3).rotation.y = Math.PI / 2;

// ---------- monitors ----------
const SW = 0.74, SH = 0.416;
const monitors = [];
function makeMonitor(mode, label, num, x, z, rotY, draw) {
  const g = new THREE.Group(); g.position.set(x, 1.2, z); g.rotation.y = rotY; scene.add(g);
  add(RB(SW + 0.035, SH + 0.035, 0.03, 0.012), M(0x0a0c14, 0.4, 0.35), 0, 0, 0, g);
  const tex = canvasTex(1024, 576);
  const screenMat = new THREE.MeshBasicMaterial({ map: tex.t, toneMapped: false, color: new THREE.Color(0.74, 0.74, 0.74) });
  const screen = add(new THREE.PlaneGeometry(SW, SH), screenMat, 0, 0, 0.0155, g);
  add(new THREE.BoxGeometry(0.05, 0.25, 0.03), M(0x0d1020, 0.75, 0.2), 0, -0.33, -0.035, g);
  add(RB(0.26, 0.012, 0.18, 0.005), M(0x0d1020, 0.8, 0.15), 0, -0.428, -0.03, g);
  // webcam on top
  add(RB(0.09, 0.03, 0.036, 0.01), M(0x0b0d14, 0.4, 0.4), 0, SH / 2 + 0.034, 0.004, g);
  add(new THREE.CircleGeometry(0.009, 20), E(0x9cc0ff, 1.4), 0, SH / 2 + 0.034, 0.0225, g);
  const camLed = add(new THREE.CircleGeometry(0.003, 12), E(0xff3b3b, 2), 0.028, SH / 2 + 0.034, 0.0225, g);
  screen.userData = { kind: 'screen', mode };
  const mon = { mode, label, num, group: g, screen, screenMat, tex, draw, camLed, ral: null };
  monitors.push(mon);
  return mon;
}
const monCode = makeMonitor('dev', 'Code', '01', -0.84, -0.2, 0.55, drawCode);
const monEdit = makeMonitor('video', 'Video editing', '02', 0, -0.36, 0, drawEdit);
const monContent = makeMonitor('content', 'Content creation', '03', 0.84, -0.2, -0.55, drawContent);

// ---------- MacBook ----------
const mac = new THREE.Group(); mac.position.set(-0.8, 0.771, 0.2); mac.rotation.y = 0.5; scene.add(mac);
add(RB(0.32, 0.012, 0.22, 0.006), M(0x8d96aa, 0.4, 0.7), 0, 0, 0, mac);
const lid = new THREE.Group(); lid.position.set(0, 0.006, -0.11); lid.rotation.x = -0.28; mac.add(lid);
add(RB(0.32, 0.21, 0.006, 0.006), M(0xb9c2d6, 0.3, 0.85), 0, 0.105, 0, lid);
const macTex = canvasTex(640, 420);
const macScreen = add(new THREE.PlaneGeometry(0.3, 0.19), new THREE.MeshBasicMaterial({ map: macTex.t, toneMapped: false, color: new THREE.Color(0.7, 0.7, 0.7) }), 0, 0.107, 0.0035, lid);
macScreen.userData = { kind: 'hot', id: 'about' };
// his journal lying on the desk, next to the laptop
const deskNote = new THREE.Group(); deskNote.position.set(-0.56, 0.772, 0.33); deskNote.rotation.y = 0.32; scene.add(deskNote);
add(RB(0.15, 0.022, 0.2, 0.006), M(0x16224a, 0.6, 0.1), 0, 0.011, 0, deskNote);
add(new THREE.BoxGeometry(0.142, 0.016, 0.19), M(0xf1e6cf, 0.9), 0.006, 0.011, 0, deskNote);
add(new THREE.BoxGeometry(0.008, 0.024, 0.204), M(0x3b6bff, 0.5), -0.073, 0.011, 0, deskNote);
add(new THREE.PlaneGeometry(0.08, 0.04), M(0xdde6f5, 0.8), 0.004, 0.0225, -0.03, deskNote).rotation.x = -Math.PI / 2;
add(new THREE.BoxGeometry(0.01, 0.002, 0.05), M(0x3b6bff, 0.5), 0.02, 0.0225, 0.11, deskNote);
const deskNoteHit = add(new THREE.BoxGeometry(0.17, 0.05, 0.22), new THREE.MeshBasicMaterial({ visible: false }), 0, 0.02, 0, deskNote);
deskNoteHit.userData = { kind: 'hot', id: 'journal' };

// ---------- PC tower ----------
const pc = new THREE.Group(); pc.position.set(1.55, 0.29, -0.05); scene.add(pc);
const pcBody = add(RB(0.26, 0.58, 0.5, 0.015), M(0x0b0e18, 0.35, 0.45), 0, 0, 0, pc);
add(new THREE.PlaneGeometry(0.44, 0.5), E(0x3a2fb6, 0.25), -0.12, 0, 0, pc).rotation.y = -Math.PI / 2;   // inner glow behind glass
add(new THREE.PlaneGeometry(0.46, 0.53), new THREE.MeshStandardMaterial({ color: 0x0a1020, roughness: 0.3, metalness: 0.2, transparent: true, opacity: 0.45 }), -0.132, 0, 0, pc).rotation.y = -Math.PI / 2;
const fans = [];
[0.16, 0, -0.16].forEach((y, i) => {
  const ring = add(new THREE.TorusGeometry(0.075, 0.007, 10, 48), E(0x3b6bff, 1.0), 0, y, 0.252, pc);
  const hub = add(new THREE.CircleGeometry(0.02, 16), M(0x111522, 0.4), 0, y, 0.251, pc);
  fans.push({ ring, ph: i * 0.9 });
  hub.userData = {};
});
add(new THREE.BoxGeometry(0.18, 0.012, 0.3), E(0x9cc0ff, 0.7), -0.03, -0.05, 0, pc);   // GPU light bar

// ---------- camera on a tripod ----------
const tripod = new THREE.Group(); tripod.position.set(1.3, 0, 1.45); tripod.rotation.y = -0.95; scene.add(tripod);
{
  const metal = M(0x5a6378, 0.35, 0.7), dark = M(0x23262e, 0.55, 0.3);
  const hub = new THREE.Vector3(0, 1.0, 0), up = new THREE.Vector3(0, 1, 0);
  const strut = (a, b, r, mat) => { const d = b.clone().sub(a), m = add(new THREE.CylinderGeometry(r, r, d.length(), 10), mat, 0, 0, 0, tripod); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(up, d.normalize()); return m; };
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * Math.PI * 2 + Math.PI / 2, foot = new THREE.Vector3(Math.cos(a) * 0.34, 0.012, Math.sin(a) * 0.34);
    const top = hub.clone().add(new THREE.Vector3(Math.cos(a) * 0.035, -0.02, Math.sin(a) * 0.035));
    const knee = top.clone().lerp(foot, 0.5);
    strut(top, knee, 0.011, metal);                       // upper leg section
    strut(knee, foot, 0.0075, metal);                     // lower, thinner section
    add(new THREE.CylinderGeometry(0.014, 0.014, 0.03, 10), dark, 0, 0, 0, tripod).position.copy(knee);   // leg lock
    add(new THREE.SphereGeometry(0.014, 10, 8), dark, foot.x, 0.012, foot.z, tripod);                      // rubber foot
    strut(new THREE.Vector3(0, 0.62, 0), top.clone().lerp(foot, 0.42), 0.004, metal);                     // spreader
  }
  add(new THREE.CylinderGeometry(0.045, 0.04, 0.04, 16), dark, 0, 1.0, 0, tripod);            // hub
  add(new THREE.CylinderGeometry(0.012, 0.012, 0.44, 10), metal, 0, 0.84, 0, tripod);          // centre column
  add(new THREE.CylinderGeometry(0.03, 0.035, 0.035, 16), dark, 0, 1.06, 0, tripod);           // pan base
  add(RB(0.06, 0.035, 0.07, 0.008), dark, 0, 1.09, 0, tripod);                                  // tilt head
  const handle = strut(new THREE.Vector3(0.02, 1.09, -0.03), new THREE.Vector3(0.05, 1.04, -0.3), 0.006, metal);   // pan handle
  add(new THREE.CylinderGeometry(0.011, 0.011, 0.07, 10), dark, 0, 0, 0, tripod).position.set(0.054, 1.035, -0.33);
}
const camBody = add(RB(0.135, 0.092, 0.07, 0.014), M(0x23272f, 0.45, 0.25), 0, 1.155, 0, tripod);
camBody.userData = { kind: 'hot', id: 'shoot' };
const camMat = M(0x1b1e25, 0.5, 0.3);
add(RB(0.036, 0.098, 0.074, 0.012), camMat, 0.074, 1.152, 0.004, tripod);                      // grip
add(RB(0.05, 0.03, 0.045, 0.008), camMat, -0.018, 1.212, -0.01, tripod);                       // viewfinder hump
add(RB(0.03, 0.006, 0.024, 0.002), M(0x9aa6c2, 0.3, 0.8), -0.018, 1.23, -0.01, tripod);         // hot shoe
add(new THREE.CylinderGeometry(0.008, 0.008, 0.01, 12), M(0x9aa6c2, 0.3, 0.8), 0.045, 1.206, 0.0, tripod);   // dial
add(new THREE.CylinderGeometry(0.036, 0.036, 0.022, 28), camMat, 0, 1.152, 0.046, tripod).rotation.x = Math.PI / 2;   // lens mount
const lens = add(new THREE.CylinderGeometry(0.032, 0.034, 0.085, 28), M(0x0d0f14, 0.4, 0.4), 0, 1.152, 0.098, tripod); lens.rotation.x = Math.PI / 2;
add(new THREE.TorusGeometry(0.033, 0.0025, 8, 28), M(0xc0392b, 0.4, 0.2), 0, 1.152, 0.12, tripod);                // red ring
add(new THREE.CylinderGeometry(0.036, 0.034, 0.012, 28), M(0x0d0f14, 0.4, 0.4), 0, 1.152, 0.146, tripod).rotation.x = Math.PI / 2;
add(new THREE.CircleGeometry(0.027, 28), new THREE.MeshPhysicalMaterial({ color: 0x0a1230, roughness: 0.05, metalness: 0.3, clearcoat: 1, emissive: 0x1b3cff, emissiveIntensity: 0.25 }), 0, 1.152, 0.1525, tripod);
const lcd = add(new THREE.PlaneGeometry(0.07, 0.05), E(0x2a4a9a, 0.6), -0.012, 1.152, -0.0365, tripod); lcd.rotation.y = Math.PI;   // screen on the back
const recLed = add(new THREE.CircleGeometry(0.0055, 12), E(0xff3b3b, 3), 0.05, 1.19, 0.0355, tripod);

// ---------- softbox on a light stand (the soft key light) ----------
const softG = new THREE.Group(); softG.position.set(-2.35, 0, -0.05); scene.add(softG);
const standMat = M(0x2c323f, 0.4, 0.75), fabric = M(0x14161c, 0.9, 0.05, { side: THREE.DoubleSide });
{
  const up = new THREE.Vector3(0, 1, 0);
  const strut = (a, b, r) => { const d = b.clone().sub(a), m = add(new THREE.CylinderGeometry(r, r, d.length(), 10), standMat, 0, 0, 0, softG); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(up, d.normalize()); };
  const hub = new THREE.Vector3(0, 0.42, 0);
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * Math.PI * 2 + 0.3, foot = new THREE.Vector3(Math.cos(a) * 0.36, 0.01, Math.sin(a) * 0.36);
    strut(hub, foot, 0.01);
    add(new THREE.SphereGeometry(0.016, 10, 8), M(0x0d0f14, 0.7), foot.x, 0.012, foot.z, softG);
    strut(new THREE.Vector3(0, 0.22, 0), hub.clone().lerp(foot, 0.55), 0.005);
  }
  add(new THREE.CylinderGeometry(0.022, 0.022, 0.05, 12), M(0x0d0f14, 0.6), 0, 0.42, 0, softG);
  strut(new THREE.Vector3(0, 0.2, 0), new THREE.Vector3(0, 1.0, 0), 0.016);      // lower pole
  strut(new THREE.Vector3(0, 1.0, 0), new THREE.Vector3(0, 1.42, 0), 0.011);     // extension
  add(new THREE.CylinderGeometry(0.02, 0.02, 0.035, 12), M(0x0d0f14, 0.6), 0, 1.0, 0, softG);     // height lock
}
// the head: bracket + strobe + octagonal softbox, aimed at the desk chair
const softHead = new THREE.Group(); softHead.position.set(0, 1.5, 0); softG.add(softHead);
softG.updateMatrixWorld(true); softHead.lookAt(0.16, 1.05, 0.85);
softHead.position.set(0, 1.47, 0).sub(new THREE.Vector3(0, -0.05, -0.27).applyQuaternion(softHead.quaternion));   // the bracket sits on top of the pole
add(RB(0.05, 0.09, 0.05, 0.01), M(0x0d0f14, 0.5, 0.4), 0, -0.05, -0.27, softHead);                                   // tilt bracket
add(new THREE.CylinderGeometry(0.065, 0.065, 0.17, 20), M(0x1a1d25, 0.45, 0.4), 0, 0, -0.33, softHead).rotation.x = Math.PI / 2;   // strobe body
add(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 20), M(0x0d0f14, 0.5, 0.4), 0, 0, -0.235, softHead).rotation.x = Math.PI / 2;   // speed ring
const shell = add(new THREE.CylinderGeometry(0.4, 0.075, 0.34, 8, 1, true), fabric, 0, 0, -0.05, softHead); shell.rotation.x = Math.PI / 2;   // wide end faces forward
for (let i = 0; i < 8; i++) {   // the rods that hold the shape
  const a = (i + 0.5) / 8 * Math.PI * 2, b = new THREE.Vector3(Math.cos(a) * 0.072, Math.sin(a) * 0.072, -0.22), f = new THREE.Vector3(Math.cos(a) * 0.392, Math.sin(a) * 0.392, 0.12);
  const d = f.clone().sub(b), r = add(new THREE.CylinderGeometry(0.004, 0.004, d.length(), 6), M(0x3a3f4a, 0.4, 0.6), 0, 0, 0, softHead);
  r.position.copy(b).addScaledVector(d, 0.5); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
}
add(new THREE.RingGeometry(0.355, 0.405, 8, 1, Math.PI / 8), M(0x101218, 0.9, 0.05, { side: THREE.DoubleSide }), 0, 0, 0.121, softHead);   // fabric rim
const diff = add(new THREE.CircleGeometry(0.36, 8, Math.PI / 8), E(0xfff0d8, 0.5), 0, 0, 0.118, softHead);                     // diffuser
add(new THREE.CircleGeometry(0.36, 8, Math.PI / 8), fabric, 0, 0, 0.116, softHead).rotation.y = Math.PI;                    // back of the diffuser

// ---------- chair and Eyad, seen from behind ----------
const seat = new THREE.Group(); seat.position.set(0.16, 0, 0.85); seat.rotation.y = -0.16; scene.add(seat);
const leather = M(0x0f1322, 0.42, 0.1), trim = M(0x2f5bea, 0.45, 0.1), metal = M(0x161a28, 0.35, 0.75);
const hoodie = M(0xa85b3e, 1), skin = M(0x85573f, 0.6), hair = M(0x14100e, 0.95);   // his peach hoodie, warm skin, dark curly hair
for (let i = 0; i < 5; i++) {
  const a = i / 5 * Math.PI * 2, leg = add(RB(0.05, 0.035, 0.32, 0.012), metal, Math.sin(a) * 0.16, 0.075, Math.cos(a) * 0.16, seat);
  leg.rotation.y = a;
  add(new THREE.SphereGeometry(0.03, 12, 10), M(0x05070d, 0.6), Math.sin(a) * 0.31, 0.032, Math.cos(a) * 0.31, seat);
}
add(new THREE.CylinderGeometry(0.032, 0.032, 0.32, 12), metal, 0, 0.26, 0, seat);
add(RB(0.5, 0.08, 0.5, 0.035), leather, 0, 0.47, 0, seat);
[-1, 1].forEach(s => {
  add(RB(0.08, 0.1, 0.48, 0.035), leather, s * 0.25, 0.5, 0, seat);
  add(RB(0.012, 0.06, 0.46, 0.004), trim, s * 0.292, 0.5, 0, seat);
  add(RB(0.035, 0.2, 0.05, 0.01), metal, s * 0.31, 0.62, 0.02, seat);
  add(RB(0.08, 0.03, 0.27, 0.012), leather, s * 0.31, 0.735, -0.02, seat);
});
{ // racing-style back with wings and harness slots
  const b = new THREE.Shape();
  b.moveTo(-0.24, 0); b.lineTo(-0.26, 0.24); b.quadraticCurveTo(-0.2, 0.38, -0.22, 0.46); b.quadraticCurveTo(-0.32, 0.6, -0.29, 0.7);
  b.quadraticCurveTo(-0.26, 0.77, -0.17, 0.77); b.lineTo(-0.15, 0.92); b.quadraticCurveTo(-0.14, 0.99, -0.06, 0.99); b.lineTo(0.06, 0.99);
  b.quadraticCurveTo(0.14, 0.99, 0.15, 0.92); b.lineTo(0.17, 0.77); b.quadraticCurveTo(0.26, 0.77, 0.29, 0.7); b.quadraticCurveTo(0.32, 0.6, 0.22, 0.46);
  b.quadraticCurveTo(0.2, 0.38, 0.26, 0.24); b.lineTo(0.24, 0); b.closePath();
  [-1, 1].forEach(sx => { const h = new THREE.Path(), x0 = sx * 0.085; h.moveTo(x0 - 0.024, 0.8); h.lineTo(x0 - 0.024, 0.87); h.lineTo(x0 + 0.024, 0.87); h.lineTo(x0 + 0.024, 0.8); h.closePath(); b.holes.push(h); });
  const backG = new THREE.Group(); backG.position.set(0, 0.5, 0.21); backG.rotation.x = 0.12; seat.add(backG);
  add(new THREE.ExtrudeGeometry(b, { depth: 0.09, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.022, bevelSegments: 4, curveSegments: 14 }), leather, 0, 0, 0, backG);
  [-1, 1].forEach(sx => add(RB(0.034, 0.6, 0.006, 0.004), trim, sx * 0.17, 0.4, 0.118, backG));
  add(new THREE.CircleGeometry(0.045, 32), trim, 0, 0.6, 0.118, backG);
  add(new THREE.RingGeometry(0.05, 0.056, 32), M(0x9cc0ff, 0.4), 0, 0.6, 0.119, backG);
}
// ---------- Eyad: a poseable figure. He can get up, walk around the room and sit somewhere else ----------
const jeans = M(0x6b6862, 0.95), shoe = M(0xe9ecf3, 0.6), cuffMat = M(0xa25d46, 0.95);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const body = new THREE.Group(); scene.add(body);          // the root stands on the floor; he faces -z
const UP = V(0, 1, 0), FWD = V(0, 0, -1), _d = new THREE.Vector3(), _q = new THREE.Quaternion();
const bpart = (geo, mat, parent = body) => add(geo, mat, 0, 0, 0, parent);
const bone = (r, mat) => bpart(new THREE.CylinderGeometry(r, r, 1, 12), mat);       // stretched between two joints
const ball = (r, mat) => bpart(new THREE.SphereGeometry(r, 14, 10), mat);
const span = (m, a, b) => { _d.copy(b).sub(a); const len = Math.max(0.01, _d.length()); m.position.copy(a).addScaledVector(_d, 0.5); m.quaternion.setFromUnitVectors(UP, _d.divideScalar(len)); m.scale.set(1, len, 1); };
const RIG = {
  pelvis: bpart(RB(0.34, 0.15, 0.27, 0.06), jeans),
  torso: bpart(RB(0.4, 0.46, 0.24, 0.11), hoodie),
  neck: bpart(new THREE.CylinderGeometry(0.045, 0.05, 0.1, 12), skin),
  legs: [0, 1].map(() => ({ thigh: bone(0.068, jeans), hipB: ball(0.07, jeans), knee: ball(0.058, jeans), shin: bone(0.052, jeans), shoe: bpart(RB(0.095, 0.065, 0.22, 0.03), shoe) })),
  arms: [0, 1].map(() => ({ upper: bone(0.05, hoodie), sh: ball(0.06, hoodie), elbow: ball(0.047, hoodie), fore: bone(0.042, hoodie), cuff: bpart(new THREE.CylinderGeometry(0.044, 0.044, 0.03, 12), cuffMat), hand: new THREE.Group() })),
};
add(new THREE.CapsuleGeometry(0.1, 0.28, 8, 16), hoodie, 0, 0.2, -0.04, RIG.torso).rotation.z = Math.PI / 2;     // shoulders
add(new THREE.TorusGeometry(0.105, 0.048, 10, 24), M(0xa25d46, 0.95), 0, 0.27, 0.05, RIG.torso).rotation.x = -1.2;   // hood
[-1, 1].forEach(s => add(new THREE.CylinderGeometry(0.004, 0.004, 0.13, 6), M(0xf1e4da, 0.8), s * 0.04, 0.14, -0.13, RIG.torso).rotation.x = 0.2);   // drawstrings
RIG.arms.forEach(a => {
  body.add(a.hand);
  add(new THREE.SphereGeometry(0.042, 14, 10), skin, 0, 0, -0.04, a.hand).scale.set(1, 0.55, 1.4);
  [-0.022, -0.007, 0.008, 0.023].forEach(fx => add(new THREE.CapsuleGeometry(0.0085, 0.035, 4, 8), skin, fx, -0.004, -0.09, a.hand).rotation.x = Math.PI / 2 + 0.3);
});
const head = new THREE.Group(); body.add(head);
// poses: joint positions relative to the root. hp = hips, k = knees, a = ankles, s = shoulders, e = elbows, w = wrists (left, right)
const J = (o) => { const p = {}; for (const k in o) p[k] = Array.isArray(o[k][0]) ? o[k].map(v => V(...v)) : V(...o[k]); return p; };
const POSE = {
  desk: J({ p: [0, 0.585, 0], n: [0, 1.15, -0.08], h: [0, 1.33, -0.1], hp: [[-0.095, 0.585, -0.02], [0.095, 0.585, -0.02]], k: [[-0.12, 0.6, -0.42], [0.12, 0.6, -0.42]], a: [[-0.12, 0.1, -0.4], [0.12, 0.1, -0.4]],
    s: [[-0.2, 1.08, -0.08], [0.2, 1.08, -0.08]], e: [[-0.335, 0.83, -0.255], [0.265, 0.833, -0.275]], w: [[-0.29, 0.82, -0.55], [0.15, 0.825, -0.59]] }),
  deskRelax: J({ s: [[-0.2, 1.08, -0.06], [0.2, 1.08, -0.06]], e: [[-0.3, 0.8, -0.05], [0.3, 0.8, -0.05]], w: [[-0.3, 0.76, -0.32], [0.3, 0.76, -0.32]] }),
  stand: J({ p: [0, 0.95, 0], n: [0, 1.46, 0], h: [0, 1.65, -0.01], hp: [[-0.095, 0.93, 0], [0.095, 0.93, 0]], k: [[-0.1, 0.51, -0.01], [0.1, 0.51, -0.01]], a: [[-0.1, 0.09, 0.02], [0.1, 0.09, 0.02]],
    s: [[-0.2, 1.4, 0], [0.2, 1.4, 0]], e: [[-0.24, 1.12, 0.03], [0.24, 1.12, 0.03]], w: [[-0.25, 0.86, -0.01], [0.25, 0.86, -0.01]] }),
  lounge: J({ p: [0, 0.56, 0.06], n: [0, 1.09, 0.13], h: [0, 1.28, 0.1], hp: [[-0.095, 0.56, 0.04], [0.095, 0.56, 0.04]], k: [[-0.13, 0.57, -0.37], [0.13, 0.57, -0.37]], a: [[-0.16, 0.09, -0.47], [0.16, 0.09, -0.47]],
    s: [[-0.2, 1.03, 0.11], [0.2, 1.03, 0.11]], e: [[-0.3, 0.74, 0.02], [0.3, 0.74, 0.02]], w: [[-0.31, 0.69, -0.26], [0.31, 0.69, -0.26]] }),
  bag: J({ p: [0, 0.42, 0.09], n: [0, 0.94, 0.03], h: [0, 1.12, -0.02], hp: [[-0.1, 0.42, 0.07], [0.1, 0.42, 0.07]], k: [[-0.17, 0.53, -0.29], [0.17, 0.53, -0.29]], a: [[-0.21, 0.07, -0.49], [0.21, 0.07, -0.49]],
    s: [[-0.2, 0.89, 0.03], [0.2, 0.89, 0.03]], e: [[-0.36, 0.71, -0.08], [0.28, 0.66, -0.1]], w: [[-0.43, 0.82, -0.36], [0.05, 0.6, -0.36]] }),
};
const jointKeys = ['p', 'n', 'h', 'hp', 'k', 'a', 's', 'e', 'w'];
const copyPose = (src) => { const o = {}; jointKeys.forEach(k => { o[k] = Array.isArray(src[k]) ? src[k].map(v => v.clone()) : src[k].clone(); }); return o; };
const mixPose = (out, a, b, t) => { jointKeys.forEach(k => { if (!b[k]) return; if (Array.isArray(out[k])) out[k].forEach((v, i) => v.lerpVectors(a[k][i], b[k][i], t)); else out[k].lerpVectors(a[k], b[k], t); }); return out; };
const curPose = copyPose(POSE.desk);
// a walking stride, built from the standing pose
function walkPose(out, ph) {
  mixPose(out, POSE.stand, POSE.stand, 0);
  out.p.y = 0.94 + 0.018 * Math.cos(ph * 2);
  [0, 1].forEach(i => {
    const lp = ph + i * Math.PI, sw = 0.42 * Math.sin(lp), flex = 0.75 * Math.max(0, Math.cos(lp)), hip = out.hp[i];
    hip.y = out.p.y - 0.02;
    out.k[i].set(hip.x, hip.y - Math.cos(sw) * 0.42, hip.z - Math.sin(sw) * 0.42);
    out.a[i].set(hip.x, out.k[i].y - Math.cos(sw - flex) * 0.42, out.k[i].z - Math.sin(sw - flex) * 0.42);
    const arm = -0.35 * Math.sin(lp), sh = out.s[i];
    sh.y = out.p.y + 0.45;
    out.e[i].set(sh.x * 1.12, sh.y - Math.cos(arm) * 0.28, sh.z - Math.sin(arm) * 0.28);
    out.w[i].set(sh.x * 1.15, out.e[i].y - Math.cos(arm + 0.35) * 0.26, out.e[i].z - Math.sin(arm + 0.35) * 0.26);
  });
  out.n.y = out.p.y + 0.51; out.h.y = out.p.y + 0.7;
  return out;
}
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _m = new THREE.Matrix4();
function applyPose(P) {
  RIG.pelvis.position.copy(P.p);
  _a.copy(P.p).add(V(0, 0.06, 0)); _b.copy(P.n).add(V(0, -0.08, 0));
  _d.copy(_b).sub(_a).normalize(); RIG.torso.quaternion.setFromUnitVectors(UP, _d); RIG.torso.position.lerpVectors(_a, _b, 0.5);
  span(RIG.neck, P.n, P.h); RIG.neck.scale.set(1, 1, 1);
  head.position.copy(P.h);
  RIG.legs.forEach((l, i) => {
    l.hipB.position.copy(P.hp[i]); span(l.thigh, P.hp[i], P.k[i]); l.knee.position.copy(P.k[i]); span(l.shin, P.k[i], P.a[i]);
    l.shoe.position.set(P.a[i].x, Math.max(0.035, P.a[i].y - 0.055), P.a[i].z - 0.05);
  });
  RIG.arms.forEach((a, i) => {
    a.sh.position.copy(P.s[i]); span(a.upper, P.s[i], P.e[i]); a.elbow.position.copy(P.e[i]); span(a.fore, P.e[i], P.w[i]);
    _d.copy(P.w[i]).sub(P.e[i]).normalize();
    a.cuff.position.copy(P.w[i]).addScaledVector(_d, -0.012); a.cuff.quaternion.setFromUnitVectors(UP, _d);
    a.hand.position.copy(P.w[i]); a.hand.quaternion.setFromUnitVectors(FWD, _d);
  });
}

add(new THREE.SphereGeometry(0.105, 32, 24), skin, 0, 0, 0, head);
add(new THREE.SphereGeometry(0.11, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.6), hair, 0, 0.008, 0.008, head).rotation.x = 0.35;   // faded sides
{ // short tight curls with more volume on top, like his
  const n = 190, curls = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), hair, n), o = new THREE.Object3D();
  let k = 0, seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  while (k < n) {
    const th = Math.acos(1 - rnd() * 0.95), ph = rnd() * Math.PI * 2;             // top cap only
    const front = Math.cos(ph) < 0 ? 1 : 0.85, r = 0.108 + (1 - th / 1.6) * 0.012 * front;
    o.position.set(Math.sin(th) * Math.sin(ph) * r, 0.012 + Math.cos(th) * r, Math.sin(th) * Math.cos(ph) * r);
    o.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), 0.22);
    o.scale.setScalar(0.014 + rnd() * 0.007); o.rotation.set(rnd() * 3, rnd() * 3, 0); o.updateMatrix();
    curls.setMatrixAt(k++, o.matrix);
  }
  head.add(curls);
}
// face details (seen when he turns to a screen): nose, moustache and a little chin beard
add(new THREE.ConeGeometry(0.018, 0.04, 10), skin, 0, -0.012, -0.11, head).rotation.x = -Math.PI / 2 - 0.25;
const beard = M(0x16110e, 0.95);
add(new THREE.CapsuleGeometry(0.0045, 0.046, 4, 8), beard, 0, -0.047, -0.094, head).rotation.z = Math.PI / 2;   // thin moustache
add(new THREE.SphereGeometry(0.016, 10, 8), beard, 0, -0.098, -0.075, head).scale.set(1.3, 0.8, 0.8);
[-1, 1].forEach(s => add(new THREE.CapsuleGeometry(0.0065, 0.032, 4, 8), beard, s * 0.035, 0.037, -0.095, head).rotation.set(0, 0, Math.PI / 2 + s * 0.12));   // thick eyebrows
{ // eyes: whites, dark brown irises, a catch-light, and a heavy upper lid
  const white = M(0xf2ece6, 0.35), iris = M(0x2a1a12, 0.25), pupil = new THREE.MeshBasicMaterial({ color: 0x050403 }), lid = M(0x7a4d38, 0.6);
  [-1, 1].forEach(s => {
    add(new THREE.SphereGeometry(0.0145, 16, 12), white, s * 0.035, 0.012, -0.0905, head).scale.set(1.15, 0.72, 0.7);
    add(new THREE.SphereGeometry(0.0078, 14, 10), iris, s * 0.034, 0.011, -0.0985, head).scale.set(1, 1, 0.5);
    add(new THREE.SphereGeometry(0.0038, 10, 8), pupil, s * 0.034, 0.011, -0.1025, head);
    add(new THREE.SphereGeometry(0.0016, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), s * 0.031 + 0.002, 0.015, -0.1045, head);
    add(new THREE.SphereGeometry(0.0155, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), lid, s * 0.035, 0.0125, -0.0905, head).scale.set(1.18, 0.78, 0.76);
  });
  // lips: a fuller lower lip, under the moustache
  const lip = M(0x8c5040, 0.5);
  add(new THREE.CapsuleGeometry(0.004, 0.026, 4, 10), lip, 0, -0.061, -0.0875, head).rotation.z = Math.PI / 2;
  add(new THREE.CapsuleGeometry(0.005, 0.022, 4, 10), lip, 0, -0.069, -0.0855, head).rotation.z = Math.PI / 2;
  // a light beard line along the jaw, like his
}
[-1, 1].forEach(s => add(new THREE.SphereGeometry(0.022, 12, 10), skin, s * 0.104, -0.01, 0, head));
const headset = new THREE.Group(); headset.matrixAutoUpdate = false; scene.add(headset);   // he takes it off when he leaves the desk
add(new THREE.TorusGeometry(0.125, 0.013, 8, 40, Math.PI), M(0x0f1220, 0.35, 0.5), 0, 0.005, -0.005, headset);
[-1, 1].forEach(s => {
  const cup = add(new THREE.CylinderGeometry(0.048, 0.048, 0.04, 24), M(0x0f1220, 0.4, 0.4), s * 0.125, -0.02, 0, headset);
  cup.rotation.z = Math.PI / 2;
  add(new THREE.TorusGeometry(0.044, 0.005, 8, 32), E(0x3b6bff, 2.2), s * 0.147, -0.02, 0, headset).rotation.y = Math.PI / 2;
});
head.children.forEach(m => { if (m.isMesh) m.userData = {}; });
const roomRefs = {};

// ---------- things around the room, so the corners aren't empty ----------
{
  const wood = M(0x2a2119, 0.7, 0.05), darkWood = M(0x1b1612, 0.7, 0.05), leaf = M(0x2f6a43, 0.7), leaf2 = M(0x3f8a55, 0.7), pot = M(0xd9d4ca, 0.6);
  const plant = (x, z, h, sc = 1) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(sc); scene.add(g);
    add(new THREE.CylinderGeometry(0.17, 0.13, 0.36, 24), pot, 0, 0.18, 0, g);
    add(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 24), M(0x2a1d14, 0.9), 0, 0.335, 0, g);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4, r = 0.04 + (i % 4) * 0.025, y = 0.4 + (i / 14) * h;
      const stem = add(new THREE.CylinderGeometry(0.006, 0.008, y - 0.33, 5), M(0x24432c, 0.8), Math.cos(a) * r * 0.5, 0.33 + (y - 0.33) / 2, Math.sin(a) * r * 0.5, g);
      const l = add(new THREE.SphereGeometry(0.11, 10, 8), i % 2 ? leaf : leaf2, Math.cos(a) * (r + 0.07), y, Math.sin(a) * (r + 0.07), g);
      l.scale.set(1.2, 0.18, 0.55); l.rotation.set(0.3 * Math.sin(a), -a, 0.5);
    }
    return g;
  };
  plant(-3.0, -0.45, 0.95, 1.05);       // tall plant, left corner
  plant(3.05, -0.4, 0.7, 0.9);          // right corner
  // bean bag + throw cushion on the left, facing the desk
  const bag = add(new THREE.SphereGeometry(0.42, 32, 20), M(0x2d3a5e, 0.95), -2.05, 0.24, 1.25); bag.scale.set(1, 0.58, 1.05);
  add(new THREE.SphereGeometry(0.3, 24, 16), M(0x2d3a5e, 0.95), -2.18, 0.42, 1.47).scale.set(1, 0.75, 0.55);
  roomRefs.pillow = add(RB(0.3, 0.09, 0.26, 0.04), M(0xf5b95b, 0.9), -2.42, 0.4, 1.05); roomRefs.pillow.rotation.set(0.35, 0.9, 0.45);
  roomRefs.bagHit = add(new THREE.SphereGeometry(0.5, 12, 8), new THREE.MeshBasicMaterial({ visible: false }), -2.05, 0.35, 1.3);
  // a window on the left wall: the city at night
  const winC = canvasTex(512, 640);
  {
    const x = winC.ctx, g = x.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#0a1230'); g.addColorStop(0.7, '#1b2a5c'); g.addColorStop(1, '#3a2f55');
    x.fillStyle = g; x.fillRect(0, 0, 512, 640);
    for (let i = 0; i < 70; i++) { x.fillStyle = 'rgba(255,255,255,' + (0.3 + Math.random() * 0.6) + ')'; x.fillRect(Math.random() * 512, Math.random() * 260, 2, 2); }
    x.fillStyle = '#e8eefc'; x.beginPath(); x.arc(400, 110, 26, 0, 7); x.fill();
    let bx = 0; while (bx < 512) { const w = 40 + Math.random() * 60, h = 160 + Math.random() * 300; x.fillStyle = '#070b1c'; x.fillRect(bx, 640 - h, w, h);
      for (let wy = 640 - h + 12; wy < 630; wy += 18) for (let wx = bx + 6; wx < bx + w - 8; wx += 12) if (Math.random() < 0.35) { x.fillStyle = Math.random() < 0.7 ? '#ffd58a' : '#9cc0ff'; x.fillRect(wx, wy, 6, 9); }
      bx += w + 4; }
    winC.t.needsUpdate = true;
  }
  const win = new THREE.Group(); win.position.set(-3.38, 1.55, 0.55); win.rotation.y = Math.PI / 2; scene.add(win);
  add(new THREE.PlaneGeometry(1.0, 1.25), new THREE.MeshBasicMaterial({ map: winC.t, toneMapped: false, color: 0x9aa6c8 }), 0, 0, 0, win);
  [[0, 0.645, 1.08, 0.04], [0, -0.645, 1.08, 0.04], [-0.52, 0, 0.04, 1.33], [0.52, 0, 0.04, 1.33], [0, 0, 1.0, 0.025], [0, 0, 0.025, 1.25]].forEach(([x, y, w, h]) => add(RB(w, h, 0.05, 0.005), M(0xd9dce4, 0.5), x, y, 0.02, win));
  add(RB(1.15, 0.035, 0.12, 0.01), M(0xd9dce4, 0.5), 0, -0.68, 0.06, win);
  // low cabinet under the tools wall, with a speaker, a 3D printer and a camera bag
  add(RB(1.25, 0.56, 0.4, 0.02), darkWood, 2.15, 0.28, -0.62);
  [1.85, 2.45].forEach(x => { add(RB(0.58, 0.24, 0.01, 0.004), wood, x, 0.4, -0.408); add(RB(0.58, 0.24, 0.01, 0.004), wood, x, 0.14, -0.408); add(RB(0.12, 0.012, 0.012, 0.004), M(0x9aa6c2, 0.3, 0.8), x, 0.42, -0.405); add(RB(0.12, 0.012, 0.012, 0.004), M(0x9aa6c2, 0.3, 0.8), x, 0.16, -0.405); });
  const printer = new THREE.Group(); printer.position.set(1.78, 0.56, -0.62); scene.add(printer);
  add(RB(0.28, 0.03, 0.26, 0.006), M(0x1a1d25, 0.5, 0.4), 0, 0.015, 0, printer);
  [[-0.12, -0.11], [0.12, -0.11]].forEach(([x, z]) => add(new THREE.BoxGeometry(0.02, 0.34, 0.02), M(0x9aa6c2, 0.35, 0.8), x, 0.2, z, printer));
  add(new THREE.BoxGeometry(0.27, 0.02, 0.02), M(0x9aa6c2, 0.35, 0.8), 0, 0.36, -0.11, printer);
  add(RB(0.05, 0.05, 0.06, 0.008), M(0xf5b95b, 0.5), 0.03, 0.33, -0.09, printer);
  add(RB(0.2, 0.004, 0.2, 0.002), M(0x3a2f55, 0.4), 0, 0.035, 0.01, printer);
  add(new THREE.CylinderGeometry(0.03, 0.035, 0.06, 6), E(0x5b8cff, 0.5), 0.02, 0.068, 0.02, printer);
  add(new THREE.TorusGeometry(0.05, 0.02, 8, 20), M(0x2f6a43, 0.6), -0.15, 0.3, -0.13, printer).rotation.y = Math.PI / 2;   // filament spool
  const spk = add(RB(0.16, 0.26, 0.17, 0.02), M(0x14161c, 0.6, 0.2), 2.5, 0.69, -0.62);
  add(new THREE.CircleGeometry(0.055, 24), M(0x2a2f3a, 0.4, 0.4), 2.5, 0.64, -0.533); add(new THREE.CircleGeometry(0.025, 24), M(0x2a2f3a, 0.4, 0.4), 2.5, 0.76, -0.533);
  add(RB(0.26, 0.16, 0.15, 0.04), M(0x2b2f36, 0.85), 2.22, 0.64, -0.6).rotation.y = 0.2;   // camera bag
  // neon sign on the back wall
  const neonC = canvasTex(512, 160);
  { const x = neonC.ctx; x.font = 'italic 800 92px Unbounded, Archivo, sans-serif'; x.textAlign = 'center'; x.shadowColor = '#ff6fb3'; x.shadowBlur = 24; x.strokeStyle = '#ffd1ea'; x.lineWidth = 5; x.strokeText('create.', 256, 112); x.shadowBlur = 40; x.strokeText('create.', 256, 112); neonC.t.needsUpdate = true; }
  add(new THREE.PlaneGeometry(0.62, 0.19), new THREE.MeshBasicMaterial({ map: neonC.t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), -1.95, 0.98, -0.84);
  // LED strip along the floor of the back wall
  add(new THREE.BoxGeometry(6.6, 0.012, 0.012), E(0x3b6bff, 1.2), 0.1, 0.03, -0.84);
  // a guitar on a stand by the bean bag
  const gtr = new THREE.Group(); gtr.position.set(-2.75, 0, 0.75); gtr.rotation.set(0, 0.9, 0); scene.add(gtr);
  const body = M(0x7a3b1d, 0.35, 0.1);
  add(new THREE.CylinderGeometry(0.17, 0.17, 0.09, 28), body, 0, 0.32, 0, gtr).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(0.13, 0.13, 0.09, 28), body, 0, 0.55, 0, gtr).rotation.x = Math.PI / 2;
  add(new THREE.CircleGeometry(0.045, 20), M(0x0b0b0b, 0.8), 0, 0.47, 0.046, gtr);
  add(RB(0.05, 0.5, 0.025, 0.008), M(0x2a1d14, 0.5), 0, 0.88, 0.03, gtr);
  add(RB(0.08, 0.12, 0.03, 0.01), M(0x2a1d14, 0.5), 0, 1.17, 0.03, gtr);
  const gStand = new THREE.Group(); gStand.position.copy(gtr.position); gStand.rotation.copy(gtr.rotation); scene.add(gStand);
  [-1, 1].forEach(s => add(new THREE.CylinderGeometry(0.006, 0.006, 0.35, 6), standMat, s * 0.1, 0.17, 0.08, gStand).rotation.z = s * 0.5);
  roomRefs.gtr = gtr;
}

const figs = [], figSpin = [];
const BRANDS = [
  { k: 'msi', n: 'MSI', f: 'brands/msi.svg', what: 'Taiwanese maker of gaming laptops, graphics cards, motherboards and peripherals.', us: 'With MSI Middle East: full PC bundles and deals, the Versa 300 wireless mouse, an SSD buying guide, the Stealth 15M unboxing and coverage of MSI gaming events in Alexandria.' },
  { k: 'tecno', n: 'TECNO', f: 'brands/tecno.svg', what: 'Smartphone brand from Transsion, one of the biggest phone makers across Africa and the Middle East.', us: 'With TECNO Egypt: the slimmest budget phone on the market, 462.7K views on TikTok.' },
  { k: 'pico', n: 'Pico', f: 'brands/pico.svg', what: 'VR headset brand (owned by ByteDance), known for the standalone Pico 4.', us: 'A Pico 4 VR video with Invision Technology, 276.9K views on TikTok, plus VR fitness on YouTube.' },
  { k: 'haier', n: 'Haier', f: 'brands/haier.svg', what: 'One of the world’s largest home appliance and electronics makers.', us: 'Content made with Haier for my channels.' },
  { k: 'hollyland', n: 'Hollyland', f: 'brands/hollyland.png', what: 'Wireless video and audio gear for creators, like the Lark wireless mics.', us: 'Creator gear content with Hollyland.' },
  { k: 'maono', n: 'Maono', f: 'brands/maono.svg', what: 'Microphones and audio gear for streamers, podcasters and creators.', us: 'Unboxed and street-tested the Maono WM820 A2 wireless mic, on TikTok and YouTube.' },
  { k: 'xtrike', n: 'Xtrike Me', f: 'brands/xtrike.webp', what: 'Budget gaming peripherals: headsets, mice, keyboards and pads.', us: 'Reviews of the GH-605 and GH-904 headsets and the GMP-290 mouse and pad bundle.' },
  { k: 'hyperx', n: 'HyperX', f: 'brands/hyperx.webp', what: 'Gaming headsets, keyboards and mice, part of HP.', us: 'Gaming gear content with HyperX.' },
  { k: 'gamesir', n: 'GameSir', f: 'brands/gamesir.png', what: 'Game controllers for phones, consoles and PC.', us: 'Controller content with GameSir.' },
  { k: 'keychron', n: 'Keychron', f: 'brands/keychron.svg', what: 'Mechanical keyboards loved by developers and creators.', us: 'Keyboard and setup content with Keychron.' },
  { k: 'cammus', n: 'Cammus', f: 'brands/cammus.png', what: 'Direct-drive sim racing wheels, pedals and cockpits.', us: 'Sim racing content with Cammus.' },
  { k: 'terabox', n: 'TeraBox', f: 'brands/terabox.png', what: 'Cloud storage that gives everyone 1 TB free.', us: 'My two biggest TikToks ever: free phone storage (737.9K views) and a free 1 TB (607.1K views).' },
  { k: 'buildtech', n: 'Build', f: 'brands/build.webp', what: 'Build Hardware Store, an Egyptian store for PC parts and tech. I also edit their product reels.', us: 'A PC build series (the 125K and 40K EGP builds hit 55.5K and 38.3K views) and an RTX 5060 Ti review.' },
  { k: 'technozone', n: 'Technozone', f: 'brands/technozone.png', what: 'Egyptian gaming peripherals brand.', us: 'Reviews of the V5, V6 and V62 mice, the K38, K75 and K78 headsets and the E32 keyboard.' },
  { k: 'playvital', n: 'PlayVital', f: 'brands/playvital.png', what: 'Skins, grips and accessories for PlayStation, Xbox and Switch.', us: 'Console accessory videos: 246K views on TikTok, 20K and 17K on YouTube Shorts.' },
  { k: 'fifine', n: 'Fifine', f: 'brands/fifine.png', dark: 1, what: 'Microphones for gamers, streamers and podcasters.', us: 'Unboxed the Ampligame A8 gaming mic, 12K views on YouTube Shorts.' },
  { k: 'arctic', n: 'ARCTIC', f: 'brands/arctic.png', what: 'PC cooling: fans, CPU coolers and thermal paste.', us: 'Unboxed the ARCTIC Summair fan.' },
  { k: 'pxn', n: 'PXN', f: 'brands/pxn.svg', what: 'Racing wheels and controllers for PC and consoles.', us: 'The PXN V3 wheel review: 80K views on YouTube and 152K on Shorts.' },
  { k: 'onikuma', n: 'Onikuma', f: 'brands/onikuma.png', what: 'Budget gaming headsets.', us: 'Reviews of the K19 and K1B headsets.' },
  { k: 'adcb', n: 'ADCB', f: 'brands/adcb.svg', what: 'Abu Dhabi Commercial Bank, with a branch network in Egypt.', us: 'With ADCB Egypt: a credit card that keeps giving you discounts.' },
  { k: 'ido', n: 'iDO lighting', f: 'brands/ido.webp', what: 'Smart fairy lights and room lighting.', us: 'The smartest fairy lights you can buy.' }
];
const shelfFace = add(new THREE.PlaneGeometry(1.0, 1.9), new THREE.MeshBasicMaterial({ visible: false }));
shelfFace.userData = { kind: 'shelf' };
// ---------- the right side: a wall, a bookcase, a reading chair and a floor lamp ----------
{
  const rwall = add(new THREE.PlaneGeometry(12, 6), M(0x232a3e, 0.9), 3.6, 3, 2); rwall.rotation.y = -Math.PI / 2;
  const oak = M(0x3a2a1e, 0.65, 0.05), shelfDark = M(0x15171f, 0.6, 0.2);
  // bookcase against the right wall
  const bc = new THREE.Group(); bc.position.set(3.4, 0, 1.15); bc.rotation.y = -Math.PI / 2; scene.add(bc);
  add(RB(1.0, 1.9, 0.03, 0.01), shelfDark, 0, 0.95, -0.175, bc);                         // back panel
  [-1, 1].forEach(sx => add(RB(0.035, 1.9, 0.36, 0.01), shelfDark, sx * 0.4875, 0.95, -0.01, bc));   // sides
  add(RB(1.0, 0.035, 0.36, 0.01), shelfDark, 0, 1.8825, -0.01, bc);                       // top
  add(RB(0.94, 0.1, 0.34, 0.01), shelfDark, 0, 0.05, -0.01, bc);                          // plinth
  const BOOK = [0x5b8cff, 0xf5b95b, 0xe8ecf3, 0x2f6a43, 0x9c3b3b, 0x3a2f55, 0xc9a66b, 0x1d3a8a];
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const SY = [0.12, 0.5, 0.88, 1.26, 1.64];
  SY.forEach(y => add(RB(0.94, 0.025, 0.3, 0.005), oak, 0, y, 0.0, bc));
  const books = (r, x0, x1, lean = 0) => {   // a run of books on shelf r between x0 and x1
    let x = x0; const y = SY[r];
    while (x < x1 - 0.03) {
      const w = 0.03 + rnd() * 0.035, h = Math.min(0.2 + rnd() * 0.12, r === 4 ? 0.2 : 0.32);
      const b = add(RB(w, h, 0.2, 0.004), M(BOOK[Math.floor(rnd() * BOOK.length)], 0.7), x + w / 2, y + 0.0125 + h / 2, -0.03, bc);
      x += w + 0.004;
      if (lean && x >= x1 - 0.03) { b.rotation.z = lean; b.position.x += 0.02; }
    }
  };
  books(0, -0.44, 0.44, -0.22);
  // a soft warm strip under every shelf so the figures read in the dark corner
  [0.5, 0.88, 1.26, 1.64].forEach(y => add(new THREE.PlaneGeometry(0.88, 0.008), E(0xffd9a8, 0.35), 0, y - 0.016, 0.145, bc).rotation.x = Math.PI / 2);
  // ----- the figures: each one tells a bit about Eyad -----
  const fig = (id, r, x, w, h, build) => {
    const g = new THREE.Group(); g.position.set(x, SY[r] + 0.0125, 0.03); bc.add(g);
    build(g);
    const hit = add(new THREE.BoxGeometry(w, h, 0.2), new THREE.MeshBasicMaterial({ visible: false }), 0, h / 2, 0, g);
    hit.userData = { kind: 'fig', id };
    figs.push({ id, g, hit, base: g.position.clone(), s: 1 });
  };
  const blue = M(0x2655a3, 0.5), orange = M(0xf26229, 0.5);
  // AuraCode: the studio's mark in lime on a black acrylic block
  fig('aura', 3, -0.21, 0.26, 0.3, g => {
    add(RB(0.24, 0.03, 0.1, 0.008), M(0x0b0d0e, 0.35, 0.3), 0, 0.015, 0, g);
    add(RB(0.22, 0.22, 0.035, 0.03), M(0x0b0d0e, 0.25, 0.2), 0, 0.14, -0.01, g);
    const u = 0.0016, R = 38, sw = 7.5, a0 = 78 / 180 * Math.PI, a1 = (360 + 12) / 180 * Math.PI;
    const sh = new THREE.Shape(); sh.absarc(0, 0, R + sw, a0, a1, false); sh.absarc(0, 0, R - sw, a1, a0, true);
    const lime = M(0xc6f25b, 0.4, 0, { emissive: 0xc6f25b, emissiveIntensity: 0.05 });
    const mk = new THREE.Group(); mk.position.set(-0.012, 0.13, 0.008); mk.scale.setScalar(u); g.add(mk);
    add(new THREE.ExtrudeGeometry(sh, { depth: 6, bevelEnabled: false, curveSegments: 40 }), lime, 0, 0, 0, mk);
    add(new THREE.BoxGeometry(22.5, 22.5, 6), lime, 26.9, 26.9, 3, mk);
    const lc = canvasTex(256, 32), x = lc.ctx; x.fillStyle = '#0b0d0e'; x.fillRect(0, 0, 256, 32);
    x.fillStyle = '#eef2e6'; x.font = '800 22px Archivo, system-ui, sans-serif'; x.textAlign = 'center'; x.fillText('auracode', 120, 24); x.fillStyle = '#c6f25b'; x.fillRect(176, 9, 7, 15); lc.t.needsUpdate = true;
    add(new THREE.PlaneGeometry(0.2, 0.025), new THREE.MeshBasicMaterial({ map: lc.t, color: 0xb8b8b8 }), 0, 0.016, 0.0505, g);
  });
  // Darsify: Dars, the blue mascot, standing up as a little figure
  fig('dars', 3, 0.19, 0.3, 0.3, g => {
    const u = 0.00095, P = (sx, sy, z = 0) => new THREE.Vector3((sx - 104) * u, (272 - sy) * u, z);
    add(new THREE.CylinderGeometry(0.1, 0.105, 0.012, 32), M(0xe8ecf3, 0.3, 0, { transparent: true, opacity: 0.55 }), 0, 0.006, 0, g);
    const d = new THREE.Group(); d.position.y = 0.012; g.add(d);
    [82, 126].forEach(sx => {
      const leg = add(new THREE.CylinderGeometry(9 * u, 9 * u, 54 * u, 12), blue, 0, 0, 0, d); leg.position.copy(P(sx, 227));
      const foot = add(new THREE.SphereGeometry(1, 16, 10), orange, 0, 0, 0, d); foot.position.copy(P(sx === 82 ? 78 : 130, 264, 0.008)); foot.scale.set(22 * u, 10 * u, 26 * u);
    });
    [[[36, 156], [8, 152], [2, 114], [0, 110]], [[172, 160], [202, 152], [208, 120], [210, 116]]].forEach(([a, c, b, hand]) => {
      const curve = new THREE.QuadraticBezierCurve3(P(...a), P(...c), P(...b));
      add(new THREE.TubeGeometry(curve, 16, 8 * u, 10), blue, 0, 0, 0, d);
      add(new THREE.SphereGeometry(14 * u, 16, 12), blue, 0, 0, 0, d).position.copy(P(...hand));
    });
    const asc = add(new THREE.CapsuleGeometry(18 * u, 152 * u, 8, 16), blue, 0, 0, 0, d); asc.position.copy(P(168, 118, -0.01));
    const tip = add(new THREE.SphereGeometry(18.4 * u, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), orange, 0, 0, 0, d); tip.position.copy(P(168, 42, -0.01)); tip.scale.y = 1.25;
    const body = add(new THREE.CylinderGeometry(74 * u, 74 * u, 0.05, 40), blue, 0, 0, 0, d); body.rotation.x = Math.PI / 2; body.position.copy(P(96, 139));
    const fc = canvasTex(256, 256), x = fc.ctx, k = 256 / 148;   // the face, drawn from the brand file
    x.fillStyle = '#2655a3'; x.fillRect(0, 0, 256, 256);
    x.save(); x.scale(k, k); x.translate(-22, -65);
    x.fillStyle = 'rgba(94,139,200,.3)'; x.beginPath(); x.ellipse(104, 142, 66, 56, 0, 0, 7); x.fill();
    x.strokeStyle = '#0b1e30'; x.lineWidth = 6.5; x.lineCap = 'round';
    [[64, 142, 80, 120, 96, 142], [116, 142, 132, 120, 148, 142], [84, 177, 104, 195, 124, 177]].forEach(([a, b, c, e, f, h]) => { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(c, e, f, h); x.stroke(); });
    x.restore(); fc.t.needsUpdate = true;
    add(new THREE.CircleGeometry(74 * u, 40), new THREE.MeshStandardMaterial({ map: fc.t, roughness: 0.5 }), 0, 0, 0, d).position.copy(P(96, 139, 0.0252));
  });
  // a little 3D printer with a print on the bed (the $120 printer from Ebhar Misr)
  fig('printer', 2, -0.27, 0.24, 0.27, g => {
    const fr = M(0x1a1d25, 0.45, 0.5), al = M(0x9aa6c2, 0.35, 0.8);
    add(RB(0.2, 0.03, 0.16, 0.006), fr, 0, 0.015, 0, g);
    [-0.085, 0.085].forEach(x => add(RB(0.016, 0.22, 0.016, 0.003), fr, x, 0.13, -0.05, g));
    add(RB(0.186, 0.016, 0.016, 0.003), fr, 0, 0.235, -0.05, g);
    add(RB(0.15, 0.006, 0.12, 0.002), al, 0, 0.045, 0.01, g);
    add(new THREE.CylinderGeometry(0.004, 0.004, 0.17, 8), al, 0, 0.17, -0.05, g).rotation.z = Math.PI / 2;
    add(RB(0.04, 0.035, 0.035, 0.004), M(0xf26229, 0.5), 0.02, 0.17, -0.03, g);
    add(new THREE.ConeGeometry(0.006, 0.012, 10), al, 0.02, 0.146, -0.022, g).rotation.x = Math.PI;
    add(new THREE.CylinderGeometry(0.018, 0.026, 0.05, 6), M(0x5b8cff, 0.45), 0.0, 0.073, 0.02, g);   // the print
    add(new THREE.TorusGeometry(0.03, 0.004, 8, 24, Math.PI * 1.4), M(0x9aa6c2, 0.4), 0.06, 0.24, -0.05, g).rotation.z = -0.4;   // filament
  });
  // a phone on a mini tripod under a ring light: his tech channels
  fig('socials', 2, 0.0, 0.24, 0.28, g => {
    const dark = M(0x14161c, 0.45, 0.4), metal = M(0x9aa6c2, 0.3, 0.8);
    add(new THREE.CylinderGeometry(0.035, 0.04, 0.01, 20), dark, 0, 0.005, 0, g);
    [0, 2.1, 4.2].forEach(a => { const l = add(new THREE.CylinderGeometry(0.004, 0.004, 0.07, 6), dark, Math.cos(a) * 0.02, 0.035, Math.sin(a) * 0.02, g); l.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35); });
    add(new THREE.CylinderGeometry(0.004, 0.004, 0.1, 8), metal, 0, 0.11, -0.01, g);
    const ring = add(new THREE.TorusGeometry(0.075, 0.009, 10, 48), E(0xfff1dc, 0.55), 0, 0.17, -0.012, g);
    add(new THREE.TorusGeometry(0.075, 0.012, 8, 48), M(0x1a1d25, 0.5, 0.3), 0, 0.17, -0.02, g);
    const sc = canvasTex(160, 300), x = sc.ctx;
    const gr = x.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, '#1d3a8a'); gr.addColorStop(1, '#05070d'); x.fillStyle = gr; x.fillRect(0, 0, 160, 300);
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.moveTo(66, 120); x.lineTo(66, 168); x.lineTo(104, 144); x.closePath(); x.fill();
    x.fillStyle = '#fff'; x.font = '700 15px Archivo, system-ui, sans-serif'; x.fillText('@eyadzeinyt', 12, 252);
    x.fillStyle = '#ff4d6d'; x.font = '700 14px Archivo, system-ui, sans-serif'; x.fillText('♥ 872.7K', 12, 276);
    x.fillStyle = 'rgba(255,255,255,.7)'; x.fillRect(12, 284, 100, 3); sc.t.needsUpdate = true;
    add(RB(0.054, 0.104, 0.007, 0.006), dark, 0, 0.17, -0.004, g);
    add(new THREE.PlaneGeometry(0.048, 0.096), new THREE.MeshBasicMaterial({ map: sc.t, color: 0x9a9a9a }), 0, 0.17, 0.0, g);
    add(RB(0.03, 0.01, 0.012, 0.003), dark, 0, 0.115, -0.004, g);
  });
  // a game controller and an EGYcon badge
  fig('games', 2, 0.26, 0.26, 0.24, g => {
    const pad = new THREE.Group(); pad.position.set(0, 0.05, 0.03); pad.rotation.x = -1.05; g.add(pad);
    const shell = M(0x1d2233, 0.45, 0.1);
    add(RB(0.13, 0.065, 0.028, 0.02), shell, 0, 0, 0, pad);
    [-1, 1].forEach(s => { const gr = add(new THREE.CapsuleGeometry(0.022, 0.04, 6, 12), shell, s * 0.058, -0.028, -0.002, pad); gr.rotation.z = s * 0.45; });
    [-1, 1].forEach(s => add(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 16), M(0x0d0f14, 0.6), s * 0.025, -0.012, 0.016, pad).rotation.x = Math.PI / 2);
    [[0x5b8cff, 0, 0.012], [0xf26229, 0.012, 0], [0x3fb57a, 0, -0.012], [0xf5b95b, -0.012, 0]].forEach(([c, dx, dy]) => add(new THREE.CylinderGeometry(0.0055, 0.0055, 0.008, 12), E(c, 0.55), 0.046 + dx, 0.012 + dy, 0.015, pad).rotation.x = Math.PI / 2);
    add(RB(0.026, 0.008, 0.006, 0.002), M(0x0d0f14, 0.5), -0.046, 0.012, 0.015, pad); add(RB(0.008, 0.026, 0.006, 0.002), M(0x0d0f14, 0.5), -0.046, 0.012, 0.015, pad);
    add(new THREE.PlaneGeometry(0.05, 0.006), E(0x7a5bff, 0.6), 0, 0.03, 0.0145, pad);
    const bc2 = canvasTex(128, 176), x = bc2.ctx;
    x.fillStyle = '#f2efe8'; x.fillRect(0, 0, 128, 176); x.fillStyle = '#c8102e'; x.fillRect(0, 0, 128, 46);
    x.fillStyle = '#fff'; x.font = '800 26px Archivo, system-ui, sans-serif'; x.textAlign = 'center'; x.fillText('EGYcon', 64, 33);
    x.fillStyle = '#14161c'; x.font = '700 20px Archivo, system-ui, sans-serif'; x.fillText('CREATOR', 64, 96); x.font = '600 16px ui-monospace, monospace'; x.fillText('2023', 64, 124);
    x.fillStyle = '#5b8cff'; x.fillRect(24, 146, 80, 10); bc2.t.needsUpdate = true;
    const badge = add(new THREE.PlaneGeometry(0.06, 0.0825), new THREE.MeshStandardMaterial({ map: bc2.t, roughness: 0.8 }), 0.05, 0.09, -0.06, g); badge.rotation.set(-0.08, -0.15, 0.06);
    add(new THREE.TorusGeometry(0.05, 0.002, 6, 30, Math.PI), M(0x5b8cff, 0.6), 0.05, 0.13, -0.065, g).rotation.z = 0.06;
  });
  // a scale model of his EV
  fig('car', 1, -0.29, 0.28, 0.16, g => {
    add(RB(0.28, 0.012, 0.13, 0.004), M(0x14161c, 0.4, 0.3), 0, 0.006, 0, g);
    const car = new THREE.Group(); car.position.y = 0.012; car.rotation.y = 0.3; car.scale.setScalar(0.82); g.add(car);
    const paint = M(0xc9cfdb, 0.45, 0.15), glass = M(0x0d1220, 0.15, 0.6);
    add(RB(0.22, 0.045, 0.095, 0.018), paint, 0, 0.038, 0, car);
    add(RB(0.13, 0.04, 0.085, 0.016), glass, -0.012, 0.072, 0, car);
    add(RB(0.125, 0.006, 0.08, 0.003), paint, -0.012, 0.093, 0, car);
    [[-0.07, 1], [0.07, 1], [-0.07, -1], [0.07, -1]].forEach(([x, s]) => add(new THREE.CylinderGeometry(0.019, 0.019, 0.014, 18), M(0x0d0f14, 0.7), x, 0.02, s * 0.046, car).rotation.x = Math.PI / 2);
    add(new THREE.PlaneGeometry(0.075, 0.006), E(0x9cc0ff, 0.9), 0.111, 0.045, 0, car).rotation.y = Math.PI / 2;
    add(new THREE.PlaneGeometry(0.08, 0.005), E(0xff3b3b, 0.7), -0.111, 0.047, 0, car).rotation.y = -Math.PI / 2;
  });
  // a rangefinder film camera
  fig('camera', 1, 0.02, 0.17, 0.15, g => {
    const cam = new THREE.Group(); cam.position.y = 0.045; cam.rotation.y = -0.25; g.add(cam);
    add(RB(0.15, 0.08, 0.05, 0.01), M(0x1a1d25, 0.55, 0.1), 0, 0, 0, cam);
    add(RB(0.15, 0.025, 0.052, 0.006), M(0xc3c9d6, 0.3, 0.85), 0, 0.03, 0, cam);
    add(new THREE.CylinderGeometry(0.03, 0.032, 0.045, 24), M(0x0d0f14, 0.4, 0.4), 0.0, -0.005, 0.045, cam).rotation.x = Math.PI / 2;
    add(new THREE.CircleGeometry(0.022, 24), M(0x1d3a8a, 0.1, 0.9), 0.0, -0.005, 0.068, cam);
    add(RB(0.022, 0.014, 0.006, 0.002), M(0x0d1220, 0.2, 0.6), -0.05, 0.031, 0.027, cam);
    add(new THREE.CylinderGeometry(0.01, 0.01, 0.01, 14), M(0xc3c9d6, 0.3, 0.85), 0.05, 0.047, 0, cam);
  });
  // his journal: a leather notebook with a green ribbon
  fig('journal', 1, 0.19, 0.12, 0.2, g => {
    const nb = new THREE.Group(); nb.position.set(0, 0.002, 0); nb.rotation.set(0, -0.35, -0.12); g.add(nb);
    add(RB(0.1, 0.15, 0.028, 0.006), M(0x16224a, 0.6, 0.1), 0, 0.077, 0, nb);
    add(new THREE.BoxGeometry(0.092, 0.142, 0.022), M(0xf1e6cf, 0.9), 0.005, 0.077, 0, nb);
    add(new THREE.BoxGeometry(0.006, 0.152, 0.03), M(0x3b6bff, 0.5), 0.035, 0.077, 0, nb);
    add(new THREE.PlaneGeometry(0.06, 0.03), M(0xdde6f5, 0.8), -0.004, 0.1, 0.0145, nb);
    add(new THREE.BoxGeometry(0.008, 0.05, 0.002), M(0x3b6bff, 0.5), 0.012, -0.012, 0.012, nb);
  });
  // a podcast mic on a desk stand
  fig('mic', 1, 0.36, 0.12, 0.27, g => {
    add(new THREE.CylinderGeometry(0.045, 0.05, 0.012, 24), M(0x14161c, 0.4, 0.5), 0, 0.006, 0, g);
    add(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 10), M(0x9aa6c2, 0.3, 0.8), 0, 0.06, 0, g);
    add(new THREE.TorusGeometry(0.03, 0.004, 8, 24, Math.PI), M(0x9aa6c2, 0.3, 0.8), 0, 0.14, 0, g).rotation.z = Math.PI;
    add(new THREE.CapsuleGeometry(0.024, 0.075, 8, 20), M(0x23283a, 0.6, 0.3), 0, 0.17, 0, g);
    add(new THREE.CylinderGeometry(0.0245, 0.0245, 0.012, 20), M(0x5b8cff, 0.4, 0.4), 0, 0.15, 0, g);
  });
  // a desk globe for the languages he speaks
  fig('travel', 4, -0.27, 0.22, 0.22, g => {
    add(new THREE.CylinderGeometry(0.04, 0.05, 0.015, 24), oak, 0, 0.008, 0, g);
    add(new THREE.CylinderGeometry(0.006, 0.006, 0.04, 8), oak, 0, 0.03, 0, g);
    const gc = canvasTex(256, 128), x = gc.ctx; x.fillStyle = '#1d3a8a'; x.fillRect(0, 0, 256, 128);
    x.fillStyle = '#c9a66b'; [[40, 40, 26, 18], [70, 80, 14, 22], [128, 40, 24, 14], [140, 70, 16, 24], [190, 44, 34, 18], [210, 96, 16, 10]].forEach(([cx, cy, rx, ry]) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, 0.3, 0, 7); x.fill(); });
    gc.t.needsUpdate = true;
    const ball = add(new THREE.SphereGeometry(0.065, 32, 20), new THREE.MeshStandardMaterial({ map: gc.t, roughness: 0.4 }), 0, 0.12, 0, g); ball.rotation.z = 0.4; figSpin.push(ball);
    add(new THREE.TorusGeometry(0.072, 0.003, 6, 40, Math.PI * 1.2), M(0x9aa6c2, 0.3, 0.8), 0, 0.12, 0, g).rotation.set(0, Math.PI / 2, 0.4 - Math.PI * 0.1);
    const pc = canvasTex(256, 176), x2 = pc.ctx, sky = x2.createLinearGradient(0, 0, 0, 176);   // a postcard from Istanbul
    sky.addColorStop(0, '#ff9a5a'); sky.addColorStop(0.6, '#f5c26b'); sky.addColorStop(1, '#2a3f7a'); x2.fillStyle = sky; x2.fillRect(0, 0, 256, 176);
    x2.fillStyle = '#1b1f3a'; x2.beginPath(); x2.arc(128, 112, 34, Math.PI, 0); x2.fill(); x2.fillRect(70, 112, 116, 30);
    [[88, 118, 16], [168, 118, 16]].forEach(([cx, cy, r]) => { x2.beginPath(); x2.arc(cx, cy, r, Math.PI, 0); x2.fill(); });
    [52, 76, 180, 204].forEach(mx => { x2.fillRect(mx - 3, 52, 6, 90); x2.beginPath(); x2.moveTo(mx - 4, 54); x2.lineTo(mx, 36); x2.lineTo(mx + 4, 54); x2.fill(); });
    x2.fillRect(0, 140, 256, 36); x2.fillStyle = '#fff'; x2.font = '800 18px Archivo, system-ui, sans-serif'; x2.fillText('İstanbul · 2018', 12, 166); pc.t.needsUpdate = true;
    const card = add(new THREE.PlaneGeometry(0.1, 0.069), new THREE.MeshStandardMaterial({ map: pc.t, roughness: 0.8 }), 0.075, 0.05, -0.05, g); card.rotation.set(-0.12, -0.35, 0.04);
  });
  // a graphics card on a display stand, its backplate covered in the brands he has worked with
  fig('creator', 4, 0.19, 0.42, 0.22, g => {
    const card = new THREE.Group(); card.position.set(0, 0.02, 0); card.rotation.y = -0.18; g.add(card);
    const W = 0.34, H = 0.14, D = 0.05;
    add(RB(W, H, D, 0.008), M(0x1a1d25, 0.35, 0.6), 0, H / 2 + 0.012, 0, card);                        // shroud
    add(RB(0.012, H + 0.02, D + 0.006, 0.002), M(0xb9c2d6, 0.3, 0.9), -W / 2 - 0.006, H / 2 + 0.016, 0, card);   // PCIe bracket
    add(new THREE.PlaneGeometry(W - 0.03, 0.006), E(0x7a5bff, 0.7), 0, H + 0.0125, 0.0, card).rotation.x = -Math.PI / 2;   // RGB strip on top
    add(RB(0.09, 0.008, 0.004, 0.001), M(0xd9a441, 0.3, 0.9), -0.05, 0.008, 0, card);               // gold fingers
    [-0.12, 0.12].forEach(x => add(RB(0.03, 0.012, 0.08, 0.004), M(0xe8ecf3, 0.2, 0, { transparent: true, opacity: 0.5 }), x, 0.006, 0, g));   // acrylic feet
    const st = canvasTex(1024, 416), x = st.ctx;
    const paint = imgs => {
      x.fillStyle = '#2b303c'; x.fillRect(0, 0, 1024, 416);
      x.strokeStyle = 'rgba(255,255,255,.06)'; x.lineWidth = 3; for (let i = 0; i < 1024; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i - 120, 416); x.stroke(); }
      BRANDS.forEach((b, i) => {
        const col = i % 6, row = Math.floor(i / 6), cx = 92 + col * 168 + (row % 2) * 30, cy = 64 + row * 98;
        x.save(); x.translate(cx, cy); x.rotate(((i * 37) % 11 - 5) * 0.035);
        x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 10; x.shadowOffsetY = 4;
        x.beginPath(); x.roundRect(-78, -38, 156, 76, 16); x.fill(); x.shadowColor = 'transparent';
        x.fillStyle = b.dark ? '#14161c' : '#fff'; x.beginPath(); x.roundRect(-71, -31, 142, 62, 11); x.fill();
        const im = imgs[b.k];
        if (im && im.naturalWidth) { const s = Math.min(124 / im.naturalWidth, 44 / im.naturalHeight); x.drawImage(im, -im.naturalWidth * s / 2, -im.naturalHeight * s / 2, im.naturalWidth * s, im.naturalHeight * s); }
        else { x.fillStyle = '#14161c'; x.font = '800 22px Archivo, system-ui, sans-serif'; x.textAlign = 'center'; x.fillText(b.n, 0, 8); }
        x.restore();
      });
      st.t.needsUpdate = true;
    };
    const imgs = {}; let left = 0;
    BRANDS.forEach(b => { if (!b.f) return; left++; const im = new Image(); im.onload = im.onerror = () => { if (--left === 0) paint(imgs); }; im.src = b.f; imgs[b.k] = im; });
    paint(imgs);
    add(new THREE.PlaneGeometry(W - 0.012, H - 0.01), new THREE.MeshStandardMaterial({ map: st.t, roughness: 0.55, metalness: 0.2 }), 0, H / 2 + 0.012, D / 2 + 0.0012, card);
  });
  bc.updateMatrixWorld(true);
  shelfFace.position.set(3.4 - 0.16, 0.95, 1.15); shelfFace.rotation.y = -Math.PI / 2;
  L(new THREE.PointLight(0xffe4c4, 1.9, 3, 2)).position.set(2.5, 1.1, 1.15);   // soft light on the shelves
  // reading chair facing the desk
  const ch = new THREE.Group(); ch.position.set(2.75, 0, 1.95); ch.rotation.y = -2.4; scene.add(ch);
  const fabricC = M(0x7a4a2e, 0.85);
  add(RB(0.72, 0.2, 0.7, 0.08), fabricC, 0, 0.33, 0, ch);
  add(RB(0.72, 0.55, 0.16, 0.08), fabricC, 0, 0.66, -0.28, ch);
  [-1, 1].forEach(s => add(RB(0.14, 0.3, 0.66, 0.06), fabricC, s * 0.36, 0.5, 0.0, ch));
  [[-0.3, -0.28], [0.3, -0.28], [-0.3, 0.28], [0.3, 0.28]].forEach(([x, z]) => add(new THREE.CylinderGeometry(0.018, 0.012, 0.24, 8), oak, x, 0.12, z, ch));
  add(RB(0.36, 0.08, 0.3, 0.04), M(0x5b8cff, 0.9), 0.05, 0.47, 0.05, ch).rotation.set(0.2, 0.3, 0);   // cushion
  roomRefs.lounge = ch; roomRefs.loungeHit = add(new THREE.BoxGeometry(0.8, 0.95, 0.8), new THREE.MeshBasicMaterial({ visible: false }), 0, 0.48, 0, ch);
  // side table with a mug and a book
  add(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 28), oak, 3.25, 0.52, 2.55);
  add(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 8), shelfDark, 3.25, 0.26, 2.55);
  add(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 24), shelfDark, 3.25, 0.01, 2.55);
  add(new THREE.CylinderGeometry(0.035, 0.03, 0.08, 16), M(0xe8ecf3, 0.5), 3.2, 0.575, 2.5);
  add(RB(0.16, 0.025, 0.22, 0.004), M(0xf5b95b, 0.7), 3.3, 0.55, 2.62).rotation.y = 0.4;
  // floor lamp: warm, soft light in the corner
  const fl = new THREE.Group(); fl.position.set(3.25, 0, 0.35); scene.add(fl);
  add(new THREE.CylinderGeometry(0.15, 0.17, 0.03, 24), shelfDark, 0, 0.015, 0, fl);
  add(new THREE.CylinderGeometry(0.012, 0.012, 1.5, 10), M(0x9aa6c2, 0.3, 0.8), 0, 0.77, 0, fl);
  add(new THREE.CylinderGeometry(0.16, 0.22, 0.28, 28, 1, true), M(0x9a8a72, 0.95, 0, { emissive: 0xffb860, emissiveIntensity: 0.05 }), 0, 1.58, 0, fl);
  add(new THREE.CylinderGeometry(0.158, 0.218, 0.278, 28, 1, true), M(0x4a3f33, 1, 0, { side: THREE.BackSide }), 0, 1.58, 0, fl);
  L(new THREE.PointLight(0xffb45a, 0.9, 3.2, 2)).position.set(3.25, 1.2, 0.35);
  // framed prints on the right wall
  [[0.35, 2.0, 0.5, 0.65, '#1d3a8a', '#f5b95b'], [0.95, 2.1, 0.38, 0.5, '#9c3b3b', '#e8ecf3'], [0.95, 1.55, 0.38, 0.38, '#2f6a43', '#c9a66b']].forEach(([z, y, w, h, a, b], i) => {
    const c = canvasTex(256, 320), x = c.ctx;
    x.fillStyle = '#f2efe8'; x.fillRect(0, 0, 256, 320);
    x.fillStyle = a; if (i === 0) { x.beginPath(); x.arc(128, 150, 80, 0, 7); x.fill(); x.fillStyle = b; x.fillRect(48, 210, 160, 50); }
    else if (i === 1) { for (let k = 0; k < 5; k++) { x.fillStyle = k % 2 ? a : b; x.fillRect(40 + k * 36, 60 + k * 30, 120, 22); } }
    else { x.beginPath(); x.moveTo(40, 260); x.lineTo(128, 70); x.lineTo(216, 260); x.fill(); x.fillStyle = b; x.beginPath(); x.arc(180, 90, 26, 0, 7); x.fill(); }
    c.t.needsUpdate = true;
    const f = new THREE.Group(); f.position.set(3.58, y, z); f.rotation.y = -Math.PI / 2; scene.add(f);
    add(RB(w + 0.04, h + 0.04, 0.025, 0.004), M(0x14161c, 0.5, 0.3), 0, 0, -0.008, f);
    add(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: c.t, roughness: 0.9 }), 0, 0, 0.006, f);
  });
}

// ---------- lights ----------
L(new THREE.HemisphereLight(0xa4abcf, 0x2a2018, 1.6));
L(new THREE.AmbientLight(0x3a4670, 0.55));
L(new THREE.PointLight(0xffe2bf, 5, 9, 1.6)).position.set(0.2, 3.2, 2.2);   // soft room fill from above
RectAreaLightUniformsLib.init();
{ // one wide light for the glow of all three screens (cheaper than one per screen)
  const m = monitors[1], ral = new THREE.RectAreaLight(0x8fb0ff, 2.4, SW * 3, SH);
  const wp = new THREE.Vector3(), n = new THREE.Vector3(0, 0, 1);
  m.screen.getWorldPosition(wp); n.applyQuaternion(m.group.quaternion);
  ral.position.copy(wp).addScaledVector(n, 0.05); ral.lookAt(wp.clone().add(n));
  L(ral);
}
{ // softbox key: big, soft, slightly warm
  const key = new THREE.RectAreaLight(0xffe6c4, 10, 0.62, 0.62);
  diff.getWorldPosition(key.position); key.lookAt(0.15, 1.05, 0.6); L(key);
}
const warm = L(new THREE.DirectionalLight(0xffc27a, 1.5)); warm.position.set(3.2, 2.6, 2.4); warm.target.position.set(0, 0.9, 0); scene.add(warm.target);
L(new THREE.PointLight(0xffb85c, 4, 5, 2)).position.set(0.5, 2.5, 2.1);
L(new THREE.PointLight(0x3b6bff, 1.5, 3.6, 2)).position.set(0, 1.2, -0.7);
L(new THREE.PointLight(0x6b4bff, 2.5, 3, 2)).position.set(-0.1, 2.3, -0.55);
const rim = L(new THREE.SpotLight(0xa9c5ff, 20, 9, 0.5, 0.7, 2));
rim.position.set(-0.8, 3.4, 3.4); rim.target.position.set(0.3, 1.15, 1.0); scene.add(rim.target);

// ---------- screen drawings ----------
const BLUE = '#3B6BFF', ICE = '#9CC0FF', INK = '#EEF2FA', MUTE = '#7E8AA8';
const MONO = '"JetBrains Mono", ui-monospace, Menlo, monospace', SANS = 'Archivo, system-ui, sans-serif';
const CODE = [
  [['#c792ea', 'const '], [INK, 'eyad'], [MUTE, ' = {']],
  [[INK, '  role'], [MUTE, ': ['], ['#c3e88d', "'editor'"], [MUTE, ', '], ['#c3e88d', "'creator'"], [MUTE, ', '], ['#c3e88d', "'developer'"], [MUTE, '],']],
  [[INK, '  stack'], [MUTE, ': ['], ['#c3e88d', "'JavaScript'"], [MUTE, ', '], ['#c3e88d', "'Python'"], [MUTE, ', '], ['#c3e88d', "'Three.js'"], [MUTE, '],']],
  [[INK, '  yearsEditing'], [MUTE, ': '], ['#f78c6c', '9'], [MUTE, ',']],
  [[MUTE, '};']],
  [],
  [['#c792ea', 'function '], ['#82aaff', 'cut'], [MUTE, '('], [INK, 'footage'], [MUTE, ') {']],
  [['#c792ea', '  return '], [INK, 'footage']],
  [[MUTE, '    .'], ['#82aaff', 'trim'], [MUTE, '('], [INK, 'deadAir'], [MUTE, ')']],
  [[MUTE, '    .'], ['#82aaff', 'syncTo'], [MUTE, '('], [INK, 'beat'], [MUTE, ')']],
  [[MUTE, '    .'], ['#82aaff', 'grade'], [MUTE, '('], ['#c3e88d', "'navy-night'"], [MUTE, ')']],
  [[MUTE, '    .'], ['#82aaff', 'export'], [MUTE, '({ '], [INK, 'ratio'], [MUTE, ': '], ['#c3e88d', "'9:16'"], [MUTE, ' });']],
  [[MUTE, '}']],
  [],
  [['#82aaff', 'ship'], [MUTE, '('], ['#82aaff', 'cut'], [MUTE, '('], [INK, 'rawFootage'], [MUTE, '));']]
];
const CODE_LEN = CODE.reduce((n, l) => n + l.reduce((a, [, s]) => a + s.length, 0) + 1, 0);

function drawCode(x, t) {
  x.fillStyle = '#0b0f17'; x.fillRect(0, 0, 1024, 576);
  x.fillStyle = '#11161f'; x.fillRect(0, 0, 1024, 34); x.fillRect(0, 34, 190, 542);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(20 + i * 20, 17, 6, 0, 7); x.fill(); });
  x.font = `500 15px ${MONO}`; x.fillStyle = INK; x.fillText('eyad.js', 230, 22); x.fillStyle = MUTE; x.fillText('room.js', 330, 22);
  x.fillStyle = BLUE; x.fillRect(214, 31, 90, 3);
  ['PORTFOLIO', '  index.html', '  room.js', '  eyad.js', '  videos/', '  README.md'].forEach((s, i) => { x.fillStyle = i === 3 ? INK : MUTE; x.fillText(s, 16, 66 + i * 26); });
  const typed = Math.floor((t * 22) % (CODE_LEN + 60));
  let left = typed, cy = 72, cx = 0, caretX = 0, caretY = 0;
  x.font = `500 19px ${MONO}`;
  CODE.forEach((line, li) => {
    x.fillStyle = '#3a4560'; x.fillText(String(li + 1).padStart(2, ' '), 204, cy);
    cx = 250;
    line.forEach(([col, s]) => {
      if (left <= 0) return;
      const part = s.slice(0, left); left -= part.length;
      x.fillStyle = col; x.fillText(part, cx, cy); cx += x.measureText(part).width;
    });
    if (left > 0) { left -= 1; caretX = cx; caretY = cy; } else if (caretY === 0) { caretX = cx; caretY = cy; }
    cy += 29;
  });
  if (Math.floor(t * 2) % 2 === 0) { x.fillStyle = ICE; x.fillRect(caretX + 2, caretY - 17, 10, 22); }
  x.fillStyle = BLUE; x.fillRect(0, 548, 1024, 28);
  x.fillStyle = '#fff'; x.font = `500 14px ${MONO}`; x.fillText('main  ✓ 0 problems   JavaScript   UTF-8', 16, 567);
}

function drawEdit(x, t) {
  x.fillStyle = '#16181f'; x.fillRect(0, 0, 1024, 576);
  x.fillStyle = '#1e2129'; x.fillRect(8, 8, 250, 300); x.fillRect(266, 8, 750, 300); x.fillRect(8, 316, 1008, 252);
  x.font = `500 13px ${MONO}`; x.fillStyle = MUTE;
  x.fillText('Effect Controls', 20, 30); x.fillText('Program: Reel_14', 280, 30);
  ['Motion', '  Position  960  540', '  Scale  108.0', 'Opacity  100 %', 'Lumetri Color', '  Temp  -12', '  Contrast  +18'].forEach((s, i) => { x.fillStyle = i % 4 === 0 ? INK : MUTE; x.fillText(s, 20, 62 + i * 24); });
  // program monitor: an animated frame
  const fx = 300, fy = 44, fw = 682, fh = 240, p = (t * 0.12) % 1;
  const g = x.createLinearGradient(0, fy, 0, fy + fh); g.addColorStop(0, '#0e1f52'); g.addColorStop(0.6, '#3b6bff'); g.addColorStop(0.61, '#0b1224'); g.addColorStop(1, '#05070d');
  x.fillStyle = g; x.fillRect(fx, fy, fw, fh);
  x.fillStyle = '#eef2fa'; x.beginPath(); x.arc(fx + 120 + p * 420, fy + 120 - Math.sin(p * Math.PI) * 50, 26, 0, 7); x.fill();
  x.fillStyle = '#05070d'; x.beginPath(); x.ellipse(fx + fw / 2, fy + fh - 30, 40, 70, 0, Math.PI, 0); x.fill();
  if ((t * 1.4) % 3 < 2) { x.fillStyle = '#fff'; x.font = `800 30px ${SANS}`; x.textAlign = 'center'; x.fillText('CUT FOR RETENTION', fx + fw / 2, fy + 60); x.textAlign = 'left'; }
  const tc = (sec) => { const f = Math.floor(sec * 25) % 25, s = Math.floor(sec); return `00:00:${String(s % 60).padStart(2, '0')}:${String(f).padStart(2, '0')}`; };
  x.fillStyle = ICE; x.font = `500 14px ${MONO}`; x.fillText(tc(p * 30), 300, 300);
  // timeline
  const tx = 90, tw = 910;
  ['V3', 'V2', 'V1', 'A1', 'A2'].forEach((n, i) => { x.fillStyle = MUTE; x.fillText(n, 24, 372 + i * 40); x.fillStyle = '#191c24'; x.fillRect(tx, 352 + i * 40, tw, 32); });
  const clips = [[0, 0.1, 0.3, '#5b8cff', 'Titles'], [0, 0.55, 0.25, '#5b8cff', 'Captions'], [1, 0.02, 0.4, '#7b5bff', 'B-roll'], [1, 0.5, 0.35, '#7b5bff', 'Overlay'],
    [2, 0, 0.34, '#2f5bea', 'A-cam'], [2, 0.35, 0.3, '#2f5bea', 'A-cam'], [2, 0.66, 0.33, '#2f5bea', 'B-cam'], [3, 0, 0.98, '#1f8f6a', 'VO'], [4, 0.05, 0.9, '#147a8a', 'Music']];
  clips.forEach(([tr, s, l, c, n]) => {
    const y = 354 + tr * 40, X = tx + s * tw, W = l * tw - 4;
    x.fillStyle = c; x.globalAlpha = 0.85; x.fillRect(X, y, W, 28); x.globalAlpha = 1;
    if (tr >= 3) { x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.2; x.beginPath(); for (let k = 0; k < W; k += 4) { const a = 4 + Math.abs(Math.sin(k * 0.13 + tr) * Math.sin(k * 0.031)) * 10; x.moveTo(X + k, y + 14 - a); x.lineTo(X + k, y + 14 + a); } x.stroke(); }
    else { x.fillStyle = '#fff'; x.font = `600 13px ${SANS}`; x.fillText(n, X + 8, y + 19); }
  });
  const ph = tx + p * tw;
  x.fillStyle = '#ff4a3d'; x.fillRect(ph, 336, 2, 222); x.beginPath(); x.moveTo(ph - 7, 330); x.lineTo(ph + 9, 330); x.lineTo(ph + 1, 340); x.fill();
}

function drawContent(x, t) {
  x.fillStyle = '#0f131d'; x.fillRect(0, 0, 1024, 576);
  // left: the shoot plan doc
  x.fillStyle = '#aeb7cb'; x.fillRect(16, 16, 480, 544);
  x.fillStyle = '#0e1f52'; x.font = `800 26px ${SANS}`; x.fillText('Shoot plan · Reel 14', 44, 66);
  x.fillStyle = '#5a6684'; x.font = `500 14px ${MONO}`; x.fillText('Thu · Studio B · 9:16', 44, 92);
  const items = ['Hook: a question in the first second', 'B-roll: product close-ups x6', 'Captions in brand colors', 'Talking head, 2 angles', 'Post Thursday 7 pm'];
  const done = Math.floor(t * 0.8) % (items.length + 2);
  items.forEach((s, i) => {
    const y = 140 + i * 56, ok = i < done;
    x.strokeStyle = ok ? BLUE : '#9aa6c2'; x.lineWidth = 2.5; x.strokeRect(44, y - 18, 22, 22);
    if (ok) { x.fillStyle = BLUE; x.fillRect(44, y - 18, 22, 22); x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(49, y - 7); x.lineTo(54, y - 2); x.lineTo(62, y - 13); x.stroke(); }
    x.fillStyle = ok ? '#8a94ad' : '#1a2238'; x.font = `500 18px ${SANS}`; x.fillText(s, 80, y);
    if (ok) { x.fillStyle = '#8a94ad'; x.fillRect(80, y - 6, x.measureText(s).width, 2); }
  });
  [0.9, 0.7, 0.8].forEach((w, i) => { x.fillStyle = '#d6dcea'; x.fillRect(44, 440 + i * 26, 420 * w, 10); });
  // right top: moodboard
  x.fillStyle = MUTE; x.font = `500 13px ${MONO}`; x.fillText('MOODBOARD', 516, 36);
  const tiles = [['#0e1f52', '#3b6bff'], ['#05070d', '#1d3a8a'], ['#9cc0ff', '#3b6bff'], ['#14286b', '#7b5bff'], ['#3b6bff', '#05070d'], ['#c3d5ff', '#5b8cff']];
  tiles.forEach(([a, b], i) => {
    const X = 516 + (i % 3) * 164, Y = 48 + Math.floor(i / 3) * 104, g = x.createLinearGradient(X, Y, X + 154, Y + 94);
    g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(X, Y, 154, 94);
  });
  // right bottom: lighting planner (top view)
  x.fillStyle = '#141a27'; x.fillRect(516, 268, 492, 292);
  x.fillStyle = MUTE; x.fillText('LIGHTING · TOP VIEW', 530, 290);
  const cx = 762, cy = 430;
  const beam = (ang, col, label) => {
    const lx = cx + Math.cos(ang) * 130, ly = cy + Math.sin(ang) * 100;
    const g = x.createRadialGradient(lx, ly, 4, lx, ly, 150); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.beginPath(); x.moveTo(lx, ly); x.arc(lx, ly, 150, ang + Math.PI - 0.35, ang + Math.PI + 0.35); x.closePath(); x.fill();
    x.fillStyle = '#fff'; x.fillRect(lx - 9, ly - 9, 18, 18); x.fillStyle = ICE; x.font = `600 12px ${MONO}`; x.fillText(label, lx - 30, ly - 16);
  };
  beam(-2.3 + Math.sin(t * 0.8) * 0.15, 'rgba(255,236,200,.55)', 'KEY 5600K');
  beam(-0.6, 'rgba(120,160,255,.35)', 'FILL -2');
  beam(1.7, 'rgba(59,107,255,.45)', 'RIM');
  x.fillStyle = INK; x.beginPath(); x.arc(cx, cy, 16, 0, 7); x.fill();
  x.fillStyle = '#05070d'; x.fillRect(cx - 14, cy + 70, 28, 20); x.fillStyle = INK; x.font = `600 12px ${MONO}`; x.fillText('CAM', cx - 13, cy + 106);
}

function drawMac(x) {
  const g = x.createLinearGradient(0, 0, 640, 420); g.addColorStop(0, '#0e1f52'); g.addColorStop(1, '#05070d');
  x.fillStyle = g; x.fillRect(0, 0, 640, 420);
  x.fillStyle = BLUE; x.beginPath(); x.arc(90, 100, 46, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.font = `800 30px ${SANS}`; x.textAlign = 'center'; x.fillText('EZ', 90, 111); x.textAlign = 'left';
  x.font = `800 40px ${SANS}`; x.fillText('About me', 160, 96);
  x.fillStyle = ICE; x.font = `500 18px ${MONO}`; x.fillText('editor · creator · developer', 160, 128);
  [0.92, 0.84, 0.88, 0.6].forEach((w, i) => { x.fillStyle = 'rgba(238,242,250,.25)'; x.fillRect(44, 200 + i * 34, 552 * w, 12); });
  macTex.t.needsUpdate = true;
}
drawMac(macTex.ctx);

// ---------- overlays: screen labels, hotspots, webcam bubble ----------
const D = id => 'https://drive.google.com/thumbnail?id=' + id + '&sz=w480';
const Y = id => 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
const PREVIEW = {
  video: [[Y('3DURrMkrxdk'), 'Talking head · YouTube'], [Y('PL2d3gnPwEI'), 'Tech documentation'], [Y('gIn8PYj4L6w'), 'Tech talking head'], [D('1ebDxPiqbXCdQWWzbdiMGI9YCEofTvwGq'), 'AI-generated video']],
  content: [[D('1TI__e-8tA-OmDWD7vgpf8R2NyQS9bxdB'), 'Reel 01 · Motion'], [D('1gE86Q5CEt0puxgG4oewFyyZI_VONIAVP'), 'Reel 06 · Storytelling'], [D('1yFb71c-DGww7sAquHbSSUf3NPZ98tidD'), 'Reel 08 · Coverage'], [D('1qnFBX9TMX9JWzM0_Y9Ds6AENim9G3Vm5'), 'Reel 02 · Testimonials']],
  dev: [[null, 'FilterMe · MATLAB image filters'], [null, 'This room · Three.js'], [null, 'Three-mode portfolio · JS']]
};
const tags = monitors.map(m => {
  const b = document.createElement('button');
  b.className = 'rtag'; b.type = 'button';
  b.innerHTML = '<small>' + m.num + '</small><span class="lbl">' + m.label + '</span><span class="go">Enter →</span>';
  b.setAttribute('aria-label', 'Enter the ' + m.label + ' portfolio');
  b.addEventListener('click', () => enter(m.mode));
  b.addEventListener('pointerenter', () => setHover({ kind: 'screen', mode: m.mode }));
  b.addEventListener('pointerleave', () => setHover(null));
  tagsEl.appendChild(b); m.tag = b;
  return b;
});
const HOT = {
  about: { label: 'About me', obj: macScreen, title: 'About me', body: '<p>I’m Eyad, an engineering student who has edited video for nine years and made social content for six. I cut in Premiere Pro and After Effects, plan and shoot content, and write code for the web.</p><p>Everything in this room is something I actually use.</p>' },
  shoot: { label: 'Let’s shoot', obj: camBody, title: 'Let’s make something', body: '<p>Have footage to cut or a shoot to plan?</p><div class="rp-links"><a href="mailto:eyadzeinbuisness@gmail.com">eyadzeinbuisness@gmail.com</a><a href="https://wa.me/201205162798" target="_blank" rel="noopener">WhatsApp ↗</a><a href="https://www.instagram.com/eyadzein32/" target="_blank" rel="noopener">Instagram ↗</a></div>' }
};
HOT.kit = { label: 'My toolkit', obj: null };
HOT.cv = { label: 'My CV', obj: cvPaper };
HOT.music = { label: 'Play music', obj: pHit, open: () => window.roomMusic && window.roomMusic.toggle() };
HOT.journal = { label: 'My journal', obj: deskNoteHit, open: () => window.openJournal && window.openJournal() };
// ---------- Eyad moves between his seats: the desk chair, the reading chair and the bean bag (with the guitar) ----------
const chairHit = add(new THREE.BoxGeometry(0.62, 0.5, 0.62), new THREE.MeshBasicMaterial({ visible: false }), 0, 0.72, 0.05, seat);
chairHit.userData = { kind: 'hot', id: 'desk' };
roomRefs.bagHit.userData = { kind: 'hot', id: 'guitar' };
roomRefs.loungeHit.userData = { kind: 'hot', id: 'lounge' };
HOT.guitar = { label: 'Play guitar', obj: roomRefs.bagHit, open: () => { window.roomMusic && window.roomMusic.prime(); goSit('bag'); } };
HOT.lounge = { label: 'Take a break', obj: roomRefs.loungeHit, open: () => goSit('lounge') };
HOT.desk = { label: 'Back to the desk', obj: chairHit, open: () => goSit('desk') };
const SEAT_YAW = -0.16;
const deskBtn = document.createElement('button');
deskBtn.type = 'button'; deskBtn.className = 'room-reset room-desk'; deskBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Back to the desk';
deskBtn.addEventListener('click', () => goSit('desk'));
section.appendChild(deskBtn);
{ const st = document.createElement('style'); st.textContent = '.room-desk{bottom:74px}@media (max-width:700px){.room-desk{bottom:136px}}'; document.head.appendChild(st); }
let chairSpin = 0, chairSpinT = null;
const NODE = { dR: [0.75, 1.0], dL: [-0.45, 1.0], back: [0.16, 1.58], lMid: [2.0, 0.98], lA: [2.27, 1.42], bMid: [-1.45, 0.86], bA: [-2.05, 0.8] };
const ROUTE = {
  'desk>lounge': ['dR', 'lMid', 'lA'], 'desk>bag': ['dL', 'bMid', 'bA'],
  'lounge>desk': ['lA', 'lMid', 'dR'], 'bag>desk': ['bA', 'bMid', 'dL'],
  'lounge>bag': ['lA', 'lMid', 'dR', 'back', 'dL', 'bMid', 'bA'], 'bag>lounge': ['bA', 'bMid', 'dL', 'back', 'dR', 'lMid', 'lA'],
};
const seatRoot = (spot) => spot === 'desk' ? { x: seat.position.x, z: seat.position.z, yaw: seat.rotation.y }
  : spot === 'lounge' ? { x: roomRefs.lounge.position.x, z: roomRefs.lounge.position.z, yaw: roomRefs.lounge.rotation.y + Math.PI }
  : { x: -2.05, z: 1.17, yaw: 0 };
const heading = (dx, dz) => Math.atan2(-dx, -dz);
const angLerp = (a, b, t) => { let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * t; };
const smooth = k => k * k * (3 - 2 * k);
const rig = { spot: 'desk', q: [], step: null, x: 0, z: 0, yaw: 0, ph: 0, pending: null, guitar: 0, hs: 1 };
// where the headset rests on the desk while he's away
const HS_DESK = new THREE.Matrix4().compose(V(0.4, 0.812, -0.02), new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0.5, 'YXZ')), V(1, 1, 1));
const _hp = [new THREE.Vector3(), new THREE.Quaternion(), new THREE.Vector3()], _hd = [new THREE.Vector3(), new THREE.Quaternion(), new THREE.Vector3()];
HS_DESK.decompose(..._hd);
{ const r = seatRoot('desk'); rig.x = r.x; rig.z = r.z; rig.yaw = r.yaw; }
// the guitar: where it rests on its stand, and where it sits in his lap
const gRest = { p: new THREE.Vector3(), q: new THREE.Quaternion() };
roomRefs.gtr.updateMatrixWorld(true); gRest.p.copy(roomRefs.gtr.position); gRest.q.copy(roomRefs.gtr.quaternion);
const gLap = new THREE.Matrix4();
{ const n = V(-1, 0.42, -0.12).normalize(), f = V(0.08, 0.18, -1); f.addScaledVector(n, -f.dot(n)).normalize(); const x = new THREE.Vector3().crossVectors(n, f);
  gLap.makeBasis(x, n, f); const c = V(0, 0.42, 0).applyMatrix4(gLap); gLap.setPosition(V(0.04, 0.77, -0.3).sub(c)); }
const GX = new THREE.Vector3().setFromMatrixColumn(gLap, 0);   // across the strings (strumming direction)
const onGuitar = (a, b, c) => V(a, b, c).applyMatrix4(gLap);
const _gp = new THREE.Vector3(), _gq = new THREE.Quaternion(), _gs = new THREE.Vector3();
function seatPose(spot, out) {
  if (spot === 'lounge') return mixPose(out, POSE.lounge, POSE.lounge, 0);
  if (spot === 'bag') {
    // hands placed from the guitar itself: strumming hand in front of the soundhole with the forearm over the body, the other hand under the neck
    mixPose(out, POSE.bag, POSE.bag, 0);
    out.w[1].copy(onGuitar(0.02, 0.45, 0.1)); out.e[1].copy(onGuitar(-0.26, 0.26, -0.02));
    out.w[0].copy(onGuitar(0.045, 0.98, -0.035)); out.e[0].copy(out.s[0]).lerp(out.w[0], 0.5).add(V(-0.07, -0.15, 0.05));
    return out;
  }
  mixPose(out, POSE.desk, POSE.desk, 0);
  const k = THREE.MathUtils.clamp((Math.abs(chairSpin) - 0.25) / 0.4, 0, 1);   // turned away from the keyboard: hands go to the armrests
  if (k > 0) ['s', 'e', 'w'].forEach(j => out[j].forEach((v, i) => v.lerp(POSE.deskRelax[j][i], smooth(k))));
  return out;
}
const tmpPose = copyPose(POSE.stand), tmpPose2 = copyPose(POSE.stand);
function setCamFocus(f) {
  if (view || inside) { camFocus = f; return; }
  camFocus = f; Object.assign(orbT, ORB0); Object.assign(orb, ORB0);
  flyTo(homePose(), f ? 1500 : 1200);
}
function syncHotspots() {
  deskBtn.classList.toggle('on', rig.spot !== 'desk');
  HOT.desk.el.style.display = rig.spot === 'desk' && !rig.step ? 'none' : '';
  HOT.guitar.el.style.display = rig.spot === 'bag' && !rig.step ? 'none' : '';
  HOT.lounge.el.style.display = rig.spot === 'lounge' && !rig.step ? 'none' : '';
}
if (/[?&]debug\b/.test(location.search)) window.__rig = { rig, goSit, setOrb: o => Object.assign(orbT, o), focus: k => setCamFocus(k ? FOCUS[k] : null) };
function goSit(to) {
  if (rig.step || rig.q.length) { rig.pending = to; return; }
  if (to === rig.spot) return;
  const from = rig.spot, pts = ROUTE[from + '>' + to].map(k => NODE[k]);
  const q = [];
  if (from === 'bag') q.push({ type: 'guitar', dur: 0.7, on: 0 });
  if (from === 'desk') q.push({ type: 'hs', dur: 1.3, off: 1 });
  q.push({ type: 'up', dur: 0.85, to: pts[0], next: pts[1] });
  for (let i = 1; i < pts.length; i++) q.push({ type: 'walk', a: pts[i - 1], b: pts[i] });
  q.push({ type: 'turn', dur: 0.45, spot: to });
  q.push({ type: 'down', dur: 0.95, spot: to });
  if (to === 'bag') q.push({ type: 'guitar', dur: 0.8, on: 1 });
  if (to === 'desk') q.push({ type: 'hs', dur: 1.3, off: 0 });
  rig.q = q; rig.spot = to; rig.leaving = from;
  if (camFocus) setCamFocus(null);   // pull back to the whole room so you can watch him walk
  syncHotspots();
}
function nextStep() {
  const s = rig.q.shift(); rig.step = s || null;
  if (!s) { syncHotspots(); if (!rig.pending && FOCUS[rig.spot]) setCamFocus(FOCUS[rig.spot]); if (rig.pending) { const p = rig.pending; rig.pending = null; goSit(p); } return; }
  s.t = 0; s.from = copyPose(curPose); s.x0 = rig.x; s.z0 = rig.z; s.yaw0 = rig.yaw;
  if (s.type === 'walk') { s.len = Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]); s.dur = s.len / 0.95; }
  if (s.type === 'up') s.sp = rig.leaving;
  if (s.type === 'turn' && s.spot === 'desk') s.spin0 = chairSpin;
  if (s.type === 'guitar') { const m = window.roomMusic; if (m) s.on ? m.guitar(true) : m.guitar(false); }
}
function updateRig(t, dt) {
  // the chair: dragged by hand, or turned back to the desk when he sits down
  seat.rotation.y = SEAT_YAW + chairSpin;
  if (!rig.step && rig.q.length) nextStep();
  const s = rig.step;
  if (s) {
    s.t += dt; const k = Math.min(1, s.t / s.dur), e = smooth(k);
    if (s.type === 'hs') {
      // hands up to the ears, carry the headset to the desk (or back), hands down again
      seatPose('desk', curPose);
      const kk = s.off ? k : 1 - k, sideX = [-1, 1];
      body.updateMatrixWorld(true);
      const deskL = body.worldToLocal(_hd[0].clone());
      [0, 1].forEach(i => {
        const ear = curPose.h.clone().add(V(sideX[i] * 0.12, -0.02, 0.02)), at = deskL.clone().add(V(sideX[i] * 0.1, 0.02, 0)), w0 = curPose.w[i].clone();
        let w;
        if (kk < 0.35) w = w0.lerp(ear, smooth(kk / 0.35));
        else if (kk < 0.8) w = ear.lerp(at, smooth((kk - 0.35) / 0.45));
        else w = at.lerp(w0, smooth((kk - 0.8) / 0.2));
        curPose.w[i].copy(w);
        curPose.e[i].copy(curPose.s[i]).lerp(w, 0.5).add(V(sideX[i] * 0.1, -0.1, 0.06));
      });
      rig.hs = kk < 0.35 ? 1 : kk < 0.8 ? 1 - smooth((kk - 0.35) / 0.45) : 0;
    } else if (s.type === 'guitar') { rig.guitar = s.on ? e : 1 - e; seatPose(rig.spot === 'bag' && s.on ? 'bag' : (rig.leaving || 'bag'), curPose); }
    else if (s.type === 'up') {
      rig.x = THREE.MathUtils.lerp(s.x0, s.to[0], e); rig.z = THREE.MathUtils.lerp(s.z0, s.to[1], e);
      rig.yaw = angLerp(s.yaw0, heading(s.next[0] - s.to[0], s.next[1] - s.to[1]), smooth(Math.max(0, k * 1.6 - 0.6)));
      mixPose(curPose, s.from, POSE.stand, e);
    } else if (s.type === 'walk') {
      rig.x = THREE.MathUtils.lerp(s.a[0], s.b[0], k); rig.z = THREE.MathUtils.lerp(s.a[1], s.b[1], k);
      rig.yaw = angLerp(rig.yaw, heading(s.b[0] - s.a[0], s.b[1] - s.a[1]), 1 - Math.pow(0.0005, dt));
      rig.ph += dt * 0.95 / 0.55 * Math.PI;
      walkPose(tmpPose, rig.ph); const blend = Math.min(1, s.t / 0.25); mixPose(curPose, s.from, tmpPose, blend);
    } else if (s.type === 'turn') {
      const r = seatRoot(s.spot);
      if (s.spin0 !== undefined) { chairSpin = s.spin0 * (1 - e); seat.rotation.y = SEAT_YAW + chairSpin; }
      rig.yaw = angLerp(s.yaw0, seatRoot(s.spot).yaw, e);
      mixPose(curPose, s.from, POSE.stand, Math.min(1, k * 3));
      void r;
    } else if (s.type === 'down') {
      const r = seatRoot(s.spot);
      rig.x = THREE.MathUtils.lerp(s.x0, r.x, e); rig.z = THREE.MathUtils.lerp(s.z0, r.z, e); rig.yaw = angLerp(s.yaw0, r.yaw, e);
      mixPose(curPose, s.from, seatPose(s.spot, tmpPose2), e);
    }
    if (k >= 1) nextStep();
  } else {
    if (rig.spot === 'desk') { const r = seatRoot('desk'); rig.x = r.x; rig.z = r.z; rig.yaw = r.yaw; }
    seatPose(rig.spot, curPose);
  }
  // playing: the strumming hand follows the beat
  const beat = rig.guitar > 0.5 && window.roomMusic ? window.roomMusic.guitarBeat() : -1;
  if (rig.spot === 'bag' && !rig.step && beat >= 0) { const f = beat % 1, d = 0.055 * (Math.floor(beat) % 2 ? 1 - f : f) - 0.027; curPose.w[1].addScaledVector(GX, d); curPose.e[1].addScaledVector(GX, d * 0.25); }
  body.position.set(rig.x, 0, rig.z); body.rotation.y = rig.yaw;
  applyPose(curPose);
  // the headset: on his head, on the desk, or on its way between them
  if (rig.hs > 0) { body.updateMatrixWorld(true); head.matrixWorld.decompose(..._hp); }
  if (rig.hs >= 1) headset.matrix.copy(head.matrixWorld);
  else if (rig.hs <= 0) headset.matrix.copy(HS_DESK);
  else { _hp[0].lerp(_hd[0], 1 - rig.hs); _hp[1].slerp(_hd[1], 1 - rig.hs); headset.matrix.compose(_hp[0], _hp[1], _hd[2]); }
  headset.matrixWorldNeedsUpdate = true;
  // the guitar travels between its stand and his lap
  const g = roomRefs.gtr;
  if (rig.guitar > 0) {
    body.updateMatrix(); _m.multiplyMatrices(body.matrix, gLap); _m.decompose(_gp, _gq, _gs);
    g.position.lerpVectors(gRest.p, _gp, rig.guitar); g.quaternion.slerpQuaternions(gRest.q, _gq, rig.guitar);
  } else if (!g.position.equals(gRest.p)) { g.position.copy(gRest.p); g.quaternion.copy(gRest.q); }
  // where he looks
  const atDesk = rig.spot === 'desk' && !rig.step;
  const look = atDesk && Math.abs(chairSpin) < 0.3 && hover && hover.kind === 'screen' ? { dev: 0.45, video: 0, content: -0.45 }[hover.mode]
    : rig.step ? 0 : rig.spot === 'lounge' ? Math.sin(t * 0.25) * 0.4 : Math.sin(t * 0.3) * 0.08;
  head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, look, 1 - Math.pow(0.94, dt * 60));
  head.rotation.x = (rig.spot === 'bag' && !rig.step ? 0.32 : 0) + Math.sin(t * 1.1) * 0.015;
}
// ---------- the shelf: things Eyad loves, each figure tells a story ----------
const FIG = {
  aura: { label: 'AuraCode', theme: 'aura', wide: 1, title: 'AuraCode', body: "<div class=\"ac\"><svg class=\"ac-lock\" aria-label=\"auracode\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 625 128\" width=\"625\" height=\"128\"><g transform=\"scale(1.0667)\"><path d=\"M95.17 54.10 A38.00 38.00 0 1 1 65.90 24.83\" fill=\"none\" stroke=\"#C6F25B\" stroke-width=\"15.00\" stroke-linecap=\"butt\"></path><rect x=\"73.62\" y=\"23.88\" width=\"22.50\" height=\"22.50\" rx=\"2.70\" fill=\"#C6F25B\"></rect></g><g transform=\"translate(162,0)\"><path d=\"M18.1 101.4Q13.9 101.4 10.4 99.80000000000001Q6.9 98.2 4.8500000000000005 94.95Q2.8000000000000003 91.7 2.8000000000000003 86.7Q2.8000000000000003 82.0 4.6000000000000005 79.0Q6.4 76.0 9.7 74.2Q13.0 72.4 17.35 71.35Q21.700000000000003 70.3 26.700000000000003 69.5Q30.6 68.8 32.8 68.25Q35.0 67.69999999999999 36.0 66.8Q37.0 65.9 37.0 64.19999999999999Q37.0 61.5 35.05 59.849999999999994Q33.1 58.199999999999996 29.3 58.199999999999996Q26.8 58.199999999999996 24.5 59.099999999999994Q22.200000000000003 60.0 20.700000000000003 62.0Q19.200000000000003 64.0 18.8 67.1L4.5 64.19999999999999Q5.2 59.099999999999994 7.450000000000001 55.599999999999994Q9.700000000000001 52.099999999999994 13.150000000000002 49.89999999999999Q16.6 47.699999999999996 20.85 46.75Q25.1 45.8 29.8 45.8Q37.7 45.8 42.800000000000004 48.5Q47.900000000000006 51.199999999999996 50.35000000000001 56.65Q52.800000000000004 62.1 52.800000000000004 70.3V79.0Q52.800000000000004 82.4 52.900000000000006 85.95Q53.0 89.5 53.1 93.0Q53.2 96.5 53.5 100.0H39.400000000000006Q39.1 97.1 38.900000000000006 93.69999999999999Q38.7 90.3 38.6 86.6H37.2Q36.2 90.7 33.6 94.1Q31.0 97.5 27.05 99.45Q23.1 101.4 18.1 101.4ZM25.200000000000003 89.8Q26.900000000000002 89.8 28.800000000000004 89.15Q30.700000000000003 88.5 32.45 87.2Q34.2 85.9 35.45 83.85Q36.7 81.8 37.2 79.0L37.0 73.4L39.400000000000006 73.5Q38.0 74.8 35.900000000000006 75.5Q33.800000000000004 76.2 31.450000000000003 76.65Q29.1 77.1 26.8 77.55Q24.5 78.0 22.65 78.7Q20.8 79.4 19.700000000000003 80.65Q18.6 81.9 18.6 84.0Q18.6 86.7 20.450000000000003 88.25Q22.3 89.8 25.200000000000003 89.8ZM76.30000000000001 101.4Q67.30000000000001 101.4 62.80000000000001 95.2Q58.300000000000004 89.0 58.300000000000004 76.3V47.199999999999996H74.5V74.9Q74.5 81.7 76.45 84.75Q78.4 87.8 82.30000000000001 87.8Q84.80000000000001 87.8 86.70000000000002 86.55Q88.60000000000001 85.3 89.95000000000002 82.9Q91.30000000000001 80.5 92.00000000000001 77.1Q92.70000000000002 73.7 92.70000000000002 69.3V47.199999999999996H108.9V77.6V100.0H95.60000000000001L95.5 81.9H94.0Q92.9 88.8 90.7 93.1Q88.5 97.4 85.0 99.4Q81.5 101.4 76.30000000000001 101.4ZM115.6 100.0V73.8V47.199999999999996H129.1L129.3 66.4H130.8Q131.5 58.8 133.35 54.349999999999994Q135.2 49.9 138.45 47.95Q141.7 46.0 146.2 46.0Q147.5 46.0 148.85 46.25Q150.2 46.5 151.8 47.099999999999994L151.1 64.6Q149.2 63.6 147.25 63.2Q145.3 62.8 143.7 62.8Q140.1 62.8 137.55 64.4Q135.0 66.0 133.55 69.25Q132.1 72.5 131.8 77.3V100.0ZM167.79999999999998 101.4Q163.6 101.4 160.1 99.80000000000001Q156.6 98.2 154.55 94.95Q152.5 91.7 152.5 86.7Q152.5 82.0 154.3 79.0Q156.1 76.0 159.39999999999998 74.2Q162.7 72.4 167.04999999999998 71.35Q171.39999999999998 70.3 176.39999999999998 69.5Q180.29999999999998 68.8 182.5 68.25Q184.7 67.69999999999999 185.7 66.8Q186.7 65.9 186.7 64.19999999999999Q186.7 61.5 184.75 59.849999999999994Q182.79999999999998 58.199999999999996 179.0 58.199999999999996Q176.5 58.199999999999996 174.2 59.099999999999994Q171.89999999999998 60.0 170.39999999999998 62.0Q168.89999999999998 64.0 168.5 67.1L154.2 64.19999999999999Q154.89999999999998 59.099999999999994 157.14999999999998 55.599999999999994Q159.39999999999998 52.099999999999994 162.84999999999997 49.89999999999999Q166.29999999999998 47.699999999999996 170.54999999999998 46.75Q174.79999999999998 45.8 179.5 45.8Q187.39999999999998 45.8 192.5 48.5Q197.6 51.199999999999996 200.05 56.65Q202.5 62.1 202.5 70.3V79.0Q202.5 82.4 202.6 85.95Q202.7 89.5 202.79999999999998 93.0Q202.89999999999998 96.5 203.2 100.0H189.1Q188.79999999999998 97.1 188.59999999999997 93.69999999999999Q188.39999999999998 90.3 188.29999999999998 86.6H186.89999999999998Q185.89999999999998 90.7 183.29999999999998 94.1Q180.7 97.5 176.75 99.45Q172.79999999999998 101.4 167.79999999999998 101.4ZM174.89999999999998 89.8Q176.6 89.8 178.5 89.15Q180.39999999999998 88.5 182.14999999999998 87.2Q183.89999999999998 85.9 185.14999999999998 83.85Q186.39999999999998 81.8 186.89999999999998 79.0L186.7 73.4L189.1 73.5Q187.7 74.8 185.6 75.5Q183.5 76.2 181.14999999999998 76.65Q178.79999999999998 77.1 176.5 77.55Q174.2 78.0 172.35 78.7Q170.5 79.4 169.39999999999998 80.65Q168.29999999999998 81.9 168.29999999999998 84.0Q168.29999999999998 86.7 170.14999999999998 88.25Q172.0 89.8 174.89999999999998 89.8ZM233.7 101.4Q226.8 101.4 221.65 99.4Q216.5 97.4 213.1 93.75Q209.7 90.1 208.0 85.15Q206.3 80.2 206.3 74.3Q206.3 68.2 208.0 63.05Q209.7 57.9 213.05 54.0Q216.4 50.099999999999994 221.5 47.949999999999996Q226.6 45.8 233.3 45.8Q240.7 45.8 245.64999999999998 48.349999999999994Q250.6 50.9 253.25 55.2Q255.9 59.5 256.2 64.8L241.6 68.2Q241.6 64.8 240.39999999999998 62.599999999999994Q239.2 60.4 237.2 59.349999999999994Q235.2 58.3 232.7 58.3Q230.2 58.3 228.35 59.25Q226.5 60.199999999999996 225.2 62.14999999999999Q223.9 64.1 223.25 66.9Q222.6 69.7 222.6 73.5Q222.6 78.7 223.85 82.25Q225.1 85.8 227.6 87.65Q230.1 89.5 233.9 89.5Q237.7 89.5 239.8 87.8Q241.9 86.1 242.7 83.6Q243.5 81.1 243.5 78.6L257.9 80.8Q257.9 84.8 256.54999999999995 88.5Q255.2 92.2 252.25 95.15Q249.3 98.1 244.75 99.75Q240.2 101.4 233.7 101.4ZM285.40000000000003 101.4Q277.5 101.4 271.45000000000005 98.30000000000001Q265.40000000000003 95.2 262.0 89.05000000000001Q258.6 82.9 258.6 73.6Q258.6 64.1 262.05 57.949999999999996Q265.5 51.8 271.6 48.8Q277.7 45.8 285.5 45.8Q293.5 45.8 299.55 48.9Q305.6 52.0 309.0 58.15Q312.40000000000003 64.3 312.40000000000003 73.6Q312.40000000000003 83.2 308.85 89.35Q305.3 95.5 299.15 98.45Q293.0 101.4 285.40000000000003 101.4ZM285.8 89.6Q289.2 89.6 291.5 87.9Q293.8 86.2 294.95000000000005 82.80000000000001Q296.1 79.4 296.1 74.6Q296.1 69.3 294.85 65.7Q293.6 62.1 291.15 60.15Q288.7 58.199999999999996 285.1 58.199999999999996Q281.8 58.199999999999996 279.5 59.89999999999999Q277.2 61.599999999999994 276.05 65.0Q274.90000000000003 68.4 274.90000000000003 73.4Q274.90000000000003 81.3 277.75 85.44999999999999Q280.6 89.6 285.8 89.6ZM335.8 101.4Q329.6 101.4 324.8 98.15Q320.0 94.9 317.25 88.65Q314.5 82.4 314.5 73.3Q314.5 64.8 316.9 58.65Q319.3 52.5 323.9 49.2Q328.5 45.9 335.1 45.9Q339.90000000000003 45.9 343.40000000000003 47.75Q346.90000000000003 49.599999999999994 349.20000000000005 53.39999999999999Q351.5 57.199999999999996 352.70000000000005 63.1H354.5Q353.90000000000003 59.8 353.35 56.65Q352.8 53.5 352.45000000000005 50.65Q352.1 47.8 352.1 45.5V28.89999999999999H368.3V77.2V100.0H354.8L354.6 84.1H353.1Q352.0 90.0 349.70000000000005 93.85Q347.40000000000003 97.7 343.90000000000003 99.55000000000001Q340.40000000000003 101.4 335.8 101.4ZM341.5 88.4Q344.1 88.4 346.1 87.30000000000001Q348.1 86.2 349.45000000000005 84.2Q350.8 82.2 351.5 79.7Q352.20000000000005 77.2 352.20000000000005 74.4V72.9Q352.20000000000005 70.5 351.65000000000003 68.4Q351.1 66.3 350.15000000000003 64.6Q349.20000000000005 62.9 347.85 61.65Q346.5 60.4 344.8 59.7Q343.1 59.0 341.3 59.0Q338.1 59.0 335.85 60.95Q333.6 62.9 332.40000000000003 66.2Q331.20000000000005 69.5 331.20000000000005 73.8Q331.20000000000005 78.0 332.45000000000005 81.35Q333.70000000000005 84.7 336.05000000000007 86.55000000000001Q338.40000000000003 88.4 341.5 88.4ZM400.2 101.4Q393.3 101.4 388.15 99.5Q383.0 97.6 379.6 94.05Q376.2 90.5 374.5 85.55Q372.8 80.6 372.8 74.6Q372.8 68.6 374.45000000000005 63.349999999999994Q376.1 58.099999999999994 379.4 54.14999999999999Q382.7 50.199999999999996 387.7 48.0Q392.7 45.8 399.2 45.8Q405.7 45.8 410.54999999999995 48.0Q415.4 50.199999999999996 418.45 54.25Q421.5 58.3 422.75 63.949999999999996Q424.0 69.6 423.2 76.6L383.2 77.0V68.4L412.7 68.1L408.5 72.5Q409.2 67.6 408.1 64.44999999999999Q407.0 61.3 404.75 59.8Q402.5 58.3 399.3 58.3Q395.7 58.3 393.2 60.2Q390.7 62.1 389.5 65.6Q388.3 69.1 388.3 74.1Q388.3 82.3 391.5 86.0Q394.7 89.7 400.2 89.7Q402.8 89.7 404.5 89.0Q406.2 88.3 407.29999999999995 87.15Q408.4 86.0 408.95 84.5Q409.5 83.0 409.7 81.4L424.0 83.5Q423.7 87.0 422.25 90.2Q420.8 93.4 418.0 95.95Q415.2 98.5 410.85 99.95Q406.5 101.4 400.2 101.4Z\" fill=\"#F4F3EE\"></path><rect x=\"429.10\" y=\"47.20\" width=\"29.04\" height=\"52.80\" rx=\"2\" fill=\"#C6F25B\"></rect></g></svg><p class=\"ac-k\">// AI software solutions</p><h4>Any business. Any problem. <em>Solved in code.</em></h4><p>AuraCode is the software studio I co-founded and run as CEO. We build whole systems for businesses, from the first idea to the day it goes live.</p><div class=\"ac-grid\"><div><i>01</i><b>Custom apps</b><span>iOS, Android and web, designed around how you work.</span></div><div><i>02</i><b>AI features</b><span>Assistants, smart replies, forecasts and recommendations.</span></div><div><i>03</i><b>Automation</b><span>Reminders, follow-ups and reports that run themselves.</span></div><div><i>04</i><b>Dashboards</b><span>Your numbers in one live view, for every branch.</span></div><div><i>05</i><b>Payments & loyalty</b><span>Pay-first ordering, wallets and rewards.</span></div><div><i>06</i><b>Multi-brand systems</b><span>One account and one wallet across all your brands.</span></div></div><p class=\"ac-case\"><i>// first client</i> Bagha Store. We built Bagha OS for them: the store, admin, CRM and ERP in one platform. It’s in my Code portfolio.</p><a class=\"ac-cta\" href=\"https://auraacode.com\" target=\"_blank\" rel=\"noopener\">auraacode.com ↗</a></div>" },
  dars: { label: 'Darsify', theme: 'darsify', wide: 1, title: 'Darsify', body: "<div class=\"ds\"><div class=\"ds-top\"><img class=\"ds-word\" src=\"data:image/png;base64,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\" alt=\"darsify\"><span>#WeplanYouteach</span></div><div class=\"ds-hero\"><div><h4>WHAT IS DARSIFY?</h4><i class=\"ds-bar\"></i><p class=\"ds-lead\">Your work as an educator, <em>all in one place.</em></p></div><svg class=\"ds-dars\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-26 8 278 294\" width=\"278\" height=\"294\" aria-label=\"dars — happy\">\n\n<ellipse cx=\"104\" cy=\"282\" rx=\"66\" ry=\"8\" fill=\"#0b1e30\" opacity=\"0.12\"/>\n<g id=\"legs\">\n<path d=\"M82 200v54\" stroke=\"#2655a3\" stroke-width=\"18\" stroke-linecap=\"round\" fill=\"none\"/>\n<path d=\"M126 200v54\" stroke=\"#2655a3\" stroke-width=\"18\" stroke-linecap=\"round\" fill=\"none\"/>\n<ellipse cx=\"78\" cy=\"264\" rx=\"22\" ry=\"10\" fill=\"#f26229\"/>\n<ellipse cx=\"130\" cy=\"264\" rx=\"22\" ry=\"10\" fill=\"#f26229\"/>\n</g>\n<g id=\"arms\">\n<path d=\"M36 156q-28-10-34-42\" stroke=\"#2655a3\" stroke-width=\"16\" stroke-linecap=\"round\" fill=\"none\"/>\n<path d=\"M172 160q30-8 36-40\" stroke=\"#2655a3\" stroke-width=\"16\" stroke-linecap=\"round\" fill=\"none\"/>\n<circle cx=\"0\" cy=\"110\" r=\"14\" fill=\"#2655a3\"/>\n<circle cx=\"210\" cy=\"116\" r=\"14\" fill=\"#2655a3\"/>\n<circle cx=\"0\" cy=\"110\" r=\"5.5\" fill=\"#f26229\" opacity=\"0.5\"/>\n<circle cx=\"210\" cy=\"116\" r=\"5.5\" fill=\"#f26229\" opacity=\"0.5\"/>\n</g>\n<g id=\"letterform\">\n<rect x=\"150\" y=\"24\" width=\"36\" height=\"188\" rx=\"18\" fill=\"#2655a3\"/>\n<path d=\"M150 48V42a18 18 0 0 1 36 0v6z\" fill=\"#f26229\"/>\n<rect x=\"20\" y=\"66\" width=\"152\" height=\"146\" rx=\"72\" fill=\"#2655a3\"/>\n</g>\n<g id=\"face\">\n<ellipse cx=\"104\" cy=\"142\" rx=\"66\" ry=\"56\" fill=\"#5e8bc8\" opacity=\"0.3\"/>\n<path d=\"M64 142q16-22 32 0\" fill=\"none\" stroke=\"#0b1e30\" stroke-width=\"6.5\" stroke-linecap=\"round\"/>\n<path d=\"M116 142q16-22 32 0\" fill=\"none\" stroke=\"#0b1e30\" stroke-width=\"6.5\" stroke-linecap=\"round\"/>\n<path d=\"M84 177q20 18 40 0\" fill=\"none\" stroke=\"#0b1e30\" stroke-width=\"6.5\" stroke-linecap=\"round\"/>\n</g>\n</svg></div><p>Darsify is the EdTech company I co-founded with Seif Tolba. I lead it as CEO. It takes the paperwork off educators: classes, payments, attendance, assessments and student progress, with AI and automation doing the chasing.</p><div class=\"ds-cards\"><div><b>FOR TUTORS</b><span>THE TUTOR’S WHOLE WORK IN ONE WORKSPACE.</span></div><div><b>FOR ACADEMIES</b><span>EVERY TUTOR AND STUDENT, ONLINE AND ON-GROUND.</span></div><div><b>FOR SCHOOLS</b><span>THE WHOLE SCHOOL, FROM CANTEEN TO EXAMS.</span></div></div><p class=\"ds-meet\">That’s Dars, one of our mascots: the Darsify “d”, standing up.</p><div class=\"ds-foot\"><p class=\"ds-slogan\"><b>TEACH MORE.</b> <em>CHASE LESS.</em></p><a class=\"ds-cta\" href=\"https://darsify.net\" target=\"_blank\" rel=\"noopener\">DARSIFY.NET</a></div></div>" },
  printer: { label: 'The $120 3D printer', title: 'A 3D printer for $120', body: '<p><b>Ebhar Misr · 2022</b></p><p>In school I won a grant for gifted students from Ebhar Misr and competed with a low-cost 3D printer I priced at $120.</p><p>It is where I fell for building things: hardware first, then software. That same itch is why I study software engineering at GUC today.</p>' },
  games: { label: 'Gaming & anime', title: 'Gaming and Japanese culture', body: '<p><b>EGYcon · 2023</b></p><p>Games and anime are a big part of what I watch, play and make content about.</p><p>In 2023 I covered EGYcon Summer Cosplay as a content creator and went to EGYcon X, Egypt’s yearly event for Japanese culture and gaming, with names like Samsung, Intel and MSI on the floor.</p>' },
  car: { label: 'My EV', title: 'An EV I keep tinkering with', body: '<p>I drive an electric car, and I can’t leave it alone.</p><p>Right now I’m teaching myself to unlock its connected features, which are locked to another region, instead of paying someone to do it. Cars are just computers on wheels.</p>' },
  camera: { label: 'Filmmaking', title: 'Behind the camera since 2019', body: '<p>I taught myself video editing in the summer of 2019 and started freelancing in 2020: editing, shooting and design for clients in all kinds of industries.</p><p>Today that means reels and campaigns for Paragon Developments, UGC for brands with OG-Bees, and anything else worth filming.</p>' },
  mic: { label: 'Podcasts & tech content', title: 'Tech content and podcasts', body: '<p>I make tech content for my own pages, and I edit podcasts for Glassroom: long episodes and the short clips cut from them.</p><p>Good pacing, clean audio and captions that land are most of the job.</p><div class="rp-links"><a href="https://www.instagram.com/eyadzein32/" target="_blank" rel="noopener">@eyadzein32 ↗</a></div>' },
  travel: { label: 'Travel', wide: 1, title: 'Travel: Turkey, and Germany next', body: '<p>I love travelling. Turkey in 2018 is still one of my most memorable trips: the old streets, the mosques on the skyline and the Bosphorus at sunset.</p><p>Germany is next on my list. I study at the German University in Cairo and I’m learning German, so I want to see it for myself. Arabic is my native language and I work in English every day.</p><div class="pc-row"><figure class="pc"><svg viewBox="0 0 320 200" aria-hidden="true"><defs><linearGradient id="pcA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a5a"/><stop offset=".62" stop-color="#f5c26b"/><stop offset="1" stop-color="#2a3f7a"/></linearGradient></defs><rect width="320" height="200" fill="url(#pcA)"/><circle cx="250" cy="70" r="22" fill="#fff3d6" opacity=".8"/><g fill="#1b1f3a"><path d="M118 128a42 42 0 0 1 84 0z"/><path d="M90 134a20 20 0 0 1 40 0zM190 134a20 20 0 0 1 40 0z"/><rect x="84" y="128" width="152" height="30"/><path d="M62 158V66l4-22 4 22v92zM92 158V78l4-20 4 20v80zM222 158V78l4-20 4 20v80zM252 158V66l4-22 4 22v92z"/><rect y="156" width="320" height="44"/></g><path d="M0 176h320" stroke="#f5c26b" stroke-opacity=".35" stroke-width="2"/></svg><figcaption>İstanbul · 2018</figcaption></figure><figure class="pc next"><svg viewBox="0 0 320 200" aria-hidden="true"><defs><linearGradient id="pcB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc0ff"/><stop offset="1" stop-color="#e8ecf3"/></linearGradient></defs><rect width="320" height="200" fill="url(#pcB)"/><g fill="#1d2233"><rect x="232" y="40" width="6" height="120"/><circle cx="235" cy="70" r="11"/><rect x="233.5" y="14" width="3" height="28"/><rect x="60" y="92" width="130" height="14"/><rect x="66" y="106" width="10" height="54"/><rect x="88" y="106" width="10" height="54"/><rect x="110" y="106" width="10" height="54"/><rect x="132" y="106" width="10" height="54"/><rect x="154" y="106" width="10" height="54"/><rect x="174" y="106" width="10" height="54"/><path d="M110 92l15-14 15 14z"/><rect y="158" width="320" height="42"/></g><g transform="translate(16 16)"><rect width="42" height="8" fill="#14161c"/><rect y="8" width="42" height="8" fill="#dd2b2b"/><rect y="16" width="42" height="8" fill="#ffce00"/></g></svg><figcaption>Germany · next</figcaption></figure></div>' },
};
FIG.socials = { label: 'Tech content creator', open: () => openCreator('tiktok') };
FIG.creator = { label: 'Brands I’ve worked with', open: () => openCreator('brands') };
FIG.journal = { label: 'My journal', open: () => window.openJournal && window.openJournal() };
HOT.shelf = { label: 'Things I love', obj: shelfFace };

Object.entries(HOT).forEach(([id, h]) => {
  const b = document.createElement('button');
  b.className = 'rhot'; b.type = 'button'; b.innerHTML = '<span>' + h.label + '</span>';
  b.setAttribute('aria-label', h.label);
  b.addEventListener('click', () => id === 'kit' ? enterKit() : id === 'cv' ? enterCv() : id === 'shelf' ? enterShelf() : openPop(id));
  tagsEl.appendChild(b); h.el = b;
});
syncHotspots();
HOT.music.el.classList.add('pin');
if (window.roomMusic) window.roomMusic.on(on => { HOT.music.el.querySelector('span').textContent = on ? 'Pause music' : 'Play music'; HOT.music.el.classList.toggle('on', on); drawPlayer(); });
const bubble = document.createElement('div');
bubble.className = 'cam-bubble';
bubble.innerHTML = '<header><span><b>●</b> CAM <em></em></span><span class="cb-n"></span></header><div class="cam-view"><i></i><span class="cam-cap"></span></div>';
tagsEl.appendChild(bubble);
const bView = bubble.querySelector('.cam-view i'), bCap = bubble.querySelector('.cam-cap'), bCam = bubble.querySelector('em'), bN = bubble.querySelector('.cb-n');
let bubbleMode = null, bubbleIdx = 0, bubbleTimer = 0;
function showBubble(mode) {
  if (mode === bubbleMode) return;
  bubbleMode = mode; bubbleIdx = 0; clearInterval(bubbleTimer);
  if (!mode) { bubble.classList.remove('on'); return; }
  const m = monitors.find(k => k.mode === mode);
  bCam.textContent = m.num;
  const step = () => {
    const list = PREVIEW[mode], [img, cap] = list[bubbleIdx % list.length];
    bView.style.backgroundImage = img ? 'url("' + img + '")' : '';
    bView.className = img ? 'kb' : 'kb code';
    bView.textContent = img ? '' : '> ' + cap.split(' · ')[0].toLowerCase().replace(/ /g, '-') + '.js';
    void bView.offsetWidth; bView.classList.add('go');
    bCap.textContent = cap; bN.textContent = (bubbleIdx % list.length + 1) + '/' + list.length;
    bubbleIdx++;
  };
  step(); bubbleTimer = setInterval(step, 1700);
  bubble.classList.add('on');
}
function openPop(id) {
  const h = HOT[id] || FIG[id];
  if (h.open) { h.open(); return; }
  popT.textContent = h.title; popB.innerHTML = h.body; pop.classList.toggle('wide', !!h.wide); pop.dataset.theme = h.theme || ''; pop.hidden = false;
  document.getElementById('roomPopX').focus({ preventScroll: true });
}
document.getElementById('roomPopX').addEventListener('click', () => { pop.hidden = true; });
// ---------- the creator panel: his channels, his numbers and the brands he has worked with ----------
const SOC = {
  tiktok: { name: 'TikTok', handle: '@eyadzeinyt', url: 'https://www.tiktok.com/@eyadzeinyt', stat: '55K followers · 872.7K likes',
    vids: [['7294371441439411461', 'Free up your phone’s storage for free', '737.9K'], ['7263175662784072965', 'How to get 1 TB of cloud storage free', '607.1K'], ['7240164679299960069', 'The new 14% tax on online services, explained', '464.4K'], ['7607497366261746951', 'The slimmest budget phone on the market · TECNO', '462.7K'], ['6997107150438829318', 'A full PC build for 50,000 EGP', '387.1K'], ['7237571132482768133', 'Trying the Pico 4 VR headset', '276.9K']] },
  youtube: { name: 'YouTube', handle: '@eyadzeinyt', url: 'https://www.youtube.com/@eyadzeinyt', stat: '17.9K subscribers · 542 videos',
    vids: [['UDBX5bxrl6U', 'Mirror your phone’s screen on your PC', '473K', 1], ['DlxXw1aMqlY', 'Unboxing semi-original AirPods Pro 2', '418K', 1], ['qSxPiE9kRgY', 'Getting ChatGPT working in Egypt', '322K', 1], ['7VicgHnFwfA', 'How to open ChatGPT in Egypt and the Arab world', '112K', 0], ['zA5fMiS81Pg', 'PXN V3 review: the cheapest driving wheel', '80K', 0], ['m3j9omhM80s', 'Run any controller on your PC, wired or Bluetooth', '51K', 0]] },
  instagram: { name: 'Instagram', handle: '@eyadzein32', url: 'https://www.instagram.com/eyadzein32/', stat: '28.5K followers',
    vids: [['Cm8y1bto6mu', 'Reel', '16K'], ['CpgDdTzoi-j', 'Reel', '13.2K'], ['Db0730-OQRR', 'Reel', '5.4K']] },
  brands: { name: 'Brands', stat: BRANDS.length + ' brands I’ve worked with' }
};
const embedOf = (p, v) => p === 'tiktok' ? 'https://www.tiktok.com/embed/v2/' + v[0] : p === 'youtube' ? 'https://www.youtube-nocookie.com/embed/' + v[0] + '?autoplay=1&rel=0&playsinline=1' : 'https://www.instagram.com/reel/' + v[0] + '/embed/';
const tall = (p, v) => p !== 'youtube' || v[3];
const stickerHTML = (b, i) => '<button type="button" class="stk' + (b.dark ? ' dark' : '') + '" data-k="' + b.k + '" style="--r:' + (((i * 37) % 11 - 5) * 1.6).toFixed(1) + 'deg" aria-label="' + b.n + '"><span>' + (b.f ? '<img src="' + b.f + '" alt="' + b.n + '" loading="lazy">' : '<b>' + b.n + '</b>') + '</span></button>';
const creator = document.createElement('div');
creator.className = 'creator'; creator.hidden = true;
creator.setAttribute('role', 'dialog'); creator.setAttribute('aria-label', 'Eyad as a tech content creator');
creator.innerHTML = '<div class="cr-card"><button class="room-pop-x cr-x" type="button" aria-label="Close">✕</button>' +
  '<header class="cr-h"><b>Tech it easy</b><h3>I make tech simple, in Arabic</h3><p>I’m a tech content creator on TikTok, YouTube and Instagram: reviews, PC builds, unboxings and how-tos for people who want to get more out of their tech. I plan, shoot, edit and post every video myself, and I make content with brands from MSI to TECNO.</p></header>' +
  '<div class="cr-stats"><div><b>100K+</b><span>followers across 3 platforms</span></div><div><b>872.7K</b><span>likes on TikTok</span></div><div><b>737.9K</b><span>views on my top video</span></div><div><b>' + BRANDS.length + '</b><span>brands worked with</span></div></div>' +
  '<nav class="cr-tabs" role="tablist"></nav><div class="cr-body"><div class="cr-player"></div><div class="cr-list"></div></div></div>';
section.appendChild(creator);
const crTabs = creator.querySelector('.cr-tabs'), crPlayer = creator.querySelector('.cr-player'), crList = creator.querySelector('.cr-list');
function crPlay(p, v) {
  crPlayer.className = 'cr-player ' + (tall(p, v) ? 'tall' : 'wide') + ' ' + p;
  crPlayer.innerHTML = '<iframe src="' + embedOf(p, v) + '" title="' + v[1].replace(/"/g, '') + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>';
  crList.querySelectorAll('.cr-vid').forEach(b => b.classList.toggle('on', b.dataset.id === v[0]));
}
function crBrand(k) {
  const b = BRANDS.find(x => x.k === k) || BRANDS[0];
  crPlayer.className = 'cr-player brief';
  crPlayer.innerHTML = '<div class="br-logo' + (b.dark ? ' dark' : '') + '">' + (b.f ? '<img src="' + b.f + '" alt="' + b.n + '">' : '<b>' + b.n + '</b>') + '</div><h4>' + b.n + '</h4><p>' + b.what + '</p><small>What we made</small><p>' + b.us + '</p>';
  crList.querySelectorAll('.stk').forEach(s => s.classList.toggle('on', s.dataset.k === b.k));
}
function crShow(p) {
  const s = SOC[p];
  crTabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.p === p));
  creator.classList.toggle('br', p === 'brands');
  if (p === 'brands') {
    crList.innerHTML = '<p class="cr-note">Hover a sticker, click it to see what we made together.</p><div class="stk-wall">' + BRANDS.map(stickerHTML).join('') + '</div>';
    crList.querySelectorAll('.stk').forEach(el => el.addEventListener('click', () => crBrand(el.dataset.k)));
    crBrand(BRANDS[0].k); return;
  }
  crList.innerHTML = '<a class="cr-follow" href="' + s.url + '" target="_blank" rel="noopener">' + s.handle + ' on ' + s.name + ' ↗</a>';
  s.vids.forEach(v => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'cr-vid ' + p; b.dataset.id = v[0];
    const th = p === 'youtube' ? '<img src="https://i.ytimg.com/vi/' + v[0] + '/hqdefault.jpg" alt="" loading="lazy">' : '<i></i>';
    b.innerHTML = '<span class="cr-th">' + th + '<em>▶</em></span><span class="cr-t"><span>' + v[1] + '</span><small>' + v[2] + (p === 'instagram' ? ' plays' : ' views') + '</small></span>';
    b.addEventListener('click', () => crPlay(p, v));
    crList.appendChild(b);
  });
  crPlay(p, s.vids[0]);
}
Object.entries(SOC).forEach(([p, s]) => {
  const b = document.createElement('button'); b.type = 'button'; b.dataset.p = p; b.setAttribute('role', 'tab');
  b.innerHTML = '<span>' + s.name + '</span><small>' + s.stat + '</small>';
  b.addEventListener('click', () => crShow(p)); crTabs.appendChild(b);
});
function openCreator(tab = 'tiktok') { pop.hidden = true; creator.hidden = false; crShow(tab); creator.querySelector('.cr-x').focus({ preventScroll: true }); }
function closeCreator() { creator.hidden = true; crPlayer.innerHTML = ''; }
creator.querySelector('.cr-x').addEventListener('click', closeCreator);
creator.addEventListener('click', e => { if (e.target === creator) closeCreator(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !creator.hidden) { closeCreator(); e.stopImmediatePropagation(); } }, true);

addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { pop.hidden = true; e.stopImmediatePropagation(); } });

// ---------- camera poses ----------
const tmpV = new THREE.Vector3();
const pose = { pos: new THREE.Vector3(), tgt: new THREE.Vector3() };

// ---------- phone only: fill the empty wall, ceiling and floor that a tall screen shows ----------
const phoneExtras = new THREE.Group(); phoneExtras.visible = false; scene.add(phoneExtras);
{
  const G = phoneExtras, P = (geo, mat, x, y, z) => add(geo, mat, x, y, z, G);
  // ceiling with a blue cove strip and two pendant lamps
  const ceil = P(new THREE.PlaneGeometry(7.0, 6.2), M(0x161a26, 0.95), 0.1, 3.3, 2.2); ceil.rotation.x = Math.PI / 2;
  P(new THREE.BoxGeometry(6.8, 0.03, 0.05), E(0x3b6bff, 1.4), 0.1, 3.26, -0.8);
  [[-0.9, 0.7], [1.9, 0.9]].forEach(([x, z]) => {
    P(new THREE.CylinderGeometry(0.006, 0.006, 0.55, 6), M(0x111111), x, 3.02, z);
    const shade = P(new THREE.ConeGeometry(0.2, 0.22, 24, 1, true), M(0x20242e, 0.5, 0.3, { side: THREE.DoubleSide }), x, 2.66, z);
    P(new THREE.SphereGeometry(0.055, 12, 8), E(0xffd9a0, 2.2), x, 2.58, z);
    shade.rotation.x = Math.PI;
  });
  // neon sign on the back wall
  const n = canvasTex(1024, 192);
  n.ctx.font = '700 96px system-ui, sans-serif'; n.ctx.textAlign = 'center'; n.ctx.textBaseline = 'middle';
  n.ctx.shadowColor = '#5b8cff'; n.ctx.shadowBlur = 28; n.ctx.fillStyle = '#cfe0ff';
  n.ctx.fillText('CUT · CREATE · CODE', 512, 100); n.t.needsUpdate = true;
  P(new THREE.PlaneGeometry(2.5, 0.47), new THREE.MeshBasicMaterial({ map: n.t, transparent: true, toneMapped: false, depthWrite: false }), 0.35, 2.78, -0.84);
  // two framed posters
  const poster = (x, y, w, h, top, bot, title, sub) => {
    const c = canvasTex(256, Math.round(256 * h / w));
    const g = c.ctx.createLinearGradient(0, 0, 0, c.c.height); g.addColorStop(0, top); g.addColorStop(1, bot);
    c.ctx.fillStyle = g; c.ctx.fillRect(0, 0, 256, c.c.height);
    c.ctx.fillStyle = 'rgba(255,255,255,.9)'; c.ctx.font = '800 34px system-ui, sans-serif'; c.ctx.fillText(title, 18, c.c.height - 54);
    c.ctx.font = '500 16px monospace'; c.ctx.fillStyle = 'rgba(255,255,255,.65)'; c.ctx.fillText(sub, 18, c.c.height - 24);
    c.ctx.beginPath(); c.ctx.arc(170, 90, 46, 0, Math.PI * 2); c.ctx.fillStyle = 'rgba(255,255,255,.18)'; c.ctx.fill(); c.t.needsUpdate = true;
    P(new THREE.BoxGeometry(w + 0.06, h + 0.06, 0.03), M(0x0d0f14, 0.5), x, y, -0.84);
    P(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: c.t, toneMapped: false }), x, y, -0.82).material.color.setScalar(0.8);
  };
  poster(-2.45, 2.55, 0.62, 0.86, '#2f5bea', '#0b1a44', 'FRAME 01', 'cut on the beat');
  poster(2.95, 2.5, 0.56, 0.78, '#e2703a', '#3a1208', 'ROLL', 'scene 24 · take 3');
  // vinyl records on the left wall
  [0.35, 0.95, 1.55].forEach((z, i) => {
    const r = P(new THREE.CylinderGeometry(0.19, 0.19, 0.012, 32), M(0x0b0b0e, 0.3, 0.2), -3.37, 2.45, z); r.rotation.z = Math.PI / 2;
    const l = P(new THREE.CylinderGeometry(0.06, 0.06, 0.014, 24), M([0xe2403a, 0xd8b677, 0x5b8cff][i], 0.6), -3.36, 2.45, z); l.rotation.z = Math.PI / 2;
  });
  // the front of the room: coffee table, cushions, an amp, a plant and a skateboard
  P(RB(1.1, 0.06, 0.55, 0.02), M(0x2a1f17, 0.6), 0.45, 0.36, 3.25);
  [[-0.05, 3.05], [0.95, 3.05], [-0.05, 3.45], [0.95, 3.45]].forEach(([x, z]) => P(new THREE.CylinderGeometry(0.025, 0.025, 0.33, 8), M(0x111111), x, 0.165, z));
  P(RB(0.36, 0.02, 0.25, 0.01), M(0x9aa6c2, 0.3, 0.6), 0.25, 0.4, 3.25);                     // laptop base
  const lid = P(RB(0.36, 0.24, 0.015, 0.01), M(0x9aa6c2, 0.3, 0.6), 0.25, 0.52, 3.13); lid.rotation.x = -0.25;
  P(new THREE.PlaneGeometry(0.32, 0.2), E(0x3b6bff, 0.7), 0.25, 0.52, 3.14).rotation.x = -0.25;
  P(new THREE.CylinderGeometry(0.04, 0.035, 0.09, 16), M(0xece6da, 0.5), 0.72, 0.435, 3.3);    // mug
  P(RB(0.16, 0.04, 0.1, 0.02), M(0x1b1e26, 0.5), 0.6, 0.41, 3.15);                            // controller
  const cushion = (x, z, c) => P(RB(0.55, 0.16, 0.55, 0.08, 4), M(c, 0.95), x, 0.08, z);
  cushion(-0.7, 3.6, 0x3b4a7a); cushion(1.65, 3.55, 0x7a3b2a);
  P(RB(0.42, 0.5, 0.28, 0.03), M(0x15161a, 0.7), -2.55, 0.25, 3.05);                          // guitar amp
  P(new THREE.PlaneGeometry(0.34, 0.3), M(0x2b2d33, 0.95), -2.55, 0.27, 3.195);
  P(RB(0.36, 0.05, 0.02, 0.01), M(0xd8b677, 0.4, 0.6), -2.55, 0.46, 3.195);
  const pot = P(new THREE.CylinderGeometry(0.18, 0.14, 0.32, 20), M(0xece6da, 0.7), 2.95, 0.16, 3.25);
  for (let i = 0; i < 9; i++) { const lf = P(new THREE.ConeGeometry(0.06, 0.55, 6), M(0x2f7a46, 0.8), 2.95 + Math.cos(i * 0.7) * 0.09, 0.55, 3.25 + Math.sin(i * 0.7) * 0.09); lf.rotation.set(Math.sin(i * 0.7) * 0.5, 0, -Math.cos(i * 0.7) * 0.5); }
  const deck = P(RB(0.8, 0.02, 0.22, 0.01), M(0x101820, 0.6), -0.3, 0.07, 4.15); deck.rotation.y = 0.35;
  [[-0.58, 0.07], [-0.02, -0.12]].forEach(([dx, dz]) => P(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 12), M(0xe2403a, 0.5), -0.3 + dx, 0.03, 4.15 + dz).rotation.x = Math.PI / 2);
  // a warm light so the front of the room reads
  const fl = new THREE.PointLight(0xffc690, 2.2, 6, 1.6); fl.position.set(0.4, 2.4, 3.1); G.add(fl);
}
const ORB0 = { yaw: 0, pitch: 0, zoom: 1 }, orb = { ...ORB0 }, orbT = { ...ORB0 };
window.__roomOrb = orbT;   // lets the phone view be checked from the console
const isPhoneView = () => camera.aspect < 0.8 && !camFocus;
const ZMIN = () => isPhoneView() ? 0.14 : 0.45, ZMAX = () => isPhoneView() ? 1 : 1.3, YAW = () => isPhoneView() ? 1.5 : 0.8;
const sph = new THREE.Spherical();
let camFocus = null;   // when he sits somewhere else, the camera orbits around him there
const FOCUS = {
  lounge: { tgt: new THREE.Vector3(2.62, 0.95, 1.82), dir: new THREE.Vector3(-0.62, 0.42, -0.5), d: 2.1 },
  bag: { tgt: new THREE.Vector3(-2.0, 0.75, 1.1), dir: new THREE.Vector3(0.85, 0.6, -0.4), d: 1.8 },
};
function homePose(o = orb) {
  if (camFocus) {
    sph.setFromVector3(camFocus.dir.clone().normalize());
    sph.theta += o.yaw; sph.phi = THREE.MathUtils.clamp(sph.phi - o.pitch, 0.6, 1.5);
    const pos = camFocus.tgt.clone().add(new THREE.Vector3().setFromSpherical(sph).multiplyScalar(camFocus.d * o.zoom));
    pos.x = THREE.MathUtils.clamp(pos.x, -3.2, 3.3); pos.z = THREE.MathUtils.clamp(pos.z, -0.7, 4); pos.y = Math.max(pos.y, 0.5);
    return { pos, tgt: camFocus.tgt.clone() };
  }
  const aspect = camera.aspect, v = THREE.MathUtils.degToRad(camera.fov), tanH = Math.tan(v / 2);
  const phone = aspect < 0.8;
  const tgt = new THREE.Vector3(phone ? 0.67 : 0.12, phone ? 1.4 : 1.08, -0.15);
  // portrait phones: pull back far enough that the whole room (shelf, camera, both chairs) fits the width
  const halfW = phone ? 3.4 : 0.95;
  const d = Math.max(1.5 / tanH, halfW / (tanH * aspect), 2.3) * o.zoom;
  sph.setFromVector3(new THREE.Vector3(-0.2, 0.42, 1).normalize());
  sph.theta += o.yaw; sph.phi = THREE.MathUtils.clamp(sph.phi - o.pitch, 0.75, 1.5);
  if (phone) {
    // zoomed in on a phone: the aim slides toward what you turn to (armchair and shelf one way, bean bag the other)
    const zin = THREE.MathUtils.clamp((1 - o.zoom) / 0.8, 0, 1), f = THREE.MathUtils.clamp(o.yaw / 1.5, -1, 1);
    tgt.x += (f < 0 ? -f * 2.1 : -f * 2.7) * zin;
    tgt.z += Math.abs(f) * 1.6 * zin;
    tgt.y -= 0.5 * zin;
    sph.theta -= o.yaw * (0.65 - 0.65 * zin);   // turn less while the whole room is in view, fully when close
    const pos = tgt.clone().add(new THREE.Vector3().setFromSpherical(sph).multiplyScalar(d));
    pos.x = THREE.MathUtils.clamp(pos.x, -3.25, 3.45); pos.y = Math.max(pos.y, 0.45);
    return { pos, tgt };
  }
  const pos = tgt.clone().add(new THREE.Vector3().setFromSpherical(sph).multiplyScalar(d));
  pos.x = THREE.MathUtils.clamp(pos.x, -2.95, 3.15); pos.y = Math.max(pos.y, 0.6);   // stay inside the walls
  return { pos, tgt };
}
function screenPose(m, fill = 0.98) {
  const wp = new THREE.Vector3(), n = new THREE.Vector3(0, 0, 1);
  m.screen.getWorldPosition(wp); n.applyQuaternion(m.group.quaternion);
  const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  const d = Math.max((SH / 2) / (tanH * fill), (SW / 2) / (tanH * camera.aspect * fill));
  return { pos: wp.clone().addScaledVector(n, d), tgt: wp };
}
function facePose(obj, w, h, fillW, fillH, dropFrac = 0) {
  const wp = new THREE.Vector3(), n = new THREE.Vector3(0, 0, 1);
  obj.getWorldPosition(wp); n.transformDirection(obj.matrixWorld);
  const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  const d = Math.max((w / 2) / (tanH * camera.aspect * fillW), (h / 2) / (tanH * fillH));
  const tgt = wp.clone(); tgt.y -= tanH * d * dropFrac;
  return { pos: tgt.clone().addScaledVector(n, d), tgt };
}
const kitPose = () => facePose(pegFace, PBW, PBH, 0.94, 0.84, 0.06);
const cvPose = () => facePose(cvPaper, CVW, CVH, 0.9, 0.82, 0.05);
const SHELF_FOV = 55;
function shelfPose() {   // a wider lens so the camera can stand past the tripod
  const tanH = Math.tan(THREE.MathUtils.degToRad(SHELF_FOV) / 2);
  const d = Math.min(1.9, Math.max(0.84 / (tanH * 0.95), 0.42 / (tanH * camera.aspect * 0.95)));
  const off = camera.aspect > 1.2 ? 0.38 : 0;   // keep the shelves clear of the story card on wide screens
  return { pos: new THREE.Vector3(3.24 - d, 1.18, 1.15 + off), tgt: new THREE.Vector3(3.24, 1.13, 1.15 + off) };
}
let fly = null, inside = null, view = null;
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function flyTo(to, ms, done) {
  fly = { from: { pos: pose.pos.clone(), tgt: pose.tgt.clone() }, to, t0: performance.now(), ms: reduce ? 1 : ms, done };
}
const CV_HTML = `<header class="cv-h"><h2>Eyad Zein</h2><p class="cv-role">Software engineering student · Content creator · Video editor</p><p class="cv-contact"><a href="https://wa.me/201205162798" target="_blank" rel="noopener">(+20) 120 516 2798</a><a href="mailto:eyadzeinbuisness@gmail.com">eyadzeinbuisness@gmail.com</a><a href="https://www.linkedin.com/in/eyad-zein-056952198/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.instagram.com/eyadzein32/" target="_blank" rel="noopener">Instagram</a><a href="https://github.com/Eyadzein32" target="_blank" rel="noopener">GitHub</a></p></header>
<section><h3>Profile</h3><p>Passionate and creative software engineering student with a strong background in tech content creation, video editing and digital marketing. Known for blending technical skills with storytelling to produce engaging content across platforms. Experienced in both freelance and corporate environments, with a track record of delivering impactful visuals and strategies that drive engagement. A proactive team player with a sharp eye for detail and a drive to keep learning and creating.</p></section>
<section><h3>Education</h3>
<div class="cv-job"><h4>B.S. in Software Engineering · German University in Cairo (GUC)</h4><span>Oct 2024 – present</span></div>
<div class="cv-job"><h4>El Quds International School · American Diploma</h4><span>2014 – 2024</span></div></section>
<section><h3>Experience</h3>
<div class="cv-job"><h4>Co-founder &amp; CEO · Darsify Education</h4><span></span><ul><li>Co-founded an education technology platform focused on simplifying teaching and learning management.</li><li>Lead product vision and development priorities for tools supporting classes, payments, attendance, assessments and student progress.</li></ul></div>
<div class="cv-job"><h4>Co-founder &amp; CEO · AuraCode</h4><span></span><ul><li>Co-founded AuraCode and lead its business direction, operations and strategic planning.</li><li>Coordinate product development, branding and client-facing initiatives.</li></ul></div>
<div class="cv-job"><h4>Content creator &amp; video editor (freelance contract) · Glassroom Podcast Production</h4><span>Aug 2026 – present</span><ul><li>Create and edit podcast content, including long-form episodes and short-form clips for digital platforms.</li><li>Develop engaging visual storytelling through pacing, audio refinement, captions and post-production.</li><li>Collaborate on content planning and production workflows to keep a consistent publishing schedule.</li></ul></div>
<div class="cv-job"><h4>Content creator / creative (part time) · Paragon Developments</h4><span>Aug 2025 – present</span><ul><li>Develop and refine digital content consistent with Paragon's brand identity.</li><li>Plan and execute social media campaigns, including reels, carousel posts and static visuals.</li><li>Write and edit marketing copy aligned with the brand's pillars: Community, Design, Technology and Sustainability.</li><li>Work with the marketing team on creative strategies and campaign execution.</li><li>Produced viral social media content that significantly boosted audience interaction.</li></ul></div>
<div class="cv-job"><h4>UGC creator (freelance) · OG-Bees</h4><span>Nov 2025 – present</span><ul><li>Produce high-performing UGC videos focused on engagement and conversion.</li><li>Create short-form content optimized for Reels, TikTok and Shorts.</li><li>Manage full production: concept, shooting, editing and post-production.</li><li>Work with brands to deliver content aligned with their marketing goals.</li></ul></div>
<div class="cv-job"><h4>Freelancer · Self-employed</h4><span>2020 – present</span><ul><li>Video editor, graphic designer and videographer for clients across different industries.</li><li>Created tech content for social media, building a personal brand and growing audience engagement.</li><li>Produced videos for products, places and UGC from concept to post-production.</li><li>Delivered high-quality visuals tailored to digital marketing and branding strategies.</li></ul></div></section>
<section><h3>Courses</h3>
<div class="cv-job"><h4>Digital System Design (VHDL) · GUC</h4><span>Sep 2026 – Jan 2027</span></div>
<div class="cv-job"><h4>Media Engineering (MATLAB, Blender) · GUC</h4><span>Sep 2026 – Jan 2027</span></div>
<div class="cv-job"><h4>Computer Graphics (OpenGL, C++) · GUC</h4><span>Sep 2026 – Jan 2027</span></div>
<div class="cv-job"><h4>Databases 1 (SQL) · GUC</h4><span>Sep 2026 – Jan 2027</span></div>
<div class="cv-job"><h4>Communication Networks (network protocols, HTML, CSS, JavaScript) · GUC</h4><span>Sep 2026 – Jan 2027</span></div>
<div class="cv-job"><h4>Systems Automation · Self-learned</h4><span>Sep – Dec 2026</span></div>
<div class="cv-job"><h4>Data Structures and Algorithms · GUC</h4><span>Sep 2025 – Jan 2026</span></div>
<div class="cv-job"><h4>Algorithmic Toolbox · Coursera</h4><span>Aug – Sep 2025</span></div>
<div class="cv-job"><h4>Concepts of Computer Programming (Prolog, Haskell, C) · GUC</h4><span>Mar – Jun 2025</span></div>
<div class="cv-job"><h4>Object-Oriented Programming · GUC</h4><span>Mar – Jun 2025</span></div>
<div class="cv-job"><h4>Motion Graphics · Self-learned</h4><span>Mar 2022 – May 2023</span></div>
<div class="cv-job"><h4>C# Programming · Self-learned</h4><span>Jul – Sep 2021</span></div>
<div class="cv-job"><h4>Video Editing · Self-learned</h4><span>Jun – Aug 2019</span></div></section>
<section><h3>Skills</h3><p class="cv-sub">Video &amp; content</p><p class="cv-tags"><span>Adobe Premiere Pro</span><span>After Effects</span><span>CapCut</span><span>DaVinci Resolve</span><span>Blender</span><span>UGC</span><span>Videography</span><span>Video editing</span></p><p class="cv-sub">Code</p><p class="cv-tags"><span>Visual Studio</span><span>Python</span><span>Java</span><span>C</span><span>C#</span><span>C++</span><span>Prolog</span><span>Haskell</span><span>VHDL</span><span>MATLAB</span><span>OpenGL</span><span>SQL</span><span>HTML</span><span>CSS</span><span>JavaScript</span></p></section>
<section><h3>Languages</h3><p>Arabic (native) · English (advanced) · German (beginner)</p></section>
<section><h3>Extra-curricular</h3>
<div class="cv-job"><h4>Graphics &amp; marketing member · Insider Club, GUC</h4><span>Oct 2025 – present</span><p>Designed visual content and supported marketing campaigns, event promotions and brand-aligned content.</p></div>
<div class="cv-job"><h4>Content creator, event coverage · EGYcon Summer Cosplay</h4><span>Sep 2023</span><p>Produced event coverage content focused on cosplay and fan engagement.</p></div>
<div class="cv-job"><h4>Event participant · EGYcon X</h4><span>Sep 2023</span><p>Annual event on Japanese culture and gaming, featuring tech organizations like Samsung, Intel and MSI.</p></div>
<div class="cv-job"><h4>Grant recipient &amp; project competitor · Ebhar Misr</h4><span>Sep 2022</span><p>Awarded a grant for gifted students; competed with a low-cost 3D printer project priced at $120. Supported by the Crédit Agricole Egypt Foundation, Education First Foundation, Ministry of Education and Ministry of Social Solidarity.</p></div>
<div class="cv-job"><h4>MUN organizer · El Quds International School</h4><span>Nov 2023</span><p>Organized and facilitated school MUN conferences on global issues.</p></div></section>`;
// the screen view: the portfolio page runs inside the monitor
const sv = document.createElement('div');
sv.className = 'screen-view';
sv.innerHTML = '<div class="sv-frame"></div><div class="sv-bar"><button type="button" class="sv-back">← Back to the room</button><span class="sv-hint">Scroll inside the screen</span><a class="sv-full" target="_top">Open full page ↗</a></div>';
section.appendChild(sv);
const svFrame = sv.querySelector('.sv-frame'), svBar = sv.querySelector('.sv-bar'), svFull = sv.querySelector('.sv-full');
const frames = {};
function frameFor(mode) {
  if (!frames[mode]) {
    const f = document.createElement('iframe');
    f.title = monitors.find(k => k.mode === mode).label + ' portfolio';
    f.src = new URL('?embed=1#' + mode, location.href).href;
    f.loading = 'eager';
    svFrame.appendChild(f); frames[mode] = f;
  }
  Object.entries(frames).forEach(([k, f]) => { f.hidden = k !== mode; });
  return frames[mode];
}
const corners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
function screenRect(obj, w, h) {
  const W = section.clientWidth, H = section.clientHeight;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy], i) => {
    corners[i].set(sx * w / 2, sy * h / 2, 0); obj.localToWorld(corners[i]); corners[i].project(camera);
    const px = (corners[i].x * 0.5 + 0.5) * W, py = (-corners[i].y * 0.5 + 0.5) * H;
    x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py);
  });
  return { x0, y0, x1, y1, W, H };
}
function placeOver(r, box, bar) {
  Object.assign(box.style, { left: r.x0 + 'px', top: r.y0 + 'px', width: (r.x1 - r.x0) + 'px', height: (r.y1 - r.y0) + 'px' });
  if (bar) Object.assign(bar.style, { left: Math.max(12, r.x0) + 'px', top: Math.min(r.H - 52, r.y1 + 12) + 'px', width: Math.min(r.W - 24, r.x1 - r.x0) + 'px' });
}
function placeView() {
  if (!view) return;
  if (view.type === 'screen') placeOver(screenRect(view.m.screen, SW, SH), svFrame, svBar);
  else if (view.type === 'cv') placeOver(screenRect(cvPaper, CVW, CVH), cvBox, cvBar);
  else if (view.type === 'kit') { const r = screenRect(pegFace, PBW, PBH); kitBar.style.top = Math.min(r.H - 52, r.y1 + 10) + 'px'; }
  else if (view.type === 'shelf' && hoverFig) place(figTag, hoverFig.g, hoverFig.hit.geometry.parameters.height * 1.05);
}
function enter(mode) {
  if (fly || view || root.dataset.mode !== 'home') return;
  const m = monitors.find(k => k.mode === mode);
  pop.hidden = true; showBubble(null); setHover(null); section.classList.add('flying');
  if (small()) { inside = m; flyTo(screenPose(m), 1150, () => { location.hash = mode; }); return; }
  frameFor(mode); svFull.href = '#' + mode;
  view = { type: 'screen', m };
  flyTo(screenPose(m, 0.76), 1150, () => { placeView(); sv.classList.add('on'); section.classList.add('viewing'); });
}
// the toolkit close-up: just the board, big
const kitBar = document.createElement('div');
kitBar.className = 'kit-bar';
kitBar.innerHTML = '<button type="button" class="sv-back">← Back to the room</button><span class="sv-hint">Point at a keychain to bring it closer · drag it to pull it off the board</span>';
section.appendChild(kitBar);
function enterKit() {
  if (fly || view || root.dataset.mode !== 'home') return;
  pop.hidden = true; showBubble(null); setHover(null);
  view = { type: 'kit' };
  pegTags.forEach(p => { p.amp = 0.35; });
  flyTo(kitPose(), 1100, () => { placeView(); kitBar.classList.add('on'); section.classList.add('viewing'); });
}
// the CV: zoom to the frame, then the real, scrollable CV sits on the paper
const cvView = document.createElement('div');
cvView.className = 'cv-view';
cvView.innerHTML = '<article class="cv-paper" tabindex="0" aria-label="Eyad Zein CV">' + CV_HTML + '</article><div class="sv-bar"><button type="button" class="sv-back">← Back to the room</button><span class="sv-hint">Scroll the page</span><a class="sv-full" href="Eyad_Zein_CV.pdf" download>Download PDF ↓</a></div>';
section.appendChild(cvView);
const cvBox = cvView.querySelector('.cv-paper'), cvBar = cvView.querySelector('.sv-bar');
{ const dl = cvView.querySelector('a[download]'); dl.hidden = true; fetch(dl.href, { method: 'HEAD' }).then(r => { dl.hidden = !r.ok || !/pdf/.test(r.headers.get('content-type') || ''); }).catch(() => {}); }
function enterCv() {
  if (fly || view || root.dataset.mode !== 'home') return;
  pop.hidden = true; showBubble(null); setHover(null);
  view = { type: 'cv' };
  flyTo(cvPose(), 1100, () => { placeView(); cvView.classList.add('on'); section.classList.add('viewing'); cvBox.focus({ preventScroll: true }); });
}
// the shelf close-up: point at a figure, click it to read its story
const shelfBar = document.createElement('div');
shelfBar.className = 'kit-bar';
shelfBar.innerHTML = '<button type="button" class="sv-back">← Back to the room</button><span class="sv-hint">Things I love · click a figure to hear its story</span>';
section.appendChild(shelfBar);
const figTag = document.createElement('div'); figTag.className = 'fig-tag'; section.appendChild(figTag);
let hoverFig = null;
function setFig(f) {
  if (f === hoverFig) return;
  hoverFig = f; figTag.classList.toggle('on', !!f); canvas.classList.toggle('pointer', !!f);
  if (f) figTag.textContent = FIG[f.id].label;
}
function enterShelf() {
  if (fly || view || root.dataset.mode !== 'home') return;
  pop.hidden = true; showBubble(null); setHover(null);
  view = { type: 'shelf' };
  flyTo(shelfPose(), 1100, () => { placeView(); shelfBar.classList.add('on'); section.classList.add('viewing'); });
}
function leaveView() {
  if (!view) return;
  hoverKey = null; setFig(null); pop.hidden = true; closeCreator(); shelfBar.classList.remove('on');
  sv.classList.remove('on'); kitBar.classList.remove('on'); cvView.classList.remove('on'); section.classList.remove('viewing');
  Object.assign(orbT, ORB0);   // always come back to the full room
  flyTo(homePose(orbT), 1000, () => { view = null; Object.assign(orb, ORB0); });
}
section.querySelectorAll('.sv-back').forEach(b => b.addEventListener('click', leaveView));
addEventListener('keydown', e => { if (e.key === 'Escape' && view && pop.hidden) leaveView(); });
section.querySelectorAll('[data-door]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); enter(a.dataset.door); }));

// ---------- picking ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(-2, -2);
const pickables = [...monitors.map(m => m.screen), macScreen, deskNoteHit, pHit, chairHit, roomRefs.bagHit, roomRefs.loungeHit, camBody, pegFace, cvPaper, shelfFace];
const figPick = figs.map(f => f.hit);
let hover = null;
function setHover(h) {
  const key = h ? (h.mode || h.id || h.kind) : null, prev = hover ? (hover.mode || hover.id || hover.kind) : null;
  if (key === prev) return;
  hover = h;
  canvas.classList.toggle('pointer', !!h);
  monitors.forEach(m => { const on = h && h.mode === m.mode; m.tag.classList.toggle('on', !!on); m.hot = on; });
  showBubble(h && h.kind === 'screen' ? h.mode : null);
  if (h && h.kind === 'kit') pegTags.forEach(p => { p.amp = Math.max(p.amp, 0.18); });
}
canvas.addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect();
  ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  mx = (e.clientX - r.left) / r.width - 0.5; my = (e.clientY - r.top) / r.height - 0.5;
  if (fly || view) return;
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(pickables, false)[0];
  setHover(hit ? hit.object.userData : null);
});
canvas.addEventListener('pointerleave', e => { if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.rtag,.rhot')) return; setHover(null); mx = 0; my = 0; });
canvas.addEventListener('click', e => {
  if (dragged > 6) return;
  const r = canvas.getBoundingClientRect();
  ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  if (view && view.type === 'shelf' && !fly) {
    const fh = ray.intersectObjects(figPick, false)[0];
    if (fh) { const f = figs.find(k => k.hit === fh.object); setFig(f); openPop(f.id); }
    return;
  }
  const hit = ray.intersectObjects(pickables, false)[0];
  if (!hit || view || fly) return;
  const u = hit.object.userData;
  if (u.kind === 'screen') enter(u.mode); else if (u.kind === 'hot') openPop(u.id); else if (u.kind === 'kit') enterKit(); else if (u.kind === 'cv') enterCv(); else if (u.kind === 'shelf') enterShelf();
});
// toolkit view: grab a keychain, pull it off the board and turn it around
let heldKey = null, hoverKey = null, lastKX = 0;
const kPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), kHit = new THREE.Vector3();
function keyTarget(e) {
  const r = canvas.getBoundingClientRect();
  ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  kPlane.constant = -(peg.position.z + 0.3);
  if (!ray.ray.intersectPlane(kPlane, kHit)) return null;
  return new THREE.Vector3(kHit.x - peg.position.x, kHit.y - peg.position.y + (0.03 + KH / 2) * 2.8, 0.3);
}
canvas.addEventListener('pointerdown', e => {
  if (!view || view.type !== 'kit' || fly) return;
  const r = canvas.getBoundingClientRect();
  ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(keyPick, false)[0]; if (!hit) return;
  heldKey = hit.object.userData.tag; heldKey.held = 1; heldKey.spin = 0; heldKey.spinT = 0; heldKey.tilt = 0; lastKX = e.clientX;
  heldKey.target = keyTarget(e) || heldKey.rest.clone();
  section.classList.add('holding'); canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', e => {
  if (heldKey) { const t = keyTarget(e); if (t) heldKey.target = t; heldKey.spinT += (e.clientX - lastKX) * 0.02; heldKey.tilt = THREE.MathUtils.clamp((e.clientX - lastKX) * 0.05, -0.6, 0.6); lastKX = e.clientX; return; }
  if (view && view.type === 'shelf' && !fly) {
    const r = canvas.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const fh = ray.intersectObjects(figPick, false)[0]; setFig(fh ? figs.find(k => k.hit === fh.object) : null);
    return;
  }
  if (view && view.type === 'kit' && !fly) {
    const r = canvas.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const kh = ray.intersectObjects(keyPick, false)[0]; hoverKey = kh ? kh.object.userData.tag : null;
    section.classList.toggle('grabbable', !!kh);
  }
});
const dropKey = () => { if (!heldKey) return; heldKey.held = 0; heldKey.amp = 0.4; heldKey = null; section.classList.remove('holding'); };
addEventListener('pointerup', dropKey); addEventListener('pointercancel', dropKey);
// grab the desk chair and turn it, with or without him in it
let chairDrag = null;
canvas.addEventListener('pointerdown', e => {
  if (view || fly || rig.step || e.button > 0) return;
  const r = canvas.getBoundingClientRect();
  ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  if (!ray.intersectObject(chairHit, false).length) return;
  e.stopImmediatePropagation(); dragged = 0; chairDrag = { id: e.pointerId, x: e.clientX };
  canvas.setPointerCapture(e.pointerId); section.classList.add('dragging');
});
addEventListener('pointermove', e => {
  if (!chairDrag || e.pointerId !== chairDrag.id) return;
  const dx = e.clientX - chairDrag.x; chairDrag.x = e.clientX; dragged += Math.abs(dx);
  chairSpin = THREE.MathUtils.clamp(chairSpin + dx * 0.01, -Math.PI, Math.PI);
});
const endChair = () => { if (chairDrag) { chairDrag = null; section.classList.remove('dragging'); } };
addEventListener('pointerup', endChair); addEventListener('pointercancel', endChair);
// drag to look around the room, scroll or pinch to zoom in and out
const ptrs = new Map(); let dragged = 0, pinch0 = 0, zoom0 = 1;
canvas.style.touchAction = 'none';
canvas.addEventListener('pointerdown', e => { ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); dragged = 0; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = orbT.zoom; } });
addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId); if (!p || fly || view) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; orbT.zoom = THREE.MathUtils.clamp(zoom0 * pinch0 / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), ZMIN(), ZMAX()); dragged = 99; return; }
  dragged += Math.abs(dx) + Math.abs(dy);
  if (dragged < 5) return;
  orbT.yaw = THREE.MathUtils.clamp(orbT.yaw - dx * (isPhoneView() ? 0.007 : 0.005), -YAW(), YAW());
  orbT.pitch = THREE.MathUtils.clamp(orbT.pitch + dy * 0.004, -0.3, 0.4);
  section.classList.add('dragging');
});
const endPtr = e => { ptrs.delete(e.pointerId); if (!ptrs.size) section.classList.remove('dragging'); };
addEventListener('pointerup', endPtr); addEventListener('pointercancel', endPtr);
canvas.addEventListener('wheel', e => {
  if (fly || view || root.dataset.mode !== 'home') return;
  e.preventDefault();
  orbT.zoom = THREE.MathUtils.clamp(orbT.zoom * Math.exp(e.deltaY * 0.0012), ZMIN(), ZMAX());
}, { passive: false });
const resetBtn = document.createElement('button');
resetBtn.type = 'button'; resetBtn.className = 'room-reset'; resetBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Full room';
resetBtn.addEventListener('click', () => Object.assign(orbT, ORB0));
section.appendChild(resetBtn);

// ---------- render loop ----------
let composer = null, bloom = null, baseFov = 38, noBloom = false, perfT = 0, perfN = 0, roomOnScreen = true;
function setDpr(v) { v = Math.round(THREE.MathUtils.clamp(v, 1, MAX_DPR) * 4) / 4; if (v === dpr) return; dpr = v; renderer.setPixelRatio(v); if (composer) composer.setPixelRatio(v); resize(); }
new IntersectionObserver(es => { roomOnScreen = es[0].isIntersecting; }).observe(section);
function setupComposer(w, h) {
  if (small() || noBloom) { composer = null; return; }
  if (!composer) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), 0.6, 0.5, 0.9);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }
  composer.setSize(w, h);
}
function resize() {
  const w = section.clientWidth, h = section.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  phoneExtras.visible = camera.aspect < 0.8;
  baseFov = camera.aspect < 0.8 ? 52 : 38; camera.fov = view && view.type === 'shelf' ? SHELF_FOV : baseFov;
  camera.updateProjectionMatrix();
  setupComposer(w, h);
  if (!fly && !inside) { const p = view ? (view.type === 'kit' ? kitPose() : view.type === 'cv' ? cvPose() : view.type === 'shelf' ? shelfPose() : screenPose(view.m, 0.76)) : homePose(); pose.pos.copy(p.pos); pose.tgt.copy(p.tgt); }
  scene.fog.near = homePose().pos.distanceTo(homePose().tgt) + 2.5; scene.fog.far = scene.fog.near + 7;
}
new ResizeObserver(resize).observe(section);

let mx = 0, my = 0, smx = 0, smy = 0, power = reduce ? 1 : 0, last = 0, frame = 0, started = false;
const proj = (obj, out, dy = 0) => {
  obj.getWorldPosition(tmpV); tmpV.y += dy; tmpV.project(camera);
  out.x = (tmpV.x * 0.5 + 0.5) * section.clientWidth; out.y = (-tmpV.y * 0.5 + 0.5) * section.clientHeight; out.vis = tmpV.z < 1;
  return out;
};
const pt = {};
function place(el, obj, dy) {
  proj(obj, pt, dy);
  const x = Math.round(pt.x), y = Math.round(pt.y), v = pt.vis ? '' : 'hidden';
  if (el._x !== x || el._y !== y) { el._x = x; el._y = y; el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; }
  if (el._v !== v) { el._v = v; el.style.visibility = v; }
}
monitors.forEach(m => { const a = new THREE.Object3D(); a.position.set(0, SH / 2 + 0.06, 0.02); m.group.add(a); m.anchor = a; });

function tick(now) {
  requestAnimationFrame(tick);
  const active = root.dataset.mode === 'home' && !document.hidden && roomOnScreen;
  if (!active) return;
  const t = now / 1000, dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
  frame++;
  // close-up views (toolkit, CV, shelf) render sharp at full resolution without bloom; the full room adapts its resolution to keep the motion smooth
  const close = view && view.type !== 'screen';
  perfT += dt; perfN++;
  if (perfN === 45) {
    const ft = perfT / perfN; perfT = 0; perfN = 0;
    if (close) setDpr(ft > 1 / 28 ? dpr - 0.25 : coarse ? dpr : MAX_DPR);
    else if (ft > 1 / 50) setDpr(dpr - 0.25);
    else if (ft < 1 / 58 && !coarse) setDpr(dpr + 0.25);
  }
  const still = view && !fly;
  if (!started) { started = true; hint.textContent = coarse ? 'Drag to look around · tap a screen' : 'Drag to look around · scroll to zoom · click a screen'; if (!reduce) { const p = homePose(); pose.pos.copy(p.pos).add(new THREE.Vector3(0.6, 0.5, 1.6)); pose.tgt.copy(p.tgt); flyTo(p, 2400); } }
  // power-on fade and light flicker
  if (power < 1) power = Math.min(1, power + dt * 0.7);
  const flick = power < 1 ? (Math.random() > 0.15 ? 1 : 0.35) : 1;
  glow.forEach(m => m.color.copy(m.userData.base).multiplyScalar(power * flick));
  if (window.roomMusic && window.roomMusic.playing) {   // the room breathes with the music
    const lv = window.roomMusic.level();
    ledStrip.material.color.multiplyScalar(0.7 + lv * 1.6);
    pLedMat.color.setRGB(0.23 + lv * 0.9, 0.42 + lv * 0.9, 1);
    if (frame % 2 === 0) drawPlayer(window.roomMusic.bands(16));
  } else pLedMat.color.setRGB(0.12, 0.2, 0.5);
  lights.forEach(l => { l.intensity = l.userData.base * power; });
  // animated bits
  hexes.forEach(h => { const k = 0.5 + 0.5 * Math.sin(t * 0.6 + h.ph); h.mat.color.setRGB(0.12 + 0.22 * k, 0.3 - 0.08 * k, 1).multiplyScalar(0.36 * power); });
  fans.forEach(f => { f.ring.rotation.z += dt * 2; const k = 0.5 + 0.5 * Math.sin(t * 1.3 + f.ph); f.ring.material.color.setRGB(0.22 + 0.25 * k, 0.35 * (1 - k) + 0.25, 1).multiplyScalar(0.95 * power); });
  recLed.material.color.setRGB(Math.floor(t * 1.5) % 2 ? 3 : 0.3, 0.2, 0.2);
  monitors.forEach(m => {
    m.camLed.material.color.setRGB(m.hot ? 3 : 0.25, 0.2, 0.2);
    const target = m.hot ? 0.86 : 0.74; m.screenMat.color.setScalar(THREE.MathUtils.lerp(m.screenMat.color.r, target, 0.15));
    const s = THREE.MathUtils.lerp(m.group.scale.x, m.hot ? 1.035 : 1, 0.15); m.group.scale.setScalar(s);
  });
  const every = coarse ? 6 : 3;
  if (frame % every === 0 && !(view && view.type === 'shelf')) { const m = monitors[(frame / every) % monitors.length]; if (!(still && view.type === 'screen' && view.m === m)) { m.draw(m.tex.ctx, t); m.tex.t.needsUpdate = true; } }
  const fr = k => 1 - Math.pow(1 - k, dt * 60);   // frame-rate independent smoothing
  pegTags.forEach(p => {
    if (p.held) {
      p.pivot.position.lerp(p.target, fr(0.25)); p.pivot.scale.setScalar(THREE.MathUtils.lerp(p.pivot.scale.x, 2.8, fr(0.15)));
      p.spin += (p.spinT - p.spin) * fr(0.12); p.pivot.rotation.set(0.1 * Math.sin(t * 1.7), p.spin + 0.25 * Math.sin(t * 1.2), p.tilt * 0.6);
      p.tilt *= Math.pow(0.9, dt * 60); return;
    }
    p.amp = Math.max(0.03, p.amp * Math.pow(0.985, dt * 60));
    const hov = p === hoverKey && view && view.type === 'kit';
    if (hov) { if (!p.up) p.up = p.rest.clone().add(new THREE.Vector3(0, 0.05, 0.14)); p.pivot.position.lerp(p.up, fr(0.2)); p.pivot.scale.setScalar(THREE.MathUtils.lerp(p.pivot.scale.x, 1.9, fr(0.2))); p.pivot.rotation.set(0, 0, p.pivot.rotation.z * 0.8); return; }
    p.pivot.position.lerp(p.rest, fr(0.18)); p.pivot.scale.setScalar(THREE.MathUtils.lerp(p.pivot.scale.x, 1, fr(0.18)));
    p.pivot.rotation.x *= Math.pow(0.85, dt * 60); p.pivot.rotation.y *= Math.pow(0.85, dt * 60); p.pivot.rotation.z = Math.sin(t * 2.1 + p.ph) * p.amp;
  });
  figs.forEach(f => {
    const on = f === hoverFig && view && view.type === 'shelf';
    f.s = THREE.MathUtils.lerp(f.s, on ? 1.18 : 1, fr(0.18)); f.g.scale.setScalar(f.s);
    f.g.position.set(f.base.x, f.base.y + (f.s - 1) * 0.08, f.base.z + (f.s - 1) * 0.35);
    f.g.rotation.y = on ? Math.sin(t * 1.6) * 0.25 : f.g.rotation.y * 0.9;
  });
  figSpin.forEach(b => { b.rotation.y += dt * 0.3; });
  { const want = view && view.type === 'shelf' ? SHELF_FOV : baseFov; if (Math.abs(camera.fov - want) > 0.01) { camera.fov += (want - camera.fov) * 0.08; camera.updateProjectionMatrix(); } }
  updateRig(t, dt);
  // camera
  if (fly) {
    const k = Math.min(1, (now - fly.t0) / fly.ms), e = ease(k);
    pose.pos.lerpVectors(fly.from.pos, fly.to.pos, e); pose.tgt.lerpVectors(fly.from.tgt, fly.to.tgt, e);
    if (k >= 1) { const f = fly; fly = null; f.done && f.done(); }
  }
  if (!fly && !view && !inside && started) {
    const k = 1 - Math.pow(0.88, dt * 60); orb.yaw += (orbT.yaw - orb.yaw) * k; orb.pitch += (orbT.pitch - orb.pitch) * k; orb.zoom += (orbT.zoom - orb.zoom) * k;
    const p = homePose(); pose.pos.copy(p.pos); pose.tgt.copy(p.tgt);
  }
  resetBtn.classList.toggle('on', !view && !fly && (Math.abs(orbT.yaw) + Math.abs(orbT.pitch) + Math.abs(orbT.zoom - 1)) > 0.04);
  smx += (mx - smx) * 0.05; smy += (my - smy) * 0.05;
  const par = fly || inside || view ? 0 : 1;
  camera.position.copy(pose.pos).add(tmpV.set(smx * 0.45 * par, -smy * 0.2 * par, 0));
  camera.lookAt(pose.tgt);
  // overlays
  const showUi = !fly && !inside && !view;
  section.classList.toggle('flying', !showUi);
  if (showUi) {
    monitors.forEach(m => place(m.tag, m.anchor, 0.06));
    Object.values(HOT).forEach(h => place(h.el, h.obj || pegFace, h.obj === cvPaper ? CVH / 2 + 0.05 : h.obj === shelfFace ? 0.35 : h.obj ? 0 : PBH / 2 + 0.06));
    if (bubbleMode) { const m = monitors.find(k => k.mode === bubbleMode); place(bubble, m.anchor, 0.02); }
  }
  if (still) placeView();
  if (still && frame % 3 && view.type !== 'shelf') return;   // the room is a backdrop while a page or the toolkit is open
  if (window.__dbgCam) { const c = window.__dbgCam; camera.position.set(...c[0]); camera.lookAt(...c[1]); }
  if (composer && !(view && view.type !== 'screen')) composer.render(); else renderer.render(scene, camera);
}
requestAnimationFrame(tick);
{ // most of the room never moves: skip recomputing those matrices every frame
  const rigObjs = []; body.traverse(o => rigObjs.push(o));
  const moving = new Set([...monitors.map(m => m.group), ...fans.map(f => f.ring), ...rigObjs, seat, roomRefs.gtr, headset, ...pegTags.map(p => p.pivot), ...figs.map(f => f.g), ...figSpin]);
  scene.updateMatrixWorld(true);
  scene.traverse(o => { if (!moving.has(o) && !o.isLight && !o.isCamera && o !== scene) { o.updateMatrix(); o.matrixAutoUpdate = false; } });
}

// coming back to the room: pull the camera out of the screen we entered
new MutationObserver(() => {
  if (root.dataset.mode !== 'home') {
    if (view) { view = null; fly = null; sv.classList.remove('on'); kitBar.classList.remove('on'); cvView.classList.remove('on'); Object.assign(orb, ORB0); Object.assign(orbT, ORB0); section.classList.remove('viewing', 'flying'); const p = homePose(); pose.pos.copy(p.pos); pose.tgt.copy(p.tgt); }
    return;
  }
  resize();
  if (inside) {
    const p = screenPose(inside); pose.pos.copy(p.pos); pose.tgt.copy(p.tgt);
    flyTo(homePose(), 1100, () => { inside = null; });
  }
}).observe(root, { attributes: true, attributeFilter: ['data-mode'] });
