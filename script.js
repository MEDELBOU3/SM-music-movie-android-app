
(() => {
  'use strict';

  // SM HUB official Android release
  const RELEASE = {
    url: 'https://github.com/MEDELBOU3/SM-music-movie-android-app/releases/latest/download/SM-HUB-v1.0.0.apk',
    version: '1.0.0',
    size: '18.74 MB',
    date: '11 Dec 2026',
    sha256: 'Not published yet'
  };

  const APK_URL = RELEASE.url;

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;

    // Lucide icons
    const draw = () => {
      if (window.lucide) {
        window.lucide.createIcons();
      }
    };

    draw();

    // Current year
    const yearElement = document.getElementById('yr');

    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }

    // Mobile navigation
    const nav = document.getElementById('nav');
    const menu = document.querySelector('.menu');

    const setMenu = (open) => {
      if (!nav || !menu) return;

      nav.classList.toggle('open', open);

      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute(
        'aria-label',
        open ? 'Close menu' : 'Open menu'
      );

      menu.innerHTML = `
        <i data-lucide="${open ? 'x' : 'menu'}"
           aria-hidden="true"></i>
      `;

      draw();
    };

    if (nav && menu) {
      menu.addEventListener('click', () => {
        setMenu(!nav.classList.contains('open'));
      });

      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          setMenu(false);
        });
      });

      document.addEventListener('keydown', (event) => {
        if (
          event.key === 'Escape' &&
          nav.classList.contains('open')
        ) {
          setMenu(false);
          menu.focus();
        }
      });
    }

    // APK download
    const downloadButton = document.getElementById('dl');
    const downloadNote = document.getElementById('dl-note');

    if (downloadButton && APK_URL) {
      downloadButton.href = APK_URL;

      downloadButton.setAttribute(
        'download',
        'SM-HUB-v1.0.0.apk'
      );

      downloadButton.setAttribute(
        'aria-label',
        'Download SM HUB version 1.0.0 for Android'
      );

      if (downloadNote) {
        downloadNote.textContent =
          'Android 7.0 or later · Version 1.0.0 · 18.74 MB';
      }
    } else if (downloadButton) {
      downloadButton.addEventListener('click', (event) => {
        event.preventDefault();

        if (downloadNote) {
          downloadNote.textContent =
            'Download is temporarily unavailable.';
        }
      });
    }

    // Release information
    document.querySelectorAll('[data-rel]').forEach((element) => {
      const key = element.dataset.rel;
      element.textContent = RELEASE[key] || '—';
    });

    // Ticker animation controls
    const ticker = document.querySelector('.ticker');
    const tickButton = document.querySelector('.tick-btn');

    if (ticker && tickButton) {
      tickButton.addEventListener('click', () => {
        const paused = ticker.classList.toggle('paused');

        tickButton.setAttribute(
          'aria-pressed',
          String(paused)
        );

        tickButton.setAttribute(
          'aria-label',
          paused ? 'Play animation' : 'Pause animation'
        );

        tickButton.innerHTML = `
          <i data-lucide="${paused ? 'play' : 'pause'}"
             aria-hidden="true"></i>
        `;

        draw();
      });
    }

    // Scroll reveal
    // Respect the user's reduced-motion preference.
    if (
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      'IntersectionObserver' in window
    ) {
      root.classList.add('js');

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: '0px 0px -10% 0px'
        }
      );

      document.querySelectorAll('.reveal').forEach((element) => {
        observer.observe(element);
      });
    }

    // Graceful fallback for missing images
    document.querySelectorAll('img').forEach((image) => {
      image.addEventListener(
        'error',
        () => {
          image.classList.add('missing');
        },
        { once: true }
      );
    });
  });
})();
