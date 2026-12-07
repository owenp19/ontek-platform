# DEVELOPMENT_GUIDE.md — Guía de desarrollo (para fases futuras)

## Flujo
1. Leer memoria (`docs/PROJECT_CONTEXT.md`, `docs/SESSION_HANDOFF.md`, `docs/CURRENT_STATE.md`).
2. Activar skills pertinentes (orquestador). Cargar `super-ahorro-tokens` para tareas de código.
3. Cambio mínimo, probado, documentado. Sin sobreingeniería.

## Convenciones
- HTML semántico; CSS con variables y módulos; JS ES Modules (`type="module"`).
- PHP: PSR-4, tipos cuando aporten, excepciones, validación servidor, PDO preparado.
- Nombres descriptivos, funciones pequeñas, sin duplicación.
- Commits descriptivos; no sobrescribir trabajo ajeno.

## Calidad mínima antes de cerrar
- Lint/format (Prettier/ESLint/Stylelint) cuando exista config.
- Pruebas afectadas (Playwright para flujos UI cuando aplique).
- Revisión accesibilidad básica y seguridad de inputs/salida.
- Actualizar memoria si hubo decisión/avance.

## Git
- No commitear secretos, `.env`, `vendor/`, `node_modules/`, artefactos generados.
