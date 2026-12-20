/**
 * Barbearia La Blade — Script Principal (Vanilla ES6+)
 * Av. Prudente de Morais, 290 – Loja 16, Cidade Jardim, Belo Horizonte – MG
 */

const CONFIG_BARBEARIA = {
  nome: 'Barbearia La Blade',
  agendamentoUrl: 'https://sites.appbarber.com.br/labladebarbearia-q26m',
  whatsappNumero: '5531999999999', // Edite com o WhatsApp oficial (apenas números com DDI + DDD)
  fusoHorario: 'America/Sao_Paulo',
  avaliacaoGoogle: {
    nota: '5,0',
    totalAvaliacoes: 284,
  },
  // Horários no formato minutos a partir de 00:00 (0 = Domingo, 1 = Segunda ... 6 = Sábado)
  horarios: {
    0: null, // Domingo: Fechado
    1: { abre: 9 * 60, fecha: 19 * 60, abreTexto: '09h00', fechaTexto: '19h00' },
    2: { abre: 9 * 60, fecha: 19 * 60, abreTexto: '09h00', fechaTexto: '19h00' },
    3: { abre: 9 * 60, fecha: 19 * 60, abreTexto: '09h00', fechaTexto: '19h00' },
    4: { abre: 9 * 60, fecha: 19 * 60, abreTexto: '09h00', fechaTexto: '19h00' },
    5: { abre: 9 * 60, fecha: 19 * 60, abreTexto: '09h00', fechaTexto: '19h00' },
    6: { abre: 8 * 60, fecha: 15 * 60, abreTexto: '08h00', fechaTexto: '15h00' },
  },
};

const DIAS_SEMANA_PT = [
  'domingo',
  'segunda-feira',
  'terça-feira',
  'quarta-feira',
  'quinta-feira',
  'sexta-feira',
  'sábado',
];

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  syncBookingLinks();
  initPreloader();
  initNavbar();
  initMobileMenu();
  initHeroParallax();
  initScrollReveal();
  initLiveStatus();
  initServiceFilters();
  initLightbox();
  initReviewsCarousel();
  updateFooterYear();
});

/**
 * Inicializa os ícones Lucide via CDN
 */
function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/**
 * Garante que todos os CTAs de agendamento utilizem a URL definida em CONFIG_BARBEARIA
 */
function syncBookingLinks() {
  document.querySelectorAll('.js-booking-link').forEach((link) => {
    link.setAttribute('href', CONFIG_BARBEARIA.agendamentoUrl);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });
}

/**
 * Preloader Suave com fade-out rápido
 */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) {
    document.body.classList.add('page-loaded');
    return;
  }

  const dismiss = () => {
    preloader.classList.add('hidden');
    document.body.classList.add('page-loaded');
  };

  window.addEventListener('load', () => {
    setTimeout(dismiss, 450);
  });

  // Fallback de segurança caso algum recurso externo demore
  setTimeout(dismiss, 1800);
}

/**
 * Navbar Inteligente (scroll > 50px + destaque da seção ativa)
 */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    const scrollY = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 50);
    }

    let currentId = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 140;
      if (scrollY >= top) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/**
 * Menu Mobile Hambúrguer Animado
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !mobileMenu) return;

  const setOpen = (isOpen) => {
    toggleBtn.classList.toggle('open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.classList.toggle('open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('open');
    setOpen(isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      setOpen(false);
    }
  });
}

/**
 * Efeito Parallax sutil na imagem do Hero durante a rolagem
 */
