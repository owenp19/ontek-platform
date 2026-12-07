---
name: ontek-web-performance
description: Usar para optimizar rendimiento web y Core Web Vitals (LCP, INP, CLS): imágenes, fuentes, JS/CSS, caché, carga y medición con Lighthouse.
---

# ONTEK Web Performance

## Cuándo activar
- Creación/optimización de páginas, auditoría de velocidad, antes de release.

## Instrucciones operativas
- Optimizar Core Web Vitals: LCP, INP, CLS.
- Trabajar: imágenes (dimensiones, formatos modernos, lazy), fuentes (display swap, subset), JS mínimo/defer, CSS crítico, caché/compresión, reducción de terceros.

## Procedimiento
1. Medir base (Lighthouse/PageSpeed/web vitals) cuando sea posible.
2. Identificar mayor cuello de botella.
3. Aplicar optimización con menor riesgo.
4. Re-medir y documentar resultado.

## Buenas prácticas
- Imágenes responsivas, width/height, loading="lazy" fuera de LCP.
- Evitar JS bloqueante; dividir por responsabilidad.
- Animaciones con 	ransform/opacity.

## Restricciones
- No optimizar a ciegas sin métrica o evidencia.
- No degradar accesibilidad/UX por rendimiento.

## Criterios de aceptación
- Mejora medible o justificada en LCP/INP/CLS y peso de recursos.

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
