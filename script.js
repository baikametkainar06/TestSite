// ===== FALLING PETALS =====
const PETALS = ['🌸', '🌹', '🌺', '✿', '❀', '🌷'];
const petalContainer = document.getElementById('petals');

function spawnPetal() {
  const p = document.createElement('div');
  p.className = 'petal';
  p.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];
  p.style.left = Math.random() * 100 + 'vw';
  p.style.fontSize = (Math.random() * 0.8 + 0.6) + 'rem';
  p.style.animationDuration = (Math.random() * 8 + 7) + 's';
  p.style.animationDelay = (Math.random() * 5) + 's';
  p.style.opacity = (Math.random() * 0.4 + 0.3);
  petalContainer.appendChild(p);
  setTimeout(() => p.remove(), 15000);
}
setInterval(spawnPetal, 600);
for (let i = 0; i < 8; i++) spawnPetal();

// ===== COUNTDOWN =====
const WEDDING = new Date('2025-07-12T15:00:00');

function updateCountdown() {
  const now = new Date();
  const diff = WEDDING - now;

  if (diff <= 0) {
    document.getElementById('cd-days').textContent  = '00';
    document.getElementById('cd-hours').textContent = '00';
    document.getElementById('cd-min').textContent   = '00';
    document.getElementById('cd-sec').textContent   = '00';
    document.querySelector('.countdown-label').textContent = '🎉 Сегодня — наш день!';
    return;
  }

  const d  = Math.floor(diff / 86400000);
  const h  = Math.floor((diff % 86400000) / 3600000);
  const m  = Math.floor((diff % 3600000) / 60000);
  const s  = Math.floor((diff % 60000) / 1000);

  const fmt = n => String(n).padStart(2, '0');
  document.getElementById('cd-days').textContent  = fmt(d);
  document.getElementById('cd-hours').textContent = fmt(h);
  document.getElementById('cd-min').textContent   = fmt(m);
  document.getElementById('cd-sec').textContent   = fmt(s);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 120 * i);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ===== PARALLAX HERO =====
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
  if (heroImg) heroImg.style.transform = `translateY(${window.scrollY * 0.25}px)`;
}, { passive: true });

// ===== SMOOTH ACTIVE SCROLL INDICATOR =====
const scrollBtn = document.querySelector('.scroll-btn');
if (scrollBtn) {
  window.addEventListener('scroll', () => {
    scrollBtn.style.opacity = Math.max(0, 1 - window.scrollY / 400);
  }, { passive: true });
}

// ===== DETAIL CARD TILT =====
document.querySelectorAll('.detail-card, .story-item').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top)  / r.height - 0.5) * -8;
    const ry = ((e.clientX - r.left) / r.width  - 0.5) *  8;
    card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== CONSOLE LOVE NOTE =====
console.log('%c 💍 Kainar & Albina 💍', 'color: #c9847a; font-family: serif; font-size: 22px;');
console.log('%c 12 июля 2025 — Алматы', 'color: #c8a97e; font-size: 14px;');
