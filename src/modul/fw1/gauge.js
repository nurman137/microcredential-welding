// =========================================================
// Hari 2 · Range latihan ukur: fillet weld gauge (sisi kaki & sisi throat)
// =========================================================
import { award, badge, toast } from '../../js/xp.js';
import { evaluate } from '../../js/rules.js';
import { $, $$, fx, pick } from '../kit.js';
import { sectionSVG, measure } from './geo.js';

const BLADES = [3, 4, 5, 6, 8, 10, 12, 14, 16];

// profil acak: cembung sama kaki, cembung tidak sama kaki, cekung
function makeRound() {
  const kind = pick(['convex', 'unequal', 'concave', 'convex', 'concave']);
  const req = pick([6, 8, 10]);
  if (kind === 'concave') {
    const eff = pick(BLADES.filter((b) => b >= 5 && b <= 12));
    const z = eff + pick([2, 3, 4]);
    const c = (eff - z) / Math.SQRT2; // throat teoretis = eff·0,707
    return { kind, req, g: { z1: z, z2: z, c, p: 0 }, ans: { mode: 'throat', size: eff }, pct: pick([4, 8, 15]) };
  }
  if (kind === 'unequal') {
    const z1 = pick([6, 8, 10, 12]); let z2 = pick([5, 6, 8, 10, 12]); if (z2 === z1) z2 = z1 - 2;
    return { kind, req, g: { z1, z2, c: pick([0.4, 0.8, 1.2]), p: 0 }, ans: { mode: 'leg', legs: [z1, z2], size: Math.min(z1, z2) }, pct: pick([4, 8, 15]) };
  }
  const z = pick([5, 6, 8, 10, 12]);
  return { kind, req, g: { z1: z, z2: z, c: pick([0.5, 1, 1.6]), p: 0 }, ans: { mode: 'leg', legs: [z, z], size: z }, pct: pick([4, 8, 15]) };
}

