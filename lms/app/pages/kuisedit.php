<?php
require_once APP . '/pages/kuis.php';

function quiz_edit_or_deny(int $id): array
{
    need_staff();
    $qz = quiz_or_404($id, false);
    if (!can_edit_course((int) $qz['course_id'])) deny();
    return $qz;
}
function dt_in(?string $v): ?string { $v = trim((string) $v); if ($v === '') return null; $t = strtotime($v); return $t ? date('Y-m-d H:i:s', $t) : null; }
function dt_val(?string $v): string { return $v ? date('Y-m-d\TH:i', strtotime($v)) : ''; }

// format teks soal: "1. Teks\nA. opsi\n*B. opsi benar\nPenjelasan: ..."  (atau baris "Kunci: B")
function parse_questions(string $txt): array
{
    $out = []; $cur = null; $mode = '';
    $push = function () use (&$cur, &$out) {
        if ($cur && trim($cur['text']) !== '' && count($cur['options']) >= 2) {
            if ($cur['answer'] === null) $cur['error'] = 'tidak ada kunci';
            $out[] = $cur;
        } elseif ($cur && trim($cur['text']) !== '') { $cur['error'] = 'kurang dari 2 opsi'; $out[] = $cur; }
        $cur = null;
    };
    foreach (preg_split('/\R/u', str_replace("\t", ' ', $txt)) as $line) {
        $l = trim($line);
        if ($l === '') { if ($mode === 'text' && $cur) $cur['text'] .= "\n"; continue; }
        if (preg_match('/^(\*?)\s*([A-Ea-e])[.)]\s+(.+?)(\s*\*)?$/u', $l, $m) && $cur && $mode !== 'expl') {
            $i = ord(strtoupper($m[2])) - 65;
            if ($i === count($cur['options'])) {
                $cur['options'][] = trim($m[3]);
                if ($m[1] === '*' || !empty($m[4])) $cur['answer'] = $i;
                $mode = 'opt';
                continue;
            }
        }
        if (preg_match('/^(kunci|jawaban)\s*:\s*([A-Ea-e])\b/iu', $l, $m) && $cur) { $cur['answer'] = ord(strtoupper($m[2])) - 65; $mode = 'meta'; continue; }
        if (preg_match('/^(penjelasan|pembahasan)\s*:\s*(.*)$/iu', $l, $m) && $cur) { $cur['explanation'] = $m[2]; $mode = 'expl'; continue; }
        if (preg_match('/^(poin|bobot)\s*:\s*([\d.,]+)/iu', $l, $m) && $cur) { $cur['points'] = (float) str_replace(',', '.', $m[2]); continue; }
        if (preg_match('/^\d{1,3}[.)]\s+(.+)$/u', $l, $m)) { $push(); $cur = ['text' => $m[1], 'options' => [], 'answer' => null, 'explanation' => '', 'points' => 1.0]; $mode = 'text'; continue; }
        if ($cur && $mode === 'text') { $cur['text'] .= "\n" . $l; continue; }
        if ($cur && $mode === 'expl') { $cur['explanation'] .= "\n" . $l; continue; }
        // baris teks baru setelah opsi tanpa nomor → soal baru
        $push(); $cur = ['text' => $l, 'options' => [], 'answer' => null, 'explanation' => '', 'points' => 1.0]; $mode = 'text';
    }
    $push();
    foreach ($out as &$q) { $q['text'] = trim(preg_replace("/\n{3,}/", "\n\n", $q['text'])); $q['explanation'] = trim($q['explanation']); }
    return $out;
}
function export_questions(int $quizId): string
{
    $s = '';
    foreach (rows('SELECT * FROM questions WHERE quiz_id = ? ORDER BY sort, id', [$quizId]) as $i => $x) {
        $s .= ($i + 1) . '. ' . $x['text'] . "\n";
        foreach (json_decode($x['options'], true) as $k => $o) $s .= ((int) $x['answer'] === $k ? '*' : '') . chr(65 + $k) . '. ' . $o . "\n";
        if ($x['explanation'] !== '') $s .= 'Penjelasan: ' . $x['explanation'] . "\n";
        if ((float) $x['points'] !== 1.0) $s .= 'Poin: ' . (float) $x['points'] . "\n";
        $s .= "\n";
    }
    return $s;
}

