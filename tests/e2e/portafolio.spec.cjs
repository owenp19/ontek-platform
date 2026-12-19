const { test, expect } = require('@playwright/test');
const { useSpanishLocale } = require('./locale-fixture.cjs');
const { AxeBuilder } = require('@axe-core/playwright');

test.beforeEach(async ({ page }) => {
    await useSpanishLocale(page);
});

test.describe('ONTEK - página de portafolio', () => {
    test.describe.configure({ timeout: 60000 });

    test('carga con metadatos SEO, migas de pan, H1, Open Graph y JSON-LD', async ({ page }) => {
        await page.goto('/pages/portafolio/');
        await page.evaluate(() => document.fonts.ready);

        await expect(page).toHaveTitle(/Portafolio de diseño web y soluciones digitales \| ONTEK/);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute(
            'content',
            /Portafolio de diseño web en San Andrés/
        );
        await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
            'content',
            /Portafolio de diseño web/
        );

        const breadcrumbs = page.getByRole('navigation', { name: 'Migas de pan' });
        await expect(breadcrumbs).toBeVisible();
        await expect(breadcrumbs.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');

        await expect(page.getByRole('heading', { level: 1 })).toContainText(
            'Galería digital de proyectos y demostraciones.'
        );

        const logo = page.locator('.brand-logo').first();
        await expect(logo).toBeVisible();
        await expect(logo).toHaveAttribute('alt', 'ONTEK');

        const schemaText = await page.locator('script[type="application/ld+json"]').textContent();
        const schema = JSON.parse(schemaText);
        expect(schema['@type']).toBe('CollectionPage');
        expect(schema.publisher.name).toBe('ONTEK');
    });

    test('marca Portafolio como activo en el header y permite navegar desde Inicio', async ({
        page
    }) => {
        await page.goto('/');

        const navHome = page.getByRole('navigation', { name: 'Navegación principal' });
        await navHome.getByRole('link', { name: 'Portafolio' }).click();
        await expect(page).toHaveURL(/\/portafolio\/$/);

        const nav = page.getByRole('navigation', { name: 'Navegación principal' });
        const activeLink = nav.getByRole('link', { name: 'Portafolio' });
        await expect(activeLink).toHaveAttribute('aria-current', 'page');
        await expect(activeLink).toHaveClass(/is-active/);
        await expect(activeLink).toHaveCSS('font-weight', '600');

        const lineScale = await activeLink.evaluate(
            (el) => getComputedStyle(el, '::after').transform
        );
        expect(lineScale).not.toBe('matrix(0, 0, 0, 1, 0, 0)');
    });

    test('selecciona la escena 3D exclusiva de Portafolio sin afectar Inicio ni Servicios', async ({
        page
    }) => {
        await page.goto('/pages/portafolio/');
        const mount = page.locator('[data-hero-3d="portafolio"]');
        await expect(mount).toHaveAttribute('data-scene-requested', 'portafolio');
        await expect(mount).toHaveAttribute('data-mode', /animated|static|fallback/, {
            timeout: 15000
        });

        const mode = await mount.getAttribute('data-mode');
        if (mode === 'fallback') {
            await expect(mount).toHaveAttribute('data-scene-loaded', 'none');
            await expect(page.locator('.page-hero-art')).toBeVisible();
        } else {
            await expect(mount).toHaveAttribute('data-scene-loaded', 'portafolio');
            await expect(page.locator('.page-hero-visual .hero-3d canvas')).toBeVisible({
                timeout: 15000
            });
            await expect(page.locator('.page-hero-visual')).toHaveClass(/has-3d/);
        }

        await page.goto('/');
        await expect(page.locator('[data-hero-3d="isotipo"]')).toHaveAttribute(
            'data-scene-requested',
            'isotipo'
        );

        await page.goto('/pages/servicios/');
        await expect(page.locator('[data-hero-3d="servicios"]')).toHaveAttribute(
            'data-scene-requested',
            'servicios'
        );
    });

    test('los filtros interactivos filtran tarjetas reales y la ficha individual abre y cierra', async ({
        page
    }) => {
        await page.goto('/pages/portafolio/');

        const allCards = page.locator('[data-project-card]');
        await expect(allCards).toHaveCount(8);

        const visibleCards = page.locator('[data-project-card]:not([hidden])');
        await expect(visibleCards).toHaveCount(8);

        const status = page.locator('[data-filter-status]');
        await expect(status).toContainText('8 demostraciones');

        const svgs = page.locator('.project-art');
        await expect(svgs).toHaveCount(8);
        const svgMarkup = await svgs.evaluateAll((els) => els.map((el) => el.innerHTML));
        expect(new Set(svgMarkup).size).toBe(8);

        // Filtrar por Desarrollo de software
        const btnSoftware = page.getByRole('button', { name: 'Desarrollo de software' });
        await btnSoftware.click();
        await expect(btnSoftware).toHaveAttribute('aria-pressed', 'true');
        await expect(visibleCards).toHaveCount(2);
        await expect(status).toContainText('2 demostraciones en Desarrollo de software');

        // Filtrar por Diseño web
        const btnWeb = page.getByRole('button', { name: 'Diseño web' });
        await btnWeb.click();
        await expect(visibleCards).toHaveCount(2);
        await expect(status).toContainText('Diseño web');

        // Filtrar por Diseño gráfico
        await page.getByRole('button', { name: 'Diseño gráfico' }).click();
        await expect(visibleCards).toHaveCount(2);

        // Filtrar por PDF
        await page.getByRole('button', { name: 'Folletos y portafolios PDF' }).click();
        await expect(visibleCards).toHaveCount(2);

        // Volver a Todos
        await page.getByRole('button', { name: 'Todos' }).click();
        await expect(visibleCards).toHaveCount(8);

        // Presentación individual en modal
        const firstBtn = visibleCards.first().locator('[data-project-open]');
        await firstBtn.click();
        const modal = page.locator('[data-project-modal]');
        await expect(modal).toBeVisible();
        await expect(modal.locator('[data-modal-title]')).toContainText(
            'Sistema modular de gestión y reservas'
        );
        await expect(modal.locator('[data-modal-deliverables] li')).toHaveCount(3);

        await page.keyboard.press('Escape');
        await expect(modal).toBeHidden();
    });

    test('respeta prefers-reduced-motion y usa fallback sin WebGL', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto('/pages/portafolio/');

        const mount = page.locator('[data-hero-3d="portafolio"]');
        await expect(mount).toHaveAttribute('data-mode', /static|fallback/, { timeout: 15000 });
        await expect(page.locator('.will-reveal')).toHaveCount(0);

        await page.addInitScript(() => {
            const originalGetContext = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function getContext(type, ...args) {
                if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
                    return null;
                }
                return originalGetContext.call(this, type, ...args);
            };
        });

        await page.goto('/pages/portafolio/');
        await expect(page.locator('[data-hero-3d="portafolio"]')).toHaveAttribute(
            'data-mode',
            'fallback'
        );
        await expect(page.locator('.page-hero-art')).toBeVisible();
    });

    test('responsive en 1440, 768, 428 y 375 px sin desbordamiento ni encabezados recortados', async ({
        page
    }) => {
        for (const width of [1440, 768, 428, 375]) {
            await page.setViewportSize({ width, height: 900 });
            await page.goto('/pages/portafolio/');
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
                const mobileColumns = await page.evaluate(() =>
                    ['.page-hero-inner', '.portfolio-intro-grid', '.portfolio-grid'].map(
                        (sel) =>
                            getComputedStyle(document.querySelector(sel))
                                .gridTemplateColumns.split(' ')
                                .filter(Boolean).length
                    )
                );
                expect(mobileColumns).toEqual([1, 1, 1]);
            }
        }

        await page.setViewportSize({ width: 375, height: 812 });
        const tabbar = page.locator('[data-mobile-tabbar]');
        await expect(tabbar).toBeVisible();
        await expect(page.locator('[data-nav-toggle]')).toBeHidden();
        await expect(tabbar.getByRole('link', { name: 'Portafolio' })).toHaveAttribute(
            'aria-current',
            'page'
        );
        await expect(page.locator('[data-header] [data-mobile-section]')).toHaveText('Portafolio');
    });

    test('no hay errores de consola y pasa accesibilidad axe sin violaciones', async ({ page }) => {
        const errors = [];
        page.on('console', (message) => {
            if (message.type() === 'error') {
                errors.push(message.text());
            }
        });
        page.on('pageerror', (error) => errors.push(error.message));

        await page.goto('/pages/portafolio/');
        await page.evaluate(() => document.fonts.ready);

        for (const id of ['#introduccion', '#galeria', '#empezar']) {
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