function initHeroParallax() {
  const heroBg = document.getElementById('hero-parallax');
  if (!heroBg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          if (scrollY < window.innerHeight * 1.2) {
            heroBg.style.backgroundPositionY = `calc(50% + ${scrollY * 0.22}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
}

/**
 * Scroll Reveal via Intersection Observer API
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Indicador Dinâmico "Aberto / Fechado Agora" no Fuso Horário America/Sao_Paulo
 */
function initLiveStatus() {
  const pills = document.querySelectorAll('.js-live-status');
  if (!pills.length) return;

  const getBrasiliaTime = () => {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: CONFIG_BARBEARIA.fusoHorario,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

    const parts = formatter.formatToParts(now);
    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const weekdayPart = parts.find((p) => p.type === 'weekday')?.value || 'Mon';
    const hourPart = Number(parts.find((p) => p.type === 'hour')?.value || 0);
    const minutePart = Number(parts.find((p) => p.type === 'minute')?.value || 0);

    return {
      day: weekdayMap[weekdayPart] ?? 1,
      minutes: (hourPart === 24 ? 0 : hourPart) * 60 + minutePart,
    };
  };

  const getNextOpening = (currentDay, currentMinutes) => {
    const todaySchedule = CONFIG_BARBEARIA.horarios[currentDay];
    if (todaySchedule && currentMinutes < todaySchedule.abre) {
      return `Reabre hoje às ${todaySchedule.abreTexto}`;
    }

    for (let offset = 1; offset <= 7; offset++) {
      const nextDay = (currentDay + offset) % 7;
      const schedule = CONFIG_BARBEARIA.horarios[nextDay];
      if (schedule) {
        if (offset === 1) {
          return `Reabre amanhã às ${schedule.abreTexto}`;
        }
        return `Reabre ${DIAS_SEMANA_PT[nextDay]} às ${schedule.abreTexto}`;
      }
    }
    return 'Consulte horários';
  };

  const highlightTodayRow = (day) => {
    document.querySelectorAll('.hours-list li').forEach((li) => li.classList.remove('today-highlight'));
    let group = 'weekday';
    if (day === 6) group = 'saturday';
    if (day === 0) group = 'sunday';
    const row = document.querySelector(`.hours-list li[data-day-group="${group}"]`);
    if (row) row.classList.add('today-highlight');
  };

  const renderStatus = () => {
    const { day, minutes } = getBrasiliaTime();
    const todaySchedule = CONFIG_BARBEARIA.horarios[day];
    const isOpen = Boolean(
      todaySchedule && minutes >= todaySchedule.abre && minutes < todaySchedule.fecha
    );

    const message = isOpen
      ? `Aberto agora • Fecha às ${todaySchedule.fechaTexto}`
      : `Fechado agora • ${getNextOpening(day, minutes)}`;

    pills.forEach((pill) => {
      pill.classList.toggle('is-open', isOpen);
      pill.classList.toggle('is-closed', !isOpen);
      const textEl = pill.querySelector('.status-text');
      if (textEl) textEl.textContent = message;
    });

    highlightTodayRow(day);
  };

  renderStatus();
  setInterval(renderStatus, 60 * 1000);
}

/**
 * Filtro interativo de categorias de serviços
 */
function initServiceFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const categories = document.querySelectorAll('.service-category');
  if (!buttons.length || !categories.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      categories.forEach((cat) => {
        const match = filter === 'all' || cat.dataset.category === filter;
        cat.classList.toggle('hidden', !match);
        if (match) {
          cat.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
        }
      });
    });
  });
}

/**
 * Lightbox Modal da Galeria Bento Grid
 */
function initLightbox() {
  const items = Array.from(document.querySelectorAll('.bento-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!items.length || !lightbox || !lightboxImg) return;

  let currentIndex = 0;

  const images = items.map((item) => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.bento-caption span')?.textContent || img?.alt || '';
    return {
      src: img?.src || '',
      alt: img?.alt || '',
      caption,
    };
  });

  const showImage = (index) => {
    currentIndex = (index + images.length) % images.length;
    const data = images[currentIndex];
    lightboxImg.src = data.src;
    lightboxImg.alt = data.alt;
    if (lightboxCaption) lightboxCaption.textContent = data.caption;
  };

  const openLightbox = (index) => {
    showImage(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  items.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => showImage(currentIndex - 1));
  nextBtn?.addEventListener('click', () => showImage(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
  });
}

/**
 * Carrossel de Avaliações 5,0 ★ do Google
 */
function initReviewsCarousel() {
  const track = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('reviews-prev');
  const nextBtn = document.getElementById('reviews-next');
  const dotsContainer = document.getElementById('reviews-dots');
  const viewport = document.getElementById('reviews-viewport');

  if (!track || !dotsContainer) return;

  const cards = Array.from(track.querySelectorAll('.review-card'));
  if (!cards.length) return;

  let currentPage = 0;
  let autoplayTimer = null;

  const getPerView = () => {
    if (window.innerWidth >= 960) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  };

  const getTotalPages = () => Math.max(1, cards.length - getPerView() + 1);

  const renderDots = () => {
    const total = getTotalPages();
    dotsContainer.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot${i === currentPage ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Ir para avaliação ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  };

  const updatePosition = () => {
    const total = getTotalPages();
    if (currentPage >= total) currentPage = 0;
    if (currentPage < 0) currentPage = total - 1;

    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 20;
    const offset = currentPage * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;

    dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentPage);
    });
  };

  const goTo = (page) => {
    currentPage = page;
    updatePosition();
  };

  const next = () => goTo(currentPage + 1);
  const prev = () => goTo(currentPage - 1);

  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimer = setInterval(next, 5500);
  };

  const stopAutoplay = () => {
    if (autoplayTimer) clearInterval(autoplayTimer);
  };

  prevBtn?.addEventListener('click', () => {
    prev();
    startAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    next();
    startAutoplay();
  });

  viewport?.addEventListener('mouseenter', stopAutoplay);
  viewport?.addEventListener('mouseleave', startAutoplay);

  // Suporte a toque (swipe) em dispositivos móveis
  let touchStartX = 0;
  viewport?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay();
    },
    { passive: true }
  );

  viewport?.addEventListener(
    'touchend',
    (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 45) {
        diff > 0 ? next() : prev();
      }
      startAutoplay();
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    renderDots();
    updatePosition();
  });

  renderDots();
  updatePosition();
  startAutoplay();
}

/**
 * Atualiza o ano atual no rodapé
 */
function updateFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
