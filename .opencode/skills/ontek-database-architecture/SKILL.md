---
name: ontek-database-architecture
description: Usar para modelado de datos, ERD, normalización, relaciones, migraciones versionadas, integridad y estrategias de backup/restore en MySQL.
---

# ONTEK Database Architecture

## Cuándo activar
- Diseño de esquema, nuevas tablas/relaciones, migraciones, revisión de integridad.

## Instrucciones operativas
- Diseñar modelo normalizado (pragmático), con relaciones e integridad referencial.
- Definir PK/FK, constraints, índices, tipos adecuados, timestamps cuando aplique.
- Migraciones versionadas, reversibles cuando sea posible.
- Planificar backups y restauración.

## Procedimiento
1. Levantar entidades y relaciones (ERD textual/visual).
2. Definir esquema y constraints.
3. Crear migración versionada.
4. Probar migración up/down en entorno seguro.
5. Documentar cambios y riesgos.

## Buenas prácticas
- Nombres consistentes; snake_case; tablas en plural/singular consistente (definir convención).
- InnoDB, UTF8MB4.
- Índices por consultas reales.

## Restricciones
- No modificar producción sin respaldo y autorización.
- No borrar datos/columnas sin plan de migración y confirmación.

## Criterios de aceptación
- Esquema íntegro, migrable, documentado y recuperable.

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
