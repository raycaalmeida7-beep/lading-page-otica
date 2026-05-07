// Navegação, validação de formulário e microinterações da landing page

const header = document.getElementById('siteHeader');
const form = document.getElementById('contactForm');
const feedback = document.querySelector('.form-feedback');
const backToTop = document.getElementById('backToTop');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  header.classList.toggle('scroll-active', scrollY > 20);
  backToTop.classList.toggle('show', scrollY > 400);
});

menuToggle?.addEventListener('click', () => {
  nav?.classList.toggle('open');
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !phone || !message) {
    feedback.textContent = 'Por favor, preencha todos os campos antes de enviar.';
    feedback.style.color = '#c0392b';
    return;
  }

  if (!validateEmail(email)) {
    feedback.textContent = 'Digite um email válido.';
    feedback.style.color = '#c0392b';
    return;
  }

  if (phone.length < 8) {
    feedback.textContent = 'Informe um telefone válido.';
    feedback.style.color = '#c0392b';
    return;
  }

  feedback.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
  feedback.style.color = '#2f855a';
  form.reset();
});

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const revealElements = document.querySelectorAll(
  '.section-title, .service-card, .testimonial-card, .about-boxes article, .hero-visual, .cta-card, .contact-form-card, .contact-info-card'
);
const observerOptions = { threshold: 0.15 };

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach((element) => revealObserver.observe(element));
