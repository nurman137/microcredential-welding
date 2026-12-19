<?php
// Pengaturan bawaan. Untuk mengubah, salin baris yang perlu ke app/config.php
// (file itu tidak akan ditimpa saat update).
return [
    // Folder data (database SQLite + file unggahan). Lebih aman di luar public_html,
    // mis. '/home/akunanda/matalas-data'. Default: folder data/ di samping index.php.
    'data_dir' => dirname(__DIR__) . '/data',
    'timezone' => 'Asia/Jakarta',
    // Batas ukuran file unggahan (MB). File besar: pakai link Google Drive.
    'max_upload_mb' => 10,
    'upload_ext' => ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'docx', 'xlsx', 'pptx', 'doc', 'xls', 'ppt', 'txt', 'zip'],
    // Paksa cookie hanya lewat HTTPS (otomatis aktif bila situs diakses lewat https).
    'force_secure_cookie' => false,
];
