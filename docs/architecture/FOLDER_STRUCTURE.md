# FOLDER_STRUCTURE.md — Estructura de carpetas ONTEK

> Fase 1. Define dónde vive cada cosa. No contiene código de aplicación.

## Raíz
- `.ontek/memory/` — Apuntadores de memoria de sesión (fuente canónica en `docs/`).
- `.opencode/skills/` — Skills ONTEK (FASE 0, no modificar).
- `.vscode/` — Configuración del workspace (futuro; no configs dependientes de herramientas no instaladas).
- `.github/workflows/` — CI/CD (futuro, cuando se autorice).
- `docs/` — Documentación técnica y empresarial.
- `public/` — ÚNICO directorio expuesto al navegador (document root en despliegue).
- `src/` — Código fuente frontend (CSS/JS/datos) no público directamente.
- `backend/` — Lógica PHP privada (fuera de `public/`).
- `database/` — Migraciones, seeders y esquemas SQL.
- `storage/` — Archivos privados generados (logs, cache, sesiones, uploads). Nunca público.
- `tests/` — Pruebas (unit/integration/e2e/accessibility/fixtures).
- `scripts/` — Scripts de desarrollo/calidad/despliegue/mantenimiento.

## `public/` (accesible por HTTP)
- `assets/brand/` — Logo/isotipo oficiales ONTEK (activos aprobados).
- `assets/images/` — Imágenes optimizadas publicables.
- `assets/icons/` — Iconos/SVG públicos.
- `assets/fonts/` — Fuentes (solo con licencia adecuada).
- `api/` — Futuros entrypoints HTTP de la API (delgados; llaman a `backend/`).
- `downloads/` — Descargas públicas autorizadas (PDFs, catálogos).
- `media/` — Media pública.
- `robots.txt`, `sitemap.xml`, `site.webmanifest` — SEO/PWA base.

**Prohibido en `public/`:** credenciales, `.env`, lógica de negocio privada, logs, uploads privados, backups.

## `src/` (fuente frontend)
- `styles/base/` — Reset, tokens/variables CSS, tipografía base.
- `styles/components/` — Componentes UI.
- `styles/layout/` — Layout (header/footer/grid).
- `styles/pages/` — Estilos por página.
- `styles/utilities/` — Utilidades.
- `scripts/core/` — Bootstrap/app core (ES Modules).
- `scripts/components/` — Comportamiento de componentes.
- `scripts/pages/` — Entradas por página.
- `scripts/services/` — Consumo de API/fetch.
- `scripts/utils/` — Helpers puros.
- `data/` — Datos estáticos de contenido (no secretos).

## `backend/` (privado, PHP)
- `app/Controllers/` — Orquestan request/response HTTP.
- `app/Services/` — Lógica de negocio.
- `app/Repositories/` — Acceso a datos (PDO).
- `app/Middleware/` — Auth/CSRF/rate limit/headers.
- `app/Validators/` — Validación de entrada servidor.
- `app/DTOs/` — Objetos de transferencia.
- `app/Exceptions/` — Excepciones de dominio/app.
- `app/Support/` — Utilidades compartidas.
- `bootstrap/` — Arranque de la app.
- `config/` — Configuración (lee env; sin secretos).
- `routes/` — Definición de rutas API/web.

## `database/`
- `migrations/` — Cambios de esquema versionados.
- `seeders/` — Datos iniciales controlados.
- `schemas/` — Referencia/diagramas SQL.

## `storage/` (privado)
- `logs/`, `cache/`, `sessions/`, `uploads/` — generados en runtime. Ignorados por git (se conserva estructura con `.gitkeep`).

## `tests/`
- `unit/`, `integration/`, `e2e/`, `accessibility/`, `fixtures/`.

## `scripts/`
- `development/`, `quality/`, `deployment/`, `maintenance/`.
