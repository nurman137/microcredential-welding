<?php
// =========================================================
// MataLas Kelas · inti aplikasi (database, keamanan, bantuan)
// =========================================================
declare(strict_types=1);

if (!function_exists('str_contains')) {
    function str_contains(string $h, string $n): bool { return $n === '' || strpos($h, $n) !== false; }
}

// ---------- database ----------
function db(): PDO
{
    static $pdo = null;
    global $CFG;
    if ($pdo) return $pdo;
    $dir = $CFG['data_dir'];
    if (!is_dir($dir)) @mkdir($dir, 0775, true);
    $pdo = new PDO('sqlite:' . $dir . '/matalas.sqlite');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->exec('PRAGMA foreign_keys = ON');
    $pdo->exec('PRAGMA journal_mode = WAL');
    return $pdo;
}
function q(string $sql, array $p = []): PDOStatement { $s = db()->prepare($sql); $s->execute($p); return $s; }
function row(string $sql, array $p = []): ?array { $r = q($sql, $p)->fetch(); return $r ?: null; }
function rows(string $sql, array $p = []): array { return q($sql, $p)->fetchAll(); }
function val(string $sql, array $p = []) { $r = q($sql, $p)->fetchColumn(); return $r === false ? null : $r; }

function installed(): bool
{
    global $CFG;
    if (!is_file($CFG['data_dir'] . '/matalas.sqlite')) return false;
    try { return (int) val("SELECT COUNT(*) FROM users WHERE role='admin'") > 0; } catch (Throwable $e) { return false; }
}

function migrate(): void
{
    db()->exec(<<<SQL
CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT);
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin','pengajar','peserta')), code TEXT,
  pass TEXT, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL, last_login TEXT);
CREATE TABLE IF NOT EXISTS login_fail (username TEXT, at INTEGER);
CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY, code TEXT UNIQUE NOT NULL, title TEXT NOT NULL, description TEXT DEFAULT '', sort INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS course_teachers (course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE, user_id INTEGER REFERENCES users(id) ON DELETE CASCADE, PRIMARY KEY (course_id, user_id));
CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY, course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE, date TEXT NOT NULL, start TEXT, end TEXT,
  title TEXT, room TEXT, kind TEXT DEFAULT 'teori', jp INTEGER DEFAULT 0, note TEXT DEFAULT '');
