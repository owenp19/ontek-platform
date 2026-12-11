const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');

test.describe('ONTEK - página de servicios', () => {
    test.describe.configure({ timeout: 60000 });

    test('carga con metadatos SEO, migas de pan, H1 y esquema JSON-LD', async ({ page }) => {
        await page.goto('/pages/servicios/');
        await page.evaluate(() => document.fonts.ready);

        await expect(page).toHaveTitle(/Servicios digitales en San Andrés \| ONTEK/);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute(
            'content',
            /San Andrés/
        );

        const breadcrumbs = page.getByRole('navigation', { name: 'Migas de pan' });
        await expect(breadcrumbs).toBeVisible();
        await expect(breadcrumbs.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');

        await expect(page.getByRole('heading', { level: 1 })).toContainText(
            'Soluciones digitales para llevar tus ideas más lejos.'
        );

        const logo = page.locator('.brand-logo').first();
        await expect(logo).toBeVisible();
        await expect(logo).toHaveAttribute('alt', 'ONTEK');

        const schemaText = await page.locator('script[type="application/ld+json"]').textContent();
        const schema = JSON.parse(schemaText);
        expect(schema['@type']).toBe('Service');
        expect(schema.provider.name).toBe('ONTEK');
    });

    test('marca Servicios como activo en el header y permite navegar desde Inicio y volver', async ({
        page
    }) => {
        await page.goto('/');

        await page.getByRole('link', { name: 'Explorar servicios' }).click();
        await expect(page).toHaveURL(/\/servicios\/$/);

        const nav = page.getByRole('navigation', { name: 'Navegación principal' });
        const activeLink = nav.getByRole('link', { name: 'Servicios' });
        await expect(activeLink).toHaveAttribute('aria-current', 'page');
        await expect(activeLink).toHaveClass(/is-active/);
        await expect(activeLink).toHaveCSS('font-weight', '600');

        const lineScale = await activeLink.evaluate((el) => {
            const after = getComputedStyle(el, '::after');
            return after.transform;
        });
        expect(lineScale).not.toBe('matrix(0, 0, 0, 1, 0, 0)');

        await nav.getByRole('link', { name: 'Inicio' }).click();
        await expect(page).toHaveURL(/\/$/);
    });

    test('muestra las cuatro ǭreas de servicio, beneficios, CTA final y footer', async ({
        page
    }) => {
        await page.goto('/pages/servicios/');

        await expect(page.locator('#desarrollo-software h2')).toBeVisible();
        await expect(page.locator('#diseno-web h2')).toBeVisible();
        await expect(page.locator('#diseno-grafico h2')).toBeVisible();
        await expect(page.locator('#folletos-pdf h2')).toBeVisible();

        await expect(page.locator('.audience-card')).toHaveCount(3);
        await expect(page.locator('.benefit-card')).toHaveCount(6);

        const cta = page.locator('#empezar');
        await cta.scrollIntoViewIfNeeded();
        await expect(
            cta.getByRole('heading', { name: 'Tu próximo proyecto merece una solución digital.' })
        ).toBeVisible();
        await expect(cta.getByRole('link', { name: 'Solicitar cotización' })).toBeVisible();

        const footer = page.locator('footer.site-footer');
        await expect(footer).toContainText('San Andrés Islas, Colombia');
        await expect(footer.getByRole('link', { name: 'Desarrollo de software' })).toBeVisible();
    });

    test('las cuatro ilustraciones de servicios son SVG propios, diferenciados y con capas animadas', async ({
        page
    }) => {
        await page.goto('/pages/servicios/');

        const stages = page.locator('.service-feature-art');
        await expect(stages).toHaveCount(4);

        const svgs = page.locator('.service-feature-art > svg');
        await expect(svgs).toHaveCount(4);

        const markup = await svgs.evaluateAll((elements) =>
            elements.map((element) => element.innerHTML)
        );
        expect(new Set(markup).size).toBe(4);

        await stages.first().scrollIntoViewIfNeeded();
        await expect(stages.first()).toHaveClass(/is-in-view/, { timeout: 5000 });
        expect(await stages.first().locator('[data-depth]').count()).toBeGreaterThan(2);
    });

    test('el hero 3D carga la escena de servicios (no isotipo) o usa fallback propio', async ({
        page
    }) => {
        await page.goto('/pages/servicios/');

        const mount = page.locator('[data-hero-3d="servicios"]');
        await expect(mount).toHaveCount(1);
        await expect(mount).toHaveAttribute('data-scene-requested', 'servicios');
        await expect(mount).toHaveAttribute('data-mode', /animated|static|fallback/, {
            timeout: 15000
        });

        const mode = await mount.getAttribute('data-mode');
        if (mode === 'fallback') {
            await expect(mount).toHaveAttribute('data-scene-loaded', 'none');
            await expect(page.locator('.page-hero-visual .hero-3d canvas')).toHaveCount(0);
            await expect(page.locator('.page-hero-art')).toBeVisible();
            return;
        }

        await expect(mount).toHaveAttribute('data-scene-loaded', 'servicios');
        await expect(page.locator('.page-hero-visual .hero-3d canvas')).toBeVisible({
            timeout: 15000
        });
        await expect(page.locator('.page-hero-visual')).toHaveClass(/has-3d/);
    });

    test('respeta prefers-reduced-motion en 3D, capas animadas y scroll reveal', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto('/pages/servicios/');

        const mount = page.locator('[data-hero-3d="servicios"]');
        await expect(mount).toHaveAttribute('data-scene-requested', 'servicios');
        await expect(mount).toHaveAttribute('data-mode', /static|fallback/, { timeout: 15000 });

        if ((await mount.getAttribute('data-mode')) === 'static') {
            await expect(mount).toHaveAttribute('data-scene-loaded', 'servicios');
            await expect(mount).toHaveAttribute('data-running', 'false');
        } else {
            await expect(mount).toHaveAttribute('data-scene-loaded', 'none');
        }

        await expect(page.locator('.will-reveal')).toHaveCount(0);
        await expect(page.locator('.service-feature-art.is-in-view')).toHaveCount(0);
    });

    test('conserva el SVG tecnolígico si WebGL no estǭ disponible', async ({ page }) => {
        await page.addInitScript(() => {
            const originalGetContext = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function getContext(type, ...args) {
                if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
                    return null;
                }
                return originalGetContext.call(this, type, ...args);
            };
        });

        await page.goto('/pages/servicios/');

        const mount = page.locator('[data-hero-3d="servicios"]');
        await expect(mount).toHaveAttribute('data-mode', 'fallback');
        await expect(mount).toHaveAttribute('data-scene-requested', 'servicios');
        await expect(mount).toHaveAttribute('data-scene-loaded', 'none');
        await expect(page.locator('.page-hero-visual .hero-3d canvas')).toHaveCount(0);
        await expect(page.locator('.page-hero-art')).toBeVisible();
    });

    test('responsive en 1440, 768, 428 y 375 px sin desbordamiento ni encabezados recortados', async ({
        page
    }) => {
        for (const width of [1440, 768, 428, 375]) {
            await page.setViewportSize({ width, height: 900 });
            await page.goto('/pages/servicios/');
            await page.evaluate(() => document.fonts.ready);

            const overflow = await page.evaluate(
                () => document.documentElement.scrollWidth - document.documentElement.clientWidth
            );
            expect(overflow).toBeLessThanOrEqual(1);

            const clippedHeading = await page.evaluate(() =>
                Array.from(document.querySelectorAll('h1, h2')).some(
                    (el) => el.scrollWidth > el.clientWidth + 2
                )
            );
            expect(clippedHeading).toBe(false);

            if (width <= 428) {
                const mobileColumns = await page.evaluate(() => {
                    const selectors = [
                        '.page-hero-inner',
                        '.service-feature-grid',
                        '.audience-grid',
                        '.benefits-grid'
                    ];
                    return selectors.map(
                        (sel) =>
                            getComputedStyle(document.querySelector(sel))
                                .gridTemplateColumns.split(' ')
                                .filter(Boolean).length
                    );
                });
                expect(mobileColumns).toEqual([1, 1, 1, 1]);
            }
        }

        await page.setViewportSize({ width: 375, height: 812 });
        const toggle = page.getByRole('button', { name: /menú/i });
        await expect(toggle).toBeVisible();
        await toggle.click();
        await expect(toggle).toHaveAttribute('aria-expanded', 'true');
        await page.keyboard.press('Escape');
        await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    });

    test('no hay errores de consola y pasa accesibilidad axe sin violaciones', async ({ page }) => {
        const errors = [];
        page.on('console', (message) => {
            if (message.type() === 'error') {
                errors.push(message.text());
            }
        });
        page.on('pageerror', (error) => errors.push(error.message));

        await page.goto('/pages/servicios/');
        await page.evaluate(() => document.fonts.ready);

        for (const id of [
            '#desarrollo-software',
            '#diseno-web',
            '#diseno-grafico',
            '#folletos-pdf',
            '#beneficios',
            '#empezar'
        ]) {
            await page.locator(id).scrollIntoViewIfNeeded();
        }

        const images = page.locator('img');
        const count = await images.count();
        for (let index = 0; index < count; index += 1) {
            await expect(images.nth(index)).toHaveAttribute('alt');
        }

        const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze();

        expect(results.violations).toEqual([]);
        expect(errors).toEqual([]);
    });
});