export function initGauge(root) {
  if (!root) return;
  const view = $('.gg-view', root); const ctx = $('.sim-ctx', root); const ctl = $('.gg-ctl', root); const fb = $('.sim-fb', root);
  const N = 6; let r = 0; let R = null; let st = null; let pts = 0; let right = 0;
  function draw(over = '') {
    view.innerHTML = sectionSVG(R.g, { S: 13, ox: 150, oy: 270, W: 480, H: 310, id: 'gg', extra: () => over });
  }
  function newRound() {
    R = makeRound(); st = { step: 1, legIdx: 0, legs: [], tries: 0 };
    ctx.innerHTML = `<b>Ronde ${r + 1}/${N}</b> · Gambar minta fillet <b>${R.req} mm</b> (AWS, ukuran kaki). Profil ini kelihatan di sepanjang ±${R.pct}% panjang las.`;
    fb.innerHTML = ''; draw(); step1();
  }
  function step1() {
    ctl.innerHTML = `<span class="step-tag">Langkah 1 · pilih sisi gauge</span><div class="btn-row" style="margin-top:6px"><button class="btn small ghost" type="button" data-m="leg">📐 Sisi kaki (profil cembung / rata)</button><button class="btn small ghost" type="button" data-m="throat">🔻 Sisi throat (profil cekung)</button></div>`;
    $$('[data-m]', ctl).forEach((b) => b.onclick = () => {
      if (b.dataset.m !== R.ans.mode) {
        st.tries++;
        fb.innerHTML = R.ans.mode === 'leg'
          ? '❌ Muka las ini <b>cembung/rata</b>: ukuran ditentukan kakinya, jadi pakai sisi pengukur <b>kaki</b>.'
          : '❌ Muka las ini <b>cekung</b>: kaki bisa terlihat besar padahal lehernya tipis. Pakai sisi pengukur <b>throat</b>, ujung gauge harus menyentuh muka las.';
        return;
      }
      fb.innerHTML = `✅ Betul, profil ${R.ans.mode === 'leg' ? 'cembung/rata → ukur kaki' : 'cekung → ukur throat'}.`;
      st.step = 2; step2();
    });
  }
  function bladeRow() { return `<div class="blade-row" style="margin-top:6px">${BLADES.map((b) => `<button type="button" class="toggle" data-b="${b}">${b}</button>`).join('')}</div>`; }
  function step2() {
    if (R.ans.mode === 'leg') {
      const which = st.legIdx === 0 ? 'kaki horizontal (di plat dasar)' : 'kaki vertikal (di web)';
      ctl.innerHTML = `<span class="step-tag">Langkah 2 · ukur ${which}</span>${bladeRow()}`;
    } else ctl.innerHTML = `<span class="step-tag">Langkah 2 · cari bilah throat yang pas</span>${bladeRow()}`;
    $$('[data-b]', ctl).forEach((b) => b.onclick = () => tryBlade(+b.dataset.b, b));
  }
  function tryBlade(s, btn) {
    $$('[data-b]', ctl).forEach((x) => x.setAttribute('aria-pressed', x === btn));
    const X = (x) => 150 + x * 13; const Y = (y) => 270 - y * 13;
    if (R.ans.mode === 'leg') {
      const target = R.ans.legs[st.legIdx];
      const over = st.legIdx === 0
        ? `<path d="M${X(0)},${Y(0) + 4} L${X(s)},${Y(0) + 4} L${X(s)},${Y(0) - 26} L${X(s) + 10},${Y(0) - 26} L${X(s) + 10},${Y(0) + 18} L${X(0)},${Y(0) + 18} Z" fill="#49c6f233" stroke="#49c6f2" stroke-width="2"/>`
        : `<path d="M${X(0) - 4},${Y(0)} L${X(0) - 4},${Y(s)} L${X(0) + 26},${Y(s)} L${X(0) + 26},${Y(s) - 10} L${X(0) - 18},${Y(s) - 10} L${X(0) - 18},${Y(0)} Z" fill="#49c6f233" stroke="#49c6f2" stroke-width="2"/>`;
      draw(over + `<text x="300" y="40" fill="#49c6f2" font-size="14">bilah ${s} mm</text>`);
      if (Math.abs(s - target) < 0.01) {
        st.legs.push(s);
        if (st.legIdx === 0) { st.legIdx = 1; fb.innerHTML = `✅ Pas! Bilah ${s} mm menyentuh toe. Sekarang kaki satunya.`; setTimeout(step2, 500); }
        else { fb.innerHTML = `✅ Pas! Kaki terukur ${st.legs[0]} mm × ${st.legs[1]} mm.`; st.step = 3; step3(); }
      } else {
        st.tries++;
        fb.innerHTML = s > target ? '↔️ Bilah kepanjangan: ujung bilah tidak menyentuh toe, ada celah. Coba lebih kecil.' : '↔️ Bilah kependekan: masih ada las di luar ujung bilah. Coba lebih besar.';
      }
    } else {
      // sisi throat: garis 45° di x+y = s, jarum dari tengah garis ke arah root
      const m = measure(R.g);
      const touch = Math.abs(s - R.ans.size) < 0.01;
      const tip = s / 2;
      {
        const over = `<path d="M${X(s)},${Y(0)} L${X(0)},${Y(s)}" stroke="#49c6f2" stroke-width="3"/><path d="M${X(s) + 12},${Y(0) + 12} L${X(s)},${Y(0)} M${X(0) - 12},${Y(s) - 12} L${X(0)},${Y(s)}" stroke="#49c6f2" stroke-width="6"/>
          <circle cx="${X(tip)}" cy="${Y(tip)}" r="4" fill="${touch ? '#3ddc97' : '#ff4d6d'}"/><text x="300" y="40" fill="#49c6f2" font-size="14">bilah ${s} mm</text>`;
        draw(over);
      }
      if (touch) { fb.innerHTML = `✅ Pas! Ujung gauge menyentuh muka las tepat di tengah. Ukuran fillet efektif = <b>${s} mm</b> (throat ≈ ${fx(m.theo)} mm), walau kakinya terlihat ${fx(R.g.z1)} mm.`; st.step = 3; st.legs = [s, s]; step3(); }
      else { st.tries++; fb.innerHTML = s > R.ans.size ? '↔️ Bilah terlalu besar: kedua ujung bilah sudah tertahan plat sebelum menyentuh muka cekung → ada celah di tengah. Coba lebih kecil.' : '↔️ Bilah terlalu kecil: bagian tengah bilah menekan muka las, ujungnya tidak menyentuh plat. Coba lebih besar.'; }
    }
  }
  function step3() {
    const size = R.ans.size;
    ctl.innerHTML = `<span class="step-tag">Langkah 3 · keputusan (AWS D1.1, statis)</span><p style="margin:6px 0">Ukuran fillet terukur <b>${size} mm</b>${R.kind === 'unequal' ? ' (pakai kaki <b>terkecil</b>)' : ''}. Gambar minta ${R.req} mm, profil ini ±${R.pct}% panjang las.</p>
      <div class="sim-dec"><button type="button" class="btn small ok-btn" data-v="1">✓ Accept</button><button type="button" class="btn small bad-btn" data-v="0">✗ Reject</button></div>`;
    $$('[data-v]', ctl).forEach((b) => b.onclick = () => {
      const under = R.req - size;
      const res = under <= 0 ? { ok: true, limit: `Ukuran ≥ gambar (${R.req} mm). Kelebihan ukuran diperiksa terpisah (lihat ISO 5214/spesifikasi)`, ref: 'AWS D1.1' } : evaluate('aws-s', 'undersize', { L: R.req, actual: size, pctLen: R.pct });
      const ok = (b.dataset.v === '1') === res.ok;
      const p = Math.max(0, (ok ? 100 : 30) - st.tries * 15); pts += p; if (ok && st.tries === 0) right++;
      fb.innerHTML = `${ok ? '✅' : '❌'} Seharusnya <b>${res.ok ? 'ACCEPT' : 'REJECT'}</b>. ${res.limit}. <span class="muted">(${res.ref})</span><br><span class="muted">+${p} poin</span>`;
      ctl.innerHTML = `<button class="btn small" type="button">${r + 1 < N ? 'Ronde berikutnya →' : 'Lihat hasil 🏁'}</button>`;
      $('button', ctl).onclick = () => { r++; if (r < N) newRound(); else finish(); };
    });
  }
  function finish() {
    ctx.innerHTML = `<b>Selesai!</b> ${right}/${N} ronde sempurna (tanpa salah langkah) · ${pts} poin.`;
    fb.innerHTML = right >= 5 ? '🎯 Tangan presisi! Sekarang coba di coupon PVC sungguhan.' : 'Ulangi sampai minimal 5 ronde sempurna 💪';
    award(`gauge-${Math.min(pts, 600)}`, Math.round(pts / 20), 'range ukur');
    if (right >= 5) badge('presisi');
    ctl.innerHTML = '<button class="btn small ghost" type="button">Main lagi ↻ (profil diacak)</button>';
    $('button', ctl).onclick = () => { r = 0; pts = 0; right = 0; newRound(); };
    toast(`Range ukur: ${pts} poin`);
  }
  newRound();
}
