<?php /** @var string $title */ /** @var string $body */ ?><!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($title) ?> · <?= e($app) ?></title>
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/style.css?v=1">
</head>
<body class="<?= $u ? 'in' : 'out' ?>">
<?php if ($u): ?>
<header class="top">
  <button class="menu-btn" type="button" aria-label="Menu" onclick="document.body.classList.toggle('nav-open')">☰</button>
  <a class="brand" href="<?= e(url('home')) ?>"><img src="assets/favicon.svg" alt=""><span><?= e($app) ?><small><?= e($prog) ?></small></span></a>
  <span class="sp"></span>
  <a class="who" href="<?= e(url('profil')) ?>" title="Profil"><span class="av"><?= e(mb_strtoupper(mb_substr($u['name'], 0, 1))) ?></span><span class="hide-sm"><?= e($u['name']) ?><small><?= e(ucfirst($u['role'])) ?></small></span></a>
</header>
<nav class="side">
  <?php foreach ($nav as [$k, $ico, $lab]): ?>
    <?php if ($k === 'matalas'): ?>
      <a href="<?= e(setting('matalas_url')) ?>" target="_blank" rel="noopener"><span><?= $ico ?></span><?= e($lab) ?> ↗</a>
    <?php else: ?>
      <a href="<?= e(url($k)) ?>" class="<?= $active === $k ? 'on' : '' ?>"><span><?= $ico ?></span><?= e($lab) ?></a>
    <?php endif; ?>
  <?php endforeach; ?>
  <form method="post" action="<?= e(url('logout')) ?>" class="logout"><?= csrf_field() ?><button type="submit">↩ Keluar</button></form>
</nav>
<?php endif; ?>
<main class="main">
  <?php foreach ($flash as [$t, $m]): ?><div class="flash <?= e($t) ?>"><?= e($m) ?></div><?php endforeach; ?>
  <?= $body ?>
</main>
<script src="assets/app.js?v=1"></script>
</body>
</html>
