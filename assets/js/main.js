'use strict';

// Update year in footer
(function updateYear(){
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Gallery modal logic
(function initGalleryModal(){
  const modalEl = document.getElementById('modal-gallery');
  const modalImg = document.getElementById('galleryModalImg');
  if (!modalEl || !modalImg) return;

  // Delegate clicks from gallery section
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-bs-target="#modal-gallery"][data-img]');
    if (!trigger) return;
    const src = trigger.getAttribute('data-img');
    const alt = trigger.getAttribute('data-alt') || '';
    modalImg.src = src;
    modalImg.alt = alt;
  });
})();

// Smooth scrolling for nav links
(function initSmoothScroll(){
  const links = document.querySelectorAll('a.nav-link, a.btn');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Collapse navbar on mobile after click
          const navbar = document.getElementById('navbarResponsive');
          if (navbar && navbar.classList.contains('show')) {
            const collapse = bootstrap.Collapse.getOrCreateInstance(navbar);
            collapse.hide();
          }
        }
      }
    });
  });
})();

// Active nav highlighting on scroll
(function initActiveNav(){
  const sections = document.querySelectorAll('section, header.hero');
  const navLinks = document.querySelectorAll('#mainNav .nav-link');
  const options = { root: null, rootMargin: '0px', threshold: 0.6 };
  const idFromSection = (el) => el.id || (el.classList.contains('hero') ? 'home' : undefined);

  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = idFromSection(entry.target);
        if (!id) return;
        navLinks.forEach(l => l.classList.remove('active'));
        const current = document.querySelector(`#mainNav .nav-link[href="#${id}"]`);
        if (current) current.classList.add('active');
      }
    });
  }, options);

  sections.forEach(sec => observer.observe(sec));
})();

// Navbar style on scroll
(function initScrollNavbar(){
  const SCROLL_THRESHOLD = 10;
  const onScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      document.body.classList.add('scrolled');
    } else {
      document.body.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Back-to-Top button behavior
(function initBackToTop(){
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  const TOGGLE_AT = 300;
  const update = () => {
    if (window.scrollY > TOGGLE_AT) btn.classList.add('show');
    else btn.classList.remove('show');
  };
  window.addEventListener('scroll', update, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  update();
})();

// Reveal-on-scroll animations
(function initRevealOnScroll(){
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;
  const options = { root: null, rootMargin: '0px', threshold: 0.15 };
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, options);
  revealEls.forEach(el => io.observe(el));
})();

// Contact form validation and fake submit
(function initContactForm(){
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      showAlert('Veuillez corriger les erreurs du formulaire.', 'danger');
      return;
    }

    // Simulate async submit
    try {
      showAlert("Merci pour votre message ! Je vous répondrai prochainement.", 'success');
      form.reset();
      form.classList.remove('was-validated');
    } catch (err) {
      showAlert("Une erreur s'est produite. Veuillez réessayer plus tard.", 'danger');
      console.error(err);
    }
  });

  function showAlert(message, type) {
    if (!alertBox) return;
    alertBox.className = `alert alert-${type}`;
    alertBox.textContent = message;
  }
})();