CREATE TABLE IF NOT EXISTS announcements (
  id INTEGER PRIMARY KEY, course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE, user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  title TEXT NOT NULL, body TEXT DEFAULT '', pinned INTEGER DEFAULT 0, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS materials (
  id INTEGER PRIMARY KEY, course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE, user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  title TEXT NOT NULL, kind TEXT NOT NULL, url TEXT, file_path TEXT, file_name TEXT, file_size INTEGER, note TEXT DEFAULT '',
  visible INTEGER DEFAULT 1, sort INTEGER DEFAULT 0, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS quizzes (
  id INTEGER PRIMARY KEY, course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE, title TEXT NOT NULL, description TEXT DEFAULT '',
  time_limit INTEGER DEFAULT 0, max_attempts INTEGER DEFAULT 0, shuffle_q INTEGER DEFAULT 1, shuffle_o INTEGER DEFAULT 1,
  review TEXT DEFAULT 'submit', grading TEXT DEFAULT 'best', open_at TEXT, close_at TEXT, published INTEGER DEFAULT 0, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY, quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE, text TEXT NOT NULL, options TEXT NOT NULL,
  answer INTEGER NOT NULL, explanation TEXT DEFAULT '', points REAL DEFAULT 1, sort INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS attempts (
  id INTEGER PRIMARY KEY, quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  started_at TEXT NOT NULL, deadline TEXT, submitted_at TEXT, layout TEXT NOT NULL, answers TEXT DEFAULT '{}', score REAL, max_score REAL, late INTEGER DEFAULT 0);
CREATE INDEX IF NOT EXISTS ix_sessions_date ON sessions(date);
CREATE INDEX IF NOT EXISTS ix_attempts ON attempts(quiz_id, user_id);
SQL);
}

// ---------- pengaturan ----------
function setting(string $k, string $def = ''): string
{
    static $cache = null;
    if ($cache === null) { $cache = []; foreach (rows('SELECT k, v FROM settings') as $r) $cache[$r['k']] = $r['v']; }
    return $cache[$k] ?? $def;
}
function set_setting(string $k, string $v): void { q('INSERT INTO settings (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v', [$k, $v]); }

// ---------- output ----------
function e($s): string { return htmlspecialchars((string) $s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function url(string $p, array $args = []): string { return 'index.php?' . http_build_query(array_merge(['p' => $p], $args)); }
function redirect(string $to): void { header('Location: ' . $to); exit; }
function now(): string { return date('Y-m-d H:i:s'); }
// teks bebas: escape, link otomatis, baris baru, **tebal**
function rich(?string $s): string
{
    $h = e($s ?? '');
    $h = preg_replace('~(https?://[^\s<]+)~', '<a href="$1" target="_blank" rel="noopener">$1</a>', $h);
    $h = preg_replace('~\*\*(.+?)\*\*~s', '<b>$1</b>', $h);
    return nl2br($h);
}
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
function tgl(?string $d, bool $day = true): string
{
    if (!$d) return '-';
    $t = strtotime($d);
    return ($day ? HARI[(int) date('w', $t)] . ', ' : '') . date('j', $t) . ' ' . BULAN[(int) date('n', $t)] . ' ' . date('Y', $t);
}
function jam(?string $d): string { return $d ? date('H.i', strtotime($d)) : ''; }
function size_h(?int $b): string { if (!$b) return ''; return $b > 1048576 ? round($b / 1048576, 1) . ' MB' : max(1, (int) round($b / 1024)) . ' KB'; }

// ---------- sesi login & keamanan ----------
function start_session(): void
{
    global $CFG;
    $secure = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off' || $CFG['force_secure_cookie'];
    session_name('mlkelas');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax', 'secure' => $secure]);
    session_start();
    header('X-Frame-Options: SAMEORIGIN');
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: same-origin');
}
function csrf(): string { if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(16)); return $_SESSION['csrf']; }
function csrf_field(): string { return '<input type="hidden" name="_csrf" value="' . e(csrf()) . '">'; }
function csrf_check(): void
{
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && !hash_equals(csrf(), (string) ($_POST['_csrf'] ?? ''))) {
        http_response_code(400); exit('Sesi formulir kedaluwarsa. Muat ulang halaman lalu coba lagi.');
    }
}
function me(): ?array
{
    static $u = false;
    if ($u !== false) return $u;
    $u = empty($_SESSION['uid']) ? null : row('SELECT * FROM users WHERE id = ? AND active = 1', [$_SESSION['uid']]);
    return $u;
}
function is_admin(): bool { return (me()['role'] ?? '') === 'admin'; }
function is_staff(): bool { return in_array(me()['role'] ?? '', ['admin', 'pengajar'], true); }
function need_login(): array { $u = me(); if (!$u) redirect(url('login')); return $u; }
function need_staff(): array { $u = need_login(); if (!is_staff()) deny(); return $u; }
function need_admin(): array { $u = need_login(); if (!is_admin()) deny(); return $u; }
function deny(): void { http_response_code(403); page('Akses ditolak', '<div class="empty">Halaman ini hanya untuk pengajar/admin.</div>'); exit; }
function can_edit_course(int $courseId): bool
{
    if (is_admin()) return true;
    if (!is_staff()) return false;
    return (bool) val('SELECT 1 FROM course_teachers WHERE course_id = ? AND user_id = ?', [$courseId, me()['id']]);
}
function flash(?string $msg = null, string $type = 'ok')
{
    if ($msg !== null) { $_SESSION['flash'][] = [$type, $msg]; return null; }
    $f = $_SESSION['flash'] ?? []; unset($_SESSION['flash']); return $f;
}
function post(string $k, $def = '') { return isset($_POST[$k]) ? (is_string($_POST[$k]) ? trim($_POST[$k]) : $_POST[$k]) : $def; }
function get(string $k, $def = '') { return isset($_GET[$k]) && is_string($_GET[$k]) ? trim($_GET[$k]) : $def; }

// ---------- tampilan ----------
function page(string $title, string $body, array $opt = []): void
{
    $u = me();
    $app = setting('app_name', 'MataLas Kelas');
    $prog = setting('program_name', 'Microcredential Paket 3 · Inspeksi Visual');
    $active = $opt['nav'] ?? '';
    $nav = [];
    if ($u) {
        $nav = [['home', '🏠', 'Beranda'], ['jadwal', '🗓️', 'Jadwal'], ['kelas', '📚', 'Kelas'], ['nilai', '📊', is_staff() ? 'Rekap nilai' : 'Nilai saya']];
        if (setting('matalas_url')) $nav[] = ['matalas', '🎮', 'MataLas'];
        if (is_admin()) $nav[] = ['admin', '⚙️', 'Admin'];
    }
    $flash = flash();
    include APP . '/views/layout.php';
}
function json_out($data): void { header('Content-Type: application/json'); echo json_encode($data); exit; }

// ---------- data awal ----------
function seed_schedule(): void
{
    $data = json_decode((string) file_get_contents(APP . '/seed/paket3.json'), true);
    $pdo = db();
    $pdo->beginTransaction();
    $uid = [];
    foreach ($data['teachers'] as $t) {
        $username = strtolower($t['code']);
        $ex = val('SELECT id FROM users WHERE username = ?', [$username]);
        if (!$ex) { q('INSERT INTO users (username, name, role, code, pass, active, created_at) VALUES (?, ?, ?, ?, NULL, 0, ?)', [$username, $t['name'], 'pengajar', $t['code'], now()]); $ex = (int) $pdo->lastInsertId(); }
        $uid[$t['code']] = (int) $ex;
    }
    $cid = [];
    foreach ($data['courses'] as $c) {
        $ex = val('SELECT id FROM courses WHERE code = ?', [$c['code']]);
        if (!$ex) { q('INSERT INTO courses (code, title, sort) VALUES (?, ?, ?)', [$c['code'], $c['title'], $c['sort']]); $ex = (int) $pdo->lastInsertId(); }
        $cid[$c['code']] = (int) $ex;
        foreach ($c['teachers'] as $t) q('INSERT OR IGNORE INTO course_teachers (course_id, user_id) VALUES (?, ?)', [$ex, $uid[$t]]);
    }
    if (!(int) val('SELECT COUNT(*) FROM sessions')) {
        foreach ($data['sessions'] as $s) q('INSERT INTO sessions (course_id, date, start, end, title, room, kind, jp) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [$cid[$s['course']], $s['date'], $s['start'], $s['end'], $s['title'], $s['room'], $s['kind'], $s['jp']]);
    }
    $pdo->commit();
}
function seed_quizzes(): void
{
    $data = json_decode((string) file_get_contents(APP . '/seed/latihan.json'), true);
    foreach ($data as $qz) {
        $cid = val('SELECT id FROM courses WHERE code = ?', [$qz['course']]);
        if (!$cid || val('SELECT 1 FROM quizzes WHERE title = ?', [$qz['title']])) continue;
        q('INSERT INTO quizzes (course_id, title, description, time_limit, max_attempts, published, created_at) VALUES (?, ?, ?, 15, 0, 0, ?)', [$cid, $qz['title'], 'Kuis latihan dari web MataLas. Belum diterbitkan: periksa dulu, lalu terbitkan.', now()]);
        $qid = (int) db()->lastInsertId();
        foreach ($qz['questions'] as $i => $x) q('INSERT INTO questions (quiz_id, text, options, answer, explanation, points, sort) VALUES (?, ?, ?, ?, ?, 1, ?)', [$qid, $x['text'], json_encode($x['options'], JSON_UNESCAPED_UNICODE), $x['answer'], $x['explanation'], $i + 1]);
    }
}
function seed_materials(): void
{
    $links = [
        ['RR', 'MataLas · Misi 1: Siapa sih Welding Inspector?', 'misi-1.html'],
        ['CSA', 'MataLas · Misi 2: Aturan Main, Code & Standard', 'misi-2.html'],
        ['CSA', 'MataLas · Misi 3: Lolos atau Reject?', 'misi-3.html'],
        ['CSA', 'MataLas · Misi 4: Code dari Seluruh Dunia', 'misi-4.html'],
        ['CSA', 'MataLas · Misi 5: Patroli Inspeksi di Galangan', 'misi-5.html'],
        ['CSA', 'MataLas · Arena Latihan (virtual coupon acak)', 'arena.html'],
        ['FW', 'MataLas · Arena Latihan (pilih sambungan fillet)', 'arena.html'],
        ['GW1', 'MataLas · Arena Latihan (pilih sambungan butt)', 'arena.html'],
        ['GW2', 'MataLas · Arena Latihan (pilih girth weld pipa)', 'arena.html'],
        ['FW', 'MataLas · Stasiun coupon TWI', 'stasiun.html'],
    ];
    foreach ($links as $i => [$code, $title, $path]) {
        $cid = val('SELECT id FROM courses WHERE code = ?', [$code]);
        if ($cid && !val('SELECT 1 FROM materials WHERE course_id = ? AND url = ?', [$cid, 'matalas:' . $path]))
            q('INSERT INTO materials (course_id, title, kind, url, note, sort, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)', [$cid, $title, 'matalas', 'matalas:' . $path, 'Web interaktif MataLas. Alamatnya diatur admin di Pengaturan.', $i, now()]);
    }
}
function material_href(array $m): string
{
    if ($m['kind'] === 'file') return url('file', ['id' => $m['id']]);
    if ($m['kind'] === 'matalas') return rtrim(setting('matalas_url'), '/') . '/' . substr((string) $m['url'], 8);
    return (string) $m['url'];
}

// ---------- bantuan kuis ----------
function quiz_state(array $qz): string
{
    if (!$qz['published']) return 'draf';
    $n = now();
    if ($qz['open_at'] && $n < $qz['open_at']) return 'belum';
    if ($qz['close_at'] && $n > $qz['close_at']) return 'tutup';
    return 'buka';
}
function quiz_badge(array $qz): string
{
    $s = quiz_state($qz);
    $lab = ['draf' => 'Draf', 'belum' => 'Belum dibuka', 'tutup' => 'Ditutup', 'buka' => 'Dibuka'][$s];
    return '<span class="tag t-' . $s . '">' . $lab . '</span>';
}
// nilai akhir peserta untuk satu kuis (persen) sesuai metode penilaian
function quiz_grade(array $qz, int $uid): ?float
{
    $r = rows('SELECT score, max_score FROM attempts WHERE quiz_id = ? AND user_id = ? AND submitted_at IS NOT NULL ORDER BY id', [$qz['id'], $uid]);
    if (!$r) return null;
    $p = array_map(function ($a) { return $a['max_score'] > 0 ? 100 * $a['score'] / $a['max_score'] : 0.0; }, $r);
    switch ($qz['grading']) {
        case 'first': return round($p[0], 1);
        case 'last': return round(end($p), 1);
        case 'avg': return round(array_sum($p) / count($p), 1);
        default: return round(max($p), 1);
    }
}
function fmt_dt(?string $d): string { return $d ? tgl($d, false) . ' ' . jam($d) : '-'; }
