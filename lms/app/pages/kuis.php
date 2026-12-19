<?php
function quiz_or_404(int $id, bool $needVisible = true): array
{
    $qz = row('SELECT q.*, c.title AS course FROM quizzes q JOIN courses c ON c.id = q.course_id WHERE q.id = ?', [$id]);
    if (!$qz || ($needVisible && !$qz['published'] && !can_edit_course((int) $qz['course_id']))) {
        http_response_code(404); page('Tidak ditemukan', '<div class="empty">Kuis tidak ditemukan.</div>'); exit;
    }
    return $qz;
}
function attempt_own(int $id): array
{
    $u = need_login();
    $a = row('SELECT * FROM attempts WHERE id = ?', [$id]);
    if (!$a || ((int) $a['user_id'] !== (int) $u['id'] && !can_edit_course((int) val('SELECT course_id FROM quizzes WHERE id = ?', [$a['quiz_id']])))) {
        http_response_code(404); page('Tidak ditemukan', '<div class="empty">Percobaan tidak ditemukan.</div>'); exit;
    }
    return $a;
}
// hitung skor dari jawaban tersimpan
function grade_attempt(array $a): array
{
    $ans = json_decode((string) $a['answers'], true) ?: [];
    $score = 0.0; $max = 0.0;
    foreach (json_decode($a['layout'], true) as $it) {
        $qs = row('SELECT answer, points FROM questions WHERE id = ?', [$it['q']]);
        if (!$qs) continue;
        $max += (float) $qs['points'];
        if (isset($ans[$it['q']]) && (int) $ans[$it['q']] === (int) $qs['answer']) $score += (float) $qs['points'];
    }
    return [$score, $max];
}
// nilai & tutup percobaan
function finish_attempt(array $a): array
{
    if ($a['submitted_at']) return $a;
    [$score, $max] = grade_attempt($a);
    $t = now();
    $late = $a['deadline'] && $t > date('Y-m-d H:i:s', strtotime($a['deadline']) + 60) ? 1 : 0;
    q('UPDATE attempts SET submitted_at = ?, score = ?, max_score = ?, late = ? WHERE id = ?', [$a['deadline'] && $t > $a['deadline'] ? $a['deadline'] : $t, $score, $max, $late, $a['id']]);
    return row('SELECT * FROM attempts WHERE id = ?', [$a['id']]);
}
function expired(array $a): bool { return !$a['submitted_at'] && $a['deadline'] && now() > date('Y-m-d H:i:s', strtotime($a['deadline']) + 30); }
function review_allowed(array $qz): bool
{
    if (can_edit_course((int) $qz['course_id'])) return true;
    if ($qz['review'] === 'submit') return true;
    if ($qz['review'] === 'close') return quiz_state($qz) === 'tutup';
    return false;
}

