---
name: ontek-git-version-control
description: Usar al gestionar ramas, commits, revisión de cambios, tags, recuperación o higiene del repo ONTEK; evita sobrescribir trabajo ajeno y protege archivos sensibles.
---

# ONTEK Git Version Control

## Cuándo activar
- Al crear ramas/commits/tags o preparar entregas.
- Al revisar diferencias, historial o recuperar cambios.

## Instrucciones operativas
- Ramas claras (eat/, ix/, docs/, chore/).
- Commits descriptivos, atómicos, en imperativo.
- Revisar git status y git diff antes de commit.
- Proteger archivos sensibles: .env, credenciales, llaves, dumps.
- Nunca sobrescribir cambios del usuario sin autorización.

## Procedimiento
1. Inspeccionar estado actual y cambios no propios.
2. Agrupar cambios por intención.
3. Confirmar que no hay secretos/artefactos.
4. Commit con mensaje claro; tag de versión cuando corresponda.
5. Para recuperación: preferir opciones no destructivas (eflog, estore, evert) y pedir autorización para destructivas.

## Buenas prácticas
- .gitignore para 
ode_modules/, endor/, .env, dist/, uild/.
- No reescribir historial público sin autorización.

## Restricciones
- Prohibido push --force, reset duro o borrado sin autorización explícita.
- No incluir secretos ni datos personales en commits.

## Criterios de aceptación
- Historial limpio y trazable.
- Sin secretos versionados.
- Cambios del usuario preservados.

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
