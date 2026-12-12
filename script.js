(() => {
  'use strict';

  const RELEASE = {
    url: 'https://github.com/MEDELBOU3/SM-music-movie-android-app/releases/latest/download/SM-HUB-v1.0.0.apk',
    version: '1.0.0',
    size: '18.74 MB',
    date: '11 Dec 2026',
    sha256: 'Not published yet'
  };

  const M = 'images/music-mode-ui/';
  const C = 'images/movie-mode-ui/';
  const RAILS = {
    music: [
      [M + 'discover-music-page.png', 'Discover'],
      [M + 'music-player.png', 'Player'],
      [M + 'search-music-page.png', 'Search'],
      [M + 'likede-music-page.png', 'Liked songs'],
      [M + 'profile-page.png', 'Profile']
    ],
    cinema: [
      [C + 'home.png', 'Home'],
      [C + 'explore-movies.png', 'Explore'],
      [C + 'details-movie-view.png', 'Details'],
      [C + 'movies-player.png', 'Player'],
      [C + 'episodes.png', 'Episodes'],
      [C + 'saved.png', 'Saved'],
      [C + 'netflix-network.png', 'Netflix'],
      [C + 'amazon-prime-net.png', 'Prime Video'],
      [C + 'disneyplus-net.png', 'Disney+'],
      [C + 'hbo-net.png', 'HBO'],
      [C + 'appleTvplus-net.png', 'Apple TV+'],
      [C + 'crunchyrool-net.png', 'Crunchyroll'],
      [C + 'settings-movies-mode.png', 'Settings']
    ]
  };

  document.addEventListener('DOMContentLoaded', () => {
    const draw = () => window.lucide && window.lucide.createIcons();

    // Build screen rails
    document.querySelectorAll('[data-rail]').forEach((track) => {
      track.innerHTML = RAILS[track.dataset.rail].map(([src, name]) =>
        `<figure class="shot"><div class="phone"><img src="${src}" alt="${name} screen" loading="lazy"></div><figcaption>${name}</figcaption></figure>`
      ).join('');
    });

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
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
    });

    // Download + release info
    const dl = document.getElementById('dl');
    const note = document.getElementById('dl-note');
    dl.href = RELEASE.url;
    dl.setAttribute('download', 'SM-HUB-v' + RELEASE.version + '.apk');
    dl.setAttribute('aria-label', 'Download SM HUB version ' + RELEASE.version + ' for Android');
    note.textContent = 'Android 7.0 or later, version ' + RELEASE.version + ', ' + RELEASE.size;
    document.querySelectorAll('[data-rel]').forEach((el) => { el.textContent = RELEASE[el.dataset.rel] || '-'; });

    // Image fallback
    document.querySelectorAll('img').forEach((img) =>
      img.addEventListener('error', () => { img.style.minHeight = '200px'; img.style.background = '#1d1d1d'; }, { once: true }));

    // Motion
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    // One orchestrated moment: hero entrance
    gsap.from('.hero-copy > *', { y: 30, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out' });
    gsap.from('.stage', { y: 140, opacity: 0, duration: 1, ease: 'power3.out', delay: .25 });
    // Phones drift at different speeds while the hero scrolls away
    [['.p-l', -70], ['.p-c', -30], ['.p-r', -110]].forEach(([s, y]) =>
      gsap.to(s, { y, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } }));

    // Pinned horizontal scroll on desktop, native swipe on mobile
    ScrollTrigger.matchMedia({
      '(min-width: 861px)': () => {
        document.querySelectorAll('.hs').forEach((sec) => {
          const track = sec.querySelector('.hs-track');
          const bar = sec.querySelector('.hs-bar i');
          sec.classList.add('pin');
          const dist = () => Math.max(0, track.scrollWidth - innerWidth);
          gsap.to(track, {
            x: () => -dist(), ease: 'none',
            scrollTrigger: {
              trigger: sec, pin: true, scrub: .6, anticipatePin: 1,
              end: () => '+=' + dist(), invalidateOnRefresh: true,
              onUpdate: (s) => { bar.style.transform = `scaleX(${s.progress})`; }
            }
          });
        });
        return () => document.querySelectorAll('.hs').forEach((s) => s.classList.remove('pin'));
      }
    });

    // Gentle reveal for content blocks below the rails
    document.documentElement.classList.add('gsap');
    document.querySelectorAll('.card,.steps li,.faq details,.cta').forEach((el) => el.classList.add('rv'));
    ScrollTrigger.batch('.rv', {
      start: 'top 90%', once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: .6, stagger: .08, ease: 'power2.out' })
    });
  });
})();
