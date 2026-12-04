// "Buku Saku": ringkasan kriteria penerimaan visual (drawer yang bisa dibuka di Misi 2 & 3)
import { BKI_RULES, DEFECT_NAMES } from './rules.js';
import { award } from './xp.js';

const AWS_ROWS = [
  ['Crack', 'Tidak diterima, berapa pun ukuran & lokasinya.', 'Sama.'],
  ['Fusi', 'Harus fusi sempurna antar-lapis & dengan base metal.', 'Sama.'],
  ['Crater', 'Crater harus terisi sampai ukuran las yang ditentukan (kecuali ujung las fillet intermittent di luar panjang efektifnya).', 'Sama.'],
  ['Profil las', 'Harus memenuhi ketentuan profil las (lihat tab Profil).', 'Sama.'],
  ['Waktu inspeksi', 'Boleh segera setelah las dingin. Untuk baja ASTM A514, A517, A709 Grade HPS 100W: penilaian ≥ 48 jam setelah selesai.', 'Sama.'],
  ['Fillet undersize', 'Boleh kurang dari ukuran nominal L tanpa perbaikan: L ≤ 5 mm → ≤ 2 mm; L = 6 mm → ≤ 2,5 mm; L ≥ 8 mm → ≤ 3 mm. Maksimal 10% panjang las.', 'Sama (+ ketentuan khusus di ujung girder).'],
  ['Undercut', 'Material < 25 mm: ≤ 1 mm, kecuali ≤ 2 mm boleh untuk akumulasi ≤ 50 mm dalam setiap 300 mm. Material ≥ 25 mm: ≤ 2 mm.', 'Anggota utama, las tegak lurus tegangan tarik: ≤ 0,25 mm. Kasus lain: ≤ 1 mm.'],
  ['Porositas (fillet)', 'Jumlah diameter piping porosity ≥ 1 mm: ≤ 10 mm per 25 mm las dan ≤ 20 mm per 300 mm.', 'Maks 1 pori per 100 mm, diameter ≤ 2,5 mm.'],
  ['Porositas (groove)', 'CJP butt tegak lurus tegangan tarik: tidak boleh ada porositas terlihat. Groove lain: sama dengan fillet.', 'CJP butt tegak lurus tegangan tarik: tidak boleh. Groove lain: maks 1 per 100 mm, Ø ≤ 2,5 mm.'],
];
const AWS_PROFILE = [
  ['Convexity fillet (lebar muka W ≤ 8 mm)', '≤ 2 mm'],
  ['Convexity fillet (8 mm < W < 25 mm)', '≤ 3 mm'],
  ['Convexity fillet (W ≥ 25 mm)', '≤ 5 mm'],
  ['Reinforcement las groove (butt)', '≤ 3 mm'],
  ['Misalignment sambungan butt (ketentuan alignment)', 'Offset ≤ 10% tebal plat tertipis, maks 3 mm'],
  ['Overlap, throat kurang, leg kurang, groove kurang terisi (underfill), fusi tidak sempurna, undercut berlebih', 'Profil tidak dapat diterima'],
];
const ISO_ROWS = [
  ['Crack', '100', 'Tidak boleh', 'Tidak boleh', 'Tidak boleh'],
  ['Pori permukaan (Ø d)', '2017', 'Tidak boleh', 'd ≤ 0,2·a (atau s), maks 2 mm', 'd ≤ 0,3·a (atau s), maks 3 mm'],
  ['Undercut (h)', '5011/5012', 'h ≤ 0,05·t, maks 0,5 mm', 'h ≤ 0,1·t, maks 0,5 mm', 'h ≤ 0,2·t, maks 1 mm'],
  ['Excess weld metal / butt (h)', '502', 'h ≤ 1 + 0,1·b, maks 5 mm', 'h ≤ 1 + 0,15·b, maks 7 mm', 'h ≤ 1 + 0,25·b, maks 10 mm'],
  ['Convexity berlebih / fillet (h)', '503', 'h ≤ 1 + 0,1·b, maks 3 mm', 'h ≤ 1 + 0,15·b, maks 4 mm', 'h ≤ 1 + 0,25·b, maks 5 mm'],
  ['Overlap (h)', '506', 'Tidak boleh', 'Tidak boleh', 'h ≤ 0,2·b'],
  ['Misalignment linear, plat (h)', '507', 'h ≤ 0,1·t, maks 3 mm', 'h ≤ 0,15·t, maks 4 mm', 'h ≤ 0,25·t, maks 5 mm'],
  ['Groove kurang terisi / underfill (h)', '511', 'Cacat pendek: h ≤ 0,05·t, maks 0,5 mm', 'Cacat pendek: h ≤ 0,1·t, maks 1 mm', 'Cacat pendek: h ≤ 0,2·t, maks 2 mm'],
  ['Crater crack', '104', 'Tidak boleh', 'Tidak boleh', 'Boleh'],
  ['Throat fillet kurang (h)', '5213', 'Tidak boleh', 'Cacat pendek: h ≤ 0,3 + 0,1·a, maks 1 mm', 'Cacat pendek: h ≤ 0,3 + 0,1·a, maks 2 mm'],
  ['Stray arc / arc strike', '601', 'Tidak boleh', 'Tidak boleh', 'Boleh jika sifat base metal tidak terpengaruh'],
  ['Spatter', '602', 'Tergantung aplikasi (material, proteksi korosi)', '—', '—'],
];

