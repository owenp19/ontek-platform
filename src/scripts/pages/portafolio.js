import { PORTAFOLIO_PROJECTS } from '../../data/portafolio-projects.js';
import { initAiAssistant } from '../core/ai-assistant.js';
import { initFooterYear } from '../core/footer.js';
import { initHeader } from '../core/header.js';
import { initHero3D } from '../core/hero3d.js';
import { initMotion } from '../core/motion.js';

const CATEGORY_LABELS = {
  all: 'todas las categorías',
  software: 'Desarrollo de software',
  web: 'Diseño web',
  grafico: 'Diseño gráfico',
  pdf: 'Folletos y portafolios PDF'
};

function initPortfolioFilters() {
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-project-card]'));
  const statusEl = document.querySelector('[data-filter-status]');

  if (!buttons.length || !cards.length) {
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let transitionTimer = 0;

  const updateStatus = (filter, visibleCount) => {
    if (!statusEl) {
      return;
    }
    const label = CATEGORY_LABELS[filter] || filter;
    const noun = visibleCount === 1 ? 'demostración' : 'demostraciones';
    statusEl.textContent =
      filter === 'all'
        ? `Mostrando ${visibleCount} ${noun} en ${label}.`
        : `Mostrando ${visibleCount} ${noun} en ${label}.`;
  };

  const applyFilter = (filter) => {
    window.clearTimeout(transitionTimer);

    buttons.forEach((button) => {
      const isSelected = button.dataset.filter === filter;
      button.setAttribute('aria-pressed', String(isSelected));
      button.classList.toggle('is-active', isSelected);
    });

    let visibleCount = 0;
    const toShow = [];

    cards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      if (matches) {
        visibleCount += 1;
        card.hidden = false;
        card.classList.remove('is-filtered-out');
        toShow.push(card);
      } else {
        card.classList.add('is-filtered-out');
        card.hidden = true;
      }
    });

    if (!reducedMotion) {
      toShow.forEach((card, index) => {
        card.style.setProperty('--filter-delay', `${index * 45}ms`);
        card.classList.remove('is-filter-enter');
        void card.offsetWidth;
        card.classList.add('is-filter-enter');
      });

      transitionTimer = window.setTimeout(() => {
        toShow.forEach((card) => card.classList.remove('is-filter-enter'));
      }, 450);
    }

    updateStatus(filter, visibleCount);
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      applyFilter(button.dataset.filter || 'all');
    });
  });

  updateStatus('all', cards.length);
}

function initCardDepth() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const cards = document.querySelectorAll('[data-project-card]');
  cards.forEach((card) => {
    let rafId = 0;
    let rx = 0;
    let ry = 0;

    const update = () => {
      rafId = 0;
      card.style.setProperty('--card-rx', `${rx.toFixed(2)}deg`);
      card.style.setProperty('--card-ry', `${ry.toFixed(2)}deg`);
    };

    card.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType && event.pointerType !== 'mouse') {
          return;
        }
        const rect = card.getBoundingClientRect();
        const nx = Math.min(Math.max(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1), 1);
        const ny = Math.min(Math.max(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1), 1);
        rx = -ny * 3.2;
        ry = nx * 3.8;
        if (!rafId) {
          rafId = requestAnimationFrame(update);
        }
      },
      { passive: true }
    );

    card.addEventListener('pointerleave', () => {
      rx = 0;
      ry = 0;
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    });
  });
}

function initProjectModal() {
  const modal = document.querySelector('[data-project-modal]');
  if (!modal || typeof modal.showModal !== 'function') {
    return;
  }

  const titleEl = modal.querySelector('[data-modal-title]');
  const badgeEl = modal.querySelector('[data-modal-badge]');
  const catEl = modal.querySelector('[data-modal-category]');
  const summaryEl = modal.querySelector('[data-modal-summary]');
  const approachEl = modal.querySelector('[data-modal-approach]');
  const listEl = modal.querySelector('[data-modal-deliverables]');
  const previewEl = modal.querySelector('[data-modal-preview]');
  const serviceLinkEl = modal.querySelector('[data-modal-service-link]');
  const closeButtons = modal.querySelectorAll('[data-modal-close]');

  let lastTrigger = null;

  const openProject = (projectId, trigger) => {
    const project = PORTAFOLIO_PROJECTS[projectId];
    if (!project) {
      return;
    }

    lastTrigger = trigger || null;
    titleEl.textContent = project.title;
    badgeEl.textContent = project.classification;
    catEl.textContent = project.categoryLabel;
    summaryEl.textContent = project.summary;
    approachEl.textContent = project.approach;
    serviceLinkEl.href = project.serviceHref;
    serviceLinkEl.textContent = project.serviceLabel;

    listEl.replaceChildren(
      ...project.deliverables.map((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        return li;
      })
    );

    const cardMedia = trigger?.closest('[data-project-card]')?.querySelector('.project-art');
    if (cardMedia && previewEl) {
      const clonedSvg = cardMedia.cloneNode(true);
      clonedSvg.removeAttribute('class');
      clonedSvg.classList.add('modal-art');
      previewEl.replaceChildren(clonedSvg);
    }

    modal.showModal();
  };

  document.querySelectorAll('[data-project-open]').forEach((button) => {
    button.addEventListener('click', () => {
      openProject(button.dataset.projectOpen, button);
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener('click', () => modal.close());
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });

  modal.addEventListener('close', () => {
    lastTrigger?.focus();
  });
}

const init = () => {
  initHeader();
  initFooterYear();
  initMotion();
  initHero3D();
  initPortfolioFilters();
  initCardDepth();
  initProjectModal();
  initAiAssistant();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
