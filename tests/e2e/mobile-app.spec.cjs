const { test, expect } = require('@playwright/test');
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

async function waitForSheetAnimation(locator) {
    await locator.evaluate((element) =>
        Promise.all(element.getAnimations().map((animation) => animation.finished.catch(() => {})))
    );
}

test.beforeEach(async ({ page }) => {
    await useSpanishLocale(page);
    await disableWebGl(page);
});

test.describe('ONTEK - experiencia móvil tipo app', () => {
    test('Configuración, detalle de servicio y proyecto se abren como bottom sheets en móvil', async ({
        page
    }) => {
        await page.setViewportSize({ width: 375, height: 812 });

        await page.goto('/');
        await expect(page.locator('[data-mobile-tabbar]')).toBeVisible();

        const launcher = await page.locator('[data-ai-launcher]').boundingBox();
        const tabbar = await page.locator('[data-mobile-tabbar]').boundingBox();
        expect(launcher.y + launcher.height).toBeLessThanOrEqual(tabbar.y);

        await page.locator('[data-open-settings]').click();
        const settings = page.locator('[data-settings-dialog]');
        await expect(settings).toBeVisible();
        await waitForSheetAnimation(settings);
        let box = await settings.boundingBox();
        expect(box.x).toBeGreaterThanOrEqual(-1);
        expect(box.x + box.width).toBeLessThanOrEqual(376);
        expect(box.y + box.height).toBeGreaterThanOrEqual(810);
        expect(box.y + box.height).toBeLessThanOrEqual(813);
        const settingsClose = await settings.locator('[data-settings-close]').boundingBox();
        expect(settingsClose.width).toBeGreaterThanOrEqual(44);
        expect(settingsClose.height).toBeGreaterThanOrEqual(44);
        await settings.locator('[data-settings-close]').click();

        await page.goto('/pages/servicios/');
        await page.locator('[data-service-id="flyer"] [data-service-details]').click();
        const service = page.locator('#service-dialog');
        await expect(service).toBeVisible();
        await waitForSheetAnimation(service);
        box = await service.boundingBox();
        expect(box.x).toBeGreaterThanOrEqual(-1);
        expect(box.x + box.width).toBeLessThanOrEqual(376);
        expect(box.y + box.height).toBeGreaterThanOrEqual(810);
        expect(box.y + box.height).toBeLessThanOrEqual(813);
        const serviceClose = await service.locator('[data-dialog-close]').first().boundingBox();
        expect(serviceClose.width).toBeGreaterThanOrEqual(44);
        expect(serviceClose.height).toBeGreaterThanOrEqual(44);
        await page.keyboard.press('Escape');
        await expect(service).toBeHidden();

        await page.goto('/pages/portafolio/');
        await page.locator('[data-project-open]').first().click();
        const modal = page.locator('[data-project-modal]');
        await expect(modal).toBeVisible();
        await waitForSheetAnimation(modal);
        box = await modal.boundingBox();
        expect(box.x).toBeGreaterThanOrEqual(-1);
        expect(box.x + box.width).toBeLessThanOrEqual(376);
        expect(box.y + box.height).toBeGreaterThanOrEqual(810);
        expect(box.y + box.height).toBeLessThanOrEqual(813);
        await page.keyboard.press('Escape');
        await expect(modal).toBeHidden();
    });

    test('las cinco páginas mantienen la navegación inferior activa y sin desbordes en móvil', async ({
        page
    }) => {
        await page.setViewportSize({ width: 390, height: 812 });
        const routes = [
            ['/', 'Inicio'],
            ['/pages/servicios/', 'Servicios'],
            ['/pages/portafolio/', 'Portafolio'],
            ['/pages/nosotros/', 'Nosotros'],
            ['/pages/contacto/', 'Contacto']
        ];

        for (const [route, label] of routes) {
            await page.goto(route);
            const tabbar = page.locator('[data-mobile-tabbar]');
            await expect(tabbar).toBeVisible();
            await expect(tabbar.getByRole('link', { name: label })).toHaveAttribute(
                'aria-current',
                'page'
            );
            await expect(page.locator('[data-header] [data-mobile-section]')).toHaveText(label);
            expect(
                await page.evaluate(
                    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
                )
            ).toBeLessThanOrEqual(1);
        }
    });
});
