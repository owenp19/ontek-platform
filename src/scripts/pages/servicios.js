import {
  COMMERCIAL_CONDITIONS,
  PACKAGES,
  SERVICE_CATEGORIES,
  SERVICES,
  formatCop,
  getCategoryName,
  getPackageQuoteUrl,
  getPackageTotals,
  getServiceById,
  getServiceQuoteUrl
} from '../../data/services.js';
import { initI18n, t } from '../../i18n/index.js';
import { initAiAssistant } from '../core/ai-assistant.js';
import { initFooterYear } from '../core/footer.js';
import { initHeader } from '../core/header.js';
import { initHero3D } from '../core/hero3d.js';
import { initMotion } from '../core/motion.js';
import { initPageTransition } from '../core/page-transition.js';

const HASH_FILTERS = {
  '#desarrollo-software': 'software',
  '#diseno-web': 'web',
  '#diseno-grafico': 'grafico',
  '#folletos-pdf': 'pdf',
  '#servicios': 'all'
};

const iconMarkup = (id) =>
  `<svg class="icon" aria-hidden="true"><use href="#${id}"></use></svg>`;

const priceMarkup = (service) => {
  const prefix = service.priceType === 'desde' ? t('Desde') : t('Precio base');
  return `<span class="price-prefix">${prefix}</span><strong class="price-value">${formatCop(service.price)}</strong><span class="price-currency">COP</span>`;
};

function renderFilters() {
  const container = document.querySelector('[data-service-filters]');
  if (!container) return null;

  container.innerHTML = SERVICE_CATEGORIES.map(
    (category, index) => `
      <button
        class="catalog-filter${index === 0 ? ' is-active' : ''}"
        type="button"
        data-filter="${category.id}"
        aria-pressed="${index === 0 ? 'true' : 'false'}"
      >${t(category.name)}</button>
    `
  ).join('');

  return container;
}

