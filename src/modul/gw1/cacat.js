// =========================================================
// GW1 · Katalog cacat las butt (penampang) + tebak cacat
// =========================================================
import { award, badge } from '../../js/xp.js';
import { $, $$, shuffle } from '../kit.js';
import { buttSVG } from './geo.js';
import { DEFECTS as FW_DEFECTS } from '../fw1/cacat.js';

const P = { kind: 'V', t: 12, ang: 60, f: 1.5, g: 2 };
const sec = (id, p = {}, o = {}) => buttSVG({ ...P, ...p }, { S: 9, W: 15, Wv: 300, Hv: 215, oy: 70, weld: true, hc: 1.5, hr: 1, id, ...o });
const ring = (x, y, r = 18) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ff4d6d" stroke-width="2"/>`;

export const DEFECTS = [
  { id: 'rf', iso: '502', name: 'Reinforcement berlebih', en: 'Excess weld metal', vis: true, svg: () => sec('rf', {}, { hc: 4.2 }),
    what: 'Cap terlalu tinggi di atas permukaan pelat.', cause: 'Terlalu banyak logam pengisi pada pass akhir, travel speed lambat.', check: 'Ukur tinggi dari permukaan pelat (bridge cam / welding gauge) di titik tertinggi.', accept: 'AWS: ≤ 3 mm (profil). ISO 5817: h ≤ 1 + 0,1b / 0,15b / 0,25b dengan batas maksimum.' },
  { id: 'uf', iso: '511', name: 'Underfill (groove kurang terisi)', en: 'Incompletely filled groove', vis: true, svg: () => sec('uf', {}, { hc: -1.1 }),
    what: 'Muka las berada di bawah permukaan pelat: groove belum penuh.', cause: 'Jumlah pass kurang, terburu-buru.', check: 'Taruh mistar melintang di atas las; ukur celah ke muka las.', accept: 'AWS: profil tidak dapat diterima. ISO 5817: hanya cacat pendek, h ≤ 0,05t / 0,1t / 0,2t.' },
  { id: 'mis', iso: '507', name: 'Misalignment (hi-lo)', en: 'Linear misalignment', vis: true, svg: () => sec('mis', { mis: 2.2 }),
    what: 'Permukaan kedua pelat tidak sejajar (beda tinggi).', cause: 'Fit-up kurang presisi, tebal pelat berbeda, distorsi saat tack.', check: 'Hi-lo gauge atau mistar + feeler. Sebaiknya dicek saat fit-up, sebelum dilas!', accept: 'AWS: ≤ 10% tebal pelat tertipis, maks 3 mm. ISO 5817: 0,1t / 0,15t / 0,25t dengan batas maksimum.' },
  { id: 'uc', iso: '5011', name: 'Undercut', en: 'Undercut', vis: true,
    svg: () => sec('uc', {}, { extra: ({ X, Y, G }) => `<polygon points="${X(G.L[0][0] - 1.5)},${Y(0)} ${X(G.L[0][0] - 3.6)},${Y(0)} ${X(G.L[0][0] - 2.4)},${Y(-0.9)}" fill="#0b0e13"/>${ring(X(G.L[0][0] - 2.4), Y(-0.3))}` }),
    what: 'Takik di logam induk sepanjang toe.', cause: 'Arus/tegangan tinggi, ayunan & sudut elektroda salah.', check: 'Ukur kedalaman dengan bridge cam / undercut gauge, catat panjangnya.', accept: 'AWS: menurut tebal & beban (statis/siklik). ISO 5817: 0,05t / 0,1t / 0,2t dengan batas maksimum.' },
  { id: 'ep', iso: '504', name: 'Penetrasi berlebih', en: 'Excessive penetration', vis: true, svg: () => sec('ep', {}, { hr: 3.8, extra: ({ X, Y }) => ring(X(0), Y(-15), 22) }),
    what: 'Logam las menonjol terlalu banyak di sisi root.', cause: 'Celah terlalu lebar, root face tipis, arus terlalu tinggi saat root.', check: 'Dilihat dari sisi root (bila bisa diakses), ukur tinggi tonjolan.', accept: 'ISO 5817: h ≤ 1 + 0,2b / 0,6b / 1,0b (b = lebar root) dengan batas maksimum. AWS nontubular: cek spesifikasi.' },
  { id: 'rc', iso: '515', name: 'Root cekung', en: 'Root concavity / suck-back', vis: true, svg: () => sec('rc', {}, { hr: -1.2, extra: ({ X, Y }) => ring(X(0), Y(-12.6), 20) }),
    what: 'Permukaan root tertarik ke dalam (cekung).', cause: 'Penyusutan, gas backing berlebih (las pipa), arus terlalu tinggi di root.', check: 'Lihat dari sisi root; ukur kedalaman cekung.', accept: 'ISO 5817: hanya cacat pendek, h ≤ 0,05t / 0,1t / 0,2t.' },
  { id: 'ip', iso: '4021', name: 'Root tidak tembus', en: 'Incomplete root penetration', vis: true,
    svg: () => sec('ip', {}, { hr: -0.05, extra: ({ X, Y }) => `<rect x="${X(-1.6)}" y="${Y(-10.5)}" width="${3.2 * 9}" height="${1.5 * 9}" fill="#0b0e13"/>${ring(X(0), Y(-11.5), 20)}` }),
    what: 'Root face tidak meleleh: ada celah/garis tak menyatu di sisi root.', cause: 'Celah terlalu sempit, root face terlalu tebal, arus root terlalu rendah.', check: 'Terlihat dari sisi root bila bisa diakses; bila tidak, perlu RT/UT.', accept: 'AWS: CJP wajib tembus & menyatu penuh. ISO 5817: B & C tidak boleh; D cacat pendek terbatas.' },
  { id: 'lof', iso: '401', name: 'Lack of fusion (dinding)', en: 'Lack of side-wall fusion', vis: false,
    svg: () => sec('lof', {}, { extra: ({ X, Y, G }) => { const [a, b] = G.R; const m = (k) => [a[0] * (1 - k) + b[0] * k - 0.3, a[1] * (1 - k) + b[1] * k]; const p1 = m(0.2); const p2 = m(0.8); return `<path d="M${X(p1[0])},${Y(p1[1])} L${X(p2[0])},${Y(p2[1])}" stroke="#0b0e13" stroke-width="3"/>${ring(X((a[0] + b[0]) / 2), Y((a[1] + b[1]) / 2), 22)}`; } }),
    what: 'Logam las tidak menyatu dengan dinding groove atau pass sebelumnya.', cause: 'Arus rendah, sudut elektroda salah, slag tidak dibersihkan, kecepatan tinggi.', check: '<b>Tidak terlihat saat VT</b> (kecuali tembus permukaan). Dideteksi UT/RT. VT mencegah lewat kontrol pembersihan & parameter.', accept: 'Tidak diterima (AWS; ISO B & C).' },
  { id: 'crk', iso: '1011', name: 'Retak memanjang', en: 'Longitudinal crack', vis: true,
    svg: () => sec('crk', {}, { extra: ({ X, Y }) => `<path d="M${X(0.2)},${Y(1.4)} L${X(-0.6)},${Y(-1)} L${X(0.5)},${Y(-3)} L${X(-0.3)},${Y(-5.4)} L${X(0.4)},${Y(-7)}" stroke="#0b0e13" stroke-width="2.4" fill="none"/>${ring(X(0), Y(-2.5), 34)}` }),
    what: 'Retak di sepanjang garis tengah las (sering retak panas/solidifikasi).', cause: 'Bentuk bead terlalu dalam & sempit, kontaminan (S, P), tegangan susut.', check: 'Lup & senter miring; bila ragu MT/PT.', accept: '<b>Tidak diterima</b> di semua acuan.' },
  { id: 'por', iso: '2011 / 2017', name: 'Porositas', en: 'Porosity', vis: true,
    svg: () => sec('por', {}, { extra: ({ X, Y }) => `<circle cx="${X(-1.5)}" cy="${Y(-3)}" r="3.5" fill="#0b0e13"/><circle cx="${X(1.6)}" cy="${Y(-5)}" r="3" fill="#0b0e13"/><circle cx="${X(0.4)}" cy="${Y(1.2)}" r="3" fill="#0b0e13" stroke="#ffd166"/>` }),
    what: 'Rongga gas di logam las; pori permukaan terlihat saat VT, pori dalam tidak.', cause: 'Elektroda lembap, gas pelindung terganggu, permukaan kotor/berminyak.', check: 'Hitung & ukur pori permukaan; pori dalam lewat RT.', accept: 'AWS: butt CJP tegak lurus tegangan tarik tidak boleh ada porositas terlihat; lainnya terbatas. ISO 5817: pori permukaan tidak boleh di B.' },
  { id: 'bt', iso: '510', name: 'Burn-through', en: 'Burn through', vis: true, svg: () => sec('bt', { g: 4 }, { hc: -2.4, hr: 5.5, extra: ({ X, Y }) => ring(X(0), Y(-11), 34) }),
    what: 'Logam las jebol tembus ke sisi root, meninggalkan lubang/cekungan besar.', cause: 'Celah terlalu lebar, root face terlalu tipis, arus terlalu tinggi, travel lambat.', check: 'Terlihat jelas di kedua sisi.', accept: 'Tidak diterima (ISO B & C); D terbatas. Perlu repair.' },
  ...FW_DEFECTS.filter((d) => ['crt', 'spt', 'arc'].includes(d.id)),
];

