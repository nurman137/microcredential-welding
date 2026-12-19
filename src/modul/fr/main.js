// =========================================================
// Modul FR · Fractures and Different Kinds of Fractures
// =========================================================
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initRounds, mixOpts, $ } from '../kit.js';
import { BADGES_FR, RANKS_FR, GLOSS_FR, QUIZ_FINAL } from './data.js';
import { initTarik, initCharpy, makeFaceRounds, initOrigin, initUrutan } from './patah.js';

configure({ key: 'matalas-fr-v1', salt: 'matalas|polibatam|paket3|fr', prefix: 'FR', badges: BADGES_FR, ranks: RANKS_FR });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_FR);

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'fr-materi') {
    initTarik($('#tarik'));
    initCharpy($('#charpy'));
    initRounds($('#baca'), { make: () => makeFaceRounds(8), key: 'fr-baca', badge: 'baca', title: 'Spesimen' });
    initOrigin($('#origin'));
    initUrutan($('#urutan'));
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'fr-final', badge: 'final', title: 'Fracture Reader', mission: 'FR selesai · Fracture Reader', footer: 'MataLas · Fractures · Paket 3 Inspeksi Visual' });
  }
  if (page === 'klasemen') initKlasemen();
});
