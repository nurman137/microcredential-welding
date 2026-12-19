<?php
function page_nilai(): void
{
    $u = need_login();
    $quizzes = rows('SELECT q.*, c.title AS course, c.code FROM quizzes q JOIN courses c ON c.id = q.course_id WHERE q.published = 1 ORDER BY c.sort, q.id');
    if (!is_staff()) {
        ob_start(); ?>
        <h1>Nilai saya</h1>
        <section class="card">
        <table class="tbl"><tr><th>Kelas</th><th>Kuis</th><th>Percobaan</th><th>Nilai</th></tr>
        <?php foreach ($quizzes as $qz): $g = quiz_grade($qz, (int) $u['id']); $n = (int) val('SELECT COUNT(*) FROM attempts WHERE quiz_id = ? AND user_id = ? AND submitted_at IS NOT NULL', [$qz['id'], $u['id']]); ?>
          <tr><td><?= e($qz['course']) ?></td><td><a href="<?= e(url('kuis', ['id' => $qz['id']])) ?>"><?= e($qz['title']) ?></a></td><td><?= $n ?></td>
            <td><?= $g === null ? '<span class="muted">' . (quiz_state($qz) === 'tutup' ? 'tidak dikerjakan' : 'belum') . '</span>' : '<b class="' . ($g >= 70 ? 'good' : 'bad') . '">' . e($g) . '</b>' ?></td></tr>
        <?php endforeach; ?>
        <?php if (!$quizzes): ?><tr><td colspan="4" class="empty">Belum ada kuis.</td></tr><?php endif; ?>
        </table></section>
        <?php page('Nilai saya', (string) ob_get_clean(), ['nav' => 'nilai']);
        return;
    }
    // pengajar: hanya kelas yang diajar; admin: semua (bisa difilter)
    $cf = (int) get('kelas');
    if (!is_admin()) {
        $ids = array_map('intval', array_column(rows('SELECT course_id FROM course_teachers WHERE user_id = ?', [$u['id']]), 'course_id'));
        $quizzes = array_values(array_filter($quizzes, function ($q) use ($ids) { return in_array((int) $q['course_id'], $ids, true); }));
    }
    $courses = [];
    foreach ($quizzes as $q) $courses[$q['course_id']] = $q['course'];
    if ($cf) $quizzes = array_values(array_filter($quizzes, function ($q) use ($cf) { return (int) $q['course_id'] === $cf; }));
    $people = rows("SELECT id, name, username FROM users WHERE role = 'peserta' AND active = 1 ORDER BY name");
    $grid = [];
    foreach ($people as $p) foreach ($quizzes as $q) $grid[$p['id']][$q['id']] = quiz_grade($q, (int) $p['id']);
    if (get('csv')) {
        header('Content-Type: text/csv; charset=utf-8');
        header('Content-Disposition: attachment; filename="rekap-nilai-' . date('Ymd') . '.csv"');
        $f = fopen('php://output', 'w');
        fwrite($f, "\xEF\xBB\xBF");
        fputcsv($f, array_merge(['Nama', 'Username'], array_map(function ($q) { return $q['code'] . ' · ' . $q['title']; }, $quizzes), ['Rata-rata']), ';');
        foreach ($people as $p) {
            $v = array_values($grid[$p['id']]);
            $got = array_filter($v, function ($x) { return $x !== null; });
            fputcsv($f, array_merge([$p['name'], $p['username']], array_map(function ($x) { return $x === null ? '' : str_replace('.', ',', (string) $x); }, $v), [$got ? str_replace('.', ',', (string) round(array_sum($got) / count($v), 1)) : '']), ';');
        }
        exit;
    }
    ob_start(); ?>
    <div class="head"><h1>Rekap nilai</h1>
      <form method="get" class="inline"><input type="hidden" name="p" value="nilai">
        <select name="kelas" onchange="this.form.submit()"><option value="0">Semua kelas</option>
        <?php foreach ($courses as $id => $t): ?><option value="<?= $id ?>" <?= $cf === (int) $id ? 'selected' : '' ?>><?= e($t) ?></option><?php endforeach; ?></select></form>
      <span class="sp"></span><a class="btn" href="<?= e(url('nilai', ['kelas' => $cf, 'csv' => 1])) ?>">⬇ CSV (Excel)</a></div>
    <p class="muted small">Hanya kuis yang sudah terbit. Kosong = belum mengerjakan. Rata-rata menghitung kuis yang belum dikerjakan sebagai 0.</p>
    <section class="card scroll">
    <?php if (!$quizzes): ?><p class="empty">Belum ada kuis terbit.</p><?php else: ?>
      <table class="tbl grid">
        <tr><th>Peserta</th><?php foreach ($quizzes as $q): ?><th title="<?= e($q['course']) ?>"><a href="<?= e(url('kuis_rekap', ['id' => $q['id']])) ?>"><?= e($q['code']) ?><br><small><?= e(mb_strimwidth($q['title'], 0, 28, '…')) ?></small></a></th><?php endforeach; ?><th>Rata-rata</th></tr>
        <?php foreach ($people as $p): $v = $grid[$p['id']]; $got = array_filter($v, function ($x) { return $x !== null; }); ?>
        <tr><td><?= e($p['name']) ?></td>
          <?php foreach ($v as $x): ?><td class="<?= $x === null ? 'nil' : ($x >= 70 ? 'good' : 'bad') ?>"><?= $x === null ? '·' : e($x) ?></td><?php endforeach; ?>
          <td><b><?= $got ? e(round(array_sum($got) / count($v), 1)) : '–' ?></b></td></tr>
        <?php endforeach; ?>
        <?php if (!$people): ?><tr><td colspan="<?= count($quizzes) + 2 ?>" class="empty">Belum ada akun peserta aktif.</td></tr><?php endif; ?>
      </table>
    <?php endif; ?>
    </section>
    <?php page('Rekap nilai', (string) ob_get_clean(), ['nav' => 'nilai']);
}