function page_kuis(): void
{
    $u = need_login();
    $qz = quiz_or_404((int) get('id'));
    $edit = can_edit_course((int) $qz['course_id']);
    $n = (int) val('SELECT COUNT(*) FROM questions WHERE quiz_id = ?', [$qz['id']]);
    $mine = rows('SELECT * FROM attempts WHERE quiz_id = ? AND user_id = ? ORDER BY id', [$qz['id'], $u['id']]);
    foreach ($mine as &$a) if (expired($a)) $a = finish_attempt($a);
    unset($a);
    $done = array_filter($mine, function ($a) { return $a['submitted_at']; });
    $open = array_values(array_filter($mine, function ($a) { return !$a['submitted_at']; }));
    $state = quiz_state($qz);
    $left = $qz['max_attempts'] ? $qz['max_attempts'] - count($done) : null;
    $canStart = $n > 0 && ($state === 'buka' || $edit) && ($left === null || $left > 0 || $edit);
    $grade = quiz_grade($qz, (int) $u['id']);
    $rev = ['submit' => 'langsung setelah dikirim', 'close' => 'setelah kuis ditutup', 'never' => 'tidak ditampilkan (nilai saja)'];
    $gm = ['best' => 'nilai tertinggi', 'last' => 'percobaan terakhir', 'first' => 'percobaan pertama', 'avg' => 'rata-rata'];
    ob_start(); ?>
    <p class="crumb"><a href="<?= e(url('kelas_lihat', ['id' => $qz['course_id']])) ?>">← <?= e($qz['course']) ?></a></p>
    <div class="head"><h1><?= e($qz['title']) ?></h1> <?= quiz_badge($qz) ?>
      <?php if ($edit): ?><span class="sp"></span><a class="btn" href="<?= e(url('kuis_edit', ['id' => $qz['id']])) ?>">Atur kuis</a> <a class="btn" href="<?= e(url('kuis_rekap', ['id' => $qz['id']])) ?>">Hasil peserta</a><?php endif; ?></div>
    <div class="grid2 wide-left">
      <section class="card">
        <?php if ($qz['description']): ?><div class="body"><?= rich($qz['description']) ?></div><?php endif; ?>
        <dl class="kv">
          <dt>Soal</dt><dd><?= $n ?> pilihan ganda</dd>
          <dt>Waktu</dt><dd><?= $qz['time_limit'] ? (int) $qz['time_limit'] . ' menit sejak mulai' : 'tanpa batas' ?></dd>
          <dt>Percobaan</dt><dd><?= $qz['max_attempts'] ? (int) $qz['max_attempts'] . ' kali' : 'tidak dibatasi' ?> · dinilai dari <?= e($gm[$qz['grading']] ?? '') ?></dd>
          <?php if ($qz['open_at']): ?><dt>Dibuka</dt><dd><?= e(fmt_dt($qz['open_at'])) ?></dd><?php endif; ?>
          <?php if ($qz['close_at']): ?><dt>Ditutup</dt><dd><?= e(fmt_dt($qz['close_at'])) ?></dd><?php endif; ?>
          <dt>Pembahasan</dt><dd><?= e($rev[$qz['review']] ?? '') ?></dd>
        </dl>
        <?php if ($open): ?>
          <a class="btn primary big" href="<?= e(url('kuis_kerjakan', ['a' => $open[0]['id']])) ?>">Lanjutkan percobaan ▶</a>
        <?php elseif ($canStart): ?>
          <form method="post" action="<?= e(url('kuis_mulai', ['id' => $qz['id']])) ?>"><?= csrf_field() ?>
            <button class="btn primary big" <?= $qz['time_limit'] ? 'onclick="return confirm(\'Waktu ' . (int) $qz['time_limit'] . ' menit langsung berjalan. Mulai sekarang?\')"' : '' ?>><?= $edit && $state !== 'buka' ? 'Coba sebagai pratinjau' : ($done ? 'Coba lagi' : 'Mulai kuis') ?> ▶</button></form>
        <?php else: ?>
          <p class="empty"><?= $n === 0 ? 'Kuis belum berisi soal.' : ($state === 'belum' ? 'Kuis belum dibuka.' : ($state === 'tutup' ? 'Kuis sudah ditutup.' : 'Jatah percobaan sudah habis.')) ?></p>
        <?php endif; ?>
        <?php if ($left !== null && !$edit): ?><p class="muted small">Sisa percobaan: <?= max(0, $left) ?></p><?php endif; ?>
      </section>
      <section class="card">
        <h2>Percobaan saya</h2>
        <?php if (!$done): ?><p class="empty">Belum ada.</p><?php else: ?>
        <?php if ($grade !== null): ?><div class="bigscore"><?= e($grade) ?><small>nilai akhir</small></div><?php endif; ?>
        <table class="tbl"><tr><th>#</th><th>Selesai</th><th>Skor</th><th></th></tr>
        <?php $i = 0; foreach ($done as $a): $i++; ?>
          <tr><td><?= $i ?></td><td><?= e(fmt_dt($a['submitted_at'])) ?></td><td><?= e(round(100 * $a['score'] / max(1, $a['max_score']), 1)) ?></td>
            <td><a href="<?= e(url('kuis_hasil', ['a' => $a['id']])) ?>">lihat</a></td></tr>
        <?php endforeach; ?></table>
        <?php endif; ?>
      </section>
    </div>
    <?php page($qz['title'], (string) ob_get_clean(), ['nav' => 'kelas']);
}

