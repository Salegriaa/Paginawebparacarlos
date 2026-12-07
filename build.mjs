// Generador del sitio CA Seguridad.
//   node scripts/build.mjs clean  -> dist/     (URLs limpias /servicios/asesorias/ — para producción)
//   node scripts/build.mjs flat   -> preview/  (archivos .html planos — para abrir directo o previsualizar)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));

const MODE = process.argv[2] === 'flat' ? 'flat' : 'clean';
const OUT = MODE === 'flat' ? 'preview' : 'dist';
const SITE = 'https://caseguridad.cl';
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/ca@caseguridad.cl';
const WA = 'https://wa.me/56971408026?text=' + encodeURIComponent('Hola, me gustaría recibir información sobre los servicios de CA Seguridad.');
const has = (p) => fs.existsSync(p);
// Si se ejecutó `npm install`, GSAP y la tipografía se publican localmente (sin depender de CDN)
const GS = 'node_modules/gsap/dist/';
const LOCAL_GSAP = has(GS + 'gsap.min.js') && has(GS + 'ScrollTrigger.min.js');
const FD = 'node_modules/@fontsource/inter-tight/files/';
const WEIGHTS = [300, 400, 500, 600, 700];
const LOCAL_FONT = WEIGHTS.every((w) => has(`${FD}inter-tight-latin-${w}-normal.woff2`));

/* ============ DATOS (contenido original de caseguridad.cl) ============ */
const SERVICES = [
  { key: 'asesorias', name: 'Asesorías', kind: 'asesorias', short: 'Apoyo a la empresa según los tipos de riesgo existentes: normativa, políticas de prevención, capacitación y planes de emergencia.',
    title: 'Asesorías', lead: 'Apoyo a la medida de cada riesgo.',
    body: 'Los servicios de asesoría proporcionan a la empresa el apoyo que precise en función de los tipos de riesgo existentes.',
    acts: ['Reglamento interno y cumplimiento de la legislación vigente', 'Diseño y aplicación de políticas de prevención', 'Identificación y evaluación de riesgos de seguridad y salud en el trabajo', 'Planificación, priorización y evaluación de acciones preventivas', 'Capacitación de líderes de equipo y trabajadores', 'Implementación de planes de emergencia', 'Seguimiento de enfermedades profesionales', 'Charlas diarias y de inducción en seguridad', 'Investigación de accidentes e incidentes', 'Asesoría en seguridad privada, incluida la protección de personas importantes (PPI)'] },
  { key: 'ergonomia', name: 'Ergonomía', kind: 'ergonomia', short: 'Integrada en la gestión de la empresa: calidad del servicio, eficiencia de las tareas y condiciones de trabajo.',
    title: 'Ergonomía', lead: 'Trabajo eficiente, cuerpo protegido.',
    body: 'La Ergonomía forma parte de la prevención de riesgos profesionales en una fase desarrollada. Se integra en la gestión de la empresa, vinculándola con la calidad del servicio, la eficiencia de las tareas y las condiciones de trabajo.',
    acts: ['Evaluación de riesgos ergonómicos en el puesto de trabajo', 'Trabajo pesado y prevención ergonómica según la legislación vigente', 'Manejo manual de cargas', 'Evaluación de la carga física de trabajo', 'Soluciones para evitar riesgos ergonómicos'] },
  { key: 'higiene-industrial', name: 'Higiene Industrial', kind: 'higiene', short: 'Identificación, medición, evaluación y control de agentes químicos, físicos y biológicos en el puesto de trabajo.',
    title: 'Higiene Industrial', lead: 'Medir el ambiente para proteger a las personas.',
    body: 'La higiene industrial identifica, mide, evalúa y controla los agentes químicos, físicos y biológicos presentes en el puesto de trabajo, conforme a la normativa legal vigente.',
    acts: ['Medición, evaluación y control de agentes químicos (toxicología laboral)', 'Medición, evaluación y control de ruido', 'Medición, evaluación y control de iluminación', 'Medición, evaluación y control de ambiente térmico', 'Medición, evaluación y control de vibraciones', 'Medición, evaluación y control de radiaciones', 'Medición, evaluación y control de agentes biológicos', 'Medición, evaluación y control de residuos peligrosos'] },
  { key: 'prevencion-de-riesgos-laborales', name: 'Prevención de Riesgos Laborales', kind: 'prevencion', short: 'La evaluación de riesgos como herramienta clave para planificar la acción preventiva en la empresa.',
    title: 'Prevención de Riesgos Laborales', lead: 'Anticiparse es la mejor protección.',
    body: 'La evaluación de riesgos es la herramienta clave para la planificación de la acción preventiva en una empresa. A partir de ella se elaboran e implementan medidas de protección y corrección que permiten crear condiciones adecuadas de seguridad y salud.',
    acts: ['Evaluación de riesgos', 'Programas preventivos', 'Cumplimiento de la normativa legal', 'Capacitación de trabajadores (elaboración de programas)', 'Detección e investigación de potenciales causales de incidentes y accidentes laborales'] },
  { key: 'seguridad-industrial', name: 'Seguridad Industrial', kind: 'industrial', short: 'Nuevos retos en el lugar de trabajo, con foco en los desarrollos tecnológicos modernos.',
    title: 'Seguridad Industrial', lead: 'Procesos, instalaciones y personas, bajo control.',
    body: 'El área de la Seguridad Industrial en el lugar de trabajo enfrenta nuevos retos, influida por los desarrollos tecnológicos modernos.',
    acts: ['Seguridad en cada uno de los procesos', 'Edificios e instalaciones', 'Sustancias tóxicas', 'Materiales inflamables y explosivos', 'Protección contra incendios', 'Manejo y almacenamiento de materiales', 'Riesgos eléctricos', 'Guardas para máquinas', 'Señalética de seguridad', 'Inspecciones técnicas'] },
  { key: 'seguridad-integral', name: 'Seguridad Integral', kind: 'integral', short: 'Asesorías, análisis, diseño e implementación de sistemas de seguridad integral, las 24 horas.',
    title: 'Seguridad Integral', lead: 'Seguridad cibernética, física y tecnológica.',
    body: 'Brindamos servicios de asesorías, análisis, diseños e implementación de sistemas o servicios de Seguridad Integral, adaptados a cada necesidad, para personas, empresas e instituciones, las 24 horas, todos los días del año.',
    acts: ['Asesoría integral en seguridad y vigilancia privada', 'Investigación, análisis y planificación de sistemas de seguridad en distintas áreas y faenas', 'Mejora de la seguridad ya implementada', 'Análisis de riesgos de instalaciones e información empresarial', 'Estudios de seguridad, y diseño, ejecución y mantenimiento de control de accesos', 'Asesoría para aplicar normas de seguridad en eventos', 'Custodia y protección de personas importantes (PPI)', 'Control de entrada y salida en condominios e instalaciones', 'Puestos de vigilancia, y vigilancia durante desplazamientos y traslados', 'Análisis e implementación de seguridad y vigilancia tecnológica'] },
];
SERVICES.forEach((s, i) => { s.n = String(i + 1).padStart(2, '0'); });

