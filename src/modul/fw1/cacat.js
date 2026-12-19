// =========================================================
// Hari 3 · Katalog cacat las fillet (penampang & tampak atas)
// =========================================================
import { award, badge } from '../../js/xp.js';
import { $, $$, shuffle } from '../kit.js';
import { sectionSVG } from './geo.js';

const sec = (g, extra, id) => sectionSVG(g, { S: 11, ox: 95, oy: 190, W: 300, H: 215, tw: 6, tb: 2.2, id, extra });
const BASE = { z1: 10, z2: 10, c: 0.8, p: 0.6 };
const nominal = ({ X, Y }, z) => `<path d="M${X(z)},${Y(0)} L${X(0)},${Y(z)}" stroke="#49c6f2" stroke-width="1.6" stroke-dasharray="5 4"/><text x="${X(z) + 6}" y="${Y(0) - 6}" fill="#49c6f2" font-size="11">gambar</text>`;

function topView(extra) {
  let ripples = '';
  for (let x = 40; x < 230; x += 9) ripples += `<path d="M${x},70 q6,25 0,50" stroke="#a9afb7" stroke-width="1.2" fill="none"/>`;
  return `<svg viewBox="0 0 300 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tampak atas las"><rect x="0" y="0" width="300" height="215" fill="#3a4048"/>
    <rect x="0" y="60" width="300" height="70" fill="#4a515b"/><path d="M30,70 L232,70 Q262,95 232,120 L30,120 Z" fill="#8b9199" stroke="#d5dae0" stroke-width="1.4"/>${ripples}${extra}
    <text x="10" y="200" fill="#9aa5b5" font-size="12">tampak atas</text></svg>`;
}

