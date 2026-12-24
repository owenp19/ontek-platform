const { test, expect } = require('@playwright/test');
const { useSpanishLocale } = require('./locale-fixture.cjs');
const { AxeBuilder } = require('@axe-core/playwright');

test.beforeEach(async ({ page }) => {
    await useSpanishLocale(page);
});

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
        const offers = schema.hasOfferCatalog.itemListElement.map((item) => item.itemOffered.name);
        expect(offers).toContain('Diseño web informativo');
        expect(offers).toContain('Desarrollo de software');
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

    test('muestra catálogo, paquetes, comparación, condiciones, beneficios, CTA final y footer', async ({
        page
    }) => {
        await page.goto('/pages/servicios/');

        await expect(page.locator('#servicios h2')).toBeVisible();
        await expect(page.locator('#paquetes h2')).toHaveText(
            'Soluciones completas para impulsar tu negocio'
        );
        await expect(page.locator('#comparacion h2')).toBeVisible();
        await expect(page.locator('#condiciones h2')).toBeVisible();

        await expect(page.locator('.catalog-card')).toHaveCount(11);
        await expect(page.locator('.catalog-filter')).toHaveCount(5);
        await expect(page.locator('.package-card')).toHaveCount(3);
        await expect(page.locator('#conditions-list li')).toHaveCount(8);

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
    });

    test('catálogo con precios, filtros por categoría, enlace a cotización y diálogo de detalles', async ({
        page
    }) => {
        await page.goto('/pages/servicios/');

        const flyer = page.locator('[data-service-id="flyer"]');
        await expect(flyer).toContainText('Flyer digital');
        await expect(flyer).toContainText('90.000');
        await expect(flyer.locator('a.btn-primary')).toHaveAttribute(
            'href',
            '/pages/contacto/?servicio=flyer#formulario-contacto'
        );

        const sitio = page.locator('[data-service-id="sitio-basico"]');
        await expect(sitio).toContainText('750.000');

        for (const [id, price] of [
            ['brochure', '185.000'],
            ['portafolio-servicios', '280.000'],
            ['portafolio-interactivo', '300.000'],
            ['menu-carta', '250.000'],
            ['pagina-adicional-pdf', '30.000']
        ]) {
            await expect(page.locator(`[data-service-id="${id}"]`)).toContainText(price);
        }

        await page.getByRole('button', { name: 'Diseño web', exact: true }).click();
        await expect(page.locator('[data-service-card]:visible')).toHaveCount(2);
        await expect(page.locator('[data-category="software"]')).toHaveCount(2);
        await expect(page.locator('[data-category="software"]').first()).toBeHidden();
        await expect(page.locator('#services-count')).toContainText('2 servicios');

        await page.getByRole('button', { name: 'Todos', exact: true }).click();
        await expect(page.locator('[data-service-card]:visible')).toHaveCount(11);

        await sitio.getByRole('button', { name: 'Ver detalles' }).click();

        const dialog = page.locator('#service-dialog');
        await expect(dialog).toBeVisible();
        await expect(dialog.locator('#service-dialog-title')).toHaveText(
            'Sitio web básico informativo'
        );
        await expect(dialog.locator('#service-dialog-price')).toContainText('750.000');
        await expect(dialog.locator('#service-dialog-scope li')).toHaveCount(5);
        await expect(dialog.locator('#service-dialog-quote')).toHaveAttribute(
            'href',
            '/pages/contacto/?servicio=sitio-basico#formulario-contacto'
        );

        await dialog.getByRole('button', { name: 'Cerrar', exact: true }).click();
        await expect(dialog).not.toBeVisible();
    });

    test('paquetes con ahorro y descuento calculados, personalización y servicios retirados fuera del catálogo', async ({
        page
    }) => {
        await page.goto('/pages/servicios/');

        const start = page.locator('[data-package-card="start"]');
        await expect(start).toContainText('ONTEK START');
        await expect(start).toContainText('355.000');
        await expect(start).toContainText('319.000');
        await expect(start).toContainText('36.000');
        await expect(start).toContainText('(10%)');
        await expect(start).toContainText('Brochure digital PDF');

        const growth = page.locator('[data-package-card="growth"]');
        await expect(growth).toContainText('ONTEK GROWTH');
        await expect(growth).toContainText('Recomendado');
        await expect(growth).toContainText('620.000');
        await expect(growth).toContainText('559.000');
        await expect(growth).toContainText('61.000');
        await expect(growth).toContainText('(10%)');
        await expect(growth).toContainText('Portafolio PDF con enlaces interactivos');
        await expect(growth).toContainText('Página adicional estándar');
        await expect(growth.getByRole('link', { name: 'Elegir paquete' })).toHaveAttribute(
            'href',
            '/pages/contacto/?paquete=growth#formulario-contacto'
        );
        await expect(growth.getByRole('link', { name: 'Personalizar paquete' })).toHaveAttribute(
            'href',
            '/pages/contacto/?paquete=growth&personalizar=1#formulario-contacto'
        );

        const business = page.locator('[data-package-card="business"]');
        await expect(business).toContainText('1.310.000');
        await expect(business).toContainText('1.179.000');
        await expect(business).toContainText('131.000');
        await expect(business).toContainText('(10%)');
        await expect(business).toContainText('Sitio web básico informativo');
        await expect(business).toContainText('Flyer digital');
        await expect(business).toContainText('×2');
        await expect(page.locator('.compare-table')).toContainText('Brochure digital PDF');
        await expect(page.locator('.compare-table')).toContainText('Portafolio PDF con enlaces interactivos');
        await expect(page.locator('.compare-table')).toContainText('2 páginas');

        const bodyText = (await page.locator('main').innerText()).toLowerCase();
        for (const removed of [
            'afiche digital',
            'pendón o banner',
            'logotipo',
            'identidad corporativa completa',
            'catálogo de productos pdf',
            'landing page',
            'sitio web corporativo informativo',
            'rediseño de sitio web',
            'automatización básica',
            'sistema administrativo básico',
            'tienda virtual',
            'tiendas virtuales',
            'comercio electrónico',
            'chatbot',
            'catálogo web interactivo',
            'plataformas web empresariales',
            'paquetes de contenido para redes sociales'
        ]) {
            expect(bodyText).not.toContain(removed);
        }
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

    test('respeta prefers-reduced-motion en 3D, animaciones y scroll reveal', async ({ page }) => {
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
        const animationName = await page
            .locator('.catalog-card')
            .first()
            .evaluate((element) => getComputedStyle(element).animationName);
        expect(animationName).toBe('none');
    });

    test('conserva el SVG tecnológico si WebGL no está disponible', async ({ page }) => {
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
                        '.catalog-grid',
                        '.packages-grid',
                        '.conditions-grid',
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
                expect(mobileColumns).toEqual([1, 1, 1, 1, 1, 1]);
            }
        }

        await page.setViewportSize({ width: 375, height: 812 });
        const tabbar = page.locator('[data-mobile-tabbar]');
        await expect(tabbar).toBeVisible();
        await expect(page.locator('[data-nav-toggle]')).toBeHidden();
        await expect(tabbar.getByRole('link', { name: 'Servicios' })).toHaveAttribute(
            'aria-current',
            'page'
        );
        await expect(page.locator('[data-header] [data-mobile-section]')).toHaveText('Servicios');
    });

    test('no hay errores de consola y pasa accesibilidad axe sin violaciones', async ({ page }) => {
        test.setTimeout(120000);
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
            '#servicios',
            '#paquetes',
            '#comparacion',
            '#condiciones',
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