function quiz_form(array $qz, string $action): string
{
    ob_start(); ?>
    <form method="post" action="<?= e($action) ?>" class="form">
      <?= csrf_field() ?>
      <label>Judul <input name="title" required value="<?= e($qz['title']) ?>"></label>
      <label>Petunjuk <textarea name="description" rows="3"><?= e($qz['description']) ?></textarea></label>
      <div class="row3">
        <label>Batas waktu (menit, 0 = tanpa) <input type="number" min="0" name="time_limit" value="<?= (int) $qz['time_limit'] ?>"></label>
        <label>Maks. percobaan (0 = bebas) <input type="number" min="0" name="max_attempts" value="<?= (int) $qz['max_attempts'] ?>"></label>
        <label>Nilai akhir dari
          <select name="grading"><?php foreach (['best' => 'Nilai tertinggi', 'last' => 'Percobaan terakhir', 'first' => 'Percobaan pertama', 'avg' => 'Rata-rata'] as $k => $v): ?><option value="<?= $k ?>" <?= $qz['grading'] === $k ? 'selected' : '' ?>><?= $v ?></option><?php endforeach; ?></select></label>
      </div>
      <div class="row3">
        <label>Dibuka (opsional) <input type="datetime-local" name="open_at" value="<?= e(dt_val($qz['open_at'])) ?>"></label>
        <label>Ditutup (opsional) <input type="datetime-local" name="close_at" value="<?= e(dt_val($qz['close_at'])) ?>"></label>
        <label>Pembahasan & kunci
          <select name="review"><?php foreach (['submit' => 'Langsung setelah kirim', 'close' => 'Setelah kuis ditutup', 'never' => 'Tidak ditampilkan'] as $k => $v): ?><option value="<?= $k ?>" <?= $qz['review'] === $k ? 'selected' : '' ?>><?= $v ?></option><?php endforeach; ?></select></label>
      </div>
      <label class="chk"><input type="checkbox" name="shuffle_q" value="1" <?= $qz['shuffle_q'] ? 'checked' : '' ?>> Acak urutan soal</label>
      <label class="chk"><input type="checkbox" name="shuffle_o" value="1" <?= $qz['shuffle_o'] ? 'checked' : '' ?>> Acak urutan opsi (jangan dipakai bila ada opsi "semua benar"/"A dan B")</label>
      <label class="chk"><input type="checkbox" name="published" value="1" <?= $qz['published'] ? 'checked' : '' ?>> <b>Terbitkan</b> (terlihat peserta)</label>
      <button class="btn primary">Simpan pengaturan</button>
    </form>
    <?php return (string) ob_get_clean();
}
function quiz_from_post(): array
{
    return ['title' => post('title'), 'description' => post('description'), 'time_limit' => max(0, (int) post('time_limit')), 'max_attempts' => max(0, (int) post('max_attempts')),
        'shuffle_q' => post('shuffle_q') ? 1 : 0, 'shuffle_o' => post('shuffle_o') ? 1 : 0, 'review' => in_array(post('review'), ['submit', 'close', 'never'], true) ? post('review') : 'submit',
        'grading' => in_array(post('grading'), ['best', 'last', 'first', 'avg'], true) ? post('grading') : 'best', 'open_at' => dt_in(post('open_at')), 'close_at' => dt_in(post('close_at')), 'published' => post('published') ? 1 : 0];
}

function page_kuis_baru(): void
{
    need_staff();
    $cid = (int) get('cid');
    if (!$cid || !can_edit_course($cid)) deny();
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $d = quiz_from_post();
        if ($d['title'] === '') { flash('Judul wajib diisi.', 'err'); redirect(url('kuis_baru', ['cid' => $cid])); }
        q('INSERT INTO quizzes (title, description, time_limit, max_attempts, shuffle_q, shuffle_o, review, grading, open_at, close_at, published, course_id, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)', array_merge(array_values($d), [$cid, now()]));
        flash('Kuis dibuat. Sekarang tambahkan soal.');
        redirect(url('kuis_edit', ['id' => db()->lastInsertId()]) . '#soal');
    }
    $c = row('SELECT * FROM courses WHERE id = ?', [$cid]);
    $blank = ['title' => '', 'description' => '', 'time_limit' => 20, 'max_attempts' => 0, 'shuffle_q' => 1, 'shuffle_o' => 1, 'review' => 'submit', 'grading' => 'best', 'open_at' => null, 'close_at' => null, 'published' => 0];
    page('Kuis baru', '<p class="crumb"><a href="' . e(url('kelas_lihat', ['id' => $cid])) . '">← ' . e($c['title']) . '</a></p><h1>Kuis baru</h1><section class="card">' . quiz_form($blank, url('kuis_baru', ['cid' => $cid])) . '</section>', ['nav' => 'kelas']);
}

