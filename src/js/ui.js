// UI umum: glosarium, navigasi bab, progress bar, mode presentasi, animasi muncul.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { award } from './xp.js';

gsap.registerPlugin(ScrollTrigger);

export const GLOSSARY = {
  wps: ['WPS', 'Welding Procedure Specification', 'Resep las tertulis: proses, elektroda, arus, tegangan, posisi, preheat, dll. Welder wajib ngikutin ini.'],
  pqr: ['PQR', 'Procedure Qualification Record', 'Bukti tes bahwa resep (WPS) itu memang menghasilkan las yang bagus: data aktual pengelasan + hasil uji.'],
  wpq: ['WPQ', 'Welder Performance Qualification', 'Bukti bahwa SI WELDER mampu ngelas sesuai prosedur, untuk proses & posisi tertentu. (Kamu sudah belajar ini di Paket 2.)'],
  itp: ['ITP', 'Inspection and Test Plan', 'Daftar urutan pemeriksaan di proyek: apa yang dicek, kapan, pakai acuan apa, dan siapa yang wajib hadir (H/W/R/M).'],
  ncr: ['NCR', 'Non-Conformance Report', 'Laporan resmi kalau ada pekerjaan yang tidak sesuai persyaratan. Bukan "surat hukuman", tapi alat supaya masalah dibereskan & tercatat.'],
  qa: ['QA', 'Quality Assurance', 'Sistem & prosedur untuk MENCEGAH masalah mutu. Fokus ke proses dan sistem.'],
  qc: ['QC', 'Quality Control', 'Kegiatan MEMERIKSA produk/pekerjaan apakah sesuai persyaratan. Inspeksi las = QC.'],
  hold: ['Hold point', 'Titik tahan', 'Pekerjaan WAJIB berhenti sampai inspeksi dilakukan dan dilepas (release) oleh pihak yang ditentukan.'],
  witness: ['Witness point', 'Titik saksi', 'Pihak terkait diundang menyaksikan. Kalau sudah dinotifikasi sesuai aturan dan tidak datang, pekerjaan boleh lanjut.'],
  toe: ['Toe', 'Kaki pertemuan', 'Garis pertemuan antara permukaan las dan base metal. Titik rawan konsentrasi tegangan.'],
  leg: ['Leg (z)', 'Kaki las fillet', 'Jarak dari root ke toe pada las fillet. Ukuran fillet di gambar biasanya pakai leg.'],
  throat: ['Throat (a)', 'Tebal leher las', 'Jarak terpendek dari root ke permukaan las (teoretis). Menentukan kekuatan las fillet.'],
  undercut: ['Undercut', 'Takik tepi', 'Parit di base metal di sepanjang toe las yang tidak terisi logam las.'],
  porosity: ['Porosity', 'Porositas', 'Rongga gas yang terperangkap dalam logam las.'],
  overlap: ['Overlap', '', 'Logam las yang menumpang di atas base metal tanpa menyatu.'],
  spatter: ['Spatter', 'Percikan', 'Butiran logam las yang terlempar dan menempel di sekitar las.'],
  arcstrike: ['Arc strike', 'Bekas busur liar', 'Bekas busur las yang menyala di luar area las.'],
  heatinput: ['Heat input', 'Masukan panas', 'Energi panas per satuan panjang las (kJ/mm). Pengaruh ke sifat mekanik & distorsi.'],
  preheat: ['Preheat', 'Pemanasan awal', 'Memanaskan base metal sebelum mengelas sesuai WPS. Mengurangi risiko retak hidrogen.'],
  interpass: ['Interpass temperature', 'Suhu antar-lapis', 'Suhu base metal/las sebelum lapisan berikutnya dilas. Ada batas min (preheat) dan maks.'],
  code: ['Code', '', 'Dokumen aturan yang "wajib" dipakai kalau ditunjuk kontrak/regulasi. Contoh: AWS D1.1.'],
  standard: ['Standard', '', 'Dokumen kesepakatan teknis (metode, kriteria, istilah). Contoh: ISO 5817, ISO 6520-1.'],
  spec: ['Spesifikasi proyek', 'Project specification', 'Persyaratan khusus dari klien. Bisa lebih ketat dari code.'],
  fatigue: ['Fatigue', 'Kelelahan logam', 'Retak yang tumbuh pelan-pelan karena beban naik-turun berulang (ombak, getaran, mesin).'],
  brace: ['Brace', 'Batang penguat', 'Pipa/batang yang menghubungkan kolom-kolom pada struktur offshore.'],
  millcert: ['Mill certificate', 'Sertifikat material', 'Sertifikat dari pabrik baja: komposisi kimia, sifat mekanik, nomor heat. (Paket 2.)'],
  trace: ['Traceability', 'Ketertelusuran', 'Kemampuan melacak material/las sampai asal-usulnya: heat number, welder ID, WPS yang dipakai.'],
  consumable: ['Consumable', 'Bahan habis las', 'Elektroda, kawat, flux, gas pelindung.'],
  ndt: ['NDT', 'Non-Destructive Testing', 'Uji tanpa merusak: VT, PT, MT, UT, RT.'],
  pwht: ['PWHT', 'Post Weld Heat Treatment', 'Perlakuan panas setelah pengelasan untuk mengurangi tegangan sisa, kalau disyaratkan.'],
  surveyor: ['Surveyor kelas', '', 'Petugas badan klasifikasi (mis. BKI) yang memeriksa kapal/struktur sesuai rules kelas.'],
  shall: ['shall / should / may', '', '"shall" = wajib. "should" = disarankan. "may" = boleh. Bahasa code itu presisi!'],
  vt: ['VT', 'Visual Testing', 'Inspeksi visual: metode NDT paling dasar dan paling banyak dipakai.'],
  lux: ['lx (lux)', 'Satuan iluminasi', 'Ukuran terang cahaya yang jatuh ke permukaan. Diukur pakai lux meter.'],
};

