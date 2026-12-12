// =========================================================
// Pembangun 3D generik: las fillet, butt, girth pipa, nozzle
// dengan cacat di posisi mana saja + viewer serbaguna.
// Satuan mm. Semua prosedural (tanpa file model eksternal).
// =========================================================
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import gsap from 'gsap';
import { noiseCanvas, smoothBump, setupRenderer, whenVisible } from './weld3d.js';

const bump = smoothBump;
const SQ = Math.SQRT1_2;
const TAU = Math.PI * 2;

// ---------- material bersama ----------
let MAT = null;
function M() {
  if (MAT) return MAT;
  const speck = ['#272c33', '#4c535c', '#1d2127', '#5b6168'];
  const tex = noiseCanvas(512, 512, '#3a4048', speck);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  const primer = noiseCanvas(256, 256, '#6d4a3c', ['#5a3b2f', '#7d5747', '#4e332a', '#80604f'], null, false);
  primer.wrapS = primer.wrapT = THREE.RepeatWrapping;
  MAT = {
    tex,
    primer,
    bead: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.6, roughness: 0.5, side: THREE.DoubleSide }),
    dark: new THREE.MeshStandardMaterial({ color: '#0d0907', roughness: 0.95, metalness: 0.1, side: THREE.DoubleSide }),
    pore: new THREE.MeshStandardMaterial({ color: '#030303', roughness: 1 }),
    spat: new THREE.MeshStandardMaterial({ color: '#9aa0a8', metalness: 0.85, roughness: 0.3 }),
    steel: new THREE.MeshStandardMaterial({ color: '#4a5058', metalness: 0.55, roughness: 0.55, side: THREE.DoubleSide }),
    edge: new THREE.MeshStandardMaterial({ color: '#33383f', metalness: 0.5, roughness: 0.6, side: THREE.DoubleSide }),
    fill: new THREE.MeshStandardMaterial({ color: '#6f747b', metalness: 0.6, roughness: 0.5, side: THREE.DoubleSide }),
    proxy: new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
    arc1: new THREE.MeshBasicMaterial({ color: '#6a5a8c', transparent: true, opacity: 0.45, side: THREE.DoubleSide }),
    arc2: new THREE.MeshBasicMaterial({ color: '#b08a4a', transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
    lip: new THREE.MeshStandardMaterial({ color: '#a7adb5', metalness: 0.9, roughness: 0.25, side: THREE.DoubleSide }),
  };
  return MAT;
}
export function plateMaterial(w, d, kind = 'steel') {
  const base = kind === 'primer' ? M().primer : M().tex;
  const t = base.clone();
  t.needsUpdate = true;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(Math.max(1, w / 380), Math.max(1, d / 380));
  return new THREE.MeshStandardMaterial({ map: t, metalness: kind === 'primer' ? 0.2 : 0.55, roughness: kind === 'primer' ? 0.8 : 0.62, side: THREE.DoubleSide });
}

// heat tint: pita transparan di sepanjang toe
let TINT = null;
function tintMat() {
  if (TINT) return TINT;
  const c = document.createElement('canvas'); c.width = 4; c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 64);
  grad.addColorStop(0, 'rgba(60,40,28,0.75)');
  grad.addColorStop(0.25, 'rgba(120,82,42,0.45)');
  grad.addColorStop(0.5, 'rgba(160,125,62,0.28)');
  grad.addColorStop(0.75, 'rgba(70,80,150,0.2)');
  grad.addColorStop(1, 'rgba(70,80,150,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 4, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  TINT = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  return TINT;
}
// pita datar sepanjang x (0..len), dari garis toe ke arah +z sejauh w
function tintStrip(len, w) {
  const g = new THREE.PlaneGeometry(len, w);
  g.rotateX(-Math.PI / 2);
  g.translate(len / 2, 0, w / 2);
  // v=1 (atas kanvas, warna kuat) jatuh di z=0 = garis toe
  return new THREE.Mesh(g, tintMat());
}

// ---------- util geometri ----------
const ripple = (u, s, amp = 0.22) => amp * (0.5 + 0.5 * Math.cos(((u + 24 * (s - 0.5) ** 2) / 3.4) * TAU));
const C1 = new THREE.Color('#7d8288'); const C2 = new THREE.Color('#4a4e54'); const CT = new THREE.Color('#6b5a45');
function beadColor(u, s, darken = 0) {
  const ridge = 0.5 + 0.5 * Math.cos(((u + 24 * (s - 0.5) ** 2) / 3.4) * TAU);
  const c = C2.clone().lerp(C1, 0.35 + 0.5 * ridge);
  const edge = Math.min(s, 1 - s);
  if (edge < 0.1) c.lerp(CT, ((0.1 - edge) / 0.1) * 0.6);
  if (darken) c.multiplyScalar(1 - darken);
  return c;
}
/**
 * Permukaan sapuan: point(i, j) → Vector3, n segmen sepanjang, ring segmen melintang.
 * cap(i) → array titik dasar (ring+1) untuk menutup ujung (opsional).
 */
