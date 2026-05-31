/* =====================================================
   ALICIA BOZA — SCRIPT.JS — EDICIÓN FAUVISMO MATISSE
   =====================================================
   1. Canvas de pinceladas fauvistas (Loader + Hero)
   2. Cursor personalizado
   3. Navegación
   4. Reveal al scroll
   5. Parallax + movimiento con mouse en hero
   6. Filtros de galería
   7. Modal de proyectos
   8. Barras de herramientas
   9. Formulario
===================================================== */
'use strict';

/* ─── DATOS DE PROYECTOS PARA EL MODAL ─────────────
   *** EDITA AQUÍ LOS DATOS DE CADA PROYECTO ***   */
const PROYECTOS = {
  1: {
    titulo: 'Paisajes Urbanos',
    categoria: 'Fotografía Digital',
    año: '2024', credito: 'Fotografía: Alicia Boza',
    descripcion: 'Serie fotográfica documental sobre arquitectura y vida urbana en Lima. Un recorrido visual por los contrastes de la ciudad: lo moderno y lo antiguo, lo público y lo íntimo.',
    imagen: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85', /* *** src="images/p1.jpg" *** */
    detalles: 'Cámara: Sony A7III · Lentes: 35mm, 85mm · Edición: Lightroom & Photoshop'
  },
  2: {
    titulo: 'Retratos de Luz', categoria: 'Retrato', año: '2024', credito: 'Retrato — Estudio',
    descripcion: 'Exploración lumínica en retratos de estudio con iluminación natural filtrada.',
    imagen: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85',
    detalles: 'Cámara: Canon EOS R5 · Luz natural difusa · Postproducción: Adobe Suite'
  },
  3: {
    titulo: 'Identidad Editorial', categoria: 'Diseño Gráfico', año: '2023', credito: 'Dir. de Arte: Alicia Boza',
    descripcion: 'Diseño integral de revista y sistema gráfico para publicación cultural independiente.',
    imagen: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85',
    detalles: 'Software: InDesign, Illustrator, Photoshop · Formato: 21×28cm · 120 páginas'
  },
  4: {
    titulo: 'Documental Urbano', categoria: 'Audiovisual', año: '2023', credito: 'Dirección y edición: Alicia Boza',
    descripcion: 'Cortometraje documental que explora cultura y tradición en espacios públicos de Lima.',
    imagen: 'https://images.unsplash.com/photo-1487887235947-a955ef187fea?w=1200&q=85',
    detalles: 'Cámara: Sony FX3 · Duración: 18 min · Edición: Premiere Pro · Color: DaVinci Resolve'
  },
  5: {
    titulo: 'Película 35mm', categoria: 'Fotografía Analógica', año: '2023', credito: 'Film photography',
    descripcion: 'Serie analógica capturada en película Kodak Portra 400.',
    imagen: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200&q=85',
    detalles: 'Cámara: Canon AE-1 · Película: Kodak Portra 400 · Revelado: C-41'
  },
  6: {
    titulo: 'Ilustración Conceptual', categoria: 'Ilustración', año: '2022', credito: 'Ilustración: Alicia Boza',
    descripcion: 'Serie de ilustraciones para publicación editorial independiente. Técnica mixta digital con influencias del dibujo tradicional.',
    imagen: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=1200&q=85',
    detalles: 'Software: Illustrator, Procreate · Técnica: Mixta digital · Formato: vectorial'
  },
  7: {
    titulo: 'Corporativo Humano', categoria: 'Fotografía Corporativa', año: '2024', credito: 'Corporate photography',
    descripcion: 'Sesión fotográfica corporativa con enfoque humano y contemporáneo.',
    imagen: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&q=85',
    detalles: 'Cámara: Nikon Z6II · Luz: Strobe + natural · Edición: Lightroom'
  },
  8: {
    titulo: 'Packaging Artesanal', categoria: 'Diseño de Empaque', año: '2023', credito: 'Diseño: Alicia Boza',
    descripcion: 'Diseño completo de empaque e identidad visual para marca de productos orgánicos.',
    imagen: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85',
    detalles: 'Software: Illustrator, Photoshop · Materiales: Papel kraft, tintas vegetales'
  },
  9: {
    titulo: 'Still Life Premium', categoria: 'Fotografía de Producto', año: '2024', credito: 'Product photography',
    descripcion: 'Fotografía de producto para marca de accesorios. Composición artística donde cada pieza es tratada como objeto escultórico.',
    imagen: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=85',
    detalles: 'Cámara: Phase One · Estudio · Iluminación controlada · Postproducción: Photoshop'
  },
  10: {
    titulo: 'Post-producción', categoria: 'Edición', año: '2023', credito: 'Edición y color: Alicia Boza',
    descripcion: 'Edición y colorización de cortometraje de ficción independiente. El color como herramienta narrativa.',
    imagen: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=85',
    detalles: 'Software: Premiere Pro, DaVinci Resolve · Duración: 24 min · Formato: 4K DCI'
  }
};