function page_kuis_edit(): void
{
    $qz = quiz_edit_or_deny((int) get('id'));
    if (get('ekspor')) {
        header('Content-Type: text/plain; charset=utf-8');
        header('Content-Disposition: attachment; filename="kuis-' . $qz['id'] . '.txt"');
        echo export_questions((int) $qz['id']); exit;
    }
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $d = quiz_from_post();
        if ($d['title'] === '') { flash('Judul wajib diisi.', 'err'); redirect(url('kuis_edit', ['id' => $qz['id']])); }
        q('UPDATE quizzes SET title=?, description=?, time_limit=?, max_attempts=?, shuffle_q=?, shuffle_o=?, review=?, grading=?, open_at=?, close_at=?, published=? WHERE id = ?', array_merge(array_values($d), [$qz['id']]));
        flash('Pengaturan kuis disimpan.');
        redirect(url('kuis_edit', ['id' => $qz['id']]));
    }
    $qs = rows('SELECT * FROM questions WHERE quiz_id = ? ORDER BY sort, id', [$qz['id']]);
    $na = (int) val('SELECT COUNT(*) FROM attempts WHERE quiz_id = ?', [$qz['id']]);
    $eq = get('q') ? row('SELECT * FROM questions WHERE id = ? AND quiz_id = ?', [(int) get('q'), $qz['id']]) : null;
    $total = array_sum(array_column($qs, 'points'));
    ob_start(); ?>
    <p class="crumb"><a href="<?= e(url('kelas_lihat', ['id' => $qz['course_id']])) ?>">← <?= e($qz['course']) ?></a></p>
    <div class="head"><h1><?= e($qz['title']) ?></h1> <?= quiz_badge($qz) ?><span class="sp"></span>
      <a class="btn" href="<?= e(url('kuis', ['id' => $qz['id']])) ?>">Pratinjau</a> <a class="btn" href="<?= e(url('kuis_rekap', ['id' => $qz['id']])) ?>">Hasil (<?= $na ?>)</a></div>
    <?php if ($na): ?><div class="flash warn">Sudah ada <?= $na ?> percobaan. Mengubah kunci/poin akan berlaku untuk penilaian ulang di halaman Hasil; menghapus soal mengurangi skor maksimum percobaan baru saja.</div><?php endif; ?>
    <details class="card" <?= $qs ? '' : 'open' ?>><summary><h2>⚙️ Pengaturan</h2></summary><?= quiz_form($qz, url('kuis_edit', ['id' => $qz['id']])) ?></details>

    <section class="card" id="soal">
      <h2>Soal (<?= count($qs) ?> · <?= e((float) $total) ?> poin)</h2>
      <ol class="qlist">
      <?php foreach ($qs as $x): $o = json_decode($x['options'], true); ?>
        <li><div class="qt"><?= rich($x['text']) ?></div>
          <ul class="olist"><?php foreach ($o as $k => $t): ?><li class="<?= (int) $x['answer'] === $k ? 'key' : '' ?>"><?= chr(65 + $k) ?>. <?= e($t) ?></li><?php endforeach; ?></ul>
          <?php if ($x['explanation']): ?><div class="expl small">💡 <?= rich($x['explanation']) ?></div><?php endif; ?>
          <div class="acts"><small><?= e((float) $x['points']) ?> poin · urutan <?= (int) $x['sort'] ?></small>
            <a href="<?= e(url('kuis_edit', ['id' => $qz['id'], 'q' => $x['id']])) ?>#form-soal">✎ ubah</a>
            <form method="post" class="inl" action="<?= e(url('kuis_soal_hapus', ['id' => $x['id']])) ?>" onsubmit="return confirm('Hapus soal ini?')"><?= csrf_field() ?><button class="x">🗑 hapus</button></form></div>
        </li>
      <?php endforeach; ?>
      </ol>
      <?php if (!$qs): ?><p class="empty">Belum ada soal. Tambah satu per satu, atau tempel banyak sekaligus.</p><?php endif; ?>
    </section>

    <div class="grid2">
      <section class="card" id="form-soal">
        <h2><?= $eq ? '✎ Ubah soal' : '+ Tambah soal' ?></h2>
        <?php $x = $eq ?: ['id' => 0, 'text' => '', 'options' => '["","","",""]', 'answer' => 0, 'explanation' => '', 'points' => 1, 'sort' => count($qs) + 1]; $o = json_decode($x['options'], true); while (count($o) < 4) $o[] = ''; ?>
        <form method="post" action="<?= e(url('kuis_soal', ['quiz' => $qz['id'], 'id' => $x['id']])) ?>" class="form">
          <?= csrf_field() ?>
          <label>Pertanyaan <textarea name="text" rows="3" required><?= e($x['text']) ?></textarea></label>
          <?php foreach ($o as $k => $t): ?>
            <div class="optin"><label class="r" title="Tandai sebagai jawaban benar"><input type="radio" name="answer" value="<?= $k ?>" <?= (int) $x['answer'] === $k ? 'checked' : '' ?>> <?= chr(65 + $k) ?></label><input name="opt[]" value="<?= e($t) ?>" placeholder="Opsi <?= chr(65 + $k) ?><?= $k >= 2 ? ' (boleh kosong)' : '' ?>"></div>
          <?php endforeach; ?>
          <?php if (count($o) < 5): ?><div class="optin"><label class="r"><input type="radio" name="answer" value="<?= count($o) ?>"> <?= chr(65 + count($o)) ?></label><input name="opt[]" placeholder="Opsi <?= chr(65 + count($o)) ?> (boleh kosong)"></div><?php endif; ?>
          <small class="muted">Bulatan di kiri = kunci jawaban.</small>
          <label>Penjelasan (tampil saat pembahasan) <textarea name="explanation" rows="2"><?= e($x['explanation']) ?></textarea></label>
          <div class="row2"><label>Poin <input type="number" step="0.5" min="0" name="points" value="<?= e((float) $x['points']) ?>"></label>
            <label>Urutan <input type="number" name="sort" value="<?= (int) $x['sort'] ?>"></label></div>
          <button class="btn primary">Simpan soal</button>
          <?php if ($eq): ?><a class="btn" href="<?= e(url('kuis_edit', ['id' => $qz['id']])) ?>#soal">Batal</a><?php endif; ?>
        </form>
      </section>
      <section class="card">
        <h2>📋 Tempel banyak soal</h2>
        <form method="post" action="<?= e(url('kuis_impor', ['id' => $qz['id']])) ?>" class="form">
          <?= csrf_field() ?>
          <textarea name="text" rows="12" class="mono" placeholder="1. Siapa yang bertanggung jawab memverifikasi WPS sebelum pengelasan?&#10;A. Welder&#10;*B. Welding inspector&#10;C. Operator crane&#10;D. Pembeli&#10;Penjelasan: Inspector memeriksa WPS tersedia &amp; sesuai.&#10;&#10;2. Soal berikutnya ...&#10;A. ...&#10;B. ...&#10;Kunci: A"><?= e($_SESSION['import_text'] ?? '') ?></textarea><?php unset($_SESSION['import_text']); ?>
          <small class="muted">Tanda <b>*</b> di depan opsi = kunci, atau baris <b>Kunci: B</b>. Baris <b>Penjelasan:</b> dan <b>Poin:</b> opsional. Bisa salin dari Word/Google Docs.</small>
          <label class="chk"><input type="checkbox" name="replace" value="1"> Ganti semua soal yang ada</label>
          <div class="btns"><button class="btn" name="cek" value="1">Cek dulu</button> <button class="btn primary">Impor</button>
            <a class="btn" href="<?= e(url('kuis_edit', ['id' => $qz['id'], 'ekspor' => 1])) ?>">⬇ Ekspor soal (.txt)</a></div>
        </form>
        <?php if (!empty($_SESSION['import_preview'])): $pv = $_SESSION['import_preview']; unset($_SESSION['import_preview']); ?>
          <div class="preview"><b>Hasil cek: <?= count($pv) ?> soal terbaca</b>
          <ol><?php foreach ($pv as $p): ?><li class="<?= isset($p['error']) ? 'bad' : '' ?>"><?= e(mb_strimwidth($p['text'], 0, 90, '…')) ?> — <?= count($p['options']) ?> opsi, kunci <?= $p['answer'] === null ? '?' : chr(65 + $p['answer']) ?><?= isset($p['error']) ? ' ⚠ ' . e($p['error']) : '' ?></li><?php endforeach; ?></ol></div>
        <?php endif; ?>
      </section>
    </div>
    <section class="card danger">
      <h2>Hapus kuis</h2>
      <form method="post" action="<?= e(url('kuis_hapus', ['id' => $qz['id']])) ?>" onsubmit="return confirm('Hapus kuis beserta semua soal dan nilai peserta? Tidak bisa dibatalkan.')"><?= csrf_field() ?>
        <button class="btn danger">Hapus kuis ini</button></form>
    </section>
    <?php page('Atur · ' . $qz['title'], (string) ob_get_clean(), ['nav' => 'kelas']);
}

