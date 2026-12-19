/* ONTEK: transición global entre páginas internas. */
import { t } from '../../i18n/index.js';

const INTERNAL_ROUTES = new Set([
  '/',
  '/pages/servicios/',
  '/pages/portafolio/',
  '/pages/herramientas/',
  '/pages/nosotros/',
  '/pages/contacto/'
]);
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function normalizePath(pathname) {
  if (!pathname) return '/';
  let path = pathname.replace(/index\.html$/i, '');
  if (!path.startsWith('/')) path = `/${path}`;
  if (!path.endsWith('/')) path = `${path}/`;
  return path.replace(/\/{2,}/g, '/');
}

function isSameDocument(url) {
  const current = new URL(window.location.href);
  return (
    url.origin === current.origin &&
    normalizePath(url.pathname) === normalizePath(current.pathname) &&
    url.search === current.search
  );
}

function shouldHandleLink(anchor, event) {
  if (!anchor || event.defaultPrevented) return false;
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }
  if (anchor.hasAttribute('download')) return false;
  if (anchor.dataset.noPageTransition === 'true') return false;

  const target = (anchor.getAttribute('target') || '').trim().toLowerCase();
  if (target && target !== '_self') return false;

  const href = (anchor.getAttribute('href') || '').trim();
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return false;
  }
  if (/^(javascript|whatsapp):/i.test(href)) return false;

  let url;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return false;
  }

  if (url.origin !== window.location.origin) return false;
  if (/^wa\.me$/i.test(url.hostname)) return false;
  if (isSameDocument(url)) return false;

  // Solo rutas internas reales del sitio (evita interceptar descargas/archivos).
  const path = normalizePath(url.pathname);
  if (!INTERNAL_ROUTES.has(path)) return false;

  return true;
}

function buildMarkup() {
  return `
    <div class="page-transition" data-page-transition aria-hidden="true">
      <div class="page-transition-inner" role="status" aria-live="polite" aria-atomic="true">
        <div class="page-transition-mark" aria-hidden="true">
          <span class="page-transition-glow"></span>
          <span class="page-transition-ring"></span>
          <img class="page-transition-logo" src="/assets/brand/ontek-isotipo-color.png" alt="" width="96" height="96" decoding="async">
        </div>
        <p class="page-transition-text" data-page-transition-text>${t('Cargando página...')}</p>
      </div>
    </div>
  `;
}

export function initPageTransition() {
  if (document.querySelector('[data-page-transition]')) return;

  document.body.insertAdjacentHTML('beforeend', buildMarkup());
  const root = document.querySelector('[data-page-transition]');
  const text = root?.querySelector('[data-page-transition-text]');
  if (!root || !text) return;

  let navigating = false;
  let hideTimer = 0;

  const setText = () => {
    text.textContent = t('Cargando página...');
  };

  const show = () => {
    window.clearTimeout(hideTimer);
    root.classList.add('is-visible');
    root.setAttribute('aria-hidden', 'false');
  };

  const hide = () => {
    window.clearTimeout(hideTimer);
    root.classList.remove('is-visible', 'is-leaving');
    root.setAttribute('aria-hidden', 'true');
    navigating = false;
  };

  setText();
  window.addEventListener('ontek:localechange', setText);

  // Oculta al volver desde BFCache o al restaurar la página.
  window.addEventListener('pageshow', () => {
    hide();
  });

  // Evita quedarse visible si la navegación se cancela.
  window.addEventListener('pagehide', () => {
    // No forzar mostrar: solo garantizar que no quede bloqueando al regresar.
  });

  document.addEventListener(
    'click',
    (event) => {
      if (navigating) return;
      const anchor = event.target.closest('a[href]');
      if (!anchor || !shouldHandleLink(anchor, event)) return;

      const url = new URL(anchor.href, window.location.href);
      event.preventDefault();
      navigating = true;
      show();

      const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
      const delay = reduced ? 0 : 120;
      window.setTimeout(() => {
        window.location.href = url.href;
      }, delay);
    },
    true
  );
}
