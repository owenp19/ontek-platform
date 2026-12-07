---
name: ontek-mysql-expert
description: Usar para consultas y operación MySQL 8.4 LTS: diseño SQL, joins, índices, transacciones, EXPLAIN, PDO/prepared statements y optimización segura.
---

# ONTEK MySQL Expert

## Cuándo activar
- Consultas SQL, optimización, índices, transacciones, migraciones de datos.

## Instrucciones operativas
- MySQL 8.4 LTS, motor InnoDB.
- Dominar SELECT/INSERT/UPDATE/DELETE/JOIN, índices, PK/FK, restricciones, transacciones, vistas, EXPLAIN.
- Desde PHP: PDO + prepared statements siempre. Nunca concatenar input en SQL.
- Usar parámetros tipados y manejo de errores.

## Procedimiento
1. Entender modelo y volumen/consulta.
2. Escribir SQL claro y correcto.
3. Verificar plan con EXPLAIN en consultas críticas.
4. Añadir índices según patrón de acceso (no por intuición).
5. Probar con datos de prueba; validar integridad.

## Buenas prácticas
- Transacciones para operaciones atómicas.
- Seleccionar columnas necesarias (evitar SELECT * en producción).
- Paginación y límites.

## Restricciones
- No ejecutar cambios destructivos en producción sin respaldo y autorización.
- No exponer errores SQL al usuario final.

## Criterios de aceptación
- Consulta correcta, segura, eficiente y verificada.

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
