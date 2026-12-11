const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

const OUT_DIR = path.join('docs', 'assets', 'phase-ai-assistant');
const BASE = process.env.PREVIEW_URL || 'http://localhost:4174';

const STATUS_OK = { ok: true, configured: true, provider: 'openai-compatible', model: 'ontek-demo' };
const STATUS_PENDING = { ok: true, configured: false, provider: null, model: null };

async function mockEndpoint(page, configured) {
  await page.route('**/api/ai/chat.php**', async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(configured ? STATUS_OK : STATUS_PENDING)
      });
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 700));
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: true,
        reply:
          'Para tu página web podemos trabajar el diseño, la estructura de contenido y el desarrollo responsive. ¿Ya tienes definido el objetivo principal del sitio?'
      })
    });
  });
}

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({
    headless: false,
    args: ['--use-angle=d3d11', '--enable-gpu-rasterization', '--ignore-gpu-blocklist']
  });

  const errors = [];

  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1
  });
  const page = await desktop.newPage();
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await mockEndpoint(page, true);
  await page.goto(`${BASE}/servicios/`, { waitUntil: 'load' });
  await page.waitForTimeout(1800);
  await page.locator('[data-ai-launcher]').click();
  await page.waitForTimeout(2200);
  await page.screenshot({ path: path.join(OUT_DIR, 'ai-desktop-panel.png') });

  await page.locator('.ai-suggestion').first().click();
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(OUT_DIR, 'ai-desktop-conversation.png') });

  const mobile = await browser.newContext({
    viewport: { width: 428, height: 900 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true
  });
  const mobilePage = await mobile.newPage();
  await mockEndpoint(mobilePage, true);
  await mobilePage.goto(`${BASE}/`, { waitUntil: 'load' });
  await mobilePage.waitForTimeout(1800);
  await mobilePage.locator('[data-ai-launcher]').click();
  await mobilePage.waitForTimeout(1800);
  await mobilePage.screenshot({ path: path.join(OUT_DIR, 'ai-mobile-panel.png') });

  const pending = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1
  });
  const pendingPage = await pending.newPage();
  await mockEndpoint(pendingPage, false);
  await pendingPage.goto(`${BASE}/contacto/`, { waitUntil: 'load' });
  await pendingPage.waitForTimeout(1200);
  await pendingPage.locator('[data-ai-launcher]').click();
  await pendingPage.waitForTimeout(900);
  await pendingPage.screenshot({ path: path.join(OUT_DIR, 'ai-desktop-pending.png') });

  const report = { errors };
  fs.writeFileSync(path.join(OUT_DIR, 'capture-report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));

  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
