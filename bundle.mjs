// Genera un ÚNICO archivo HTML autocontenido con las 12 páginas (CSS, JS y logo incluidos).
//   npm run bundle  ->  bundle/index.html
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const dir = 'preview';
if (!fs.existsSync(dir)) { console.error('Ejecuta primero: npm run build:flat'); process.exit(1); }
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.html'));
const route = (f) => '#p-' + (f === 'index.html' ? 'home' : f.replace('.html', ''));
const pages = {};
for (const f of files) {
  let h = fs.readFileSync(path.join(dir, f), 'utf8');
  for (const g of files) h = h.split(`href="${g}"`).join(`href="${route(g)}"`);
  h = h.replace(/<link rel="stylesheet" href="css\/main.css">/, '<style>{{CSS}}</style>');
  h = h.replace(/<script src="js\/main.js" defer><\/script>/, '<script>window.addEventListener("load",function(){{{JS}}})</script>');
  h = h.split('assets/img/logo-ca.png').join('{{LOGO}}').split('assets/img/favicon.png').join('{{LOGO}}');
  h = h.replace('</body>', `<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#p-"]');if(a){e.preventDefault();parent.postMessage({route:a.getAttribute('href')},'*')}},true)</script></body>`);
  h = h.replace('<head>', '<head><base target="_blank">');
  pages[route(f)] = h;
}
const css = fs.readFileSync('src/css/main.css', 'utf8');
const js = fs.readFileSync('src/js/main.js', 'utf8');
const logo = 'data:image/png;base64,' + fs.readFileSync('public/assets/img/logo-ca.png').toString('base64');
const safe = (o) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, (c) => '\\u' + c.charCodeAt(0).toString(16));
const out = `<!DOCTYPE html>
<html lang="es-CL"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>CA Seguridad — Prevención &amp; Seguridad</title>
<link rel="icon" href="${logo}">
<style>html,body{margin:0;height:100%;background:#06070a}iframe{position:fixed;inset:0;width:100%;height:100%;border:0;background:#06070a}</style></head>
<body><noscript style="color:#fff;font-family:sans-serif;padding:24px;display:block">Activa JavaScript para ver el sitio.</noscript>
<iframe id="v" title="CA Seguridad"></iframe>
<script>
(function(){
var PAGES=${safe(pages)},CSS=${safe(css)},JS=${safe(js)},LOGO=${safe(logo)};
var f=document.getElementById('v');
function render(){
  var r=location.hash;if(!PAGES[r])r='#p-home';
  var h=PAGES[r].replace('{{CSS}}',function(){return CSS}).replace('{{JS}}',function(){return JS}).split('{{LOGO}}').join(LOGO);
  f.srcdoc=h;
  var m=h.match(/<title>([^<]*)<\\/title>/);if(m)document.title=m[1].replace(/&amp;/g,'&');
}
window.addEventListener('message',function(e){if(e.data&&e.data.route){if(location.hash===e.data.route)render();else location.hash=e.data.route}});
window.addEventListener('hashchange',render);
render();
})();
</script></body></html>`;
fs.mkdirSync('bundle', { recursive: true });
fs.writeFileSync('bundle/index.html', out);
console.log('OK bundle/index.html', (out.length / 1024).toFixed(0) + ' KB');
