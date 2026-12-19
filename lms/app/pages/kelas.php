<?php
function course_or_404(int $id): array
{
    $c = row('SELECT * FROM courses WHERE id = ?', [$id]);
    if (!$c) { http_response_code(404); page('Tidak ditemukan', '<div class="empty">Kelas tidak ditemukan.</div>'); exit; }
    return $c;
}

function page_kelas(): void
{
    $u = need_login();
    $cs = rows('SELECT c.*, (SELECT COUNT(*) FROM materials m WHERE m.course_id = c.id AND m.visible = 1) AS nm,
        (SELECT COUNT(*) FROM quizzes q WHERE q.course_id = c.id AND q.published = 1) AS nq,
        (SELECT COUNT(*) FROM sessions s WHERE s.course_id = c.id) AS ns,
        (SELECT MIN(date) FROM sessions s WHERE s.course_id = c.id) AS d1,
        (SELECT MAX(date) FROM sessions s WHERE s.course_id = c.id) AS d2
        FROM courses c ORDER BY c.sort, c.title');
    $teach = [];
    foreach (rows('SELECT t.course_id, u.id, u.name FROM course_teachers t JOIN users u ON u.id = t.user_id') as $t) $teach[$t['course_id']][] = $t;
    ob_start(); ?>
    <h1>Kelas</h1>
    <div class="cards">
    <?php foreach ($cs as $c): $mine = in_array($u['id'], array_column($teach[$c['id']] ?? [], 'id')); ?>
      <a class="ccard<?= $mine ? ' mine' : '' ?>" href="<?= e(url('kelas_lihat', ['id' => $c['id']])) ?>">
        <span class="code"><?= e($c['code']) ?></span>
        <h3><?= e($c['title']) ?></h3>
        <small><?= e(implode(', ', array_column($teach[$c['id']] ?? [], 'name'))) ?: '&nbsp;' ?></small>
        <span class="stats"><?= (int) $c['ns'] ?> sesi · <?= (int) $c['nm'] ?> materi · <?= (int) $c['nq'] ?> kuis</span>
        <?php if ($c['d1']): ?><span class="dates"><?= e(tgl($c['d1'], false)) ?><?= $c['d2'] !== $c['d1'] ? ' – ' . e(tgl($c['d2'], false)) : '' ?></span><?php endif; ?>
        <?php if ($mine): ?><span class="tag t-buka">Kelas saya</span><?php endif; ?>
      </a>
    <?php endforeach; ?>
    </div>
    <?php page('Kelas', (string) ob_get_clean(), ['nav' => 'kelas']);
}

function page_kelas_lihat(): void
{
    $u = need_login();
    $c = course_or_404((int) get('id'));
    $edit = can_edit_course((int) $c['id']);
    $teachers = rows('SELECT u.name, u.code FROM course_teachers t JOIN users u ON u.id = t.user_id WHERE t.course_id = ? ORDER BY u.name', [$c['id']]);
    $mats = rows('SELECT * FROM materials WHERE course_id = ?' . ($edit ? '' : ' AND visible = 1') . ' ORDER BY sort, id', [$c['id']]);
    $quizzes = rows('SELECT q.*, (SELECT COUNT(*) FROM questions x WHERE x.quiz_id = q.id) AS nq FROM quizzes q WHERE course_id = ?' . ($edit ? '' : ' AND published = 1') . ' ORDER BY id', [$c['id']]);
    $news = rows('SELECT a.*, u.name AS author FROM announcements a LEFT JOIN users u ON u.id = a.user_id WHERE course_id = ? ORDER BY pinned DESC, id DESC', [$c['id']]);
    $sess = rows('SELECT * FROM sessions WHERE course_id = ? ORDER BY date, start', [$c['id']]);
    $editM = $edit && get('em') ? row('SELECT * FROM materials WHERE id = ? AND course_id = ?', [(int) get('em'), $c['id']]) : null;
    $icons = ['link' => '🔗', 'file' => '📄', 'matalas' => '🎮', 'teks' => '📝'];
    $today = date('Y-m-d');
    ob_start(); ?>
    <div class="head">
      <div><span class="code"><?= e($c['code']) ?></span><h1><?= e($c['title']) ?></h1>
      <p class="muted">Pengajar: <?= e(implode(', ', array_map(function ($t) { return $t['name']; }, $teachers)) ?: '-') ?></p></div>
    </div>
    <?php if ($c['description'] || $edit): ?>
      <section class="card desc"><?= rich($c['description']) ?: '<span class="muted">Belum ada deskripsi kelas.</span>' ?>
      <?php if ($edit): ?><details class="add"><summary>✎ Ubah deskripsi</summary>
        <form method="post" action="<?= e(url('kelas_info', ['id' => $c['id']])) ?>" class="form"><?= csrf_field() ?>
          <textarea name="description" rows="4" placeholder="Tujuan, aturan kelas, link grup WA, dll."><?= e($c['description']) ?></textarea>
          <button class="btn primary">Simpan</button></form></details><?php endif; ?>
      </section>
    <?php endif; ?>

    <div class="grid2 wide-left">
    <div>
      <section class="card" id="materi">
        <h2>📚 Materi</h2>
        <?php if (!$mats): ?><p class="empty">Belum ada materi.</p><?php endif; ?>
        <ul class="mats">
        <?php foreach ($mats as $m): $href = $m['kind'] === 'teks' ? '' : material_href($m); ?>
          <li class="<?= $m['visible'] ? '' : 'hidden' ?>">
            <span class="ico"><?= $icons[$m['kind']] ?? '•' ?></span>
            <div>
              <?php if ($href): ?><a href="<?= e($href) ?>" <?= $m['kind'] === 'file' ? '' : 'target="_blank" rel="noopener"' ?>><?= e($m['title']) ?></a>
              <?php else: ?><b><?= e($m['title']) ?></b><?php endif; ?>
              <?php if ($m['kind'] === 'file'): ?><small><?= e($m['file_name']) ?> · <?= e(size_h((int) $m['file_size'])) ?></small><?php endif; ?>
              <?php if ($m['kind'] === 'matalas' && !setting('matalas_url')): ?><small class="warn">Alamat MataLas belum diatur admin.</small><?php endif; ?>
              <?php if ($m['note']): ?><div class="note"><?= rich($m['note']) ?></div><?php endif; ?>
              <?php if (!$m['visible']): ?><span class="tag t-draf">Tersembunyi</span><?php endif; ?>
            </div>
            <?php if ($edit): ?><span class="acts">
              <a href="<?= e(url('kelas_lihat', ['id' => $c['id'], 'em' => $m['id']])) ?>#form-materi" title="Ubah">✎</a>
              <form method="post" action="<?= e(url('materi_hapus', ['id' => $m['id']])) ?>" onsubmit="return confirm('Hapus materi ini?')"><?= csrf_field() ?><button class="x" title="Hapus">🗑</button></form>
            </span><?php endif; ?>
          </li>
        <?php endforeach; ?>
        </ul>
        <?php if ($edit): $m = $editM ?: ['id' => 0, 'title' => '', 'kind' => 'link', 'url' => '', 'note' => '', 'visible' => 1, 'sort' => count($mats) + 1]; ?>
        <details class="add" id="form-materi" <?= $editM ? 'open' : '' ?>><summary><?= $editM ? '✎ Ubah materi' : '+ Tambah materi' ?></summary>
          <form method="post" action="<?= e(url('materi_simpan', ['cid' => $c['id'], 'id' => $m['id']])) ?>" enctype="multipart/form-data" class="form" data-kind-form>
            <?= csrf_field() ?>
            <label>Judul <input name="title" required value="<?= e($m['title']) ?>"></label>
            <div class="seg">
              <?php foreach (['link' => '🔗 Link (Google Drive, YouTube, dll.)', 'file' => '📄 Unggah file kecil', 'matalas' => '🎮 Halaman MataLas', 'teks' => '📝 Catatan saja'] as $k => $lab): ?>
                <label><input type="radio" name="kind" value="<?= $k ?>" <?= $m['kind'] === $k ? 'checked' : '' ?>> <?= $lab ?></label>
              <?php endforeach; ?>
            </div>
            <label data-kind="link">URL <input name="url" type="url" placeholder="https://drive.google.com/…" value="<?= $m['kind'] === 'link' ? e($m['url']) : '' ?>"><small>File besar (video, PDF tebal): unggah ke Google Drive → Bagikan → "Siapa saja yang memiliki link" → tempel di sini.</small></label>
            <label data-kind="file">File <input type="file" name="file"><small>Maks <?= (int) $GLOBALS['CFG']['max_upload_mb'] ?> MB · <?= e(implode(', ', $GLOBALS['CFG']['upload_ext'])) ?><?= $editM && $m['kind'] === 'file' ? ' · kosongkan bila tidak diganti' : '' ?></small></label>
            <label data-kind="matalas">Halaman MataLas
              <select name="page"><?php foreach (['index.html' => 'Beranda', 'misi-1.html' => 'Misi 1', 'misi-2.html' => 'Misi 2', 'misi-3.html' => 'Misi 3', 'misi-4.html' => 'Misi 4', 'misi-5.html' => 'Misi 5', 'arena.html' => 'Arena Latihan', 'stasiun.html' => 'Stasiun TWI', 'klasemen.html' => 'Klasemen'] as $pg => $lab): ?>
                <option value="<?= $pg ?>" <?= ($m['url'] ?? '') === 'matalas:' . $pg ? 'selected' : '' ?>><?= $lab ?></option><?php endforeach; ?></select></label>
            <label>Keterangan <textarea name="note" rows="2" placeholder="Opsional: apa yang perlu dibaca/dikerjakan"><?= e($m['note']) ?></textarea></label>
            <div class="row2">
              <label>Urutan <input type="number" name="sort" value="<?= (int) $m['sort'] ?>"></label>
              <label class="chk"><input type="checkbox" name="visible" value="1" <?= $m['visible'] ? 'checked' : '' ?>> Tampil untuk peserta</label>
            </div>
            <button class="btn primary">Simpan materi</button>
            <?php if ($editM): ?><a class="btn" href="<?= e(url('kelas_lihat', ['id' => $c['id']])) ?>">Batal</a><?php endif; ?>
          </form>
        </details>
        <?php endif; ?>
      </section>

      <section class="card" id="kuis">
        <h2>📝 Kuis</h2>
        <?php if (!$quizzes): ?><p class="empty">Belum ada kuis.</p><?php endif; ?>
        <ul class="list">
        <?php foreach ($quizzes as $qz): $g = quiz_grade($qz, (int) $u['id']); ?>
          <li><a href="<?= e(url('kuis', ['id' => $qz['id']])) ?>"><?= e($qz['title']) ?></a> <?= quiz_badge($qz) ?>
            <small><?= (int) $qz['nq'] ?> soal<?= $qz['time_limit'] ? ' · ' . (int) $qz['time_limit'] . ' menit' : '' ?><?= $qz['close_at'] ? ' · tutup ' . e(fmt_dt($qz['close_at'])) : '' ?></small>
            <?php if (!$edit && $g !== null): ?><span class="pill ok">Nilai <?= e($g) ?></span><?php endif; ?>
            <?php if ($edit): ?><span class="acts"><a href="<?= e(url('kuis_edit', ['id' => $qz['id']])) ?>">Atur</a> · <a href="<?= e(url('kuis_rekap', ['id' => $qz['id']])) ?>">Hasil</a></span><?php endif; ?>
          </li>
        <?php endforeach; ?>
        </ul>
        <?php if ($edit): ?><a class="btn" href="<?= e(url('kuis_baru', ['cid' => $c['id']])) ?>">+ Buat kuis</a><?php endif; ?>
      </section>
    </div>
    <div>
      <section class="card" id="pengumuman">
        <h2>📣 Pengumuman kelas</h2>
        <?php if (!$news): ?><p class="empty">Belum ada.</p><?php endif; ?>
        <?php foreach ($news as $a): ?>
          <article class="news<?= $a['pinned'] ? ' pin' : '' ?>">
            <h3><?= $a['pinned'] ? '📌 ' : '' ?><?= e($a['title']) ?></h3>
            <div class="meta"><?= e($a['author'] ?? '') ?> · <?= e(fmt_dt($a['created_at'])) ?>
            <?php if ($edit): ?><form method="post" class="inl" action="<?= e(url('umum_hapus', ['id' => $a['id']])) ?>" onsubmit="return confirm('Hapus pengumuman?')"><?= csrf_field() ?><button class="x">hapus</button></form><?php endif; ?></div>
            <div class="body"><?= rich($a['body']) ?></div>
          </article>
        <?php endforeach; ?>
        <?php if ($edit): ?>
        <details class="add"><summary>+ Pengumuman</summary>
          <form method="post" action="<?= e(url('umum_simpan', ['cid' => $c['id']])) ?>" class="form"><?= csrf_field() ?>
            <input name="title" placeholder="Judul" required>
            <textarea name="body" rows="3" placeholder="Isi"></textarea>
            <label class="chk"><input type="checkbox" name="pinned" value="1"> Sematkan</label>
            <button class="btn primary">Terbitkan</button></form></details>
        <?php endif; ?>
      </section>
      <section class="card" id="sesi">
        <h2>🗓️ Sesi (<?= count($sess) ?>)</h2>
        <ul class="sess">
        <?php foreach ($sess as $s): ?>
          <li class="k-<?= e($s['kind']) ?><?= $s['date'] < $today ? ' past' : '' ?>"><span class="t"><?= e(tgl($s['date'], false)) ?></span>
            <?= e($s['start']) ?>–<?= e($s['end']) ?> <small><?= e($s['title']) ?><?= $s['room'] ? ' · ' . e($s['room']) : '' ?></small></li>
        <?php endforeach; ?>
        </ul>
      </section>
    </div>
    </div>
    <?php page($c['title'], (string) ob_get_clean(), ['nav' => 'kelas']);
}

function page_kelas_info(): void
{
    need_staff();
    $c = course_or_404((int) get('id'));
    if (!can_edit_course((int) $c['id'])) deny();
    q('UPDATE courses SET description = ? WHERE id = ?', [post('description'), $c['id']]);
    flash('Deskripsi disimpan.');
    redirect(url('kelas_lihat', ['id' => $c['id']]));
}

function page_materi_simpan(): void
{
    global $CFG;
    $u = need_staff();
    $c = course_or_404((int) get('cid'));
    if (!can_edit_course((int) $c['id']) || $_SERVER['REQUEST_METHOD'] !== 'POST') deny();
    $id = (int) get('id');
    $old = $id ? row('SELECT * FROM materials WHERE id = ? AND course_id = ?', [$id, $c['id']]) : null;
    $kind = in_array(post('kind'), ['link', 'file', 'matalas', 'teks'], true) ? post('kind') : 'link';
    $back = url('kelas_lihat', ['id' => $c['id']]);
    $d = ['title' => post('title'), 'kind' => $kind, 'url' => null, 'file_path' => $old['file_path'] ?? null, 'file_name' => $old['file_name'] ?? null, 'file_size' => $old['file_size'] ?? null,
        'note' => post('note'), 'visible' => post('visible') ? 1 : 0, 'sort' => (int) post('sort')];
    if ($d['title'] === '') { flash('Judul wajib diisi.', 'err'); redirect($back); }
    if ($kind === 'link') {
        if (!preg_match('~^https?://~i', post('url'))) { flash('URL harus diawali http:// atau https://', 'err'); redirect($back); }
        $d['url'] = post('url');
    } elseif ($kind === 'matalas') {
        $d['url'] = 'matalas:' . (preg_match('/^[a-z0-9-]+\.html$/', post('page')) ? post('page') : 'index.html');
    } elseif ($kind === 'file') {
        $f = $_FILES['file'] ?? null;
        if ($f && $f['error'] !== UPLOAD_ERR_NO_FILE) {
            if ($f['error'] !== UPLOAD_ERR_OK) { flash('Unggah gagal (kode ' . $f['error'] . '). File mungkin terlalu besar; pakai link Google Drive.', 'err'); redirect($back); }
            $ext = strtolower(pathinfo($f['name'], PATHINFO_EXTENSION));
            if (!in_array($ext, $CFG['upload_ext'], true)) { flash('Jenis file .' . $ext . ' tidak diizinkan.', 'err'); redirect($back); }
            if ($f['size'] > $CFG['max_upload_mb'] * 1048576) { flash('File lebih dari ' . $CFG['max_upload_mb'] . ' MB. Pakai link Google Drive.', 'err'); redirect($back); }
            $dir = $CFG['data_dir'] . '/files';
            if (!is_dir($dir)) mkdir($dir, 0775, true);
            $store = date('Ym') . '-' . bin2hex(random_bytes(8)) . '.' . $ext;
            if (!move_uploaded_file($f['tmp_name'], $dir . '/' . $store)) { flash('File tidak bisa disimpan di server.', 'err'); redirect($back); }
            if ($old && $old['file_path']) @unlink($dir . '/' . $old['file_path']);
            $d['file_path'] = $store; $d['file_name'] = mb_substr(basename($f['name']), 0, 120); $d['file_size'] = (int) $f['size'];
        } elseif (!$d['file_path']) { flash('Pilih file untuk diunggah.', 'err'); redirect($back); }
    }
    if ($kind !== 'file' && $old && $old['file_path']) { @unlink($CFG['data_dir'] . '/files/' . $old['file_path']); $d['file_path'] = $d['file_name'] = $d['file_size'] = null; }
    if ($old) {
        q('UPDATE materials SET title=?, kind=?, url=?, file_path=?, file_name=?, file_size=?, note=?, visible=?, sort=? WHERE id = ?', array_merge(array_values($d), [$old['id']]));
    } else {
        q('INSERT INTO materials (title, kind, url, file_path, file_name, file_size, note, visible, sort, course_id, user_id, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)', array_merge(array_values($d), [$c['id'], $u['id'], now()]));
    }
    flash('Materi disimpan.');
    redirect($back . '#materi');
}

function page_materi_hapus(): void
{
    global $CFG;
    need_staff();
    $m = row('SELECT * FROM materials WHERE id = ?', [(int) get('id')]);
    if (!$m || !can_edit_course((int) $m['course_id']) || $_SERVER['REQUEST_METHOD'] !== 'POST') deny();
    if ($m['file_path']) @unlink($CFG['data_dir'] . '/files/' . $m['file_path']);
    q('DELETE FROM materials WHERE id = ?', [$m['id']]);
    flash('Materi dihapus.');
    redirect(url('kelas_lihat', ['id' => $m['course_id']]) . '#materi');
}

function page_file(): void
{
    global $CFG;
    need_login();
    $m = row("SELECT * FROM materials WHERE id = ? AND kind = 'file'", [(int) get('id')]);
    if (!$m || (!$m['visible'] && !can_edit_course((int) $m['course_id']))) { http_response_code(404); exit('File tidak ditemukan.'); }
    $path = $CFG['data_dir'] . '/files/' . basename((string) $m['file_path']);
    if (!is_file($path)) { http_response_code(404); exit('File hilang dari server.'); }
    $ext = strtolower(pathinfo($path, PATHINFO_EXTENSION));
    $inline = ['pdf' => 'application/pdf', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp', 'txt' => 'text/plain; charset=utf-8'];
    $name = str_replace(['"', "\r", "\n"], '', (string) $m['file_name']);
    while (ob_get_level()) ob_end_clean();
    header('Content-Type: ' . ($inline[$ext] ?? 'application/octet-stream'));
    header('Content-Disposition: ' . (isset($inline[$ext]) ? 'inline' : 'attachment') . '; filename="' . $name . '"; filename*=UTF-8\'\'' . rawurlencode($name));
    header('Content-Length: ' . filesize($path));
    header('Content-Security-Policy: sandbox');
    header('Cache-Control: private, max-age=3600');
    readfile($path);
    exit;
}

function page_umum_simpan(): void
{
    $u = need_staff();
    $cid = (int) get('cid') ?: null;
    if ($cid ? !can_edit_course($cid) : !is_admin()) deny();
    if (post('title') === '') { flash('Judul wajib diisi.', 'err'); }
    else q('INSERT INTO announcements (course_id, user_id, title, body, pinned, created_at) VALUES (?, ?, ?, ?, ?, ?)', [$cid, $u['id'], post('title'), post('body'), post('pinned') ? 1 : 0, now()]);
    redirect($cid ? url('kelas_lihat', ['id' => $cid]) . '#pengumuman' : url('home'));
}

function page_umum_hapus(): void
{
    need_staff();
    $a = row('SELECT * FROM announcements WHERE id = ?', [(int) get('id')]);
    if (!$a || ($a['course_id'] ? !can_edit_course((int) $a['course_id']) : !is_admin())) deny();
    q('DELETE FROM announcements WHERE id = ?', [$a['id']]);
    flash('Pengumuman dihapus.');
    redirect($a['course_id'] ? url('kelas_lihat', ['id' => $a['course_id']]) : url('home'));
}
