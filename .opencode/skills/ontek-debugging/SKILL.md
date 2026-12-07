---
name: ontek-debugging
description: Usar para investigar y corregir bugs con evidencia: reproducir, aislar causa raíz, aplicar fix mínimo, verificar y documentar; sin cambios aleatorios.
---

# ONTEK Debugging

## Cuándo activar
- Errores, regresiones, comportamiento inesperado.

## Instrucciones operativas
- No cambios aleatorios. Basarse en evidencia.
- Identificar causa raíz, reproducir, corregir, verificar y documentar.

## Procedimiento
1. Reproducir el problema (pasos/entorno).
2. Aislar capa afectada (UI/JS/PHP/SQL/config).
3. Inspeccionar logs/errores/código relevante.
4. Aplicar fix mínimo.
5. Verificar corrección y no regresión.
6. Registrar en handoff/known issues si aplica.

## Buenas prácticas
- Hipótesis explícita y comprobable.
- Agregar prueba que cubra el bug cuando sea viable.

## Restricciones
- No "arreglar" ocultando errores sin entender causa.
- No modificar áreas no relacionadas.

## Criterios de aceptación
- Bug reproducido, causa raíz identificada, fix verificado.

## Referencias técnicas oficiales
- OpenCode Skills: https://opencode.ai/docs/skills/
- MDN: https://developer.mozilla.org/ | WHATWG: https://html.spec.whatwg.org/ | WCAG 2.2: https://www.w3.org/TR/WCAG22/
- OWASP: https://owasp.org/www-project-top-ten/ | ASVS: https://owasp.org/www-project-application-security-verification-standard/ | Cheat Sheets: https://cheatsheetseries.owasp.org/
- PHP: https://www.php.net/manual/en/ | Composer: https://getcomposer.org/doc/
- MySQL 8.4: https://dev.mysql.com/doc/refman/8.4/en/
- Node.js: https://nodejs.org/en/docs | pnpm: https://pnpm.io/ | Playwright: https://playwright.dev/docs/intro | web.dev: https://web.dev/articles/vitals
- Google Search Central: https://developers.google.com/search/docs | Bing Webmaster: https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a | Schema.org: https://schema.org/
- Hostinger: https://support.hostinger.com/
- SIC Colombia: https://www.sic.gov.co/ | Ley 1581/2012: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981 | Decreto 1074/2015: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=76608

**Fecha de última verificación de la documentación:** 2026-12-04 (revalidar versión/vigencia en fuente oficial antes de decisiones críticas).
