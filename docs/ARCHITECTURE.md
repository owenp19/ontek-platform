# ARCHITECTURE.md — Arquitectura base ONTEK (FASE 2)

> Estado: documentada para planificación/implementación futura controlada. No crea tablas ni código funcional. Última revisión: 2026-12-15 (i18n y shell móvil).

## 1. Principios
- Nativo primero, simple, seguro, mantenible, escalable sin sobreingeniería.
- Separación de responsabilidades, alta cohesión, bajo acoplamiento.
- Mobile-first, WCAG 2.2 AA objetivo, Core Web Vitals.
- `public/` es el único docroot expuesto; todo lo sensible fuera.

## 2. Arquitectura frontend (nativa)
- **HTML5 semántico:** landmarks (`header/nav/main/section/footer`), una H1 por página, jerarquía clara.
- **CSS3 modular:** tokens (fuente única) + base/reset + layout + components + pages + utilities. Sin frameworks CSS.
- **JS ES Modules:** `type="module"`, sin dependencias runtime innecesarias. Módulos por responsabilidad: `core/` (init/config), `components/` (UI), `services/` (fetch/API), `utils/` (helpers puros), `pages/` (entry por vista). Internacionalización nativa en `src/i18n/` (diccionarios `en.json` e `icr.json`, español `es-CO` como fuente, fallback y predeterminado; kriol `icr` como opción secundaria; ver `docs/INTERNATIONALIZATION.md`).
- **Shell móvil tipo app (`<=900px`):** `src/scripts/core/header.js` inyecta la etiqueta de sección en la barra superior y la navegación inferior fija de cinco destinos (Inicio, Servicios, Portafolio, Nosotros, Contacto) con indicador activo y transiciones de página; `src/styles/components/mobile-app.css` concentra todos los estilos móviles (barra, bottom sheets de Configuración/detalle de servicio/proyecto, adaptación de ONTEK AI, áreas seguras y controles táctiles). La versión de escritorio no se altera y no se añaden frameworks ni dependencias.
- **Vite:** dev server/build/minificación; salida a `dist/` o integración definida antes de Fase UI; no exponer secretos.
- **Assets:** SVG preferido; imágenes optimizadas; fuentes WOFF2 locales.

## 3. Arquitectura backend (PHP 8.4)
- **Estilo:** PHP moderno nativo, API REST ligera; Composer para autoload/dep. mínimas.
- **Capas:**
  - `public/api/*.php` (front controller/endpoint mínimo, sin lógica de negocio).
  - `backend/routes/` (mapa de rutas/acciones).
  - `backend/app/Http/Controllers/` (delgados: input->validación->servicio->respuesta).
  - `backend/app/Http/Middleware/` (CSRF, rate limit, headers seguridad, auth futura).
  - `backend/app/Validators/` (reglas por caso de uso).
  - `backend/app/Services/` (reglas de negocio).
  - `backend/app/Repositories/` (PDO, SQL preparado, sin SQL en controllers).
  - `backend/app/Models/` (DTO/entidades simples).
  - `backend/bootstrap/` (autoload, env, error handler, container mínimo manual si se justifica).
  - `backend/config/` (config no secreta / lectura env).
- **Errores/logs:** excepciones controladas; log en `storage/logs/`; respuesta genérica al cliente.

## 4. Contrato API REST (previsto)
- JSON UTF-8; métodos HTTP semánticos; códigos de estado correctos.
- Respuesta éxito: `{ "ok": true, "data": ..., "meta": ... }`.
- Respuesta error: `{ "ok": false, "error": { "code": "VALIDATION_ERROR", "message": "...", "fields": {"email":"..."} } }` (sin stack trace).
- Versionado futuro: `/api/v1/`.
- CSRF para formularios con sesión; rate limit en endpoints públicos.

## 5. Modelo de datos previsto (NO crear tablas aún)
- **Motor:** MySQL 8.4 LTS, InnoDB, `utf8mb4_unicode_ci`, TZ UTC.
- **Convenciones:** `snake_case`, PK `id` BIGINT UNSIGNED, `created_at`/`updated_at` DATETIME, FK con índices, sin datos sensibles innecesarios.
- **Entidades candidatas (validar antes de migrar):**
  - `contacts` (solicitudes contacto/cotización): nombre, email, teléfono opcional, empresa opcional, servicio_interés, mensaje, locale, origen, ip_hash/metadata mínima, estado, timestamps.
  - `services` (catálogo administrable futuro): slug, nombre_es/en, resumen, estado.
  - `portfolio_items` (futuro): slug, título, categoría, descripción, media, publicado.
  - `users`/`roles` (solo si se implementa admin): credenciales hash, roles mínimos.
- **Regla:** diseñar ERD y migraciones versionadas antes de crear tablas; revisar con datos reales del negocio.

## 6. Seguridad (arquitectónica)
- Validación servidor obligatoria; PDO + prepared statements.
- Escapado contextual de salida; CSP y headers de seguridad.
- CSRF en acciones con estado; sesiones seguras.
- Uploads: lista blanca MIME/ext/tamaño, nombre aleatorio, fuera de `public/`.
- Secretos en `.env` (no versionado). Logs sin secretos/PII.

## 7. Privacidad y formularios
- Formularios: nombre, contacto, mensaje/solicitud; mínimo dato necesario.
- Aviso de tratamiento y finalidad antes de enviar (Ley 1581/2012, Decreto 1074/2015, SIC). No conclusiones legales definitivas.
- Anti-spam: honeypot + rate limit + validación servidor (sin CAPTCHA invasivo por defecto).

## 8. SEO técnico
- URLs limpias, canonical, robots/sitemap, metadatos únicos, Open Graph, JSON-LD con datos reales confirmados.
- ES principal / EN secundario con `hreflang` cuando exista.
- Rendimiento: imágenes optimizadas, CSS/JS mínimo, fuentes WOFF2 swap.

## 9. Pruebas (estrategia)
- Local: lint/format, `php -l`, PHPUnit (cuando haya código PHP), Playwright para UI/E2E.
- Regla operativa: ejecutar solo pruebas afectadas; suite completa con `pnpm test:e2e` cuando corresponda.
- Axe/Playwright para accesibilidad básica en flujos críticos.

## 10. Despliegue (referencia, no ejecutar)
- Hostinger: docroot a `public/`; `.env` fuera de public; HTTPS; backups; rollback. Ver `docs/deployment/HOSTINGER_DEPLOYMENT.md`.
