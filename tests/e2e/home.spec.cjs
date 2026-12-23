const { test, expect } = require('@playwright/test');
const { useSpanishLocale } = require('./locale-fixture.cjs');
const { AxeBuilder } = require('@axe-core/playwright');

test.beforeEach(async ({ page }) => {
    await useSpanishLocale(page);
});

test.describe('ONTEK - página principal', () => {
    test('carga con metadatos, H1 y logo', async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => document.fonts.ready);

        await expect(page).toHaveTitle(/ONTEK/);
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Transformamos tus ideas');

        const logo = page.locator('.brand-logo').first();
        await expect(logo).toBeVisible();
        await expect(logo).toHaveAttribute('alt', 'ONTEK');

        await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
            'href',
            '/assets/brand/ontek-isotipo-color.png'
        );
    });

    test('la navegación principal y los CTA funcionan', async ({ page }) => {
        await page.goto('/');

        const nav = page.getByRole('navigation', { name: 'Navegación principal' });
        await expect(nav).toBeVisible();

        await nav.getByRole('link', { name: 'Servicios' }).click();
        await expect(page).toHaveURL(/\/servicios\/$/);
        await expect(
            page.getByRole('heading', { level: 1 })
        ).toBeVisible();

        await expect(
            page.getByRole('link', { name: 'Solicitar cotización' }).first()
        ).toBeVisible();
    });

    test('la experiencia móvil usa barra superior con la sección actual y navegación inferior', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 812 });
        await page.goto('/');

        const header = page.locator('[data-header]');
        const section = header.locator('[data-mobile-section]');
        await expect(section).toBeVisible();
        await expect(section).toHaveText('Inicio');

        const tabbar = page.locator('[data-mobile-tabbar]');
        await expect(tabbar).toBeVisible();
        await expect(page.locator('[data-nav]')).toBeHidden();
        await expect(page.locator('[data-nav-toggle]')).toBeHidden();

        const nav = page.getByRole('navigation', { name: 'Navegación inferior' });
        await expect(nav).toBeVisible();
        await expect(nav.getByRole('link')).toHaveCount(6);
        await expect(nav.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page');
        expect(await tabbar.evaluate((element) => element.style.getPropertyValue('--active-index'))).toBe('0');

        await nav.getByRole('link', { name: 'Servicios' }).click();
        await expect(page).toHaveURL(/\/servicios\/$/);
        await expect(page.locator('[data-header] [data-mobile-section]')).toHaveText('Servicios');

        const tabbarAfter = page.locator('[data-mobile-tabbar]');
        await expect(tabbarAfter).toBeVisible();
        await expect(
            tabbarAfter.getByRole('link', { name: 'Servicios' })
        ).toHaveAttribute('aria-current', 'page');
        expect(await tabbarAfter.evaluate((element) => element.style.getPropertyValue('--active-index'))).toBe('1');
        await expect(page.locator('[data-nav]')).toBeHidden();
    });

    test('la navegación inferior se adapta sin desbordes a 375, 390, 428 y 768 px', async ({ page }) => {
        await page.goto('/');

        for (const width of [375, 390, 428, 768]) {
            await page.setViewportSize({ width, height: 812 });
            const tabbar = page.locator('[data-mobile-tabbar]');
            await expect(tabbar).toBeVisible();
            await expect(page.locator('[data-mobile-section]')).toBeVisible();
            await tabbar.evaluate((element) =>
                Promise.all(
                    element
                        .getAnimations()
                        .map((animation) => animation.finished.catch(() => {}))
                )
            );

            const metrics = await page.evaluate(() => {
                const element = document.querySelector('[data-mobile-tabbar]');
                const rect = element.getBoundingClientRect();
                const tabs = [...element.querySelectorAll('.mobile-tab')].map((tab) => {
                    const box = tab.getBoundingClientRect();
                    return { width: box.width, height: box.height };
                });
                return {
                    overflow:
                        document.documentElement.scrollWidth - document.documentElement.clientWidth,
                    rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
                    tabs,
                    viewport: { width: window.innerWidth, height: window.innerHeight }
                };
            });

            expect(metrics.overflow).toBeLessThanOrEqual(1);
            expect(metrics.rect.x).toBeGreaterThanOrEqual(-1);
            expect(metrics.rect.x + metrics.rect.width).toBeLessThanOrEqual(width + 1);
            expect(metrics.rect.y + metrics.rect.height).toBeLessThanOrEqual(metrics.viewport.height + 1);
            expect(metrics.rect.y).toBeGreaterThan(metrics.viewport.height - 140);
            expect(metrics.tabs).toHaveLength(6);
            for (const tab of metrics.tabs) {
                expect(tab.width).toBeGreaterThan(40);
                expect(tab.height).toBeGreaterThanOrEqual(44);
            }
        }
    });

    test('no hay desbordamiento horizontal en anchos clave', async ({ page }) => {
        for (const width of [375, 390, 428, 768, 1440]) {
            await page.setViewportSize({ width, height: 900 });
            await page.goto('/');

            const overflow = await page.evaluate(
                () => document.documentElement.scrollWidth - document.documentElement.clientWidth
            );
            expect(overflow).toBeLessThanOrEqual(1);
        }
    });

    test('las imǭgenes tienen texto alternativo y no hay errores de consola', async ({ page }) => {
        const errors = [];
        page.on('console', (message) => {
            if (message.type() === 'error') {
                errors.push(message.text());
            }
        });
        page.on('pageerror', (error) => errors.push(error.message));

        await page.goto('/');
        await page.evaluate(() => document.fonts.ready);

        const images = page.locator('img');
        const count = await images.count();
        for (let index = 0; index < count; index += 1) {
            await expect(images.nth(index)).toHaveAttribute('alt');
        }

        expect(errors).toEqual([]);
    });

    test('accesibilidad axe sin violaciones', async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => document.fonts.ready);

        const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze();

        expect(results.violations).toEqual([]);
    });

    test('los contadores animan al entrar en pantalla y solo una vez', async ({ page }) => {
        await page.goto('/');

        const counters = page.locator('[data-counter]');
        await expect(counters).toHaveCount(3);

        await page.locator('.stats-strip').scrollIntoViewIfNeeded();
        await expect(counters.first()).toHaveAttribute('data-animated', 'true', { timeout: 5000 });

        for (let index = 0; index < 3; index += 1) {
            await expect(counters.nth(index)).toHaveText('4', { timeout: 5000 });
        }

        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(250);
        await page.locator('.stats-strip').scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);

        for (let index = 0; index < 3; index += 1) {
            await expect(counters.nth(index)).toHaveText('4');
        }
    });

    test('las tarjetas se revelan con animaciín al hacer scroll', async ({ page }) => {
        await page.goto('/');

        const card = page.locator('.service-card').first();
        await expect(card).toHaveClass(/will-reveal/);

        await card.scrollIntoViewIfNeeded();
        await expect(card).toHaveClass(/is-revealed/, { timeout: 5000 });
        await expect(card).toHaveCSS('opacity', '1', { timeout: 5000 });
    });

    test('la franja de indicadores es responsive en móvil', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 812 });
        await page.goto('/');

        const stats = page.locator('.stats-strip');
        await stats.scrollIntoViewIfNeeded();
        await expect(stats).toBeVisible();

        const columns = await stats.evaluate(
            (element) => getComputedStyle(element).gridTemplateColumns.split(' ').filter(Boolean).length
        );
        expect(columns).toBe(1);

        const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow).toBeLessThanOrEqual(1);
    });

    test('prefers-reduced-motion muestra contadores y contenido sin animaciín', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto('/');

        const counters = page.locator('[data-counter]');
        await expect(counters).toHaveCount(3);

        for (let index = 0; index < 3; index += 1) {
            await expect(counters.nth(index)).toHaveText('4');
        }

        await expect(page.locator('.will-reveal')).toHaveCount(0);
        await expect(page.locator('.service-card').first()).toHaveCSS('opacity', '1');
    });

    test('la escena 3D del hero carga isotipo (no servicios) o usa fallback', async ({
        page
    }) => {
        await page.goto('/');

        const mount = page.locator('[data-hero-3d]');
        await expect(mount).toHaveAttribute('data-scene-requested', 'isotipo');
        await expect(mount).toHaveAttribute('data-mode', /animated|static|fallback/, {
            timeout: 15000
        });

        const mode = await mount.getAttribute('data-mode');

        if (mode === 'fallback') {
            await expect(mount).toHaveAttribute('data-scene-loaded', 'none');
            await expect(page.locator('.hero-3d canvas')).toHaveCount(0);
            await expect(page.locator('.hero-visual')).not.toHaveClass(/has-3d/);
            await expect(page.locator('.orbital')).toBeVisible();
            return;
        }

        await expect(mount).toHaveAttribute('data-scene-loaded', 'isotipo');
        const canvas = page.locator('.hero-3d canvas');
        await expect(canvas).toBeVisible({ timeout: 15000 });
        await expect(page.locator('.hero-visual')).toHaveClass(/has-3d/);

        const box = await canvas.boundingBox();
        expect(box.width).toBeGreaterThan(200);
        expect(box.height).toBeGreaterThan(200);

        if (mode === 'static') {
            await expect(mount).toHaveAttribute('data-running', 'false');
            return;
        }

        await expect(mount).toHaveAttribute('data-running', 'true', {
            timeout: 5000
        });

        await page.locator('#empezar').scrollIntoViewIfNeeded();
        await expect(mount).toHaveAttribute('data-running', 'false', {
            timeout: 5000
        });

        await page.evaluate(() => window.scrollTo(0, 0));
        await expect(mount).toHaveAttribute('data-running', 'true', {
            timeout: 5000
        });
    });

    test('la escena 3D respeta prefers-reduced-motion', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto('/');

        const mount = page.locator('[data-hero-3d]');
        await expect(mount).toHaveAttribute('data-scene-requested', 'isotipo');
        await expect(mount).toHaveAttribute('data-mode', /static|fallback/, { timeout: 15000 });

        if ((await mount.getAttribute('data-mode')) === 'fallback') {
            await expect(mount).toHaveAttribute('data-scene-loaded', 'none');
            await expect(page.locator('.orbital')).toBeVisible();
            return;
        }

        await expect(mount).toHaveAttribute('data-scene-loaded', 'isotipo');
        await expect(page.locator('.hero-3d canvas')).toBeVisible({ timeout: 15000 });
        await expect(mount).toHaveAttribute('data-running', 'false');
        await expect(page.locator('.orbital')).toBeHidden();
    });

    test('el hero conserva un fallback estǭtico si WebGL no estǭ disponible', async ({ page }) => {
        await page.addInitScript(() => {
            const originalGetContext = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function getContext(type, ...args) {
                if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
                    return null;
                }
                return originalGetContext.call(this, type, ...args);
            };
        });

        await page.goto('/');

        const mount = page.locator('[data-hero-3d]');
        await expect(mount).toHaveAttribute('data-scene-requested', 'isotipo');
        await expect(mount).toHaveAttribute('data-mode', 'fallback');
        await expect(mount).toHaveAttribute('data-scene-loaded', 'none');
        await expect(page.locator('.hero-3d canvas')).toHaveCount(0);
        await expect(page.locator('.hero-visual')).not.toHaveClass(/has-3d/);
        await expect(page.locator('.orbital')).toBeVisible();
    });

    test('las cuatro ilustraciones de servicios son SVG propios', async ({ page }) => {
        await page.goto('/');

        const visuals = page.locator('.service-visual');
        await expect(visuals).toHaveCount(4);

        const svgs = page.locator('.service-visual > svg');
        await expect(svgs).toHaveCount(4);

        const markup = await svgs.evaluateAll((elements) =>
            elements.map((element) => element.innerHTML)
        );
        expect(new Set(markup).size).toBe(4);
    });

    test('el hero se adapta a móvil sin desbordamiento', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 812 });
        await page.goto('/');

        const mount = page.locator('[data-hero-3d]');
        await expect(mount).toHaveAttribute('data-mode', /animated|static|fallback/, {
            timeout: 15000
        });

        if ((await mount.getAttribute('data-mode')) !== 'fallback') {
            await expect(page.locator('.hero-3d canvas')).toBeVisible({ timeout: 15000 });

            const box = await page.locator('.hero-3d canvas').boundingBox();
            expect(box.width).toBeLessThanOrEqual(375);
        }

        const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow).toBeLessThanOrEqual(1);
    });

    test('no hay errores de JavaScript al recorrer la página', async ({ page }) => {
        const errors = [];
        page.on('console', (message) => {
            if (message.type() === 'error') {
                errors.push(message.text());
            }
        });
        page.on('pageerror', (error) => errors.push(error.message));

        await page.goto('/');

        for (const id of ['#nosotros', '#servicios', '#valor', '#confianza', '#proceso', '#portafolio', '#empezar']) {
            await page.locator(id).scrollIntoViewIfNeeded();
        }

        await page.waitForTimeout(1800);
        expect(errors).toEqual([]);
    });
});
