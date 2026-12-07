# CA Seguridad — Sitio web corporativo

Rediseño de [caseguridad.cl](https://caseguridad.cl): sitio estático multipágina (inicio + 11 páginas internas) con animaciones de scroll, formularios con envío real y SEO.

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 + CSS3 (sin framework) | Estructura y sistema visual (`src/css/main.css`) |
| JavaScript (ES2015+, sin build) | Interacciones, menú, formularios (`src/js/main.js`) |
| [GSAP 3 + ScrollTrigger](https://gsap.com) | Motion design y animaciones de scroll |
| Canvas 2D | Fondo animado del hero |
| SVG inline | Arte de cada servicio y logo |
| Inter Tight | Tipografía |
| Node.js ≥ 18 | Generador de páginas (`scripts/build.mjs`), sin dependencias de compilación |
| FormSubmit | Envío de formularios a `ca@caseguridad.cl` |
| GitHub Actions + Pages | Publicación automática |

No usa React, Vite ni Three.js: no hacen falta para este sitio.

## Estructura

```
ca-seguridad-web/
├── src/
│   ├── css/main.css          # estilos
│   └── js/main.js            # animaciones, menú, formularios
├── public/
│   └── assets/
│       ├── img/              # logo-ca.png, favicon.png
│       │   ├── servicios/    # (opcional) <slug>.jpg → foto por servicio
│       │   └── clientes/     # (opcional) logos de clientes autoalojados
│       └── media/            # (opcional) hero.mp4 + hero-poster.jpg
├── scripts/
│   ├── build.mjs             # genera las 12 páginas + sitemap + robots
│   ├── serve.mjs             # servidor local sin dependencias
│   └── check.mjs             # verifica enlaces y recursos
├── .github/workflows/deploy.yml   # publicación en GitHub Pages (manual)
├── package.json
└── dist/                     # sitio generado (se crea con `npm run build`)
```

## Archivo único `index.html` (vista previa)

Si ya subiste a la raíz del repositorio un `index.html` autocontenido (con las 12 páginas dentro), GitHub Pages lo publica tal cual con *Deploy from a branch → main → / (root)*. El resto de las carpetas de este proyecto es el código fuente: sirve para editar el sitio y regenerar ese archivo con `npm run bundle` (queda en `bundle/index.html`).

## Instalar y ejecutar

Requisitos: [Node.js 18 o superior](https://nodejs.org).

```bash
npm install      # descarga GSAP y la tipografía para publicarlos dentro del sitio
npm start        # genera el sitio y lo abre en http://localhost:5173
```

Otros comandos: `npm run build` (genera `dist/`), `npm run check` (revisa enlaces), `npm test` (build + revisión).

> Sin `npm install` el sitio igualmente funciona: carga GSAP desde cdnjs y la tipografía desde Google Fonts.
> Con `npm install` ambos se copian a `dist/assets/` y el sitio queda 100 % autónomo.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube el proyecto:
   ```bash
   git init && git add . && git commit -m "Sitio CA Seguridad"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git push -u origin main
   ```
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Ejecuta el workflow desde la pestaña **Actions → Publicar en GitHub Pages → Run workflow** (es manual). Genera `dist/`, genera `dist/` y publica en `https://TU-USUARIO.github.io/TU-REPO/`.

Las rutas son relativas, por lo que funciona tanto en `usuario.github.io/repo/` como en un dominio propio. Para usar `caseguridad.cl`, agrega un archivo `public/CNAME` con el dominio y configúralo en Settings → Pages.

**Hosting tradicional (cPanel, etc.):** ejecuta `npm run build` y sube el contenido de `dist/`.

## Imágenes y video del hero (recomendado)

El hero y los servicios usan arte generativo. Para fotografía/video profesional, agrega estos archivos y vuelve a ejecutar `npm run build`; se incorporan automáticamente:

- `public/assets/media/hero.mp4` (y `hero-poster.jpg`) — video de fondo del hero (≤ 8 MB, sin audio).
- `public/assets/img/servicios/<slug>.jpg` con `<slug>`: `asesorias`, `ergonomia`, `higiene-industrial`, `prevencion-de-riesgos-laborales`, `seguridad-industrial`, `seguridad-integral`.

## Formularios

Contacto y postulación envían a **ca@caseguridad.cl** mediante FormSubmit. **El primer envío genera un correo de activación en esa casilla; hay que confirmarlo una vez.** Si el envío falla, el formulario ofrece alternativa por correo y teléfono.

## Logos de clientes

Se cargan desde `caseguridad.cl/cl/wp-content/uploads/2024/08/`. Si el sitio antiguo se da de baja, descárgalos a `public/assets/img/clientes/` y actualiza las rutas en `scripts/build.mjs` (constante `CLIENTS`). Mientras no carguen, se muestra el nombre del cliente.

## Contenido

Servicios, clientes, datos de contacto y credenciales provienen del sitio original. Los textos de visión y misión son un resumen del original: confirmarlos con el cliente antes de publicar.
