import './style.css'

// Sticky header on scroll
const header = document.getElementById('site-header')

function onScroll() {
  if (window.scrollY > 40) {
    header.classList.add('scrolled')
  } else {
    header.classList.remove('scrolled')
  }
}

window.addEventListener('scroll', onScroll, { passive: true })
onScroll()

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle')
const navLinks  = document.getElementById('nav-links')

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open')
  navToggle.setAttribute('aria-expanded', String(isOpen))
})

// Close mobile nav on link click
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open')
    navToggle?.setAttribute('aria-expanded', 'false')
  })
})

// Scroll-triggered reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.12 }
)

document.querySelectorAll(
  '.service-card, .gallery-item, .process-step, .testimonial, .reason, .value-item, .about-text-col, .about-image-col'
).forEach((el) => {
  el.classList.add('js-reveal')
  revealObserver.observe(el)
})

// Contact form — client-side feedback (no backend needed for pilot)
const form       = document.getElementById('contact-form')
const submitBtn  = document.getElementById('form-submit')
const formWrap   = document.querySelector('.contact-form-wrap')

form?.addEventListener('submit', (e) => {
  e.preventDefault()

  const data = new FormData(form)
  const firstName = data.get('firstName')?.toString().trim()
  const email     = data.get('email')?.toString().trim()

  if (!firstName || !email) {
    const firstEmpty = form.querySelector(':invalid')
    firstEmpty?.focus()
    return
  }

  submitBtn.disabled = true
  submitBtn.textContent = 'Sending…'

  // Simulate a brief send delay for the pilot
  setTimeout(() => {
    formWrap.innerHTML = `
      <div class="form-success">
        <h3>Thank you, ${firstName}!</h3>
        <p>Your enquiry has been received. We&rsquo;ll be in touch within one working day.</p>
      </div>
    `
  }, 800)
})

// Smooth anchor scroll with header offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href').slice(1)
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    const offset = header.offsetHeight + 16
    const top = target.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  })
})
