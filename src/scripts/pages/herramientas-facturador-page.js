import { initI18n } from '../../i18n/index.js';
import { initAiAssistant } from '../core/ai-assistant.js';
import { initFooterYear } from '../core/footer.js';
import { initHeader } from '../core/header.js';
import { initMotion } from '../core/motion.js';
import { initPageTransition } from '../core/page-transition.js';
import { initFacturador } from './herramientas-facturador.js';

const init = () => {
  initI18n();
  initPageTransition();
  initHeader();
  initFooterYear();
  initMotion();
  initAiAssistant();
  initFacturador();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