export function initCatalog(root, LIST = DEFECTS) {
  if (!root) return;
  const seen = new Set();
  root.innerHTML = `<div class="defect-cards">${LIST.map((d) => `<button type="button" class="dcard" data-d="${d.id}" aria-expanded="false">${d.svg()}<span class="iso">ISO 6520-1 · ${d.iso}</span><b>${d.name}</b><span class="vis">${d.vis ? '👁️ Terlihat saat VT' : '🙈 Tidak terlihat saat VT'}</span></button>`).join('')}</div>`;
  const grid = $('.defect-cards', root);
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('.dcard'); if (!b) return;
    const open = b.getAttribute('aria-expanded') === 'true';
    $$('.dcard', grid).forEach((x) => x.setAttribute('aria-expanded', 'false'));
    $$('.dcard-detail', grid).forEach((x) => x.remove());
    if (open) return;
    b.setAttribute('aria-expanded', 'true');
    const d = LIST.find((x) => x.id === b.dataset.d);
    let last = b; $$('.dcard', grid).forEach((c) => { if (c.offsetTop === b.offsetTop) last = c; });
    const det = document.createElement('div'); det.className = 'dcard-detail';
    det.innerHTML = `<h3 style="margin:0">${d.name} <span class="muted" style="font-size:.85rem">· ${d.en} · ISO 6520-1 no. ${d.iso}</span></h3><dl><dt>Apa itu?</dt><dd>${d.what}</dd><dt>Penyebab umum</dt><dd>${d.cause}</dd><dt>Cara inspektur mengecek</dt><dd>${d.check}</dd><dt>Diterima?</dt><dd>${d.accept}</dd></dl>`;
    last.after(det);
    seen.add(d.id); award(`gcat-${d.id}`, 4, '', true);
    if (seen.size === LIST.length) badge('katalog');
  });
}

export function makeDefectRounds(n = 10, LIST = DEFECTS) {
  return shuffle(LIST).slice(0, n).map((d) => {
    const o = shuffle([d.name, ...shuffle(LIST.filter((x) => x.id !== d.id)).slice(0, 3).map((x) => x.name)]);
    return { q: `Cacat apa ini?<div class="svg-panel" style="margin-top:10px;max-width:360px">${d.svg()}</div>`, o, a: o.indexOf(d.name), why: `<b>${d.name}</b> (ISO 6520-1 no. ${d.iso}). ${d.what}` };
  });
}
