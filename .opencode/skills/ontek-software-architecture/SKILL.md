---
name: ontek-software-architecture
description: Usar al diseñar o evaluar estructura de módulos, capas, APIs, datos o integraciones en ONTEK; aplica separación de responsabilidades, SOLID pragmático y simplicidad escalable.
---

# ONTEK Software Architecture

## Cuándo activar
- Diseño de nuevas funcionalidades, módulos, API o esquema de datos.
- Cuando haya acoplamiento, complejidad o dudas estructurales.

## Instrucciones operativas
- Arquitectura simple, segura y escalable. Evitar sobreingeniería.
- Aplicar separación de responsabilidades, cohesión, bajo acoplamiento, modularidad.
- SOLID solo cuando aporte valor real.
- Respetar stack ONTEK (nativo/ligero) y decisiones en docs/DECISIONS.md.

## Procedimiento
1. Revisar contexto y decisiones existentes.
2. Definir límites de responsabilidad y contratos (entrada/salida/errores).
3. Elegir solución más simple que cumpla requisitos no funcionales.
4. Documentar decisión (ADR/DECISIONS) si es significativa.
5. Validar impacto en seguridad, rendimiento y mantenimiento.

## Buenas prácticas
- Dependencias hacia abstracciones estables; composición sobre herencia innecesaria.
- Config por entorno; secretos fuera del código.
- Diseño testeable y observable (logs/errores).

## Restricciones
- No introducir frameworks/tecnologías no aprobadas.
- No crear capas vacías ni "arquitectura de astronauta".

## Criterios de aceptación
- Estructura clara, justificada, alineada al stack y fácil de evolucionar.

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
