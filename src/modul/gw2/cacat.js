// GW2 · Katalog cacat khas girth weld pipa (memakai kartu GW1 + tambahan pipa)
import { DEFECTS as GW } from '../gw1/cacat.js';

const pipeView = (inner) => `<svg viewBox="0 0 300 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tampak dalam pipa"><rect width="300" height="215" fill="#3a4048"/><rect x="0" y="85" width="300" height="44" fill="#8b9199"/>${inner}<text x="10" y="200" fill="#9aa5b5" font-size="12">tampak dari dalam pipa (root)</text></svg>`;
const EXTRA = [
  { id: 'oks', iso: '—', name: 'Oksidasi root (sugaring)', en: 'Root oxidation', vis: true,
    svg: () => pipeView('<rect x="60" y="82" width="180" height="50" rx="12" fill="#2a2018"/><rect x="70" y="88" width="160" height="38" rx="10" fill="#4a3420"/>'),
    what: 'Root pipa stainless/nikel berwarna gelap & berkerak seperti gula karena teroksidasi.', cause: 'Purging tidak cukup (kadar O₂ tinggi), aliran gas terlalu kecil/besar, kebocoran bendungan purging.', check: 'Borescope/cermin; bandingkan dengan kartu warna (heat tint) di spesifikasi.', accept: 'Biasanya ditolak; batas warna ditentukan spesifikasi proyek (mis. standar heat tint AWS D18.1/D18.2).' },
  { id: 'tie', iso: '—', name: 'Tie-in / start-stop kasar', en: 'Poor restart', vis: true,
    svg: () => pipeView('<path d="M0,107 L120,107" stroke="#c9ced5" stroke-width="20"/><ellipse cx="140" cy="107" rx="30" ry="18" fill="#a9afb7"/><path d="M160,107 L300,107" stroke="#c9ced5" stroke-width="20"/><circle cx="140" cy="107" r="34" fill="none" stroke="#ff4d6d" stroke-width="2"/>'),
    what: 'Sambungan antar elektroda (sering di jam 12 & 6 pada 5G) menggunung, tidak menyatu, atau ada kawah.', cause: 'Ujung las sebelumnya tidak digerinda/dibersihkan, teknik restart kurang.', check: 'Perhatikan khusus di posisi jam awal/akhir tiap welder; cek profil & fusi.', accept: 'Dinilai sebagai cacat profil/fusi sesuai acuan (overlap, underfill, crater crack…).' },
];
export const PIPE_DEFECTS = [...GW.filter((d) => ['ep', 'rc', 'ip', 'bt', 'mis', 'uc', 'rf', 'por', 'crk', 'crt'].includes(d.id)), ...EXTRA];