const CLIENTS = [
  ['BUSES JM', '2024/08/image001.png'], ['EXPLORACIONES MINERAS EMSA', '2024/08/image002.jpg'], ['GRUPO RENAULT', '2024/08/image011.jpg'],
  ['DISCENTRO', '2024/08/image012.jpg'], ['GEA', '2024/08/image014.jpg'], ['AGRÍCOLA AASA', '2024/08/image013.jpg'],
  ['GEOTEL', '2024/08/image007.png'], ['PROQUIMIN', '2024/08/image015.jpg'], ['REXA S.A.', '2024/08/image016.jpg'], ['CONSTRUCTORA FV S.A.', '2024/08/image017.jpg'],
].map(([name, f]) => ({ name, src: 'https://caseguridad.cl/cl/wp-content/uploads/' + f }));

const SPEC = [
  ['Seguridad privada integral', 'Seguridad tecnológica, física y cibernética para personas, empresas e instituciones.'],
  ['Prevención de riesgos y medio ambiente', 'Ingenieros en prevención de riesgos y medio ambiente al servicio de tu operación.'],
  ['Investigación de incidentes y accidentes', 'Expertos en detectar e investigar las causas potenciales de incidentes y accidentes laborales.'],
  ['Análisis de seguridad y prevención', 'Evaluamos riesgos de instalaciones, procesos e información para planificar la acción preventiva.'],
  ['Medidas correctivas y mitigadoras', 'A partir de la evaluación, elaboramos e implementamos medidas de protección y corrección.'],
  ['Capacitación profesional', 'Programas de capacitación para trabajadores y líderes de equipo, y charlas de seguridad.'],
];

const ROUTES = {
  home: { clean: '', flat: 'index.html' },
  about: { clean: 'sobre-nosotros', flat: 'sobre-nosotros.html' },
  services: { clean: 'servicios', flat: 'servicios.html' },
  clients: { clean: 'clientes', flat: 'clientes.html' },
  careers: { clean: 'trabaja-con-nosotros', flat: 'trabaja-con-nosotros.html' },
  contact: { clean: 'contacto', flat: 'contacto.html' },
};
SERVICES.forEach((s) => { ROUTES[s.key] = { clean: 'servicios/' + s.key, flat: s.key + '.html' }; });

