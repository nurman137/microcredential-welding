// =========================================================
// Modul FW1 · Fillet Weld Inspection 1
// =========================================================
import { configure, badge } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initArena } from '../../js/arena.js';
import { initBukuSaku } from '../../js/bukusaku.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initBins, initRounds, $ } from '../kit.js';
import { mixOpts } from '../kit.js';
import { BADGES_FW1, RANKS_FW1, GLOSS_FW1, QUIZ_H1, QUIZ_H2, QUIZ_FINAL } from './data.js';
import { initPenampang, initAZ, makeAZRounds } from './penampang.js';
import { JOINT_BINS, JOINT_ITEMS } from './sambungan.js';
import { initBuilder, makeSymbolRounds } from './simbol.js';
import { initGauge } from './gauge.js';
import { initCatalog, makeDefectRounds } from './cacat.js';
import { initLab, initReport } from './lab3d.js';

configure({ key: 'matalas-fw1-v1', salt: 'matalas|polibatam|paket3|fw1', prefix: 'FW1', badges: BADGES_FW1, ranks: RANKS_FW1 });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_FW1);

const FOOT = 'MataLas · Fillet Weld Inspection 1 · Paket 3 Inspeksi Visual';

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });

  if (page === 'fw1-hari-1') {
    initBins($('#sortir-sambungan'), { items: JOINT_ITEMS, bins: JOINT_BINS, key: 'fw1-joints', badge: 'sambungan', xp: 30 });
    initPenampang($('#lab-penampang'));
    initAZ($('#az-calc'));
    initRounds($('#az-rounds'), { make: makeAZRounds, key: 'fw1-az', badge: 'konverter', title: 'Soal' });
    initQuiz($('#quiz'), mixOpts(QUIZ_H1), { key: 'fw1-q1', badge: 'h1', title: 'Lulus Hari 1', mission: 'FW1 · Hari 1: Kenalan Sama Fillet', footer: FOOT });
  }
  if (page === 'fw1-hari-2') {
    initBuilder($('#sym-builder'));
    initRounds($('#sym-rounds'), { make: () => makeSymbolRounds(8), key: 'fw1-sym', badge: 'simbol', title: 'Simbol' });
    initGauge($('#gauge-sim'));
    initQuiz($('#quiz'), mixOpts(QUIZ_H2), { key: 'fw1-q2', badge: 'h2', title: 'Lulus Hari 2', mission: 'FW1 · Hari 2: Simbol & Ukur yang Benar', footer: FOOT });
    $('[data-print-ws]')?.addEventListener('click', () => { document.querySelectorAll('.chapter').forEach((c) => c.classList.toggle('print-me', c.id === 'lembar')); window.print(); });
  }
  if (page === 'fw1-hari-3') {
    initCatalog($('#katalog'));
    initRounds($('#tebak-cacat'), { make: () => makeDefectRounds(10), key: 'fw1-tebak', badge: 'pemburu', title: 'Cacat' });
    if (has3d) { initLab($('#fw-lab')); initArena(); }
    initReport($('#laporan'));
    initBukuSaku();
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'fw1-final', badge: 'final', title: 'Fillet Inspector', mission: 'FW1 selesai · Fillet Inspector', footer: FOOT });
    $('[data-print]', $('#laporan'))?.addEventListener('click', () => { document.querySelectorAll('.chapter').forEach((c) => c.classList.toggle('print-me', c.id === 'lapor')); }, { capture: true });
  }
  if (page === 'klasemen') initKlasemen();
  void badge;
});