function page_kuis_soal(): void
{
    $qz = quiz_edit_or_deny((int) get('quiz'));
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') redirect(url('kuis_edit', ['id' => $qz['id']]));
    $opts = []; $map = []; $ans = (int) post('answer');
    foreach ((array) ($_POST['opt'] ?? []) as $k => $t) { $t = trim((string) $t); if ($t !== '') { $map[$k] = count($opts); $opts[] = $t; } }
    $back = url('kuis_edit', ['id' => $qz['id'], 'q' => (int) get('id') ?: null]) . '#form-soal';
    if (post('text') === '' || count($opts) < 2) { flash('Isi pertanyaan dan minimal 2 opsi.', 'err'); redirect($back); }
    if (!isset($map[$ans])) { flash('Kunci jawaban menunjuk opsi yang kosong.', 'err'); redirect($back); }
    $d = [post('text'), json_encode($opts, JSON_UNESCAPED_UNICODE), $map[$ans], post('explanation'), max(0, (float) post('points', '1')), (int) post('sort')];
    $id = (int) get('id');
    if ($id && val('SELECT 1 FROM questions WHERE id = ? AND quiz_id = ?', [$id, $qz['id']])) {
        q('UPDATE questions SET text=?, options=?, answer=?, explanation=?, points=?, sort=? WHERE id = ?', array_merge($d, [$id]));
    } else {
        q('INSERT INTO questions (text, options, answer, explanation, points, sort, quiz_id) VALUES (?,?,?,?,?,?,?)', array_merge($d, [$qz['id']]));
    }
    flash('Soal disimpan.');
    redirect(url('kuis_edit', ['id' => $qz['id']]) . '#soal');
}