export const DEFECTS = [
  { id: 'uc', iso: '5011', name: 'Undercut', en: 'Undercut', vis: true,
    svg: () => sec(BASE, ({ X, Y }) => `<path d="M${X(0)},${Y(10)} L${X(-0.9)},${Y(10.6)} L${X(-0.6)},${Y(11.8)} L${X(0)},${Y(12.2)} Z" fill="#0b0e13"/><circle cx="${X(-0.4)}" cy="${Y(11)}" r="16" fill="none" stroke="#ff4d6d" stroke-width="2"/>`, 'uc'),
    what: 'Alur/takik di logam induk sepanjang toe yang tidak terisi logam las.',
    cause: 'Arus atau tegangan terlalu tinggi, sudut elektroda salah (terlalu mengarah ke web), travel speed terlalu cepat, posisi vertikal/horizontal.',
    check: 'Ukur kedalaman dengan bridge cam gauge / undercut gauge, catat panjang dan akumulasinya per 300 mm.',
    accept: 'Ada batas kedalaman (AWS: menurut tebal & jenis beban; ISO 5817: 0,05t / 0,1t / 0,2t dengan batas maksimum).' },
  { id: 'cvx', iso: '503', name: 'Konveksitas berlebih', en: 'Excessive convexity', vis: true,
    svg: () => sec({ ...BASE, c: 3.2 }, (o) => nominal(o, 10), 'cvx'),
    what: 'Muka las terlalu menggembung keluar dari garis toe–toe.',
    cause: 'Travel speed terlalu lambat, arus terlalu rendah, ayunan elektroda terlalu sempit.',
    check: 'Ukur tinggi gembungan dari garis toe–toe (fillet gauge sisi convexity / bridge cam).',
    accept: 'AWS: menurut lebar muka W. ISO 5817: h ≤ 1 + 0,1b / 0,15b / 0,25b (B/C/D) dengan batas maksimum.' },
  { id: 'ov', iso: '506', name: 'Overlap', en: 'Overlap', vis: true,
    svg: () => sec(BASE, ({ X, Y }) => `<path d="M${X(9.6)},${Y(0.3)} Q${X(12)},${Y(2.2)} ${X(13.6)},${Y(0)} Z" fill="#8b9199" stroke="#d5dae0" stroke-width="1.4"/><path d="M${X(10)},${Y(0) - 1} L${X(13.4)},${Y(0) - 1}" stroke="#0b0e13" stroke-width="2.4"/><circle cx="${X(12)}" cy="${Y(0.8)}" r="20" fill="none" stroke="#ff4d6d" stroke-width="2"/>`, 'ov'),
    what: 'Logam las meluber menutupi permukaan plat di toe tanpa menyatu (ada celah di bawahnya).',
    cause: 'Travel speed terlalu lambat, arus rendah, sudut elektroda salah, logam cair terlalu banyak (posisi horizontal/2F).',
    check: 'Lihat sudut toe yang "menggantung" seperti lidah; ujung kuku atau pisau bisa masuk ke celahnya.',
    accept: 'AWS: profil tidak dapat diterima. ISO 5817: tidak boleh di B & C; D terbatas (h ≤ 0,2b).' },
  { id: 'thin', iso: '5213', name: 'Throat kurang', en: 'Insufficient throat thickness', vis: true,
    svg: () => sec({ ...BASE, c: -1.8 }, (o) => nominal(o, 10), 'thin'),
    what: 'Throat aktual lebih tipis dari yang diminta gambar. Sering pada las cekung: kakinya terlihat cukup, lehernya tipis.',
    cause: 'Muka cekung, travel speed terlalu cepat, logam pengisi kurang.',
    check: 'Pakai sisi throat fillet gauge (profil cekung). Jangan hanya ukur kaki!',
    accept: 'AWS: undersize ada batasnya (lihat tabel). ISO 5817: B tidak boleh; C & D hanya cacat pendek dengan batas tertentu.' },
  { id: 'thick', iso: '5214', name: 'Throat berlebih', en: 'Excessive throat thickness', vis: true,
    svg: () => sec({ z1: 13, z2: 13, c: 1.6, p: 0.6 }, (o) => nominal(o, 8.5), 'thick'),
    what: 'Fillet jauh lebih besar dari gambar. Bukan "makin besar makin aman": bisa menambah distorsi, tegangan sisa, dan boros.',
    cause: 'Welder "biar aman" menambah lapisan, tidak ada kontrol ukuran.',
    check: 'Ukur kaki/throat, bandingkan dengan gambar.',
    accept: 'ISO 5817 membatasi di level B & C; D tidak dibatasi. AWS: cek spesifikasi/gambar.' },
  { id: 'asym', iso: '512', name: 'Kaki tidak sama', en: 'Excessive asymmetry (unequal legs)', vis: true,
    svg: () => sec({ z1: 13, z2: 6.5, c: 0.6, p: 0.4 }, (o) => nominal(o, 9), 'asym'),
    what: 'Satu kaki jauh lebih panjang dari kaki lainnya (kecuali memang diminta gambar).',
    cause: 'Sudut elektroda tidak membagi dua sudut sambungan, posisi horizontal (logam turun ke plat bawah).',
    check: 'Ukur kedua kaki. Ukuran fillet = kaki TERKECIL.',
    accept: 'ISO 5817: h ≤ 1,5 + 0,15a / 2 + 0,15a / 2 + 0,2a (B/C/D). AWS: kedua kaki harus ≥ ukuran minimum.' },
  { id: 'lof', iso: '401', name: 'Lack of fusion (sisi web)', en: 'Lack of fusion', vis: false,
    svg: () => sec(BASE, ({ X, Y }) => `<path d="M${X(0.15)},${Y(0.6)} L${X(0.15)},${Y(7)}" stroke="#0b0e13" stroke-width="3.4"/><circle cx="${X(0.2)}" cy="${Y(4)}" r="28" fill="none" stroke="#ff4d6d" stroke-width="2"/>`, 'lof'),
    what: 'Logam las tidak menyatu dengan logam induk atau dengan lapisan sebelumnya.',
    cause: 'Arus terlalu rendah, busur diarahkan salah, permukaan kotor/berkerak, travel speed terlalu cepat.',
    check: '<b>Biasanya tidak terlihat dari luar.</b> Dideteksi dengan makro etsa, fillet break test, atau UT. Inspektur VT mencegahnya dengan mengawasi parameter & kebersihan.',
    accept: 'Tidak diterima (AWS & ISO B/C; D sangat terbatas).' },
  { id: 'root', iso: '4021', name: 'Root tidak tembus', en: 'Incomplete root penetration', vis: false,
    svg: () => sec({ ...BASE, p: 0 }, ({ X, Y }) => `<polygon points="${X(0)},${Y(0)} ${X(2.2)},${Y(0)} ${X(0)},${Y(2.2)}" fill="#0b0e13"/><circle cx="${X(0.7)}" cy="${Y(0.7)}" r="22" fill="none" stroke="#ff4d6d" stroke-width="2"/>`, 'root'),
    what: 'Logam las tidak sampai ke root. Throat efektif berkurang.',
    cause: 'Arus rendah, elektroda terlalu besar untuk sudut sambungan, celah fit-up salah.',
    check: '<b>Tidak terlihat saat VT</b>. Dicek dengan makro etsa atau fillet break test. VT bisa mencegah: cek fit-up (celah root) sebelum las.',
    accept: 'ISO 5817: tidak boleh di B & C. AWS: tergantung jenis sambungan & desain.' },
  { id: 'por', iso: '2011 / 2017', name: 'Porositas', en: 'Gas pore / surface pore', vis: true,
    svg: () => sec(BASE, ({ X, Y }) => `<circle cx="${X(3)}" cy="${Y(3)}" r="4" fill="#0b0e13"/><circle cx="${X(5)}" cy="${Y(2)}" r="3" fill="#0b0e13"/><circle cx="${X(2.4)}" cy="${Y(5.2)}" r="3.2" fill="#0b0e13"/><circle cx="${X(5.6)}" cy="${Y(5.4)}" r="3" fill="#0b0e13" stroke="#ffd166"/><text x="${X(6.8)}" y="${Y(6.4)}" fill="#ffd166" font-size="11">pori permukaan</text>`, 'por'),
    what: 'Rongga gas yang terperangkap di logam las. Yang terbuka di permukaan (2017) terlihat saat VT; yang di dalam (2011) tidak.',
    cause: 'Elektroda lembap, gas pelindung kurang/terganggu angin, permukaan berminyak/berkarat/primer tebal, busur terlalu panjang.',
    check: 'Hitung jumlah dan ukur diameter pori terbesar, cek jumlah diameter per panjang tertentu.',
    accept: 'AWS: jumlah diameter per 25 mm & 300 mm (statis) atau jumlah per 100 mm (siklik). ISO 5817: pori permukaan tidak boleh di B.' },
  { id: 'crk', iso: '100', name: 'Retak (crack)', en: 'Crack', vis: true,
    svg: () => sec(BASE, ({ X, Y }) => `<path d="M${X(0.4)},${Y(0.4)} L${X(1.6)},${Y(1.2)} L${X(2.4)},${Y(2.6)} L${X(3.7)},${Y(3.3)} L${X(4.4)},${Y(4.8)} L${X(5.4)},${Y(5.5)}" stroke="#0b0e13" stroke-width="2.6" fill="none"/><text x="${X(6)}" y="${Y(7)}" fill="#ff4d6d" font-size="11">retak leher</text>`, 'crk'),
    what: 'Pecahan/belahan di logam las atau HAZ. Bisa memanjang, melintang, di leher, di toe, atau di root.',
    cause: 'Hidrogen + tegangan + struktur keras (retak dingin), kontraksi saat membeku (retak panas), las terlalu kecil di plat tebal.',
    check: 'Lihat dengan lup & senter miring. Bila ragu, PT/MT. Jangan pernah "dibiarkan" atau ditutup gerinda tanpa prosedur.',
    accept: '<b>Tidak diterima</b> di AWS dan semua level ISO 5817. Satu retak = reject.' },
  { id: 'crt', iso: '104', name: 'Crater crack', en: 'Crater crack', vis: true,
    svg: () => topView('<circle cx="232" cy="95" r="12" fill="#6d737b"/><path d="M232,95 l-9,-7 M232,95 l10,-6 M232,95 l-2,12 M232,95 l9,6" stroke="#0b0e13" stroke-width="2"/><circle cx="232" cy="95" r="24" fill="none" stroke="#ff4d6d" stroke-width="2"/>'),
    what: 'Retak bintang di kawah ujung las (tempat busur dimatikan).',
    cause: 'Busur dimatikan mendadak tanpa mengisi kawah, logam kawah membeku tidak merata.',
    check: 'Periksa setiap ujung las dan sambungan antar elektroda (stop–start).',
    accept: 'AWS: retak tidak diterima, kawah harus terisi. ISO 5817: hanya boleh di level D.' },
  { id: 'spt', iso: '602', name: 'Spatter', en: 'Spatter', vis: true,
    svg: () => topView([[60, 40], [90, 30], [120, 45], [150, 28], [190, 40], [80, 150], [130, 160], [175, 145], [210, 158], [105, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${2 + (x % 3)}" fill="#c2c7ce"/>`).join('')),
    what: 'Butiran logam cair yang memercik dan menempel di plat sekitar las.',
    cause: 'Arus terlalu tinggi, busur panjang, polaritas/gas salah, kawat kotor.',
    check: 'Lihat di sekitar las. Penting bila akan dicat/coating atau ada persyaratan kebersihan.',
    accept: 'Code biasanya tidak memberi angka: spesifikasi proyek yang menentukan (mis. wajib dibersihkan sebelum painting).' },
  { id: 'arc', iso: '601', name: 'Arc strike', en: 'Stray arc', vis: true,
    svg: () => topView('<circle cx="150" cy="30" r="9" fill="#2b2f35" stroke="#5d84a3" stroke-width="3"/><circle cx="150" cy="30" r="18" fill="none" stroke="#ff4d6d" stroke-width="2"/>'),
    what: 'Bekas busur yang tersulut di luar area las (elektroda "dicolek" ke plat).',
    cause: 'Menyalakan busur di plat, klem massa longgar, kabel/holder menyentuh plat.',
    check: 'Cari bintik terbakar di plat sekitar las. Bisa jadi titik keras/mikro retak.',
    accept: 'AWS: harus dihindari; bila ada, digerinda halus lalu diperiksa. ISO 5817: hanya boleh di D bila sifat material tidak terpengaruh.' },
];

export function initCatalog(root) {
  if (!root) return;
  const seen = new Set();
  root.innerHTML = `<div class="defect-cards">${DEFECTS.map((d) => `<button type="button" class="dcard" data-d="${d.id}" aria-expanded="false">${d.svg()}<span class="iso">ISO 6520-1 · ${d.iso}</span><b>${d.name}</b><span class="vis">${d.vis ? '👁️ Terlihat saat VT' : '🙈 Tidak terlihat saat VT'}</span></button>`).join('')}</div>`;
  const grid = $('.defect-cards', root);
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('.dcard'); if (!b) return;
    const open = b.getAttribute('aria-expanded') === 'true';
    $$('.dcard', grid).forEach((x) => x.setAttribute('aria-expanded', 'false'));
    $$('.dcard-detail', grid).forEach((x) => x.remove());
    if (open) return;
    b.setAttribute('aria-expanded', 'true');
    const d = DEFECTS.find((x) => x.id === b.dataset.d);
    // sisipkan detail setelah kartu terakhir di baris yang sama
    const cards = $$('.dcard', grid); const top = b.offsetTop;
    let last = b; cards.forEach((c) => { if (c.offsetTop === top) last = c; });
    const det = document.createElement('div'); det.className = 'dcard-detail';
    det.innerHTML = `<h3 style="margin:0">${d.name} <span class="muted" style="font-size:.85rem">· ${d.en} · ISO 6520-1 no. ${d.iso}</span></h3>
      <dl><dt>Apa itu?</dt><dd>${d.what}</dd><dt>Penyebab umum</dt><dd>${d.cause}</dd><dt>Cara inspektur mengecek</dt><dd>${d.check}</dd><dt>Diterima?</dt><dd>${d.accept}</dd></dl>`;
    last.after(det);
    seen.add(d.id); award(`cat-${d.id}`, 4, '', true);
    if (seen.size === DEFECTS.length) { badge('katalog'); }
  });
}

export function makeDefectRounds(n = 10) {
  return shuffle(DEFECTS).slice(0, n).map((d) => {
    const others = shuffle(DEFECTS.filter((x) => x.id !== d.id)).slice(0, 3).map((x) => x.name);
    const o = shuffle([d.name, ...others]);
    return { q: `Cacat apa ini?<div class="svg-panel" style="margin-top:10px;max-width:360px">${d.svg()}</div>`, o, a: o.indexOf(d.name), why: `<b>${d.name}</b> (ISO 6520-1 no. ${d.iso}). ${d.what}` };
  });
}