/* ============ ARTE GENERATIVO (SVG) ============ */
const grid = () => { let o = ''; for (let i = 0; i <= 600; i += 50) o += `M${i} 0V600M0 ${i}H600`; return `<path class="g" d="${o}"/>`; };
const gear = (cx, cy, ro, ri, n) => { let d = ''; const st = (Math.PI * 2) / n; for (let i = 0; i < n; i++) { const a = i * st, p = (r, o) => [cx + r * Math.cos(a + o * st), cy + r * Math.sin(a + o * st)].map((v) => v.toFixed(1)).join(' '); d += (i ? 'L' : 'M') + p(ri, 0) + 'L' + p(ro, 0.12) + 'L' + p(ro, 0.45) + 'L' + p(ri, 0.57); } return d + 'Z'; };
const corners = (x, y, s, step, cls = 'r') => [0, 1, 2].map((i) => { const k = i * step; return `<path class="${cls} draw" d="M${x + k} ${y + s}V${y + k}H${x + s}"/>`; }).join('');
const ART = {
  corners: () => `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${grid()}<g data-draw>${corners(70, 70, 460, 74)}<path class="s" d="M70 530V380H220"/><path class="s" d="M140 530V440H220"/></g><rect class="f pulse" x="80" y="470" width="14" height="14"/></svg>`,
  asesorias: () => `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${grid()}${corners(90, 90, 420, 60)}<g class="s draw"><path class="s draw" d="M230 250H430M230 300H400M230 350H430M230 400H340"/></g><circle class="r draw" cx="400" cy="440" r="34"/><path class="r draw" d="M384 440l12 12 22-26"/><circle class="f pulse" cx="170" cy="250" r="5"/></svg>`,
  ergonomia: () => `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${grid()}<path class="s draw" d="M300 130V270L220 380L240 510M300 270L385 355L365 490"/><circle class="s" cx="300" cy="105" r="26"/><g class="f"><circle class="pulse" cx="300" cy="270" r="9"/><circle class="pulse" cx="220" cy="380" r="9"/><circle class="pulse" cx="385" cy="355" r="9"/></g><path class="r draw" d="M300 330A60 60 0 0 0 250 318"/><path class="s" d="M130 130V510M110 510H150M110 130H150" stroke-dasharray="4 6"/><path class="r draw" d="M470 160V470"/><path class="s" d="M455 200h30M455 260h30M455 320h30M455 380h30M455 440h30"/></svg>`,
  higiene: () => { let w = 'M30 300'; for (let x = 30; x <= 570; x += 6) w += 'L' + x + ' ' + (300 + Math.sin(x / 38) * 46 * Math.sin(x / 160 + 1)).toFixed(1); const hx = (cx, cy, r) => { let d = ''; for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i + Math.PI / 6; d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); } return d + 'Z'; }; return `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${grid()}<g class="spin"><path class="s" d="${hx(300, 170, 62)}"/><path class="s" d="${hx(354, 264, 62)}"/><path class="r" d="${hx(246, 264, 62)}"/></g><path class="r draw" d="${w}" transform="translate(0 130)"/><path class="s" d="M30 430H570M30 470H570" stroke-dasharray="2 8"/><circle class="f pulse" cx="470" cy="360" r="6"/><circle class="f pulse" cx="150" cy="486" r="5"/></svg>`; },
  prevencion: () => `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${grid()}<path class="r draw" d="M300 90L460 150V290C460 390 390 460 300 510C210 460 140 390 140 290V150Z"/><path class="s draw" d="M300 140L415 184V292C415 366 365 418 300 458C235 418 185 366 185 292V184Z"/><path class="r draw" d="M240 300l46 46 80-96"/><g class="s"><path d="M70 70H130M70 70V130M530 70H470M530 70V130M70 530H130M70 530V470M530 530H470M530 530V470"/></g><circle class="f pulse" cx="300" cy="90" r="5"/></svg>`,
  industrial: () => `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${grid()}<g class="spin"><path class="s draw" d="${gear(300, 300, 190, 158, 16)}"/><circle class="s" cx="300" cy="300" r="110"/></g><g class="spin rev"><path class="r draw" d="${gear(300, 300, 88, 70, 10)}"/></g><circle class="f" cx="300" cy="300" r="10"/><path class="s" d="M60 300H110M490 300H540M300 60V110M300 490V540"/></svg>`,
  integral: () => `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="swp" x1="0" x2="1"><stop offset="0" stop-color="#ff2a1f" stop-opacity="0"/><stop offset="1" stop-color="#ff2a1f" stop-opacity=".55"/></linearGradient></defs>${grid()}<g class="s"><circle cx="300" cy="300" r="70"/><circle cx="300" cy="300" r="140"/><circle cx="300" cy="300" r="210"/><path d="M300 70V530M70 300H530"/></g><circle class="r draw" cx="300" cy="300" r="250"/><g class="sweep"><path d="M300 300L300 50A250 250 0 0 1 524 190Z" fill="url(#swp)"/></g><g class="f"><circle class="pulse" cx="400" cy="210" r="7"/><circle class="pulse" cx="215" cy="370" r="6"/><circle class="pulse" cx="360" cy="420" r="5"/></g></svg>`,
  aerial: () => `<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="g" d="${Array.from({ length: 25 }, (_, i) => `M${i * 50} 0V700`).join('')}${Array.from({ length: 15 }, (_, i) => `M0 ${i * 50}H1200`).join('')}"/><g class="s"><path d="M120 90H70V140M1080 90H1130V140M120 610H70V560M1080 610H1130V560"/><path d="M0 420H1200" stroke-dasharray="2 10"/><circle cx="780" cy="330" r="120"/><circle cx="780" cy="330" r="60"/><path d="M780 170V490M620 330H940"/></g><circle class="r draw" cx="780" cy="330" r="180"/><circle class="f pulse" cx="780" cy="330" r="7"/><circle class="f pulse" cx="150" cy="105" r="6"/></svg>`,
};
const artBox = (kind, extra = '') => `<div class="art ${extra}">${ART[kind]()}</div>`;

/* ============ LAYOUT ============ */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const AR = '<svg class="ar" viewBox="0 0 18 10" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M0 5h17M13 1l4 4-4 4"/></svg>';
const CHEV = '<svg class="chev" viewBox="0 0 9 6" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 1l3.5 3.5L8 1"/></svg>';