export function initGlossary() {
  const pop = document.createElement('div');
  pop.className = 'gloss-pop';
  pop.setAttribute('role', 'tooltip');
  document.body.appendChild(pop);
  let current = null;
  function show(el) {
    const g = GLOSSARY[el.dataset.t];
    if (!g) return;
    current = el;
    pop.innerHTML = `<b>${g[0]}</b>${g[1] ? `<i>${g[1]}</i><br>` : ''}${g[2]}`;
    const r = el.getBoundingClientRect();
    pop.classList.add('show');
    const pw = pop.offsetWidth;
    let left = r.left + window.scrollX + r.width / 2 - pw / 2;
    left = Math.max(10, Math.min(left, window.scrollX + document.documentElement.clientWidth - pw - 10));
    let top = r.bottom + window.scrollY + 8;
    if (r.bottom + pop.offsetHeight + 16 > window.innerHeight) top = r.top + window.scrollY - pop.offsetHeight - 8;
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }
  function hide() { pop.classList.remove('show'); current = null; }
  document.querySelectorAll('.term').forEach((el) => {
    el.tabIndex = 0;
    el.addEventListener('mouseenter', () => show(el));
    el.addEventListener('mouseleave', hide);
    el.addEventListener('focus', () => show(el));
    el.addEventListener('blur', hide);
    el.addEventListener('click', (e) => { e.stopPropagation(); if (current === el) hide(); else show(el); });
  });
  document.addEventListener('click', hide);
  window.addEventListener('scroll', () => { if (current) hide(); }, { passive: true });
}

export function initReveal() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { document.documentElement.classList.add('reduced'); return; }
  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
  gsap.utils.toArray('[data-stagger]').forEach((wrap) => {
    gsap.from(wrap.children, {
      opacity: 0, y: 30, duration: 0.6, stagger: 0.08, ease: 'power2.out',
      scrollTrigger: { trigger: wrap, start: 'top 85%', once: true },
    });
  });
}

export function initChapters() {
  const chapters = [...document.querySelectorAll('.chapter[id]')];
  const nav = document.querySelector('.chapter-nav');
  const fill = document.querySelector('.progress-fill');
  if (nav) {
    nav.innerHTML = chapters.map((c) => `<a href="#${c.id}" aria-label="${c.dataset.title}"><span>${c.dataset.title}</span></a>`).join('');
  }
  const links = nav ? [...nav.querySelectorAll('a')] : [];
  chapters.forEach((c, i) => {
    ScrollTrigger.create({
      trigger: c, start: 'top 55%', end: 'bottom 55%',
      onToggle: (self) => {
        if (self.isActive) {
          links.forEach((a, k) => { a.classList.toggle('active', k === i); if (k < i) a.classList.add('done'); });
        }
      },
    });
    // XP kecil karena sudah membaca sampai bawah bab
    ScrollTrigger.create({
      trigger: c, start: 'bottom 95%', once: true,
      onEnter: () => award(`read-${c.id}`, 5, `selesai baca: ${c.dataset.title}`),
    });
  });
  if (fill) {
    const upd = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      fill.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
    };
    window.addEventListener('scroll', upd, { passive: true });
    upd();
  }
}

export function initPresentation() {
  const btn = document.querySelector('[data-present]');
  const stops = () => [...document.querySelectorAll('.hero, .chapter, .sub, [data-stop]')];
  function toggle() {
    document.body.classList.toggle('present');
    const on = document.body.classList.contains('present');
    if (btn) btn.setAttribute('aria-pressed', on);
    if (on && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setTimeout(() => ScrollTrigger.refresh(), 300);
  }
  btn?.addEventListener('click', toggle);
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'p' || e.key === 'P') { toggle(); return; }
    if (!document.body.classList.contains('present')) return;
    const list = stops();
    const y = window.scrollY + 70;
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) {
      const next = list.find((el) => el.getBoundingClientRect().top + window.scrollY > y + 10);
      if (next) { e.preventDefault(); window.scrollTo({ top: next.getBoundingClientRect().top + window.scrollY - 60, behavior: 'smooth' }); }
    } else if (['ArrowLeft', 'PageUp'].includes(e.key)) {
      const prev = [...list].reverse().find((el) => el.getBoundingClientRect().top + window.scrollY < y - 10);
      if (prev) { e.preventDefault(); window.scrollTo({ top: prev.getBoundingClientRect().top + window.scrollY - 60, behavior: 'smooth' }); }
    }
  });
}

// menggambar garis SVG saat terlihat
export function initDraw() {
  gsap.utils.toArray('svg [data-draw]').forEach((p) => {
    const len = p.getTotalLength ? p.getTotalLength() : 300;
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = len;
    gsap.to(p, {
      strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', delay: +(p.dataset.draw || 0),
      scrollTrigger: { trigger: p.closest('svg'), start: 'top 80%', once: true },
    });
  });
  gsap.utils.toArray('svg [data-pop]').forEach((p) => {
    gsap.from(p, {
      opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.5, delay: +(p.dataset.pop || 0), ease: 'back.out(2)',
      scrollTrigger: { trigger: p.closest('svg'), start: 'top 80%', once: true },
    });
  });
}
