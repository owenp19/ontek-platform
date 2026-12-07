function normalizePath(pathname) {
  const cleaned = pathname.replace(/\/index\.html$/i, '/');
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

function syncActiveNavLink(nav) {
  if (!nav) {
    return;
  }

  const currentPath = normalizePath(window.location.pathname);

  nav.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (!href || href.startsWith('#')) {
      return;
    }

    let targetUrl;
    try {
      targetUrl = new URL(href, window.location.origin);
    } catch {
      return;
    }

    if (targetUrl.origin !== window.location.origin || targetUrl.hash) {
      return;
    }

    const isMatch = normalizePath(targetUrl.pathname) === currentPath;
    if (isMatch && !(currentPath === '/' && link.getAttribute('href') === '#inicio')) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('is-active');
    } else if (link.getAttribute('aria-current') === 'page' && !isMatch) {
      link.removeAttribute('aria-current');
      link.classList.remove('is-active');
    }
  });
}

export function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) {
    return;
  }

  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');

  syncActiveNavLink(nav);

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (!toggle || !nav) {
    return;
  }

  const setOpen = (open, returnFocus = true) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);

    if (open) {
      const firstLink = nav.querySelector('a');
      if (firstLink) {
        firstLink.focus();
      }
    } else if (returnFocus) {
      toggle.focus();
    }
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setOpen(false, false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });

  const desktopQuery = window.matchMedia('(min-width: 901px)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) {
      setOpen(false, false);
    }
  });
}
