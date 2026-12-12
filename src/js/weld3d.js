// Model 3D sambungan T dengan las fillet, dibuat prosedural (tanpa file eksternal).
// Satuan: milimeter. Sumbu X = arah pengelasan, Y = atas, Z = ke arah penonton.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import gsap from 'gsap';

const W = 5;        // setengah tebal web plate (tebal 10 mm)
const LEG = 10;     // ukuran kaki las fillet (leg) 10 mm
const L = 260;      // panjang benda uji

const SQ = Math.SQRT1_2;

// ---------- tekstur prosedural ----------
export function noiseCanvas(w, h, base, speck, draw, lines = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h * 0.05; i++) {
    g.fillStyle = speck[(Math.random() * speck.length) | 0];
    g.globalAlpha = Math.random() * 0.35;
    g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  g.globalAlpha = 1;
  // goresan gerinda halus
  g.strokeStyle = '#ffffff10';
  for (let i = 0; i < (lines ? 60 : 0); i++) {
    g.beginPath();
    const y = Math.random() * h;
    g.moveTo(0, y); g.lineTo(w, y + (Math.random() - 0.5) * 20);
    g.stroke();
  }
  if (draw) draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// pita warna "heat tint" di dekat las (jerami → biru → abu)
export function tintBand(g, w, h, from, to) {
  // kuat di `from` (dekat las), memudar ke arah `to`
  const grad = g.createLinearGradient(0, h * from, 0, h * to);
  grad.addColorStop(0, 'rgba(50,36,28,0.8)');
  grad.addColorStop(0.2, 'rgba(110,76,42,0.5)');
  grad.addColorStop(0.4, 'rgba(150,118,60,0.3)');
  grad.addColorStop(0.65, 'rgba(70,80,150,0.22)');
  grad.addColorStop(1, 'rgba(70,80,150,0)');
  g.fillStyle = grad;
  const y0 = Math.min(from, to) * h; const y1 = Math.max(from, to) * h;
  g.fillRect(0, y0, w, y1 - y0);
}

// ---------- profil las ----------
export function smoothBump(x, a, b) {
  if (x <= a || x >= b) return 0;
  const t = (x - a) / (b - a);
  return Math.sin(Math.PI * t) ** 2;
}

export function makeProfile(opts = {}) {
  const leg = opts.leg ?? LEG;
  const convexBase = opts.convex ?? 1.1;
  const convexExtra = opts.convexRegion; // {a,b,amount}
  const rip = opts.ripple ?? 0.28;
  return function profile(x, s) {
    // titik pada garis lurus dari toe base (s=0) ke toe web (s=1)
    let z = W + leg * (1 - s);
    let y = leg * s;
    const bell = 4 * s * (1 - s);
    let c = convexBase;
    if (convexExtra) c += convexExtra.amount * smoothBump(x, convexExtra.a, convexExtra.b);
    const phase = (x + 22 * (s - 0.5) ** 2) / 3.6;
    const ripple = rip * (0.5 + 0.5 * Math.cos(phase * Math.PI * 2)) * Math.sqrt(bell);
    const d = c * bell + ripple;
    z += d * SQ; y += d * SQ;
    return { y, z };
  };
}

export function buildBead(profile, opts = {}) {
  const segs = opts.segs ?? 320;
  const ring = opts.ring ?? 20;
  const len = opts.length ?? L;
  const pos = []; const col = []; const idx = [];
  const c1 = new THREE.Color('#7d8288');
  const c2 = new THREE.Color('#4a4e54');
  const tint = new THREE.Color('#6b5a45');
  for (let i = 0; i <= segs; i++) {
    const x = -len / 2 + (len * i) / segs;
    for (let j = 0; j <= ring; j++) {
      const s = j / ring;
      const p = profile(x, s);
      let { y, z } = p;
      if (j === 0) y -= 0.06;
      if (j === ring) z -= 0.06;
      pos.push(x, y, z);
      const ridge = 0.5 + 0.5 * Math.cos(((x + 22 * (s - 0.5) ** 2) / 3.6) * Math.PI * 2);
      const c = c2.clone().lerp(c1, 0.35 + 0.5 * ridge);
      const edge = Math.min(s, 1 - s);
      if (edge < 0.12) c.lerp(tint, (0.12 - edge) / 0.12 * 0.6);
      col.push(c.r, c.g, c.b);
    }
  }
  const R = ring + 1;
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < ring; j++) {
      const a = i * R + j; const b = a + R;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const bodyCount = idx.length;
  // tutup ujung (end cap) supaya penampang terlihat
  const capStart = (pos.length / 3);
  [0, segs].forEach((i, k) => {
    const x = -len / 2 + (len * i) / segs;
    const rootIndex = pos.length / 3;
    pos.push(x, 0, W);
    col.push(0.42, 0.44, 0.47);
    for (let j = 0; j < ring; j++) {
      const a = i * R + j;
      if (k === 0) idx.push(rootIndex, a + 1, a); else idx.push(rootIndex, a, a + 1);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.userData = { segs, ring, bodyCount, capStart, perSeg: ring * 6 };
  return g;
}

function buildPlates() {
  const group = new THREE.Group();
  const baseTex = noiseCanvas(512, 512, '#3a4048', ['#272c33', '#4c535c', '#1d2127', '#5b6168'], (g, w, h) => {
    // las di z = 5..15 → fraksi kanvas = z/120 + 0.5
    tintBand(g, w, h, (W + LEG) / 120 + 0.5, (W + LEG + 14) / 120 + 0.5, 'down');
    tintBand(g, w, h, (-W - 4) / 120 + 0.5, (-W - 14) / 120 + 0.5, 'up');
  });
  const webTex = noiseCanvas(512, 512, '#3d434b', ['#272c33', '#4c535c', '#1d2127', '#5b6168'], (g, w, h) => {
    // y lokal: bawah kanvas = dasar web. Las sampai y=10 dari 90
    tintBand(g, w, h, 1 - LEG / 90, 1 - (LEG + 13) / 90, 'up');
  });
  const mBase = new THREE.MeshStandardMaterial({ map: baseTex, metalness: 0.55, roughness: 0.62 });
  const mWeb = new THREE.MeshStandardMaterial({ map: webTex, metalness: 0.55, roughness: 0.62 });
  const mSide = new THREE.MeshStandardMaterial({ color: '#3a4047', metalness: 0.55, roughness: 0.55 });
  // urutan material BoxGeometry: +x, -x, +y, -y, +z, -z
  const base = new THREE.Mesh(new THREE.BoxGeometry(L, 12, 120), [mSide, mSide, mBase, mSide, mSide, mSide]);
  base.position.y = -6;
  const web = new THREE.Mesh(new THREE.BoxGeometry(L, 90, W * 2), [mSide, mSide, mSide, mSide, mWeb, mWeb]);
  web.position.y = 45;
  group.add(base, web);
  return group;
}

export function setupRenderer(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight('#ffffff', 1.4);
  key.position.set(120, 220, 160);
  scene.add(key);
  scene.add(new THREE.HemisphereLight('#9fc9ff', '#1a1410', 0.5));
  return { renderer, scene };
}

export function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.15, 'rgba(190,235,255,0.95)');
  grad.addColorStop(0.4, 'rgba(80,180,255,0.35)');
  grad.addColorStop(1, 'rgba(40,120,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export function whenVisible(el, cb) {
  let visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((ents) => { visible = ents[0].isIntersecting; cb(visible); }, { threshold: 0.01 }).observe(el);
  }
  return () => visible;
}

// =========================================================
// HERO: animasi pengelasan berjalan + percikan
// =========================================================
export function createHero(container, opts = {}) {
  const { renderer, scene } = setupRenderer(container);
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 3000);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const model = new THREE.Group();
  model.add(buildPlates());
  const profile = makeProfile({ convex: 1.2 });
  const beadGeo = buildBead(profile);
  const beadMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.6, roughness: 0.48, side: THREE.DoubleSide });
  const bead = new THREE.Mesh(beadGeo, beadMat);
  model.add(bead);
  // las di sisi belakang juga (selesai)
  const back = new THREE.Mesh(buildBead(makeProfile({ convex: 1.0 })), beadMat);
  back.scale.z = -1;
  model.add(back);
  scene.add(model);
  model.rotation.y = -0.5;

  // genangan las (weld pool) yang menyala
  const pool = new THREE.Mesh(
    new THREE.SphereGeometry(5.5, 24, 16),
    new THREE.MeshBasicMaterial({ color: '#ffb35c', transparent: true, opacity: 0.9 })
  );
  pool.scale.set(1.2, 0.5, 0.9);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.set(46, 46, 1);
  const arcLight = new THREE.PointLight('#9fdcff', 0, 260, 1.4);

  // elektroda + holder
  const torch = new THREE.Group();
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 70, 12), new THREE.MeshStandardMaterial({ color: '#c9b58f', roughness: 0.6, metalness: 0.2 }));
  rod.position.y = 35;
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(5, 4, 40, 16), new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.5 }));
  holder.position.y = 88;
  torch.add(rod, holder);
  torch.rotation.x = -Math.PI / 4;    // miring 45° ke arah sambungan
  torch.rotation.z = 0.25;            // sudut dorong/tarik
  model.add(torch, pool, glow, arcLight);

  // percikan (spatter visual)
  const N = 160;
  const sp = new Float32Array(N * 3); const vel = new Float32Array(N * 3); const life = new Float32Array(N);
  const spGeo = new THREE.BufferGeometry();
  spGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const spMat = new THREE.PointsMaterial({ color: '#ffcf7a', size: 2.2, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
  const sparks = new THREE.Points(spGeo, spMat);
  sparks.frustumCulled = false;
  model.add(sparks);

  const { segs, perSeg } = beadGeo.userData;
  const DURATION = 9;
  let t = 0;

  function resize() {
    const w = container.clientWidth; const h = container.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (opts.offset && w > 860) camera.setViewOffset(w, h, -w * 0.2, 0, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);
  const isVisible = whenVisible(container, () => {});

  camera.position.set(210, 170, 380);
  const target = new THREE.Vector3(0, 18, 0);

  let mx = 0, my = 0;
  window.addEventListener('pointermove', (e) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; });

  let last = performance.now();
  function frame(now = performance.now()) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!isVisible()) return;
    t += reduced ? 0 : dt;
    const cyc = reduced ? 0.999 : (t % (DURATION + 2.5)) / DURATION;
    const p = Math.min(cyc, 1);
    const welding = cyc < 1;
    const i = Math.floor(p * segs);
    beadGeo.setDrawRange(0, welding ? Math.max(0, i * perSeg) : beadGeo.index.count);
    const x = -L / 2 + L * p;
    const tip = new THREE.Vector3(x, LEG * 0.45, W + LEG * 0.45);
    torch.position.copy(tip).add(new THREE.Vector3(0, 2, 2));
    torch.visible = welding;
    pool.position.copy(tip);
    pool.visible = welding;
    glow.position.copy(tip).add(new THREE.Vector3(0, 4, 4));
    const flick = 0.75 + Math.random() * 0.5;
    glow.material.opacity = welding ? flick : 0;
    arcLight.position.copy(tip).add(new THREE.Vector3(0, 10, 12));
    arcLight.intensity = welding ? 2600 * flick : 0;

    for (let k = 0; k < N; k++) {
      life[k] -= dt;
      if (life[k] <= 0 && welding) {
        life[k] = 0.4 + Math.random() * 0.8;
        sp[k * 3] = tip.x; sp[k * 3 + 1] = tip.y + 1; sp[k * 3 + 2] = tip.z + 1;
        vel[k * 3] = (Math.random() - 0.5) * 120;
        vel[k * 3 + 1] = 40 + Math.random() * 110;
        vel[k * 3 + 2] = (Math.random() - 0.2) * 110;
      } else if (life[k] > 0) {
        vel[k * 3 + 1] -= 260 * dt;
        sp[k * 3] += vel[k * 3] * dt; sp[k * 3 + 1] += vel[k * 3 + 1] * dt; sp[k * 3 + 2] += vel[k * 3 + 2] * dt;
        if (sp[k * 3 + 1] < 0 && sp[k * 3 + 2] > -60) { sp[k * 3 + 1] = 0; vel[k * 3 + 1] *= -0.3; }
      } else { sp[k * 3 + 1] = -9999; }
    }
    spGeo.attributes.position.needsUpdate = true;

    const orbit = reduced ? 0 : Math.sin(t * 0.12) * 0.18;
    model.rotation.y = -0.5 + orbit + mx * 0.15;
    camera.position.y = 170 - my * 50;
    camera.lookAt(target);
    renderer.render(scene, camera);
  }
  frame();
}

