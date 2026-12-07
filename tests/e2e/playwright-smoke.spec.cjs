const { test, expect } = require('@playwright/test');

test('ONTEK - Verificacion de Playwright', async ({ page }) => {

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
                <p>Playwright funciona correctamente.</p>
            </main>
        </body>
        </html>
    `);

    await expect(page).toHaveTitle('ONTEK');

    await expect(
        page.getByRole('heading', { name: 'ONTEK' })
    ).toBeVisible();

    await expect(
        page.getByText('Playwright funciona correctamente.')
    ).toBeVisible();

});