function ctx(routeKey) {
  const depth = MODE === 'clean' ? (ROUTES[routeKey].clean.match(/\//g) || []).length + (ROUTES[routeKey].clean ? 1 : 0) : 0;
  const pre = '../'.repeat(depth);
  const href = (k) => (MODE === 'flat' ? ROUTES[k].flat : ROUTES[k].clean ? pre + ROUTES[k].clean + '/' : pre || './');
  return { pre, href, asset: (p) => pre + p };
}

function layout({ key, title, desc, body, schema = '', ogType = 'website' }) {
  const c = ctx(key), canon = SITE + '/' + ROUTES[key].clean + (ROUTES[key].clean ? '/' : '');
  const nav = (k, label) => `<li><a class="nl" href="${c.href(k)}"${key === k ? ' aria-current="page"' : ''}>${label}</a></li>`;
  const html = `<!DOCTYPE html>
<html lang="es-CL">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#06070a">
${MODE === 'clean' ? `<link rel="canonical" href="${canon}">` : ''}
<meta property="og:type" content="${ogType}"><meta property="og:locale" content="es_CL"><meta property="og:site_name" content="CA Seguridad">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
${MODE === 'clean' ? `<meta property="og:url" content="${canon}"><meta property="og:image" content="${SITE}/assets/img/logo-ca.png">` : ''}
<meta name="twitter:card" content="summary">
<link rel="icon" type="image/png" href="${c.asset('assets/img/favicon.png')}">
${LOCAL_FONT ? `<link rel="preload" href="${c.asset('assets/fonts/inter-tight-latin-400-normal.woff2')}" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${c.asset('css/fonts.css')}">` : `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700&display=swap" rel="stylesheet">`}
<link rel="stylesheet" href="${c.asset('css/main.css')}">
<script>if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('has-gsap');setTimeout(function(){if(!window.gsap){document.documentElement.classList.remove('has-gsap');document.documentElement.classList.add('reveal-fallback')}},4000)</script>
${schema}
</head>
<body>
<a class="skip" href="#main">Saltar al contenido</a>
<header class="hdr" role="banner"><div class="wrap hdr__in">
  <a class="brand" href="${c.href('home')}" aria-label="CA Seguridad — Inicio"><img src="${c.asset('assets/img/logo-ca.png')}" alt="" width="40" height="40"><span>CA Seguridad<small>Prevención &amp; Seguridad</small></span></a>
  <nav aria-label="Principal"><ul class="nav">
    ${nav('about', 'Sobre nosotros')}
    <li class="has-dd"><a class="nl" href="${c.href('services')}"${key === 'services' ? ' aria-current="page"' : ''}>Servicios ${CHEV}</a>
      <div class="dd"><div class="dd__box">${SERVICES.map((s) => `<a href="${c.href(s.key)}"><i>${s.n}</i>${s.name}</a>`).join('')}</div></div></li>
    ${nav('clients', 'Clientes')}
    ${nav('careers', 'Únete')}
  </ul></nav>
  <a class="btn btn--solid cta" href="${c.href('contact')}"><span>Contáctenos</span>${AR}</a>
  <button class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="mmenu"><span></span><span></span><span></span></button>
</div></header>
<div class="mmenu" id="mmenu" aria-hidden="true">
  <nav aria-label="Móvil">
    <a href="${c.href('about')}"><i>01</i>Sobre nosotros</a>
    <div><a href="${c.href('services')}"><i>02</i>Servicios</a><div class="sub">${SERVICES.map((s) => `<a href="${c.href(s.key)}">${s.name}</a>`).join('')}</div></div>
    <a href="${c.href('clients')}"><i>03</i>Clientes</a>
    <a href="${c.href('careers')}"><i>04</i>Únete a nosotros</a>
    <a href="${c.href('contact')}"><i>05</i>Contáctenos</a>
  </nav>
  <div class="mf"><span>Balmaceda 173, Chile</span><a href="tel:+56971408026">+56 9 7140 8026</a><a href="mailto:ca@caseguridad.cl">ca@caseguridad.cl</a></div>
</div>
<main id="main">
${body(c)}
</main>
<footer class="ftr" role="contentinfo"><div class="wrap">
  <div class="ftr__top">
    <div><a class="brand" href="${c.href('home')}"><img src="${c.asset('assets/img/logo-ca.png')}" alt="CA Seguridad" width="56" height="56"><span>CA Seguridad<small>Prevención &amp; Seguridad</small></span></a>
      <p>El éxito de tu empresa comienza con la seguridad de los trabajadores y sus instalaciones.</p></div>
    <div><h4>Navegación</h4><ul><li><a href="${c.href('home')}">Inicio</a></li><li><a href="${c.href('about')}">Sobre nosotros</a></li><li><a href="${c.href('services')}">Nuestros servicios</a></li><li><a href="${c.href('clients')}">Nuestros clientes</a></li><li><a href="${c.href('careers')}">Trabaja con nosotros</a></li><li><a href="${c.href('contact')}">Contacto</a></li></ul></div>
    <div><h4>Servicios</h4><ul>${SERVICES.map((s) => `<li><a href="${c.href(s.key)}">${s.name}</a></li>`).join('')}</ul></div>
    <div><h4>Contacto</h4><ul><li>Balmaceda 173, Chile</li><li><a href="tel:+56971408026">+56 9 7140 8026</a></li><li><a href="tel:2310879">2310879</a></li><li><a href="mailto:ca@caseguridad.cl">ca@caseguridad.cl</a></li><li><a href="https://caseguridad.cl">caseguridad.cl</a></li></ul></div>
  </div>
  <div class="ftr__word" aria-hidden="true">CA SEGURIDAD</div>
  <div class="ftr__bot"><span>© <span id="yr">2026</span> CA Seguridad · Prevención &amp; Seguridad. Todos los derechos reservados.</span><span>Prevención de riesgos · Medio ambiente · Seguridad privada integral</span></div>
</div></footer>
<script src="${LOCAL_GSAP ? c.asset('assets/vendor/gsap/gsap.min.js') : 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js'}" defer></script>
<script src="${LOCAL_GSAP ? c.asset('assets/vendor/gsap/ScrollTrigger.min.js') : 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js'}" defer></script>
<script src="${c.asset('js/main.js')}" defer></script>
</body>
</html>`;
  return html;
}

const orgSchema = () => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'CA Seguridad', alternateName: 'Prevención & Seguridad', url: SITE, logo: SITE + '/assets/img/logo-ca.png', email: 'ca@caseguridad.cl', telephone: '+56971408026', address: { '@type': 'PostalAddress', streetAddress: 'Balmaceda 173', addressCountry: 'CL' }, description: 'Prevención de riesgos laborales, seguridad industrial, seguridad privada integral, higiene industrial, ergonomía, asesorías y medio ambiente.' })}</script>`;

const contactForm = (id = 'f1', light = false) => `
<form class="f" data-form data-endpoint="${FORM_ENDPOINT}" novalidate aria-label="Formulario de contacto">
  <input type="hidden" name="_subject" value="Nuevo mensaje desde caseguridad.cl"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false">
  <div class="hp" aria-hidden="true"><label>No completar<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>
  <div class="fr">
    <div class="fld"><label for="${id}n">Tu nombre</label><input id="${id}n" name="nombre" autocomplete="name" required><span class="err" role="alert"></span></div>
    <div class="fld"><label for="${id}e">Tu email</label><input id="${id}e" type="email" name="email" autocomplete="email" required><span class="err" role="alert"></span></div>
  </div>
  <div class="fr">
    <div class="fld"><label for="${id}t">Teléfono (opcional)</label><input id="${id}t" type="tel" name="telefono" autocomplete="tel"><span class="err" role="alert"></span></div>
    <div class="fld"><label for="${id}a">Asunto</label><input id="${id}a" name="asunto"><span class="err" role="alert"></span></div>
  </div>
  <div class="fld"><label for="${id}m">Tu mensaje</label><textarea id="${id}m" name="mensaje" required></textarea><span class="err" role="alert"></span></div>
  <div><button class="btn btn--solid" type="submit"><span>Enviar mensaje</span>${AR}</button></div>
  <p class="fnote">Tus datos se usan solo para responder tu consulta.</p>
  <div class="fstatus" role="status" aria-live="polite"></div>
