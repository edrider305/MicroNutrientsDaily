// MicroNutrientsDaily.com — shared front-end behavior

document.addEventListener('DOMContentLoaded', function () {
  initMobileNav();
  markActiveNavLink();
  setFooterYear();
  initContactForm();
  initBackToTop();
});

// Mobile navigation toggle
function initMobileNav() {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
    });
  });
}

// Highlight the current page in the nav (belt-and-suspenders; aria-current is also set per-page in HTML)
function markActiveNavLink() {
  var links = document.querySelectorAll('.main-nav a[href]');
  var currentPath = window.location.pathname.split('/').pop() || 'index.html';

  links.forEach(function (link) {
    var linkPath = link.getAttribute('href').split('/').pop();
    if (linkPath === currentPath) {
      link.setAttribute('aria-current', 'page');
    }
  });
}

// Auto-update copyright year in footer
function setFooterYear() {
  var yearEls = document.querySelectorAll('[data-year]');
  var year = new Date().getFullYear();
  yearEls.forEach(function (el) { el.textContent = year; });
}

function initBackToTop() {
  var button = document.querySelector('.back-to-top');
  if (!button) return;

  var toggleVisibility = function () {
    if (window.scrollY > 400) {
      button.classList.add('visible');
    } else {
      button.classList.remove('visible');
    }
  };

  toggleVisibility();
  window.addEventListener('scroll', toggleVisibility, { passive: true });

  button.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Front-end only contact form handling (no backend yet)
function initContactForm() {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var successBox = document.getElementById('form-success');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // TODO: Wire this up to a real backend or form service (e.g., Wix forms, Formspree, etc.)
    if (successBox) {
      successBox.classList.add('visible');
      successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();
  });
}
