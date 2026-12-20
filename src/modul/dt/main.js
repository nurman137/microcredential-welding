// =========================================================
// Modul DT · Destructive Testing of Materials and Welded Joints
// =========================================================
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initRounds, initOrder, mixOpts, shuffle, $ } from '../kit.js';
import { BADGES_DT, RANKS_DT, GLOSS_DT, MAKRO_STEPS, TEKUK_STEPS, QUIZ_HARD, QUIZ_BEND, QUIZ_FINAL } from './data.js';
import { initVickers, initTraverse, makeMandrelRounds, initBend, makeButtMacroRounds } from './uji.js';
import { makeMacroRounds } from '../fw2/uji.js';

configure({ key: 'matalas-dt-v1', salt: 'matalas|polibatam|paket3|dt', prefix: 'DT', badges: BADGES_DT, ranks: RANKS_DT });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_DT);
const FOOT = 'MataLas · Destructive Testing · Paket 3 Inspeksi Visual';

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'dt-keras') {
    initVickers($('#vickers'));
    initTraverse($('#traverse'));
    initQuiz($('#quiz'), mixOpts(QUIZ_HARD), { key: 'dt-qh', badge: 'hq', title: 'Lulus Kekerasan', mission: 'DT · Uji Kekerasan', footer: FOOT });
  }
  if (page === 'dt-tekuk') {
    initOrder($('#tekuk-steps'), TEKUK_STEPS, { key: 'dt-tsteps' });
    initRounds($('#mandrel'), { make: () => makeMandrelRounds(5), key: 'dt-mandrel', badge: 'mandrel', title: 'Kasus' });
    initBend($('#bend'));
    initQuiz($('#quiz'), mixOpts(QUIZ_BEND), { key: 'dt-qb', badge: 'bq', title: 'Lulus Tekuk', mission: 'DT · Uji Tekuk', footer: FOOT });
  }
  if (page === 'dt-makro') {
    initOrder($('#makro-steps'), MAKRO_STEPS, { key: 'dt-msteps', badge: 'prep', done: 'Prosedur makro tersusun.' });
    initRounds($('#makro-rounds'), { make: () => shuffle([...makeButtMacroRounds(6), ...makeMacroRounds(4)]), key: 'dt-makro', badge: 'makro', title: 'Makro' });
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'dt-final', badge: 'final', title: 'DT Inspector', mission: 'DT selesai · DT Inspector', footer: FOOT });
    $('[data-print]')?.addEventListener('click', () => { document.querySelectorAll('.chapter').forEach((c) => c.classList.toggle('print-me', c.id === 'laporan')); window.print(); });
  }
  if (page === 'klasemen') initKlasemen();
});
