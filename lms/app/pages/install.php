<?php
function page_install(): void
{
    global $CFG;
    $err = [];
    if (!is_dir($CFG['data_dir']) && !@mkdir($CFG['data_dir'], 0775, true)) $err[] = 'Folder data tidak bisa dibuat: ' . $CFG['data_dir'];
    elseif (!is_writable($CFG['data_dir'])) $err[] = 'Folder data tidak bisa ditulis (ubah izin jadi 775): ' . $CFG['data_dir'];

    if (!$err && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $name = post('name'); $user = strtolower(post('username')); $pw = (string) post('password');
        if ($name === '' || !preg_match('/^[a-z0-9._-]{3,32}$/', $user)) $err[] = 'Isi nama, dan username 3–32 huruf kecil/angka.';
        if (strlen($pw) < 8) $err[] = 'Password minimal 8 karakter.';
        if ($pw !== (string) post('password2')) $err[] = 'Konfirmasi password tidak sama.';
        if (!$err) {
            migrate();
            if (!installed()) {
                q('INSERT INTO users (username, name, role, code, pass, active, created_at) VALUES (?, ?, ?, ?, ?, 1, ?)', [$user, $name, 'admin', post('code'), password_hash($pw, PASSWORD_DEFAULT), now()]);
                $adminId = (int) db()->lastInsertId();
                set_setting('app_name', post('app_name') ?: 'MataLas Kelas');
                set_setting('program_name', 'Microcredential Paket 3 · Inspeksi Visual');
                set_setting('matalas_url', post('matalas_url'));
                if (post('seed') === '1') {
                    seed_schedule(); seed_quizzes(); seed_materials();
                    // admin = pengajar dengan kode yang sama? gabungkan agar tidak ada dua akun
                    $code = strtoupper(post('code'));
                    if ($code !== '') {
                        $dup = row("SELECT id FROM users WHERE role='pengajar' AND code = ? AND pass IS NULL", [$code]);
                        if ($dup) {
                            q('UPDATE course_teachers SET user_id = ? WHERE user_id = ?', [$adminId, $dup['id']]);
                            q('DELETE FROM users WHERE id = ?', [$dup['id']]);
                        }
                    }
                }
                q('INSERT INTO announcements (course_id, user_id, title, body, pinned, created_at) VALUES (NULL, ?, ?, ?, 1, ?)', [$adminId, 'Selamat datang di ' . (post('app_name') ?: 'MataLas Kelas') . ' 👋', "Semua materi, jadwal dan kuis Paket 3 ada di sini. File besar ditaruh sebagai link Google Drive.\nKalau lupa password, hubungi admin.", now()]);
            }
            session_regenerate_id(true);
            $_SESSION['uid'] = (int) val('SELECT id FROM users WHERE username = ?', [$user]);
            flash('Instalasi selesai. Langkah berikutnya: buat akun peserta di menu Admin.');
            redirect(url('admin'));
        }
    }
    ob_start(); ?>
    <div class="auth-card wide">
      <h1>Pasang MataLas Kelas</h1>
      <p class="muted">Sekali saja. Buat akun admin, lalu isi data awal Paket 3 (jadwal, kelas, pengajar, kuis latihan).</p>
      <?php foreach ($err as $m): ?><div class="flash err"><?= e($m) ?></div><?php endforeach; ?>
      <ul class="checks">
        <li>PHP <?= e(PHP_VERSION) ?> ✔</li>
        <li>SQLite ✔</li>
        <li>Folder data: <code><?= e($CFG['data_dir']) ?></code> <?= is_dir($CFG['data_dir']) && is_writable($CFG['data_dir']) ? '✔' : '✘' ?></li>
        <li>Batas unggah server: <?= e(ini_get('upload_max_filesize')) ?></li>
      </ul>
      <form method="post" class="form">
        <?= csrf_field() ?>
        <label>Nama situs <input name="app_name" value="<?= e(post('app_name', 'MataLas Kelas')) ?>"></label>
        <fieldset><legend>Akun admin</legend>
          <label>Nama lengkap <input name="name" required value="<?= e(post('name')) ?>"></label>
          <div class="row2">
            <label>Username <input name="username" required pattern="[a-z0-9._\-]{3,32}" value="<?= e(post('username', 'admin')) ?>" autocomplete="username"></label>
            <label>Kode pengajar (opsional) <input name="code" maxlength="6" value="<?= e(post('code')) ?>" placeholder="mis. NP"><small>Bila sama dengan kode di jadwal, kelas Anda langsung tersambung ke akun admin ini.</small></label>
          </div>
          <div class="row2">
            <label>Password <input type="password" name="password" required minlength="8" autocomplete="new-password"></label>
            <label>Ulangi password <input type="password" name="password2" required minlength="8" autocomplete="new-password"></label>
          </div>
        </fieldset>
        <label>Alamat web MataLas (opsional) <input name="matalas_url" type="url" placeholder="https://contoh.ac.id/matalas/" value="<?= e(post('matalas_url')) ?>"></label>
        <label class="chk"><input type="checkbox" name="seed" value="1" checked> Isi data awal Paket 3: 16 kelas, 58 sesi jadwal, 11 akun pengajar (nonaktif sampai diberi password), 5 kuis latihan (belum terbit)</label>
        <button class="btn primary big">Pasang sekarang</button>
      </form>
    </div>
    <?php page('Instalasi', (string) ob_get_clean());
}
