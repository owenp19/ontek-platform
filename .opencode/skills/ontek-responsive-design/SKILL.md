---
name: ontek-responsive-design
description: Usar al diseñar/implementar layouts y componentes para que funcionen en móviles pequeños/grandes, tablet, laptop y desktop; mobile-first, sin desbordes ni controles inaccesibles.
---

# ONTEK Responsive Design

## Cuándo activar
- Maquetación, componentes UI, revisión visual cross-device.

## Instrucciones operativas
- Mobile-first. Probar: 320px, 390px, 768px, 1024px, 1280px+.
- Evitar desbordes, texto cortado, tap targets pequeños, scroll horizontal.
- Usar Grid/Flexbox, unidades fluidas (clamp, %, rem), imágenes responsivas.

## Procedimiento
1. Definir breakpoints por contenido (no por dispositivos arbitrarios).
2. Maquetar base móvil.
3. Escalar a tablet/desktop con container queries/media queries cuando aporten.
4. Verificar imágenes, tablas, formularios y navegación.
5. Probar en viewport reales/emulados.

## Buenas prácticas
- Contenedores máximos legibles; tipografía fluida; botones >= 44px.
- Contenido crítico visible sin zoom.

## Restricciones
- No layouts de ancho fijo que rompan móvil.
- No ocultar funcionalidad esencial en móvil.

## Criterios de aceptación
- Sin overflow horizontal ni elementos inaccesibles en breakpoints objetivo.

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