function bkiTable() {
  const rows = Object.keys(DEFECT_NAMES).map((k) => {
    const r = BKI_RULES[k];
    let v = '<span class="muted">belum diisi</span>';
    if (r) v = r.allowed === false ? 'Tidak boleh' : (r.max != null ? `≤ ${r.max} mm` : (r.maxDia != null ? `Ø ≤ ${r.maxDia} mm` : 'lihat rules'));
    return `<tr><td>${DEFECT_NAMES[k]}</td><td>${v}</td><td class="muted">${r?.ref || ''}</td></tr>`;
  }).join('');
  return `<p>Rules BKI mengatur pengelasan kapal yang dikelaskan BKI: persetujuan galangan, material &amp; consumable, WPS/WPQR, kualifikasi welder, serta pemeriksaan yang disaksikan <b>surveyor</b>. Kriteria penerimaan mengikuti rules, atau standar yang diakui dan disetujui kelas.</p>
    <p class="muted">Edisi: ${BKI_RULES.edition || '<i>belum diisi instruktur</i>'}</p>
    <table class="bs-table"><thead><tr><th>Cacat</th><th>Batas</th><th>Rujukan</th></tr></thead><tbody>${rows}</tbody></table>
    <div class="callout"><span class="ico">✍️</span><p><b class="tag arc">Untuk instruktur</b>Isi angka dari BKI Rules edisi yang dipakai di <code>src/js/rules.js</code> (objek <code>BKI_RULES</code>), lalu build ulang. Sampai diisi, semua latihan menampilkan "cek rules BKI".</p></div>`;
}

export function initBukuSaku() {
  const drawer = document.getElementById('bukusaku');
  if (!drawer) return;
  const panes = {
    aws: `<p class="bs-src">Ringkasan dari <b>AWS D1.1/D1.1M:2020 Tabel 8.1</b> (kriteria inspeksi visual). Di edisi 2015 tabel ini bernomor 6.1. Bukan teks asli.</p>
      <div class="table-scroll"><table class="bs-table"><thead><tr><th>Kategori</th><th>Nontubular, beban statis</th><th>Nontubular, beban siklik</th></tr></thead><tbody>
      ${AWS_ROWS.map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>`,
    prof: `<p class="bs-src">Ringkasan ketentuan <b>profil las AWS D1.1:2020 (7.23)</b>.</p>
      <div class="table-scroll"><table class="bs-table"><thead><tr><th>Item</th><th>Batas</th></tr></thead><tbody>
      ${AWS_PROFILE.map((r) => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join('')}</tbody></table></div>
      <p class="muted" style="font-size:.85rem">W = lebar muka las (weld face width). 1/16 in ≈ 2 mm, 1/8 in ≈ 3 mm, 3/16 in ≈ 5 mm: AWS D1.1M memakai angka metrik yang dibulatkan.</p>`,
    iso: `<p class="bs-src">Ringkasan <b>ISO 5817:2014 Tabel 1</b> untuk t &gt; 3 mm (cacat permukaan). t = tebal, a = throat fillet, b = lebar muka las, s = tebal nominal butt, h = tinggi/kedalaman.</p>
      <div class="table-scroll"><table class="bs-table"><thead><tr><th>Cacat</th><th>No.</th><th>B (ketat)</th><th>C</th><th>D (longgar)</th></tr></thead><tbody>
      ${ISO_ROWS.map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</tbody></table></div>`,
    bki: bkiTable(),
  };
  const body = drawer.querySelector('.bs-body');
  const tabs = drawer.querySelectorAll('.bs-tab');
  const show = (k) => {
    tabs.forEach((t) => t.setAttribute('aria-selected', t.dataset.k === k));
    body.innerHTML = panes[k];
  };
  tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.k)));
  show('aws');
  document.querySelectorAll('[data-bukusaku]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.bukusaku) show(b.dataset.bukusaku);
    drawer.classList.add('open');
    award('bukusaku-open', 5, 'buka Buku Saku');
  }));
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer || e.target.closest('[data-close]')) drawer.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') drawer.classList.remove('open'); });
}