function sweep(n, ring, point, color, cap) {
  const pos = []; const col = []; const idx = [];
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= ring; j++) {
      const p = point(i, j); pos.push(p.x, p.y, p.z);
      const c = color(i, j); col.push(c.r, c.g, c.b);
    }
  }
  const R = ring + 1;
  for (let i = 0; i < n; i++) for (let j = 0; j < ring; j++) { const a = i * R + j; const b = a + R; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  if (cap) {
    [0, n].forEach((i) => {
      const base = pos.length / 3;
      cap(i).forEach((p) => { pos.push(p.x, p.y, p.z); col.push(0.42, 0.44, 0.47); });
      for (let j = 0; j < ring; j++) { const a = i * R + j; const b = base + j; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const tube = (pts, r, mat, seg = 40) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 6), mat);
function rnd(seed) { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const V = (x, y, z) => new THREE.Vector3(x, y, z);

function anchor(res, id, kind, local, size, extra = {}) {
  res.anchors.push({ id, kind, local: V(...local), size, ...extra });
}

// =========================================================
// 1. LAS FILLET lurus sepanjang +x (0..len)
//    plat dasar y=0, muka web di z=0, las di sisi z>0 (side=+1) atau z<0 (side=-1)
//    defects: [{id, kind, u0, u1, ...}]
// =========================================================
export function makeFillet({ len, leg = 7, side = 1, defects = [], seed = 1, tint = true, segPerMm = 0.6 }) {
  const res = { group: new THREE.Group(), anchors: [] };
  const g = res.group;
  const R = rnd(seed);
  const D = defects;
  const convex = (u) => 0.8 + D.filter((d) => d.kind === 'convexity').reduce((a, d) => a + (d.amount ?? 3.2) * bump(u, d.u0, d.u1), 0);
  const legAt = (u) => leg * (1 - D.filter((d) => d.kind === 'undersize').reduce((a, d) => a + (d.amount ?? 0.3) * bump(u, d.u0, d.u1), 0));
  const crater = (u) => D.filter((d) => d.kind === 'cratercrack').reduce((a, d) => a + 1.6 * bump(u, d.u - 14, d.u + 14), 0);
  const prof = (u, s) => {
    const L = legAt(u);
    const bell = 4 * s * (1 - s);
    const dd = (convex(u) - crater(u)) * bell + ripple(u, s) * Math.sqrt(bell);
    return { y: L * s + dd * SQ, z: L * (1 - s) + dd * SQ };
  };
  res.prof = (u, s) => { const p = prof(u, s); return V(u, p.y, side * p.z); };
  const n = Math.max(24, Math.round(len * segPerMm)); const ring = 14;
  const geo = sweep(n, ring,
    (i, j) => { const u = (len * i) / n; const s = j / ring; const p = prof(u, s); let y = p.y; let z = p.z; if (j === 0) y -= 0.06; if (j === ring) z -= 0.06; return V(u, y, side * z); },
    (i, j) => beadColor((len * i) / n, j / ring),
    (i) => { const u = (len * i) / n; return Array.from({ length: ring + 1 }, () => V(u, 0, 0)); });
  g.add(new THREE.Mesh(geo, M().bead));
  if (tint) {
    const t1 = tintStrip(len, 16); t1.position.set(0, 0.03, side * leg); if (side < 0) t1.scale.z = -1; g.add(t1);
    const t2 = tintStrip(len, 14); t2.rotation.x = -Math.PI / 2; t2.position.set(0, leg, side * 0.03); g.add(t2);
  }
  D.forEach((d) => {
    const n0 = g.children.length; const a0 = res.anchors.length;
    const um = d.u ?? (d.u0 + d.u1) / 2;
    switch (d.kind) {
      case 'undercut': { // di toe web
        const sh = new THREE.Shape(); const a = d.u0; const b = d.u1;
        sh.moveTo(a, 0);
        for (let x = a; x <= b; x += 1) sh.lineTo(x, 1.0 + Math.sin(x * 0.9) * 0.25 + (x === a || x === b ? -0.8 : 0));
        for (let x = b; x >= a; x -= 1) sh.lineTo(x, -0.1 - Math.cos(x * 0.7) * 0.15);
        const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), M().dark);
        m.position.set(0, legAt(um) + 0.5, side * 0.06);
        g.add(m);
        anchor(res, d.id, d.kind, [um, leg + 1, side * 1], [b - a + 4, 6, 6]);
        break;
      }
      case 'overlap': {
        const pts = []; for (let x = d.u0; x <= d.u1; x += 2) pts.push(V(x, 0.9, side * (legAt(x) + 1.3 + Math.sin(x * 0.4) * 0.3)));
        const t = tube(pts, 1.7, new THREE.MeshStandardMaterial({ color: '#7b8087', metalness: 0.6, roughness: 0.45 }));
        g.add(t);
        const sh = new THREE.Mesh(new THREE.PlaneGeometry(d.u1 - d.u0, 0.9), M().dark);
        sh.rotation.x = -Math.PI / 2; sh.position.set(um, 0.05, side * (leg + 3.1)); g.add(sh);
        anchor(res, d.id, d.kind, [um, 2, side * (leg + 2)], [d.u1 - d.u0 + 6, 8, 10]);
        break;
      }
      case 'crack': {
        const pts = []; let s = 0.5;
        for (let x = d.u0; x <= d.u1; x += 0.8) { s = Math.min(0.62, Math.max(0.38, s + (R() - 0.5) * 0.06)); const p = prof(x, s); pts.push(V(x, p.y + 0.08, side * (p.z + 0.08))); }
        g.add(tube(pts, 0.22, M().dark, 80));
        const p = prof(um, 0.5); anchor(res, d.id, d.kind, [um, p.y, side * p.z], [d.u1 - d.u0 + 6, 7, 7]);
        break;
      }
      case 'porosity': {
        const k = d.count ?? 5;
        for (let i = 0; i < k; i++) {
          const x = d.u0 + ((d.u1 - d.u0) * (i + 0.5)) / k + (R() - 0.5) * 2; const s = 0.35 + R() * 0.3; const r = 0.4 + R() * 0.45;
          const p = prof(x, s);
          const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), M().pore); ball.position.set(x, p.y - 0.12, side * (p.z - 0.12)); g.add(ball);
        }
        const p = prof(um, 0.5); anchor(res, d.id, d.kind, [um, p.y, side * p.z], [d.u1 - d.u0 + 6, 8, 8]);
        break;
      }
      case 'convexity': case 'undersize': {
        const p = prof(um, 0.5); anchor(res, d.id, d.kind, [um, p.y - 1, side * (p.z - 1)], [d.u1 - d.u0, 10, 10]);
        break;
      }
      case 'arcstrike': {
        const z = side * (leg + (d.off ?? 30));
        const r1 = new THREE.Mesh(new THREE.RingGeometry(2.2, 6, 28), M().arc1); r1.rotation.x = -Math.PI / 2; r1.position.set(um, 0.04, z);
        const r2 = new THREE.Mesh(new THREE.RingGeometry(1.6, 3.4, 28), M().arc2); r2.rotation.x = -Math.PI / 2; r2.position.set(um, 0.05, z);
        const sp = new THREE.Mesh(new THREE.CircleGeometry(1.8, 9), M().dark); sp.rotation.x = -Math.PI / 2; sp.position.set(um, 0.06, z);
        g.add(r1, r2, sp);
        anchor(res, d.id, d.kind, [um, 1, z], [16, 4, 16]);
        break;
      }
      case 'spatter': {
        for (let i = 0; i < (d.count ?? 40); i++) {
          const r = 0.35 + R() * 0.6;
          const b = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), M().spat);
          b.position.set(d.u0 + R() * (d.u1 - d.u0), r * 0.5, side * (leg + 4 + R() * 30)); b.scale.y = 0.6; g.add(b);
        }
        anchor(res, d.id, d.kind, [um, 1, side * (leg + 20)], [d.u1 - d.u0, 4, 36]);
        break;
      }
      case 'cratercrack': {
        [0, 2.1, 4.2].forEach((ang) => {
          const pts = [];
          for (let r = 0; r <= 3; r += 0.5) { const x = d.u + Math.cos(ang) * r; const s = 0.5 + (Math.sin(ang) * r) / (leg * 1.4); const p = prof(x, Math.min(0.9, Math.max(0.1, s))); pts.push(V(x, p.y + 0.08, side * (p.z + 0.08))); }
          g.add(tube(pts, 0.15, M().dark, 12));
        });
        const p = prof(d.u, 0.5); anchor(res, d.id, d.kind, [d.u, p.y, side * p.z], [12, 7, 7]);
        break;
      }
      default: break;
    }
    if (res.anchors.length > a0) res.anchors[res.anchors.length - 1].meshes = g.children.slice(n0);
  });
  res.anchors.forEach((a) => { if (!a.nrm) a.nrm = V(0.25, 0.65, side).normalize(); });
  return res;
}

