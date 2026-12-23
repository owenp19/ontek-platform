const { test, expect } = require('@playwright/test');
const { useSpanishLocale } = require('./locale-fixture.cjs');

async function disableWebGl(page) {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function getContext(type, ...args) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
      return original.call(this, type, ...args);
    };
  });
}

test.describe('ONTEK - Facturador', () => {
  test.describe.configure({ timeout: 180000 });
  test.beforeEach(async ({ page }) => {
    await useSpanishLocale(page);
    await disableWebGl(page);
  });

  test('genera PDF, cambia modalidades y valida pagos', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/pages/herramientas/facturador/');
    await expect(page).toHaveURL(/\/pages\/herramientas\/facturador\/$/);
    await page.reload();
    await expect(page.locator('#facturador-title')).toBeVisible();
    await expect(page.locator('header.site-header')).toHaveCount(1);
    await expect(page.locator('header.site-header .nav-link[aria-current="page"]')).toContainText('Herramientas');
    await expect(page.locator('footer.site-footer')).toBeVisible();

    const bodyText = await page.locator('body').innerText();
    expect(bodyText).not.toContain('\ufffd');
    expect(bodyText).not.toContain('\u00c3');

    await expect(page.locator('.page-hero, .facturador-hero')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Enviar' })).toHaveCount(0);
    await expect(page.locator('#document-type option')).toHaveCount(5);
    await expect(page.locator('details.facturador-panel')).toHaveCount(7);
    expect(await page.locator('details.facturador-panel[open]').count()).toBe(1);
    await expect(page.locator('details[data-types="rental"]')).toBeVisible();
    await expect(page.locator('details[data-types="tourism"]')).toBeHidden();
    await expect(page.locator('input[name="property"]')).toBeEnabled();
    await expect(page.locator('input[name="rnt"]')).toBeDisabled();

    await page.locator('#facturador-example').click();
    await expect(page.locator('#facturador-download')).toBeEnabled({ timeout: 15000 });
    await expect(page.locator('#facturador-total')).toContainText('700.000');

    await page.locator('#document-type').selectOption('tourism');
    await expect(page.locator('details[data-types="tourism"]')).toBeVisible();
    await expect(page.locator('details[data-types="rental"]')).toBeHidden();
    await expect(page.locator('input[name="rnt"]')).toBeEnabled();
    await expect(page.locator('input[name="property"]')).toBeDisabled();
    await page.locator('#facturador-example').click();
    await expect(page.locator('#facturador-total')).toContainText('320.000', { timeout: 15000 });
    await expect(page.locator('#facturador-download')).toBeEnabled();

    const downloadPromise = page.waitForEvent('download');
    await page.locator('#facturador-download').click();
    expect((await downloadPromise).suggestedFilename()).toMatch(/\.pdf$/);

    const valoresSummary = page.locator('details.facturador-panel', { hasText: 'Valores y observaciones' }).locator('summary');
    await valoresSummary.click();
    await page.locator('[name="received"]').fill('999999');
    await expect(page.locator('#facturador-status')).toContainText('superar', { timeout: 15000 });
    await expect(page.locator('#facturador-download')).toBeDisabled();

    await page.locator('[name="received"]').fill('100000');
    await expect(page.locator('#facturador-download')).toBeEnabled({ timeout: 15000 });

    await page.setViewportSize({ width: 375, height: 820 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(2);

    await expect(page.locator('.facturador-tabs')).toBeVisible();
    await expect(page.locator('[data-mobile-tab="herramientas"]')).toHaveAttribute('aria-current', 'page');
    await page.locator('[data-facturador-tab="preview"]').click();
    await expect(page.locator('#facturador-form')).toBeHidden();
    await expect(page.locator('#facturador-preview-panel')).toBeVisible();
    await page.locator('[data-facturador-tab="form"]').click();
    await expect(page.locator('#facturador-form')).toBeVisible();

    await page.locator('#document-type').selectOption('quote');
    await expect(page.locator('#facturador-payment')).toBeHidden();
    await expect(page.locator('input[name="received"]')).toBeDisabled();
    await expect(page.locator('input[name="dueDate"]')).toBeEnabled();
    const staleFields = await page.evaluate(() => {
      const data = new FormData(document.getElementById('facturador-form'));
      return ['property', 'period', 'rnt', 'received'].filter((name) => data.has(name));
    });
    expect(staleFields).toEqual([]);
    await page.locator('#facturador-example').click();
    await expect(page.locator('#facturador-total')).toContainText('350.000');

    const bad = errors.filter((m) => !/favicon|third-party|googletagmanager/i.test(m));
    expect(bad).toEqual([]);
  });
});
