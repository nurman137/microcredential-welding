// =========================================================
// Hari 1 · Jenis sambungan yang memakai las fillet (sortir gambar penampang)
// =========================================================
const PL = '#5a626d'; const WD = '#ff9a4a';
const svg = (body) => `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
const rect = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${PL}" stroke="#8b939e" stroke-width=".8"/>`;
const tri = (pts) => `<polygon points="${pts}" fill="${WD}"/>`;

const PICS = {
  tSingle: svg(rect(10, 56, 100, 12) + rect(55, 10, 10, 46) + tri('45,56 55,56 55,46')),
  tDouble: svg(rect(10, 56, 100, 12) + rect(55, 10, 10, 46) + tri('45,56 55,56 55,46') + tri('65,56 75,56 65,46')),
  tSkew: svg(rect(10, 56, 100, 12) + `<polygon points="52,56 62,56 82,12 72,12" fill="${PL}" stroke="#8b939e" stroke-width=".8"/>` + tri('42,56 52,56 56,47') + tri('62,56 72,56 65,49')),
  lapSingle: svg(rect(10, 46, 70, 10) + rect(40, 56, 70, 10) + tri('30,56 40,56 40,46')),
  lapDouble: svg(rect(10, 46, 70, 10) + rect(40, 56, 70, 10) + tri('30,56 40,56 40,46') + tri('80,46 90,46 80,56')),
  cornerIn: svg(rect(20, 56, 80, 10) + rect(20, 10, 10, 46) + tri('30,56 40,56 30,46')),
  cornerOut: svg(rect(30, 56, 70, 10) + rect(20, 10, 10, 56) + tri('30,56 40,56 30,46')),
  cruci: svg(rect(10, 34, 100, 12) + rect(55, 4, 10, 30) + rect(55, 46, 10, 30) + tri('45,34 55,34 55,24') + tri('65,34 75,34 65,24') + tri('45,46 55,46 55,56') + tri('65,46 75,46 65,56')),
  buttV: svg(rect(8, 40, 50, 14) + rect(62, 40, 50, 14) + `<polygon points="50,40 70,40 62,54 58,54" fill="${WD}"/>`),
  buttX: svg(rect(8, 36, 50, 18) + rect(62, 36, 50, 18) + `<polygon points="51,36 69,36 61,45 69,54 51,54 59,45" fill="${WD}"/>`),
};

export const JOINT_BINS = [
  { k: 't', label: 'T-joint', emoji: '⊥' },
  { k: 'lap', label: 'Lap joint', emoji: '▭' },
  { k: 'corner', label: 'Corner joint', emoji: '⌐' },
  { k: 'cruci', label: 'Cruciform', emoji: '✚' },
  { k: 'butt', label: 'Butt (groove, bukan fillet)', emoji: '▬' },
];
export const JOINT_ITEMS = [
  { t: `${PICS.tSingle}<small>web tegak, las satu sisi</small>`, k: 't', why: 'T-joint: satu plat berdiri di atas plat lain. Contoh di kapal: stiffener di pelat lambung.' },
  { t: `${PICS.tDouble}<small>web tegak, las dua sisi</small>`, k: 't', why: 'T-joint las dua sisi (double fillet). Paling umum untuk stiffener dan bracket.' },
  { t: `${PICS.tSkew}<small>web miring</small>`, k: 't', why: 'Skewed T-joint: web miring. Kaki las di sisi sudut tumpul dan sudut lancip jadi berbeda, perhatikan saat mengukur!' },
  { t: `${PICS.lapSingle}<small>plat bertumpuk</small>`, k: 'lap', why: 'Lap joint: dua plat ditumpuk. Kaki vertikal fillet dibatasi tebal plat atas: hati-hati ujung plat atas ikut meleleh.' },
  { t: `${PICS.lapDouble}<small>bertumpuk, dilas dua ujung</small>`, k: 'lap', why: 'Lap joint dilas di kedua ujung tumpukan.' },
  { t: `${PICS.cornerIn}<small>sudut, las di dalam</small>`, k: 'corner', why: 'Corner joint: dua plat bertemu membentuk sudut (L). Fillet di sudut dalam.' },
  { t: `${PICS.cornerOut}<small>sudut, ujung plat menonjol</small>`, k: 'corner', why: 'Corner joint dengan ujung plat menonjol. Fillet tetap di sudut dalam.' },
  { t: `${PICS.cruci}<small>empat fillet</small>`, k: 'cruci', why: 'Cruciform: dua plat menembus satu plat tengah. Sering di sambungan geladak–sekat. Sensitif terhadap lamellar tearing.' },
  { t: `${PICS.buttV}<small>dua plat sebidang, kampuh V</small>`, k: 'butt', why: 'Butt joint dengan groove V: bukan fillet. Itu materi Groove Weld Inspection 1 (Pak Asrafi).' },
  { t: `${PICS.buttX}<small>dua plat sebidang, kampuh X</small>`, k: 'butt', why: 'Butt joint kampuh X (double V): groove weld, bukan fillet.' },
];
