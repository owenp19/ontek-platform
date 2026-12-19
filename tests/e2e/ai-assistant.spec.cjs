const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const { useSpanishLocale } = require('./locale-fixture.cjs');
const { AxeBuilder } = require('@axe-core/playwright');

const STATUS_OK = {
  ok: true,
  configured: true,
  provider: 'openai-compatible',
  model: 'ontek-mock'
};

const STATUS_PENDING = {
  ok: true,
  configured: false,
  provider: null,
  model: null
};

function installMock(page, options = {}) {
  const requests = [];
  const replies = Array.isArray(options.replies) ? [...options.replies] : [];
  const configured = options.configured !== false;
  const pendingReleases = [];

  if (options.disableScene) {
    page.route('**/assets/ai-core-scene-*.js', (route) => route.abort());
  }

  page.route('**/api/ai/chat.php**', async (route) => {
    const request = route.request();

    if (request.method() === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(configured ? STATUS_OK : STATUS_PENDING)
      });
      return;
    }

    requests.push(request.postDataJSON());

    if (options.manual) {
      await new Promise((resolve) => pendingReleases.push(resolve));
    } else if (options.delay) {
      await new Promise((resolve) => setTimeout(resolve, options.delay));
    }

    if (replies.length) {
      const next = replies.shift();
      await route.fulfill({
        status: next.status || 200,
        contentType: 'application/json',
        body: JSON.stringify(next.body)
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true, reply: options.reply || 'Respuesta simulada de ONTEK AI.' })
    });
  });

  return {
    requests,
    release: () => {
      pendingReleases.shift()?.();
    }
  };
}

test.beforeEach(async ({ page }) => {
    await useSpanishLocale(page);
});

