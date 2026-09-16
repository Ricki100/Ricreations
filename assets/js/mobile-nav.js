(() => {
  'use strict';
  const mobileQuery = window.matchMedia('(max-width: 767px)');

  document.querySelectorAll('nav.site-nav').forEach((nav, index) => {
    const toggle = nav.querySelector('.menu-toggle');
    const links = nav.querySelector('.nav-links');
    if (!toggle || !links) return;
    if (!links.id) links.id = `socialNavLinks${index || ''}`;
    toggle.setAttribute('aria-controls', links.id);

    const close = (restoreFocus = false) => {
      nav.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      if (restoreFocus) toggle.focus();
    };
    const open = () => {
      nav.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
    };

    toggle.addEventListener('click', () => nav.classList.contains('menu-open') ? close() : open());
    links.addEventListener('click', (event) => { if (event.target.closest('a')) close(); });
    document.addEventListener('click', (event) => { if (nav.classList.contains('menu-open') && !nav.contains(event.target)) close(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && nav.classList.contains('menu-open')) close(true); });
    mobileQuery.addEventListener('change', (event) => { if (!event.matches) close(); });
  });
})();
