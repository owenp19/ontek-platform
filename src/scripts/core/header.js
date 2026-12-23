import { t } from '../../i18n/index.js';

const MOBILE_TABS = [
  {
    key: 'inicio',
    href: '/',
    label: 'Inicio',
    icon: 'M14 21C13.4477 21 13 20.5523 13 20V12C13 11.4477 13.4477 11 14 11H20C20.5523 11 21 11.4477 21 12V20C21 20.5523 20.5523 21 20 21H14ZM4 13C3.44772 13 3 12.5523 3 12V4C3 3.44772 3.44772 3 4 3H10C10.5523 3 11 3.44772 11 4V12C11 12.5523 10.5523 13 10 13H4ZM9 11V5H5V11H9ZM4 21C3.44772 21 3 20.5523 3 20V16C3 15.4477 3.44772 15 4 15H10C10.5523 15 11 15.4477 11 16V20C11 20.5523 10.5523 21 10 21H4ZM5 19H9V17H5V19ZM15 19H19V13H15V19ZM13 4C13 3.44772 13.4477 3 14 3H20C20.5523 3 21 3.44772 21 4V8C21 8.55228 20.5523 9 20 9H14C13.4477 9 13 8.55228 13 8V4ZM15 5V7H19V5H15Z'
  },
  {
    key: 'servicios',
    href: '/pages/servicios/',
    label: 'Servicios',
    icon: 'M15 3H9V5H11V6.04938C5.94668 6.5511 2 10.8147 2 16V17H22V16C22 10.8147 18.0533 6.5511 13 6.04938V5H15V3ZM12 8C16.0796 8 19.446 11.0537 19.9381 15H4.06189C4.55399 11.0537 7.92038 8 12 8ZM23 20V18H1V20H23Z'
  },
  {
    key: 'portafolio',
    href: '/pages/portafolio/',
    label: 'Portafolio',
    icon: 'M20 13C18.3221 13 16.7514 13.4592 15.4068 14.2587C16.5908 15.6438 17.5269 17.2471 18.1465 19H20V13ZM16.0037 19C14.0446 14.3021 9.4079 11 4 11V19H16.0037ZM4 9C7.82914 9 11.3232 10.4348 13.9738 12.7961C15.7047 11.6605 17.7752 11 20 11V3H21.0082C21.556 3 22 3.44495 22 3.9934V20.0066C22 20.5552 21.5447 21 21.0082 21H2.9918C2.44405 21 2 20.5551 2 20.0066V3.9934C2 3.44476 2.45531 3 2.9918 3H6V1H8V5H4V9ZM18 1V5H10V3H16V1H18ZM16.5 10C15.6716 10 15 9.32843 15 8.5C15 7.67157 15.6716 7 16.5 7C17.3284 7 18 7.67157 18 8.5C18 9.32843 17.3284 10 16.5 10Z'
  },
  {
    key: 'herramientas',
    href: '/pages/herramientas/',
    label: 'Herramientas',
    icon: 'M5.32943 3.27158C6.56252 2.8332 7.9923 3.10749 8.97927 4.09446C10.1745 5.28971 10.3712 7.10557 9.56926 8.50819L20.2929 19.2318L18.8787 20.646L8.15505 9.92241C6.75243 10.7243 4.93657 10.5276 3.74132 9.3324C2.75435 8.34543 2.48006 6.91566 2.91844 5.68256L5.70711 8.47123L8.12132 6.05702L5.32943 3.27158ZM15.7071 13.6492L19.9497 9.4066C20.3403 9.01608 20.9735 9.01608 21.364 9.4066C21.7545 9.79712 21.7545 10.4303 21.364 10.8208L17.1213 15.0635L15.7071 13.6492ZM11.1109 16.8312L6.86827 21.0738C6.47774 21.4643 5.84458 21.4643 5.45405 21.0738L2.62563 18.2454C2.2351 17.8549 2.2351 17.2217 2.62563 16.8312L6.86827 12.5886L8.28249 14.0028L4.74695 17.5383L6.16116 18.9525L9.6967 15.417L11.1109 16.8312Z'
  },
  {
    key: 'nosotros',
    href: '/pages/nosotros/',
    label: 'Nosotros',
    icon: 'M12 11C14.7614 11 17 13.2386 17 16V22H15V16C15 14.4023 13.7511 13.0963 12.1763 13.0051L12 13C10.4023 13 9.09634 14.2489 9.00509 15.8237L9 16V22H7V16C7 13.2386 9.23858 11 12 11ZM5.5 14C5.77885 14 6.05009 14.0326 6.3101 14.0942C6.14202 14.594 6.03873 15.122 6.00896 15.6693L6 16L6.0007 16.0856C5.88757 16.0456 5.76821 16.0187 5.64446 16.0069L5.5 16C4.7203 16 4.07955 16.5949 4.00687 17.3555L4 17.5V22H2V17.5C2 15.567 3.567 14 5.5 14ZM18.5 14C20.433 14 22 15.567 22 17.5V22H20V17.5C20 16.7203 19.4051 16.0796 18.6445 16.0069L18.5 16C18.3248 16 18.1566 16.03 18.0003 16.0852L18 16C18 15.3343 17.8916 14.694 17.6915 14.0956C17.9499 14.0326 18.2211 14 18.5 14ZM5.5 8C6.88071 8 8 9.11929 8 10.5C8 11.8807 6.88071 13 5.5 13C4.11929 13 3 11.8807 3 10.5C3 9.11929 4.11929 8 5.5 8ZM18.5 8C19.8807 8 21 9.11929 21 10.5C21 11.8807 19.8807 13 18.5 13C17.1193 13 16 11.8807 16 10.5C16 9.11929 17.1193 8 18.5 8ZM5.5 10C5.22386 10 5 10.2239 5 10.5C5 10.7761 5.22386 11 5.5 11C5.77614 11 6 10.7761 6 10.5C6 10.2239 5.77614 10 5.5 10ZM18.5 10C18.2239 10 18 10.2239 18 10.5C18 10.7761 18.2239 11 18.5 11C18.7761 11 19 10.7761 19 10.5C19 10.2239 18.7761 10 18.5 10ZM12 2C14.2091 2 16 3.79086 16 6C16 8.20914 14.2091 10 12 10C9.79086 10 8 8.20914 8 6C8 3.79086 9.79086 2 12 2ZM12 4C10.8954 4 10 4.89543 10 6C10 7.10457 10.8954 8 12 8C13.1046 8 14 7.10457 14 6C14 4.89543 13.1046 4 12 4Z'
  },
  {
    key: 'contacto',
    href: '/pages/contacto/',
    label: 'Contacto',
    icon: 'M19 7H24V9H19V7ZM17 12H24V14H17V12ZM20 17H24V19H20V17ZM2 22C2 17.5817 5.58172 14 10 14C14.4183 14 18 17.5817 18 22H16C16 18.6863 13.3137 16 10 16C6.68629 16 4 18.6863 4 22H2ZM10 13C6.685 13 4 10.315 4 7C4 3.685 6.685 1 10 1C13.315 1 16 3.685 16 7C16 10.315 13.315 13 10 13ZM10 11C12.21 11 14 9.21 14 7C14 4.79 12.21 3 10 3C7.79 3 6 4.79 6 7C6 9.21 7.79 11 10 11Z'
  }
];

