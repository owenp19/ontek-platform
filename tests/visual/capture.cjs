const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

const OUT_DIR = path.join('docs', 'assets', 'phase-3d-refine');
const BASE = process.env.PREVIEW_URL || 'http://localhost:4174';

const PAGES = [
  { name: 'portafolio', url: '/portafolio/', scene: 'portafolio', visual: '.page-hero-visual', hero: '.page-hero' },
  { name: 'contacto', url: '/contacto/', scene: 'contacto', visual: '.hero-visual', hero: '.page-hero' }
];

async function waitForScene(page, mountSelector, sceneName) {
  const mount = page.locator(mountSelector);
  await mount.waitFor({ state: 'attached' });
  await page.waitForFunction(
    ({ selector, name }) => {
      const el = document.querySelector(selector);
      if (!el) return false;
      const mode = el.getAttribute('data-mode');
      if (mode === 'fallback') return true;
      return el.getAttribute('data-scene-loaded') === name && mode === 'animated';
    },
    { selector: mountSelector, name: sceneName },
    { timeout: 25000 }
  );
  return {
    mode: await mount.getAttribute('data-mode'),
    scene: await mount.getAttribute('data-scene-loaded'),
    running: await mount.getAttribute('data-running')
  };
}

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({
    headless: false,
    args: ['--use-angle=d3d11', '--enable-gpu-rasterization', '--ignore-gpu-blocklist']
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  const report = {};
  for (const target of PAGES) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}${target.url}`, { waitUntil: 'load' });
    report[target.name] = await waitForScene(page, `[data-hero-3d="${target.scene}"]`, target.scene);
    report[target.name].gpu = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) return 'no-webgl';
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const value = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      return String(value);
    });
    await page.waitForTimeout(2600);
    await page.locator(target.visual).screenshot({ path: path.join(OUT_DIR, `${target.name}-desktop-visual.png`) });
    await page.locator(target.hero).screenshot({ path: path.join(OUT_DIR, `${target.name}-desktop-hero.png`) });

    await page.setViewportSize({ width: 428, height: 900 });
    await page.goto(`${BASE}${target.url}`, { waitUntil: 'load' });
    await waitForScene(page, `[data-hero-3d="${target.scene}"]`, target.scene);
    await page.waitForTimeout(2600);
    await page.locator(target.visual).screenshot({ path: path.join(OUT_DIR, `${target.name}-mobile-visual.png`) });
  }

  report.errors = errors;
  fs.writeFileSync(path.join(OUT_DIR, 'capture-report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
