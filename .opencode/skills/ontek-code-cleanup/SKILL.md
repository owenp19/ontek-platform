---
name: ontek-code-cleanup
description: Usar para detectar y remover de forma segura código muerto, duplicado, obsoleto, imports/dependencias/CSS/archivos sin uso; activar en mantenimiento, refactor o antes de releases.
---

# ONTEK Code Cleanup

## Cuándo activar
- Mantenimiento, refactor, reducción de deuda técnica.
- Cuando se detecte código duplicado/no usado.

## Instrucciones operativas
- Detectar: funciones/componentes sin uso, imports/deps innecesarias, archivos duplicados, CSS no utilizado, código comentado/temporal, configs obsoletas, recursos sin referencias.
- Antes de eliminar comprobar: referencias, rutas/dependencias dinámicas, imports/exports, configuración, pruebas, estado Git, uso externo.
- Presentar hallazgos y justificar cada eliminación cuando exista riesgo.
- Ejecutar pruebas después de cada limpieza.

## Procedimiento
1. Definir alcance de limpieza.
2. Buscar referencias (texto/símbolos/rutas).
3. Clasificar: seguro eliminar / requiere confirmación / no tocar.
4. Eliminar solo lo seguro; solicitar autorización para lo riesgoso.
5. Ejecutar pruebas/lint afectado y registrar resultado.

## Buenas prácticas
- Cambios pequeños y atómicos.
- Preferir evidencia (búsquedas, tests) sobre suposición.

## Restricciones
- No eliminar migraciones, datos, archivos de marca, activos originales, configuraciones ni funcionalidades desconocidas sin autorización.
- No borrar por "parecer" no usado si hay carga dinámica.

## Criterios de aceptación
- Cada eliminación está justificada/verificada.
- Build/tests afectados pasan.
- No se pierde funcionalidad ni activos requeridos.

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
