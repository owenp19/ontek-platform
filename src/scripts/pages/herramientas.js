import { HERRAMIENTAS_CATALOG } from '../../data/herramientas.js';
import { initI18n, t } from '../../i18n/index.js';
import { initAiAssistant } from '../core/ai-assistant.js';
import { initFooterYear } from '../core/footer.js';
import { initHeader } from '../core/header.js';
import { initHero3D } from '../core/hero3d.js';
import { initMotion } from '../core/motion.js';
import { initPageTransition } from '../core/page-transition.js';

function createToolCard(tool) {
  const article = document.createElement('article');
  article.className = tool.featured ? 'tool-card tool-card-featured' : 'tool-card';
  article.dataset.toolId = tool.id;

  const top = document.createElement('div');
  top.className = 'tool-card-top';

  const iconWrap = document.createElement('span');
  iconWrap.className = 'tool-icon';
  iconWrap.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#${tool.icon}"></use></svg>`;

  const badges = document.createElement('div');
  badges.className = 'tool-badges';

  const category = document.createElement('span');
  category.className = 'tool-category';
  category.textContent = t(tool.category);

  const status = document.createElement('span');
  status.className = tool.featured ? 'tool-status tool-status-priority' : 'tool-status';
  status.textContent = t(tool.status);

  badges.append(category, status);
  top.append(iconWrap, badges);

  const title = document.createElement('h3');
  title.className = 'tool-title';
  title.textContent = t(tool.name);

  const desc = document.createElement('p');
  desc.className = 'tool-desc';
  desc.textContent = t(tool.description);

  const footer = document.createElement('div');
  footer.className = 'tool-footer';

  const link = document.createElement('a');
  link.className = 'tool-link';
  link.href = tool.href;
  link.innerHTML = `<span>${t(tool.actionLabel)}</span><svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg>`;

  footer.append(link);
  article.append(top, title, desc, footer);
  return article;
}

function renderToolsCatalog() {
  const grid = document.querySelector('[data-tools-grid]');
  if (!grid) {
    return;
  }
  grid.replaceChildren(...HERRAMIENTAS_CATALOG.map(createToolCard));
}

const init = () => {
  initI18n();
  renderToolsCatalog();
  initPageTransition();
  initHeader();
  initFooterYear();
  initMotion();
  initHero3D();
  initAiAssistant();

  window.addEventListener('ontek:localechange', renderToolsCatalog);
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
