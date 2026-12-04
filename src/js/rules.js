// =========================================================
// Mesin aturan penerimaan (acceptance criteria) untuk latihan.
// RINGKASAN untuk pembelajaran, bukan teks asli code/standar.
// Selalu cocokkan dengan edisi resmi yang berlaku di proyek.
//   AWS D1.1/D1.1M:2020 — Tabel 8.1 (kriteria visual) & ketentuan profil las (7.23)
//   ISO 5817:2014 — Tabel 1 (batas imperfection, t > 3 mm)
// =========================================================

// ---- BKI: DIISI OLEH INSTRUKTUR ----
// Isi angka batas sesuai BKI Rules (volume & edisi yang dipakai di kelas/proyek).
// Biarkan null jika belum diisi; web akan menampilkan "cek rules BKI".
// Contoh: undercut: { max: 0.5, ref: 'BKI Rules Vol. ... Sec. ... (edisi 20..)' }
export const BKI_RULES = {
  edition: '',          // mis. 'BKI Rules for Welding, edisi 2024'
  crack: null,
  undercut: null,       // { max: mm, ref: '' }
  porosity: null,       // { maxDia: mm, ref: '' }
  convexity: null,      // { max: mm, ref: '' }
  overlap: null,        // { allowed: false, ref: '' }
  arcstrike: null,
  spatter: null,
  undersize: null,
  reinforcement: null,
  misalignment: null,
  underfill: null,
  cratercrack: null,
};

export const CODES = {
  'aws-s': { short: 'AWS statis', name: 'AWS D1.1 · nontubular beban statis', color: '#49c6f2' },
  'aws-c': { short: 'AWS siklik', name: 'AWS D1.1 · nontubular beban siklik', color: '#7fb0ff' },
  'iso-B': { short: 'ISO B', name: 'ISO 5817 · level B (ketat)', color: '#ff7a1a' },
  'iso-C': { short: 'ISO C', name: 'ISO 5817 · level C (menengah)', color: '#ffa24d' },
  'iso-D': { short: 'ISO D', name: 'ISO 5817 · level D (longgar)', color: '#ffc58a' },
  bki: { short: 'BKI', name: 'BKI Rules (diisi instruktur)', color: '#3ddc97' },
};

export const DEFECT_NAMES = {
  crack: 'Crack (retak)',
  undercut: 'Undercut',
  porosity: 'Porosity permukaan',
  convexity: 'Convexity berlebih (fillet)',
  overlap: 'Overlap',
  arcstrike: 'Arc strike',
  spatter: 'Spatter',
  undersize: 'Fillet kurang ukuran (undersize)',
  reinforcement: 'Reinforcement berlebih (groove/butt)',
  misalignment: 'Misalignment (hi-lo) butt',
  underfill: 'Underfill (groove kurang terisi)',
  cratercrack: 'Crater crack',
};

const mm = (v) => `${String(+(+v).toFixed(2)).replace('.', ',')} mm`;
const R_AWS = 'AWS D1.1:2020 Tabel 8.1';
const R_AWS_PROF = 'AWS D1.1:2020 ketentuan profil las (7.23)';
const R_AWS_ALIGN = 'AWS D1.1:2020 ketentuan alignment sambungan butt (Clause 7)';
const R_ISO = (n) => `ISO 5817:2014 Tabel 1 · ref. ISO 6520-1 no. ${n}`;

// Batas convexity fillet AWS berdasarkan lebar muka las W
export function awsConvexityLimit(W) {
  if (W <= 8) return 2;
  if (W < 25) return 3;
  return 5;
}
// Batas undersize fillet AWS berdasarkan ukuran nominal L
export function awsUndersizeLimit(L) {
  if (L <= 5) return 2;
  if (L < 8) return 2.5;
  return 3;
}

const iso = (lvl, b, c, d) => ({ B: b, C: c, D: d }[lvl]);

