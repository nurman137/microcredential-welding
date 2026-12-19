// =========================================================
// Modul CR · Cracking Phenomena in Welded Joints
// =========================================================
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initBins, mixOpts, $ } from '../kit.js';
import { BADGES_CR, RANKS_CR, GLOSS_CR, H_BINS, H_ITEMS, QUIZ_FINAL } from './data.js';
import { initPeta, initBead, initTriangle, initCE, initDetektif } from './retak.js';

configure({ key: 'matalas-cr-v1', salt: 'matalas|polibatam|paket3|cr', prefix: 'CR', badges: BADGES_CR, ranks: RANKS_CR });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_CR);

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'cr-materi') {
    initPeta($('#peta-retak'));
    initBead($('#lab-bead'));
    initTriangle($('#segitiga'));
    initBins($('#sortir-h'), { items: H_ITEMS, bins: H_BINS, key: 'cr-h', badge: 'hidrogen', xp: 25 });
    initCE($('#ce-calc'));
    initDetektif($('#detektif'));
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'cr-final', badge: 'final', title: 'Crack Hunter', mission: 'CR selesai · Crack Hunter', footer: 'MataLas · Cracking Phenomena · Paket 3 Inspeksi Visual' });
  }
  if (page === 'klasemen') initKlasemen();
});
