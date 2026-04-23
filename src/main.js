/**
 * Coca-Cola Website — Interactions & Animations
 */

// ============================================================
// Header: scroll-based state
// ============================================================
const header = document.getElementById('site-header');
if (header) {
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ============================================================
// Mobile nav toggle
// ============================================================
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('open', !expanded);
  });

  // Close on link click (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!header.contains(e.target)) {
      navToggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('open');
    }
  });
}

// ============================================================
// Intersection Observer: reveal animations
// ============================================================
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

// Support both [data-reveal] (FE CSS) and .js-reveal (Designer HTML)
document.querySelectorAll('[data-reveal], .js-reveal').forEach((el) => {
  const siblings = el.parentElement.querySelectorAll('[data-reveal], .js-reveal');
  const idx = Array.from(siblings).indexOf(el);
  el.style.transitionDelay = `${idx * 80}ms`;
  revealObserver.observe(el);
});

// ============================================================
// Progress bars: animate when visible
// ============================================================
const progressObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = `calc(var(--pct) * 1%)`;
        progressObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

document.querySelectorAll('.sustain-progress__fill').forEach(bar => {
  bar.style.width = '0';
  bar.style.transition = 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s';
  progressObserver.observe(bar);
});

// ============================================================
// Smooth active-section nav highlight
// ============================================================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          const matches = a.getAttribute('href') === `#${id}`;
          a.style.color = matches ? 'var(--white)' : '';
        });
      }
    });
  },
  { threshold: 0.35 }
);
sections.forEach(s => sectionObserver.observe(s));

// ============================================================
// Product cards: tilt on hover (desktop only)
// ============================================================
if (!window.matchMedia('(hover: none)').matches) {
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `
        translateY(-6px)
        perspective(600px)
        rotateY(${x * 5}deg)
        rotateX(${-y * 5}deg)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ============================================================
// Hero heading: character reveal on load
// ============================================================
const heroHeading = document.querySelector('.hero-heading');
if (heroHeading && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // Trigger via CSS, but also ensure the heading is ready
  setTimeout(() => {
    heroHeading.classList.add('is-visible');
  }, 100);
}

// ============================================================
// Sustainability cards: stagger reveal
// ============================================================
const sustainCards = document.querySelectorAll('.sustain-card[data-reveal]');
sustainCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 120}ms`;
});

// ============================================================
// Stat counters: animate numbers when scrolled into view
// ============================================================
const counterObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const duration = 1800;
      const start = performance.now();
      const isFloat = String(el.dataset.target).includes('.');

      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // ease out expo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = target * eased;
        el.textContent = isFloat
          ? current.toFixed(1)
          : Math.round(current).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.js-counter .stat-value[data-target]').forEach(el => {
  el.textContent = '0';
  counterObserver.observe(el);
});

// ============================================================
// Ticker: no-JS guard — CSS animation handles looping
// ============================================================
