/*
 * Prueba de referencia para ejecutar usando el Playwright existente de ONTEK.
 * Ajusta la URL absoluta de la demo temporal o la página integrada y selectores reales.
 * No forma parte de "pnpm test" (Node). Chromium no pudo ejecutarse en el entorno de entrega.
 */
const { test, expect } = require('@playwright/test');
const url = process.env.ONTEK_FACTURADOR_TEST_URL;
test.skip(!url, 'Define ONTEK_FACTURADOR_TEST_URL apuntando a la demo servida por Vite.');

test('Facturador: edición, PDF, modalidad turística y validación de pagos', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.getByRole('button', { name: 'Cargar ejemplo' }).click();
  await expect(page.locator('#download')).toBeEnabled();
  await expect(page.locator('#total')).toContainText('700.000');
  await page.locator('#document-type').selectOption('tourism');
  await page.getByRole('button', { name: 'Cargar ejemplo' }).click();
  await expect(page.locator('#total')).toContainText('320.000');
  await expect(page.locator('#download')).toBeEnabled();
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#download').click();
  expect((await downloadPromise).suggestedFilename()).toMatch(/\.pdf$/);
  await page.locator('[name=received]').fill('999999');
  await expect(page.locator('#status')).toContainText('superar');
  await expect(page.locator('#download')).toBeDisabled();
  await page.locator('[name=received]').fill('100000');
  await expect(page.locator('#download')).toBeEnabled();
  await page.setViewportSize({ width: 375, height: 820 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator('#document-type').selectOption('quote');
  await page.getByRole('button', { name: 'Cargar ejemplo' }).click();
  await expect(page.locator('#payment')).toBeHidden();
  await expect(page.locator('#total')).toContainText('350.000');
  expect(errors).toEqual([]);
});