test.describe('ONTEK AI - asistente virtual global', () => {
  // El test recorre las cinco páginas; con SwiftShader cada escena 3D puede
  // tardar decenas de segundos, por lo que se amplía el presupuesto total.
  test.describe.configure({ timeout: 240000 });

  test('widget único en las cinco páginas, apertura, cierre y foco', async ({ page }) => {
    installMock(page);

    for (const route of ['/', '/pages/servicios/', '/pages/portafolio/', '/pages/nosotros/', '/pages/contacto/']) {
      await page.goto(route);
      await expect(page.locator('[data-ai-assistant]')).toHaveCount(1);

      const launcher = page.locator('[data-ai-launcher]');
      await expect(launcher).toBeVisible();
      await expect(launcher).toHaveAttribute('aria-expanded', 'false');

      await launcher.click();
      const panel = page.locator('[data-ai-panel]');
      await expect(panel).toBeVisible();
      await expect(panel.getByRole('heading', { name: 'ONTEK AI' })).toBeVisible();
      await expect(page.locator('[data-ai-status-text]')).toContainText('Disponible');
      await expect(page.locator('#ai-input')).toBeEnabled();
      await expect(panel.locator('.ai-msg-assistant')).toHaveCount(1);

      await page.keyboard.press('Escape');
      await expect(panel).toBeHidden();
      await expect(launcher).toBeFocused();
      await expect(launcher).toHaveAttribute('aria-expanded', 'false');
    }
  });

  test('conversación, memoria de sesión y contexto de cada página', async ({ page }) => {
    const { requests, release } = installMock(page, { manual: true, disableScene: true });

    await page.goto('/pages/servicios/');
    await page.locator('[data-ai-launcher]').click();
    await expect(page.locator('#ai-input')).toBeEnabled();
    await expect(page.locator('.ai-msg-assistant').first()).toContainText('Estás en Servicios');

    await page.locator('.ai-suggestion').first().click();
    await expect(page.locator('.ai-msg-thinking')).toBeVisible();
    await expect.poll(() => requests.length).toBe(1);
    release();
    await expect(page.locator('.ai-msg-user')).toHaveText('¿Qué incluye el diseño web?');
    await expect(page.locator('.ai-msg-assistant').last()).toContainText('Respuesta simulada');
    await expect(page.locator('.ai-msg-thinking')).toHaveCount(0);

    expect(requests[0]).toMatchObject({ context: 'servicios', message: '¿Qué incluye el diseño web?' });
    expect(requests[0].history).toEqual([]);

    await page.locator('#ai-input').fill('¿También hacen diseño gráfico?');
    await page.locator('#ai-input').press('Enter');
    await expect(page.locator('.ai-msg-thinking')).toBeVisible();
    await expect.poll(() => requests.length).toBe(2);
    release();
    await expect(page.locator('.ai-msg-assistant').last()).toContainText('Respuesta simulada');
    await expect(page.locator('.ai-msg-thinking')).toHaveCount(0);
    expect(requests[1].context).toBe('servicios');
    expect(requests[1].history).toEqual([
      { role: 'user', content: '¿Qué incluye el diseño web?' },
      { role: 'assistant', content: 'Respuesta simulada de ONTEK AI.' }
    ]);

    await page.locator('[data-ai-new]').click();
    await expect(page.locator('.ai-msg-user')).toHaveCount(0);
    await expect(page.locator('.ai-msg-assistant')).toHaveCount(1);
    await expect(page.locator('.ai-suggestion')).toHaveCount(4);

    await page.goto('/pages/nosotros/');
    await page.locator('[data-ai-launcher]').click();
    await expect(page.locator('.ai-msg-assistant').first()).toContainText('Estás en Nosotros');
    await page.locator('#ai-input').fill('¿Quiénes son ONTEK?');
    await page.locator('#ai-input').press('Enter');
    await expect.poll(() => requests.length).toBe(3);
    release();
    expect(requests[2].context).toBe('nosotros');
  });

  test('estado de configuración pendiente sin simular respuestas', async ({ page }) => {
    const { requests } = installMock(page, { configured: false });

    await page.goto('/');
    await page.locator('[data-ai-launcher]').click();

    await expect(page.locator('[data-ai-status-text]')).toHaveText('Configuración pendiente');
    await expect(page.locator('#ai-input')).toBeDisabled();
    await expect(page.locator('[data-ai-send]')).toBeDisabled();
    await expect(page.locator('[data-ai-pending]')).toContainText('aún no está configurado');
    await expect(page.locator('[data-ai-pending] a')).toHaveAttribute('href', '/pages/contacto/');
    await expect(page.locator('.ai-suggestion')).toHaveCount(0);
    await expect(page.locator('[data-ai-core]')).toHaveAttribute('data-mode', 'css');
    await expect(page.locator('[data-ai-core] canvas')).toHaveCount(0);
    expect(requests).toHaveLength(0);
  });

  test('errores controlados y respuesta hostil renderizada como texto', async ({ page }) => {
    let dialogs = 0;
    page.on('dialog', async (dialog) => {
      dialogs += 1;
      await dialog.dismiss();
    });

    installMock(page, {
      replies: [
        { status: 502, body: { ok: false, code: 'provider_error', message: 'detalle interno del proveedor' } },
        { status: 429, body: { ok: false, code: 'rate_limited', message: 'límite' } },
        {
          status: 200,
          body: {
            ok: true,
            reply: '<img src=x onerror="window.__xss=1"> **texto** con <script>alert(1)</script>'
          }
        }
      ]
    });

    await page.goto('/pages/contacto/');
    await page.locator('[data-ai-launcher]').click();
    await expect(page.locator('#ai-input')).toBeEnabled();

    await page.locator('#ai-input').fill('Primer mensaje');
    await page.locator('#ai-input').press('Enter');
    await expect(page.locator('.ai-msg-system')).toContainText('No pude obtener una respuesta');
    await expect(page.locator('.ai-msg-system')).not.toContainText('detalle interno');
    await expect(page.locator('#ai-input')).toBeEnabled();

    await page.locator('#ai-input').fill('Segundo mensaje');
    await page.locator('#ai-input').press('Enter');
    await expect(page.locator('.ai-msg-system').last()).toContainText('varias solicitudes');

    await page.locator('#ai-input').fill('Tercer mensaje');
    await page.locator('#ai-input').press('Enter');
    const hostile = page.locator('.ai-msg-assistant').last();
    await expect(hostile).toContainText('<img src=x onerror="window.__xss=1">');
    await expect(hostile).toContainText('<script>alert(1)</script>');
    await expect(page.locator('.ai-log img, .ai-log script')).toHaveCount(0);
    expect(await page.evaluate(() => window.__xss)).toBeUndefined();
    expect(dialogs).toBe(0);
  });

  test('sin credenciales ni endpoints de proveedor en el bundle frontend', async () => {
    const assetsDir = path.join('dist', 'assets');
    const files = fs.readdirSync(assetsDir).filter((file) => file.endsWith('.js'));
    const bundle = files.map((file) => fs.readFileSync(path.join(assetsDir, file), 'utf8')).join('\n');

    expect(bundle).not.toMatch(/AI_API_KEY/);
    expect(bundle).not.toMatch(/Authorization\s*:/i);
    expect(bundle).not.toMatch(/Bearer\s+[A-Za-z0-9._-]{8,}/);
    expect(bundle).not.toMatch(/sk-[A-Za-z0-9]{8,}/);
    expect(bundle).toContain('/api/ai/chat.php');

    expect(fs.existsSync(path.join('dist', '.env'))).toBe(false);
    expect(fs.existsSync(path.join('dist', 'api', 'ai', 'chat.php'))).toBe(true);
    const endpoint = fs.readFileSync(path.join('dist', 'api', 'ai', 'chat.php'), 'utf8');
    expect(endpoint).not.toMatch(/sk-[A-Za-z0-9]{8,}/);
  });

  test('responsive, reduced motion y accesibilidad del panel', async ({ page }) => {
    installMock(page);

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/pages/nosotros/');
    await page.locator('[data-ai-launcher]').click();
    await expect(page.locator('[data-ai-panel]')).toBeVisible();
    await expect(page.locator('#ai-input')).toBeEnabled();

    for (const width of [1440, 768, 428, 375]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(page.locator('[data-ai-panel]')).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBeLessThanOrEqual(1);

      const rect = await page.locator('[data-ai-panel]').boundingBox();
      expect(rect.x).toBeGreaterThanOrEqual(0);
      expect(rect.x + rect.width).toBeLessThanOrEqual(width + 1);
      await expect(page.locator('#ai-input')).toBeVisible();
    }

    await page.setViewportSize({ width: 1440, height: 900 });

    const results = await new AxeBuilder({ page }).include('[data-ai-panel]').withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
    expect(results.violations).toEqual([]);

    await page.keyboard.press('Escape');
    await expect(page.locator('[data-ai-panel]')).toBeHidden();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const animation = await page.locator('.ai-launcher-core').evaluate((element) => getComputedStyle(element).animationName);
    expect(animation).toBe('none');
  });

  test('carga diferida del núcleo 3D y liberación al cerrar', async ({ page }) => {
    installMock(page);

    await page.goto('/');
    const before = await page.evaluate(
      () => performance.getEntriesByType('resource').filter((entry) => entry.name.includes('ai-core-scene')).length
    );
    expect(before).toBe(0);

    await page.locator('[data-ai-launcher]').click();
    await expect(page.locator('[data-ai-core]')).toHaveAttribute('data-mode', /webgl|css|static/, { timeout: 15000 });
    await expect.poll(
      () => page.evaluate(() => performance.getEntriesByType('resource').filter((entry) => entry.name.includes('ai-core-scene')).length),
      { timeout: 15000 }
    ).toBeGreaterThanOrEqual(1);

    expect(await page.locator('[data-ai-assistant] canvas').count()).toBeLessThanOrEqual(1);

    await page.keyboard.press('Escape');
    await expect(page.locator('[data-ai-panel]')).toBeHidden();
    await expect(page.locator('[data-ai-core]')).toHaveAttribute('data-mode', 'css');
    await expect(page.locator('[data-ai-assistant] canvas')).toHaveCount(0);
  });
});




