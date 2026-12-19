const { test, expect } = require('@playwright/test');
const { useSpanishLocale } = require('./locale-fixture.cjs');
const { AxeBuilder } = require('@axe-core/playwright');

test.beforeEach(async ({ page }) => {
    await useSpanishLocale(page);
});

test.describe('ONTEK - página nosotros', () => {
  test.describe.configure({ timeout: 60000 });

  test('carga con SEO, migas, hero y navegación activa', async ({ page }) => {
    await page.goto('/pages/nosotros/');
    await page.evaluate(() => document.fonts.ready);

    await expect(page).toHaveTitle(/Nosotros \|.*ONTEK/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /San Andrés|San Andr/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Nosotros/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /ontek-og/);

    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLd).toContain('AboutPage');
    expect(jsonLd).toContain('Organization');

    const breadcrumbs = page.getByRole('navigation', { name: 'Migas de pan' });
    await expect(breadcrumbs).toBeVisible();
    await expect(breadcrumbs.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Somos ONTEK');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Conectamos ideas con tecnología');

    const nav = page.getByRole('navigation', { name: 'Navegación principal' });
    const active = nav.getByRole('link', { name: 'Nosotros' });
    await expect(active).toHaveAttribute('aria-current', 'page');
    await expect(active).toHaveClass(/is-active/);

    await expect(page.locator('footer').getByRole('link', { name: 'Nosotros' })).toHaveAttribute('href', '/pages/nosotros/');
    await expect(page.locator('#cta-title').locator('..').getByRole('link', { name: 'Hablemos de tu proyecto' })).toHaveAttribute('href', '/pages/contacto/');
  });

  test('escena 3D exclusiva de nosotros con fallback propio', async ({ page }) => {
    await page.goto('/pages/nosotros/');
    const mount = page.locator('[data-hero-3d="nosotros"]');
    await expect(mount).toHaveAttribute('data-scene-requested', 'nosotros');
    await expect(mount).toHaveAttribute('data-mode', /animated|static|fallback/, { timeout: 15000 });

    const mode = await mount.getAttribute('data-mode');
    if (mode === 'fallback') {
      await expect(mount).toHaveAttribute('data-scene-loaded', 'none');
      await expect(page.locator('.nosotros-hero-fallback')).toBeVisible();
    } else {
      await expect(mount).toHaveAttribute('data-scene-loaded', 'nosotros');
      await expect(page.locator('.hero-visual .hero-3d canvas')).toBeVisible();
    }
  });

  test('contenido corporativo: esencia, misión/visión, valores y proceso', async ({ page }) => {
    await page.goto('/pages/nosotros/');

    await expect(page.getByRole('heading', { name: /Tres pilares/ })).toBeVisible();
    await expect(page.locator('.essence-card')).toHaveCount(3);

    await expect(page.getByRole('heading', { name: 'Misión', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Visión', exact: true })).toBeVisible();
    await expect(page.locator('.mv-badge')).toHaveCount(2);
    await expect(page.locator('.mv-badge').first()).toContainText(/Borrador para aprobación/);
    await expect(page.locator('.mv-note').first()).toContainText(/No constituye una declaración institucional aprobada/);

    await expect(page.locator('.value-tile')).toHaveCount(5);
    await expect(page.locator('.work-step')).toHaveCount(4);
    await expect(page.locator('.difference-item')).toHaveCount(5);

    await expect(page.getByRole('heading', { name: /Las grandes ideas merecen soluciones extraordinarias/ })).toBeVisible();
  });

  test('responsive, reduced motion y accesibilidad sin violaciones', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/pages/nosotros/');
    await expect(page.locator('[data-hero-3d="nosotros"]')).toHaveAttribute('data-mode', /static|fallback/, { timeout: 15000 });

    for (const width of [1440, 768, 428, 375]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/pages/nosotros/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }

    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
    expect(results.violations).toEqual([]);
  });

  test('no rompe las escenas de las demás páginas', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-hero-3d="isotipo"]')).toHaveAttribute('data-scene-requested', 'isotipo');
    await page.goto('/pages/servicios/');
    await expect(page.locator('[data-hero-3d="servicios"]')).toHaveAttribute('data-scene-requested', 'servicios');
    await page.goto('/pages/portafolio/');
    await expect(page.locator('[data-hero-3d="portafolio"]')).toHaveAttribute('data-scene-requested', 'portafolio');
    await page.goto('/pages/contacto/');
    await expect(page.locator('[data-hero-3d="contacto"]')).toHaveAttribute('data-scene-requested', 'contacto');
    await expect(page.locator('[data-hero-3d]')).toHaveCount(1);
  });
});




