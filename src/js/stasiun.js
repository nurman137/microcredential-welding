// =========================================================
// STASIUN TWI: hasil ukur coupon fisik → keputusan & laporan
// =========================================================
import { evaluate, CODES, CODES_FOR, DEFECT_NAMES } from './rules.js';
import { award, badge, toast, getState } from './xp.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fx = (v) => String(+(+v).toFixed(2)).replace('.', ',');

// ---- DIISI INSTRUKTUR (opsional) ----
// Nilai acuan hasil ukur instruktur per coupon, untuk membandingkan pengukuran peserta.
// Contoh: ref: [{ rule: 'undercut', h: 0.8 }, { rule: 'reinforcement', h: 3.5 }]
export const TWI_COUPONS = [
  { id: 'BT-1', joint: 'butt', label: 'Butt joint #1', t: 10, b: 14, ref: [] },
  { id: 'BT-2', joint: 'butt', label: 'Butt joint #2', t: 10, b: 14, ref: [] },
  { id: 'BT-3', joint: 'butt', label: 'Butt joint #3', t: 10, b: 14, ref: [] },
  { id: 'FT-1', joint: 'fillet', label: 'Fillet T-joint #1', t: 10, leg: 8, ref: [] },
  { id: 'FT-2', joint: 'fillet', label: 'Fillet T-joint #2', t: 10, leg: 8, ref: [] },
  { id: 'FT-3', joint: 'fillet', label: 'Fillet T-joint #3', t: 10, leg: 8, ref: [] },
];

const RULES = {
  butt: ['undercut', 'reinforcement', 'underfill', 'misalignment', 'porosity', 'crack', 'cratercrack', 'overlap', 'excesspen', 'rootconcave', 'ip', 'arcstrike', 'spatter'],
  fillet: ['undercut', 'convexity', 'undersize', 'overlap', 'porosity', 'crack', 'cratercrack', 'arcstrike', 'spatter'],
};
// field input per jenis cacat
const FIELDS = {
  undercut: [['h', 'Kedalaman (mm)'], ['acc', 'Panjang akumulasi per 300 mm (mm)']],
  reinforcement: [['h', 'Tinggi reinforcement (mm)']],
  underfill: [['h', 'Kedalaman di bawah permukaan (mm)']],
  misalignment: [['h', 'Beda tinggi / hi-lo (mm)']],
  porosity: [['d', 'Ø pori terbesar (mm)'], ['sum25', 'Σ Ø pori ≥ 1 mm per 25 mm (mm)'], ['count100', 'Jumlah pori per 100 mm']],
  crack: [['len', 'Panjang (mm)']],
  cratercrack: [['len', 'Panjang (mm)']],
  overlap: [['h', 'Tinggi overlap (mm)']],
  convexity: [['h', 'Convexity (mm)']],
  undersize: [['actual', 'Ukuran kaki terukur (mm)'], ['pctLen', '% panjang las yang kurang']],
  excesspen: [['h', 'Tonjolan root (mm)'], ['rb', 'Lebar root (mm)']],
  rootconcave: [['h', 'Kedalaman cekung (mm)'], ['rf', 'Reinforcement cap (mm)']],
  ip: [['h', 'Kedalaman (mm)'], ['len', 'Panjang (mm)']],
  arcstrike: [],
  spatter: [],
};