/**
 * p (parameter):
 *  t: tebal material (mm), h: tinggi/kedalaman cacat (mm), len: panjang cacat (mm)
 *  acc: panjang akumulasi undercut dalam 300 mm, transverse: las tegak lurus tegangan tarik (anggota utama)
 *  d: diameter pori terbesar, sum25: jumlah diameter pori ≥1 mm per 25 mm, sum300, count100: jumlah pori per 100 mm
 *  a: throat fillet, b/W: lebar muka las, L: ukuran nominal fillet, pctLen: % panjang yang undersize
 *  spec: catatan spesifikasi proyek (untuk spatter)
 * return { ok: true|false|null, limit, ref, note }
 */
export function evaluate(code, defect, p = {}) {
  if (code === 'bki') return evalBKI(defect, p);
  const isAWS = code.startsWith('aws');
  const lvl = code.slice(-1);
  switch (defect) {
    case 'crack':
      return isAWS
        ? { ok: false, limit: 'Tidak diizinkan, berapa pun ukurannya', ref: R_AWS }
        : { ok: false, limit: 'Tidak diizinkan (semua level)', ref: R_ISO('100') };

    case 'undercut': {
      if (code === 'aws-s') {
        if (p.t >= 25) return { ok: p.h <= 2, limit: '≤ 2 mm (material ≥ 25 mm)', ref: R_AWS };
        if (p.h <= 1) return { ok: true, limit: '≤ 1 mm (material < 25 mm)', ref: R_AWS };
        const acc = p.acc ?? p.len ?? 0;
        if (p.h <= 2 && acc <= 50) return { ok: true, limit: '≤ 2 mm boleh, asal akumulasi ≤ 50 mm per 300 mm', ref: R_AWS, note: 'Masuk pengecualian akumulasi.' };
        return { ok: false, limit: '≤ 1 mm (pengecualian: ≤ 2 mm untuk akumulasi ≤ 50 mm per 300 mm)', ref: R_AWS };
      }
      if (code === 'aws-c') {
        if (p.transverse) return { ok: p.h <= 0.25, limit: '≤ 0,25 mm (anggota utama, las tegak lurus tegangan tarik)', ref: R_AWS };
        return { ok: p.h <= 1, limit: '≤ 1 mm (kasus lain)', ref: R_AWS };
      }
      const lim = iso(lvl, Math.min(0.05 * p.t, 0.5), Math.min(0.1 * p.t, 0.5), Math.min(0.2 * p.t, 1));
      const txt = iso(lvl, 'h ≤ 0,05·t, maks 0,5 mm', 'h ≤ 0,1·t, maks 0,5 mm', 'h ≤ 0,2·t, maks 1 mm');
      return { ok: p.h <= lim + 1e-9, limit: `${txt} → ${mm(lim)}`, ref: R_ISO('5011/5012'), note: 'ISO juga mensyaratkan transisi yang halus.' };
    }

    case 'porosity': {
      if (isAWS && p.groove && p.cjpT) {
        return { ok: (p.count ?? 1) === 0, limit: 'Butt CJP tegak lurus tegangan tarik: tidak boleh ada porositas terlihat', ref: R_AWS };
      }
      if (code === 'aws-s') {
        const ok = (p.sum25 ?? 0) <= 10 && (p.sum300 ?? p.sum25 ?? 0) <= 20;
        return { ok, limit: `Jumlah diameter pori (≥ 1 mm) ≤ 10 mm per 25 mm dan ≤ 20 mm per 300 mm (${p.groove ? 'groove' : 'fillet'})`, ref: R_AWS };
      }
      if (code === 'aws-c') {
        const ok = (p.count100 ?? 0) <= 1 && p.d <= 2.5;
        return { ok, limit: `Maks 1 pori per 100 mm, diameter ≤ 2,5 mm (${p.groove ? 'groove' : 'fillet'})`, ref: R_AWS };
      }
      if (lvl === 'B') return { ok: false, limit: 'Pori permukaan tidak diizinkan', ref: R_ISO('2017') };
      const base = p.a ?? p.s; const sym = p.a != null ? 'a' : 's';
      const lim = lvl === 'C' ? Math.min(0.2 * base, 2) : Math.min(0.3 * base, 3);
      return { ok: p.d <= lim + 1e-9, limit: `d ≤ ${lvl === 'C' ? '0,2' : '0,3'}·${sym}, maks ${lvl === 'C' ? 2 : 3} mm → ${mm(lim)}`, ref: R_ISO('2017') };
    }

    case 'convexity': {
      if (isAWS) {
        const lim = awsConvexityLimit(p.b);
        return { ok: p.h <= lim, limit: `Lebar muka W = ${mm(p.b)} → convexity ≤ ${mm(lim)}`, ref: R_AWS_PROF };
      }
      const lim = iso(lvl, Math.min(1 + 0.1 * p.b, 3), Math.min(1 + 0.15 * p.b, 4), Math.min(1 + 0.25 * p.b, 5));
      const txt = iso(lvl, 'h ≤ 1 + 0,1·b, maks 3', 'h ≤ 1 + 0,15·b, maks 4', 'h ≤ 1 + 0,25·b, maks 5');
      return { ok: p.h <= lim + 1e-9, limit: `${txt} → ${mm(lim)}`, ref: R_ISO('503') };
    }

    case 'overlap': {
      if (isAWS) return { ok: false, limit: 'Overlap termasuk profil yang tidak dapat diterima', ref: R_AWS_PROF };
      if (lvl !== 'D') return { ok: false, limit: 'Tidak diizinkan', ref: R_ISO('506') };
      const lim = 0.2 * p.b;
      return { ok: p.h <= lim + 1e-9, limit: `h ≤ 0,2·b → ${mm(lim)}`, ref: R_ISO('506') };
    }

    case 'arcstrike':
      if (isAWS) return { ok: false, limit: 'Harus dihindari; bila ada retak/cacat akibat arc strike → gerinda halus lalu periksa', ref: 'AWS D1.1:2020 ketentuan arc strikes (Clause 7)', note: 'Tidak "dibiarkan begitu saja": perlu tindakan.' };
      if (lvl === 'D') return { ok: true, limit: 'Diizinkan jika sifat base metal tidak terpengaruh', ref: R_ISO('601'), note: 'Bersyarat. Kalau ragu, tanya engineer.' };
      return { ok: false, limit: 'Tidak diizinkan', ref: R_ISO('601') };

    case 'spatter':
      return { ok: !p.spec, limit: p.spec ? `Spesifikasi proyek: ${p.spec}` : 'Tergantung aplikasi & spesifikasi (mis. sebelum coating)', ref: isAWS ? 'Spesifikasi proyek' : R_ISO('602'), note: 'Code tidak memberi angka; spesifikasi proyek yang menentukan.' };

    case 'undersize': {
      if (isAWS) {
        const lim = awsUndersizeLimit(p.L);
        const ok = (p.L - (p.actual ?? p.L)) <= lim && (p.pctLen ?? 0) <= 10;
        return { ok, limit: `Ukuran ${mm(p.L)} → boleh kurang ≤ ${mm(lim)}, maksimal 10% panjang las`, ref: R_AWS };
      }
      if (lvl === 'B') return { ok: false, limit: 'Throat kurang tidak diizinkan', ref: R_ISO('5213') };
      const h = p.ah ?? 0;
      const lim = lvl === 'C' ? Math.min(0.3 + 0.1 * p.a, 1) : Math.min(0.3 + 0.1 * p.a, 2);
      return { ok: h <= lim + 1e-9 && !!p.short, limit: `Hanya cacat pendek: h ≤ 0,3 + 0,1·a, maks ${lvl === 'C' ? 1 : 2} mm → ${mm(lim)}`, ref: R_ISO('5213') };
    }

    case 'reinforcement': {
      if (isAWS) return { ok: p.h <= 3, limit: 'Reinforcement ≤ 3 mm', ref: R_AWS_PROF };
      const lim = iso(lvl, Math.min(1 + 0.1 * p.b, 5), Math.min(1 + 0.15 * p.b, 7), Math.min(1 + 0.25 * p.b, 10));
      const txt = iso(lvl, 'h ≤ 1 + 0,1·b, maks 5', 'h ≤ 1 + 0,15·b, maks 7', 'h ≤ 1 + 0,25·b, maks 10');
      return { ok: p.h <= lim + 1e-9, limit: `${txt} → ${mm(lim)}`, ref: R_ISO('502') };
    }
    case 'misalignment': {
      if (isAWS) {
        const lim = Math.min(0.1 * p.t, 3);
        return { ok: p.h <= lim + 1e-9, limit: `Offset ≤ 10% tebal plat tertipis, maks 3 mm → ${mm(lim)}`, ref: R_AWS_ALIGN };
      }
      const lim = iso(lvl, Math.min(0.1 * p.t, 3), Math.min(0.15 * p.t, 4), Math.min(0.25 * p.t, 5));
      const txt = iso(lvl, 'h ≤ 0,1·t, maks 3 mm', 'h ≤ 0,15·t, maks 4 mm', 'h ≤ 0,25·t, maks 5 mm');
      return { ok: p.h <= lim + 1e-9, limit: `${txt} → ${mm(lim)}`, ref: R_ISO('507') };
    }

    case 'underfill': {
      if (isAWS) return { ok: false, limit: 'Groove kurang terisi (underfill) termasuk profil yang tidak dapat diterima', ref: R_AWS_PROF };
      const lim = iso(lvl, Math.min(0.05 * p.t, 0.5), Math.min(0.1 * p.t, 1), Math.min(0.2 * p.t, 2));
      const txt = iso(lvl, 'cacat pendek: h ≤ 0,05·t, maks 0,5 mm', 'cacat pendek: h ≤ 0,1·t, maks 1 mm', 'cacat pendek: h ≤ 0,2·t, maks 2 mm');
      return { ok: p.h <= lim + 1e-9 && p.short !== false, limit: `${txt} → ${mm(lim)}`, ref: R_ISO('511') };
    }

    case 'cratercrack':
      if (isAWS) return { ok: false, limit: 'Crack tidak diterima berapa pun ukurannya; crater wajib terisi', ref: R_AWS };
      return lvl === 'D'
        ? { ok: true, limit: 'Diizinkan pada level D', ref: R_ISO('104') }
        : { ok: false, limit: 'Tidak diizinkan', ref: R_ISO('104') };

    default:
      return { ok: null, limit: '—', ref: '' };
  }
}