</form>`;

const svcMedia = (s, extra) => (has(`public/assets/img/servicios/${s.key}.jpg`) ? `<img class="photo" src="@@PRE@@assets/img/servicios/${s.key}.jpg" alt="${esc(s.name)} — CA Seguridad" loading="lazy">` : '');

/* ============ PÁGINAS ============ */
const pages = {};

pages.home = {
  title: 'CA Seguridad — Prevención de riesgos, seguridad industrial y seguridad privada integral',
  desc: 'CA Seguridad: prevención de riesgos laborales, seguridad industrial, higiene industrial, ergonomía, asesorías y seguridad privada integral. El éxito de tu empresa comienza con la seguridad de tus trabajadores.',
  schema: orgSchema(),
  body: (c) => `
<section class="hero" id="inicio" aria-label="Presentación">
  <div class="hero__bg" aria-hidden="true">
    ${has('public/assets/media/hero.mp4') ? `<video class="hero__vid" autoplay muted loop playsinline preload="metadata"${has('public/assets/media/hero-poster.jpg') ? ` poster="${c.asset('assets/media/hero-poster.jpg')}"` : ''}><source src="${c.asset('assets/media/hero.mp4')}" type="video/mp4"></video>` : ''}
    <canvas id="heroCanvas"></canvas><div class="hero__shade"></div>
  </div>
  <svg class="hero__corners" viewBox="0 0 400 400" aria-hidden="true"><path d="M2 398V2H398"/><path d="M2 398V78H322"/><path d="M2 398V154H246"/><path class="w" d="M2 398V120H284"/><path class="w" d="M2 398V196H208"/></svg>
  <div class="wrap hero__in">
    <span class="tag">Prevención &amp; Seguridad</span>
    <h1 class="h1">El éxito de tu empresa comienza con la <span class="red">seguridad</span> de tus trabajadores y sus instalaciones.</h1>
    <p class="lead">Prevención de riesgos laborales, medio ambiente y seguridad privada integral, con un servicio flexible que se adapta a cada cliente.</p>
    <div class="hero__cta"><a class="btn btn--solid" href="#servicios"><span>Conoce nuestros servicios</span>${AR}</a><a class="btn btn--ghost" href="${c.href('contact')}"><span>Contáctanos</span>${AR}</a></div>
  </div>
  <div class="hero__meta" aria-hidden="true"><span>Balmaceda 173 · Chile</span><span>Prevención · Seguridad · Medio ambiente</span></div>
  <a class="scroll-ind" href="#nosotros" aria-label="Desplazarse hacia abajo"><span>Scroll</span><i></i></a>
</section>

<section class="sec light" id="nosotros"><div class="wrap about">
  <div class="about__txt">
    <span class="tag">Sobre nosotros</span>
    <h2 class="h2" data-split>Llamamos a la conciencia basados en la consecuencia.</h2>
    <p class="lead" data-reveal>Somos especialistas en prevención de riesgos laborales, medio ambiente y seguridad privada integral. Nuestro servicio es flexible y se adapta a las necesidades de cada cliente, apoyado en formación multidisciplinaria, investigación y la experiencia de nuestro equipo.</p>
    <div data-reveal><a class="link" href="${c.href('about')}">Conoce a CA Seguridad ${AR}</a></div>
  </div>
  <div class="frame" data-mask>${artBox('corners')}</div>
</div></section>

<section class="sec" id="servicios"><div class="wrap">
  <div class="sec-head"><span class="tag">Nuestros servicios</span><h2 class="h2" data-split>Seis áreas.<br><span class="thin">Una sola protección.</span></h2></div>
  <div class="svc">
    <ul class="svc__list">${SERVICES.map((s) => `
      <li class="svc__item"><a href="${c.href(s.key)}"><i>${s.n}</i><h3>${s.name}</h3><span class="go" aria-hidden="true"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 7h12M8 2l5 5-5 5"/></svg></span><p>${s.short}</p></a></li>`).join('')}
    </ul>
    <div class="svc__vis" aria-hidden="true">${SERVICES.map((s) => `<div class="slide">${artBox(s.kind)}${svcMedia(s).replace('@@PRE@@', c.pre)}</div>`).join('')}<div class="cap"><span>CA Seguridad</span><b>01 / 06</b></div></div>
  </div>
</div></section>