/* ─── PALETA FAUVISTA ─── */
const PALETTE = {
  cobalt:  '#1A3A8F',
  emerald: '#0A7A4A',
  carmine: '#C41230',
  lemon:   '#F0D000',
  orange:  '#E86820',
  violet:  '#6B1F8A',
  ink:     '#0E0E0E'
};
const COLORS = Object.values(PALETTE);


/* =====================================================
   1. CANVAS DE PINCELADAS FAUVISTAS
   Usado en el loader y en el hero
===================================================== */

/* ─── Clase Pincelada ─── */
class Brushstroke {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.color = opts.color || COLORS[Math.floor(Math.random() * COLORS.length)];
    this.x = opts.x ?? Math.random() * canvas.width;
    this.y = opts.y ?? Math.random() * canvas.height;
    this.angle = opts.angle ?? Math.random() * Math.PI * 2;
    this.len = opts.len ?? 80 + Math.random() * 300;
    this.width = opts.width ?? 4 + Math.random() * 40;
    this.alpha = 0;
    this.maxAlpha = opts.maxAlpha ?? 0.08 + Math.random() * 0.18;
    this.speed = opts.speed ?? 0.012 + Math.random() * 0.025;
    this.progress = 0;
    this.done = false;
    this.curve = (Math.random() - 0.5) * 1.5; /* curvatura de la pincelada */
  }

  update() {
    if (this.done) return;
    this.progress = Math.min(this.progress + this.speed, 1);
    this.alpha = this.progress < 0.5
      ? (this.progress / 0.5) * this.maxAlpha
      : ((1 - this.progress) / 0.5) * this.maxAlpha;
    if (this.progress >= 1) this.done = true;
  }

  draw() {
    const ctx = this.ctx;
    const t = this.progress;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.globalAlpha = this.alpha;

    /* Pincelada con variación de grosor (efecto pincel real) */
    const segments = 20;
    ctx.beginPath();
    for (let i = 0; i <= segments * t; i++) {
      const st = i / segments;
      const px = st * this.len;
      const py = Math.sin(st * Math.PI * this.curve) * this.len * 0.08;
      const w = this.width * Math.sin(st * Math.PI); /* ancho crece y decrece */
      if (i === 0) { ctx.moveTo(px, py); }
      else {
        ctx.lineWidth = Math.max(1, w);
        ctx.strokeStyle = this.color;
        ctx.lineTo(px, py);
      }
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }
}

