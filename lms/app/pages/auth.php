<?php
function page_login(): void
{
    if (me()) redirect(url('home'));
    $err = '';
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $user = strtolower(post('username'));
        $ip = $_SERVER['REMOTE_ADDR'] ?? '';
        $key = $user . '|' . $ip;
        q('DELETE FROM login_fail WHERE at < ?', [time() - 900]);
        $fails = (int) val('SELECT COUNT(*) FROM login_fail WHERE username = ?', [$key]);
        if ($fails >= 6) {
            $err = 'Terlalu banyak percobaan. Tunggu 15 menit lalu coba lagi.';
        } else {
            $u = row('SELECT * FROM users WHERE username = ?', [$user]);
            if ($u && $u['active'] && $u['pass'] && password_verify((string) post('password'), $u['pass'])) {
                q('DELETE FROM login_fail WHERE username = ?', [$key]);
                if (password_needs_rehash($u['pass'], PASSWORD_DEFAULT)) q('UPDATE users SET pass = ? WHERE id = ?', [password_hash((string) post('password'), PASSWORD_DEFAULT), $u['id']]);
                q('UPDATE users SET last_login = ? WHERE id = ?', [now(), $u['id']]);
                session_regenerate_id(true);
                $_SESSION = ['uid' => (int) $u['id']];
                redirect(url('home'));
            }
            q('INSERT INTO login_fail (username, at) VALUES (?, ?)', [$key, time()]);
            $err = 'Username atau password salah.';
        }
    }
    ob_start(); ?>
    <div class="auth-card">
      <img class="logo" src="assets/favicon.svg" alt="">
      <h1><?= e(setting('app_name', 'MataLas Kelas')) ?></h1>
      <p class="muted"><?= e(setting('program_name')) ?></p>
      <?php if ($err): ?><div class="flash err"><?= e($err) ?></div><?php endif; ?>
      <form method="post" class="form">
        <?= csrf_field() ?>
        <label>Username <input name="username" required autofocus autocomplete="username" value="<?= e(post('username')) ?>"></label>
        <label>Password <input type="password" name="password" required autocomplete="current-password"></label>
        <button class="btn primary big">Masuk</button>
      </form>
      <p class="muted small">Akun dibuat oleh admin. Lupa password? Hubungi admin atau pengajar.</p>
    </div>
    <?php page('Masuk', (string) ob_get_clean());
}

function page_logout(): void
{
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $_SESSION = [];
        session_destroy();
    }
    redirect(url('login'));
}

function page_profil(): void
{
    $u = need_login();
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $old = (string) post('old'); $new = (string) post('new');
        if (!password_verify($old, (string) $u['pass'])) flash('Password lama salah.', 'err');
        elseif (strlen($new) < 8) flash('Password baru minimal 8 karakter.', 'err');
        elseif ($new !== (string) post('new2')) flash('Konfirmasi password baru tidak sama.', 'err');
        else {
            q('UPDATE users SET pass = ? WHERE id = ?', [password_hash($new, PASSWORD_DEFAULT), $u['id']]);
            session_regenerate_id(true);
            flash('Password sudah diganti.');
        }
        redirect(url('profil'));
    }
    $kelas = rows('SELECT c.* FROM courses c JOIN course_teachers t ON t.course_id = c.id WHERE t.user_id = ? ORDER BY c.sort', [$u['id']]);
    ob_start(); ?>
    <h1>Profil</h1>
    <div class="grid2">
      <section class="card">
        <h2><?= e($u['name']) ?></h2>
        <dl class="kv">
          <dt>Username</dt><dd><?= e($u['username']) ?></dd>
          <dt>Peran</dt><dd><?= e(ucfirst($u['role'])) ?></dd>
          <?php if ($u['code']): ?><dt>Kode</dt><dd><?= e($u['code']) ?></dd><?php endif; ?>
          <?php if ($kelas): ?><dt>Mengajar</dt><dd><?= e(implode(', ', array_column($kelas, 'title'))) ?></dd><?php endif; ?>
        </dl>
      </section>
      <section class="card">
        <h2>Ganti password</h2>
        <form method="post" class="form">
          <?= csrf_field() ?>
          <label>Password lama <input type="password" name="old" required autocomplete="current-password"></label>
          <label>Password baru <input type="password" name="new" required minlength="8" autocomplete="new-password"></label>
          <label>Ulangi password baru <input type="password" name="new2" required minlength="8" autocomplete="new-password"></label>
          <button class="btn primary">Simpan</button>
        </form>
      </section>
    </div>
    <?php page('Profil', (string) ob_get_clean(), ['nav' => 'profil']);
}
