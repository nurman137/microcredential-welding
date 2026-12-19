// Build satu modul MataLas menjadi folder statis + zip.
// Pakai: npm run modul -- fw1   (atau: npm run modul -- all)
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const arg = (process.argv[2] || '').toLowerCase();
const all = fs.readdirSync(path.join(ROOT, 'modul')).filter((d) => fs.existsSync(path.join(ROOT, 'modul', d, 'index.html')));
const list = arg === 'all' ? all : [arg];
if (!arg || list.some((k) => !all.includes(k))) {
  console.error(`Modul tidak dikenal: "${arg}". Pilihan: ${all.join(', ')}, all`);
  process.exit(1);
}

const copyDir = (src, dst) => {
  fs.mkdirSync(dst, { recursive: true });
  for (const f of fs.readdirSync(src)) {
    const s = path.join(src, f); const d = path.join(dst, f);
    if (fs.statSync(s).isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
};

for (const kode of list) {
  const name = `MataLas-${kode.toUpperCase()}`;
  const out = path.join(ROOT, 'dist', name);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(path.join(out, 'assets', 'css'), { recursive: true });
  // halaman & file statis modul
  const src = path.join(ROOT, 'modul', kode);
  for (const f of fs.readdirSync(src)) {
    const s = path.join(src, f);
    if (fs.statSync(s).isDirectory()) copyDir(s, path.join(out, f)); else fs.copyFileSync(s, path.join(out, f));
  }
  // CSS: gaya MataLas + kit modul + gaya khusus modul
  const css = [path.join(ROOT, 'site/assets/css/style.css'), path.join(ROOT, 'src/modul/kit.css'), path.join(ROOT, 'src/modul', kode, 'style.css')]
    .filter((f) => fs.existsSync(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
  fs.writeFileSync(path.join(out, 'assets/css/style.css'), css);
  copyDir(path.join(ROOT, 'site/assets/fonts'), path.join(out, 'assets/fonts'));
  fs.mkdirSync(path.join(out, 'assets/img'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'site/assets/img/favicon.svg'), path.join(out, 'assets/img/favicon.svg'));
  await build({
    entryPoints: [path.join(ROOT, 'src/modul', kode, 'main.js')], bundle: true, format: 'iife', minify: true, target: 'es2019',
    outfile: path.join(out, 'assets/js/app.js'), logLevel: 'warning',
  });
  const zip = path.join(ROOT, 'dist', `${name}.zip`);
  fs.rmSync(zip, { force: true });
  execFileSync('zip', ['-qr', `${name}.zip`, name], { cwd: path.join(ROOT, 'dist') });
  console.log(`✔ ${name}: dist/${name}/ + dist/${name}.zip (${(fs.statSync(zip).size / 1024).toFixed(0)} KB)`);
}
