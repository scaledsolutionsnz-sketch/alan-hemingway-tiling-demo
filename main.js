// Intro overlay
window.addEventListener('load', () => {
  const intro = document.querySelector('.intro');
  if (intro) setTimeout(() => intro.classList.add('done'), 1500);
});

// Nav scroll state
const nav = document.querySelector('.nav');
const onScroll = () => { if (nav) nav.classList.toggle('scrolled', window.scrollY > 40); };
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.style.display === 'flex';
    links.style.display = open ? '' : 'flex';
    if (!open) {
      Object.assign(links.style, {
        position: 'absolute', top: '100%', left: '0', right: '0',
        flexDirection: 'column', background: 'rgba(250,246,240,.98)',
        padding: '24px', gap: '18px', boxShadow: '0 14px 40px rgba(33,28,24,.12)'
      });
      links.querySelectorAll('a').forEach(a => a.style.color = 'var(--ink-soft)');
    }
  });
}

// Reveal on scroll
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll('.reveal');
if (reduced) {
  reveals.forEach(r => r.classList.add('in'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  reveals.forEach(r => io.observe(r));
}

// Rolling hero
const slides = document.querySelectorAll('.hero-slide');
if (slides.length > 1 && !reduced) {
  let i = 0;
  setInterval(() => {
    slides[i].classList.remove('active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('active');
  }, 6000);
}