// =========================================================
// LAB: model interaktif dengan cacat las + label anatomi
// =========================================================
export const DEFECTS = [
  {
    id: 'overlap', name: 'Overlap', en: 'Overlap', iso: 'ISO 6520-1 No. 506',
    focus: [-105, 2, 18],
    what: 'Logam las "meluber" dan menumpang di atas permukaan base metal tanpa menyatu (tidak fusi).',
    cause: 'Travel speed terlalu lambat, arus terlalu rendah, sudut elektroda salah. Sering muncul di posisi 2F karena gravitasi.',
    check: 'Lihat tepi bead di toe bawah: ada bibir yang "menggantung" dan garis gelap di bawahnya. Cek dengan kuku/scriber: ada celah?',
    why: 'Celah di bawah overlap = takik (notch) tersembunyi. Bisa jadi titik awal retak.',
  },
  {
    id: 'undercut', name: 'Undercut', en: 'Undercut', iso: 'ISO 6520-1 No. 5011 / 5012',
    focus: [-60, 12, 6],
    what: 'Alur/parit yang tergerus di base metal tepat di toe las dan tidak terisi logam las.',
    cause: 'Arus terlalu tinggi, busur terlalu panjang, sudut elektroda terlalu condong ke plat vertikal, travel speed terlalu cepat.',
    check: 'Sorot senter menyamping di sepanjang toe → parit kelihatan sebagai bayangan gelap. Ukur kedalamannya pakai undercut gauge / bridge cam gauge.',
    why: 'Mengurangi tebal plat & bikin konsentrasi tegangan. Batas kedalamannya beda-beda di tiap code. Ini bahan Misi 3!',
  },
  {
    id: 'crack', name: 'Crack (retak)', en: 'Crack', iso: 'ISO 6520-1 No. 100 (101 = memanjang)',
    focus: [-18, 6, 16],
    what: 'Retak garis tipis di permukaan las. Bisa memanjang, melintang, di toe, atau di kawah (crater).',
    cause: 'Hidrogen (elektroda lembap) + tegangan sisa + struktur keras → cold crack. Preheat kurang, restraint tinggi. Bisa juga hot crack saat pembekuan.',
    check: 'Bersihkan permukaan, lihat dengan kaca pembesar & senter. Kalau ragu, minta NDT (MT/PT) sesuai prosedur.',
    why: 'Di AWS D1.1 dan ISO 5817 (semua level), crack TIDAK diterima, berapa pun ukurannya.',
  },
  {
    id: 'porosity', name: 'Porosity (pori permukaan)', en: 'Surface pore', iso: 'ISO 6520-1 No. 2017',
    focus: [20, 6, 16],
    what: 'Lubang-lubang kecil di permukaan las karena gas yang terjebak saat logam membeku.',
    cause: 'Elektroda/flux lembap, karat-oli-cat di permukaan, gas pelindung kurang atau tertiup angin (GMAW/FCAW), busur terlalu panjang.',
    check: 'Hitung jumlah pori & ukur diameter terbesar. Catat posisinya di laporan.',
    why: 'Pori di permukaan sering tanda ada pori juga di dalam. Batas jumlah & diameternya diatur code.',
  },
  {
    id: 'convex', name: 'Excessive convexity', en: 'Excessive convexity', iso: 'ISO 6520-1 No. 503',
    focus: [72, 8, 18],
    what: 'Profil las fillet terlalu cembung/menggembung dibanding bentuk ideal.',
    cause: 'Arus rendah, travel speed lambat, terlalu banyak logam per pass, teknik ayunan kurang pas.',
    check: 'Pakai fillet weld gauge / bridge cam gauge untuk mengukur convexity, lalu bandingkan dengan batas code.',
    why: 'Sudut di toe jadi tajam → konsentrasi tegangan (jelek untuk beban berulang/fatigue). Juga buang-buang kawat & waktu.',
  },
  {
    id: 'spatter', name: 'Spatter', en: 'Spatter', iso: 'ISO 6520-1 No. 602',
    focus: [30, 2, 40],
    what: 'Butiran logam cair yang terlempar lalu menempel di permukaan base metal atau las.',
    cause: 'Arus terlalu tinggi, busur panjang, polaritas salah, elektroda lembap, setting GMAW tidak pas.',
    check: 'Lihat area sekitar las. Cek spesifikasi proyek: spatter biasanya wajib dibersihkan, terutama sebelum painting.',
    why: 'Mengganggu coating & NDT, bisa jadi awal korosi, dan tanda kontrol proses kurang bagus.',
  },
  {
    id: 'arcstrike', name: 'Arc strike', en: 'Stray arc / arc strike', iso: 'ISO 6520-1 No. 601',
    focus: [-100, 1, 48],
    what: 'Bekas busur las yang nyala di luar area las, misalnya welder "nyoba" elektroda di plat.',
    cause: 'Kebiasaan menyalakan busur di base metal, kabel massa/holder menyentuh benda kerja.',
    check: 'Cari bintik gelap kecil dengan "cincin" warna di permukaan plat, jauh dari las.',
    why: 'Bisa bikin titik keras & retak mikro. AWS D1.1: arc strike sebaiknya dihindari; kalau ada retak/cacat akibat arc strike, harus digerinda halus lalu diperiksa.',
  },
];