function page_kuis_soal_hapus(): void
{
    need_staff();
    $x = row('SELECT * FROM questions WHERE id = ?', [(int) get('id')]);
    if (!$x) redirect(url('kelas'));
    $qz = quiz_edit_or_deny((int) $x['quiz_id']);
    q('DELETE FROM questions WHERE id = ?', [$x['id']]);
    flash('Soal dihapus.');
    redirect(url('kuis_edit', ['id' => $qz['id']]) . '#soal');
}

function page_kuis_impor(): void
{
    $qz = quiz_edit_or_deny((int) get('id'));
    $parsed = parse_questions((string) ($_POST['text'] ?? ''));
    if (post('cek') || !$parsed) {
        $_SESSION['import_preview'] = $parsed;
        if (!$parsed) flash('Tidak ada soal yang terbaca. Pastikan tiap soal diawali nomor "1." dan opsi "A." "B."', 'err');
        $_SESSION['import_text'] = (string) $_POST['text']; redirect(url('kuis_edit', ['id' => $qz['id']]) . '#soal');
    }
    $bad = array_filter($parsed, function ($p) { return isset($p['error']); });
    if ($bad) { $_SESSION['import_preview'] = $parsed; flash(count($bad) . ' soal bermasalah (lihat tanda ⚠). Perbaiki lalu impor lagi.', 'err'); $_SESSION['import_text'] = (string) $_POST['text']; redirect(url('kuis_edit', ['id' => $qz['id']]) . '#soal'); }
    db()->beginTransaction();
    if (post('replace')) q('DELETE FROM questions WHERE quiz_id = ?', [$qz['id']]);
    $start = (int) val('SELECT COALESCE(MAX(sort), 0) FROM questions WHERE quiz_id = ?', [$qz['id']]);
    foreach ($parsed as $i => $p) q('INSERT INTO questions (quiz_id, text, options, answer, explanation, points, sort) VALUES (?,?,?,?,?,?,?)', [$qz['id'], $p['text'], json_encode($p['options'], JSON_UNESCAPED_UNICODE), $p['answer'], $p['explanation'], $p['points'], $start + $i + 1]);
    db()->commit();
    flash(count($parsed) . ' soal diimpor.');
    redirect(url('kuis_edit', ['id' => $qz['id']]) . '#soal');
}