function evalBKI(defect, p) {
  const r = BKI_RULES[defect];
  const ed = BKI_RULES.edition ? ` (${BKI_RULES.edition})` : '';
  if (!r) return { ok: null, limit: 'Belum diisi: cek BKI Rules edisi yang berlaku', ref: `BKI Rules${ed}`, note: 'Instruktur dapat mengisi angka ini di src/js/rules.js (BKI_RULES).' };
  if (defect === 'crack') return { ok: false, limit: 'Tidak diizinkan', ref: r.ref || 'BKI Rules' };
  if (r.allowed === false) return { ok: false, limit: 'Tidak diizinkan', ref: r.ref || 'BKI Rules' };
  if (typeof r.max === 'number') return { ok: (p.h ?? 0) <= r.max, limit: `≤ ${mm(r.max)}`, ref: r.ref || 'BKI Rules' };
  if (typeof r.maxDia === 'number') return { ok: (p.d ?? 0) <= r.maxDia, limit: `diameter ≤ ${mm(r.maxDia)}`, ref: r.ref || 'BKI Rules' };
  return { ok: null, limit: 'Lihat BKI Rules', ref: r.ref || 'BKI Rules' };
}

// ---- Kasus benda uji FW-07 (model 3D) ----
// T-joint: base plate 12 mm, web 10 mm, fillet nominal z = 10 mm (a ≈ 7 mm), lebar muka b ≈ 14 mm
export const FW07 = {
  info: 'Benda uji FW-07 · T-joint fillet · base plate 12 mm, web 10 mm · fillet z = 10 mm (a ≈ 7 mm, lebar muka b ≈ 14 mm) · panjang 260 mm',
  ctx: 'Untuk AWS siklik: anggota utama, las tegak lurus tegangan tarik. Spesifikasi proyek: spatter wajib dibersihkan sebelum painting.',
  findings: {
    overlap: { defect: 'overlap', loc: '15–45 mm dari ujung kiri, toe bawah', meas: 'h = 1,5 mm, panjang 30 mm', p: { h: 1.5, b: 14 } },
    undercut: { defect: 'undercut', loc: '55–85 mm, toe atas (web 10 mm)', meas: 'kedalaman 0,8 mm, panjang 30 mm', p: { h: 0.8, t: 10, len: 30, acc: 30, transverse: true } },
    crack: { defect: 'crack', loc: '100–125 mm, muka las', meas: 'retak memanjang ±25 mm', p: {} },
    porosity: { defect: 'porosity', loc: '140–165 mm, muka las', meas: '6 pori dalam 25 mm; Ø terbesar 1,8 mm; Σ Ø (≥ 1 mm) = 6,9 mm', p: { d: 1.8, sum25: 6.9, sum300: 6.9, count100: 6, a: 7 } },
    convex: { defect: 'convexity', loc: '178–228 mm', meas: 'convexity 4,0 mm, lebar muka 14 mm', p: { h: 4, b: 14 } },
    spatter: { defect: 'spatter', loc: 'base plate & web, 135–195 mm', meas: '±60 butir', p: { spec: 'spatter wajib dibersihkan sebelum painting' } },
    arcstrike: { defect: 'arcstrike', loc: '30 mm dari ujung kiri, base plate', meas: 'bintik Ø ±4 mm', p: {} },
  },
};