function normalizePath(pathname) {
  const cleaned = pathname.replace(/\/index\.html$/i, '/');
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

function resolveTabHref(tab) {
  try {
    return normalizePath(new URL(tab.href, window.location.origin).pathname);
  } catch {
    return '';
  }
}

function pathMatchesSection(currentPath, targetPath) {
  return targetPath === currentPath || (targetPath !== '/' && currentPath.startsWith(targetPath));
}

function getActiveMobileTab() {
  const currentPath = normalizePath(window.location.pathname);
  return (
    MOBILE_TABS.find((tab) => pathMatchesSection(currentPath, resolveTabHref(tab))) || MOBILE_TABS[0]
  );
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

    const isMatch = pathMatchesSection(currentPath, normalizePath(targetUrl.pathname));
    if (isMatch && !(currentPath === '/' && link.getAttribute('href') === '#inicio')) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('is-active');
    } else if (link.getAttribute('aria-current') === 'page' && !isMatch) {
      link.removeAttribute('aria-current');
      link.classList.remove('is-active');
    }
  });
}

function mobileTabIcon(path) {
  return `<svg class="mobile-tab-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="${path}"></path></svg>`;
}

function mobileTabbarMarkup() {
  const isHome = normalizePath(window.location.pathname) === '/';
  const items = MOBILE_TABS.map((tab) => {
    const href = tab.key === 'inicio' && isHome ? '#inicio' : tab.href;
    return `
      <li class="mobile-tab-item">
        <a class="mobile-tab" href="${href}" data-mobile-tab="${tab.key}">
          ${mobileTabIcon(tab.icon)}
          <span class="mobile-tab-label" data-mobile-tab-label="${tab.label}">${t(tab.label)}</span>
        </a>
      </li>
    `;
  }).join('');

  return `
    <nav class="mobile-tabbar" aria-label="${t('Navegación inferior')}" data-mobile-tabbar>
      <span class="mobile-tabbar-indicator" aria-hidden="true"></span>
      <ul class="mobile-tabbar-list">${items}</ul>
    </nav>
  `;
}