/* ─── Loader canvas (pinceladas en negro) ─── */
function initLoaderCanvas() {
  const canvas = document.getElementById('loader-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let strokes = [];
  let animId;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function spawnStroke() {
    strokes.push(new Brushstroke(canvas, {
      maxAlpha: 0.12 + Math.random() * 0.2,
      width:    6 + Math.random() * 50,
      len:      120 + Math.random() * 400
    }));
  }

  let spawnTimer = 0;
  function loop(ts) {
    animId = requestAnimationFrame(loop);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (ts - spawnTimer > 60) {
      spawnStroke(); spawnTimer = ts;
    }
    strokes = strokes.filter(s => !s.done || s.alpha > 0.001);
    strokes.forEach(s => { s.update(); s.draw(); });
  }

  requestAnimationFrame(loop);

  /* Detener después del loader */
  setTimeout(() => cancelAnimationFrame(animId), 2200);
}

/* ─── Hero canvas (pinceladas fauvistas persistentes) ─── */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let strokes = [];
  let mouseX = -1000, mouseY = -1000;

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); }, { passive: true });

  /* Poblar el canvas con pinceladas iniciales */
  function populate(count) {
    for (let i = 0; i < count; i++) {
      strokes.push(new Brushstroke(canvas, {
        maxAlpha: 0.06 + Math.random() * 0.16,
        speed: 0.004 + Math.random() * 0.012,
        width: 8 + Math.random() * 60,
        len:   100 + Math.random() * 500
      }));
    }
  }
  setTimeout(() => populate(30), 1900); /* Empieza después del loader */

  /* Spawn extra al mover el mouse */
  document.querySelector('.hero')?.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    if (Math.random() < 0.18) {
      strokes.push(new Brushstroke(canvas, {
        x: e.clientX, y: e.clientY,
        maxAlpha: 0.1 + Math.random() * 0.18,
        width: 4 + Math.random() * 30,
        len: 60 + Math.random() * 200,
        speed: 0.03 + Math.random() * 0.06,
        angle: Math.atan2(
          e.clientY - (canvas.height / 2),
          e.clientX - (canvas.width / 2)
        ) + (Math.random() - 0.5) * 1.5
      }));
    }
  }, { passive: true });

  function loop() {
    requestAnimationFrame(loop);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    /* Refrescar pinceladas terminadas */
    strokes = strokes.filter(s => !s.done);
    while (strokes.length < 15 && Math.random() < 0.04) {
      strokes.push(new Brushstroke(canvas, {
        maxAlpha: 0.05 + Math.random() * 0.12,
        speed: 0.003 + Math.random() * 0.008,
        width: 6 + Math.random() * 55,
        len: 80 + Math.random() * 450
      }));
    }

    strokes.forEach(s => { s.update(); s.draw(); });
  }

  loop();
}


/* =====================================================
   2. LOADER
===================================================== */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  initLoaderCanvas();
  document.body.style.overflow = 'hidden';

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('out');
      document.body.style.overflow = '';
      initHeroCanvas(); /* Arrancar hero canvas después del loader */
    }, 1900);
  });
}


/* =====================================================
   3. CURSOR PERSONALIZADO
===================================================== */
function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  if (!window.matchMedia('(hover:hover)').matches) return;

  let rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    dot.style.left  = e.clientX + 'px';
    dot.style.top   = e.clientY + 'px';
    rx += (e.clientX - rx) * 0.12;
    ry += (e.clientY - ry) * 0.12;
  }, { passive: true });

  function followRing() {
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(followRing);
  }
  followRing();

  document.querySelectorAll('a,button,.proyecto-card,.filtro-btn,.area-row,.c-link').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-big'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-big'));
  });

  /* Cambio de color sobre el hero */
  document.querySelector('.hero')?.addEventListener('mouseenter', () => document.body.classList.add('cursor-color'));
  document.querySelector('.hero')?.addEventListener('mouseleave', () => document.body.classList.remove('cursor-color'));
}


/* =====================================================
   4. NAVEGACIÓN
===================================================== */
function initNav() {
  const nav    = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const links  = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.pageYOffset > 60);
  }, { passive: true });

  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links?.classList.toggle('open');
  });

  navLinks.forEach(l => l.addEventListener('click', () => {
    toggle?.classList.remove('open');
    links?.classList.remove('open');
  }));

  /* Sección activa */
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const y = window.pageYOffset + 140;
    sections.forEach(s => {
      if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + s.id));
      }
    });
  }, { passive: true });
}


/* =====================================================
   5. REVEAL AL SCROLL
===================================================== */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-reveal], .section-label').forEach(el => io.observe(el));
}


