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
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  hint.textContent = 'Pick a portfolio below';
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.25 : 1.6));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.55;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x03050a);
scene.fog = new THREE.Fog(0x03050a, 6, 13);
const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 40);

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
const rug = add(new THREE.CircleGeometry(1.5, 64), M(0x1a2442, 0.95), 0.2, 0.003, 1.1);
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

// ---------- tool pegboard: a keychain per tool, stickers for what I do (click it to zoom in) ----------
const DEV = 'https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/', SI = 'https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/';
const ICON = {
  'Premiere Pro': DEV + 'premierepro/premierepro-original.svg', 'After Effects': DEV + 'aftereffects/aftereffects-original.svg',
  'DaVinci Resolve': [SI + 'davinciresolve.svg', '#233A51'], 'Photoshop': DEV + 'photoshop/photoshop-original.svg',
  'Canva': DEV + 'canva/canva-original.svg', 'Buffer': [SI + 'buffer.svg', '#231F20'], 'Notion': DEV + 'notion/notion-original.svg',
  'VS Code': DEV + 'vscode/vscode-original.svg', 'Visual Studio': DEV + 'visualstudio/visualstudio-original.svg',
  'GitHub': DEV + 'github/github-original.svg', 'Claude': DEV + 'claude/claude-original.svg', 'Python': DEV + 'python/python-original.svg',
  'JavaScript': DEV + 'javascript/javascript-original.svg', 'C++': DEV + 'cplusplus/cplusplus-original.svg',
  'OpenGL': DEV + 'opengl/opengl-original.svg', 'HTML': DEV + 'html5/html5-original.svg', 'CSS': DEV + 'css3/css3-original.svg'
};
const KIT = [
  { title: 'Video editing', accent: '#5B8CFF', tags: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut'],
    skills: ['Storytelling cuts', 'Color grading', 'Motion graphics', 'Sound design', 'Music sync', 'AI video', 'Podcasts', 'Documentaries'] },
  { title: 'Content creation', accent: '#F5B95B', tags: ['Photoshop', 'Canva', 'Buffer', 'Notion'],
    skills: ['Hooks & scripts', 'Shooting & directing', 'Lighting setups', 'Campaigns', 'Content strategy', 'Thumbnails', 'Captions', 'Posting calendars'] },
  { title: 'Code', accent: '#9CC0FF', tags: ['VS Code', 'Visual Studio', 'GitHub', 'Claude', 'Python', 'JavaScript', 'C++', 'OpenGL', 'HTML', 'CSS'],
    skills: ['TypeScript', 'Node.js', 'SQL', 'Three.js', 'Web design', 'Full-stack apps', 'Real-time systems', '3D graphics'] }
];
const PBW = 1.4, PBH = 1.25, COLW = PBW / 3, ROW = 0.165, PEG0 = 0.45;
const peg = new THREE.Group(); peg.position.set(1.74, 1.76, -0.835); scene.add(peg);
const pegC = canvasTex(1400, 1250);
const PX = x => (x + PBW / 2) * 1000, PY = y => (PBH / 2 - y) * 1000;
const STICK = ['#EEF2FA', '#C9DAFF', '#FFE3A3', '#D9CCFF', '#BFF0DA'];
{
  const x = pegC.ctx;
  x.fillStyle = '#10141f'; x.fillRect(0, 0, 1400, 1250);
  x.fillStyle = '#05070c';
  for (let gy = 22; gy < 1250; gy += 30) for (let gx = 22; gx < 1400; gx += 30) { x.beginPath(); x.arc(gx, gy, 4.5, 0, 7); x.fill(); }
  KIT.forEach((k, ci) => {
    const cx = (ci + 0.5) * 1400 / 3, rows = Math.ceil(k.tags.length / 3);
    // section header plate
    x.fillStyle = '#05070d'; x.beginPath(); x.roundRect(cx - 200, 26, 400, 70, 12); x.fill();
    x.fillStyle = k.accent; x.fillRect(cx - 200, 90, 400, 6);
    x.fillStyle = '#eef2fa'; x.font = '700 30px Unbounded, Archivo, system-ui, sans-serif'; x.textAlign = 'center';
    x.fillText(k.title.toUpperCase(), cx, 72);
    if (ci) { x.fillStyle = 'rgba(156,192,255,.1)'; x.fillRect(ci * 1400 / 3 - 2, 120, 4, 1100); }
    // stickers: what I do with these tools
    let y = PY(PEG0 - (rows - 1) * ROW - 0.17) + 34;
    x.fillStyle = k.accent; x.font = '700 19px JetBrains Mono, monospace'; x.fillText('WHAT I CAN DO', cx, y); y += 22;
    x.font = '700 23px Archivo, system-ui, sans-serif'; x.textAlign = 'left';
    let lx = cx - 205, line = [];
    const flush = () => {
      const wsum = line.reduce((a, l) => a + l.w, 0) + (line.length - 1) * 10; let px = cx - wsum / 2;
      line.forEach((l, i) => {
        x.save(); x.translate(px + l.w / 2, y + 23); x.rotate(((ci * 7 + i * 3 + l.w) % 7 - 3) * 0.012);
        x.fillStyle = 'rgba(0,0,0,.35)'; x.beginPath(); x.roundRect(-l.w / 2 + 2, -21, l.w, 46, 23); x.fill();
        x.fillStyle = STICK[(ci * 2 + i + Math.round(l.w)) % STICK.length]; x.beginPath(); x.roundRect(-l.w / 2, -23, l.w, 46, 23); x.fill();
        x.fillStyle = '#0b1224'; x.fillText(l.t, -l.w / 2 + 18, 8); x.restore();
        px += l.w + 10;
      });
      y += 56; line = []; lx = cx - 205;
    };
    k.skills.forEach(t => { const w = x.measureText(t).width + 36; if (lx + w > cx + 205 && line.length) flush(); line.push({ t, w }); lx += w + 10; });
    if (line.length) flush();
  });
  pegC.t.needsUpdate = true;
}
add(RB(PBW + 0.05, PBH + 0.05, 0.025, 0.012), M(0x0a0c16, 0.6, 0.2), 0, 0, -0.012, peg);
const pegFace = add(new THREE.PlaneGeometry(PBW, PBH), new THREE.MeshStandardMaterial({ map: pegC.t, roughness: 1, emissiveMap: pegC.t, emissive: 0xffffff, emissiveIntensity: 0.2 }), 0, 0, 0.002, peg);
pegFace.userData = { kind: 'kit' };
const pegTags = [];
function keychainTexture(name, accent) {
  const c = canvasTex(256, 300), x = c.ctx;
  const base = () => {
    x.clearRect(0, 0, 256, 300);
    x.fillStyle = '#f6f8fc'; x.beginPath(); x.roundRect(0, 0, 256, 300, 34); x.fill();
    x.fillStyle = '#0b1224'; let size = 30; x.font = '700 ' + size + 'px Archivo, system-ui, sans-serif'; x.textAlign = 'center';
    while (x.measureText(name).width > 226 && size > 18) { size -= 2; x.font = '700 ' + size + 'px Archivo, system-ui, sans-serif'; }
    x.fillText(name, 128, 270);
  };
  base();
  const src = ICON[name];
  if (!src) { // no public icon: a bold monogram instead
    x.fillStyle = '#0b1224'; x.beginPath(); x.roundRect(53, 34, 150, 150, 36); x.fill();
    x.fillStyle = '#fff'; x.font = '800 64px Unbounded, Archivo, sans-serif'; x.fillText(name.replace(/[^A-Z]/g, '').slice(0, 2) || name.slice(0, 2), 128, 133);
  } else {
    const url = Array.isArray(src) ? src[0] : src, tint = Array.isArray(src) ? src[1] : null;
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (tint) {
        const o = document.createElement('canvas'); o.width = o.height = 150; const ox = o.getContext('2d');
        ox.drawImage(img, 0, 0, 150, 150); ox.globalCompositeOperation = 'source-in'; ox.fillStyle = tint; ox.fillRect(0, 0, 150, 150);
        x.drawImage(o, 53, 34, 150, 150);
      } else x.drawImage(img, 53, 34, 150, 150);
      c.t.needsUpdate = true;
    };
    img.src = url;
  }
  c.t.needsUpdate = true; return c.t;
}
KIT.forEach((k, ci) => {
  const colX = (ci - 1) * COLW;
  k.tags.forEach((name, i) => {
    const px = colX + ((i % 3) - 1) * 0.142, py = PEG0 - Math.floor(i / 3) * ROW;
    add(new THREE.CylinderGeometry(0.0055, 0.0055, 0.045, 8), M(0xb7c0d6, 0.3, 0.8), px, py, 0.02, peg).rotation.x = Math.PI / 2;
    const pivot = new THREE.Group(); pivot.position.set(px, py, 0.034); peg.add(pivot);
    add(new THREE.TorusGeometry(0.013, 0.003, 8, 20), M(0xd5dcec, 0.2, 0.95), 0, -0.011, 0, pivot);
    add(new THREE.TorusGeometry(0.006, 0.0022, 6, 14), M(0xd5dcec, 0.2, 0.95), 0, -0.027, 0, pivot).rotation.y = Math.PI / 2;
    add(RB(0.104, 0.122, 0.012, 0.016), M(0xdfe4ee, 0.45, 0.05), 0, -0.097, 0, pivot);
    add(new THREE.PlaneGeometry(0.096, 0.1125), new THREE.MeshStandardMaterial({ map: keychainTexture(name, k.accent), transparent: true, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.07 }), 0, -0.097, 0.0065, pivot);
    pegTags.push({ pivot, ph: ci * 1.7 + i * 0.9, amp: 0.03 });
  });
});
{ // little figures on ledges under the two creative sections
  [-COLW, 0].forEach(x => add(RB(0.36, 0.014, 0.07, 0.005), M(0x1a2033, 0.5, 0.3), x, -0.5, 0.04, peg));
  const clap = new THREE.Group(); clap.position.set(-COLW, -0.447, 0.05); clap.rotation.y = 0.3; peg.add(clap);
  add(RB(0.13, 0.085, 0.016, 0.004), M(0x111522, 0.5), 0, 0, 0, clap);
  add(RB(0.135, 0.022, 0.016, 0.004), M(0xeef2fa, 0.5), -0.002, 0.058, 0, clap).rotation.z = 0.25;
  [-0.04, 0, 0.04].forEach(x => add(new THREE.BoxGeometry(0.018, 0.022, 0.017), M(0x111522, 0.5), x, 0.058 + x * 0.25, 0, clap).rotation.z = 0.25);
  const cam = new THREE.Group(); cam.position.set(0, -0.457, 0.05); cam.rotation.y = -0.35; peg.add(cam);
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
add(new THREE.BoxGeometry(2.4, 0.012, 0.012), E(0x3b6bff, 2.4), 0, 0.775, -0.42);   // LED strip behind monitors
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
add(new THREE.CylinderGeometry(0.04, 0.036, 0.1, 24), M(0xdfe6f5, 0.4), -0.42, 0.82, 0.3);       // mug
add(new THREE.TorusGeometry(0.025, 0.007, 8, 16), M(0xdfe6f5, 0.4), -0.38, 0.82, 0.3).rotation.y = Math.PI / 2;

// ---------- monitors ----------
const SW = 0.74, SH = 0.416;
const monitors = [];
function makeMonitor(mode, label, num, x, z, rotY, draw) {
  const g = new THREE.Group(); g.position.set(x, 1.2, z); g.rotation.y = rotY; scene.add(g);
  add(RB(SW + 0.035, SH + 0.035, 0.03, 0.012), M(0x0a0c14, 0.4, 0.35), 0, 0, 0, g);
  const tex = canvasTex(1024, 576);
  const screenMat = new THREE.MeshBasicMaterial({ map: tex.t, toneMapped: false, color: new THREE.Color(0.82, 0.82, 0.82) });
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
add(RB(0.32, 0.012, 0.22, 0.006), M(0xb9c2d6, 0.3, 0.85), 0, 0, 0, mac);
const lid = new THREE.Group(); lid.position.set(0, 0.006, -0.11); lid.rotation.x = -0.28; mac.add(lid);
add(RB(0.32, 0.21, 0.006, 0.006), M(0xb9c2d6, 0.3, 0.85), 0, 0.105, 0, lid);
const macTex = canvasTex(640, 420);
const macScreen = add(new THREE.PlaneGeometry(0.3, 0.19), new THREE.MeshBasicMaterial({ map: macTex.t, toneMapped: false, color: new THREE.Color(0.85, 0.85, 0.85) }), 0, 0.107, 0.0035, lid);
macScreen.userData = { kind: 'hot', id: 'about' };

// ---------- PC tower ----------
const pc = new THREE.Group(); pc.position.set(1.55, 0.29, -0.05); scene.add(pc);
const pcBody = add(RB(0.26, 0.58, 0.5, 0.015), M(0x0b0e18, 0.35, 0.45), 0, 0, 0, pc);
add(new THREE.PlaneGeometry(0.44, 0.5), E(0x3a2fb6, 0.4), -0.12, 0, 0, pc).rotation.y = -Math.PI / 2;   // inner glow behind glass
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

// ---------- softbox (the soft key light) ----------
const softG = new THREE.Group(); softG.position.set(-2.4, 0, -0.1); softG.rotation.y = 1.15; scene.add(softG);
for (let i = 0; i < 3; i++) {
  const a = i / 3 * Math.PI * 2, leg = add(new THREE.CylinderGeometry(0.008, 0.008, 0.5, 8), M(0x2a3040, 0.4, 0.7), Math.cos(a) * 0.12, 0.22, Math.sin(a) * 0.12, softG);
  leg.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
}
add(new THREE.CylinderGeometry(0.011, 0.013, 1.3, 8), M(0x2a3040, 0.4, 0.7), 0, 0.65, 0, softG);
const box = add(new THREE.CylinderGeometry(0.36, 0.08, 0.32, 8, 1, true), M(0x0d1020, 0.85, 0.05, { side: THREE.DoubleSide }), 0, 1.38, -0.06, softG);
box.rotation.x = -Math.PI / 2;
const diff = add(new THREE.CircleGeometry(0.355, 8), E(0xfff0d8, 0.55), 0, 1.38, 0.1, softG);

// ---------- chair and Eyad, seen from behind ----------
const seat = new THREE.Group(); seat.position.set(0.16, 0, 1.02); seat.rotation.y = -0.16; scene.add(seat);
const leather = M(0x0f1322, 0.42, 0.1), trim = M(0x2f5bea, 0.45, 0.1), metal = M(0x161a28, 0.35, 0.75);
const hoodie = M(0x1a2238, 0.85), skin = M(0xb98466, 0.65), hair = M(0x120e0c, 0.9);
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
const person = new THREE.Group(); person.position.set(0, 0.03, -0.1); person.rotation.x = -0.1; seat.add(person);
add(RB(0.42, 0.5, 0.25, 0.11), hoodie, 0, 0.88, 0.06, person);
const shoulders = add(new THREE.CapsuleGeometry(0.105, 0.3, 8, 16), hoodie, 0, 1.17, 0.06, person);
shoulders.rotation.z = Math.PI / 2;
const hood = add(new THREE.TorusGeometry(0.11, 0.05, 10, 24), M(0x151b2e, 0.9), 0, 1.25, 0.13, person);
hood.rotation.x = -1.15;
// arms reaching to keyboard and mouse
[[-0.24, -0.25, 0.75], [0.24, 0.12, 0.78]].forEach(([sx, hx, hy]) => {
  const a = new THREE.Vector3(sx, 1.12, 0.03), b = new THREE.Vector3(hx - 0.3, hy + 0.02, -0.72);
  const dir = b.clone().sub(a), len = dir.length();
  const arm = add(new THREE.CapsuleGeometry(0.055, len - 0.11, 6, 12), hoodie, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, person);
  arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
});
add(new THREE.CylinderGeometry(0.045, 0.05, 0.09, 12), skin, 0, 1.29, 0.04, person);
const head = new THREE.Group(); head.position.set(0, 1.42, 0.03); person.add(head);
add(new THREE.SphereGeometry(0.105, 32, 24), skin, 0, 0, 0, head);
add(new THREE.SphereGeometry(0.113, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.62), hair, 0, 0.01, 0.008, head).rotation.x = 0.35;
[-1, 1].forEach(s => add(new THREE.SphereGeometry(0.022, 12, 10), skin, s * 0.104, -0.01, 0, head));
add(new THREE.TorusGeometry(0.125, 0.013, 8, 40, Math.PI), M(0x0f1220, 0.35, 0.5), 0, 0.005, -0.005, head);
[-1, 1].forEach(s => {
  const cup = add(new THREE.CylinderGeometry(0.048, 0.048, 0.04, 24), M(0x0f1220, 0.4, 0.4), s * 0.125, -0.02, 0, head);
  cup.rotation.z = Math.PI / 2;
  add(new THREE.TorusGeometry(0.044, 0.005, 8, 32), E(0x3b6bff, 2.2), s * 0.147, -0.02, 0, head).rotation.y = Math.PI / 2;
});
head.children.forEach(m => { if (m.isMesh) m.userData = {}; });

// ---------- lights ----------
L(new THREE.HemisphereLight(0xa4abcf, 0x2a2018, 1.6));
L(new THREE.AmbientLight(0x3a4670, 0.55));
L(new THREE.PointLight(0xffe2bf, 5, 9, 1.6)).position.set(0.2, 3.2, 2.2);   // soft room fill from above
RectAreaLightUniformsLib.init();
monitors.forEach(m => {
  const ral = new THREE.RectAreaLight(0x8fb0ff, 2.4, SW, SH);
  const wp = new THREE.Vector3(), n = new THREE.Vector3(0, 0, 1);
  m.screen.getWorldPosition(wp); n.applyQuaternion(m.group.quaternion);
  ral.position.copy(wp).addScaledVector(n, 0.02); ral.lookAt(wp.clone().add(n));
  m.ral = L(ral);
});
{ // softbox key: big, soft, slightly warm
  const key = new THREE.RectAreaLight(0xffe6c4, 14, 0.62, 0.62);
  diff.getWorldPosition(key.position); key.lookAt(0.15, 1.05, 0.6); L(key);
}
const warm = L(new THREE.DirectionalLight(0xffc27a, 1.5)); warm.position.set(3.2, 2.6, 2.4); warm.target.position.set(0, 0.9, 0); scene.add(warm.target);
L(new THREE.PointLight(0xffb85c, 4, 5, 2)).position.set(0.5, 2.5, 2.1);
L(new THREE.PointLight(0x3b6bff, 3.2, 3.6, 2)).position.set(0, 0.95, -0.7);
L(new THREE.PointLight(0x6b4bff, 2.5, 3, 2)).position.set(-0.1, 2.3, -0.55);
L(new THREE.PointLight(0x5b3bff, 1.1, 1.4, 2)).position.set(1.35, 0.4, 0.1);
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
  x.fillStyle = '#eef2fa'; x.fillRect(16, 16, 480, 544);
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
Object.entries(HOT).forEach(([id, h]) => {
  const b = document.createElement('button');
  b.className = 'rhot'; b.type = 'button'; b.innerHTML = '<span>' + h.label + '</span>';
  b.setAttribute('aria-label', h.label);
  b.addEventListener('click', () => id === 'kit' ? enterKit() : id === 'cv' ? enterCv() : openPop(id));
  tagsEl.appendChild(b); h.el = b;
});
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
  const h = HOT[id];
  popT.textContent = h.title; popB.innerHTML = h.body; pop.hidden = false;
  document.getElementById('roomPopX').focus({ preventScroll: true });
}
document.getElementById('roomPopX').addEventListener('click', () => { pop.hidden = true; });
addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) pop.hidden = true; });