<section class="sec light" id="especializacion"><div class="wrap">
  <div class="sec-head"><span class="tag">Especialización</span><h2 class="h2" data-split>Conocimiento técnico para cada riesgo.</h2></div>
  <div class="spec">${SPEC.map(([t, p], i) => `<div data-reveal><i>0${i + 1}</i><h3 class="h3">${t}</h3><p>${p}</p></div>`).join('')}</div>
  <div class="creds" data-reveal><span><b>Asesores</b> en seguridad privada integral (tecnológica, física y cibernética)</span><span><b>Ingenieros</b> en prevención de riesgos y medio ambiente</span><span><b>Registro</b> Ministerio de Salud de Chile · ACO/P1389</span><span><b>Diplomados</b> en seguridad privada registrados ante OS10</span></div>
</div></section>

<section class="aerial" aria-label="Vigilancia aérea">
  ${artBox('aerial')}<div class="aerial__shade"></div>
  <div class="wrap aerial__in"><span class="tag">Vigilancia aérea</span><h2 class="h2" data-split>Mirada aérea sobre grandes espacios.</h2><p class="lead" data-reveal>Monitoreo de grandes espacios con drones de largo alcance, con imágenes aéreas y video en tiempo real.</p><div data-reveal><a class="btn btn--ghost" href="${c.href('seguridad-integral')}"><span>Seguridad integral</span>${AR}</a></div></div>
</section>

<section class="sec light" id="clientes"><div class="wrap">
  <div class="sec-head"><span class="tag">Nuestros clientes</span><h2 class="h2" data-split>Empresas que confían<br><span class="thin">en nuestra prevención.</span></h2></div>
  ${clientsGrid()}
  <div style="margin-top:44px" data-reveal><a class="link" href="${c.href('clients')}">Ver todos los clientes ${AR}</a></div>
</div></section>

<section class="sec vm" id="vision"><div class="vm__big" aria-hidden="true">CA</div><div class="wrap" style="position:relative">
  <div class="sec-head"><span class="tag">Visión y misión</span></div>
  <div class="vm__row"><h3 class="h3 red">Visión</h3><p class="vm__txt">Liderar el mercado en Prevención de Riesgos, Medio Ambiente y Seguridad Privada Integral, reconocidos por nuestra especialización y nuestros estándares de control.</p></div>
  <div class="vm__row"><h3 class="h3 red">Misión</h3><p class="vm__txt">Asesorar con un servicio de calidad en prevención de riesgos, medio ambiente y seguridad privada integral, generando confianza y satisfacción, y resguardando personas, procesos y bienes, bajo un sistema de gestión de calidad e innovación permanente.</p></div>
</div></section>

<section class="band" id="unete">${cornerBand()}<div class="wrap band__in"><div><span class="tag" style="color:#fff">Trabaja con nosotros</span><h2 class="h2" data-split style="margin-top:22px">Únete a nuestro equipo.</h2></div><a class="btn btn--ghost" href="${c.href('careers')}"><span>Postular aquí</span>${AR}</a></div></section>

<section class="sec dark2" id="contacto"><div class="wrap contact">
  <div class="contact__info">
    <span class="tag">Contacto</span><h2 class="h2" data-split>Hablemos de tu seguridad.</h2>
    ${contactInfo(true)}
  </div>
  <div data-reveal>${contactForm('h')}</div>
</div></section>`,
};

function clientsGrid() {
  return `<div class="clients">${CLIENTS.map((cl) => `<div class="cl"><img src="${cl.src}" alt="Logo ${esc(cl.name)}" loading="lazy" onerror="this.parentNode.classList.add('noimg')"><span>${cl.name}</span></div>`).join('')}</div>`;
}
function cornerBand() { return `<svg viewBox="0 0 400 400" aria-hidden="true"><path d="M2 398V2H398"/><path d="M2 398V78H322"/><path d="M2 398V154H246"/><path d="M2 398V230H170"/></svg>`; }
function contactInfo(wa) {
  return `<div class="ci"><small>Dirección</small><span>Balmaceda 173, Chile</span></div>
    <div class="ci"><small>Teléfono</small><a href="tel:+56971408026">+56 9 7140 8026</a><a href="tel:2310879">2310879</a></div>
    <div class="ci"><small>Correo electrónico</small><a href="mailto:ca@caseguridad.cl">ca@caseguridad.cl</a></div>
    ${wa ? `<a class="btn wa" href="${WA}" target="_blank" rel="noopener"><span>Escríbenos por WhatsApp</span>${AR}</a>` : ''}`;
}

pages.about = {
  title: 'Sobre nosotros — CA Seguridad',
  desc: 'Asesoría integral en prevención de riesgos laborales, sustentabilidad, medio ambiente y seguridad privada. Conoce la visión y misión de CA Seguridad.',
  body: (c) => `
