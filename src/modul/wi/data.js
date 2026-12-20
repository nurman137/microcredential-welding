// Data modul WI · Welding Imperfection (review asesmen)
import { DEFECTS as FW } from '../fw1/cacat.js';
import { DEFECTS as GW } from '../gw1/cacat.js';

export const BADGES_WI = {
  grup: { ico: '🗂️', name: 'Enam Grup ISO', desc: 'Menyortir cacat ke grup ISO 6520-1 dengan maksimal 2 salah.' },
  flash: { ico: '🧠', name: 'Hafal Nomor', desc: 'Menandai semua kartu nomor cacat sebagai hafal.' },
  katalog: { ico: '📚', name: 'Katalog Lengkap', desc: 'Membuka semua kartu katalog fillet & butt.' },
  pemburu: { ico: '🔍', name: 'Pemburu Cacat', desc: 'Benar ≥ 80% di ronde tebak cacat.' },
  sebab: { ico: '🧪', name: 'Pembaca Penyebab', desc: 'Benar ≥ 80% di ronde penyebab → cacat.' },
  arena100: { ico: '💯', name: 'Sempurna di Arena', desc: 'Satu sesi Arena dengan akurasi 100% (min. 10 keputusan).' },
  arenapro: { ico: '🎲', name: 'Arena Pro', desc: 'Skor satu sesi Arena ≥ 2500.' },
  final: { ico: '🎖️', name: 'Siap Asesmen WI', desc: 'Skor simulasi asesmen WI ≥ 80.' },
};
export const RANKS_WI = [[0, 'Trainee', '🔰'], [300, 'Defect Spotter', '🔍'], [700, 'Defect Hunter', '🎖️'], [1200, 'Senior Defect Hunter', '🏅'], [1800, 'Defect Master', '👑']];
export const GLOSS_WI = {
  imp: ['Imperfection', '', 'Penyimpangan dari las ideal. Belum tentu ditolak.'],
  def: ['Defect', '', 'Imperfection yang melewati batas penerimaan → ditolak.'],
  iso6520: ['ISO 6520-1', '', 'Klasifikasi & penomoran imperfection las fusi (grup 100–600).'],
  iso5817: ['ISO 5817', '', 'Tingkat mutu (B, C, D) & batas imperfection las fusi baja.'],
};

// katalog gabungan (id GW diberi awalan agar unik)
export const ALL = [...FW, ...GW.filter((d) => !['crt', 'spt', 'arc'].includes(d.id)).map((d) => ({ ...d, id: `b-${d.id}`, name: `${d.name} (butt)` }))];

export const GRUP_BINS = [
  { k: '1', label: '100 · Retak', emoji: '⚡' }, { k: '2', label: '200 · Rongga', emoji: '🫧' }, { k: '3', label: '300 · Inklusi padat', emoji: '🪨' },
  { k: '4', label: '400 · Kurang fusi / penetrasi', emoji: '🧩' }, { k: '5', label: '500 · Bentuk & dimensi', emoji: '📐' }, { k: '6', label: '600 · Lain-lain', emoji: '✨' },
];
export const GRUP_ITEMS = [
  ['Retak memanjang (1011)', '1'], ['Crater crack (104)', '1'], ['Pori gas (2011)', '2'], ['Pori permukaan (2017)', '2'], ['Wormhole / pipa gas (2015)', '2'],
  ['Inklusi slag (301)', '3'], ['Inklusi tungsten (3041)', '3'], ['Lack of fusion dinding (4011)', '4'], ['Root tidak tembus (4021)', '4'], ['Undercut (5011)', '5'],
  ['Reinforcement berlebih (502)', '5'], ['Misalignment (507)', '5'], ['Overlap (506)', '5'], ['Arc strike (601)', '6'], ['Spatter (602)', '6'],
].map(([t, k]) => ({ t, k, why: `${t} → grup ${k}00.` }));