// ---------- camera poses ----------
const tmpV = new THREE.Vector3();
const pose = { pos: new THREE.Vector3(), tgt: new THREE.Vector3() };
const ORB0 = { yaw: 0, pitch: 0, zoom: 1 }, orb = { ...ORB0 }, orbT = { ...ORB0 };
const sph = new THREE.Spherical();
function homePose(o = orb) {
  const aspect = camera.aspect, v = THREE.MathUtils.degToRad(camera.fov), tanH = Math.tan(v / 2);
  const tgt = new THREE.Vector3(0.12, 1.08, -0.15);
  const d = Math.max(1.5 / tanH, 0.95 / (tanH * aspect), 2.3) * o.zoom;
  sph.setFromVector3(new THREE.Vector3(-0.2, 0.42, 1).normalize());
  sph.theta += o.yaw; sph.phi = THREE.MathUtils.clamp(sph.phi - o.pitch, 0.75, 1.5);
  return { pos: tgt.clone().add(new THREE.Vector3().setFromSpherical(sph).multiplyScalar(d)), tgt };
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
<div class="cv-job"><h4>Concepts of Computer Programming (Prolog, Haskell, C) · GUC</h4><span>Mar – Jun 2025</span></div>
<div class="cv-job"><h4>Algorithmic Toolbox · Coursera</h4><span>Aug – Sep 2025</span></div>
<div class="cv-job"><h4>Motion Graphics · Self-learned</h4><span>Mar 2022 – May 2023</span></div>
<div class="cv-job"><h4>C# Programming · Self-learned</h4><span>Jul – Sep 2021</span></div>
<div class="cv-job"><h4>Video Editing · Self-learned</h4><span>Jun – Aug 2019</span></div></section>
<section><h3>Skills</h3><p class="cv-tags"><span>Adobe Premiere Pro</span><span>After Effects</span><span>CapCut</span><span>DaVinci Resolve</span><span>UGC</span><span>Videography</span><span>Video editing</span><span>Visual Studio</span><span>Python</span><span>Java</span><span>C</span><span>C#</span><span>Prolog</span><span>Haskell</span></p></section>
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
kitBar.innerHTML = '<button type="button" class="sv-back">← Back to the room</button><span class="sv-hint">Every keychain is a tool I use · the stickers are what I do with them</span>';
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
function leaveView() {
  if (!view) return;
  sv.classList.remove('on'); kitBar.classList.remove('on'); cvView.classList.remove('on'); section.classList.remove('viewing');
  Object.assign(orbT, ORB0);   // always come back to the full room
  flyTo(homePose(orbT), 1000, () => { view = null; Object.assign(orb, ORB0); });
}
section.querySelectorAll('.sv-back').forEach(b => b.addEventListener('click', leaveView));
addEventListener('keydown', e => { if (e.key === 'Escape' && view && pop.hidden) leaveView(); });
section.querySelectorAll('[data-door]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); enter(a.dataset.door); }));

// ---------- picking ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(-2, -2);
const pickables = [...monitors.map(m => m.screen), macScreen, camBody, pegFace, cvPaper];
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
  const hit = ray.intersectObjects(pickables, false)[0];
  if (!hit || view || fly) return;
  const u = hit.object.userData;
  if (u.kind === 'screen') enter(u.mode); else if (u.kind === 'hot') openPop(u.id); else if (u.kind === 'kit') enterKit(); else if (u.kind === 'cv') enterCv();
});
// drag to look around the room, scroll or pinch to zoom in and out
const ptrs = new Map(); let dragged = 0, pinch0 = 0, zoom0 = 1;
canvas.style.touchAction = 'none';
canvas.addEventListener('pointerdown', e => { ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); dragged = 0; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = orbT.zoom; } });
addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId); if (!p || fly || view) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; orbT.zoom = THREE.MathUtils.clamp(zoom0 * pinch0 / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), 0.45, 1.3); dragged = 99; return; }
  dragged += Math.abs(dx) + Math.abs(dy);
  if (dragged < 5) return;
  orbT.yaw = THREE.MathUtils.clamp(orbT.yaw - dx * 0.005, -0.8, 0.8);
  orbT.pitch = THREE.MathUtils.clamp(orbT.pitch + dy * 0.004, -0.3, 0.4);
  section.classList.add('dragging');
});
const endPtr = e => { ptrs.delete(e.pointerId); if (!ptrs.size) section.classList.remove('dragging'); };
addEventListener('pointerup', endPtr); addEventListener('pointercancel', endPtr);
canvas.addEventListener('wheel', e => {
  if (fly || view || root.dataset.mode !== 'home') return;
  e.preventDefault();
  orbT.zoom = THREE.MathUtils.clamp(orbT.zoom * Math.exp(e.deltaY * 0.0012), 0.45, 1.3);
}, { passive: false });
const resetBtn = document.createElement('button');
resetBtn.type = 'button'; resetBtn.className = 'room-reset'; resetBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Full room';
resetBtn.addEventListener('click', () => Object.assign(orbT, ORB0));
section.appendChild(resetBtn);