/* =====================================================
   6. PARALLAX HERO + MOVIMIENTO DE CAPAS
===================================================== */
function initParallax() {
  const heroGrain = document.querySelector('.hero-grain');
  const heroScroll = document.querySelector('.hero-scroll');
  if (!heroGrain) return;

  window.addEventListener('scroll', () => {
    const y = window.pageYOffset;
    if (heroGrain) heroGrain.style.transform = `translate(${y * 0.05}%, ${y * 0.05}%)`;
    if (heroScroll) heroScroll.style.opacity = Math.max(0, 1 - y / 250);
  }, { passive: true });
}


/* =====================================================
   7. FILTROS DE GALERÍA
===================================================== */
function initFiltros() {
  const btns = document.querySelectorAll('.filtro-btn');
  const cards = document.querySelectorAll('.proyecto-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;

      cards.forEach((card, i) => {
        const show = f === 'todos' || card.dataset.category === f;
        if (show) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity .4s ease, transform .4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, i * 50);
        } else {
          card.style.transition = 'opacity .25s ease';
          card.style.opacity = '0';
          setTimeout(() => card.classList.add('hidden'), 260);
        }
      });
    });
  });
}


/* =====================================================
   8. MODAL DE PROYECTOS
===================================================== */
function initModal() {
  const modal    = document.getElementById('modal');
  const inner    = document.getElementById('modal-inner');
  const closeBtn = document.getElementById('modal-close');
  const bg       = document.getElementById('modal-bg');
  if (!modal) return;

  function openModal(id) {
    const d = PROYECTOS[id];
    if (!d) return;
    inner.innerHTML = `
      <img src="${d.imagen}" alt="${d.titulo}" loading="lazy"/>
      <h2>${d.titulo}</h2>
      <p>${d.descripcion}</p>
      <div class="modal-meta">
        <div class="mm-item"><span class="mm-label">Categoría</span><span class="mm-val">${d.categoria}</span></div>
        <div class="mm-item"><span class="mm-label">Año</span><span class="mm-val">${d.año}</span></div>
        <div class="mm-item"><span class="mm-label">Créditos</span><span class="mm-val">${d.credito}</span></div>
        <div class="mm-item"><span class="mm-label">Técnica</span><span class="mm-val">${d.detalles}</span></div>
      </div>`;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.proy-ver').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); openModal(btn.dataset.proyecto); });
  });
  document.querySelectorAll('.proyecto-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.querySelector('.proy-ver')?.dataset.proyecto));
  });

  closeBtn?.addEventListener('click', closeModal);
  bg?.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}


/* =====================================================
   9. BARRAS DE HERRAMIENTAS
===================================================== */
function initTools() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const lvl = e.target.dataset.level || 70;
        setTimeout(() => { e.target.style.width = lvl + '%'; }, 200);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.tool-fill').forEach(b => io.observe(b));
}


/* =====================================================
   10. FORMULARIO
===================================================== */
function initForm() {
  const form = document.getElementById('contacto-form');
  const ok   = document.getElementById('form-ok');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const nombre  = form.querySelector('#nombre').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const mensaje = form.querySelector('#mensaje').value.trim();
    if (!nombre || !email || !mensaje || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      [form.querySelector('#nombre'), form.querySelector('#email'), form.querySelector('#mensaje')]
        .forEach(f => { if (!f.value.trim()) { f.style.borderColor='#C41230'; setTimeout(()=>f.style.borderColor='',2000); } });
      return;
    }
    const btn = form.querySelector('.form-submit');
    btn.querySelector('span').textContent = 'Enviando...';
    btn.disabled = true;
    setTimeout(() => {
      form.reset();
      btn.querySelector('span').textContent = 'Enviar mensaje';
      btn.disabled = false;
      ok?.classList.add('show');
      setTimeout(() => ok?.classList.remove('show'), 5000);
    }, 1400);
  });
}


/* =====================================================
   SMOOTH SCROLL
===================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.offsetTop - 80, behavior: 'smooth' });
    });
  });
}


/* ─── ARRANQUE ─── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initNav();
  initReveal();
  initParallax();
  initFiltros();
  initModal();
  initTools();
  initForm();
  initSmoothScroll();
  console.log('%c Alicia Boza · Fauvismo Digital ', 'background:#C41230;color:#F0D000;padding:4px 14px;font-size:13px;');
});

if ('ontouchstart' in window) document.documentElement.classList.add('touch');
