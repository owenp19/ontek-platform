import { createScenePreloader } from './scene-preloader.js';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const SCENE_LOADERS = {
  isotipo: () =>
    import('../three/isotipo-scene.js').then((module) => ({
      name: 'isotipo',
      create: module.createIsotipoScene
    })),
  servicios: () =>
    import('../three/servicios-scene.js').then((module) => ({
      name: 'servicios',
      create: module.createServiciosScene
    })),
  portafolio: () =>
    import('../three/portafolio-scene.js').then((module) => ({
      name: 'portafolio',
      create: module.createPortafolioScene
    })),
  contacto: () =>
    import('../three/contacto-scene.js').then((module) => ({
      name: 'contacto',
      create: module.createContactoScene
    })),
  nosotros: () =>
    import('../three/nosotros-scene.js').then((module) => ({
      name: 'nosotros',
      create: module.createNosotrosScene
    })),
  herramientas: () =>
    import('../three/herramientas-scene.js').then((module) => ({
      name: 'herramientas',
      create: module.createHerramientasScene
    }))
};

function isSoftwareRenderer() {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');

    if (!context) {
      return true;
    }

    const extension = context.getExtension('WEBGL_debug_renderer_info');
    const name = extension
      ? String(context.getParameter(extension.UNMASKED_RENDERER_WEBGL))
      : '';

    context.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|softpipe|software/i.test(name);
  } catch {
    return true;
  }
}

function setStatus(mount, status) {
  mount.dataset.sceneStatus = status;
}

function markFallback(mount, status) {
  mount.dataset.mode = 'fallback';
  mount.dataset.sceneLoaded = 'none';
  mount.dataset.running = 'false';
  mount.closest('.hero-visual, .page-hero-visual')?.setAttribute('data-hero-state', 'error');
  setStatus(mount, status);
}

export function initHero3D() {
  const mount = document.querySelector('[data-hero-3d]');
  const visual = mount?.closest('.hero-visual, .page-hero-visual');

  if (!mount || !visual) {
    return;
  }

  const rawScene = (mount.getAttribute('data-hero-3d') || '').trim().toLowerCase();
  const sceneName = rawScene || 'isotipo';
  mount.dataset.sceneRequested = sceneName;
  setStatus(mount, 'boot');

  const loadScene = SCENE_LOADERS[sceneName];
  if (!loadScene) {
    console.warn(`[ONTEK] Escena 3D desconocida: "${sceneName}". Se usa fallback local.`);
    markFallback(mount, 'unknown-scene');
    return;
  }

  if (isSoftwareRenderer()) {
    markFallback(mount, 'software-renderer');
    return;
  }

  const preloader = createScenePreloader(visual);
  visual.setAttribute('data-hero-state', 'loading');

  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
  let disposedBeforeLoad = false;

  const onEarlyHide = () => {
    disposedBeforeLoad = true;
    preloader.dispose();
  };
  window.addEventListener('pagehide', onEarlyHide, { once: true });

  const load = () => {
    setStatus(mount, 'loading');

    loadScene()
      .then(({ name, create }) =>
        Promise.resolve(create(mount, { reducedMotion })).then((scene) => ({ name, scene }))
      )
      .then(({ name, scene }) => {
        if (disposedBeforeLoad) {
          scene.dispose();
          return;
        }
        window.removeEventListener('pagehide', onEarlyHide);

        const hasCanvas = mount.querySelector('canvas');
        if (!hasCanvas) {
          scene.dispose();
          markFallback(mount, 'missing-canvas');
          return;
        }

        visual.classList.add('has-3d');
        mount.dataset.mode = scene.mode;
        mount.dataset.sceneLoaded = name;
        setStatus(mount, scene.mode);

        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => preloader.ready());
        });

        if (scene.mode === 'static') {
          mount.dataset.running = 'false';
          window.addEventListener('pagehide', () => scene.dispose(), { once: true });
          return;
        }

        let inView = true;

        const setRunning = (state) => {
          mount.dataset.running = state ? 'true' : 'false';
          if (state) {
            scene.start();
          } else {
            scene.stop();
          }
        };

        const observer = new IntersectionObserver(
          (entries) => {
            inView = entries[0].isIntersecting;
            setRunning(inView && !document.hidden);
          },
          { threshold: 0.05 }
        );

        observer.observe(mount);

        const onVisibilityChange = () => {
          setRunning(inView && !document.hidden);
        };
        document.addEventListener('visibilitychange', onVisibilityChange);

        window.addEventListener(
          'pagehide',
          () => {
            observer.disconnect();
            document.removeEventListener('visibilitychange', onVisibilityChange);
            scene.dispose();
          },
          { once: true }
        );
      })
      .catch((error) => {
        window.removeEventListener('pagehide', onEarlyHide);
        mount.querySelectorAll('canvas').forEach((canvas) => canvas.remove());
        markFallback(mount, 'error');
        preloader.error();
        console.warn('[ONTEK] La escena 3D no está disponible:', error);
      });
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(load, { timeout: 1800 });
  } else {
    window.setTimeout(load, 300);
  }
}

