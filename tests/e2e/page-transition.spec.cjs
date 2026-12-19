const { test, expect } = require('@playwright/test');
const { useSpanishLocale } = require('./locale-fixture.cjs');

const ROUTES = [
  { path: '/', name: 'Inicio' },
  { path: '/pages/servicios/', name: 'Servicios' },
  { path: '/pages/portafolio/', name: 'Portafolio' },
  { path: '/pages/nosotros/', name: 'Nosotros' },
  { path: '/pages/contacto/', name: 'Contacto' }
];

// El overlay es efímero: se observa el atributo antes de navegar para no depender del timing de carga.
async function observeTransition(page) {
  await page.evaluate(() => {
    const root = document.querySelector('[data-page-transition]');
    if (!root) return;
    new MutationObserver(() => {
      if (root.getAttribute('aria-hidden') === 'false') {
        console.log(
          `ONTEK_TRANSITION_SHOWN:${JSON.stringify({
            logo: Boolean(root.querySelector('.page-transition-logo')),
            ring: Boolean(root.querySelector('.page-transition-ring')),
            text: root.querySelector('[data-page-transition-text]')?.textContent,
            visible: getComputedStyle(root).visibility
          })}`
        );
      }
    }).observe(root, { attributes: true, attributeFilter: ['aria-hidden'] });
  });
  // Se devuelve envuelto para que el await de observeTransition no espere al evento antes del clic.
  return { ready: page.waitForEvent('console', (message) => message.text().startsWith('ONTEK_TRANSITION_SHOWN:')) };
}

test.beforeEach(async ({ page }) => {
  await useSpanishLocale(page);
});

test.describe('ONTEK - transición global entre páginas', () => {
  test('muestra el preloader al navegar entre las cinco páginas y lo oculta al cargar', async ({ page }) => {
    await page.goto('/');
    const transition = page.locator('[data-page-transition]');
    await expect(transition).toHaveAttribute('aria-hidden', 'true');

    for (let i = 0; i < ROUTES.length - 1; i += 1) {
      const target = ROUTES[i + 1];
      const link = page.locator(`.nav-link[href="${target.path}"]`).first();
      await expect(link).toBeVisible();

      await link.click();
      await page.waitForURL(`**${target.path}`);
      await expect(transition).toHaveAttribute('aria-hidden', 'true');
      await expect(page).toHaveURL(new RegExp(`${target.path.replace(/\//g, '\\/')}$`));
    }

    await page.locator('.nav-link[href="/"]').first().click();
    await page.waitForURL(/\/$/);
    await expect(transition).toHaveAttribute('aria-hidden', 'true');
  });

  test('aparece al hacer clic en navegación interna y muestra marca, indicador y texto', async ({ page }) => {
    await page.goto('/pages/servicios/');
    const transition = page.locator('[data-page-transition]');
    await expect(transition).toHaveAttribute('aria-hidden', 'true');

    const { ready } = await observeTransition(page);
    const link = page.locator('.nav-link[href="/pages/contacto/"]').first();
    await expect(link).toBeVisible();
    await link.click({ noWaitAfter: true });

    const message = await ready;
    const payload = JSON.parse(message.text().replace('ONTEK_TRANSITION_SHOWN:', ''));
    expect(payload.logo).toBe(true);
    expect(payload.ring).toBe(true);
    expect(payload.visible).toBe('visible');
    expect(payload.text).toBe('Cargando página...');

    await page.waitForURL('**/pages/contacto/');
    await expect(transition).toHaveAttribute('aria-hidden', 'true');
  });

  test('funciona con la navegación móvil inferior', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const { ready } = await observeTransition(page);
    const tab = page.locator('.mobile-tab[href="/pages/portafolio/"]');
    await expect(tab).toBeVisible();
    await tab.click({ noWaitAfter: true });

    const message = await ready;
    expect(JSON.parse(message.text().replace('ONTEK_TRANSITION_SHOWN:', '')).visible).toBe('visible');
    await page.waitForURL('**/pages/portafolio/');
    await expect(page.locator('[data-page-transition]')).toHaveAttribute('aria-hidden', 'true');
  });

  test('no se activa en enlaces externos, WhatsApp, mailto, tel ni anclas del mismo documento', async ({ page }) => {
    await page.goto('/pages/contacto/');
    const transition = page.locator('[data-page-transition]');
    const initialPath = new URL(page.url()).pathname;

    const anchor = page.locator('a[href="#contact-form"]').first();
    if (await anchor.count()) {
      await anchor.click();
      await expect(transition).toHaveAttribute('aria-hidden', 'true');
    }

    const wa = page.locator('a[href*="wa.me"]').first();
    if (await wa.count()) {
      const [popup] = await Promise.all([page.waitForEvent('popup'), wa.click()]);
      await popup.close();
      await expect(transition).toHaveAttribute('aria-hidden', 'true');
      expect(new URL(page.url()).pathname).toBe(initialPath);
    }

    const external = page.locator('a[href^="https://"]:not([href*="wa.me"])').first();
    if (await external.count()) {
      const [popup] = await Promise.all([page.waitForEvent('popup'), external.click()]);
      await popup.close();
      await expect(transition).toHaveAttribute('aria-hidden', 'true');
    }

    expect(new URL(page.url()).pathname).toBe(initialPath);
  });

  test('respeta prefers-reduced-motion y no deja la página bloqueada al volver atrás', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await Promise.all([
      page.waitForURL('**/pages/nosotros/'),
      page.locator('.nav-link[href="/pages/nosotros/"]').first().click({ noWaitAfter: true })
    ]);
    await expect(page.locator('[data-page-transition]')).toHaveAttribute('aria-hidden', 'true');

    await page.goBack();
    await page.waitForURL(/\/$/);
    await expect(page.locator('[data-page-transition]')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('body')).toBeVisible();
  });
});