${phero('Sobre nosotros', 'Quiénes somos', 'Asesoría integral en prevención de riesgos laborales, sustentabilidad y medio ambiente, junto con seguridad privada.', 'corners', c)}
<section class="sec light"><div class="wrap intro"><span class="tag">Propuesta</span><div style="display:grid;gap:34px"><p class="big" data-reveal>El éxito de tu empresa comienza con la seguridad de los trabajadores y sus instalaciones.</p><p class="lead" data-reveal>Llamamos a la conciencia basados en la consecuencia. Nuestro servicio es flexible y se adapta a las necesidades de cada cliente, apoyado en formación multidisciplinaria, investigación y la experiencia de nuestro equipo.</p></div></div></section>
<section class="sec"><div class="wrap"><div class="sec-head"><span class="tag">Especialización</span><h2 class="h2" data-split>Un equipo con respaldo técnico.</h2></div>
  <div class="spec" style="--x:0">${SPEC.map(([t, p], i) => `<div data-reveal><i>0${i + 1}</i><h3 class="h3">${t}</h3><p style="color:var(--mute)">${p}</p></div>`).join('')}</div>
  <div class="creds" style="border-color:var(--line);color:var(--mute)" data-reveal><span><b style="color:#fff">Asesores</b> en seguridad privada integral (tecnológica, física y cibernética)</span><span><b style="color:#fff">Ingenieros</b> en prevención de riesgos y medio ambiente</span><span><b style="color:#fff">Registro</b> Ministerio de Salud de Chile · ACO/P1389</span><span><b style="color:#fff">Diplomados</b> en seguridad privada registrados ante OS10</span></div></div>
  <style>.sec .spec>div{border-color:var(--line)!important}.sec .spec{border-color:var(--line)}.sec .spec h3{color:#fff}</style></section>
<section class="sec dark2 vm"><div class="vm__big" aria-hidden="true">CA</div><div class="wrap" style="position:relative"><div class="sec-head"><span class="tag">Visión y misión</span></div>
  <div class="vm__row"><h3 class="h3 red">Visión</h3><p class="vm__txt">Liderar el mercado en Prevención de Riesgos, Medio Ambiente y Seguridad Privada Integral, reconocidos por nuestra especialización y nuestros estándares de control.</p></div>
  <div class="vm__row"><h3 class="h3 red">Misión</h3><p class="vm__txt">Asesorar con un servicio de calidad en prevención de riesgos, medio ambiente y seguridad privada integral, generando confianza y satisfacción, y resguardando personas, procesos y bienes, bajo un sistema de gestión de calidad e innovación permanente.</p></div></div></section>
${ctaBand(c, 'Conversemos sobre tu empresa.')}`,
};

function phero(h1, tag, lead, kind, c, crumbMid) {
  return `<section class="phero">${artBox(kind).replace('xMidYMid slice','xMaxYMid slice')}<div class="hero__shade"></div><div class="wrap phero__in">
  <nav class="crumbs" aria-label="Migas de pan"><a href="${c.href('home')}">Inicio</a><span>/</span>${crumbMid ? `<a href="${c.href('services')}">Servicios</a><span>/</span>` : ''}<span>${esc(tag)}</span></nav>
  <h1 class="h1">${h1}</h1><p class="lead">${lead}</p></div></section>`;
}
function ctaBand(c, text) { return `<section class="band">${cornerBand()}<div class="wrap band__in"><h2 class="h2" data-split>${text}</h2><a class="btn btn--ghost" href="${c.href('contact')}"><span>Contáctanos</span>${AR}</a></div></section>`; }

pages.services = {
  title: 'Nuestros servicios — CA Seguridad',
  desc: 'Asesorías, Ergonomía, Higiene Industrial, Prevención de Riesgos Laborales, Seguridad Industrial y Seguridad Integral.',
  body: (c) => `
${phero('Nuestros servicios', 'Servicios', 'Asesorías, ergonomía, higiene industrial, prevención de riesgos laborales, seguridad industrial y seguridad integral.', 'integral', c)}
<section class="sec"><div class="wrap"><div class="sgrid">${SERVICES.map((s) => `<article class="sg" data-reveal>${artBox(s.kind)}${svcMedia(s).replace('@@PRE@@', c.pre)}<span class="tag">${s.n}</span><h3 class="h3">${s.name}</h3><p>${s.short}</p><a class="link" href="${c.href(s.key)}">Conocer más ${AR}</a></article>`).join('')}</div></div></section>
${ctaBand(c, '¿Qué necesita tu empresa?')}`,
};

SERVICES.forEach((s, i) => {
  const next = SERVICES[(i + 1) % SERVICES.length];
  pages[s.key] = {
    title: `${s.title} — CA Seguridad`,
    desc: s.body.slice(0, 155).replace(/\s+\S*$/, '') + '…',
    ogType: 'article',
    schema: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.body, areaServed: 'CL', provider: { '@type': 'LocalBusiness', name: 'CA Seguridad', url: SITE } })}</script>`,
    body: (c) => `
${phero(s.title, s.title, s.lead, s.kind, c, true).replace('<div class="hero__shade"></div>', svcMedia(s).replace('@@PRE@@', c.pre) + '<div class="hero__shade"></div>')}
<section class="sec light"><div class="wrap intro"><div><span class="tag">Servicio ${s.n}</span></div><div style="display:grid;gap:34px"><p class="big" data-reveal>${s.body}</p></div></div></section>
<section class="sec light" style="padding-top:0"><div class="wrap intro"><div><span class="tag">Actividades y alcances</span></div><ul class="acts">${s.acts.map((a, k) => `<li data-reveal><i>${String(k + 1).padStart(2, '0')}</i><span>${a}</span></li>`).join('')}</ul></div></section>
${s.key === 'seguridad-integral' ? `<section class="aerial" aria-label="Vigilancia aérea">${artBox('aerial')}<div class="aerial__shade"></div><div class="wrap aerial__in"><span class="tag">Vigilancia aérea</span><h2 class="h2" data-split>Mirada aérea sobre grandes espacios.</h2><p class="lead" data-reveal>Monitoreo de grandes espacios con drones de largo alcance, con imágenes aéreas y video en tiempo real.</p></div></section>` : ''}
${ctaBand(c, `Hablemos de ${s.name.toLowerCase()}.`)}
<a class="nextsvc" href="${c.href(next.key)}"><div class="wrap"><span class="tag">Siguiente servicio · ${next.n}</span><h2 class="h2" style="margin-top:22px">${next.name} →</h2></div></a>`,
  };
});

