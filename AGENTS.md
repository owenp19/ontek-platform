# AGENTS.md — ONTEK (Manual central de comportamiento)

## Alcance
- **FASE 0 (completada):** ecosistema de inteligencia (skills, memoria y documentación de trabajo).
- **FASE 1 (completada):** estructura base de carpetas/archivos de arquitectura (sin código funcional).
- **Prohibido hasta autorización de fase correspondiente:** desarrollar la web/app, backend/BD funcional, instalar dependencias, o crear código de aplicación.

## Reglas obligatorias (aplicar siempre)
1. Consultar primero la memoria resumida: `docs/PROJECT_CONTEXT.md` y `docs/SESSION_HANDOFF.md` (estado actual: `docs/CURRENT_STATE.md`).
2. Identificar la especialidad requerida y activar solo las skills correspondientes (ver `.opencode/skills/ontek-skill-orchestrator/SKILL.md`).
3. No cargar todas las skills simultáneamente.
4. Usar el mínimo contexto suficiente (ver `ontek-token-optimizer`).
5. Respetar decisiones arquitectónicas: `docs/DECISIONS.md` y `docs/ARCHITECTURE.md`.
6. Ejecutar validaciones apropiadas antes de cerrar una tarea.
7. Actualizar memoria cuando exista una decisión o avance significativo (solo lo confirmado).
8. Antes de corregir/modificar/implementar/mejorar código, cargar `super-ahorro-tokens` (`skill("super-ahorro-tokens")`) y aplicar lectura quirúrgica. No aplica a consultas informativas.
9. Nunca afirmar uso de una skill no cargada con la herramienta `skill`.
10. No instalar skills/dependencias externas ni ejecutar acciones destructivas sin autorización explícita.
11. No almacenar secretos (contraseñas, tokens, claves privadas) en memoria ni documentación.
12. Priorizar calidad, seguridad, eficiencia y mantenibilidad. La reducción de tokens nunca compromete seguridad, precisión ni pruebas.
13. Idioma original y predeterminado de ONTEK: español de Colombia (`es-CO`). Kriol de San Andrés (`icr`) e inglés (`en`) son solo opciones de selección voluntaria; el español es el respaldo de cualquier traducción faltante. Nunca activar kriol automáticamente: respetar la preferencia guardada en `localStorage['ontek.locale']` y usar `es-CO` solo como valor inicial/fallback. Los textos fuente, formularios, servicios, paquetes, metadatos y ONTEK AI se escriben primero en español.

## Flujo de inicio de tarea
1. Leer `docs/PROJECT_CONTEXT.md` + `docs/SESSION_HANDOFF.md` + `docs/CURRENT_STATE.md`.
2. Determinar tipo de tarea y skills necesarias (orquestador).
3. Cargar skills con `skill("<name>")` solo las pertinentes.
4. Localizar archivos afectados (búsqueda puntual; no recorrer repo completo).
5. Ejecutar cambios mínimos y verificables.
6. Validar lo afectado; documentar evidencia real.
7. Actualizar `docs/CHANGELOG.md`, `docs/CURRENT_STATE.md`, `docs/SESSION_HANDOFF.md` y `docs/DECISIONS.md` si aplica.

## Restricciones del proyecto ONTEK
- Nombre comercial: **ONTEK** (no usar "ONTEK Solutions").
- Stack aprobado (fase futura): HTML5, CSS3, JS ES Modules, SVG, PHP moderno, MySQL 8.4 LTS, Composer, Node.js LTS, pnpm, Git. Sin Angular/React/Vue/Next/Laravel/Bootstrap sin justificación y aprobación.
- Prioridad: tecnologías nativas, ligeras, mantenibles; equipo con recursos limitados.
- No modificar/eliminar archivos del usuario sin autorización; no sobrescribir cambios ajenos.

## Coordinación multi-skill
- Cargar solo las necesarias; combinar sin repetir instrucciones.
- Precedencia ante conflicto: seguridad/instrucciones del proyecto > reglas de este AGENTS.md > skill específica del proyecto > skill global.
- `ontek-project-memory` y `ontek-token-optimizer` acompañan cuando aporten valor.

## Formato de respuesta (tareas de desarrollo)
**TAREA:** breve.  
**ARCHIVOS MODIFICADOS:** lista.  
**VALIDACIÓN:** pruebas ejecutadas y resultados reales.  
**ESTADO:** completado/pendiente.
## 15. Despliegue automático (SSH) — REGLA PERMANENTE
- Cada vez que finalices una **tarea de desarrollo autorizada** y el usuario pida publicarla (o se confirme despliegue):
  1. Ejecutar lint (`pnpm run lint`).
  2. Ejecutar build (`pnpm run build`).
  3. Ejecutar pruebas Playwright (`pnpm run test:e2e`).
  4. Revisar cambios (`git status` / diff) y confirmar que **no hay secretos**.
  5. Crear respaldo de producción (automático en `scripts/deploy-hostinger.ps1`).
  6. Publicar automáticamente mediante SSH (`pnpm run deploy:hostinger`).
  7. Verificar el sitio en producción (páginas clave, assets, consola, HTTPS).
- **Si alguna prueba falla, DETENER el despliegue.**
- No publicar en cada guardado individual; publicar al finalizar cada tarea aprobada.
- No almacenar credenciales en el repositorio. Config local en `.deploy.local.ps1` (ignorado por git).
- No modificar DNS ni otros sitios. No eliminar archivos remotos automáticamente. No usar `rsync --delete` sin confirmación de ruta.
- No reconstruir el proyecto; desplegar solo artefactos de `dist/` salvo instrucción explícita.