export const FLASH = [
  ['100', 'Retak (crack)'], ['104', 'Crater crack'], ['2011', 'Pori gas'], ['2017', 'Pori permukaan'], ['2015', 'Wormhole (rongga memanjang)'], ['301', 'Inklusi slag'], ['3041', 'Inklusi tungsten'],
  ['401', 'Lack of fusion'], ['4021', 'Root tidak tembus'], ['5011', 'Undercut menerus'], ['502', 'Reinforcement berlebih (butt)'], ['503', 'Konveksitas berlebih (fillet)'], ['504', 'Penetrasi berlebih'],
  ['506', 'Overlap'], ['507', 'Misalignment linear'], ['510', 'Burn-through'], ['511', 'Groove kurang terisi (underfill)'], ['512', 'Kaki fillet tidak sama'], ['515', 'Root cekung'], ['5213', 'Throat kurang'], ['601', 'Arc strike'], ['602', 'Spatter'],
].map(([n, name]) => ({ f: `ISO 6520-1 · ${n}`, b: name, tag: `Grup ${n[0]}00` }));

const q = (q_, o, a, why) => ({ q: q_, o, a, why });
export const QUIZ_FINAL = [
  q('ISO 6520-1 grup 100 adalah…', ['Rongga', 'Retak', 'Inklusi', 'Bentuk'], 1, ''),
  q('Undercut termasuk grup…', ['200', '400', '500', '600'], 2, ''),
  q('Inklusi slag termasuk grup…', ['300', '100', '500', '600'], 0, ''),
  q('Penyebab umum porositas…', ['Elektroda lembap, gas pelindung terganggu, permukaan kotor', 'Arus terlalu rendah saja', 'Pelat tebal', 'Preheat tinggi'], 0, ''),
  q('Penyebab umum lack of fusion…', ['Arus terlalu rendah, sudut salah, slag tidak dibersihkan', 'Elektroda kering', 'Pelat tipis', 'Gas terlalu banyak'], 0, ''),
  q('Cacat yang TIDAK terlihat saat VT…', ['Undercut', 'Lack of fusion di dalam & root fillet tidak menyatu', 'Spatter', 'Overlap'], 1, ''),
  q('Imperfection vs defect…', ['Sama', 'Defect = imperfection yang melewati batas penerimaan', 'Defect lebih kecil', 'Imperfection selalu ditolak'], 1, ''),
  q('ISO 5817 level paling ketat…', ['D', 'C', 'B', 'A'], 2, ''),
  q('Crater crack dicegah dengan…', ['Mengisi kawah sebelum mematikan busur', 'Menaikkan arus', 'Preheat 300 °C', 'Mengganti gas'], 0, ''),
  q('Burn-through disebabkan…', ['Celah terlalu lebar / root face tipis / arus tinggi', 'Elektroda lembap', 'Pelat kotor', 'Gas kurang'], 0, ''),
  q('Overlap terjadi karena…', ['Travel lambat, arus rendah, logam cair berlebih', 'Arus tinggi', 'Hidrogen', 'Gas berlebih'], 0, ''),
  q('Inklusi tungsten (3041) muncul pada proses…', ['SMAW', 'GTAW/TIG (elektroda tungsten tersentuh)', 'SAW', 'FCAW'], 1, ''),
  q('Undercut 0,8 mm pada pelat 10 mm, ISO 5817 C (h ≤ 0,1t maks 0,5)…', ['Accept', 'Reject', 'Tidak diatur', 'Accept bila pendek'], 1, ''),
  q('Retak di ISO 5817 level D…', ['Diterima', 'Tidak diterima (kecuali crater crack di D)', 'Diterima bila pendek', 'Tidak diatur'], 1, ''),
  q('Satu sambungan memiliki satu cacat ditolak…', ['Sambungan diterima', 'Sambungan ditolak → NCR → repair → inspeksi ulang', 'Setengah diterima', 'Diabaikan'], 1, ''),
];