// ---------- render loop ----------
let composer = null, bloom = null;
function setupComposer(w, h) {
  if (small()) { composer = null; return; }
  if (!composer) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), 0.75, 0.55, 0.85);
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
  camera.fov = camera.aspect < 0.8 ? 52 : 38;
  camera.updateProjectionMatrix();
  setupComposer(w, h);
  if (!fly && !inside) { const p = view ? (view.type === 'kit' ? kitPose() : view.type === 'cv' ? cvPose() : screenPose(view.m, 0.76)) : homePose(); pose.pos.copy(p.pos); pose.tgt.copy(p.tgt); }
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
function place(el, obj, dy) { proj(obj, pt, dy); el.style.transform = 'translate(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px)'; el.style.visibility = pt.vis ? '' : 'hidden'; }
monitors.forEach(m => { const a = new THREE.Object3D(); a.position.set(0, SH / 2 + 0.06, 0.02); m.group.add(a); m.anchor = a; });

function tick(now) {
  requestAnimationFrame(tick);
  const active = root.dataset.mode === 'home' && !document.hidden;
  if (!active) return;
  const t = now / 1000, dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
  frame++;
  const still = view && !fly;
  if (!started) { started = true; hint.textContent = coarse ? 'Drag to look around · tap a screen' : 'Drag to look around · scroll to zoom · click a screen'; if (!reduce) { const p = homePose(); pose.pos.copy(p.pos).add(new THREE.Vector3(0.6, 0.5, 1.6)); pose.tgt.copy(p.tgt); flyTo(p, 2400); } }
  // power-on fade and light flicker
  if (power < 1) power = Math.min(1, power + dt * 0.7);
  const flick = power < 1 ? (Math.random() > 0.15 ? 1 : 0.35) : 1;
  glow.forEach(m => m.color.copy(m.userData.base).multiplyScalar(power * flick));
  lights.forEach(l => { l.intensity = l.userData.base * power; });
  // animated bits
  hexes.forEach(h => { const k = 0.5 + 0.5 * Math.sin(t * 0.6 + h.ph); h.mat.color.setRGB(0.12 + 0.22 * k, 0.3 - 0.08 * k, 1).multiplyScalar(0.36 * power); });
  fans.forEach(f => { f.ring.rotation.z += dt * 2; const k = 0.5 + 0.5 * Math.sin(t * 1.3 + f.ph); f.ring.material.color.setRGB(0.22 + 0.25 * k, 0.35 * (1 - k) + 0.25, 1).multiplyScalar(0.95 * power); });
  recLed.material.color.setRGB(Math.floor(t * 1.5) % 2 ? 3 : 0.3, 0.2, 0.2);
  monitors.forEach(m => {
    m.camLed.material.color.setRGB(m.hot ? 3 : 0.25, 0.2, 0.2);
    const target = m.hot ? 1.0 : 0.82; m.screenMat.color.setScalar(THREE.MathUtils.lerp(m.screenMat.color.r, target, 0.15));
    const s = THREE.MathUtils.lerp(m.group.scale.x, m.hot ? 1.035 : 1, 0.15); m.group.scale.setScalar(s);
  });
  if (frame % 2 === 0) monitors.forEach(m => { if (still && view.type === 'screen' && view.m === m) return; m.draw(m.tex.ctx, t); m.tex.t.needsUpdate = true; });
  pegTags.forEach(p => { p.amp = Math.max(0.03, p.amp * 0.985); p.pivot.rotation.z = Math.sin(t * 2.1 + p.ph) * p.amp; });
  // Eyad looks at the screen you hover
  const look = hover && hover.kind === 'screen' ? { dev: 0.45, video: 0, content: -0.45 }[hover.mode] : Math.sin(t * 0.3) * 0.08;
  head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, look, 0.06);
  head.rotation.x = Math.sin(t * 1.1) * 0.015;
  // camera
  if (fly) {
    const k = Math.min(1, (now - fly.t0) / fly.ms), e = ease(k);
    pose.pos.lerpVectors(fly.from.pos, fly.to.pos, e); pose.tgt.lerpVectors(fly.from.tgt, fly.to.tgt, e);
    if (k >= 1) { const f = fly; fly = null; f.done && f.done(); }
  }
  if (!fly && !view && !inside && started) {
    const k = 0.12; orb.yaw += (orbT.yaw - orb.yaw) * k; orb.pitch += (orbT.pitch - orb.pitch) * k; orb.zoom += (orbT.zoom - orb.zoom) * k;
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
    Object.values(HOT).forEach(h => place(h.el, h.obj || pegFace, h.obj === cvPaper ? CVH / 2 + 0.05 : h.obj ? 0 : PBH / 2 + 0.06));
    if (bubbleMode) { const m = monitors.find(k => k.mode === bubbleMode); place(bubble, m.anchor, 0.02); }
  }
  if (still) placeView();
  if (still && frame % 3) return;   // the room is a backdrop while a page or the toolkit is open
  if (composer) composer.render(); else renderer.render(scene, camera);
}
requestAnimationFrame(tick);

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
