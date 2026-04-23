// Nova Pro — Landing page interactions

// ── Scroll-driven header ────────────────────────────────────
const header = document.getElementById('pn-header');
let lastScrollY = window.scrollY;

const handleScroll = () => {
  const scrollY = window.scrollY;
  header.classList.toggle('is-scrolled', scrollY > 10);
  lastScrollY = scrollY;
};

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // init state

// ── Nav toggle (mobile) ─────────────────────────────────────
const navToggle = document.getElementById('pn-nav-toggle');
const navLinks = document.getElementById('pn-nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

// ── Reveal on scroll ────────────────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children if in a group
        const delay = entry.target.dataset.revealDelay || 0;
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, Number(delay));
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
);

document.querySelectorAll('[data-reveal]').forEach((el, i) => {
  // Stagger siblings inside the same parent
  const siblings = [...el.parentElement.querySelectorAll('[data-reveal]')];
  const idx = siblings.indexOf(el);
  el.dataset.revealDelay = idx * 80;
  revealObserver.observe(el);
});

// ── Parallax phone float ────────────────────────────────────
const phone = document.getElementById('pn-phone');

if (phone && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const onMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const rx = ((clientY / innerHeight) - 0.5) * 6;
    const ry = ((clientX / innerWidth) - 0.5) * -8;
    phone.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const onMouseLeave = () => {
    phone.style.transform = '';
  };

  document.addEventListener('mousemove', onMouseMove, { passive: true });
  document.addEventListener('mouseleave', onMouseLeave);
}

// ── Smooth active nav highlight ─────────────────────────────
const sections = document.querySelectorAll('main section[id]');
const navAnchorMap = {};
document.querySelectorAll('.pn-nav__links a[href^="#"]').forEach(a => {
  navAnchorMap[a.getAttribute('href').slice(1)] = a;
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        Object.values(navAnchorMap).forEach(a => a.removeAttribute('aria-current'));
        if (navAnchorMap[id]) {
          navAnchorMap[id].setAttribute('aria-current', 'true');
        }
      }
    });
  },
  { threshold: 0.3 }
);

sections.forEach(s => sectionObserver.observe(s));

// ── Battery bar animate-in ──────────────────────────────────
const batteryFill = document.querySelector('.pn-battery-fill');
if (batteryFill) {
  const batteryObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        batteryFill.style.width = batteryFill.style.getPropertyValue('--fill') || '82%';
        batteryObserver.disconnect();
      }
    },
    { threshold: 0.5 }
  );
  batteryObserver.observe(batteryFill);
}
