const { test, expect } = require('@playwright/test');
const { useSpanishLocale } = require('./locale-fixture.cjs');

const SCENE_MODULES = /\/assets\/(isotipo|servicios|portafolio|contacto|nosotros)-scene-.*\.js$/;

const PAGE_CASES = [
    { name: 'Inicio', path: '/', fallback: '.orbital' },
    { name: 'Servicios', path: '/pages/servicios/', fallback: '.page-hero-art' },
    { name: 'Portafolio', path: '/pages/portafolio/', fallback: '.page-hero-art' },
    { name: 'Nosotros', path: '/pages/nosotros/', fallback: '.nosotros-hero-fallback' },
    { name: 'Contacto', path: '/pages/contacto/', fallback: '.contact-hero-fallback' }
];

// Headless Chromium usa SwiftShader; se simula GPU real para ejercitar la carga 3D.
async function forceHardwareRenderer(page) {
    await page.addInitScript(() => {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function getContext(type, ...args) {
            const context = original.call(this, type, ...args);
            if (context && (type === 'webgl' || type === 'webgl2')) {
                const getExtension = context.getExtension.bind(context);
                context.getExtension = (name) =>
                    name === 'WEBGL_debug_renderer_info' ? null : getExtension(name);
            }
            return context;
        };
    });
}

test.beforeEach(async ({ page }) => {
    await useSpanishLocale(page);
});

test.describe('ONTEK - preloader de escenas 3D', () => {
    // Cada página se valida en su propio test: SwiftShader tarda decenas de
    // segundos por escena y un único presupuesto acumulado provoca falsos fallos.
    test.describe.configure({ timeout: 300000 });

    for (const scenario of PAGE_CASES) {
        test(`muestra el preloader y oculta la imagen estática hasta que la escena está lista (${scenario.name})`, async ({
            page
        }) => {
            await forceHardwareRenderer(page);
            await page.route(SCENE_MODULES, async (route) => {
                await new Promise((resolve) => setTimeout(resolve, 700));
                await route.continue();
            });

            await page.goto(scenario.path);

            const mount = page.locator('[data-hero-3d]');
            const visual = page.locator('.hero-visual').first();
            const loader = page.locator('[data-scene-preloader]');

            await expect(loader).toBeVisible();
            await expect(loader).toContainText('Cargando escena 3D');
            await expect(page.locator(scenario.fallback)).toBeHidden();

            await expect(mount).toHaveAttribute('data-mode', /animated|static|fallback/, {
                timeout: 120000
            });

            if ((await mount.getAttribute('data-mode')) === 'fallback') {
                await expect(loader).toBeHidden({ timeout: 5000 });
                await expect(page.locator(scenario.fallback)).toBeVisible();
            } else {
                await expect(visual).toHaveAttribute('data-hero-state', 'ready', { timeout: 90000 });
                await expect(loader).toBeHidden({ timeout: 90000 });
                await expect(page.locator(scenario.fallback)).toBeHidden();
            }
        });
    }

    test('error real: mensaje discreto y fallback estático visible', async ({ page }) => {
        await forceHardwareRenderer(page);
        await page.route(SCENE_MODULES, (route) => route.abort());
        await page.goto('/pages/contacto/');

        const mount = page.locator('[data-hero-3d="contacto"]');
        const loader = page.locator('[data-scene-preloader]');

        await expect(mount).toHaveAttribute('data-mode', 'fallback', { timeout: 20000 });
        await expect(loader).toContainText('No se pudo cargar la escena 3D', { timeout: 5000 });
        await expect(page.locator('.contact-hero-fallback')).toBeVisible();
        await expect(mount).toHaveAttribute('data-scene-loaded', 'none');
    });

    test('reduced motion: sin animación en el indicador y ocultado correcto', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await forceHardwareRenderer(page);
        await page.route(SCENE_MODULES, async (route) => {
            await new Promise((resolve) => setTimeout(resolve, 600));
            await route.continue();
        });

        await page.goto('/');

        const mount = page.locator('[data-hero-3d]');
        const loader = page.locator('[data-scene-preloader]');
        const ring = page.locator('.scene-preloader-ring');

        await expect(loader).toBeVisible();
        await expect(ring).toHaveCSS('animation-name', 'none');

        await expect(mount).toHaveAttribute('data-mode', /static|fallback/, { timeout: 90000 });
        await expect(loader).toBeHidden({ timeout: 60000 });
    });
});

