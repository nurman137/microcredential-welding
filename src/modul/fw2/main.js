// =========================================================
// Modul FW2 · Fillet Weld Inspection 2
// =========================================================
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initRounds, $ } from '../kit.js';
import { mixOpts } from '../kit.js';
import { BADGES_FW2, RANKS_FW2, GLOSS_FW2, DISTORSI, QUIZ_H1, QUIZ_H2, QUIZ_FINAL } from './data.js';
import { initAnatomi, initIntermittent } from './blok.js';
import { initBreak, makeMacroRounds } from './uji.js';
import { makeWelderRounds } from './welder.js';
import { initPatroli } from './patroli.js';
import { shuffle } from '../kit.js';

configure({ key: 'matalas-fw2-v1', salt: 'matalas|polibatam|paket3|fw2', prefix: 'FW2', badges: BADGES_FW2, ranks: RANKS_FW2 });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_FW2);
const FOOT = 'MataLas · Fillet Weld Inspection 2 · Paket 3 Inspeksi Visual';

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'fw2-hari-1') {
    initAnatomi($('#anatomi-blok'));
    initIntermittent($('#cek-intermittent'));
    initRounds($('#distorsi'), { make: () => shuffle(DISTORSI), key: 'fw2-dist', badge: 'distorsi', title: 'Soal' });
    initQuiz($('#quiz'), mixOpts(QUIZ_H1), { key: 'fw2-q1', badge: 'h1', title: 'Lulus Hari 1', mission: 'FW2 · Hari 1: Fillet di Struktur Kapal', footer: FOOT });
  }
  if (page === 'fw2-hari-2') {
    initBreak($('#break-lab'));
    initRounds($('#makro'), { make: () => makeMacroRounds(8), key: 'fw2-makro', badge: 'makro', title: 'Makro' });
    initQuiz($('#quiz'), mixOpts(QUIZ_H2), { key: 'fw2-q2', badge: 'h2', title: 'Lulus Hari 2', mission: 'FW2 · Hari 2: Bongkar Fillet', footer: FOOT });
  }
  if (page === 'fw2-hari-3') {
    initRounds($('#welder-rounds'), { make: () => makeWelderRounds(8), key: 'fw2-welder', badge: 'welder', title: 'Kasus' });
    if (has3d) initPatroli($('#patroli'));
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'fw2-final', badge: 'final', title: 'Fillet Inspector 2', mission: 'FW2 selesai · Fillet Inspector 2', footer: FOOT });
  }
  if (page === 'klasemen') initKlasemen();
});
