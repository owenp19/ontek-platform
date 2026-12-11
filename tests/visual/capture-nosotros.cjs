const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

const OUT_DIR = path.join('docs', 'assets', 'phase-nosotros');
const BASE = process.env.PREVIEW_URL || 'http://localhost:4174';

async function captureSection(page, selector, file) {
  const section = page.locator(selector);
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await section.screenshot({ path: path.join(OUT_DIR, file) });
}

async function hideChrome(page) {
  await page.addStyleTag({
    content: '.site-header, .skip-link { display: none !important; }'
  });
}

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({
    headless: false,
    args: ['--use-angle=d3d11', '--enable-gpu-rasterization', '--ignore-gpu-blocklist']
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce'
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto(`${BASE}/nosotros/`, { waitUntil: 'load' });
  await hideChrome(page);
  await page.waitForTimeout(2600);
  await page.screenshot({ path: path.join(OUT_DIR, 'nosotros-desktop-hero.png') });
  await captureSection(page, '.nosotros-story', 'nosotros-desktop-story.png');
  await captureSection(page, '.nosotros-essence', 'nosotros-desktop-essence.png');
  await captureSection(page, '.nosotros-mv', 'nosotros-desktop-mv.png');
  await captureSection(page, '.nosotros-values', 'nosotros-desktop-values.png');
  await captureSection(page, '.nosotros-work', 'nosotros-desktop-work.png');
  await captureSection(page, '.nosotros-difference', 'nosotros-desktop-difference.png');
  await captureSection(page, '.nosotros-cta', 'nosotros-desktop-cta.png');

  await page.setViewportSize({ width: 428, height: 900 });
  await page.goto(`${BASE}/nosotros/`, { waitUntil: 'load' });
  await hideChrome(page);
  await page.waitForTimeout(2200);
  await page.screenshot({ path: path.join(OUT_DIR, 'nosotros-mobile-hero.png') });
  await captureSection(page, '.nosotros-story', 'nosotros-mobile-story.png');
  await captureSection(page, '.nosotros-essence', 'nosotros-mobile-essence.png');
  await captureSection(page, '.nosotros-work', 'nosotros-mobile-work.png');

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(`${BASE}/nosotros/`, { waitUntil: 'load' });
  await hideChrome(page);
  await page.waitForTimeout(2200);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  await page.screenshot({ path: path.join(OUT_DIR, 'nosotros-mobile-375-hero.png') });

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/nosotros/`, { waitUntil: 'load' });
  await hideChrome(page);
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(OUT_DIR, 'nosotros-desktop-full.png'), fullPage: true });

  await page.setViewportSize({ width: 428, height: 900 });
  await page.goto(`${BASE}/nosotros/`, { waitUntil: 'load' });
  await hideChrome(page);
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(OUT_DIR, 'nosotros-mobile-full.png'), fullPage: true });

  fs.writeFileSync(
    path.join(OUT_DIR, 'capture-report.json'),
    JSON.stringify({ overflowAt375: overflow, errors }, null, 2)
  );
  console.log(JSON.stringify({ overflowAt375: overflow, errors }, null, 2));
  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
