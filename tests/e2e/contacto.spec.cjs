const { test, expect } = require('@playwright/test');
const { useSpanishLocale } = require('./locale-fixture.cjs');
const { AxeBuilder } = require('@axe-core/playwright');

test.beforeEach(async ({ page }) => {
    await useSpanishLocale(page);
});

test.describe('ONTEK - página de contacto', () => {
  // Las comprobaciones de estabilidad de Playwright sobre render por software
  // pueden tardar varios segundos; 90 s evita falsos fallos por timeout.
  test.describe.configure({ timeout: 90000 });

  test('carga, SEO base, escena contacto y navegación activa', async ({ page }) => {
    await page.goto('/pages/contacto/');
    await expect(page).toHaveTitle(/Contacto \|.*ONTEK/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /San Andrés|San Andr/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Hablemos de tu');
    await expect(page.getByRole('navigation', { name: 'Migas de pan' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Tres pasos claros/ })).toBeVisible();
    await expect(page.locator('.process-card')).toHaveCount(3);
    await expect(page.locator('.faq-item')).toHaveCount(5);

    const firstFaq = page.locator('.faq-item').first();
    expect(await firstFaq.evaluate((el) => el.open)).toBe(false);
    await firstFaq.locator('summary').click();
    expect(await firstFaq.evaluate((el) => el.open)).toBe(true);

    const nav = page.getByRole('navigation', { name: 'Navegación principal' });
    const active = nav.getByRole('link', { name: 'Contacto' });
    await expect(active).toHaveAttribute('aria-current', 'page');
    await expect(active).toHaveClass(/is-active/);

    const mount = page.locator('[data-hero-3d="contacto"]');
    await expect(mount).toHaveAttribute('data-scene-requested', 'contacto');
    await expect(mount).toHaveAttribute('data-mode', /animated|static|fallback/, { timeout: 15000 });
    const mode = await mount.getAttribute('data-mode');
    if (mode === 'fallback') {
      await expect(mount).toHaveAttribute('data-scene-loaded', 'none');
      await expect(page.locator('.contact-hero-fallback')).toBeVisible();
    } else {
      await expect(mount).toHaveAttribute('data-scene-loaded', 'contacto');
      await expect(page.locator('.hero-visual .hero-3d canvas')).toBeVisible();
    }
  });

  test('valida formulario y no simula envío exitoso', async ({ page }) => {
    // El formulario no depende de WebGL; evitar la escena 3D mantiene el test
    // determinista en equipos sin GPU (SwiftShader compila shaders durante
    // decenas de segundos y bloquea el hilo principal).
    await page.route(/\/assets\/contacto-scene-.*\.js$/, (route) => route.abort());
    await page.goto('/pages/contacto/');
    const form = page.locator('#contact-form');
    await form.getByRole('button', { name: 'Enviar consulta' }).click();

    await expect(page.locator('#error-name')).toContainText(/nombre/i);
    await expect(page.locator('#error-email')).toContainText(/correo/i);
    await expect(page.locator('#error-service')).toContainText(/servicio/i);
    await expect(page.locator('#error-message')).toContainText(/proyecto|Describe/i);
    await expect(page.locator('#error-privacy')).toContainText(/política|datos/i);
    await expect(page.locator('#form-status')).toContainText(/no está disponible|no está disponible/i);

    await page.locator('#contact-name').fill('Ana Pérez');
    await page.locator('#contact-email').fill('ana@example.com');
    await page.locator('#contact-service').selectOption('servicio-sitio-basico');
    await page.locator('#contact-message').fill('Necesito una web corporativa clara para mi negocio y quiero conocer el proceso.');
    await page.locator('#contact-privacy').check();
    await form.getByRole('button', { name: 'Enviar consulta' }).click();

    const status = page.locator('#form-status');
    await expect(status).toBeVisible();
    await expect(status).toContainText(/no está disponible/i);
    await expect(status).not.toContainText(/enviado con éxito|gracias por tu mensaje enviado/i);
  });

  test('precarga servicio o paquete desde Servicios con precio de referencia', async ({ page }) => {
    await page.route(/\/assets\/contacto-scene-.*\.js$/, (route) => route.abort());

    await page.goto('/pages/contacto/?servicio=sitio-basico#formulario-contacto');
    await expect(page.locator('#contact-service')).toHaveValue('servicio-sitio-basico');
    const panel = page.locator('#contact-selection');
    await expect(panel).toBeVisible();
    await expect(panel).toContainText('Sitio web básico informativo');
    await expect(panel).toContainText('750.000');
    await expect(page.locator('#contact-message')).toHaveValue(/Sitio web básico informativo/);

    await page.goto('/pages/contacto/?paquete=growth&personalizar=1#formulario-contacto');
    await expect(page.locator('#contact-service')).toHaveValue('paquete-growth');
    await expect(panel).toContainText('ONTEK GROWTH');
    await expect(panel).toContainText('990.000');
    await expect(panel).toContainText('170.000');
    await expect(panel).toContainText(/Personalización solicitada/i);
    await expect(page.locator('#contact-message')).toHaveValue(/personalizarlo/i);

    await page.locator('#contact-service').selectOption('servicio-flyer');
    await expect(panel).toBeHidden();
  });

  test('responsive, reduced motion/fallback y accesibilidad base', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/pages/contacto/');
    await expect(page.locator('[data-hero-3d="contacto"]')).toHaveAttribute('data-mode', /static|fallback/, { timeout: 15000 });

    for (const width of [1440, 768, 375]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/pages/contacto/');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    }

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
    expect(results.violations).toEqual([]);
  });

  test('no rompe escenas existentes', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-hero-3d="isotipo"]')).toHaveAttribute('data-scene-requested', 'isotipo');
    await page.goto('/pages/servicios/');
    await expect(page.locator('[data-hero-3d="servicios"]')).toHaveAttribute('data-scene-requested', 'servicios');
    await page.goto('/pages/portafolio/');
    await expect(page.locator('[data-hero-3d="portafolio"]')).toHaveAttribute('data-scene-requested', 'portafolio');
  });
});