function page_kuis_mulai(): void
{
    $u = need_login();
    $qz = quiz_or_404((int) get('id'));
    $edit = can_edit_course((int) $qz['course_id']);
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') redirect(url('kuis', ['id' => $qz['id']]));
    $open = row('SELECT * FROM attempts WHERE quiz_id = ? AND user_id = ? AND submitted_at IS NULL', [$qz['id'], $u['id']]);
    if ($open && !expired($open)) redirect(url('kuis_kerjakan', ['a' => $open['id']]));
    if ($open) finish_attempt($open);
    $done = (int) val('SELECT COUNT(*) FROM attempts WHERE quiz_id = ? AND user_id = ? AND submitted_at IS NOT NULL', [$qz['id'], $u['id']]);
    if (!$edit && (quiz_state($qz) !== 'buka' || ($qz['max_attempts'] && $done >= $qz['max_attempts']))) { flash('Kuis tidak bisa dimulai.', 'err'); redirect(url('kuis', ['id' => $qz['id']])); }
    $qs = rows('SELECT id, options FROM questions WHERE quiz_id = ? ORDER BY sort, id', [$qz['id']]);
    if (!$qs) { flash('Kuis belum berisi soal.', 'err'); redirect(url('kuis', ['id' => $qz['id']])); }
    if ($qz['shuffle_q']) shuffle($qs);
    $layout = [];
    foreach ($qs as $x) {
        $o = range(0, count(json_decode($x['options'], true)) - 1);
        if ($qz['shuffle_o']) shuffle($o);
        $layout[] = ['q' => (int) $x['id'], 'o' => $o];
    }
    $deadline = null;
    if ($qz['time_limit']) $deadline = date('Y-m-d H:i:s', time() + 60 * (int) $qz['time_limit']);
    if ($qz['close_at'] && !$edit && (!$deadline || $deadline > $qz['close_at'])) $deadline = $qz['close_at'];
    q('INSERT INTO attempts (quiz_id, user_id, started_at, deadline, layout) VALUES (?, ?, ?, ?, ?)', [$qz['id'], $u['id'], now(), $deadline, json_encode($layout)]);
    redirect(url('kuis_kerjakan', ['a' => db()->lastInsertId()]));
}