function syncMobileShell(tabbar, sectionLabel) {
  const activeTab = getActiveMobileTab();
  const activeIndex = Math.max(
    0,
    MOBILE_TABS.findIndex((tab) => tab.key === activeTab.key)
  );

  if (sectionLabel) {
    sectionLabel.textContent = t(activeTab.label);
  }

  if (!tabbar) {
    return;
  }

  tabbar.style.setProperty('--active-index', String(activeIndex));
  tabbar.querySelectorAll('[data-mobile-tab]').forEach((link) => {
    const isActive = link.getAttribute('data-mobile-tab') === activeTab.key;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function initMobilePageTransitions() {
  const mobileQuery = window.matchMedia('(max-width: 900px)');
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let leaving = false;

  document.addEventListener('click', (event) => {
    if (!mobileQuery.matches || reducedQuery.matches || leaving) {
      return;
    }
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const targetElement = event.target instanceof Element ? event.target : null;
    const link = targetElement?.closest('a[href]');
    if (!link || link.hasAttribute('download')) {
      return;
    }

    const target = link.getAttribute('target');
    if (target && target !== '_self') {
      return;
    }

    const rawHref = link.getAttribute('href');
    if (
      !rawHref ||
      rawHref.startsWith('#') ||
      /^(mailto:|tel:|javascript:)/i.test(rawHref)
    ) {
      return;
    }

    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (url.origin !== window.location.origin) {
      return;
    }

    if (
      url.pathname === window.location.pathname &&
      url.search === window.location.search
    ) {
      return;
    }

    event.preventDefault();
    leaving = true;
    document.documentElement.classList.add('is-page-leaving');
    window.setTimeout(() => {
      window.location.href = url.href;
    }, 160);
  });

  window.addEventListener('pageshow', () => {
    leaving = false;
    document.documentElement.classList.remove('is-page-leaving');
    document.documentElement.classList.add('is-page-ready');
  });
}

export function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) {
    return;
  }

  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');

  let sectionLabel = header.querySelector('[data-mobile-section]');
  if (!sectionLabel) {
    sectionLabel = document.createElement('span');
    sectionLabel.className = 'mobile-appbar-section';
    sectionLabel.setAttribute('data-mobile-section', '');
    const tools = header.querySelector('.header-tools');
    if (tools?.parentNode) {
      tools.parentNode.insertBefore(sectionLabel, tools);
    } else {
      header.querySelector('.header-inner')?.append(sectionLabel);
    }
  }

  let tabbar = document.querySelector('[data-mobile-tabbar]');
  if (!tabbar) {
    document.body.insertAdjacentHTML('beforeend', mobileTabbarMarkup());
    tabbar = document.querySelector('[data-mobile-tabbar]');
  }

  document.documentElement.classList.add('is-page-ready');
  syncActiveNavLink(nav);
  syncMobileShell(tabbar, sectionLabel);
  initMobilePageTransitions();

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const syncLocale = () => {
    if (toggle) {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-label', isOpen ? t('Cerrar menú') : t('Abrir menú'));
    }
    if (tabbar) {
      tabbar.setAttribute('aria-label', t('Navegación inferior'));
      tabbar.querySelectorAll('[data-mobile-tab-label]').forEach((label) => {
        label.textContent = t(label.getAttribute('data-mobile-tab-label') || '');
      });
    }
    syncMobileShell(tabbar, sectionLabel);
  };

  window.addEventListener('ontek:localechange', syncLocale);

  if (!toggle || !nav) {
    return;
  }

  const setOpen = (open, returnFocus = true) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? t('Cerrar menú') : t('Abrir menú'));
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
