# ONTEK

Ecosistema y base estructural del proyecto ONTEK (software/web/soluciones digitales).

## Estado
- **FASE 0:** completada (skills/memoria/docs de inteligencia).
- **FASE 1:** completada (estructura profesional de carpetas y archivos base, sin código funcional).
- **Pendiente:** autorización explícita para FASE 2.
- Ver contexto: `docs/PROJECT_CONTEXT.md`
- Ver handoff: `docs/SESSION_HANDOFF.md`

## Estructura (resumen)
- `AGENTS.md` — reglas centrales.
- `.opencode/skills/` — 25 skills ONTEK (FASE 0, intactas).
- `.ontek/memory/` — apuntadores de memoria (canónico en `docs/`).
- `docs/` — contexto, arquitectura, marca, desarrollo, seguridad, SEO, despliegue.
- `public/` — recursos públicos (docroot futuro). Sin secretos.
- `src/` — fuente frontend (styles/scripts/data).
- `backend/` — lógica PHP privada (estructura).
- `database/` — migraciones/seeders/schemas.
- `storage/` — logs/cache/sessions/uploads (privado).
- `tests/`, `scripts/`, `.vscode/`, `.github/workflows/`.

## Nota
No hay dependencias instaladas ni código de aplicación. No existe `package.json` ni `composer.json` (se crearán solo con autorización).
