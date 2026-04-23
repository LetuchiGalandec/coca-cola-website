/**
 * Lumina Pro — Interactions & Animations
 * Vanilla JS: scroll reveals, parallax, color picker, count-up
 */

// ─── Navigation scroll state ────────────────────────────────
const navBar = document.getElementById('nav-bar');

function handleNavScroll() {
  navBar.classList.toggle('is-scrolled', window.scrollY > 12);
}

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

// ─── Scroll reveal (IntersectionObserver) ───────────────────
const revealEls = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const delay = parseInt(el.dataset.revealDelay ?? '0', 10);

      setTimeout(() => {
        el.classList.add('is-visible');
      }, delay);

      revealObserver.unobserve(el);
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach((el) => revealObserver.observe(el));

// ─── Parallax on hero phone ──────────────────────────────────
const heroPhone = document.getElementById('hero-phone');

let ticking = false;

function handleParallax() {
  if (!heroPhone) return;
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrolled = window.scrollY;
      const maxScroll = window.innerHeight;
      const progress = Math.min(scrolled / maxScroll, 1);

      heroPhone.style.transform = `translateY(${progress * -30}px) scale(${1 - progress * 0.04})`;
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener('scroll', handleParallax, { passive: true });

// ─── Subtle phone float animation ───────────────────────────
function startPhoneFloat() {
  if (!heroPhone) return;

  let start = null;

  function animate(ts) {
    if (!start) start = ts;
    const elapsed = ts - start;
    const offset = Math.sin(elapsed / 2800) * 8;

    // Only apply float when not scrolling (parallax takes over otherwise)
    if (window.scrollY < 10) {
      heroPhone.style.transform = `translateY(${offset}px)`;
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

startPhoneFloat();

// ─── Count-up numbers ───────────────────────────────────────
const countEls = document.querySelectorAll('.spec-num[data-count]');

function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function animateCount(el, target, duration = 1400) {
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutExpo(progress);
    const current = Math.round(eased * target);

    el.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);

      animateCount(el, target);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.4 }
);

countEls.forEach((el) => countObserver.observe(el));

// ─── Color picker ────────────────────────────────────────────
const colorPhone = document.getElementById('color-phone');
const colorName  = document.getElementById('color-name');
const swatches   = document.querySelectorAll('.swatch');

if (colorPhone && colorName && swatches.length) {
  // Set initial state
  colorPhone.classList.add('finish-natural');

  swatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      const color = swatch.dataset.color;
      const name  = swatch.dataset.name;

      // Update active swatch
      swatches.forEach((s) => {
        s.classList.remove('is-active');
        s.setAttribute('aria-pressed', 'false');
      });
      swatch.classList.add('is-active');
      swatch.setAttribute('aria-pressed', 'true');

      // Crossfade color phone
      colorPhone.style.opacity = '0';
      colorPhone.style.transform = 'translateY(-8px) scale(0.96)';

      setTimeout(() => {
        colorPhone.className = `color-phone finish-${color}`;
        colorName.textContent = name;

        colorPhone.style.opacity = '1';
        colorPhone.style.transform = '';
      }, 200);
    });
  });

  // Apply transition styles via JS (keeps CSS clean)
  colorPhone.style.transition = 'opacity 0.2s ease, transform 0.3s cubic-bezier(0.34,1.56,0.64,1)';
}

// ─── Smooth anchor scrolling ─────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;

    e.preventDefault();

    const navH = navBar ? navBar.getBoundingClientRect().height : 52;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH - 8;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ─── Reduce motion guard ─────────────────────────────────────
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  // Mark all reveal elements visible immediately
  revealEls.forEach((el) => el.classList.add('is-visible'));

  // Stop float animation by overriding style
  if (heroPhone) heroPhone.style.transform = 'none';
}
