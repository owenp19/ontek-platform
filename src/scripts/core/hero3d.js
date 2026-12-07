const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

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

export function initHero3D() {
  const mount = document.querySelector('[data-hero-3d]');
  const visual = mount?.closest('.hero-visual, .page-hero-visual');

  if (!mount || !visual) {
    return;
  }

  if (isSoftwareRenderer()) {
    mount.dataset.mode = 'fallback';
    return;
  }

  const sceneName = mount.dataset.hero3d || 'isotipo';
  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
  let disposedBeforeLoad = false;

  const onEarlyHide = () => {
    disposedBeforeLoad = true;
  };
  window.addEventListener('pagehide', onEarlyHide, { once: true });

  const load = () => {
    const loader =
      sceneName === 'servicios'
        ? import('../three/servicios-scene.js').then(({ createServiciosScene }) =>
            createServiciosScene(mount, { reducedMotion })
          )
        : import('../three/isotipo-scene.js').then(({ createIsotipoScene }) =>
            createIsotipoScene(mount, { reducedMotion })
          );

    loader
      .then((scene) => {
        if (disposedBeforeLoad) {
          scene.dispose();
          return;
        }
        window.removeEventListener('pagehide', onEarlyHide);

        visual.classList.add('has-3d');
        mount.dataset.mode = scene.mode;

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
        mount.dataset.mode = 'fallback';
        console.warn('[ONTEK] La escena 3D no está disponible:', error);
      });
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(load, { timeout: 1800 });
  } else {
    window.setTimeout(load, 300);
  }
}
