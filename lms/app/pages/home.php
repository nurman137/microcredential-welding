<?php
function page_home(): void
{
    $u = need_login();
    $today = date('Y-m-d');
    $news = rows('SELECT a.*, c.title AS course, c.id AS cid, u.name AS author FROM announcements a LEFT JOIN courses c ON c.id = a.course_id LEFT JOIN users u ON u.id = a.user_id ORDER BY a.pinned DESC, a.id DESC LIMIT 6');
    $next = rows('SELECT s.*, c.title AS course, c.code FROM sessions s JOIN courses c ON c.id = s.course_id WHERE s.date >= ? ORDER BY s.date, s.start LIMIT 8', [$today]);
    $quizzes = rows('SELECT q.*, c.title AS course FROM quizzes q JOIN courses c ON c.id = q.course_id WHERE q.published = 1 ORDER BY (q.close_at IS NULL), q.close_at, q.id DESC');
    $open = [];
    foreach ($quizzes as $qz) {
        if (quiz_state($qz) === 'tutup') continue;
        $qz['done'] = (int) val('SELECT COUNT(*) FROM attempts WHERE quiz_id = ? AND user_id = ? AND submitted_at IS NOT NULL', [$qz['id'], $u['id']]);
        $qz['grade'] = quiz_grade($qz, (int) $u['id']);
        $open[] = $qz;
    }
    $mine = is_staff() ? rows('SELECT c.* FROM courses c JOIN course_teachers t ON t.course_id = c.id WHERE t.user_id = ? ORDER BY c.sort', [$u['id']]) : [];
    $nPeserta = (int) val("SELECT COUNT(*) FROM users WHERE role='peserta' AND active=1");
    ob_start(); ?>
    <div class="hello">
      <h1>Halo, <?= e(explode(' ', $u['name'])[0]) ?> 👋</h1>
      <p class="muted"><?= e(tgl($today)) ?></p>
    </div>
    <div class="grid2">
      <section class="card">
        <h2>🗓️ Sesi berikutnya</h2>
        <?php if (!$next): ?><p class="empty">Tidak ada sesi terjadwal lagi.</p><?php endif; ?>
        <ul class="sess">
        <?php $last = ''; foreach ($next as $s): ?>
          <?php if ($s['date'] !== $last): $last = $s['date']; ?><li class="day"><?= $s['date'] === $today ? 'Hari ini · ' : '' ?><?= e(tgl($s['date'])) ?></li><?php endif; ?>
          <li class="k-<?= e($s['kind']) ?>"><span class="t"><?= e($s['start']) ?>–<?= e($s['end']) ?></span>
            <a href="<?= e(url('kelas_lihat', ['id' => $s['course_id']])) ?>"><?= e($s['course']) ?></a>
            <small><?= e($s['title']) ?><?= $s['room'] ? ' · ' . e($s['room']) : '' ?></small></li>
        <?php endforeach; ?>
        </ul>
        <a class="more" href="<?= e(url('jadwal')) ?>">Jadwal lengkap →</a>
      </section>
      <section class="card">
        <h2>📝 Kuis terbuka</h2>
        <?php if (!$open): ?><p class="empty">Belum ada kuis yang dibuka.</p><?php endif; ?>
        <ul class="list">
        <?php foreach ($open as $qz): ?>
          <li><a href="<?= e(url('kuis', ['id' => $qz['id']])) ?>"><?= e($qz['title']) ?></a> <?= quiz_badge($qz) ?>
            <small><?= e($qz['course']) ?><?= $qz['close_at'] ? ' · tutup ' . e(fmt_dt($qz['close_at'])) : '' ?></small>
            <?php if (!is_staff()): ?><span class="pill <?= $qz['done'] ? 'ok' : 'todo' ?>"><?= $qz['done'] ? 'Nilai ' . e($qz['grade']) : 'Belum dikerjakan' ?></span><?php endif; ?>
          </li>
        <?php endforeach; ?>
        </ul>
      </section>
    </div>
    <?php if ($mine || is_admin()): ?>
    <section class="card">
      <h2>👩‍🏫 Untuk pengajar</h2>
      <p class="muted"><?= $nPeserta ?> peserta aktif.<?= is_admin() && !$nPeserta ? ' <a href="' . e(url('admin')) . '">Buat akun peserta →</a>' : '' ?></p>
      <?php if ($mine): ?><div class="chips"><?php foreach ($mine as $c): ?><a class="chip" href="<?= e(url('kelas_lihat', ['id' => $c['id']])) ?>"><?= e($c['title']) ?></a><?php endforeach; ?></div><?php endif; ?>
    </section>
    <?php endif; ?>
    <section class="card">
      <h2>📣 Pengumuman</h2>
      <?php if (!$news): ?><p class="empty">Belum ada pengumuman.</p><?php endif; ?>
      <?php foreach ($news as $a): ?>
        <article class="news<?= $a['pinned'] ? ' pin' : '' ?>">
          <h3><?= $a['pinned'] ? '📌 ' : '' ?><?= e($a['title']) ?></h3>
          <div class="meta"><?= e($a['author'] ?? '') ?> · <?= e(fmt_dt($a['created_at'])) ?><?php if ($a['course']): ?> · <a href="<?= e(url('kelas_lihat', ['id' => $a['cid']])) ?>"><?= e($a['course']) ?></a><?php endif; ?></div>
          <div class="body"><?= rich($a['body']) ?></div>
        </article>
      <?php endforeach; ?>
      <?php if (is_admin()): ?>
      <details class="add"><summary>+ Pengumuman umum</summary>
        <form method="post" action="<?= e(url('umum_simpan')) ?>" class="form">
          <?= csrf_field() ?>
          <input name="title" placeholder="Judul" required>
          <textarea name="body" rows="3" placeholder="Isi (link otomatis bisa diklik, **tebal**)"></textarea>
          <label class="chk"><input type="checkbox" name="pinned" value="1"> Sematkan di atas</label>
          <button class="btn primary">Terbitkan</button>
        </form>
      </details>
      <?php endif; ?>
    </section>
    <?php page('Beranda', (string) ob_get_clean(), ['nav' => 'home']);
}