// ---- Kasus benda uji BW-02 (model 3D kedua) ----
// Butt joint groove V, CJP, plat 12 mm, lebar muka las b ≈ 16 mm, panjang 260 mm
export const BW02 = {
  info: 'Benda uji BW-02 · butt joint groove V (CJP) · plat 12 mm · lebar muka las b ≈ 16 mm · panjang 260 mm',
  ctx: 'Las butt tegak lurus tegangan tarik (berlaku untuk AWS statis & siklik). Kriteria undercut AWS siklik: anggota utama.',
  joint: 'BW-02 (butt groove V, CJP)', wps: 'WPS-BW-005 Rev. 0', welder: 'W-31',
  findings: {
    reinf: { defect: 'reinforcement', loc: '168–226 mm dari ujung kiri, muka las', meas: 'tinggi 3,6 mm, lebar muka 16 mm', p: { h: 3.6, b: 16 } },
    misalign: { defect: 'misalignment', loc: 'sepanjang sambungan', meas: 'beda tinggi 1,0 mm (plat 12 mm)', p: { h: 1.0, t: 12 } },
    undercut: { defect: 'undercut', loc: '14–48 mm, toe plat kiri', meas: 'kedalaman 0,6 mm, panjang 34 mm', p: { h: 0.6, t: 12, len: 34, acc: 34, transverse: true } },
    underfill: { defect: 'underfill', loc: '64–106 mm, muka las', meas: 'muka las 0,8 mm di bawah permukaan plat, panjang 20 mm', p: { h: 0.8, t: 12, short: true } },
    tcrack: { defect: 'crack', loc: '126 mm, melintang las', meas: 'retak melintang ±12 mm', p: {} },
    porosity: { defect: 'porosity', loc: '234–239 mm, muka las', meas: '2 pori; Ø terbesar 1,2 mm', p: { d: 1.2, sum25: 1.2, sum300: 1.2, count100: 2, count: 2, s: 12, groove: true, cjpT: true } },
    cratercrack: { defect: 'cratercrack', loc: 'ujung kanan las (254 mm)', meas: 'retak bintang ±3 mm di kawah', p: {} },
  },
};
