(() => {
  'use strict';
  // Fill these in when the release is published.
  const RELEASE = {
     url: 'https://github.com/MEDELBOU3/SM-music-movie-android-app/releases/latest/download/SM-HUB-v1.0.0.apk',
     version: '1.0.0',
     size: '18.74 MB',
     date: '11 Dec 2026',
     sha256: '—'
  };
  const APK_URL = RELEASE.url;

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const draw = () => window.lucide && window.lucide.createIcons();
    draw();

    document.getElementById('yr').textContent = new Date().getFullYear();

    // Mobile menu
    const nav = document.getElementById('nav');
    const menu = document.querySelector('.menu');
    const setMenu = (open) => {
      nav.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}" aria-hidden="true"></i>`;
      draw();
    };
    menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

    // Download button
    const dl = document.getElementById('dl');
    if (APK_URL) { dl.href = APK_URL; dl.setAttribute('download', ''); }
    else dl.addEventListener('click', e => {
      e.preventDefault();
      document.getElementById('dl-note').textContent = 'The APK link will appear here when the release is published…';
    });

    document.querySelectorAll('[data-rel]').forEach(el => { el.textContent = RELEASE[el.dataset.rel] || '—'; });

    // Ticker pause button
    const ticker = document.querySelector('.ticker');
    const tickBtn = document.querySelector('.tick-btn');
    tickBtn.addEventListener('click', () => {
      const paused = ticker.classList.toggle('paused');
      tickBtn.setAttribute('aria-pressed', String(paused));
      tickBtn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
      tickBtn.innerHTML = `<i data-lucide="${paused ? 'play' : 'pause'}" aria-hidden="true"></i>`;
      draw();
    });

    // Scroll reveal (skipped when reduced motion is on)
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
      root.classList.add('js');
      const io = new IntersectionObserver(entries => entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }), { rootMargin: '0px 0px -10% 0px' });
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    }

    // Graceful fallback for missing screenshots
    document.querySelectorAll('img').forEach(img => img.addEventListener('error', () => img.classList.add('missing'), { once: true }));
  });
})();
