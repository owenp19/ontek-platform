const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');
const { useSpanishLocale } = require('./locale-fixture.cjs');

async function disableWebGl(page) {
    await page.addInitScript(() => {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function getContext(type, ...args) {
            if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
                return null;
            }
            return original.call(this, type, ...args);
        };
    });
}

test.describe('ONTEK - página de herramientas', () => {
    test.describe.configure({ timeout: 120000 });

    test.beforeEach(async ({ page }) => {
        await useSpanishLocale(page);
    });

    test('carga con metadatos SEO, migas de pan, H1, esquema JSON-LD y catálogo reutilizable', async ({
        page
    }) => {
        await disableWebGl(page);
        await page.goto('/pages/herramientas/');
        await page.evaluate(() => document.fonts.ready);

        await expect(page).toHaveTitle(/Herramientas digitales gratuitas \| ONTEK/);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute(
            'content',
            /ONTEK Facturador/
        );
        await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
            'content',
            /Herramientas digitales gratuitas/
        );

        const breadcrumbs = page.getByRole('navigation', { name: 'Migas de pan' });
        await expect(breadcrumbs).toBeVisible();
        await expect(breadcrumbs.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');

        await expect(page.getByRole('heading', { level: 1 })).toContainText(
            'Herramientas digitales gratuitas'
        );

        const cards = page.locator('.tool-card');
        await expect(cards).toHaveCount(1);
        await expect(cards.first()).toContainText('ONTEK Facturador');
        const useLink = cards.first().locator('a.tool-link');
        await expect(useLink).toHaveAttribute('href', '/pages/herramientas/facturador/');
        await expect(useLink).toContainText('Usar herramienta');

        const schemaText = await page.locator('script[type="application/ld+json"]').textContent();
        const schema = JSON.parse(schemaText);
        expect(schema['@type']).toBe('CollectionPage');
        expect(schema.publisher.name).toBe('ONTEK');
    });

    test('enlaza la herramienta disponible con su pagina independiente', async ({ page }) => {
        await disableWebGl(page);
        await page.goto('/pages/herramientas/');
        await expect(page.locator('.tool-card')).toHaveCount(1);
        await page.locator('.tool-card a.tool-link').click();
        await expect(page).toHaveURL(/\/pages\/herramientas\/facturador\/$/);
        await expect(page.locator('#facturador-title')).toBeVisible();
    });

    test('integra Herramientas en header, footer y navegación móvil con estado activo', async ({
        page
    }) => {
        await disableWebGl(page);
        await page.goto('/');
        const navHome = page.getByRole('navigation', { name: 'Navegación principal' });
        await navHome.getByRole('link', { name: 'Herramientas' }).click();
        await expect(page).toHaveURL(/\/pages\/herramientas\/$/);

        const nav = page.getByRole('navigation', { name: 'Navegación principal' });
        const activeLink = nav.getByRole('link', { name: 'Herramientas' });
        await expect(activeLink).toHaveAttribute('aria-current', 'page');
        await expect(activeLink).toHaveClass(/is-active/);

        const footer = page.locator('footer.site-footer');
        await expect(
            footer.getByRole('link', { name: 'Herramientas' })
        ).toHaveAttribute('aria-current', 'page');

        await page.setViewportSize({ width: 390, height: 812 });
        const tabbar = page.locator('[data-mobile-tabbar]');
        await expect(tabbar).toBeVisible();
        await expect(tabbar.locator('.mobile-tab')).toHaveCount(6);
        await expect(tabbar.getByRole('link', { name: 'Herramientas' })).toHaveAttribute(
            'aria-current',
            'page'
        );
        await expect(page.locator('[data-header] [data-mobile-section]')).toHaveText(
            'Herramientas'
        );
    });

    test('conserva escena 3D exclusiva o fallback, tres temas, idiomas, chatbot y preloader', async ({
        page
    }) => {
        await page.goto('/pages/herramientas/');

        const mount = page.locator('[data-hero-3d="herramientas"]');
        await expect(mount).toHaveAttribute('data-scene-requested', 'herramientas');
        await expect(mount).toHaveAttribute('data-mode', /animated|static|fallback/, {
            timeout: 15000
        });

        await expect(page.locator('[data-ai-launcher]')).toBeVisible();
        await expect(page.locator('[data-page-transition]')).toHaveCount(1);

        await page.locator('[data-open-settings]').click();
        const settings = page.locator('[data-settings-dialog]');
        await expect(settings).toBeVisible();
        await settings.locator('label[for="settings-theme-emerald"]').click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'emerald');

        await settings.locator('[data-settings-language]').selectOption('en');
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Free digital tools');
        await expect(page.locator('.tool-card').first()).toContainText('ONTEK Invoicing');
    });

    test('responsive en 1440, 768, 428 y 375 px sin desbordamiento ni encabezados recortados', async ({
        page
    }) => {
        await disableWebGl(page);
        await page.goto('/pages/herramientas/');
        await page.evaluate(() => document.fonts.ready);

        for (const width of [1440, 768, 428, 375]) {
            await page.setViewportSize({ width, height: 900 });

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
        }
    });

    for (const theme of ['original', 'emerald', 'black']) {
        test(`accesibilidad axe WCAG AA en tema ${theme} y sin errores de consola`, async ({
            page
        }) => {
            await disableWebGl(page);
            const errors = [];
            page.on('console', (message) => {
                if (message.type() === 'error') {
                    errors.push(message.text());
                }
            });
            page.on('pageerror', (error) => errors.push(error.message));

            await page.addInitScript((value) => {
                localStorage.setItem('ontek.theme', value);
            }, theme);

            await page.goto('/pages/herramientas/');
            await page.evaluate(() => document.fonts.ready);
            await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

            const results = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
                .analyze();

            expect(results.violations).toEqual([]);
            expect(errors).toEqual([]);
        });
    }
});
