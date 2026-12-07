---
name: ontek-senior-engineering
description: Usar al escribir, revisar o refactorizar código en ONTEK para asegurar calidad senior: legibilidad, modularidad, nombres claros, manejo de errores, validaciones y ausencia de duplicación/sobreingeniería.
---

# ONTEK Senior Engineering

## Cuándo activar
- Al implementar o modificar código (frontend, backend, SQL, scripts).
- En code review o refactorización.

## Instrucciones operativas
- Código idiomático y natural, como ingeniero senior. Prioridad: calidad real.
- Nombres descriptivos; funciones pequeñas y coherentes; responsabilidad única cuando aporte valor.
- Validaciones y tipos cuando correspondan; manejo correcto de errores.
- Comentarios solo para decisiones no evidentes. Sin código duplicado ni abstracciones innecesarias.
- No ocultar uso de IA ni simular autoría humana.

## Procedimiento
1. Entender requisito y restricciones (memoria/AGENTS).
2. Diseñar cambio mínimo y claro.
3. Implementar con convenciones del stack ONTEK.
4. Revisar bordes/errores/seguridad.
5. Validar lo afectado y documentar evidencia.

## Buenas prácticas
- DRY con criterio; KISS/YAGNI.
- Errores explícitos, mensajes útiles, sin filtrar secretos.
- Consistencia con código existente.

## Restricciones
- No sobreingeniería ni patrones innecesarios.
- No cambios ajenos al alcance.
- No romper compatibilidad sin indicar migración.

## Criterios de aceptación
- Código legible, probado, seguro y mantenible.
- Sin duplicación obvia ni dead code introducido.

## Referencias técnicas oficiales
- OpenCode Skills: https://opencode.ai/docs/skills/
- MDN: https://developer.mozilla.org/ | WHATWG HTML: https://html.spec.whatwg.org/ | W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- OWASP: https://owasp.org/www-project-top-ten/ | ASVS: https://owasp.org/www-project-application-security-verification-standard/ | Cheat Sheets: https://cheatsheetseries.owasp.org/
- PHP: https://www.php.net/manual/en/ | Composer: https://getcomposer.org/doc/
- MySQL 8.4: https://dev.mysql.com/doc/refman/8.4/en/
- Node.js: https://nodejs.org/en/docs | pnpm: https://pnpm.io/
- Google Search Central/Essentials: https://developers.google.com/search/docs | Schema.org: https://schema.org/
- Bing Webmaster Guidelines: https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a
- Hostinger: https://support.hostinger.com/
- SIC Colombia: https://www.sic.gov.co/ | Ley 1581/2012: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981 | Decreto 1074/2015: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=76608

**Fecha de última verificación de la documentación:** 2026-12-04 (revalidar versión/vigencia en fuente oficial antes de decisiones críticas).
