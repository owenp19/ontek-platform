---
name: ontek-php-backend
description: Usar para backend PHP moderno en ONTEK: endpoints, formularios, validación servidor, sesiones, seguridad, Composer/PSR-4, manejo de errores y respuestas HTTP correctas.
---

# ONTEK PHP Backend

## Cuándo activar
- Desarrollo backend PHP, endpoints/API REST, procesamiento de formularios.

## Instrucciones operativas
- PHP moderno y seguro; separación de responsabilidades.
- Composer + autoload PSR-4; configuración por variables de entorno.
- Validar en servidor; manejar excepciones; respuestas HTTP correctas (códigos/JSON).
- Sesiones seguras; logs de errores sin datos sensibles.
- PDO con consultas preparadas para BD.

## Procedimiento
1. Definir contrato de entrada/salida y validaciones.
2. Implementar controlador/servicio pequeño y testeable.
3. Validar, ejecutar lógica, manejar errores.
4. Responder con código/estructura consistente.
5. Probar casos felices y fallidos.

## Buenas prácticas
- Tipado estricto cuando aporte; declare(strict_types=1).
- No exponer stack traces al cliente.
- CSRF en formularios; rate limiting en endpoints sensibles.

## Restricciones
- No SQL concatenado; no secretos en código.
- No confiar en validación cliente.
- No instalar dependencias sin auditoría.

## Criterios de aceptación
- Endpoint seguro, validado, con errores controlados y probado.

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
