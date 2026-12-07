const { test, expect } = require('@playwright/test');

test('ONTEK - Playwright funciona correctamente', async ({ page }) => {

    await page.setContent(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>ONTEK</title>
        </head>
        <body>
            <main>
                <h1>ONTEK</h1>
                <p>Entorno de pruebas funcionando correctamente.</p>
            </main>
        </body>
        </html>
    `);

    await expect(page).toHaveTitle('ONTEK');

    await expect(
        page.getByRole('heading', { name: 'ONTEK' })
    ).toBeVisible();

    await expect(
        page.getByText('Entorno de pruebas funcionando correctamente.')
    ).toBeVisible();

});