export function createLab(container, ui, opts = {}) {
  const { renderer, scene } = setupRenderer(container);
  const labelRenderer = new CSS2DRenderer();
  labelRenderer.domElement.style.position = 'absolute';
  labelRenderer.domElement.style.inset = '0';
  labelRenderer.domElement.style.pointerEvents = 'none';
  container.appendChild(labelRenderer.domElement);

  const camera = new THREE.PerspectiveCamera(38, 1, 1, 3000);
  camera.position.set(150, 140, 230);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(0, 10, 10);
  controls.minDistance = 40;
  controls.maxDistance = 520;
  controls.maxPolarAngle = Math.PI * 0.62;

  const butt = opts.specimen === 'bw02';
  const LIST = butt ? DEFECTS_BW : DEFECTS;
  const model = new THREE.Group();
  scene.add(model);
  const beadMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.6, roughness: 0.5, side: THREE.DoubleSide });
  const dark = new THREE.MeshStandardMaterial({ color: '#0d0907', roughness: 0.95, metalness: 0.1 });
  const proxies = [];
  const markers = {};
  const proxyMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
  function addProxy(id, size, pos) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...size), proxyMat);
    m.position.set(...pos);
    m.userData.defect = id;
    model.add(m);
    proxies.push(m);
  }

  let profile = null;
  if (!butt) {
    model.add(buildPlates());
    profile = makeProfile({ convex: 0.9, convexRegion: { a: 48, b: 98, amount: 3.4 } });
    model.add(new THREE.Mesh(buildBead(profile), beadMat));
  // --- 1. Overlap (di toe bawah, x -120..-90)
  {
    const pts = [];
    for (let x = -122; x <= -88; x += 2) pts.push(new THREE.Vector3(x, 0.9, W + LEG + 1.3 + Math.sin(x * 0.4) * 0.3));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 1.7, 10), beadMat.clone());
    tube.material.vertexColors = false; tube.material.color.set('#7b8087');
    tube.scale.y = 1;
    model.add(tube);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(34, 0.9), dark);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(-105, 0.05, W + LEG + 3.1);
    model.add(shadow);
    addProxy('overlap', [40, 8, 10], [-105, 2, W + LEG + 2]);
  }
  // --- 2. Undercut (di toe atas, pada web plate)
  {
    const shape = new THREE.Shape();
    const x0 = -76, x1 = -44;
    shape.moveTo(x0, 0);
    for (let x = x0; x <= x1; x += 1) shape.lineTo(x, 0.9 + Math.sin(x * 0.9) * 0.25 + (x === x0 || x === x1 ? -0.8 : 0));
    for (let x = x1; x >= x0; x -= 1) shape.lineTo(x, -0.1 - Math.cos(x * 0.7) * 0.15);
    const g = new THREE.ShapeGeometry(shape);
    const m = new THREE.Mesh(g, dark);
    m.position.set(0, LEG + 0.55, W + 0.06);
    model.add(m);
    // sedikit kilap di bibir parit
    const lip = new THREE.Mesh(new THREE.PlaneGeometry(32, 0.35), new THREE.MeshStandardMaterial({ color: '#a7adb5', metalness: 0.9, roughness: 0.25 }));
    lip.position.set(-60, LEG + 1.75, W + 0.07);
    model.add(lip);
    addProxy('undercut', [36, 6, 6], [-60, LEG + 1, W + 1]);
  }
  // --- 3. Crack (memanjang di permukaan las)
  {
    const pts = [];
    let s = 0.5;
    for (let x = -32; x <= -4; x += 0.8) {
      s += (Math.random() - 0.5) * 0.06;
      s = Math.min(0.62, Math.max(0.38, s));
      const p = profile(x, s);
      pts.push(new THREE.Vector3(x, p.y + 0.08, p.z + 0.08));
    }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.22, 6), dark);
    model.add(tube);
    const p = profile(-18, 0.5);
    addProxy('crack', [34, 7, 7], [-18, p.y, p.z]);
  }
  // --- 4. Porosity
  {
    const pores = [[12, 0.45, 0.8], [16, 0.6, 0.55], [21, 0.38, 0.7], [24, 0.55, 0.45], [29, 0.5, 0.9], [33, 0.65, 0.5]];
    pores.forEach(([x, s, r]) => {
      const p = profile(x, s);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), new THREE.MeshStandardMaterial({ color: '#030303', roughness: 1 }));
      ball.position.set(x, p.y - 0.15, p.z - 0.15);
      model.add(ball);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r + 0.15, 0.12, 6, 18), new THREE.MeshStandardMaterial({ color: '#b9bec5', metalness: 0.9, roughness: 0.3 }));
      rim.position.set(x, p.y + 0.05, p.z + 0.05);
      rim.lookAt(x, p.y + 10, p.z + 10);
      model.add(rim);
    });
    const p = profile(22, 0.5);
    addProxy('porosity', [28, 8, 8], [22, p.y, p.z]);
  }
  // --- 5. Excessive convexity (bentuk profil x 48..98)
  {
    const p = profile(73, 0.5);
    addProxy('convex', [46, 10, 10], [73, p.y - 1, p.z - 1]);
  }
  // --- 6. Spatter
  {
    const mat = new THREE.MeshStandardMaterial({ color: '#9aa0a8', metalness: 0.85, roughness: 0.3 });
    const rnd = mulberry(7);
    for (let k = 0; k < 46; k++) {
      const r = 0.35 + rnd() * 0.7;
      const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat);
      ball.position.set(5 + rnd() * 60, r * 0.5, W + LEG + 4 + rnd() * 34);
      ball.scale.y = 0.6;
      model.add(ball);
    }
    for (let k = 0; k < 14; k++) {
      const r = 0.3 + rnd() * 0.5;
      const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat);
      ball.position.set(10 + rnd() * 50, LEG + 4 + rnd() * 20, W + r * 0.4);
      ball.scale.z = 0.6;
      model.add(ball);
    }
    addProxy('spatter', [64, 4, 38], [37, 1, W + LEG + 21]);
  }
  // --- 7. Arc strike
  {
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.2, 6, 32), new THREE.MeshBasicMaterial({ color: '#6a5a8c', transparent: true, opacity: 0.45 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(-100, 0.04, 48);
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(1.6, 3.4, 32), new THREE.MeshBasicMaterial({ color: '#b08a4a', transparent: true, opacity: 0.55 }));
    ring2.rotation.x = -Math.PI / 2;
    ring2.position.set(-100, 0.05, 48);
    const spot = new THREE.Mesh(new THREE.CircleGeometry(1.8, 9), dark);
    spot.rotation.x = -Math.PI / 2;
    spot.position.set(-100, 0.06, 48);
    model.add(ring, ring2, spot);
    addProxy('arcstrike', [16, 4, 16], [-100, 1, 48]);
  }

  } else {
    buildButtSpecimen(model, addProxy, beadMat, dark);
  }

  // --- marker bernomor (CSS2D)
  LIST.forEach((d, i) => {
    const el = document.createElement('div');
    el.className = 'marker3d';
    el.textContent = i + 1;
    el.title = d.name;
    el.addEventListener('click', (e) => { e.stopPropagation(); select(d.id, false); });
    const obj = new CSS2DObject(el);
    obj.position.set(...d.focus);
    obj.position.y += 6;
    obj.visible = false;
    model.add(obj);
    markers[d.id] = obj;
  });

  // --- label & garis anatomi di ujung kanan (x = +L/2), tempat penampang terlihat
  const anatomy = [];
  const xe = L / 2 + 0.4;
  const addLabel = ([t, p, c]) => {
    const el = document.createElement('div');
    el.className = `label3d ${c}`;
    el.textContent = t;
    const o = new CSS2DObject(el);
    o.position.set(...p);
    o.visible = false;
    model.add(o);
    anatomy.push(o);
  };
  const lineMat = (color) => new THREE.LineBasicMaterial({ color, depthTest: false });
  const seg = (pts, color) => {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(([y, z]) => new THREE.Vector3(xe + 0.3, y, z))), lineMat(color));
    l.renderOrder = 10; l.visible = false; model.add(l); anatomy.push(l);
  };
  if (!butt) {
  const pm = profile(L / 2, 0.5);
  [
    ['Toe', [xe, -2, W + LEG + 3], 'hot'],
    ['Toe', [xe, LEG + 3, W - 2], 'hot'],
    ['Face', [xe, pm.y + 3.5, pm.z + 3.5], ''],
    ['Root', [xe, -3, W - 4], ''],
    ['Leg z', [xe, -6.5, W + LEG / 2], 'hot'],
    ['Leg z', [xe, LEG / 2, W - 7], 'hot'],
    ['Throat a', [xe, LEG * 0.25 - 1, W + LEG * 0.25 + 6], ''],
  ].forEach(addLabel);
  seg([[-3.5, W], [-3.5, W + LEG]], '#ff7a1a');
  seg([[-4.5, W], [-2.5, W]], '#ff7a1a');
  seg([[-4.5, W + LEG], [-2.5, W + LEG]], '#ff7a1a');
  seg([[0, W - 3.5], [LEG, W - 3.5]], '#ff7a1a');
  seg([[0, W - 4.5], [0, W - 2.5]], '#ff7a1a');
  seg([[LEG, W - 4.5], [LEG, W - 2.5]], '#ff7a1a');
  seg([[0, W], [LEG / 2, W + LEG / 2]], '#49c6f2');
  } else {
    const top = buttCapY(L / 2, 0.5);
    [
      ['Face / cap', [xe, top + 4, 0], ''],
      ['Toe', [xe, 2, -BW / 2 - 3], 'hot'],
      ['Toe', [xe, MIS + 2, BW / 2 + 3], 'hot'],
      ['Reinforcement h', [xe, top / 2 + 1, -BW / 2 - 14], 'hot'],
      ['Lebar muka b', [xe, top + 9, 0], 'hot'],
      ['Tebal t = 12', [xe, -6, -22], ''],
      ['Misalignment', [xe, MIS / 2, 22], ''],
    ].forEach(addLabel);
    seg([[top + 6, -BW / 2], [top + 6, BW / 2]], '#ff7a1a');
    seg([[MIS / 2, -BW / 2 - 7], [top, -BW / 2 - 7]], '#ff7a1a');
    seg([[top, -BW / 2 - 8], [top, 0]], '#ff7a1a');
    seg([[0, -16], [-BT, -16]], '#49c6f2');
  }

  // --- interaksi
  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  let downAt = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(proxies, false)[0];
    if (hit) select(hit.object.userData.defect, true);
    else ui?.onMiss?.();
  });

  function fly(focus, dist = 70, d = [0.25, 0.55, 1]) {
    const f = new THREE.Vector3(...focus);
    const dir = new THREE.Vector3(...d).normalize();
    const to = f.clone().add(dir.multiplyScalar(dist));
    gsap.to(controls.target, { x: f.x, y: f.y, z: f.z, duration: 1.1, ease: 'power2.inOut' });
    gsap.to(camera.position, { x: to.x, y: to.y, z: to.z, duration: 1.1, ease: 'power2.inOut' });
  }

  function select(id, byClick) {
    const d = LIST.find((q) => q.id === id);
    if (!d) return;
    markers[id].visible = true;
    fly(d.focus, d.dist ?? (id === 'spatter' ? 110 : id === 'arcstrike' ? 60 : 75), d.dir);
    ui?.onSelect?.(d, byClick);
  }

  function resize() {
    const w = container.clientWidth; const h = container.clientHeight;
    renderer.setSize(w, h, false);
    labelRenderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(container);
  const isVisible = whenVisible(container, () => {});
  let auto = false;

  function frame() {
    requestAnimationFrame(frame);
    if (!isVisible()) return;
    if (auto) model.rotation.y += 0.003;
    controls.update();
    renderer.render(scene, camera);
    labelRenderer.render(scene, camera);
  }
  frame();

  return {
    select,
    showAnatomy(on) {
      anatomy.forEach((o) => { o.visible = on; });
      if (on) { model.rotation.y = 0; if (butt) fly([L / 2, 2, 0], 60, [1, 0.25, 0.15]); else fly([L / 2, 3, W + 4], 42, [1, 0.3, 0.45]); }
    },
    showAll(on) { LIST.forEach((d) => { markers[d.id].visible = on || markers[d.id].userData.found; }); },
    markFound(id) { markers[id].userData.found = true; markers[id].visible = true; },
    autoRotate(on) { auto = on; },
    reset() {
      model.rotation.y = 0;
      gsap.to(controls.target, { x: 0, y: 10, z: 10, duration: 1 });
      gsap.to(camera.position, { x: 150, y: 140, z: 230, duration: 1 });
    },
  };
}