// =========================================================
// 2. LAS BUTT (groove V) lurus sepanjang +x (0..len), dengan plat
//    plat kiri z<0 permukaan y=0, plat kanan z>0 permukaan y=mis
//    W = lebar muka las, t = tebal plat; sisi root di y = -t
// =========================================================
export function makeButt({ len, t = 12, W = 16, mis = 0, plateW = 120, defects = [], seed = 2, root = true, plates = true, plateKind = 'steel', segPerMm = 0.6 }) {
  const res = { group: new THREE.Group(), anchors: [] };
  const g = res.group; const R = rnd(seed); const D = defects;
  const G = W / 2 - 1; // setengah lebar groove di permukaan
  const h = (u) => 1.8
    + D.filter((d) => d.kind === 'reinforcement').reduce((a, d) => a + (d.amount ?? 1.6) * bump(u, d.u0, d.u1), 0)
    - D.filter((d) => d.kind === 'underfill').reduce((a, d) => a + (d.amount ?? 2.6) * bump(u, d.u0, d.u1), 0)
    - D.filter((d) => d.kind === 'cratercrack').reduce((a, d) => a + 1.4 * bump(u, d.u - 16, d.u + 16), 0);
  const hr = (u) => 0.9
    + D.filter((d) => d.kind === 'excesspen').reduce((a, d) => a + (d.amount ?? 2.4) * bump(u, d.u0, d.u1), 0)
    - D.filter((d) => d.kind === 'rootconcave').reduce((a, d) => a + (d.amount ?? 1.8) * bump(u, d.u0, d.u1), 0)
    - D.filter((d) => d.kind === 'ip').reduce((a, d) => a + 1.4 * bump(u, d.u0, d.u1), 0);
  const ipAt = (u) => D.filter((d) => d.kind === 'ip').reduce((a, d) => Math.max(a, bump(u, d.u0, d.u1)), 0);
  const capY = (u, s) => { const bell = 4 * s * (1 - s); return mis * s + h(u) * bell + ripple(u, s); };
  const Wr = 6;
  const rootY = (u, s) => { const bell = 4 * s * (1 - s); return -t + mis * s - hr(u) * bell - ripple(u, s, 0.12); };
  res.cap = (u, s) => V(u, capY(u, s), -W / 2 + W * s);
  res.root = (u, s) => V(u, rootY(u, s), -Wr / 2 + Wr * s);
  const n = Math.max(24, Math.round(len * segPerMm)); const ring = 18;
  g.add(new THREE.Mesh(sweep(n, ring,
    (i, j) => { const u = (len * i) / n; const s = j / ring; let y = capY(u, s); if (j === 0 || j === ring) y -= 0.05; return V(u, y, -W / 2 + W * s); },
    (i, j) => { const u = (len * i) / n; const s = j / ring; const uf = D.filter((d) => d.kind === 'underfill').reduce((a, d) => a + bump(u, d.u0, d.u1), 0) * 4 * s * (1 - s); return beadColor(u, s, 0.45 * uf); },
    (i) => { const u = (len * i) / n; return Array.from({ length: ring + 1 }, (_, j) => V(u, mis * (j / ring) - 0.05, -W / 2 + W * (j / ring))); }), M().bead));
  if (root) {
    g.add(new THREE.Mesh(sweep(n, 10,
      (i, j) => { const u = (len * i) / n; const s = j / 10; let y = rootY(u, s); if (j === 0 || j === 10) y += 0.05; return V(u, y, -Wr / 2 + Wr * s); },
      (i, j) => beadColor((len * i) / n, j / 10, 0.25 + 0.5 * ipAt((len * i) / n)),
      null), M().bead));
  }
  if (plates) {
    const P = plateW;
    const ext = (pts, mat) => {
      const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(([a, b]) => sh.lineTo(a, b));
      const geo = new THREE.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false });
      geo.rotateY(-Math.PI / 2); geo.translate(len, 0, 0);
      const m = new THREE.Mesh(geo, mat); g.add(m); return m;
    };
    ext([[-P, -t], [-Wr / 2 + 0.5, -t], [-1, -t + 1.5], [-G, 0], [-P, 0]], M().edge);
    ext([[Wr / 2 - 0.5, -t + mis], [P, -t + mis], [P, mis], [G, mis], [1, -t + 1.5 + mis]], M().edge);
    ext([[-G, -0.05], [-1, -t + 1.5], [-Wr / 2 + 0.5, -t + 0.02], [Wr / 2 - 0.5, -t + mis + 0.02], [1, -t + 1.5 + mis], [G, mis - 0.05], [0, -1.3]], M().fill);
    const m1 = plateMaterial(len, P, plateKind); const m2 = plateMaterial(len, P, plateKind);
    const t1 = new THREE.Mesh(new THREE.PlaneGeometry(len, P - G), m1); t1.rotation.x = -Math.PI / 2; t1.position.set(len / 2, 0.01, -(P + G) / 2);
    const t2 = new THREE.Mesh(new THREE.PlaneGeometry(len, P - G), m2); t2.rotation.x = -Math.PI / 2; t2.position.set(len / 2, mis + 0.01, (P + G) / 2);
    g.add(t1, t2);
  }
  const ta = tintStrip(len, 14); ta.position.set(0, 0.03, -W / 2); ta.scale.z = -1; g.add(ta);
  const tb = tintStrip(len, 14); tb.position.set(0, mis + 0.03, W / 2); g.add(tb);

  D.forEach((d) => {
    const n0 = g.children.length; const a0 = res.anchors.length;
    const um = d.u ?? (d.u0 + d.u1) / 2;
    switch (d.kind) {
      case 'undercut': {
        const sgn = d.toe === 'R' ? 1 : -1; const base = sgn > 0 ? mis : 0;
        const sh = new THREE.Shape(); sh.moveTo(d.u0, 0);
        for (let x = d.u0; x <= d.u1; x += 1) sh.lineTo(x, 1.0 + Math.sin(x * 0.8) * 0.25);
        for (let x = d.u1; x >= d.u0; x -= 1) sh.lineTo(x, Math.cos(x * 0.6) * 0.15);
        const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), M().dark); m.rotation.x = -Math.PI / 2; m.position.set(0, base + 0.04, sgn * (W / 2 + 0.1)); if (sgn < 0) m.scale.y = 1; else m.scale.y = -1;
        g.add(m);
        anchor(res, d.id, d.kind, [um, base + 0.5, sgn * (W / 2 + 1)], [d.u1 - d.u0 + 4, 5, 6]);
        break;
      }
      case 'reinforcement': case 'underfill':
        anchor(res, d.id, d.kind, [um, capY(um, 0.5), 0], [d.u1 - d.u0, 8, W]);
        break;
      case 'crack': {
        const pts = [];
        if (d.dir === 'long') {
          let s = 0.5; for (let x = d.u0; x <= d.u1; x += 0.8) { s = Math.min(0.6, Math.max(0.4, s + (R() - 0.5) * 0.05)); pts.push(V(x, capY(x, s) + 0.08, -W / 2 + W * s)); }
          anchor(res, d.id, d.kind, [um, capY(um, 0.5), 0], [d.u1 - d.u0 + 6, 8, W]);
        } else {
          for (let s = 0.12; s <= 0.88; s += 0.04) { const x = um + Math.sin(s * 17) * 0.6; pts.push(V(x, capY(x, s) + 0.08, -W / 2 + W * s)); }
          anchor(res, d.id, d.kind, [um, capY(um, 0.5), 0], [10, 8, W]);
        }
        g.add(tube(pts, 0.22, M().dark, 60));
        break;
      }
      case 'porosity': {
        const k = d.count ?? 3;
        for (let i = 0; i < k; i++) {
          const x = d.u0 + ((d.u1 - d.u0) * (i + 0.5)) / k; const s = 0.35 + R() * 0.3; const r = 0.4 + R() * 0.35;
          const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), M().pore); ball.position.set(x, capY(x, s) - 0.12, -W / 2 + W * s); g.add(ball);
        }
        anchor(res, d.id, d.kind, [um, capY(um, 0.5), 0], [d.u1 - d.u0 + 8, 8, W]);
        break;
      }
      case 'cratercrack': {
        [0, 2.1, 4.2].forEach((ang) => {
          const pts = [];
          for (let r = 0; r <= 3.2; r += 0.4) { const x = d.u + Math.cos(ang) * r; const s = 0.5 + (Math.sin(ang) * r) / W; pts.push(V(x, capY(x, s) + 0.08, -W / 2 + W * s)); }
          g.add(tube(pts, 0.16, M().dark, 14));
        });
        anchor(res, d.id, d.kind, [d.u, capY(d.u, 0.5), 0], [12, 6, 10]);
        break;
      }
      case 'misalignment':
        anchor(res, d.id, d.kind, [d.u ?? 4, mis / 2, W / 2 + 6], [14, 6, 12]);
        break;
      case 'excesspen': case 'rootconcave':
        anchor(res, d.id, d.kind, [um, rootY(um, 0.5), 0], [d.u1 - d.u0, 8, 8], { underside: true });
        break;
      case 'ip': {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(d.u1 - d.u0, 1.4), M().dark);
        m.rotation.x = Math.PI / 2; m.position.set(um, -t - 0.15, mis / 2);
        g.add(m);
        anchor(res, d.id, d.kind, [um, -t, 0], [d.u1 - d.u0, 6, 8], { underside: true });
        break;
      }
      case 'arcstrike': {
        const z = (d.off ?? 40);
        const r1 = new THREE.Mesh(new THREE.RingGeometry(2.2, 6, 28), M().arc1); r1.rotation.x = -Math.PI / 2; r1.position.set(um, mis + 0.04, z);
        const sp = new THREE.Mesh(new THREE.CircleGeometry(1.8, 9), M().dark); sp.rotation.x = -Math.PI / 2; sp.position.set(um, mis + 0.06, z);
        g.add(r1, sp);
        anchor(res, d.id, d.kind, [um, mis + 1, z], [16, 4, 16]);
        break;
      }
      default: break;
    }
    if (res.anchors.length > a0) res.anchors[res.anchors.length - 1].meshes = g.children.slice(n0);
  });
  res.anchors.forEach((a) => { if (!a.nrm) a.nrm = a.underside ? V(0.3, -1, 0.45).normalize() : V(0.2, 1, 0.5).normalize(); });
  return res;
}

