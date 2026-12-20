// =========================================================
// Modul WEAR · Introduction to Wear and Protective Layers
// =========================================================
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initRounds, mixOpts, $ } from '../kit.js';
import { BADGES_WEAR, RANKS_WEAR, GLOSS_WEAR, QUIZ_FINAL } from './data.js';
import { makeMekRounds, makeSolRounds, makeTemuanRounds, initArchard, initDilusi } from './aus.js';

configure({ key: 'matalas-wear-v1', salt: 'matalas|polibatam|paket3|wear', prefix: 'WR', badges: BADGES_WEAR, ranks: RANKS_WEAR });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_WEAR);

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'wear-materi') {
    initRounds($('#mek'), { make: makeMekRounds, key: 'wr-mek', badge: 'mekanisme', title: 'Kasus' });
    initArchard($('#archard'));
    initRounds($('#sol'), { make: makeSolRounds, key: 'wr-sol', badge: 'pilih', title: 'Kasus' });
    initDilusi($('#dilusi'));
    initRounds($('#temuan'), { make: makeTemuanRounds, key: 'wr-temuan', badge: 'temuan', title: 'Temuan' });
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'wr-final', badge: 'final', title: 'Wear Fighter', mission: 'WEAR selesai · Wear Fighter', footer: 'MataLas · Wear & Protective Layers · Paket 3 Inspeksi Visual' });
  }
  if (page === 'klasemen') initKlasemen();
});