function page_kuis_hapus(): void
{
    $qz = quiz_edit_or_deny((int) get('id'));
    if ($_SERVER['REQUEST_METHOD'] === 'POST') { q('DELETE FROM quizzes WHERE id = ?', [$qz['id']]); flash('Kuis dihapus.'); }
    redirect(url('kelas_lihat', ['id' => $qz['course_id']]));
}

function page_kuis_reset(): void
{
    need_staff();
    $a = row('SELECT * FROM attempts WHERE id = ?', [(int) get('a')]);
    if (!$a) redirect(url('kelas'));
    $qz = quiz_edit_or_deny((int) $a['quiz_id']);
    if ($_SERVER['REQUEST_METHOD'] === 'POST') { q('DELETE FROM attempts WHERE id = ?', [$a['id']]); flash('Percobaan dihapus; peserta bisa mengulang.'); }
    redirect(url('kuis_rekap', ['id' => $qz['id']]));
}

function page_kuis_rekap(): void
{
    $qz = quiz_edit_or_deny((int) get('id'));
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && post('regrade')) {
        foreach (rows('SELECT * FROM attempts WHERE quiz_id = ? AND submitted_at IS NOT NULL', [$qz['id']]) as $a) {
            [$sc, $mx] = grade_attempt($a);
            q('UPDATE attempts SET score = ?, max_score = ? WHERE id = ?', [$sc, $mx, $a['id']]);
        }
        flash('Semua percobaan dinilai ulang dengan kunci terbaru.');
        redirect(url('kuis_rekap', ['id' => $qz['id']]));
    }
    $people = rows("SELECT id, name, username FROM users WHERE role = 'peserta' ORDER BY name");
    $att = [];
    foreach (rows('SELECT * FROM attempts WHERE quiz_id = ? ORDER BY id', [$qz['id']]) as $a) {
        if (expired($a)) $a = finish_attempt($a);
        $att[$a['user_id']][] = $a;
    }
    if (get('csv')) {
        $max = 0; foreach ($att as $l) $max = max($max, count($l));
        header('Content-Type: text/csv; charset=utf-8');
        header('Content-Disposition: attachment; filename="nilai-kuis-' . $qz['id'] . '.csv"');
        $f = fopen('php://output', 'w');
        fwrite($f, "\xEF\xBB\xBF");
        $h = ['Nama', 'Username', 'Nilai akhir', 'Jumlah percobaan'];
        for ($i = 1; $i <= $max; $i++) { $h[] = 'Percobaan ' . $i; $h[] = 'Waktu ' . $i; }
        fputcsv($f, $h, ';');
        foreach ($people as $p) {
            $l = array_values(array_filter($att[$p['id']] ?? [], function ($a) { return $a['submitted_at']; }));
            $r = [$p['name'], $p['username'], str_replace('.', ',', (string) (quiz_grade($qz, (int) $p['id']) ?? '')), count($l)];
            foreach ($l as $a) { $r[] = str_replace('.', ',', (string) round(100 * $a['score'] / max(1, $a['max_score']), 1)); $r[] = $a['submitted_at']; }
            fputcsv($f, $r, ';');
        }
        exit;
    }
    // analisis butir: % benar per soal (percobaan terkirim peserta)
    $qs = rows('SELECT * FROM questions WHERE quiz_id = ? ORDER BY sort, id', [$qz['id']]);
    $stat = [];
    $pids = array_flip(array_column($people, 'id'));
    foreach ($att as $uid => $l) { if (!isset($pids[$uid])) continue; foreach ($l as $a) { if (!$a['submitted_at']) continue; $ans = json_decode((string) $a['answers'], true) ?: [];
        foreach ($qs as $x) { $stat[$x['id']]['n'] = ($stat[$x['id']]['n'] ?? 0) + 1; if (isset($ans[$x['id']]) && (int) $ans[$x['id']] === (int) $x['answer']) $stat[$x['id']]['ok'] = ($stat[$x['id']]['ok'] ?? 0) + 1; } } }
    ob_start(); ?>
    <p class="crumb"><a href="<?= e(url('kuis_edit', ['id' => $qz['id']])) ?>">← Atur kuis</a></p>
    <div class="head"><h1>Hasil · <?= e($qz['title']) ?></h1><span class="sp"></span>
      <a class="btn" href="<?= e(url('kuis_rekap', ['id' => $qz['id'], 'csv' => 1])) ?>">⬇ CSV (Excel)</a>
      <form method="post" class="inl" onsubmit="return confirm('Nilai ulang semua percobaan memakai kunci & poin terbaru?')"><?= csrf_field() ?><button class="btn" name="regrade" value="1">↻ Nilai ulang</button></form></div>
    <section class="card">
      <table class="tbl">
        <tr><th>Peserta</th><th>Nilai akhir</th><th>Percobaan</th></tr>
        <?php foreach ($people as $p): $l = $att[$p['id']] ?? []; $g = quiz_grade($qz, (int) $p['id']); ?>
        <tr><td><?= e($p['name']) ?> <small class="muted"><?= e($p['username']) ?></small></td>
          <td><b class="<?= $g === null ? '' : ($g >= 70 ? 'good' : 'bad') ?>"><?= $g === null ? '–' : e($g) ?></b></td>
          <td class="att"><?php foreach ($l as $a): ?>
            <span class="a"><?php if ($a['submitted_at']): ?><a href="<?= e(url('kuis_hasil', ['a' => $a['id']])) ?>" title="<?= e(fmt_dt($a['submitted_at'])) ?>"><?= e(round(100 * $a['score'] / max(1, $a['max_score']), 1)) ?></a><?= $a['late'] ? '⏰' : '' ?><?php else: ?><i>sedang mengerjakan</i><?php endif; ?>
              <form method="post" class="inl" action="<?= e(url('kuis_reset', ['a' => $a['id']])) ?>" onsubmit="return confirm('Hapus percobaan ini? Peserta bisa mengulang.')"><?= csrf_field() ?><button class="x" title="Hapus percobaan">×</button></form></span>
          <?php endforeach; ?></td></tr>
        <?php endforeach; ?>
        <?php if (!$people): ?><tr><td colspan="3" class="empty">Belum ada akun peserta.</td></tr><?php endif; ?>
      </table>
    </section>
    <section class="card">
      <h2>Analisis butir soal</h2>
      <p class="muted small">Persentase peserta yang menjawab benar (semua percobaan terkirim). Di bawah 40% = soal sulit/ambigu, perlu dibahas ulang.</p>
      <table class="tbl"><tr><th>#</th><th>Soal</th><th>Benar</th></tr>
      <?php foreach ($qs as $i => $x): $s = $stat[$x['id']] ?? ['n' => 0]; $pc = $s['n'] ? round(100 * ($s['ok'] ?? 0) / $s['n']) : null; ?>
        <tr><td><?= $i + 1 ?></td><td><?= e(mb_strimwidth($x['text'], 0, 110, '…')) ?></td>
          <td><?php if ($pc === null): ?>–<?php else: ?><span class="bar"><i style="width:<?= $pc ?>%" class="<?= $pc < 40 ? 'bad' : ($pc < 70 ? 'mid' : 'good') ?>"></i></span> <?= $pc ?>%<?php endif; ?></td></tr>
      <?php endforeach; ?></table>
    </section>
    <?php page('Hasil · ' . $qz['title'], (string) ob_get_clean(), ['nav' => 'kelas']);
}