function params(rule, v, c, ctx) {
  const t = +ctx.t; const b = +ctx.b || (+ctx.leg * 1.41); const a = +ctx.leg * 0.7;
  const p = { t, b, transverse: ctx.transverse, seam: ctx.seam };
  switch (rule) {
    case 'undercut': return { ...p, h: +v.h || 0, acc: +v.acc || 0, acc300: +v.acc || 0, len: +v.acc || 0, weldLen: 300 };
    case 'porosity': return c.joint === 'fillet' ? { d: +v.d || 0, sum25: +v.sum25 || 0, sum300: +v.sum25 || 0, count100: +v.count100 || 0, a } : { d: +v.d || 0, sum25: +v.sum25 || 0, sum300: +v.sum25 || 0, count100: +v.count100 || 0, count: +v.count100 || 0, s: t, groove: true, cjpT: ctx.transverse };
    case 'undersize': return { L: +ctx.leg, actual: +v.actual || +ctx.leg, pctLen: +v.pctLen || 0, a, ah: Math.max(0, (+ctx.leg - (+v.actual || +ctx.leg)) * 0.7), short: (+v.pctLen || 0) <= 10 };
    case 'excesspen': return { h: +v.h || 0, b: +v.rb || 4, t };
    case 'rootconcave': return { h: +v.h || 0, rf: +v.rf || 0, t };
    case 'ip': return { h: +v.h || 0, len: +v.len || 0, acc150: +v.len || 0, acc300: +v.len || 0, t };
    case 'crack': case 'cratercrack': return { len: +v.len || 0 };
    case 'spatter': return { spec: ctx.spatterSpec ? 'spatter wajib dibersihkan' : '' };
    case 'underfill': return { h: +v.h || 0, t, short: true };
    default: return { ...p, h: +v.h || 0 };
  }
}