// =========================================================
// Benda uji 2: BW-02, sambungan butt (groove V) plat 12 mm
// =========================================================
const BT = 12;    // tebal plat
const MIS = 1.0;  // misalignment (plat kanan lebih tinggi 1 mm)
const BW = 16;    // lebar muka las (cap)

function buttH(x) {
  let h = 2.0;
  h += 1.6 * smoothBump(x, 38, 96);   // reinforcement berlebih
  h -= 2.8 * smoothBump(x, -66, -24); // underfill (groove kurang terisi)
  h -= 1.4 * smoothBump(x, 112, 138); // kawah (crater) di ujung
  return h;
}
export function buttCapY(x, s) {
  const bell = 4 * s * (1 - s);
  const phase = (x + 26 * (s - 0.5) ** 2) / 3.4;
  const rip = 0.22 * (0.5 + 0.5 * Math.cos(phase * Math.PI * 2)) * Math.sqrt(bell);
  return MIS * s + buttH(x) * bell + rip;
}
function buildCap() {
  const segs = 320; const ring = 22;
  const pos = []; const col = []; const idx = [];
  const c1 = new THREE.Color('#7d8288'); const c2 = new THREE.Color('#4a4e54'); const tint = new THREE.Color('#6b5a45');
  for (let i = 0; i <= segs; i++) {
    const x = -L / 2 + (L * i) / segs;
    for (let j = 0; j <= ring; j++) {
      const s = j / ring;
      let y = buttCapY(x, s);
      if (j === 0 || j === ring) y -= 0.05;
      pos.push(x, y, -BW / 2 + BW * s);
      const ridge = 0.5 + 0.5 * Math.cos(((x + 26 * (s - 0.5) ** 2) / 3.4) * Math.PI * 2);
      const c = c2.clone().lerp(c1, 0.35 + 0.5 * ridge);
      const edge = Math.min(s, 1 - s);
      if (edge < 0.1) c.lerp(tint, ((0.1 - edge) / 0.1) * 0.6);
      const uf = smoothBump(x, -66, -24) * 4 * s * (1 - s);
      if (uf > 0) c.multiplyScalar(1 - 0.45 * uf);
      col.push(c.r, c.g, c.b);
    }
  }
  const R = ring + 1;
  for (let i = 0; i < segs; i++) for (let j = 0; j < ring; j++) { const a = i * R + j; const b = a + R; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  // tutup ujung: dari garis dasar (permukaan plat) ke profil cap
  [0, segs].forEach((i) => {
    const x = -L / 2 + (L * i) / segs;
    const base = pos.length / 3;
    for (let j = 0; j <= ring; j++) { const s = j / ring; pos.push(x, MIS * s - 0.05, -BW / 2 + BW * s); col.push(0.42, 0.44, 0.47); }
    for (let j = 0; j < ring; j++) { const a = i * R + j; const b = base + j; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function buildButtSpecimen(model, addProxy, beadMat, dark) {
  const D = 100; // lebar tiap plat
  const speck = ['#272c33', '#4c535c', '#1d2127', '#5b6168'];
  // plat kiri: tepi las ada di bawah kanvas; plat kanan: di atas kanvas
  const t1 = noiseCanvas(512, 512, '#3a4048', speck, (g, w, h) => tintBand(g, w, h, 1, 1 - 16 / D));
  const t2 = noiseCanvas(512, 512, '#3a4048', speck, (g, w, h) => tintBand(g, w, h, 0, 16 / D));
  const side = new THREE.MeshStandardMaterial({ color: '#3a4047', metalness: 0.55, roughness: 0.55, side: THREE.DoubleSide });
  const m1 = new THREE.MeshStandardMaterial({ map: t1, metalness: 0.55, roughness: 0.62 });
  const m2 = new THREE.MeshStandardMaterial({ map: t2, metalness: 0.55, roughness: 0.62 });
  // penampang (z, y) diekstrusi sepanjang x: plat dengan bevel V, root face 1,5 mm
  const G = 7; // setengah lebar groove di permukaan
  const extrude = (pts, mat) => {
    const sh = new THREE.Shape();
    sh.moveTo(pts[0][0], pts[0][1]);
    pts.slice(1).forEach(([u, v]) => sh.lineTo(u, v));
    const g = new THREE.ExtrudeGeometry(sh, { depth: L, bevelEnabled: false });
    g.rotateY(-Math.PI / 2);
    g.translate(L / 2, 0, 0);
    const m = new THREE.Mesh(g, mat);
    model.add(m);
    return m;
  };
  extrude([[-D, -BT], [-1, -BT], [-1, -BT + 1.5], [-G, 0], [-D, 0]], side);
  extrude([[1, -BT + MIS], [D, -BT + MIS], [D, MIS], [G, MIS], [1, -BT + 1.5 + MIS]], side);
  // logam las pengisi groove (di bawah cap)
  const fill = new THREE.MeshStandardMaterial({ color: '#6f747b', metalness: 0.6, roughness: 0.5, side: THREE.DoubleSide });
  extrude([[-G, -0.05], [-1, -BT + 1.5], [-1, -BT], [1, -BT + MIS], [1, -BT + 1.5 + MIS], [G, MIS - 0.05], [0, -1.2]], fill);
  // permukaan atas plat bertekstur (mill scale + heat tint)
  const top1 = new THREE.Mesh(new THREE.PlaneGeometry(L, D - G), m1);
  top1.rotation.x = -Math.PI / 2; top1.position.set(0, 0.01, -(D + G) / 2);
  const top2 = new THREE.Mesh(new THREE.PlaneGeometry(L, D - G), m2);
  top2.rotation.x = -Math.PI / 2; top2.position.set(0, MIS + 0.01, (D + G) / 2);
  model.add(top1, top2);
  model.add(new THREE.Mesh(buildCap(), beadMat));

  // 1. Reinforcement berlebih (geometri x 38..96)
  addProxy('reinf', [56, 8, BW], [67, 3, 0]);
  // 2. Misalignment (seluruh sambungan; paling jelas di ujung)
  addProxy('misalign', [14, 6, 12], [-L / 2 + 6, 0.5, BW / 2 + 6]);
  // 3. Undercut di toe plat kiri
  {
    const shape = new THREE.Shape();
    const x0 = -116; const x1 = -82;
    shape.moveTo(x0, 0);
    for (let x = x0; x <= x1; x += 1) shape.lineTo(x, 1.0 + Math.sin(x * 0.8) * 0.25);
    for (let x = x1; x >= x0; x -= 1) shape.lineTo(x, Math.cos(x * 0.6) * 0.15);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), dark);
    m.rotation.x = -Math.PI / 2;
    m.position.set(0, 0.04, -BW / 2 - 0.1);
    model.add(m);
    addProxy('undercut', [38, 5, 6], [-99, 0.5, -BW / 2 - 1]);
  }
  // 4. Underfill (geometri x -66..-24)
  addProxy('underfill', [44, 6, BW], [-45, 0.5, 0]);
  // 5. Retak melintang
  {
    const pts = [];
    for (let s = 0.12; s <= 0.88; s += 0.04) {
      const x = -4 + Math.sin(s * 19) * 0.7;
      pts.push(new THREE.Vector3(x, buttCapY(x, s) + 0.08, -BW / 2 + BW * s));
    }
    model.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.22, 6), dark));
    addProxy('tcrack', [10, 8, BW], [-4, 2.5, 0]);
  }
  // 6. Porositas
  [[104, 0.42, 0.6], [109, 0.6, 0.4]].forEach(([x, s, r]) => {
    const y = buttCapY(x, s);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), new THREE.MeshStandardMaterial({ color: '#030303', roughness: 1 }));
    ball.position.set(x, y - 0.12, -BW / 2 + BW * s);
    model.add(ball);
  });
  addProxy('porosity', [16, 7, 10], [106.5, 3, 0]);
  // 7. Crater crack (retak bintang di kawah ujung las)
  {
    const cx = 124; const cs = 0.5;
    [0, 2.1, 4.2].forEach((ang) => {
      const pts = [];
      for (let r = 0; r <= 3.2; r += 0.4) {
        const x = cx + Math.cos(ang) * r; const s = cs + (Math.sin(ang) * r) / BW;
        pts.push(new THREE.Vector3(x, buttCapY(x, s) + 0.08, -BW / 2 + BW * s));
      }
      model.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.16, 5), dark));
    });
    addProxy('cratercrack', [10, 6, 10], [124, 1.5, 0]);
  }
}

