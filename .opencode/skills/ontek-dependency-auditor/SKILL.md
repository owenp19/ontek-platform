---
name: ontek-dependency-auditor
description: Usar antes de agregar cualquier dependencia (Composer/pnpm/npm) para evaluar necesidad, origen, mantenimiento, licencia, vulnerabilidades, tamaño y riesgos de instalación.
---

# ONTEK Dependency Auditor

## Cuándo activar
- Antes de instalar/actualizar dependencias o herramientas.

## Instrucciones operativas
- Evaluar cada dependencia antes de incorporarla.
- Comprobar: procedencia oficial, mantenimiento, versiones, licencia, vulnerabilidades, dependencias transitivas, scripts de instalación, compatibilidad, tamaño/consumo.
- Preferir dependencias conocidas, mantenidas y necesarias; preferir nativo si basta.

## Procedimiento
1. Justificar necesidad y alternativa nativa.
2. Revisar repo/paquete oficial y salud del proyecto.
3. Revisar licencia y advisories.
4. Evaluar impacto (tamaño, runtime, scripts).
5. Recomendar: aprobar/rechazar/alternativa. Instalar solo con autorización.

## Buenas prácticas
- Fijar versiones; lockfile; mínimo alcance.
- Evitar paquetes con install scripts sospechosos.

## Restricciones
- No instalar paquetes desconocidos ni ejecutar scripts remotos sin revisión.
- No agregar deps por conveniencia si hay solución nativa simple.

## Criterios de aceptación
- Decisión documentada con riesgo/beneficio y evidencia.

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
