(function () {
  'use strict';

  /* ── Theme ── */
  const root = document.documentElement;
  const saved = localStorage.getItem('mayhemTheme');
  const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  root.dataset.theme = saved || preferred;

  function syncTheme() {
    const isLight = root.dataset.theme === 'light';
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.textContent = isLight ? 'Dark' : 'Light';
      btn.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} mode`);
    });
  }
  syncTheme();

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('mayhemTheme', root.dataset.theme);
      syncTheme();
    });
  });

  /* ── Mobile menu ── */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? 'Close' : 'Menu';
    });
  }
  document.querySelectorAll('.mobile-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      document.body.classList.remove('menu-open');
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = 'Menu';
      }
    });
  });

  /* ── Service pre-selection via data-project links ── */
  document.querySelectorAll('[data-project]').forEach((link) => {
    link.addEventListener('click', () => {
      localStorage.setItem('mayhemSelectedService', link.dataset.project || '');
    });
  });
  const serviceSelect = document.querySelector('#service');
  const selectedService = localStorage.getItem('mayhemSelectedService');
  if (serviceSelect && selectedService) {
    serviceSelect.value = selectedService;
    localStorage.removeItem('mayhemSelectedService');
  }

  /* ── Contact form ── */
  const form = document.querySelector('#project-form');
  const toast = document.querySelector('#toast');
  if (form && toast) {
    let toastTimer;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();

      clearTimeout(toastTimer);
      toast.classList.remove('show');

      if (!name || !email) {
        toast.textContent = 'Please enter your name and email so Mayhem can respond.';
      } else {
        toast.textContent = `Thanks ${name} — your enquiry is on its way to Mayhem Collectives.`;
        form.reset();
      }

      // Re-trigger animation
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          toast.classList.add('show');
          toastTimer = setTimeout(() => toast.classList.remove('show'), 5000);
        });
      });
    });
  }

  /* ── Custom cursor (pointer devices only) ── */
  if (window.matchMedia('(pointer: fine)').matches) {
    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'studio-cursor';
    ring.className = 'studio-cursor-ring';
    document.body.append(dot, ring);

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top  = `${my}px`;
      document.body.classList.add('cursor-ready');
    });

    (function tick() {
      rx += (mx - rx) * 0.13;
      ry += (my - ry) * 0.13;
      ring.style.left = `${rx}px`;
      ring.style.top  = `${ry}px`;
      requestAnimationFrame(tick);
    })();

    const hoverEls = 'a, button, input, select, textarea, .card, .service-card, .media-card, .process-step, .contact-card, .vision-card, .stat';
    document.querySelectorAll(hoverEls).forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    window.addEventListener('mouseleave', () => document.body.classList.remove('cursor-ready'));
    window.addEventListener('mouseenter', () => document.body.classList.add('cursor-ready'));
  }

})();
