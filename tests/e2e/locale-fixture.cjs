/**
 * Los tests existentes describen la interfaz en español. La primera visita del
 * sitio usa es-CO por defecto; fijamos explícitamente es-CO en localStorage antes
 * de cargar cada página para aislar los tests de una preferencia previa. La
 * cobertura de kriol e inglés vive en i18n.spec.cjs.
 */
async function useSpanishLocale(page) {
    await page.addInitScript(() => {
        try {
            window.localStorage.setItem('ontek.locale', 'es-CO');
        } catch {
            // Si el origen aún no permite almacenamiento, el test fallará de forma visible.
        }
    });
}

module.exports = { useSpanishLocale };
