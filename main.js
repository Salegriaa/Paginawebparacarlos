/* CA Seguridad — motion system (GSAP + ScrollTrigger) y UI */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = window.matchMedia('(pointer: coarse)').matches;
  var small = window.matchMedia('(max-width: 780px)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var hasG = !!(window.gsap && window.ScrollTrigger) && !reduce;
  if (!hasG) { root.classList.remove('has-gsap'); if (!reduce) root.classList.add('reveal-fallback'); }

  /* ---------- header ---------- */
  var hdr = $('.hdr'), lastY = 0;
  function onScroll() {
    var y = window.scrollY || 0;
    hdr.classList.toggle('is-solid', y > 40);
    hdr.classList.toggle('is-hidden', y > 420 && y > lastY + 6 && !d.body.classList.contains('menu-open'));
    if (y < lastY - 6 || y < 420) hdr.classList.remove('is-hidden');
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- menú móvil ---------- */
  var burger = $('.burger'), mm = $('.mmenu');
  function setMenu(o) {
    d.body.classList.toggle('menu-open', o);
    burger.setAttribute('aria-expanded', o ? 'true' : 'false');
    mm.setAttribute('aria-hidden', o ? 'false' : 'true');
    if (o) hdr.classList.remove('is-hidden');
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(!d.body.classList.contains('menu-open')); });
    $$('a', mm).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.matchMedia('(min-width: 1081px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });
  }

  /* ---------- servicios: índice interactivo ---------- */
  var items = $$('.svc__item'), slides = $$('.svc__vis .slide');
  function setSvc(i) {
    items.forEach(function (it, k) { it.classList.toggle('on', k === i); });
    slides.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    var c = $('.svc__vis .cap b'); if (c) c.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
  }
  if (items.length) {
    items.forEach(function (it, i) {
      var a = $('a', it);
      it.addEventListener('mouseenter', function () { if (!coarse) setSvc(i); });
      a.addEventListener('focus', function () { setSvc(i); });
    });
    setSvc(0);
  }

  /* ---------- hero: canvas de partículas ---------- */
  var cv = $('#heroCanvas');
  if (cv && cv.getContext) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, P = [], dpr = Math.min(window.devicePixelRatio || 1, 1.5), mx = 0, my = 0, tx = 0, ty = 0, vis = true, t0 = 0;
    var N = small ? 38 : 82;
    function size() {
      var r = cv.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      P = []; for (var i = 0; i < N; i++) P.push({ x: Math.random() * W, y: Math.random() * H, z: .3 + Math.random() * .9, vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18, r: Math.random() < .12 });
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      mx += (tx - mx) * .05; my += (ty - my) * .05;
      // rejilla fina
      ctx.strokeStyle = 'rgba(255,255,255,.04)'; ctx.lineWidth = 1;
      var gs = small ? 64 : 96, ox = (-mx * 14) % gs, oy = (-my * 14) % gs;
      ctx.beginPath();
      for (var x = ox; x < W; x += gs) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (var y = oy; y < H; y += gs) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
      // línea de escaneo
      var sy = ((t * .00004) % 1) * (H + 200) - 100;
      var g = ctx.createLinearGradient(0, sy - 90, 0, sy + 90);
      g.addColorStop(0, 'rgba(225,0,0,0)'); g.addColorStop(.5, 'rgba(225,0,0,.10)'); g.addColorStop(1, 'rgba(225,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, sy - 90, W, 180);
      // partículas
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.x += p.vx * p.z; p.y += p.vy * p.z;
        if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20; if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
        var px = p.x + mx * 26 * p.z, py = p.y + my * 26 * p.z;
        for (var j = i + 1; j < P.length; j++) {
          var q = P[j], qx = q.x + mx * 26 * q.z, qy = q.y + my * 26 * q.z, dx = px - qx, dy = py - qy, dd = dx * dx + dy * dy, m = small ? 120 : 160;
          if (dd < m * m) { ctx.strokeStyle = 'rgba(255,255,255,' + (0.1 * (1 - Math.sqrt(dd) / m)) + ')'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx, qy); ctx.stroke(); }
        }
        ctx.fillStyle = p.r ? 'rgba(255,42,31,.95)' : 'rgba(255,255,255,' + (.25 + p.z * .35) + ')';
        ctx.beginPath(); ctx.arc(px, py, p.r ? 2.2 : 1.2 * p.z + .4, 0, 6.283); ctx.fill();
      }
    }
    function loop(t) { if (vis) draw(t); requestAnimationFrame(loop); }
    size(); window.addEventListener('resize', function () { clearTimeout(size.t); size.t = setTimeout(size, 200); });
    if (!coarse) window.addEventListener('pointermove', function (e) { tx = e.clientX / window.innerWidth - .5; ty = e.clientY / window.innerHeight - .5; }, { passive: true });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(cv);
    if (reduce) draw(0); else requestAnimationFrame(loop);
  }

  /* ---------- video hero opcional ---------- */
  var hv = $('.hero__vid');
  if (hv) { hv.addEventListener('error', function () { hv.remove(); }, true); $$('source', hv).forEach(function (s) { s.addEventListener('error', function () { if (hv.parentNode) hv.remove(); }); }); if (small && hv.parentNode) hv.removeAttribute('autoplay'); }

  /* ---------- helpers de texto ---------- */
  function splitWords(el) {
    if (el.dataset.done) return $$('.w>span', el);
    var nodes = Array.prototype.slice.call(el.childNodes), frag = d.createDocumentFragment();
    nodes.forEach(function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (tk) {
          if (!tk) return;
          if (/^\s+$/.test(tk)) { frag.appendChild(d.createTextNode(' ')); return; }
          var w = d.createElement('span'); w.className = 'w'; var s = d.createElement('span'); s.textContent = tk; w.appendChild(s); frag.appendChild(w);
        });
      } else if (n.nodeType === 1) {
        var inner = n.cloneNode(false);
        n.textContent.split(/(\s+)/).forEach(function (tk) {
          if (!tk) return;
          if (/^\s+$/.test(tk)) { inner.appendChild(d.createTextNode(' ')); return; }
          var w = d.createElement('span'); w.className = 'w'; var s = d.createElement('span'); s.textContent = tk; w.appendChild(s); inner.appendChild(w);
        });
        frag.appendChild(inner);
      }
    });
    el.textContent = ''; el.appendChild(frag); el.classList.add('split'); el.dataset.done = '1';
    return $$('.w>span', el);
  }

  /* ---------- animaciones ---------- */
  if (hasG) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power3.out' });
    ScrollTrigger.config({ ignoreMobileResize: true });

    // preparar trazos
    function prepDraw(p) { var l = p.getTotalLength ? p.getTotalLength() : 1200; p.style.strokeDasharray = l; p.style.strokeDashoffset = l; return l; }

    // --- hero intro ---
    var hero = $('.hero');
    if (hero) {
      var tl = gsap.timeline({ delay: .15 });
      var cps = $$('.hero__corners path');
      cps.forEach(function (p) { prepDraw(p); });
      var h1w = splitWords($('.hero h1'));
      gsap.set(h1w, { yPercent: 115 });
      gsap.set(['.hero .tag', '.hero .lead', '.hero__cta .btn', '.hero__meta', '.scroll-ind'], { opacity: 0, y: 24 });
      tl.to(cps, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', stagger: .18 }, 0)
        .to('.hero .tag', { opacity: 1, y: 0, duration: .9 }, .35)
        .to(h1w, { yPercent: 0, duration: 1.15, stagger: .055, ease: 'power4.out' }, .5)
        .to('.hero .lead', { opacity: 1, y: 0, duration: 1 }, 1.2)
        .to('.hero__cta .btn', { opacity: 1, y: 0, duration: .9, stagger: .12 }, 1.35)
        .to(['.hero__meta', '.scroll-ind'], { opacity: 1, y: 0, duration: 1, stagger: .15 }, 1.6);
      if (!small) {
        gsap.to('.hero__corners', { scale: 1.22, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to('.hero__in', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      }
    }

    // --- cabecera de páginas internas ---
    var ph = $('.phero');
    if (ph) {
      var t2 = gsap.timeline({ delay: .1 }), pw = splitWords($('.phero h1'));
      gsap.set(pw, { yPercent: 115 }); gsap.set(['.phero .crumbs', '.phero .lead'], { opacity: 0, y: 20 });
      t2.to('.phero .crumbs', { opacity: 1, y: 0, duration: .8 }, .1).to(pw, { yPercent: 0, duration: 1.1, stagger: .07, ease: 'power4.out' }, .25).to('.phero .lead', { opacity: 1, y: 0, duration: .9 }, .9);
      $$('.phero .art .draw').forEach(function (p) { var l = prepDraw(p); gsap.to(p, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', delay: .2 }); });
    }

    // --- titulares por palabra ---
    $$('[data-split]').forEach(function (el) {
      var w = splitWords(el); gsap.set(w, { yPercent: 115 });
      gsap.to(w, { yPercent: 0, duration: 1.1, stagger: .05, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
    });

    // --- reveals ---
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%', once: true,
      onEnter: function (els) { gsap.fromTo(els, { opacity: 0, y: 42 }, { opacity: 1, y: 0, duration: 1.05, stagger: .1, overwrite: true }); }
    });
    $$('[data-fade]').forEach(function (el) { gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.4, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }); });

    // --- máscaras de imagen ---
    $$('[data-mask]').forEach(function (el) {
      var inner = $('.art,.photo,svg', el);
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
        .to(el, { clipPath: 'inset(0 0 0% 0)', duration: 1.5, ease: 'power4.inOut' })
        .fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.9, ease: 'power3.out' }, 0);
    });

    // --- parallax moderado ---
    if (!small) $$('[data-parallax]').forEach(function (el) {
      var s = parseFloat(el.dataset.parallax) || 8;
      gsap.fromTo(el, { yPercent: -s }, { yPercent: s, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // --- trazos con scroll ---
    $$('[data-draw]').forEach(function (g) {
      var ps = $$('path,rect,circle', g); ps.forEach(prepDraw);
      gsap.to(ps, { strokeDashoffset: 0, ease: 'none', stagger: .15, scrollTrigger: { trigger: g, start: 'top 85%', end: 'bottom 40%', scrub: .6 } });
    });

    // --- índice de servicios ---
    $$('.svc__item').forEach(function (it) {
      gsap.from(it, { opacity: 0, y: 36, duration: 1, scrollTrigger: { trigger: it, start: 'top 92%', once: true } });
    });

    // --- visión / misión: palabras que se encienden ---
    $$('.vm__txt').forEach(function (el) {
      var txt = el.textContent.trim().split(/\s+/); el.textContent = '';
      txt.forEach(function (w) { var s = d.createElement('span'); s.className = 'wd'; s.textContent = w + ' '; el.appendChild(s); });
      gsap.to($$('.wd', el), { color: '#fff', stagger: .1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: .5 } });
    });
    var vb = $('.vm__big'); if (vb && !small) gsap.fromTo(vb, { yPercent: 10 }, { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.vm', start: 'top bottom', end: 'bottom top', scrub: true } });

    // --- clientes ---
    var cls = $$('.cl');
    if (cls.length) { gsap.from(cls, { opacity: 0, y: 30, duration: .9, stagger: { each: .06, from: 'start' }, scrollTrigger: { trigger: '.clients', start: 'top 85%', once: true } }); }

    // --- footer ---
    var fw = $('.ftr__word'); if (fw) gsap.from(fw, { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: fw, start: 'top 100%', once: true } });

    // --- banda: esquinas ---
    var bp = $('.band svg'); if (bp && !small) gsap.fromTo(bp, { xPercent: 8, rotate: -4 }, { xPercent: -6, rotate: 3, ease: 'none', scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'bottom top', scrub: true } });

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  }

  /* ---------- anclas suaves con compensación ---------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var t = $(id); if (!t) return; e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 40, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---------- formularios con validación y envío real ---------- */
  var MAIL = 'ca@caseguridad.cl';
  $$('form[data-form]').forEach(function (form) {
    var status = $('.fstatus', form), btn = $('button[type=submit]', form);
    function setErr(f, msg) {
      var box = f.closest('.fld'), er = $('.err', box); if (er) er.textContent = msg || '';
      f.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
    function check(f) {
      var v = (f.value || '').trim(), n = f.name;
      if (f.required && !v && f.type !== 'file') return 'Este campo es obligatorio.';
      if (n === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Ingresa un correo válido.';
      if (n === 'telefono' && v && !/^[+\d][\d\s()\-]{6,}$/.test(v)) return 'Ingresa un teléfono válido.';
      if (n === 'nombre' && v.length < 2) return 'Ingresa tu nombre.';
      if (n === 'mensaje' && f.required && v.length < 10) return 'Cuéntanos un poco más (mínimo 10 caracteres).';
      if (f.type === 'file' && f.files && f.files[0]) {
        var fl = f.files[0]; if (fl.size > 5 * 1024 * 1024) return 'El archivo no puede superar 5 MB.';
        if (!/\.(pdf|docx?|png|jpe?g)$/i.test(fl.name)) return 'Formato permitido: PDF, DOC, DOCX, JPG o PNG.';
      }
      return '';
    }
    var fields = $$('input:not([type=hidden]):not(.hp input),textarea,select', form).filter(function (f) { return !f.closest('.hp'); });
    fields.forEach(function (f) { f.addEventListener('blur', function () { setErr(f, check(f)); }); f.addEventListener('input', function () { if (f.getAttribute('aria-invalid') === 'true') setErr(f, check(f)); }); });
    function say(msg, ok) { status.className = 'fstatus show' + (ok ? ' ok' : ''); status.innerHTML = msg; status.focus && status.setAttribute('tabindex', '-1'); status.focus({ preventScroll: false }); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if ($('.hp input', form) && $('.hp input', form).value) return; // honeypot
      var bad = null; fields.forEach(function (f) { var m = check(f); setErr(f, m); if (m && !bad) bad = f; });
      if (bad) { bad.focus(); return; }
      var fd = new FormData(form); btn.disabled = true; var lbl = btn.firstElementChild; var old = lbl.textContent; lbl.textContent = 'Enviando…';
      fetch(form.dataset.endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || j.success === 'false' || j.success === false) throw new Error(j.message || 'error'); return j; }); })
        .then(function () { form.reset(); say('<strong>¡Mensaje enviado!</strong> Gracias por escribirnos. Te responderemos a la brevedad.', true); })
        .catch(function () {
          var subj = encodeURIComponent((fd.get('asunto') || 'Contacto desde caseguridad.cl') + ''), body = encodeURIComponent('Nombre: ' + (fd.get('nombre') || '') + '\nCorreo: ' + (fd.get('email') || '') + '\nTeléfono: ' + (fd.get('telefono') || '') + '\n\n' + (fd.get('mensaje') || ''));
          say('No pudimos enviar el formulario en este momento. Puedes <a class="link" href="mailto:' + MAIL + '?subject=' + subj + '&body=' + body + '">escribirnos por correo</a> o llamar al <a class="link" href="tel:+56971408026">+56 9 7140 8026</a>.', false);
        })
        .finally(function () { btn.disabled = false; lbl.textContent = old; });
    });
  });

  var y = $('#yr'); if (y) y.textContent = new Date().getFullYear();
})();
