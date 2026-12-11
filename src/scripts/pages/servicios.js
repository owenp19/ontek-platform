import { initAiAssistant } from '../core/ai-assistant.js';
import { initFooterYear } from '../core/footer.js';
import { initHeader } from '../core/header.js';
import { initHero3D } from '../core/hero3d.js';
import { initArtMotion, initMotion } from '../core/motion.js';

const init = () => {
  initHeader();
  initFooterYear();
  initMotion();
  initArtMotion();
  initHero3D();
  initAiAssistant();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
