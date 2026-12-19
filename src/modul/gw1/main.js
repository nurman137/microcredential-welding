// =========================================================
// Modul GW1 · Groove Weld Inspection 1 (Plate)
// =========================================================
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initArena } from '../../js/arena.js';
import { initBukuSaku } from '../../js/bukusaku.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initBins, initRounds, shuffle, $ } from '../kit.js';
import { mixOpts } from '../kit.js';
import { BADGES_GW1, RANKS_GW1, GLOSS_GW1, SELAMA, QUIZ_H1, QUIZ_H2, QUIZ_FINAL } from './data.js';
import { GROOVE_BINS, GROOVE_ITEMS, makeSymbolRounds } from './kampuh.js';
import { initAnatomi, initFitup } from './fitup.js';
import { initCatalog, makeDefectRounds } from './cacat.js';
import { initLab, initReport } from './lab3d.js';

configure({ key: 'matalas-gw1-v1', salt: 'matalas|polibatam|paket3|gw1', prefix: 'GW1', badges: BADGES_GW1, ranks: RANKS_GW1 });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_GW1);
const FOOT = 'MataLas · Groove Weld Inspection 1 · Paket 3 Inspeksi Visual';

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'gw1-hari-1') {
    initBins($('#sortir-kampuh'), { items: GROOVE_ITEMS, bins: GROOVE_BINS, key: 'gw1-kampuh', badge: 'kampuh', xp: 30 });
    initAnatomi($('#lab-groove'));
    initRounds($('#sym-rounds'), { make: () => makeSymbolRounds(8), key: 'gw1-sym', badge: 'simbol', title: 'Simbol' });
    initQuiz($('#quiz'), mixOpts(QUIZ_H1), { key: 'gw1-q1', badge: 'h1', title: 'Lulus Hari 1', mission: 'GW1 · Hari 1: Anatomi Groove', footer: FOOT });
  }
  if (page === 'gw1-hari-2') {
    initFitup($('#fitup'));
    initRounds($('#selama'), { make: () => shuffle(SELAMA), key: 'gw1-selama', badge: 'selama', title: 'Kasus' });
    initQuiz($('#quiz'), mixOpts(QUIZ_H2), { key: 'gw1-q2', badge: 'h2', title: 'Lulus Hari 2', mission: 'GW1 · Hari 2: Fit-up & Selama Las', footer: FOOT });
  }
  if (page === 'gw1-hari-3') {
    initCatalog($('#katalog'));
    initRounds($('#tebak-cacat'), { make: () => makeDefectRounds(10), key: 'gw1-tebak', badge: 'pemburu', title: 'Cacat' });
    if (has3d) { initLab($('#fw-lab')); initArena(); }
    initReport($('#laporan'));
    initBukuSaku();
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'gw1-final', badge: 'final', title: 'Groove Inspector', mission: 'GW1 selesai · Groove Inspector', footer: FOOT });
    $('[data-print]', $('#laporan'))?.addEventListener('click', () => { document.querySelectorAll('.chapter').forEach((c) => c.classList.toggle('print-me', c.id === 'lapor')); }, { capture: true });
  }
  if (page === 'klasemen') initKlasemen();
});
