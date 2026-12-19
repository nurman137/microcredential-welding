<?php
// MataLas Kelas · LMS ringan (PHP + SQLite)
declare(strict_types=1);

define('ROOT', __DIR__);
define('APP', __DIR__ . '/app');

if (PHP_VERSION_ID < 70400) { exit('MataLas Kelas butuh PHP 7.4 atau lebih baru.'); }
if (!extension_loaded('pdo_sqlite')) { exit('Ekstensi PHP pdo_sqlite belum aktif. Aktifkan di cPanel → Select PHP Version → Extensions.'); }

$CFG = require APP . '/config.default.php';
if (is_file(APP . '/config.php')) $CFG = array_merge($CFG, (array) require APP . '/config.php');
date_default_timezone_set($CFG['timezone']);

require APP . '/lib.php';

start_session();

$routes = [
    'install' => 'install',
    'login' => 'auth', 'logout' => 'auth', 'profil' => 'auth',
    'home' => 'home', 'jadwal' => 'home', 'nilai' => 'nilai',
    'kelas' => 'kelas', 'kelas_lihat' => 'kelas', 'kelas_info' => 'kelas',
    'materi_simpan' => 'kelas', 'materi_hapus' => 'kelas', 'file' => 'kelas',
    'umum_simpan' => 'kelas', 'umum_hapus' => 'kelas',
    'kuis' => 'kuis', 'kuis_mulai' => 'kuis', 'kuis_kerjakan' => 'kuis', 'kuis_autosave' => 'kuis',
    'kuis_kirim' => 'kuis', 'kuis_hasil' => 'kuis',
    'kuis_baru' => 'kuisedit', 'kuis_edit' => 'kuisedit', 'kuis_soal' => 'kuisedit', 'kuis_soal_hapus' => 'kuisedit',
    'kuis_impor' => 'kuisedit', 'kuis_rekap' => 'kuisedit', 'kuis_hapus' => 'kuisedit', 'kuis_reset' => 'kuisedit',
    'admin' => 'admin', 'admin_user' => 'admin', 'admin_bulk' => 'admin', 'admin_kelas' => 'admin',
    'admin_sesi' => 'admin', 'admin_setting' => 'admin', 'admin_backup' => 'admin',
];

if (!installed()) {
    $p = 'install';
} else {
    $p = get('p', me() ? 'home' : 'login');
    if ($p === 'install') $p = 'login';
}
if (!isset($routes[$p])) { http_response_code(404); $p = 'home'; }

csrf_check();
require APP . '/pages/' . $routes[$p] . '.php';
$fn = 'page_' . $p;
$fn();