// =========================================================
// 3. LAS GIRTH PIPA — sumbu x, pusat x=0, potongan (cutaway) supaya root terlihat
//    posisi cacat pakai sudut θ (rad): y = r cosθ, z = r sinθ ; θ=0 → jam 12
// =========================================================
export const clockOf = (th) => { const h = Math.round((((th % TAU) + TAU) % TAU) / TAU * 12) % 12; return h === 0 ? 12 : h; };
export function makePipe({ R = 84, t = 7, W = 12, half = 150, open = [0.35, 1.95], defects = [], seed = 3 }) {
  const res = { group: new THREE.Group(), anchors: [] };
  const g = res.group; const Rn = rnd(seed); const D = defects;
  const th0 = open[1]; const th1 = open[0] + TAU; // sektor yang ditampilkan
  const angBump = (th, a, b) => { let x = th; while (x < a - Math.PI) x += TAU; while (x > b + Math.PI) x -= TAU; return bump(x, a, b); };
  const hc = (th) => 1.6
    + D.filter((d) => d.kind === 'reinforcement').reduce((a, d) => a + (d.amount ?? 2) * angBump(th, d.a0, d.a1), 0)
    - D.filter((d) => d.kind === 'cratercrack').reduce((a, d) => a + 1.2 * angBump(th, d.a - 0.18, d.a + 0.18), 0);
  const hr = (th) => 1.0
    + D.filter((d) => d.kind === 'excesspen').reduce((a, d) => a + (d.amount ?? 2.6) * angBump(th, d.a0, d.a1), 0)
    - D.filter((d) => d.kind === 'rootconcave').reduce((a, d) => a + (d.amount ?? 2.0) * angBump(th, d.a0, d.a1), 0)
    - D.filter((d) => d.kind === 'ip').reduce((a, d) => a + 1.5 * angBump(th, d.a0, d.a1), 0);
  const Wr = 5;
  const capP = (th, s) => { const bell = 4 * s * (1 - s); const r = R + hc(th) * bell + ripple(th * R, s); return V(-W / 2 + W * s, r * Math.cos(th), r * Math.sin(th)); };
  const rootP = (th, s) => { const bell = 4 * s * (1 - s); const r = R - t - hr(th) * bell - ripple(th * R, s, 0.1); return V(-Wr / 2 + Wr * s, r * Math.cos(th), r * Math.sin(th)); };
  res.capP = capP; res.rootP = rootP;
  const n = 200;
  const thAt = (i) => th0 + ((th1 - th0) * i) / n;
  g.add(new THREE.Mesh(sweep(n, 16, (i, j) => capP(thAt(i), j / 16), (i, j) => beadColor(thAt(i) * R, j / 16), null), M().bead));
  g.add(new THREE.Mesh(sweep(n, 8, (i, j) => rootP(thAt(i), j / 8), (i, j) => beadColor(thAt(i) * R, j / 8, 0.25), null), M().bead));
  // dinding pipa (luar, dalam) di kiri & kanan las
  const wall = (x0, x1, r, mat) => {
    const geo = sweep(n, 1, (i, j) => { const th = thAt(i); const x = j === 0 ? x0 : x1; return V(x, r * Math.cos(th), r * Math.sin(th)); }, () => new THREE.Color('#5a6068'), null);
    g.add(new THREE.Mesh(geo, mat));
  };
  [[-half, -W / 2 + 0.5], [W / 2 - 0.5, half]].forEach(([a, b]) => { wall(a, b, R, M().steel); });
  [[-half, -Wr / 2 + 0.5], [Wr / 2 - 0.5, half]].forEach(([a, b]) => { wall(a, b, R - t, M().steel); });
  // muka potongan (dinding + penampang las) di kedua sisi sektor
  [th0, th1].forEach((th) => {
    const ring = (x, r) => V(x, r * Math.cos(th), r * Math.sin(th));
    const quad = (a, b, c, d2, mat) => { const geo = new THREE.BufferGeometry().setFromPoints([a, b, c, a, c, d2]); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, mat)); };
    quad(ring(-half, R), ring(-W / 2 + 0.5, R), ring(-Wr / 2 + 0.5, R - t), ring(-half, R - t), M().edge);
    quad(ring(W / 2 - 0.5, R), ring(half, R), ring(half, R - t), ring(Wr / 2 - 0.5, R - t), M().edge);
    // penampang las: poligon dari profil cap (atas) ke root (bawah)
    const pts = [];
    for (let j = 0; j <= 16; j++) pts.push(capP(th, j / 16));
    for (let j = 8; j >= 0; j--) pts.push(rootP(th, j / 8));
    const c = pts.reduce((a, p) => a.add(p), V(0, 0, 0)).multiplyScalar(1 / pts.length);
    const tri = [];
    for (let k = 0; k < pts.length; k++) tri.push(c, pts[k], pts[(k + 1) % pts.length]);
    const geo = new THREE.BufferGeometry().setFromPoints(tri); geo.computeVertexNormals();
    g.add(new THREE.Mesh(geo, M().fill));
  });
  // cincin ujung pipa
  [-half, half].forEach((x) => {
    const geo = sweep(n, 1, (i, j) => { const th = thAt(i); const r = j === 0 ? R : R - t; return V(x, r * Math.cos(th), r * Math.sin(th)); }, () => new THREE.Color('#40454c'), null);
    g.add(new THREE.Mesh(geo, M().edge));
  });

  D.forEach((d) => {
    const n0 = g.children.length; const a0 = res.anchors.length;
    const am = d.a ?? (d.a0 + d.a1) / 2;
    const onCap = (th, s, lift = 0.08) => { const p = capP(th, s); const k = (p.length() + lift) / p.length(); return V(p.x, p.y * k, p.z * k); };
    switch (d.kind) {
      case 'undercut': {
        const sgn = d.toe === 'R' ? 1 : -1; const x = sgn * (W / 2 + 0.7);
        const k = 40; const pos = [];
        for (let i = 0; i < k; i++) {
          const a = d.a0 + ((d.a1 - d.a0) * i) / k; const b = d.a0 + ((d.a1 - d.a0) * (i + 1)) / k; const r = R + 0.05;
          const w1 = 0.55 + Math.sin(i) * 0.15; const w2 = 0.55 + Math.sin(i + 1) * 0.15;
          const p = (th, dx) => V(x + dx, r * Math.cos(th), r * Math.sin(th));
          pos.push(p(a, -w1), p(b, -w2), p(b, w2), p(a, -w1), p(b, w2), p(a, w1));
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pos); geo.computeVertexNormals();
        g.add(new THREE.Mesh(geo, M().dark));
        const pm = V(x, (R + 1) * Math.cos(am), (R + 1) * Math.sin(am));
        anchor(res, d.id, d.kind, [pm.x, pm.y, pm.z], [8, 10, 10], { clock: clockOf(am) });
        break;
      }
      case 'crack': {
        const pts = [];
        if (d.dir === 'long') { for (let a = d.a0; a <= d.a1; a += 0.01) pts.push(onCap(a, 0.5 + Math.sin(a * 40) * 0.05)); }
        else { for (let s = 0.12; s <= 0.88; s += 0.04) pts.push(onCap(am + Math.sin(s * 15) * 0.006, s)); }
        g.add(tube(pts, 0.2, M().dark, 50));
        const p = onCap(am, 0.5, 1); anchor(res, d.id, d.kind, [p.x, p.y, p.z], [W + 4, 10, 10], { clock: clockOf(am) });
        break;
      }
      case 'porosity': {
        const k = d.count ?? 3;
        for (let i = 0; i < k; i++) {
          const a = am + (i - (k - 1) / 2) * 0.03; const s = 0.35 + Rn() * 0.3;
          const p = onCap(a, s, -0.12); const ball = new THREE.Mesh(new THREE.SphereGeometry(0.45 + Rn() * 0.35, 10, 8), M().pore); ball.position.copy(p); g.add(ball);
        }
        const p = onCap(am, 0.5, 1); anchor(res, d.id, d.kind, [p.x, p.y, p.z], [W + 4, 12, 12], { clock: clockOf(am) });
        break;
      }
      case 'cratercrack': {
        [0, 2.1, 4.2].forEach((ang) => {
          const pts = [];
          for (let r = 0; r <= 3; r += 0.4) pts.push(onCap(d.a + (Math.cos(ang) * r) / R, 0.5 + (Math.sin(ang) * r) / W));
          g.add(tube(pts, 0.15, M().dark, 12));
        });
        const p = onCap(d.a, 0.5, 1); anchor(res, d.id, d.kind, [p.x, p.y, p.z], [W + 2, 10, 10], { clock: clockOf(d.a) });
        break;
      }
      case 'reinforcement': {
        const p = onCap(am, 0.5, 0); anchor(res, d.id, d.kind, [p.x, p.y, p.z], [W + 2, 14, 14], { clock: clockOf(am) });
        break;
      }
      case 'excesspen': case 'rootconcave': case 'ip': {
        if (d.kind === 'ip') {
          const pos = []; const k = 30; const r = R - t + 0.02;
          for (let i = 0; i < k; i++) {
            const a = d.a0 + ((d.a1 - d.a0) * i) / k; const b = d.a0 + ((d.a1 - d.a0) * (i + 1)) / k;
            const p = (th, dx) => V(dx, r * Math.cos(th), r * Math.sin(th));
            pos.push(p(a, -0.8), p(b, -0.8), p(b, 0.8), p(a, -0.8), p(b, 0.8), p(a, 0.8));
          }
          const geo = new THREE.BufferGeometry().setFromPoints(pos); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, M().dark));
        }
        const p = rootP(am, 0.5); anchor(res, d.id, d.kind, [p.x, p.y, p.z], [10, 14, 14], { clock: clockOf(am), inside: true });
        break;
      }
      default: break;
    }
    if (res.anchors.length > a0) res.anchors[res.anchors.length - 1].meshes = g.children.slice(n0);
  });
  res.anchors.forEach((a) => { const r = V(0, a.local.y, a.local.z).normalize(); a.nrm = a.inside ? V(0.5, -r.y, -r.z).normalize() : V(0.35, r.y, r.z).normalize(); a.dist = a.inside ? 45 : 70; });
  return res;
}