function page_kuis_kerjakan(): void
{
    $u = need_login();
    $a = attempt_own((int) get('a'));
    if ((int) $a['user_id'] !== (int) $u['id']) redirect(url('kuis_hasil', ['a' => $a['id']]));
    if ($a['submitted_at']) redirect(url('kuis_hasil', ['a' => $a['id']]));
    if (expired($a)) { finish_attempt($a); flash('Waktu habis. Jawaban yang tersimpan sudah dinilai.', 'warn'); redirect(url('kuis_hasil', ['a' => $a['id']])); }
    $qz = quiz_or_404((int) $a['quiz_id']);
    $ans = json_decode((string) $a['answers'], true) ?: [];
    $items = [];
    foreach (json_decode($a['layout'], true) as $it) {
        $x = row('SELECT * FROM questions WHERE id = ?', [$it['q']]);
        if ($x) { $x['opts'] = json_decode($x['options'], true); $x['order'] = $it['o']; $items[] = $x; }
    }
    $remain = $a['deadline'] ? max(0, strtotime($a['deadline']) - time()) : null;
    ob_start(); ?>
    <form method="post" action="<?= e(url('kuis_kirim', ['a' => $a['id']])) ?>" id="quiz" class="quiz"
      data-save="<?= e(url('kuis_autosave', ['a' => $a['id']])) ?>" data-csrf="<?= e(csrf()) ?>" <?= $remain !== null ? 'data-remain="' . $remain . '"' : '' ?>>
      <?= csrf_field() ?>
      <div class="quizbar">
        <b><?= e($qz['title']) ?></b>
        <span class="prog"><span id="answered"><?= count($ans) ?></span>/<?= count($items) ?> terjawab</span>
        <span class="save" id="savestate"></span>
        <?php if ($remain !== null): ?><span class="timer" id="timer">--:--</span><?php endif; ?>
      </div>
      <ol class="qs">
      <?php foreach ($items as $i => $x): ?>
        <li class="q" id="q<?= $i + 1 ?>">
          <div class="qt"><?= rich($x['text']) ?></div>
          <?php foreach ($x['order'] as $k => $oi): if (!isset($x['opts'][$oi])) continue; ?>
            <label class="opt"><input type="radio" name="ans[<?= (int) $x['id'] ?>]" value="<?= (int) $oi ?>" <?= isset($ans[$x['id']]) && (int) $ans[$x['id']] === (int) $oi ? 'checked' : '' ?>>
              <span class="l"><?= chr(65 + $k) ?></span><span><?= e($x['opts'][$oi]) ?></span></label>
          <?php endforeach; ?>
        </li>
      <?php endforeach; ?>
      </ol>
      <div class="nav-dots"><?php foreach ($items as $i => $x): ?><a href="#q<?= $i + 1 ?>" data-q="<?= (int) $x['id'] ?>" class="<?= isset($ans[$x['id']]) ? 'on' : '' ?>"><?= $i + 1 ?></a><?php endforeach; ?></div>
      <button class="btn primary big" type="submit" data-confirm="Kirim jawaban sekarang? Setelah dikirim tidak bisa diubah.">Kirim jawaban ✔</button>
    </form>
    <?php page($qz['title'], (string) ob_get_clean(), ['nav' => 'kelas']);
}

function clean_answers(array $a, $raw): array
{
    $valid = [];
    foreach (json_decode($a['layout'], true) as $it) $valid[$it['q']] = $it['o'];
    $out = [];
    if (is_array($raw)) foreach ($raw as $qid => $oi) {
        $qid = (int) $qid; $oi = (int) $oi;
        if (isset($valid[$qid]) && in_array($oi, $valid[$qid], true)) $out[$qid] = $oi;
    }
    return $out;
}

function page_kuis_autosave(): void
{
    $u = need_login();
    $a = row('SELECT * FROM attempts WHERE id = ? AND user_id = ?', [(int) get('a'), $u['id']]);
    if (!$a || $a['submitted_at']) json_out(['ok' => false, 'done' => true]);
    if (expired($a)) { finish_attempt($a); json_out(['ok' => false, 'done' => true]); }
    $ans = clean_answers($a, $_POST['ans'] ?? []);
    q('UPDATE attempts SET answers = ? WHERE id = ?', [json_encode($ans, JSON_FORCE_OBJECT), $a['id']]);
    json_out(['ok' => true, 'n' => count($ans), 'remain' => $a['deadline'] ? max(0, strtotime($a['deadline']) - time()) : null]);
}

function page_kuis_kirim(): void
{
    $u = need_login();
    $a = row('SELECT * FROM attempts WHERE id = ? AND user_id = ?', [(int) get('a'), $u['id']]);
    if (!$a) deny();
    if (!$a['submitted_at'] && $_SERVER['REQUEST_METHOD'] === 'POST') {
        // jawaban yang dikirim setelah batas waktu (+30 detik toleransi) diabaikan; pakai simpanan otomatis
        if (!expired($a)) {
            q('UPDATE attempts SET answers = ? WHERE id = ?', [json_encode(clean_answers($a, $_POST['ans'] ?? []), JSON_FORCE_OBJECT), $a['id']]);
            $a = row('SELECT * FROM attempts WHERE id = ?', [$a['id']]);
        }
        finish_attempt($a);
        flash('Jawaban terkirim.');
    }
    redirect(url('kuis_hasil', ['a' => $a['id']]));
}