export const DEFECTS_BW = [
  {
    id: 'reinf', name: 'Reinforcement berlebih', en: 'Excess weld metal', iso: 'ISO 6520-1 No. 502',
    focus: [67, 4, 0], dist: 80,
    what: 'Logam las di muka (cap) menonjol terlalu tinggi dari permukaan plat.',
    cause: 'Terlalu banyak logam per pass, travel speed lambat, jumlah pass cap kebanyakan.',
    check: 'Ukur tinggi reinforcement (h) dengan bridge cam gauge di titik tertinggi; ukur juga lebar muka (b).',
    why: 'Sudut di toe jadi tajam → konsentrasi tegangan, buruk untuk fatigue. AWS & ISO membatasi tingginya.',
  },
  {
    id: 'misalign', name: 'Misalignment (hi-lo)', en: 'Linear misalignment', iso: 'ISO 6520-1 No. 507',
    focus: [-L / 2, 0.5, 6], dist: 55, dir: [-1, 0.35, 0.5],
    what: 'Permukaan dua plat yang disambung tidak sejajar: satu lebih tinggi dari yang lain.',
    cause: 'Fit-up kurang presisi, tack weld lepas, distorsi saat pengelasan. (Ingat materi fit-up Paket 1!)',
    check: 'Ukur beda tinggi dengan hi-lo gauge, idealnya sudah dicek saat fit-up sebelum dilas.',
    why: 'Menambah tegangan lentur di sambungan. Batasnya dihitung terhadap tebal plat.',
  },
  {
    id: 'undercut', name: 'Undercut', en: 'Undercut', iso: 'ISO 6520-1 No. 5011 / 5012',
    focus: [-99, 1, -BW / 2], dist: 60,
    what: 'Alur tergerus di base metal sepanjang toe las groove.',
    cause: 'Arus terlalu tinggi, busur panjang, ayunan berhenti kurang lama di tepi.',
    check: 'Sorot senter menyamping, ukur kedalaman dengan bridge cam gauge di titik terdalam.',
    why: 'Takik di toe = awal retak. Batasnya beda per code & jenis beban.',
  },
  {
    id: 'underfill', name: 'Underfill (groove kurang terisi)', en: 'Incompletely filled groove', iso: 'ISO 6520-1 No. 511',
    focus: [-45, 0, 0], dist: 50, dir: [0.45, 0.22, 1],
    what: 'Muka las lebih rendah dari permukaan plat: groove belum terisi penuh.',
    cause: 'Pass cap kurang, travel speed terlalu cepat, salah perhitungan jumlah lapisan.',
    check: 'Letakkan mistar/bridge cam melintang di atas las; ukur kedalaman bagian yang cekung di bawah permukaan plat.',
    why: 'Tebal las efektif berkurang → kekuatan sambungan turun.',
  },
  {
    id: 'tcrack', name: 'Crack melintang', en: 'Transverse crack', iso: 'ISO 6520-1 No. 102',
    focus: [-4, 3, 0], dist: 60,
    what: 'Retak yang memotong las secara melintang (tegak lurus arah las).',
    cause: 'Hidrogen + tegangan sisa + struktur keras (cold crack); preheat kurang; restraint tinggi.',
    check: 'Bersihkan, lihat dengan kaca pembesar & senter; konfirmasi dengan MT/PT bila perlu.',
    why: 'Crack tidak diterima di AWS D1.1 maupun ISO 5817 semua level.',
  },
  {
    id: 'porosity', name: 'Porosity permukaan', en: 'Surface pore', iso: 'ISO 6520-1 No. 2017',
    focus: [106, 3, 0], dist: 55,
    what: 'Lubang gas di permukaan cap.',
    cause: 'Elektroda/flux lembap, permukaan kotor, gas pelindung terganggu angin.',
    check: 'Hitung jumlah dan ukur diameter pori terbesar per panjang las.',
    why: 'Pada butt CJP yang tegak lurus tegangan tarik, AWS tidak mengizinkan porositas terlihat sama sekali.',
  },
  {
    id: 'cratercrack', name: 'Crater crack', en: 'Crater crack', iso: 'ISO 6520-1 No. 104',
    focus: [124, 2, 0], dist: 50,
    what: 'Retak (sering berbentuk bintang) di kawah ujung las.',
    cause: 'Busur dimatikan mendadak tanpa mengisi kawah; penyusutan saat membeku.',
    check: 'Periksa setiap ujung las/titik stop-start; kawah harus terisi.',
    why: 'AWS: crack apa pun ditolak dan kawah wajib terisi. ISO 5817: tidak boleh di level B & C, boleh di level D.',
  },
];

export function mulberry(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