// =========================================================
// 4. BEJANA TEKAN dengan nozzle (ASME VIII): shell sumbu x di bawah,
//    nozzle tegak di atas, seam memanjang (kat. A), seam melingkar (kat. B),
//    las fillet nozzle (kat. D)
// =========================================================
export function makeVessel({ Rs = 600, ts = 12, rn = 80, tn = 8, half = 420, seamTh = 0.32, circX = -260, defects = [], seed = 4 }) {
  const res = { group: new THREE.Group(), anchors: [] };
  const g = res.group; const Rn = rnd(seed); const D = defects;
  const thA = -0.62; const thB = 0.62;
  // shell (luar) & tebal
  const n = 120;
  g.add(new THREE.Mesh(sweep(n, 1, (i, j) => { const th = thA + ((thB - thA) * i) / n; const x = j === 0 ? -half : half; return V(x, Rs * Math.cos(th), Rs * Math.sin(th)); }, () => new THREE.Color('#fff'), null), M().steel));
  // tepi potongan shell
  [thA, thB].forEach((th) => {
    const a = V(-half, Rs * Math.cos(th), Rs * Math.sin(th)); const b = V(half, Rs * Math.cos(th), Rs * Math.sin(th));
    const c = V(half, (Rs - ts) * Math.cos(th), (Rs - ts) * Math.sin(th)); const d = V(-half, (Rs - ts) * Math.cos(th), (Rs - ts) * Math.sin(th));
    const geo = new THREE.BufferGeometry().setFromPoints([a, b, c, a, c, d]); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, M().edge));
  });
  [-half, half].forEach((x) => {
    g.add(new THREE.Mesh(sweep(n, 1, (i, j) => { const th = thA + ((thB - thA) * i) / n; const r = j === 0 ? Rs : Rs - ts; return V(x, r * Math.cos(th), r * Math.sin(th)); }, () => new THREE.Color('#40454c'), null), M().edge));
  });
  // seam memanjang (kategori A) pada sudut seamTh
  const hL = (x) => 1.5 + D.filter((d) => d.seam === 'A' && d.kind === 'reinforcement').reduce((a, d) => a + (d.amount ?? 1.2) * bump(x, d.u0, d.u1), 0);
  const WL = 16;
  const seamL = (x, s) => { const bell = 4 * s * (1 - s); const th = seamTh + ((s - 0.5) * WL) / Rs; const r = Rs + hL(x) * bell + ripple(x, s); return V(x, r * Math.cos(th), r * Math.sin(th)); };
  g.add(new THREE.Mesh(sweep(Math.round(half * 1.2), 14, (i, j) => seamL(-half + (2 * half * i) / Math.round(half * 1.2), j / 14), (i, j) => beadColor(-half + (2 * half * i) / Math.round(half * 1.2), j / 14), null), M().bead));
  // seam melingkar (kategori B) di x = circX
  const hC = (th) => 1.5 + D.filter((d) => d.seam === 'B' && d.kind === 'reinforcement').reduce((a, d) => a + (d.amount ?? 1.5) * bump(th, d.a0, d.a1), 0);
  const WC = 16;
  const seamC = (th, s) => { const bell = 4 * s * (1 - s); const r = Rs + hC(th) * bell + ripple(th * Rs, s); return V(circX - WC / 2 + WC * s, r * Math.cos(th), r * Math.sin(th)); };
  g.add(new THREE.Mesh(sweep(160, 14, (i, j) => seamC(thA + ((thB - thA) * i) / 160, j / 14), (i, j) => beadColor((thA + ((thB - thA) * i) / 160) * Rs, j / 14), null), M().bead));
  // nozzle
  const nozH = 170; const yTop = Rs + nozH;
  const nozOut = new THREE.Mesh(new THREE.CylinderGeometry(rn, rn, nozH + 20, 64, 1, true), plateMaterial(400, 200)); nozOut.position.y = yTop - (nozH + 20) / 2; g.add(nozOut);
  const nozIn = new THREE.Mesh(new THREE.CylinderGeometry(rn - tn, rn - tn, nozH + 20, 64, 1, true), M().steel); nozIn.position.y = nozOut.position.y; g.add(nozIn);
  const lip = new THREE.Mesh(new THREE.RingGeometry(rn - tn, rn, 64), M().edge); lip.rotation.x = -Math.PI / 2; lip.position.y = yTop; g.add(lip);
  // fillet keliling nozzle (kategori D)
  const leg = 9;
  const conv = (ph) => 0.9 + D.filter((d) => d.seam === 'D' && d.kind === 'convexity').reduce((a, d) => a + (d.amount ?? 3) * bump(ph, d.a0, d.a1), 0);
  const nozP = (ph, s) => {
    const z = rn * Math.sin(ph); const x = rn * Math.cos(ph);
    const ys = Math.sqrt(Rs * Rs - z * z);
    const ux = Math.cos(ph); const uz = Math.sin(ph);
    const bell = 4 * s * (1 - s); const dd = conv(ph) * bell + ripple(ph * rn, s) * Math.sqrt(bell);
    const rad = leg * (1 - s) + dd * SQ; const up = leg * s + dd * SQ;
    return V(x + ux * rad, ys - 0.4 + up, z + uz * rad);
  };
  res.nozP = nozP;
  g.add(new THREE.Mesh(sweep(160, 14, (i, j) => nozP((TAU * i) / 160, j / 14), (i, j) => beadColor(((TAU * i) / 160) * rn, j / 14), null), M().bead));
  res.seamL = seamL; res.seamC = seamC;

  D.forEach((d) => {
    const n0 = g.children.length; const a0 = res.anchors.length;
    switch (`${d.seam}:${d.kind}`) {
      case 'A:undercut': {
        const th = seamTh + ((d.toe === 'R' ? 1 : -1) * (WL / 2 + 0.7)) / Rs; const r = Rs + 0.05; const pos = [];
        for (let x = d.u0; x < d.u1; x += 1) {
          const w = 0.55 + Math.sin(x) * 0.15; const da = w / Rs;
          const p = (xx, a) => V(xx, r * Math.cos(a), r * Math.sin(a));
          pos.push(p(x, th - da), p(x + 1, th - da), p(x + 1, th + da), p(x, th - da), p(x + 1, th + da), p(x, th + da));
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pos); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, M().dark));
        const pm = seamL((d.u0 + d.u1) / 2, 0.5); anchor(res, d.id, d.kind, [pm.x, pm.y, pm.z], [d.u1 - d.u0 + 6, 14, 24]);
        break;
      }
      case 'A:reinforcement': case 'A:crack': {
        if (d.kind === 'crack') { const pts = []; const xm = (d.u0 + d.u1) / 2; for (let s = 0.12; s <= 0.88; s += 0.04) { const p = seamL(xm + Math.sin(s * 15) * 0.6, s); const k = (p.length() + 0.08) / p.length(); pts.push(p.multiplyScalar(k)); } g.add(tube(pts, 0.22, M().dark, 50)); }
        const pm = seamL((d.u0 + d.u1) / 2, 0.5); anchor(res, d.id, d.kind, [pm.x, pm.y, pm.z], [Math.max(14, d.u1 - d.u0), 14, 24]);
        break;
      }
      case 'B:reinforcement': case 'B:porosity': {
        const am = (d.a0 + d.a1) / 2;
        if (d.kind === 'porosity') { for (let i = 0; i < (d.count ?? 3); i++) { const p = seamC(am + (i - 1) * 0.012, 0.4 + Rn() * 0.2); const k = (p.length() - 0.12) / p.length(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.5 + Rn() * 0.3, 10, 8), M().pore); b.position.copy(p.multiplyScalar(k)); g.add(b); } }
        const pm = seamC(am, 0.5); anchor(res, d.id, d.kind, [pm.x, pm.y, pm.z], [24, 16, Math.max(16, (d.a1 - d.a0) * Rs)]);
        break;
      }
      case 'D:overlap': {
        const pts = []; for (let ph = d.a0; ph <= d.a1; ph += 0.02) { const p = nozP(ph, 0); const ux = Math.cos(ph); const uz = Math.sin(ph); pts.push(V(p.x + ux * 0.9, p.y + 0.2, p.z + uz * 0.9)); }
        g.add(tube(pts, 1.6, new THREE.MeshStandardMaterial({ color: '#7b8087', metalness: 0.6, roughness: 0.45 })));
        const pm = nozP((d.a0 + d.a1) / 2, 0.2); anchor(res, d.id, d.kind, [pm.x, pm.y, pm.z], [20, 12, 20]);
        break;
      }
      case 'D:crack': {
        const pts = []; for (let ph = d.a0; ph <= d.a1; ph += 0.008) { const p = nozP(ph, 0.5 + Math.sin(ph * 60) * 0.06); pts.push(V(p.x, p.y + 0.1, p.z)); }
        g.add(tube(pts, 0.22, M().dark, 60));
        const pm = nozP((d.a0 + d.a1) / 2, 0.5); anchor(res, d.id, d.kind, [pm.x, pm.y, pm.z], [20, 12, 20]);
        break;
      }
      case 'D:undercut': {
        const pos = []; const k = 40; const r = rn + 0.05;
        for (let i = 0; i < k; i++) {
          const a = d.a0 + ((d.a1 - d.a0) * i) / k; const b = d.a0 + ((d.a1 - d.a0) * (i + 1)) / k;
          const ys = (ph) => Math.sqrt(Rs * Rs - (rn * Math.sin(ph)) ** 2) - 0.4 + leg + 0.6;
          const p = (ph, dy) => V(r * Math.cos(ph), ys(ph) + dy, r * Math.sin(ph));
          pos.push(p(a, -0.5), p(b, -0.5), p(b, 0.5), p(a, -0.5), p(b, 0.5), p(a, 0.5));
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pos); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, M().dark));
        const pm = nozP((d.a0 + d.a1) / 2, 0.95); anchor(res, d.id, d.kind, [pm.x, pm.y, pm.z], [20, 12, 20]);
        break;
      }
      case 'D:convexity': {
        const pm = nozP((d.a0 + d.a1) / 2, 0.5); anchor(res, d.id, d.kind, [pm.x, pm.y, pm.z], [24, 14, 24]);
        break;
      }
      default: break;
    }
    if (res.anchors.length > a0) res.anchors[res.anchors.length - 1].meshes = g.children.slice(n0);
  });
  res.anchors.forEach((a) => { const r = V(0, a.local.y, a.local.z).normalize(); a.nrm = V(0.35, r.y + 0.4, r.z).normalize(); });
  return res;
}

