---
name: ontek-accessibility
description: Usar al crear o revisar UI, formularios, navegación, contenido y componentes para cumplir WCAG 2.2 AA: teclado, semántica, contraste, foco, etiquetas, errores y soporte de lector de pantalla.
---

# ONTEK Accessibility

## Cuándo activar
- Diseño/implementación de UI, formularios, menús, modales, contenido.
- Auditoría de accesibilidad o QA.

## Instrucciones operativas
- Objetivo: WCAG 2.2 nivel AA.
- Verificar: navegación por teclado, foco visible, orden lógico, semántica HTML, etiquetas/nombres accesibles, contraste, texto alternativo, mensajes de error/estado, formularios accesibles, soporte lector de pantalla.
- No depender solo de color para comunicar estado.

## Procedimiento
1. Revisar estructura semántica (landmarks, headings).
2. Probar teclado completo (Tab/Shift+Tab/Enter/Space/Esc).
3. Verificar labels, ria-* solo cuando sea necesario, errores asociados.
4. Comprobar contraste y tamaños/tap targets.
5. Validar con herramientas (Lighthouse/axe/Playwright) cuando existan.

## Buenas prácticas
- HTML nativo primero; ARIA mínima y correcta.
- prefers-reduced-motion; textos claros; estados perceptibles.

## Restricciones
- No eliminar foco visible.
- No usar ARIA para arreglar mala semántica si HTML nativo basta.

## Criterios de aceptación
- Flujos clave operables por teclado y comprensibles por lector.
- Contraste y etiquetas cumplen AA.

## Referencias técnicas oficiales
- OpenCode Skills: https://opencode.ai/docs/skills/
- MDN: https://developer.mozilla.org/ | WHATWG: https://html.spec.whatwg.org/ | W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/ | WAI-ARIA: https://www.w3.org/WAI/standards-guidelines/aria/
- OWASP: https://owasp.org/www-project-top-ten/ | ASVS: https://owasp.org/www-project-application-security-verification-standard/ | Cheat Sheets: https://cheatsheetseries.owasp.org/
- PHP: https://www.php.net/manual/en/ | Composer: https://getcomposer.org/doc/
- MySQL 8.4: https://dev.mysql.com/doc/refman/8.4/en/
- Node.js: https://nodejs.org/en/docs | pnpm: https://pnpm.io/ | Playwright: https://playwright.dev/docs/intro | Lighthouse: https://developer.chrome.com/docs/lighthouse
- Google Search Central: https://developers.google.com/search/docs | Schema.org: https://schema.org/ | Bing Webmaster: https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a
- web.dev (CWV): https://web.dev/articles/vitals
- Hostinger: https://support.hostinger.com/
- SIC Colombia: https://www.sic.gov.co/ | Ley 1581/2012: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981 | Decreto 1074/2015: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=76608

**Fecha de última verificación de la documentación:** 2026-12-04 (revalidar versión/vigencia en fuente oficial antes de decisiones críticas).
