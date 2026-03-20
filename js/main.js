// =============================================
// THEME TOGGLE
// =============================================
const themeToggle = document.querySelector('.theme-toggle');
const html = document.documentElement;

// Load saved theme, default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
html.dataset.theme = savedTheme;

themeToggle.addEventListener('click', () => {
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  html.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// =============================================
// SMOOTH SCROLL (CSS handles it; this ensures
// anchor clicks work for all browsers)
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Close mobile menu if open
    closeMobileMenu();
  });
});

// =============================================
// HAMBURGER / MOBILE MENU
// =============================================
const hamburger = document.querySelector('.hamburger');
const overlay   = document.querySelector('.mobile-overlay');
let menuOpen = false;

function openMobileMenu() {
  menuOpen = true;
  hamburger.classList.add('active');
  hamburger.setAttribute('aria-expanded', 'true');
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  if (!menuOpen) return;
  menuOpen = false;
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  menuOpen ? closeMobileMenu() : openMobileMenu();
});

// Close on overlay background tap (not on links)
overlay.addEventListener('click', e => {
  if (e.target === overlay) closeMobileMenu();
});

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobileMenu();
});

// =============================================
// INTERSECTION OBSERVER — FADE-IN ON SCROLL
// =============================================
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate once
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(el => observer.observe(el));
