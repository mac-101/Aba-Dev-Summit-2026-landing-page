/* ============================================
   ABA DEV SUMMIT 2026 — INTERACTIONS
   ============================================ */

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ---- FAQ TOGGLE ----
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const body = item.querySelector('.faq-body');
  const isOpen = !body.classList.contains('hidden');

  // Close all others
  document.querySelectorAll('.faq-item').forEach(other => {
    other.classList.remove('open');
    other.querySelector('.faq-body').classList.add('hidden');
  });

  // Toggle clicked
  if (!isOpen) {
    item.classList.add('open');
    body.classList.remove('hidden');
  }
}

// ---- NAV ACTIVE STATE ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}` ? '#A78BFA' : '';
        });
      }
    });
  },
  { threshold: 0.5 }
);

sections.forEach(s => navObserver.observe(s));

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- MOBILE NAV MENU (hamburger fallback) ----
// The nav collapses on mobile — the CTA button remains always visible

// ---- SPEAKER CARD TILT EFFECT (subtle, desktop only) ----
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.speaker-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ---- COUNTDOWN TIMER (to Oct 15, 2026) ----
function updateCountdown() {
  const target = new Date('2026-10-15T09:00:00').getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  const el = document.getElementById('countdown');
  if (el) el.textContent = `${days}d ${hours}h ${mins}m`;
}

updateCountdown();
setInterval(updateCountdown, 60000);

// ---- STAT COUNTER ANIMATION ----
function animateCounter(el, target, suffix = '') {
  const start = performance.now();
  const duration = 1500;

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
    const value = Math.floor(eased * target);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const text = entry.target.textContent;
      if (text.includes('500')) animateCounter(entry.target, 500, '+');
      if (text.includes('15')) animateCounter(entry.target, 15, '+');
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.8 });

document.querySelectorAll('.stat-item .font-display').forEach(el => {
  statsObserver.observe(el);
});
