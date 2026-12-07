---
name: ontek-devops-hostinger
description: Usar para preparar/desplegar ONTEK en Hostinger (shared/VPS) con seguridad: DNS, SSL, env vars, permisos, backups, logs, publicación y rollback; sin exponer credenciales.
---

# ONTEK DevOps Hostinger

## Cuándo activar
- Configuración de hosting, despliegue, SSL/DNS, backups, rollback.

## Instrucciones operativas
- Preparar despliegue seguro en Hostinger (compartido o VPS según necesidad real).
- Dominar: DNS, HTTPS/SSL, PHP config, env vars, permisos, backups, logs, publicación, rollback.
- No publicar credenciales ni archivos de desarrollo.

## Procedimiento
1. Verificar requisitos (PHP/MySQL/SSL/dominio).
2. Configurar entorno y secretos fuera de webroot.
3. Desplegar artefactos mínimos (sin dev files).
4. Verificar salud (HTTP, logs, formularios, permisos).
5. Definir backup y rollback antes de cambios mayores.

## Buenas prácticas
- Permisos mínimos; public/ como docroot.
- Backups antes de deploy/migración.

## Restricciones
- No subir .env, .git, 
ode_modules, endor innecesario, dumps sensibles.
- No ejecutar cambios en producción sin plan de reversa.

## Criterios de aceptación
- Deploy funcional, HTTPS activo, sin secretos expuestos, rollback posible.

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
