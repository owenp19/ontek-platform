const SHOW_DELAY = 140;
const MIN_VISIBLE = 320;
const FADE_OUT = 400;
const ERROR_VISIBLE = 2600;

const LOADING_TEXT = 'Cargando escena 3D…';
const ERROR_TEXT = 'No se pudo cargar la escena 3D';

function buildLoader() {
  return `<span class="scene-preloader" data-scene-preloader data-state="loading" aria-hidden="true">
    <span class="scene-preloader-mark">
      <span class="scene-preloader-ring"></span>
      <span class="scene-preloader-core"></span>
    </span>
    <span class="scene-preloader-text">${LOADING_TEXT}</span>
  </span>`;
}

/**
 * Preloader único para las escenas Three.js de ONTEK.
 * Comunica el estado al contenedor: boot -> loading -> ready | error.
 */
export function createScenePreloader(visual) {
  if (!visual) {
    return { ready() {}, error() {}, dispose() {} };
  }

  visual.insertAdjacentHTML('beforeend', buildLoader());
  const node = visual.querySelector('[data-scene-preloader]');
  const text = node.querySelector('.scene-preloader-text');

  let shownAt = 0;
  let showTimer = 0;
  let hideTimer = 0;
  let shown = false;
  let settled = false;

  const show = () => {
    if (shown || settled) return;
    shown = true;
    shownAt = performance.now();
    node.classList.add('is-visible');
  };

  showTimer = window.setTimeout(show, SHOW_DELAY);

  const remove = () => {
    window.clearTimeout(hideTimer);
    node.remove();
  };

  const ready = () => {
    if (settled) return;
    settled = true;
    window.clearTimeout(showTimer);
    visual.dataset.heroState = 'ready';
    node.dataset.state = 'ready';

    const wait = shown ? Math.max(0, MIN_VISIBLE - (performance.now() - shownAt)) : 0;
    hideTimer = window.setTimeout(() => {
      node.classList.remove('is-visible');
      hideTimer = window.setTimeout(remove, FADE_OUT);
    }, wait);
  };

  const error = () => {
    if (settled) return;
    window.clearTimeout(showTimer);
    show();
    settled = true;
    visual.dataset.heroState = 'error';
    node.dataset.state = 'error';
    text.textContent = ERROR_TEXT;
    hideTimer = window.setTimeout(remove, ERROR_VISIBLE);
  };

  const dispose = () => {
    window.clearTimeout(showTimer);
    window.clearTimeout(hideTimer);
    node.remove();
  };

  return { ready, error, dispose };
}