// =========================================================
// VIEWER serbaguna
// =========================================================
export function createViewer(container, ui = {}, opts = {}) {
  const { renderer, scene } = setupRenderer(container);
  const labelRenderer = new CSS2DRenderer();
  Object.assign(labelRenderer.domElement.style, { position: 'absolute', inset: '0', pointerEvents: 'none' });
  container.appendChild(labelRenderer.domElement);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.5, opts.far ?? 20000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.screenSpacePanning = true;
  controls.maxPolarAngle = opts.maxPolar ?? Math.PI * 0.95;
  let model = null; let list = []; const markers = {}; let proxies = []; let home = null;

  function load(build) {
    if (model) {
      scene.remove(model);
      model.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.element) o.element.remove(); });
    }
    model = new THREE.Group(); scene.add(model); proxies = []; list = [];
    Object.keys(markers).forEach((k) => delete markers[k]);
    const out = build({ model, THREE });
    scene.updateMatrixWorld(true);
    (out.welds || []).forEach((w) => {
      w.anchors.forEach((a) => {
        const sc = out.proxyScale ?? 1;
        const p = new THREE.Mesh(new THREE.BoxGeometry(...a.size.map((v) => v * sc)), M().proxy);
        p.position.copy(a.local); p.userData.defect = a.id; w.group.add(p); proxies.push(p); a.proxy = p;
        if (a.hidden) { (a.meshes || []).forEach((m) => { m.visible = false; }); p.userData.off = true; }
        const el = document.createElement('div'); el.className = 'marker3d';
        el.addEventListener('click', (e) => { e.stopPropagation(); select(a.id, false); });
        const mk = new CSS2DObject(el); mk.position.copy(a.local).add(V(0, 5, 0)); mk.visible = false; w.group.add(mk);
        markers[a.id] = mk;
        list.push({ ...a, weld: w });
      });
    });
    scene.updateMatrixWorld(true);
    list.forEach((a, i) => {
      a.world = a.weld.group.localToWorld(a.local.clone());
      if (a.nrm) a.worldNrm = a.nrm.clone().transformDirection(a.weld.group.matrixWorld);
      markers[a.id].element.textContent = a.num ?? i + 1;
    });
    home = out.camera || { pos: [200, 160, 260], target: [0, 0, 0] };
    controls.minDistance = out.minDist ?? 25; controls.maxDistance = out.maxDist ?? 900;
    camera.position.set(...home.pos); controls.target.set(...home.target); controls.update();
    return list;
  }
  function fly(target, pos, dur = 1.1) {
    gsap.to(controls.target, { x: target.x, y: target.y, z: target.z, duration: dur, ease: 'power2.inOut' });
    gsap.to(camera.position, { x: pos.x, y: pos.y, z: pos.z, duration: dur, ease: 'power2.inOut' });
  }
  function flyToAnchor(a, dist = 70) {
    const t = a.world;
    const dir = a.worldNrm ? a.worldNrm.clone() : camera.position.clone().sub(controls.target).normalize();
    fly(t, t.clone().add(dir.multiplyScalar(a.dist ?? dist)));
  }
  function select(id, byClick) {
    const a = list.find((x) => x.id === id); if (!a) return;
    markers[id].visible = true;
    if (!byClick || opts.flyOnClick) flyToAnchor(a, opts.focusDist ?? 70);
    ui.onSelect?.(a, byClick);
  }
  const ray = new THREE.Raycaster(); const ptr = new THREE.Vector2(); let downAt = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(proxies.filter((q) => !q.userData.off), false)[0];
    if (hit) select(hit.object.userData.defect, true); else ui.onMiss?.();
  });
  function resize() {
    const w = container.clientWidth; const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); labelRenderer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize(); new ResizeObserver(resize).observe(container);
  const isVisible = whenVisible(container, () => {});
  let last = 0;
  (function frame(now = 0) {
    requestAnimationFrame(frame);
    if (!isVisible()) return;
    controls.update();
    renderer.render(scene, camera); labelRenderer.render(scene, camera);
    if (ui.onCamera && now - last > 120) { last = now; ui.onCamera(camera.position, controls.target); }
  })();
  return {
    load, select, fly, flyToAnchor, camera, controls,
    list: () => list,
    showAll(on) { list.forEach((a) => { markers[a.id].visible = on || !!a.found; }); },
    markFound(id) { const a = list.find((x) => x.id === id); if (a) { a.found = true; markers[id].visible = true; } },
    hideDefect(id) { const a = list.find((x) => x.id === id); if (a) markers[id].visible = false; },
    reset() { if (home) fly(V(...home.target), V(...home.pos)); },
    reveal(id) { const a = list.find((x) => x.id === id); if (!a) return; (a.meshes || []).forEach((m) => { m.visible = true; }); a.proxy.userData.off = false; a.hidden = false; },
    repair(id) {
      const a = list.find((x) => x.id === id); if (!a) return;
      (a.meshes || []).forEach((m) => { m.visible = false; });
      const [sx] = a.size;
      const mat = new THREE.MeshStandardMaterial({ color: '#8d939b', metalness: 0.85, roughness: 0.35, transparent: true, opacity: 0.85 });
      const patch = new THREE.Mesh(new THREE.BoxGeometry(Math.min(40, Math.max(8, sx * 0.7)), 0.3, 5), mat);
      patch.position.copy(a.local);
      if (a.nrm) patch.position.add(a.nrm.clone().multiplyScalar(0.4));
      a.weld.group.add(patch);
      a.patch = patch;
      markers[id].element.classList.add('fixed');
    },
    ping(id) { const a = list.find((x) => x.id === id); return a; },
  };
}

// plat T (plat dasar + web tegak) sepanjang x 0..len; web di z ∈ [-tw, 0]
export function makeTPlates({ len, t = 12, tw = 10, h = 90, w = 140, kind = 'steel' }) {
  const g = new THREE.Group();
  const top = plateMaterial(len, w, kind); const side = M().edge;
  const base = new THREE.Mesh(new THREE.BoxGeometry(len, t, w), [side, side, top, side, side, side]);
  base.position.set(len / 2, -t / 2, 0);
  const webTex = plateMaterial(len, h, kind);
  const web = new THREE.Mesh(new THREE.BoxGeometry(len, h, tw), [side, side, side, side, webTex, webTex]);
  web.position.set(len / 2, h / 2, -tw / 2);
  g.add(base, web);
  return g;
}
