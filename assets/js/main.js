// GGestin.com — petites interactions, sans dépendance
const root = document.documentElement;
root.classList.add('js');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ----- Thème clair / sombre -----
document.getElementById('theme-toggle')?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// ----- Navbar : fond au scroll, menu mobile, section active -----
const nav = document.getElementById('nav');
const burger = document.getElementById('nav-burger');
const toTop = document.querySelector('.to-top');
const onScroll = () => {
  const y = window.scrollY;
  nav?.classList.toggle('is-scrolled', y > 40);
  toTop?.classList.toggle('is-visible', y > 600);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const setMenu = (open) => {
  nav?.classList.toggle('is-open', open);
  burger?.setAttribute('aria-expanded', String(open));
};
burger?.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
document.querySelectorAll('#nav-links a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

const links = new Map([...document.querySelectorAll('[data-spy]')].map((a) => [a.dataset.spy, a]));
if (links.size && 'IntersectionObserver' in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.remove('is-active'));
      links.get(en.target.id)?.classList.add('is-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
}

// ----- Apparition au scroll -----
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

// ----- Machine à écrire -----
const typed = document.querySelector('.typed');
if (typed && !reduceMotion) {
  let words = [];
  try { words = JSON.parse(typed.dataset.words || '[]'); } catch (e) {}
  if (words.length > 1) {
    let w = 0; let i = words[0].length; let deleting = true;
    const tick = () => {
      const word = words[w];
      typed.textContent = word.slice(0, i);
      let delay = deleting ? 35 : 75;
      if (deleting) {
        i--;
        if (i < 0) { deleting = false; w = (w + 1) % words.length; i = 0; delay = 300; }
      } else {
        i++;
        if (i > words[w].length) { deleting = true; i = words[w].length; delay = 1800; }
      }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 2200);
  }
}

// ----- Filtres projets -----
const grid = document.getElementById('projects-grid');
document.querySelectorAll('[data-filter]').forEach((btn, _, all) => {
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    all.forEach((b) => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    grid?.querySelectorAll('.project').forEach((card) => {
      const tags = (card.dataset.tags || '').split('|');
      const show = f === 'all' || tags.includes(f);
      card.classList.toggle('is-hidden', !show);
      if (show) card.classList.add('is-visible');
    });
  });
});
