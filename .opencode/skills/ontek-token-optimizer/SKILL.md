---
name: ontek-token-optimizer
description: Usar en toda tarea para minimizar consumo de tokens/contexto: leer solo memoria resumida y archivos afectados, evitar repeticiones, resumir handoffs y dividir trabajos grandes; sin sacrificar seguridad ni precisión.
---

# ONTEK Token Optimizer

## Cuándo activar
- Siempre, especialmente en tareas de código, auditoría o documentación.
- Cuando el contexto crezca o la tarea toque varios archivos.

## Instrucciones operativas
- Leer primero memoria resumida (docs/PROJECT_CONTEXT.md, docs/SESSION_HANDOFF.md, docs/CURRENT_STATE.md).
- No releer archivos sin cambios ni repetir explicaciones ya documentadas.
- Localizar con búsqueda puntual (g/glob) antes de abrir archivos.
- Leer solo secciones necesarias; no imprimir archivos extensos.
- No recorrer 
ode_modules, endor, dist, uild, .git, artefactos generados.
- Respuestas compactas; sin planes gigantes para tareas pequeñas.
- Dividir trabajos extensos en pasos verificables.
- Reutilizar resultados vigentes (tests/builds) cuando no cambió el código.

## Procedimiento
1. Definir objetivo, alcance y "no tocar".
2. Consultar memoria resumida.
3. Buscar símbolos/rutas exactas.
4. Leer fragmentos mínimos.
5. Cambiar lo mínimo.
6. Validar solo lo afectado.
7. Registrar resumen corto en memoria.

## Buenas prácticas
- Presupuestar contexto: máximo archivos necesarios.
- Preferir edit quirúrgico sobre reescritura completa.
- Evitar búsquedas web repetidas; citar fuente oficial ya conocida.
- En handoff: bullets cortos, hechos confirmados.

## Restricciones
- La reducción de tokens nunca compromete seguridad, precisión ni pruebas.
- No omitir lectura de un archivo si la decisión técnica depende de él.
- No saltar validación requerida por riesgo.

## Criterios de aceptación
- Se usó el mínimo contexto suficiente.
- No hubo lecturas masivas innecesarias.
- La solución es correcta y verificada.

## Referencias técnicas oficiales
- OpenCode Skills: https://opencode.ai/docs/skills/
- OpenCode Rules/AGENTS: https://opencode.ai/docs/rules/
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/
- MDN Web Docs: https://developer.mozilla.org/
- WHATWG HTML: https://html.spec.whatwg.org/
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- PHP Manual: https://www.php.net/manual/en/
- MySQL 8.4 Reference: https://dev.mysql.com/doc/refman/8.4/en/
- Composer: https://getcomposer.org/doc/
- Node.js: https://nodejs.org/en/docs
- pnpm: https://pnpm.io/
- Google Search Central: https://developers.google.com/search/docs
- Bing Webmaster Guidelines: https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a
- Schema.org: https://schema.org/
- Hostinger Help: https://support.hostinger.com/
- SIC Colombia (datos personales): https://www.sic.gov.co/
- Ley 1581 de 2012: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981
- Decreto 1074 de 2015 (compilatorio, sección datos personales): https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=76608

**Fecha de última verificación de la documentación:** 2026-12-04 (verificar vigencia/versión exacta en la fuente oficial antes de decisiones críticas).
