---
name: ontek-project-memory
description: Usar en toda tarea del proyecto ONTEK para leer/actualizar memoria persistente, contexto, decisiones, estado, handoff y próximos pasos; activar al inicio y cierre de sesiones o cuando haya una decisión/avance confirmado.
---

# ONTEK Project Memory

## Cuándo activar
- Al inicio de cualquier tarea del proyecto.
- Cuando se tome una decisión técnica/negocio confirmada.
- Al cerrar una sesión o entregar un avance.
- Cuando el usuario pida estado, historial o próximos pasos.

## Instrucciones operativas
- Leer primero (resumen): docs/PROJECT_CONTEXT.md, docs/SESSION_HANDOFF.md, docs/CURRENT_STATE.md.
- Consultar detalle solo si aplica: docs/DECISIONS.md, docs/CHANGELOG.md, docs/KNOWN_ISSUES.md, docs/ARCHITECTURE.md.
- Fuente canónica: docs/. .ontek/memory/ solo contiene apuntadores/estado breve (no duplicar contenido).
- Actualizar solo hechos confirmados por el usuario o evidenciados en el repo.

## Procedimiento de trabajo
1. Cargar contexto resumido (máx. los 3 archivos de inicio).
2. Identificar si la tarea genera decisión/cambio de estado.
3. Ejecutar la tarea.
4. Actualizar memoria mínima necesaria:
   - Decisión nueva -> docs/DECISIONS.md (ID, fecha, estado, motivo, impacto).
   - Avance/cambio -> docs/CHANGELOG.md y docs/CURRENT_STATE.md.
   - Cierre de sesión -> docs/SESSION_HANDOFF.md (hecho, pendiente, riesgos, siguiente paso).
   - Problema detectado -> docs/KNOWN_ISSUES.md.
5. No copiar bloques grandes; escribir resúmenes verificables.

## Buenas prácticas
- Registros fechados (YYYY-MM-DD), breves, trazables.
- Distinguir "confirmado" vs "pendiente de confirmación".
- Mantener IDs consecutivos (D-###, KI-###).

## Restricciones
- Nunca inventar decisiones, datos comerciales, métricas o estados.
- Nunca almacenar contraseñas, tokens, claves privadas, datos sensibles ni PII innecesaria.
- No borrar historial; corregir con nueva entrada.

## Criterios de aceptación
- Memoria refleja solo lo confirmado.
- Existe handoff claro para la siguiente sesión.
- Sin secretos ni duplicación innecesaria.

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