function page_jadwal(): void
{
    need_login();
    $cf = (int) get('kelas', '0');
    $rows = rows('SELECT s.*, c.title AS course, c.code FROM sessions s JOIN courses c ON c.id = s.course_id' . ($cf ? ' WHERE c.id = ' . $cf : '') . ' ORDER BY s.date, s.start');
    $teach = [];
    foreach (rows('SELECT t.course_id, u.code, u.name FROM course_teachers t JOIN users u ON u.id = t.user_id') as $t) $teach[$t['course_id']][] = $t['code'] ?: $t['name'];
    $courses = rows('SELECT id, title FROM courses ORDER BY sort');
    $today = date('Y-m-d');
    $weeks = [];
    foreach ($rows as $s) { $wk = date('Y-m-d', strtotime($s['date'] . ' -' . ((int) date('N', strtotime($s['date'])) - 1) . ' days')); $weeks[$wk][$s['date']][] = $s; }
    $jp = array_sum(array_column($rows, 'jp'));
    ob_start(); ?>
    <div class="head">
      <h1>Jadwal</h1>
      <form method="get" class="inline"><input type="hidden" name="p" value="jadwal">
        <select name="kelas" onchange="this.form.submit()"><option value="0">Semua kelas</option>
        <?php foreach ($courses as $c): ?><option value="<?= $c['id'] ?>" <?= $cf === (int) $c['id'] ? 'selected' : '' ?>><?= e($c['title']) ?></option><?php endforeach; ?></select>
      </form>
      <?php if (is_admin()): ?><a class="btn" href="<?= e(url('admin_sesi')) ?>">Ubah jadwal</a><?php endif; ?>
    </div>
    <p class="muted"><?= count($rows) ?> sesi · <?= $jp ?> JP · <span class="lg k-teori">teori</span> <span class="lg k-praktik">praktik</span> <span class="lg k-asesmen">asesmen</span></p>
    <?php $wn = 0; foreach ($weeks as $wk => $days): $wn++; $isNow = $today >= $wk && $today <= date('Y-m-d', strtotime($wk . ' +6 days')); ?>
      <section class="card week<?= $isNow ? ' now' : '' ?>" <?= $isNow ? 'id="minggu-ini"' : '' ?>>
        <h2>Minggu <?= $wn ?> <small><?= e(tgl($wk, false)) ?><?= $isNow ? ' · minggu ini' : '' ?></small></h2>
        <?php foreach ($days as $d => $ss): ?>
          <div class="dayrow<?= $d === $today ? ' today' : '' ?>"><div class="d"><?= e(HARI[(int) date('w', strtotime($d))]) ?><b><?= (int) date('j', strtotime($d)) ?></b><?= e(BULAN[(int) date('n', strtotime($d))]) ?></div>
            <ul class="sess">
            <?php foreach ($ss as $s): ?>
              <li class="k-<?= e($s['kind']) ?>"><span class="t"><?= e($s['start']) ?>–<?= e($s['end']) ?></span>
                <a href="<?= e(url('kelas_lihat', ['id' => $s['course_id']])) ?>"><?= e($s['course']) ?></a>
                <small><?= e($s['title']) ?><?= $s['room'] ? ' · ' . e($s['room']) : '' ?><?= !empty($teach[$s['course_id']]) ? ' · ' . e(implode(', ', $teach[$s['course_id']])) : '' ?><?= $s['jp'] ? ' · ' . (int) $s['jp'] . ' JP' : '' ?></small>
                <?php if ($s['note']): ?><em class="note"><?= e($s['note']) ?></em><?php endif; ?></li>
            <?php endforeach; ?>
            </ul></div>
        <?php endforeach; ?>
      </section>
    <?php endforeach; ?>
    <?php page('Jadwal', (string) ob_get_clean(), ['nav' => 'jadwal']);
}
