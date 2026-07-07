// =========================================================
// LOADING FADE
// =========================================================
window.addEventListener('load', () => {
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
});

// =========================================================
// FOOTER YEAR
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================================================
// SMOOTH SCROLL (buttons + scroll hint)
// =========================================================
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const scrollHint = document.querySelector('.scroll-hint');
if (scrollHint) {
  scrollHint.addEventListener('click', () => {
    const target = document.querySelector(scrollHint.dataset.scrollTarget);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// =========================================================
// SCROLL REVEAL (IntersectionObserver — fade up)
// =========================================================
const revealItems = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
);

revealItems.forEach((item) => revealObserver.observe(item));

// =========================================================
// BUTTON RIPPLE EFFECT
// =========================================================
document.querySelectorAll('[data-ripple]').forEach((btn) => {
  btn.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);

    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    this.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// =========================================================
// HERO PORTRAIT — subtle parallax tilt on mouse move (desktop only)
// =========================================================
const portraitCard = document.querySelector('.portrait-card');

if (portraitCard && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const hero = document.querySelector('.hero');

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    portraitCard.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });

  hero.addEventListener('mouseleave', () => {
    portraitCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}