export function initStasiun() {
  const root = $('#stasiun'); if (!root) return;
  const sel = $('#tw-coupon', root); const codeSel = $('#tw-code', root);
  const rows = $('#tw-rows', root); const sum = $('#tw-summary', root); const ctxBox = $('#tw-ctx', root);
  sel.innerHTML = TWI_COUPONS.map((c) => `<option value="${c.id}">${c.id} · ${c.label}</option>`).join('');
  let coupon = TWI_COUPONS[0]; let ctx = {}; let finds = [];
  function setCoupon() {
    coupon = TWI_COUPONS.find((c) => c.id === sel.value);
    ctx = { t: coupon.t, b: coupon.b || '', leg: coupon.leg || '', transverse: false, seam: 'A', spatterSpec: true };
    finds = [];
    codeSel.innerHTML = CODES_FOR[coupon.joint].concat('bki').map((k) => `<option value="${k}">${CODES[k].name}</option>`).join('');
    renderCtx(); renderRows();
  }
  function renderCtx() {
    const j = coupon.joint;
    ctxBox.innerHTML = `<label>Tebal plat t (mm)<input type="number" step="0.5" min="1" data-c="t" value="${ctx.t}"></label>
      ${j === 'butt' ? `<label>Lebar muka las b (mm)<input type="number" step="0.5" min="1" data-c="b" value="${ctx.b}"></label>` : `<label>Ukuran kaki nominal z (mm)<input type="number" step="0.5" min="1" data-c="leg" value="${ctx.leg}"></label><label>Lebar muka las b (mm)<input type="number" step="0.5" min="1" data-c="b" value="${ctx.b}" placeholder="≈ 1,41 × z"></label>`}
      <label class="check-row"><input type="checkbox" data-c="transverse" ${ctx.transverse ? 'checked' : ''}> Las tegak lurus tegangan tarik (anggota utama / butt CJP)</label>
      ${codeSel.value === 'asme8' ? `<label>Seam ASME VIII<select data-c="seam"><option value="A" ${ctx.seam === 'A' ? 'selected' : ''}>Memanjang (kat. A)</option><option value="B" ${ctx.seam === 'B' ? 'selected' : ''}>Melingkar (kat. B)</option></select></label>` : ''}
      <label class="check-row"><input type="checkbox" data-c="spatterSpec" ${ctx.spatterSpec ? 'checked' : ''}> Spesifikasi: spatter wajib dibersihkan</label>`;
    $$('[data-c]', ctxBox).forEach((el) => el.addEventListener('input', () => { ctx[el.dataset.c] = el.type === 'checkbox' ? el.checked : el.value; renderRows(); }));
  }
  function renderRows() {
    const code = codeSel.value;
    rows.innerHTML = finds.map((f, i) => {
      const p = params(f.rule, f.v, coupon, ctx); const r = evaluate(code, f.rule, p); f.r = r;
      const v = r.ok === true ? ['ACCEPT', 'ok'] : r.ok === false ? ['REJECT', 'bad'] : ['CEK', 'na'];
      return `<div class="tw-row" data-i="${i}">
        <div class="tw-row-head"><b>${i + 1}. ${DEFECT_NAMES[f.rule]}</b><span class="dchip ${v[1]}">${v[0]}</span><button type="button" class="icon-btn" data-del title="Hapus">✕</button></div>
        <div class="tw-fields"><label>Lokasi<input type="text" data-f="loc" value="${f.v.loc || ''}" placeholder="mis. 40–60 mm dari kiri"></label>
        ${FIELDS[f.rule].map(([k, l]) => `<label>${l}<input type="number" step="0.1" min="0" data-f="${k}" value="${f.v[k] ?? ''}"></label>`).join('')}</div>
        <p class="tw-limit"><b>Batas:</b> ${r.limit} <span class="muted">· ${r.ref}</span></p></div>`;
    }).join('') || '<p class="muted">Belum ada temuan. Tambahkan temuan dari hasil ukurmu.</p>';
    $$('.tw-row', rows).forEach((el) => {
      const f = finds[+el.dataset.i];
      $$('[data-f]', el).forEach((inp) => inp.addEventListener('input', () => { f.v[inp.dataset.f] = inp.value; updateRow(el, f); }));
      $('[data-del]', el).onclick = () => { finds.splice(+el.dataset.i, 1); renderRows(); };
    });
    renderSummary();
  }
  function updateRow(el, f) {
    const code = codeSel.value;
    const r = evaluate(code, f.rule, params(f.rule, f.v, coupon, ctx)); f.r = r;
    const v = r.ok === true ? ['ACCEPT', 'ok'] : r.ok === false ? ['REJECT', 'bad'] : ['CEK', 'na'];
    const chip = $('.dchip', el); chip.className = `dchip ${v[1]}`; chip.textContent = v[0];
    $('.tw-limit', el).innerHTML = `<b>Batas:</b> ${r.limit} <span class="muted">· ${r.ref}</span>`;
    renderSummary();
  }
  function renderSummary() {
    const code = codeSel.value;
    const anyRej = finds.some((f) => f.r?.ok === false); const anyNA = finds.some((f) => f.r?.ok === null);
    let cmp = '';
    if (coupon.ref?.length) {
      cmp = `<div class="callout"><span class="ico">🎯</span><p><b class="tag arc">Bandingkan dengan nilai acuan instruktur</b>${coupon.ref.map((rf) => { const mine = finds.find((f) => f.rule === rf.rule); const mv = mine ? +mine.v.h || +mine.v.d || +mine.v.len : null; const rv = rf.h ?? rf.d ?? rf.len; if (mv === null) return `• ${DEFECT_NAMES[rf.rule]}: <b>belum kamu temukan</b>`; const dd = Math.abs(mv - rv); return `• ${DEFECT_NAMES[rf.rule]}: kamu ${fx(mv)} mm, acuan ${fx(rv)} mm → ${dd <= 0.2 ? '✅ teliti' : dd <= 0.5 ? '⚠️ cukup' : '❌ selisih besar'}`; }).join('<br>')}</p></div>`;
    }
    sum.innerHTML = `<div class="tw-result ${finds.length ? (anyRej ? 'bad' : anyNA ? 'na' : 'ok') : ''}"><small>Hasil sambungan ${coupon.id} · ${CODES[code].short}</small><b>${!finds.length ? '—' : anyRej ? 'REJECT' : anyNA ? 'CEK ACUAN' : 'ACCEPT'}</b></div>${cmp}`;
  }
  $('#tw-add', root).onclick = () => {
    const rule = $('#tw-rule', root).value; if (!rule) return;
    finds.push({ rule, v: {} }); renderRows();
  };
  const fillRules = () => { $('#tw-rule', root).innerHTML = '<option value="">+ pilih jenis cacat</option>' + RULES[coupon.joint].map((r) => `<option value="${r}">${DEFECT_NAMES[r]}</option>`).join(''); };
  sel.addEventListener('change', () => { setCoupon(); fillRules(); });
  codeSel.addEventListener('change', () => { renderCtx(); renderRows(); });
  $('#tw-done', root).onclick = () => {
    const name = $('#tw-name', root).value.trim();
    if (name.length < 3) { toast('Isi nama dulu ya.'); return; }
    if (!finds.length) { toast('Tambahkan minimal satu temuan.'); return; }
    if (finds.some((f) => FIELDS[f.rule].some(([k]) => f.v[k] === undefined || f.v[k] === ''))) { toast('Masih ada kolom ukuran yang kosong.'); return; }
    award(`twi-${coupon.id}`, 30, `laporan coupon ${coupon.id}`);
    const doneAll = TWI_COUPONS.every((c) => getState().keys.includes(`twi-${c.id}`));
    if (doneAll) badge('twi');
    renderReport(name);
  };
  function renderReport(name) {
    const code = codeSel.value; const anyRej = finds.some((f) => f.r?.ok === false);
    const d = new Date(); const tgl = `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
    const rep = $('#tw-report', root);
    rep.hidden = false;
    rep.innerHTML = `<h3>LAPORAN INSPEKSI VISUAL · COUPON ${coupon.id}</h3><div class="rep-sub">Stasiun TWI · Program Microcredential Paket 3 · ${tgl}</div>
      <table><tr><th>Inspektur</th><td>${name}</td><th>Coupon</th><td>${coupon.id} · ${coupon.label}</td></tr><tr><th>Acuan</th><td>${CODES[code].name}</td><th>Tebal / ukuran</th><td>t ${ctx.t} mm${ctx.b ? ` · b ${ctx.b} mm` : ''}${coupon.joint === 'fillet' ? ` · z ${ctx.leg} mm` : ''}</td></tr></table>
      <table style="margin-top:10px"><thead><tr><th>No</th><th>Temuan</th><th>Lokasi</th><th>Hasil ukur</th><th>Batas</th><th>Keputusan</th></tr></thead><tbody>
      ${finds.map((f, i) => `<tr><td>${i + 1}</td><td>${DEFECT_NAMES[f.rule]}</td><td>${f.v.loc || '-'}</td><td>${FIELDS[f.rule].map(([k, l]) => `${l.split(' (')[0]}: ${fx(f.v[k])}`).join('; ') || '-'}</td><td>${f.r.limit}</td><td class="${f.r.ok === true ? 'ok' : f.r.ok === false ? 'bad' : ''}">${f.r.ok === true ? 'ACCEPT' : f.r.ok === false ? 'REJECT' : 'CEK'}</td></tr>`).join('')}</tbody></table>
      <p style="margin-top:10px"><b>Hasil sambungan:</b> ${anyRej ? 'REJECT → NCR, repair, inspeksi ulang' : 'ACCEPT'}</p>
      <div class="rep-actions"><button class="btn small" type="button" onclick="window.print()">🖨️ Cetak / PDF</button><button class="btn small ghost" type="button" data-copy style="color:#1d1a16;border-color:#c9c0ae">📋 Salin</button></div>`;
    $('[data-copy]', rep).onclick = async () => {
      const txt = [`LAPORAN VT COUPON ${coupon.id} · ${tgl}`, `Inspektur: ${name} · Acuan: ${CODES[code].name}`, ...finds.map((f, i) => `${i + 1}. ${DEFECT_NAMES[f.rule]} | ${f.v.loc || '-'} | ${FIELDS[f.rule].map(([k]) => `${k}=${f.v[k]}`).join(', ')} | ${f.r.ok === true ? 'ACCEPT' : f.r.ok === false ? 'REJECT' : 'CEK'}`), `HASIL: ${anyRej ? 'REJECT' : 'ACCEPT'}`].join('\n');
      try { await navigator.clipboard.writeText(txt); toast('Laporan disalin 📋'); } catch (e) { toast('Gagal menyalin.'); }
    };
    rep.scrollIntoView({ behavior: 'smooth' });
  }
  setCoupon(); fillRules();
}
