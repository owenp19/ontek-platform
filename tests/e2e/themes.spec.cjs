const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');

const ROUTES = [
    '/',
    '/pages/servicios/',
    '/pages/portafolio/',
    '/pages/nosotros/',
    '/pages/contacto/'
];

const THEMES = ['original', 'emerald', 'black'];

const EXPECTED = {
    original: { body: 'rgb(255, 255, 255)', hero: 'rgb(3, 21, 61)', scheme: 'light' },
    emerald: { body: 'rgb(243, 250, 247)', hero: 'rgb(2, 44, 34)', scheme: 'light' },
    black: { body: 'rgb(8, 11, 18)', hero: 'rgb(5, 10, 20)', scheme: 'dark' }
};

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

async function readThemeState(page) {
    return page.evaluate(() => {
        const bodyStyle = getComputedStyle(document.body);
        const section = document.querySelector('main section');
        const sectionStyle = section ? getComputedStyle(section) : null;
        const hero = document.querySelector('.hero, .page-hero');
        const heroStyle = hero ? getComputedStyle(hero) : null;

        return {
            theme: document.documentElement.dataset.theme,
            stored: localStorage.getItem('ontek.theme'),
            bodyBackground: bodyStyle.backgroundImage === 'none'
                ? bodyStyle.backgroundColor
                : bodyStyle.backgroundImage,
            sectionBackground: sectionStyle
                ? sectionStyle.backgroundImage === 'none'
                    ? sectionStyle.backgroundColor
                    : sectionStyle.backgroundImage
                : '',
            heroBackground: heroStyle ? heroStyle.backgroundImage : '',
            colorSchemeMeta: document.querySelector('meta[name="color-scheme"]')?.content || ''
        };
    });
}

async function assertThemeState(state, theme) {
    const expected = EXPECTED[theme];
    expect(state.theme).toBe(theme);
    expect(state.stored).toBe(theme);
    expect(state.sectionBackground).not.toBe('');
    expect(state.bodyBackground).toContain(expected.body);
    expect(state.heroBackground).toContain(expected.hero);
    expect(state.colorSchemeMeta).toBe(expected.scheme);
}

test.beforeEach(async ({ page }) => {
    await disableWebGl(page);
});

test.describe('ONTEK - sistema global de temas', () => {
    test.describe.configure({ timeout: 300000 });

    for (const theme of THEMES) {
        test(`aplica ${theme} en las cinco páginas y persiste tras recargar`, async ({ page }) => {
            await page.addInitScript((value) => {
                localStorage.setItem('ontek.theme', value);
            }, theme);

            for (const route of ROUTES) {
                await page.goto(route);
                await assertThemeState(await readThemeState(page), theme);
            }

            await page.reload();
            await assertThemeState(await readThemeState(page), theme);
        });

        for (const route of ROUTES) {
            test(`cumple WCAG 2.2 AA con ${theme} en ${route}`, async ({ page }) => {
                await page.addInitScript((value) => {
                    localStorage.setItem('ontek.theme', value);
                }, theme);
                await page.goto(route);
                const results = await new AxeBuilder({ page })
                    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
                    .analyze();
                expect(results.violations).toEqual([]);
            });
        }
    }

    test('CONFIGURACIÓN expone tres temas con vistas previas y aplica la selección', async ({ page }) => {
        await page.goto('/');
        await page.locator('[data-open-settings]').click();

        const dialog = page.locator('[data-settings-dialog]');
        await expect(dialog).toBeVisible();
        await expect(dialog.getByRole('heading', { name: 'Configuración' })).toBeVisible();
        await expect(dialog.locator('[data-settings-theme-label]')).toHaveText('Tema visual');
        await expect(dialog.locator('[data-settings-theme-desc]')).toContainText(
            'Elige el aspecto de ONTEK'
        );
        await expect(dialog.locator('[data-settings-theme]')).toHaveCount(3);
        await expect(dialog.locator('.theme-option-label')).toHaveText([
            'ONTEK Original',
            'Emerald',
            'Black'
        ]);
        for (const theme of THEMES) {
            await expect(dialog.locator(`.theme-swatch-${theme}`)).toBeVisible();
        }

        await dialog.locator('label[for="settings-theme-black"]').click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'black');
        await expect(dialog.locator('[data-settings-theme][value="black"]')).toBeChecked();
        expect(await page.evaluate(() => localStorage.getItem('ontek.theme'))).toBe('black');

        await dialog.locator('[data-settings-close]').click();
        await expect(dialog).toBeHidden();
        await page.reload();
        await assertThemeState(await readThemeState(page), 'black');
    });

    test('CONFIGURACIÓN se abre como Bottom Sheet en móvil y permite cambiar tema', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto('/');
        await page.locator('[data-open-settings]').click();

        const dialog = page.locator('[data-settings-dialog]');
        await expect(dialog).toBeVisible();
        await expect(dialog).toBeInViewport();

        const box = await dialog.boundingBox();
        expect(box).not.toBeNull();
        expect(Math.abs(box.x)).toBeLessThan(2);
        expect(Math.abs(box.width - 390)).toBeLessThan(2);
        expect(Math.abs(box.y + box.height - 844)).toBeLessThan(2);

        await dialog.locator('label[for="settings-theme-emerald"]').click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'emerald');
        expect(await page.evaluate(() => localStorage.getItem('ontek.theme'))).toBe('emerald');
    });
});
