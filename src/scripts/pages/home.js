import { initI18n } from '../../i18n/index.js';
import { initAiAssistant } from '../core/ai-assistant.js';
import { initFooterYear } from '../core/footer.js';
import { initHeader } from '../core/header.js';
import { initHero3D } from '../core/hero3d.js';
import { initCounters, initMotion } from '../core/motion.js';
import { initPageTransition } from '../core/page-transition.js';

const init = () => {
  initI18n();
  initPageTransition();
  initHeader();
  initFooterYear();
  initCounters();
  initMotion();
  initHero3D();
  initAiAssistant();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
