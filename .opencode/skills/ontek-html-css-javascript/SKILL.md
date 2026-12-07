---
name: ontek-html-css-javascript
description: Usar para desarrollo frontend nativo ONTEK: HTML semántico/SEO, CSS modular con variables/Grid/Flexbox, JS ES Modules seguro, sin dependencias innecesarias.
---

# ONTEK HTML/CSS/JavaScript

## Cuándo activar
- Implementación frontend nativa, componentes UI, interacciones, validaciones cliente.

## Instrucciones operativas
- **HTML:** semántico, accesible, SEO básico, estructura correcta.
- **CSS:** variables, Grid/Flexbox, arquitectura modular, mobile-first, animaciones eficientes; container queries cuando aporten valor.
- **JS:** ES Modules, sync/await, Fetch API, manejo de eventos/errores, validaciones, seguridad DOM. Evitar dependencias innecesarias.
- Priorizar rendimiento y mantenibilidad.

## Procedimiento
1. Estructurar HTML semántico.
2. Definir tokens/estilos base y componentes.
3. Implementar JS modular (sin globals innecesarios).
4. Validar accesibilidad, responsive y casos de error.
5. Medir impacto en rendimiento.

## Buenas prácticas
- defer/módulos; delegación de eventos; evitar layout thrashing.
- Escapar/sanitizar al insertar en DOM (textContent/DOM APIs).
- Formularios: validación cliente + servidor (servidor manda).

## Restricciones
- No frameworks SPA ni jQuery/Bootstrap sin aprobación.
- No innerHTML con datos no confiables.

## Criterios de aceptación
- Código nativo limpio, accesible, responsive y sin dependencias injustificadas.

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