function page_kuis_hasil(): void
{
    $u = need_login();
    $a = attempt_own((int) get('a'));
    if (!$a['submitted_at']) {
        if (expired($a)) $a = finish_attempt($a);
        elseif ((int) $a['user_id'] === (int) $u['id']) redirect(url('kuis_kerjakan', ['a' => $a['id']]));
    }
    $qz = quiz_or_404((int) $a['quiz_id'], false);
    $who = row('SELECT name FROM users WHERE id = ?', [$a['user_id']]);
    $pct = $a['max_score'] > 0 ? round(100 * $a['score'] / $a['max_score'], 1) : 0;
    $rev = review_allowed($qz) && $a['submitted_at'];
    $ans = json_decode((string) $a['answers'], true) ?: [];
    ob_start(); ?>
    <p class="crumb"><a href="<?= e(url('kuis', ['id' => $qz['id']])) ?>">← <?= e($qz['title']) ?></a></p>
    <section class="card result">
      <div class="bigscore <?= $pct >= 70 ? 'ok' : 'low' ?>"><?= e($pct) ?><small>dari 100</small></div>
      <div>
        <h1><?= e($qz['title']) ?></h1>
        <p><?= e($who['name'] ?? '') ?> · benar <?= e(rtrim(rtrim(number_format((float) $a['score'], 1, '.', ''), '0'), '.')) ?> dari <?= e(rtrim(rtrim(number_format((float) $a['max_score'], 1, '.', ''), '0'), '.')) ?> poin</p>
        <p class="muted small">Mulai <?= e(fmt_dt($a['started_at'])) ?> · selesai <?= e(fmt_dt($a['submitted_at'])) ?><?= $a['late'] ? ' · <b>lewat batas waktu</b>' : '' ?></p>
        <?php if (!$rev): ?><p class="muted">Pembahasan <?= $qz['review'] === 'close' ? 'tampil setelah kuis ditutup' : 'tidak ditampilkan untuk kuis ini' ?>.</p><?php endif; ?>
      </div>
    </section>
    <?php if ($rev): ?>
    <ol class="qs review">
    <?php foreach (json_decode($a['layout'], true) as $it):
        $x = row('SELECT * FROM questions WHERE id = ?', [$it['q']]); if (!$x) continue;
        $opts = json_decode($x['options'], true); $pick = $ans[$x['id']] ?? null; $ok = $pick !== null && (int) $pick === (int) $x['answer']; ?>
      <li class="q <?= $ok ? 'right' : 'wrong' ?>">
        <div class="qt"><?= rich($x['text']) ?> <span class="mark"><?= $ok ? '✔' : ($pick === null ? '— tidak dijawab' : '✘') ?></span></div>
        <?php foreach ($it['o'] as $k => $oi): if (!isset($opts[$oi])) continue; ?>
          <div class="opt <?= (int) $oi === (int) $x['answer'] ? 'key' : '' ?> <?= $pick !== null && (int) $pick === (int) $oi ? 'picked' : '' ?>"><span class="l"><?= chr(65 + $k) ?></span><span><?= e($opts[$oi]) ?></span></div>
        <?php endforeach; ?>
        <?php if ($x['explanation']): ?><div class="expl">💡 <?= rich($x['explanation']) ?></div><?php endif; ?>
      </li>
    <?php endforeach; ?>
    </ol>
    <?php endif; ?>
    <?php page('Hasil · ' . $qz['title'], (string) ob_get_clean(), ['nav' => 'kelas']);
}