function serviceCardMarkup(service, index) {
  const category = t(getCategoryName(service.category));
  return `
    <article class="catalog-card" data-service-card data-category="${service.category}" data-service-id="${service.id}" style="--card-index:${index}">
      <div class="catalog-card-top">
        <span class="catalog-card-icon">${iconMarkup(service.icon)}</span>
        <span class="catalog-card-category">${category}${service.isAddon ? ` ${t('· Adicional')}` : ''}</span>
      </div>
      <h3 class="catalog-card-title">${t(service.name)}</h3>
      <p class="catalog-card-desc">${t(service.description)}</p>
      <ul class="catalog-card-benefits">
        ${service.benefits.map((benefit) => `<li>${iconMarkup('i-check')}<span>${t(benefit)}</span></li>`).join('')}
      </ul>
      <div class="catalog-card-price">
        ${priceMarkup(service)}
        <span class="catalog-card-payment">${t(service.paymentModality)}</span>
      </div>
      <div class="catalog-card-actions">
        <button class="btn btn-secondary catalog-details-btn" type="button" data-service-details="${service.id}">${t('Ver detalles')}</button>
        <a class="btn btn-primary" href="${getServiceQuoteUrl(service.id)}">${t('Solicitar cotización')}</a>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  grid.innerHTML = SERVICES.map((service, index) => serviceCardMarkup(service, index)).join('');
}

function packageCardMarkup(pack, index) {
  const { items, individualTotal, savings, discount } = getPackageTotals(pack);
  const included = items
    .map(({ service, quantity }) => {
      const name = service ? t(service.name) : t('Servicio');
      return `<li>${iconMarkup('i-check')}<span>${name}${quantity > 1 ? ` <strong>×${quantity}</strong>` : ''}</span></li>`;
    })
    .join('');

  return `
    <article class="package-card${pack.badge ? ' is-featured' : ''}" data-package-card="${pack.id}" style="--card-index:${index}">
      ${pack.badge ? `<span class="package-badge">${t(pack.badge)}</span>` : ''}
      <span class="package-icon">${iconMarkup(pack.icon)}</span>
      <h3 class="package-name">${t(pack.name)}</h3>
      <p class="package-subtitle">${t(pack.subtitle)}</p>
      <p class="package-desc">${t(pack.description)}</p>

      <div class="package-pricing">
        <p class="package-individual">${t('Precio individual de referencia:')} <s>${formatCop(individualTotal)}</s></p>
        <p class="package-price">
          <span class="package-price-value">${formatCop(pack.price)}</span>
          <span class="package-price-currency">COP</span>
        </p>
        <p class="package-savings">${t('Ahorras {amount}', { amount: formatCop(savings) })} <span>(${discount}%)</span></p>
      </div>

      <h4 class="package-list-title">${t('Servicios incluidos')}</h4>
      <ul class="package-list">${included}</ul>
      <ul class="package-benefits">
        ${pack.benefits.map((benefit) => `<li>${t(benefit)}</li>`).join('')}
      </ul>
      <p class="package-audience">${t(pack.audience)}</p>

      <div class="package-actions">
        <a class="btn btn-primary btn-block" href="${getPackageQuoteUrl(pack.id)}">${t('Elegir paquete')}</a>
        <a class="btn btn-ghost btn-block" href="${getPackageQuoteUrl(pack.id, true)}">${t('Personalizar paquete')}</a>
      </div>
    </article>
  `;
}

function renderPackages() {
  const grid = document.getElementById('packages-grid');
  if (!grid) return;

  grid.innerHTML = PACKAGES.map((pack, index) => packageCardMarkup(pack, index)).join('');
}

function initCatalog() {
  const filters = renderFilters();
  const grid = document.getElementById('services-grid');
  if (!filters || !grid) return;

  renderCatalog();
  const count = document.getElementById('services-count');
  let activeFilter = 'all';

  const getCards = () => Array.from(grid.querySelectorAll('[data-service-card]'));

  const updateCount = (visibleCards) => {
    if (!count) return;
    const label = t(getCategoryName(activeFilter));
    const prefix =
      activeFilter === 'all'
        ? t('Mostrando todos los servicios')
        : t('Mostrando {category}', { category: label });
    count.textContent = t('{prefix} ({count} {noun})', {
      prefix,
      count: visibleCards,
      noun: visibleCards === 1 ? t('servicio') : t('servicios')
    });
  };

  const applyFilter = (filterId, { animate = false } = {}) => {
    activeFilter = SERVICE_CATEGORIES.some((category) => category.id === filterId)
      ? filterId
      : 'all';

    let visible = 0;
    getCards().forEach((card) => {
      const matches = activeFilter === 'all' || card.dataset.category === activeFilter;
      card.hidden = !matches;
      if (matches) {
        card.style.setProperty('--card-index', String(visible));
        visible += 1;
        if (animate) {
          card.style.animation = 'none';
          // Forzar reinicio de la animación de entrada al cambiar de filtro.
          void card.offsetWidth;
          card.style.animation = '';
        }
      }
    });

    filters.querySelectorAll('[data-filter]').forEach((button) => {
      const isActive = button.dataset.filter === activeFilter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    updateCount(visible);
  };

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    applyFilter(button.dataset.filter, { animate: true });
  });

  const applyHash = () => {
    const filter = HASH_FILTERS[window.location.hash];
    if (filter) applyFilter(filter, { animate: true });
  };

  window.addEventListener('hashchange', applyHash);
  window.addEventListener('ontek:localechange', () => {
    const currentFilter = activeFilter;
    renderFilters();
    renderCatalog();
    applyFilter(currentFilter);
  });

  applyFilter('all');
  if (window.location.hash in HASH_FILTERS) {
    const target = document.getElementById('servicios');
    target?.scrollIntoView({ block: 'start' });
    applyHash();
  }
}

function initServiceDialog() {
  const dialog = document.getElementById('service-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const title = document.getElementById('service-dialog-title');
  const category = document.getElementById('service-dialog-category');
  const description = document.getElementById('service-dialog-desc');
  const price = document.getElementById('service-dialog-price');
  const scope = document.getElementById('service-dialog-scope');
  const meta = document.getElementById('service-dialog-meta');
  const quote = document.getElementById('service-dialog-quote');
  let currentServiceId = null;

  const renderServiceDetails = (service) => {
    category.textContent = `${t(getCategoryName(service.category))}${service.isAddon ? ` ${t('· Servicio adicional')}` : ''}`;
    title.textContent = t(service.name);
    description.textContent = t(service.description);
    price.textContent = t('{prefix} {price} COP · {modality}', {
      prefix: service.priceType === 'desde' ? t('Desde') : t('Precio base'),
      price: formatCop(service.price),
      modality: t(service.paymentModality)
    });
    scope.innerHTML = service.scope
      .map((item) => `<li>${iconMarkup('i-check')}<span>${t(item)}</span></li>`)
      .join('');
    meta.textContent = t(
      'El precio corresponde al alcance base. Las ampliaciones se cotizan por separado.'
    );
    quote.href = getServiceQuoteUrl(service.id);
  };

  const openService = (serviceId) => {
    const service = getServiceById(serviceId);
    if (!service) return;

    currentServiceId = service.id;
    renderServiceDetails(service);
    dialog.showModal();
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-service-details]');
    if (trigger) {
      openService(trigger.dataset.serviceDetails);
      return;
    }
    if (event.target.closest('[data-dialog-close]')) {
      dialog.close();
    }
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    dialog.classList.remove('is-open');
  });

  dialog.addEventListener('open', () => {
    dialog.classList.add('is-open');
  });

  window.addEventListener('ontek:localechange', () => {
    if (dialog.open && currentServiceId) {
      const service = getServiceById(currentServiceId);
      if (service) renderServiceDetails(service);
    }
  });
}

function renderConditions() {
  const list = document.getElementById('conditions-list');
  if (!list) return;
  list.innerHTML = COMMERCIAL_CONDITIONS.map(
    (condition) => `<li>${iconMarkup('i-check')}<span>${t(condition)}</span></li>`
  ).join('');
}

const init = () => {
  initI18n();
  initPageTransition();
  initHeader();
  initFooterYear();
  initCatalog();
  initServiceDialog();
  renderPackages();
  renderConditions();
  window.addEventListener('ontek:localechange', () => {
    renderPackages();
    renderConditions();
  });
  initMotion();
  initHero3D();
  initAiAssistant();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
