// Revisa que todos los enlaces, scripts, estilos, imágenes y url() locales de dist/ existan.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(process.argv[2] || 'dist');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(root);
let errors = 0, checked = 0;
const bad = (from, ref, why) => { errors++; console.error(`✗ ${path.relative(root, from)} → ${ref} (${why})`); };
const resolveRef = (from, ref) => { const clean = ref.split('#')[0].split('?')[0]; let t = path.resolve(path.dirname(from), clean || '.'); if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, 'index.html'); return t; };
for (const f of files.filter((x) => x.endsWith('.html'))) {
  const html = fs.readFileSync(f, 'utf8'), ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const ref = m[1];
    if (!ref || /^(https?:|mailto:|tel:|data:|\/\/)/.test(ref)) continue;
    checked++;
    if (ref.startsWith('#')) { if (ref.length > 1 && !ids.has(ref.slice(1))) bad(f, ref, 'ancla inexistente'); continue; }
    const t = resolveRef(f, ref);
    if (!t.startsWith(root) || !fs.existsSync(t)) bad(f, ref, 'archivo no encontrado');
    else if (ref.includes('#')) { const id = ref.split('#')[1]; if (id && t.endsWith('.html') && !fs.readFileSync(t, 'utf8').includes(`id="${id}"`)) bad(f, ref, 'ancla inexistente en destino'); }
  }
}
for (const f of files.filter((x) => x.endsWith('.css'))) {
  for (const m of fs.readFileSync(f, 'utf8').matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    if (/^(https?:|data:|#)/.test(m[1])) continue; checked++;
    if (!fs.existsSync(resolveRef(f, m[1]))) bad(f, m[1], 'recurso CSS no encontrado');
  }
}
console.log(`${files.length} archivos · ${checked} referencias locales revisadas · ${errors} errores`);
process.exit(errors ? 1 : 0);
