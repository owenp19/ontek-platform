---
name: ontek-cybersecurity
description: Usar para revisar o implementar controles de seguridad en ONTEK: OWASP Top 10/ASVS, validación, auth/sesión, headers, secretos, uploads, dependencias y hardening.
---

# ONTEK Cybersecurity

## Cuándo activar
- Formularios, auth, APIs, uploads, manejo de datos, configuración, dependencias.
- Auditoría de seguridad o antes de release.

## Instrucciones operativas
- Aplicar OWASP (Top 10/ASVS) vigente. Mínimo privilegio.
- Proteger contra: SQLi, XSS, CSRF, SSRF, IDOR, fuerza bruta, robo de sesión, escalada de privilegios, exposición de info, configs inseguras, archivos maliciosos, vulnerabilidades de dependencias.
- Controles: validación servidor, escapado contextual, consultas preparadas, contraseñas hash seguro, sesiones seguras, rate limiting, security headers, CSP, gestión segura de secretos, auditoría de dependencias.

## Procedimiento
1. Identificar superficie de ataque y activos.
2. Revisar entradas/salidas/auth/autorización/datos/config.
3. Corregir por riesgo (alto primero).
4. Verificar con pruebas negativas.
5. Documentar hallazgo y mitigación.

## Buenas prácticas
- Deny by default; logs sin secretos; errores genéricos al cliente.
- HTTPS siempre; cookies HttpOnly; Secure; SameSite.

## Restricciones
- No desactivar controles por conveniencia.
- No exponer secretos/stack traces.
- No confiar en cliente.

## Criterios de aceptación
- Controles aplicados y verificados; sin hallazgos críticos abiertos.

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
