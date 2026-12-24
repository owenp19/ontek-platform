const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');
const en = require('../../src/i18n/locales/en.json');
const icr = require('../../src/i18n/locales/icr.json');

const DICTIONARIES = { en, icr };
const ROUTES = [
    { path: '/', key: 'home' },
    { path: '/pages/servicios/', key: 'servicios' },
    { path: '/pages/portafolio/', key: 'portafolio' },
    { path: '/pages/nosotros/', key: 'nosotros' },
    { path: '/pages/contacto/', key: 'contacto' }
];

const REVIEW_SOURCE =
    'La traducción inicial al kriol está pendiente de revisión por un hablante nativo raizal. El español se usa como respaldo cuando falta una traducción.';

let PAGE_META;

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

async function openSettings(page) {
    await page.locator('[data-open-settings]').click();
    const dialog = page.locator('[data-settings-dialog]');
    await expect(dialog).toBeVisible();
    return dialog;
}

test.beforeEach(async ({ page }) => {
    await disableWebGl(page);
});

test.beforeAll(async () => {
    ({ PAGE_META } = await import('../../src/i18n/seo.js'));
});

test.describe('ONTEK - internacionalización (kriol, es-CO, en)', () => {
    test.describe.configure({ timeout: 120000 });

    test('la primera visita usa español (es-CO) por defecto y kriol queda como opción secundaria con aviso', async ({
        page
    }) => {
        await page.goto('/');

        const html = page.locator('html');
        await expect(html).toHaveAttribute('lang', 'es-CO');
        await expect(html).toHaveAttribute('data-locale', 'es-CO');
        await expect(page).toHaveTitle(PAGE_META.home.title);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute(
            'content',
            PAGE_META.home.description
        );
        await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'es_CO');

        expect(await page.evaluate(() => localStorage.getItem('ontek.locale'))).toBe('es-CO');

        const nav = page.locator('[data-header] .nav-link').first();
        await expect(nav).toHaveText('Inicio');
        await expect(page.locator('[data-open-settings]')).toHaveAttribute(
            'aria-label',
            'Configuración'
        );

        const dialog = await openSettings(page);
        await expect(dialog.getByRole('heading', { name: 'Configuración' })).toBeVisible();
        const select = dialog.locator('[data-settings-language]');
        await expect(select).toHaveValue('es-CO');
        expect(
            await select.locator('option').evaluateAll((options) => options.map((option) => option.value))
        ).toEqual(['es-CO', 'icr', 'en']);
        await expect(dialog.locator('[data-settings-label]')).toHaveText('Idioma');
        const review = dialog.locator('[data-settings-review]');
        await expect(review).toBeHidden();

        await select.selectOption('icr');
        await expect(html).toHaveAttribute('lang', 'icr');
        await expect(html).toHaveAttribute('data-locale', 'icr');
        await expect(page).toHaveTitle(icr[PAGE_META.home.title]);
        await expect(dialog.getByRole('heading', { name: icr['Configuración'] })).toBeVisible();
        await expect(dialog.locator('[data-settings-label]')).toHaveText(icr['Idioma']);
        await expect(review).toBeVisible();
        await expect(review).toHaveText(icr[REVIEW_SOURCE]);
        expect(await page.evaluate(() => localStorage.getItem('ontek.locale'))).toBe('icr');

        await select.selectOption('es-CO');
        await expect(html).toHaveAttribute('lang', 'es-CO');
        await expect(review).toBeHidden();
        expect(await page.evaluate(() => localStorage.getItem('ontek.locale'))).toBe('es-CO');
    });

    test('el cambio de idioma es inmediato, se guarda y sobrevive a la recarga', async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => {
            window.__ontekSameDocument = 'yes';
        });

        const dialog = await openSettings(page);
        const select = dialog.locator('[data-settings-language]');

        await select.selectOption('en');

        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page.locator('html')).toHaveAttribute('data-locale', 'en');
        await expect(page).toHaveTitle(en[PAGE_META.home.title]);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute(
            'content',
            en[PAGE_META.home.description]
        );
        await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
        await expect(page.locator('[data-header] .nav-link').first()).toHaveText(en['Inicio']);
        await expect(page.locator('[data-open-settings]')).toHaveAttribute(
            'aria-label',
            en['Configuración']
        );
        await expect(dialog.getByRole('heading', { name: en['Configuración'] })).toBeVisible();
        await expect(dialog.locator('[data-settings-label]')).toHaveText(en['Idioma']);
        await expect(dialog.locator('[data-settings-review]')).toBeHidden();
        expect(await page.evaluate(() => localStorage.getItem('ontek.locale'))).toBe('en');
        expect(await page.evaluate(() => window.__ontekSameDocument)).toBe('yes');

        await dialog.locator('[data-settings-close]').click();
        await expect(dialog).toBeHidden();

        await page.reload();
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page).toHaveTitle(en[PAGE_META.home.title]);
        await expect(page.locator('[data-header] .nav-link').first()).toHaveText(en['Inicio']);
        expect(await page.evaluate(() => localStorage.getItem('ontek.locale'))).toBe('en');

        const reloadedDialog = await openSettings(page);
        await reloadedDialog.locator('[data-settings-language]').selectOption('es-CO');
        await expect(page.locator('html')).toHaveAttribute('lang', 'es-CO');
        await expect(page).toHaveTitle(PAGE_META.home.title);
        await expect(page.locator('[data-header] .nav-link').first()).toHaveText('Inicio');
        await expect(reloadedDialog.locator('[data-settings-review]')).toBeHidden();
        expect(await page.evaluate(() => localStorage.getItem('ontek.locale'))).toBe('es-CO');
    });

    test('Servicios traduce catálogo, cuenta y diálogo sin alterar precios COP', async ({ page }) => {
        await page.goto('/pages/servicios/');

        const flyer = page.locator('[data-service-id="flyer"]');
        const priceValue = flyer.locator('.price-value');
        const priceCurrency = flyer.locator('.price-currency');
        const priceBefore = await priceValue.textContent();
        expect(priceBefore).toContain('90.000');
        await expect(priceCurrency).toHaveText('COP');
        await expect(page.locator('html')).toHaveAttribute('lang', 'es-CO');
        await expect(flyer.locator('.catalog-card-title')).toHaveText('Flyer digital');
        await expect(flyer.locator('[data-service-details]')).toHaveText('Ver detalles');
        await expect(page.locator('#services-count')).toHaveText(
            'Mostrando todos los servicios (11 servicios)'
        );

        const dialog = await openSettings(page);
        await dialog.locator('[data-settings-language]').selectOption('icr');
        await dialog.locator('[data-settings-close]').click();
        await expect(dialog).toBeHidden();

        await expect(page.locator('html')).toHaveAttribute('lang', 'icr');
        await expect(flyer.locator('.catalog-card-title')).toHaveText(icr['Flyer digital']);
        await expect(flyer.locator('[data-service-details]')).toHaveText(icr['Ver detalles']);
        await expect(flyer.locator('a.btn-primary')).toHaveText(icr['Solicitar cotización']);
        await expect(page.locator('#services-count')).toHaveText(
            `${icr['Mostrando todos los servicios']} (11 ${icr['servicios']})`
        );
        await expect(priceValue).toHaveText(priceBefore);
        await expect(priceCurrency).toHaveText('COP');

        const dialogEn = await openSettings(page);
        await dialogEn.locator('[data-settings-language]').selectOption('en');
        await dialogEn.locator('[data-settings-close]').click();
        await expect(dialogEn).toBeHidden();

        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(flyer.locator('.catalog-card-title')).toHaveText(en['Flyer digital']);
        await expect(flyer.locator('[data-service-details]')).toHaveText(en['Ver detalles']);
        await expect(flyer.locator('a.btn-primary')).toHaveText(en['Solicitar cotización']);
        await expect(page.locator('#services-count')).toHaveText(
            `${en['Mostrando todos los servicios']} (11 ${en['servicios']})`
        );
        await expect(priceValue).toHaveText(priceBefore);
        await expect(priceCurrency).toHaveText('COP');

        await flyer.locator('[data-service-details]').click();
        const serviceDialog = page.locator('#service-dialog');
        await expect(serviceDialog).toBeVisible();
        await expect(serviceDialog.locator('#service-dialog-title')).toHaveText(en['Flyer digital']);
        await expect(serviceDialog.locator('#service-dialog-meta')).toHaveText(
            en['El precio corresponde al alcance base. Las ampliaciones se cotizan por separado.']
        );
        await expect(serviceDialog.locator('#service-dialog-price')).toContainText('90.000');
        await expect(serviceDialog.locator('#service-dialog-price')).toContainText('COP');
        await serviceDialog.locator('[data-dialog-close]').first().click();
        await expect(serviceDialog).toBeHidden();

        const reopenedDialog = await openSettings(page);
        await reopenedDialog.locator('[data-settings-language]').selectOption('es-CO');
        await expect(page.locator('html')).toHaveAttribute('lang', 'es-CO');
        await expect(flyer.locator('.catalog-card-title')).toHaveText('Flyer digital');
        await expect(page.locator('#services-count')).toHaveText(
            'Mostrando todos los servicios (11 servicios)'
        );
        await expect(priceValue).toHaveText(priceBefore);
        await expect(priceCurrency).toHaveText('COP');
    });

    test('las cinco páginas actualizan lang, título, descripción y navegación en kriol e inglés', async ({
        page
    }) => {
        await page.goto('/');
        await page.evaluate(() => localStorage.setItem('ontek.locale', 'icr'));
        for (const route of ROUTES) {
            await page.goto(route.path);
            const locale = 'icr';
            const dictionary = DICTIONARIES[locale];
            await expect(page.locator('html')).toHaveAttribute('lang', locale);
            await expect(page).toHaveTitle(dictionary[PAGE_META[route.key].title]);
            await expect(page.locator('meta[name="description"]')).toHaveAttribute(
                'content',
                dictionary[PAGE_META[route.key].description]
            );
            await expect(page.locator('[data-header] .nav-link').first()).toHaveText(
                dictionary['Inicio']
            );
            await expect(page.locator('[data-open-settings]')).toHaveAttribute(
                'aria-label',
                dictionary['Configuración']
            );
        }

        await page.evaluate(() => localStorage.setItem('ontek.locale', 'en'));
        for (const route of ROUTES) {
            await page.goto(route.path);
            const locale = 'en';
            const dictionary = DICTIONARIES[locale];
            await expect(page.locator('html')).toHaveAttribute('lang', locale);
            await expect(page).toHaveTitle(dictionary[PAGE_META[route.key].title]);
            await expect(page.locator('meta[name="description"]')).toHaveAttribute(
                'content',
                dictionary[PAGE_META[route.key].description]
            );
            await expect(page.locator('[data-header] .nav-link').first()).toHaveText(
                dictionary['Inicio']
            );
            await expect(page.locator('[data-open-settings]')).toHaveAttribute(
                'aria-label',
                dictionary['Configuración']
            );
        }
    });

    test('el diálogo de Configuración es accesible y no desborda en móvil', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 720 });
        await page.goto('/');

        await expect(page.locator('[data-open-settings]')).toBeVisible();
        await expect(page.locator('[data-mobile-tabbar]')).toBeVisible();
        await expect(page.locator('[data-nav-toggle]')).toBeHidden();
        expect(
            await page.evaluate(
                () => document.documentElement.scrollWidth <= window.innerWidth + 1
            )
        ).toBe(true);

        const dialog = await openSettings(page);
        const box = await dialog.boundingBox();
        expect(box).not.toBeNull();
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(376);

        const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze();
        expect(results.violations).toEqual([]);
    });

    test('los diccionarios en e icr están completos, conservan marcadores y cifras', () => {
        const enKeys = Object.keys(en).sort();
        const icrKeys = Object.keys(icr).sort();
        expect(enKeys).toEqual(icrKeys);
        expect(enKeys.length).toBeGreaterThan(700);

        const placeholderPattern = /\{(\w+)\}/g;
        const numberPattern = /\d+(?:[.,]\d+)*%?/g;

        for (const key of enKeys) {
            const sourcePlaceholders = [...key.matchAll(placeholderPattern)]
                .map((match) => match[1])
                .sort();
            const sourceNumbers = [...key.matchAll(numberPattern)].map((match) => match[0]).sort();

            for (const [locale, dictionary] of Object.entries(DICTIONARIES)) {
                const value = dictionary[key];
                expect(typeof value, `${locale}: ${key}`).toBe('string');
                expect(value.trim(), `${locale}: ${key}`).not.toBe('');

                const placeholders = [...value.matchAll(placeholderPattern)]
                    .map((match) => match[1])
                    .sort();
                expect(placeholders, `${locale} placeholders: ${key}`).toEqual(sourcePlaceholders);

                const numbers = [...value.matchAll(numberPattern)]
                    .map((match) => match[0])
                    .sort();
                expect(numbers, `${locale} numbers: ${key}`).toEqual(sourceNumbers);
            }
        }

        expect(en['Inicio']).not.toBe('Inicio');
        expect(en['Solicitar cotización']).not.toBe('Solicitar cotización');
    });
});
