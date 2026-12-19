// =========================================================
// Modul GW2 · Groove Weld Inspection 2 (Pipe)
// =========================================================
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initArena } from '../../js/arena.js';
import { initBukuSaku } from '../../js/bukusaku.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initBins, initRounds, mixOpts, shuffle, $ } from '../kit.js';
import { BADGES_GW2, RANKS_GW2, GLOSS_GW2, SELAMA, QUIZ_H1, QUIZ_H2, QUIZ_FINAL } from './data.js';
import { initPipeCalc, PJ_BINS, PJ_ITEMS, makePosRounds, initClock, makeClockRounds } from './pipa.js';
import { initHilo, initBorescope } from './fitpipa.js';
import { initCatalog, makeDefectRounds } from '../gw1/cacat.js';
import { PIPE_DEFECTS } from './cacat.js';
import { initLab, initReport } from './lab3d.js';

configure({ key: 'matalas-gw2-v1', salt: 'matalas|polibatam|paket3|gw2', prefix: 'GW2', badges: BADGES_GW2, ranks: RANKS_GW2 });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_GW2);
const FOOT = 'MataLas · Groove Weld Inspection 2 (Pipe) · Paket 3 Inspeksi Visual';

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'gw2-hari-1') {
    initPipeCalc($('#pipe-calc'));
    initBins($('#sortir-pipa'), { items: PJ_ITEMS, bins: PJ_BINS, key: 'gw2-joint', badge: 'sambungan', xp: 25 });
    initRounds($('#pos-rounds'), { make: () => makePosRounds(8), key: 'gw2-pos', badge: 'posisi', title: 'Kasus' });
    initClock($('#clock-calc'));
    initRounds($('#clock-rounds'), { make: () => makeClockRounds(8), key: 'gw2-jam', badge: 'jam', title: 'Soal' });
    initQuiz($('#quiz'), mixOpts(QUIZ_H1), { key: 'gw2-q1', badge: 'h1', title: 'Lulus Hari 1', mission: 'GW2 · Hari 1: Pipa 101 & Posisi', footer: FOOT });
  }
  if (page === 'gw2-hari-2') {
    initHilo($('#hilo'));
    initBorescope($('#borescope'));
    initRounds($('#selama'), { make: () => shuffle(SELAMA), key: 'gw2-selama', title: 'Kasus' });
    initQuiz($('#quiz'), mixOpts(QUIZ_H2), { key: 'gw2-q2', badge: 'h2', title: 'Lulus Hari 2', mission: 'GW2 · Hari 2: Fit-up & Root Pipa', footer: FOOT });
  }
  if (page === 'gw2-hari-3') {
    initCatalog($('#katalog'), PIPE_DEFECTS);
    initRounds($('#tebak-cacat'), { make: () => makeDefectRounds(10, PIPE_DEFECTS), key: 'gw2-tebak', title: 'Cacat' });
    if (has3d) { initLab($('#fw-lab')); initArena(); }
    initReport($('#laporan'));
    initBukuSaku();
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'gw2-final', badge: 'final', title: 'Pipe Inspector', mission: 'GW2 selesai · Pipe Inspector', footer: FOOT });
    $('[data-print]', $('#laporan'))?.addEventListener('click', () => { document.querySelectorAll('.chapter').forEach((c) => c.classList.toggle('print-me', c.id === 'lapor')); }, { capture: true });
  }
  if (page === 'klasemen') initKlasemen();
});
