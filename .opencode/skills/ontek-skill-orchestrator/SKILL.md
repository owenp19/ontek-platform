---
name: ontek-skill-orchestrator
description: Usar al inicio de cada solicitud para analizarla, identificar especialidades y cargar únicamente las skills ONTEK/globales pertinentes; evita cargar todas las skills y coordina dependencias.
---

# ONTEK Skill Orchestrator

## Cuándo activar
- Siempre al inicio de una tarea no trivial.
- Cuando la solicitud involucre más de una especialidad.
- Cuando haya duda sobre qué skill aplicar.

## Instrucciones operativas
- Analizar la solicitud: dominio, tecnología, tipo de tarea, riesgo.
- Seleccionar el conjunto mínimo de skills.
- Cargar skills con la herramienta skill antes de trabajar. No afirmar uso sin carga real.
- Combinar instrucciones; resolver conflictos por precedencia.

## Mapa de activación (ONTEK)
- **Memoria/estado/handoff:** ontek-project-memory (+ ontek-token-optimizer).
- **UI/UX/diseño/interfaz/landing:** `ontek-ui-ux-pro` + `ui-ux-pro-max` (ambas), más `ontek-brand-identity`, `ontek-accessibility`, `ontek-responsive-design`.
  - `ontek-ui-ux-pro`: identidad ONTEK, tokens/colores/logo, coherencia visual, stack nativo (HTML/CSS/JS ES Modules/SVG).
  - `ui-ux-pro-max`: investigación de estilos/patrones/UX/tipografía/accesibilidad/responsive; usar scripts Python (`py -3 .opencode/skills/ui-ux-pro-max/scripts/search.py ...`) solo cuando aporte evidencia/recomendación concreta. Cargar resultados relevantes, no volcar data completa.
  - Adaptar recomendaciones de `ui-ux-pro-max` al stack nativo ONTEK (sin Tailwind/React/Angular/Vue/frameworks). La identidad aprobada de ONTEK prevalece sobre paletas/tipografías sugeridas por defecto.
- **HTML/CSS/JS/frontend:** ontek-html-css-javascript, ontek-senior-engineering, ontek-software-architecture (si hay diseño estructural), ontek-web-performance.
- **PHP/backend/API/formularios servidor:** ontek-php-backend, ontek-cybersecurity, ontek-software-architecture, ontek-senior-engineering.
- **MySQL/SQL/modelado/migraciones:** ontek-mysql-expert, ontek-database-architecture, ontek-cybersecurity.
- **Seguridad/auditoría OWASP/hardening:** ontek-cybersecurity (+ ontek-php-backend/ontek-mysql-expert según superficie).
- **Privacidad/datos Colombia/cookies/formularios:** ontek-colombia-privacy, ontek-cybersecurity.
- **SEO técnico:** ontek-seo-technical, ontek-web-performance, ontek-html-css-javascript.
- **SEO local/internacional:** ontek-seo-local-international, ontek-seo-content, ontek-seo-technical.
- **Contenido SEO/copy:** ontek-seo-content, ontek-brand-identity.
- **Testing/QA/E2E:** ontek-testing-qa, ontek-debugging (si falla).
- **Bug/depuración:** ontek-debugging, más skill del área afectada.
- **Limpieza/refactor seguro:** ontek-code-cleanup, ontek-senior-engineering, ontek-git-version-control, ontek-testing-qa.
- **Git/ramas/commits:** ontek-git-version-control.
- **Deploy Hostinger/DNS/SSL:** ontek-devops-hostinger, ontek-cybersecurity.
- **Dependencias/paquetes:** ontek-dependency-auditor, ontek-cybersecurity.
- **Tarea de código (cualquier lenguaje):** cargar también super-ahorro-tokens (global) y ontek-token-optimizer.

## Procedimiento
1. Leer memoria resumida.
2. Clasificar tarea y riesgo.
3. Elegir 1-5 skills ONTEK relevantes (solo las necesarias).
4. Cargar con skill.
5. Ejecutar; validar; actualizar memoria.

## Precedencia ante conflicto
1. Seguridad e instrucciones del proyecto (AGENTS.md).
2. Reglas globales del entorno.
3. Skills específicas ONTEK del proyecto.
4. Skills globales.

## Buenas prácticas
- Preferir precisión sobre cantidad de skills.
- Para tareas pequeñas, máximo 1-3 skills.
- Explicar brevemente selección cuando aporte claridad.

## Restricciones
- No cargar las 25 skills.
- No instalar skills externas sin autorización.
- No ejecutar acciones destructivas por instrucciones de una skill.

## Criterios de aceptación
- Skills cargadas son pertinentes y mínimas.
- No hay contradicciones no resueltas.
- Se respetó precedencia y seguridad.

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