pages.clients = {
  title: 'Nuestros clientes — CA Seguridad',
  desc: 'Algunos de los clientes que confían en CA Seguridad: Buses JM, Exploraciones Mineras EMSA, Grupo Renault, Discentro, GEA, Agrícola AASA, Geotel, Proquimin, Rexa S.A. y Constructora FV S.A.',
  body: (c) => `${phero('Algunos de nuestros clientes', 'Clientes', 'Empresas de distintos rubros que confían en nuestra prevención y seguridad.', 'corners', c)}
<section class="sec light"><div class="wrap">${clientsGrid()}</div></section>${ctaBand(c, 'Sé parte de quienes confían en nosotros.')}`,
};

pages.careers = {
  title: 'Trabaja con nosotros — CA Seguridad',
  desc: 'Únete al equipo de CA Seguridad, especialistas en prevención de riesgos laborales, medio ambiente y seguridad privada integral.',
  body: (c) => `${phero('Únete a nuestro equipo', 'Trabaja con nosotros', 'Somos especialistas en prevención de riesgos laborales, medio ambiente y seguridad privada integral.', 'prevencion', c)}
<section class="sec light" id="postular"><div class="wrap contact">
  <div class="contact__info"><span class="tag">Postular aquí</span><h2 class="h2" data-split>Cuéntanos quién eres.</h2><p class="lead" data-reveal>Déjanos tus datos y adjunta tu currículum. También puedes escribirnos a <a class="red" href="mailto:ca@caseguridad.cl">ca@caseguridad.cl</a>.</p></div>
  <div data-reveal>
  <form class="f" data-form data-endpoint="${FORM_ENDPOINT}" novalidate aria-label="Formulario de postulación">
    <input type="hidden" name="_subject" value="Nueva postulación desde caseguridad.cl"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false">
    <div class="hp" aria-hidden="true"><label>No completar<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>
    <div class="fr"><div class="fld"><label for="cn">Nombre completo</label><input id="cn" name="nombre" autocomplete="name" required><span class="err" role="alert"></span></div>
    <div class="fld"><label for="ce">Email</label><input id="ce" type="email" name="email" autocomplete="email" required><span class="err" role="alert"></span></div></div>
    <div class="fr"><div class="fld"><label for="ct">Teléfono</label><input id="ct" type="tel" name="telefono" autocomplete="tel" required><span class="err" role="alert"></span></div>
    <div class="fld"><label for="ca">Cargo o área de interés</label><input id="ca" name="asunto" required><span class="err" role="alert"></span></div></div>
    <div class="fld"><label for="cm">Mensaje (opcional)</label><textarea id="cm" name="mensaje"></textarea><span class="err" role="alert"></span></div>
    <div class="fld"><label for="cv">Currículum (PDF, DOC o DOCX · máx. 5 MB)</label><input id="cv" type="file" name="attachment" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"><span class="err" role="alert"></span></div>
    <div><button class="btn btn--solid" type="submit"><span>Enviar postulación</span>${AR}</button></div>
    <div class="fstatus" role="status" aria-live="polite"></div>
  </form></div>
</div></section>`,
};

pages.contact = {
  title: 'Contacto — CA Seguridad',
  desc: 'Contáctanos: Balmaceda 173, Chile. Teléfono +56 9 7140 8026 · 2310879. Correo ca@caseguridad.cl. Atención al cliente CA Seguridad.',
  schema: orgSchema(),
  body: (c) => `${phero('Contáctenos', 'Contacto', 'Atención al cliente. Si prefiere contactar telefónicamente, llame al +56 9 7140 8026 o al 2310879.', 'integral', c)}
<section class="sec light"><div class="wrap contact"><div class="contact__info"><span class="tag">Atención al cliente</span>${contactInfo(true)}</div><div data-reveal>${contactForm('c')}</div></div></section>`,
};

/* ============ ESCRITURA ============ */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync('src/css', path.join(OUT, 'css'), { recursive: true });
fs.cpSync('src/js', path.join(OUT, 'js'), { recursive: true });
fs.cpSync('public/assets', path.join(OUT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
if (LOCAL_GSAP) { fs.mkdirSync(path.join(OUT, 'assets/vendor/gsap'), { recursive: true }); for (const f of ['gsap.min.js', 'ScrollTrigger.min.js']) fs.copyFileSync(GS + f, path.join(OUT, 'assets/vendor/gsap', f)); }
if (LOCAL_FONT) {
  fs.mkdirSync(path.join(OUT, 'assets/fonts'), { recursive: true });
  let css = '';
  for (const w of WEIGHTS) { const f = `inter-tight-latin-${w}-normal.woff2`; fs.copyFileSync(FD + f, path.join(OUT, 'assets/fonts', f)); css += `@font-face{font-family:'Inter Tight';font-style:normal;font-weight:${w};font-display:swap;src:url(../assets/fonts/${f}) format('woff2')}\n`; }
  fs.writeFileSync(path.join(OUT, 'css/fonts.css'), css);
}
console.log(`Recursos: GSAP ${LOCAL_GSAP ? 'local' : 'CDN'} · Tipografía ${LOCAL_FONT ? 'local' : 'Google Fonts'}`);
for (const [key, p] of Object.entries(pages)) {
  const file = MODE === 'flat' ? ROUTES[key].flat : path.join(ROUTES[key].clean, 'index.html');
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), layout({ key, ...p }));
}
if (MODE === 'clean') {
  const urls = Object.keys(ROUTES).map((k) => `  <url><loc>${SITE}/${ROUTES[k].clean}${ROUTES[k].clean ? '/' : ''}</loc><changefreq>monthly</changefreq><priority>${k === 'home' ? '1.0' : '0.8'}</priority></url>`).join('\n');
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
}
console.log(`OK ${MODE}: ${Object.keys(pages).length} páginas -> ${OUT}/`);
