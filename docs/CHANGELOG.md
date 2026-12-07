# CHANGELOG.md — ONTEK

## [FASE 0] - 2026-12-04
### Added
- `AGENTS.md` con reglas centrales y flujo de activación de skills.
- `README.md` con estado y estructura.
- 25 skills ONTEK en `.opencode/skills/*/SKILL.md` (formato OpenCode, frontmatter YAML).
- Memoria/docs: `docs/PROJECT_CONTEXT.md`, `docs/CURRENT_STATE.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `docs/CHANGELOG.md`, `docs/KNOWN_ISSUES.md`, `docs/SESSION_HANDOFF.md`.
- Documentación base: `docs/TECH_STACK.md`, `docs/DESIGN_SYSTEM.md`, `docs/SECURITY_POLICY.md`, `docs/SEO_STRATEGY.md`, `docs/DEVELOPMENT_GUIDE.md`, `docs/SKILLS_CATALOG.md`.
- Apuntadores `.ontek/memory/` (sin duplicar contenido canónico).

### Not Added (intencional)
- Sin código de web/app/backend/BD, sin dependencias, sin frameworks.

## [FASE 1] - 2026-12-04
### Added
- Estructura profesional de directorios: `.vscode/`, `.github/workflows/`, `public/` (assets/api/downloads/media), `src/` (styles/scripts/data), `backend/` (app/bootstrap/config/routes), `database/` (migrations/seeders/schemas), `storage/` (logs/cache/sessions/uploads), `tests/`, `scripts/`.
- `.gitkeep` en carpetas vacías para preservar estructura.
- `.gitignore` (excluye node_modules/vendor/dist/.env/logs/cache/sesiones/uploads/tmp/reportes/backups).
- `.editorconfig` (consistencia de formato; sin dependencias).
- `.env.example` (sin credenciales reales).
- `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest` (base SEO/PWA, placeholders de dominio).
- Docs FASE 1: `docs/architecture/FOLDER_STRUCTURE.md`, `docs/architecture/SYSTEM_OVERVIEW.md`, `docs/brand/BRAND_GUIDELINES.md`, `docs/development/DEVELOPMENT_GUIDE.md`, `docs/security/SECURITY_BASELINE.md`, `docs/seo/SEO_ARCHITECTURE.md`, `docs/deployment/HOSTINGER_DEPLOYMENT.md`.
- Decisiones D-008, D-009. Memoria/handoff actualizados.

### Not Added (intencional)
- Sin código funcional (HTML/CSS/JS/PHP/SQL), sin package.json/composer.json, sin dependencias, sin instalaciones.

## [FASE 0] - 2026-12-05
### Added
- Regla operativa permanente documentada: uso de Playwright local (	ests/e2e/, playwright.config.cjs) para QA determinista, ejecución local (pnpm test:e2e/pruebas afectadas), reutilización de tests, sin reinstalación/servicios externos; ahorro de tokens. Reflejado en docs/CURRENT_STATE.md y docs/SESSION_HANDOFF.md.

## [FASE 2] - 2026-12-05
### Added
- docs/brand/VISUAL_IDENTITY_SYSTEM.md: sistema visual/tokens (paleta oficial, gradientes, Poppins, Remix Icon, componentes, accesibilidad).
- docs/architecture/PAGE_STRUCTURE.md: estructura de 9 secciones y reglas de contenido real.
- docs/PHASE_2_REPORT.md: informe de validación FASE 2.
- Dependencia dev: emixicon@4.9.1 (pnpm) para iconografía oficial.

### Changed
- Actualizados: docs/DESIGN_SYSTEM.md, docs/brand/BRAND_GUIDELINES.md, docs/ARCHITECTURE.md, docs/architecture/SYSTEM_OVERVIEW.md, docs/SEO_STRATEGY.md, docs/seo/SEO_ARCHITECTURE.md, docs/SECURITY_POLICY.md, docs/security/SECURITY_BASELINE.md, docs/DECISIONS.md (D-012..D-015), docs/CURRENT_STATE.md, docs/SESSION_HANDOFF.md, docs/KNOWN_ISSUES.md.

### Not Added (intencional)
- Sin implementación UI/HTML/CSS/JS/PHP funcional, sin migraciones/tablas MySQL, sin despliegue.

## [FASE 3] - 2026-12-05
### Added
- `index.html`: Home semántica en español con cabecera fija, menú móvil accesible, hero de dos columnas, presentación, 4 servicios, propuesta de valor, proceso de 4 pasos, CTA final y footer con año dinámico.
- `src/styles/`: sistema modular (tokens, reset, tipografía, layout, componentes, utilidades) con paleta oficial y Poppins.
- `src/scripts/`: módulos ES para cabecera/menú y año del footer.
- `vite.config.js`, `eslint.config.js`, `stylelint.config.cjs`, `.htmlvalidate.json`.
- `tests/e2e/home.spec.cjs`: metadatos, navegación, menú móvil, responsive, consola, imágenes y axe.
- `public/assets/fonts/poppins/`: WOFF2 latin 400–800 + OFL 1.1.
- `public/assets/brand/web/`: derivados optimizados del logotipo/isotipo y Open Graph 1200x630.
- `docs/ASSET_CREDITS.md`, `docs/PHASE_3_REPORT.md`.

### Changed
- `playwright.config.cjs`: E2E contra `vite preview` sobre el build de producción.
- `package.json`: `lint` incluye `index.html`.
- `public/site.webmanifest`: colores oficiales `#03153D` e iconos optimizados.
- Actualizados: `docs/CURRENT_STATE.md`, `docs/SESSION_HANDOFF.md`, `docs/DECISIONS.md`.

### Fixed
- Overlay del menú móvil tapaba el logotipo y el botón de cierre; ahora el header queda por encima y el panel cubre la pantalla completa.

### Not Added (intencional)
- Sin backend, base de datos, panel admin, despliegue ni otras páginas.
- Sin Spline/Lottie, sin clientes/testimonios/casos inventados, sin datos de contacto ficticios.

## [FASE 3.1] - 2026-12-05
### Added
- Franja de indicadores después de «Sobre ONTEK»: 4 años de experiencia del equipo fundador, 4 líneas de servicios y 4 etapas de trabajo.
- Contadores progresivos con `IntersectionObserver` y `requestAnimationFrame`, ejecución única.
- Sección «Lo que puedes esperar al trabajar con ONTEK» con 3 tarjetas y espacio reservado para testimonios reales.
- `src/scripts/core/motion.js`: revelado al scroll, stagger y contadores.
- `src/styles/components/stats.css`, `src/styles/components/trust.css`, `src/styles/utilities/motion.css`.
- 3 símbolos SVG Remix adicionales (`user-heart`, `magic`, `route`).
- 5 pruebas E2E nuevas: contadores, revelado, responsive, reduced motion y errores JS.
- `docs/PHASE_3_1_REPORT.md`.

### Changed
- `index.html`, `src/styles/main.css`, `hero.css`, `cards.css`, `buttons.css`, `home.js`.
- `docs/ASSET_CREDITS.md` (12 iconos), memoria y decisiones.

### Not Added (intencional)
- Sin dependencias de animación, sin backend/BD/despliegue, sin testimonios ni métricas inventadas.

## [FASE 3.2] - 2026-12-05
### Added
- Hero 3D procedural con Three.js a partir de la silueta del isotipo ONTEK: bandas hexagonales biseladas, gradientes de marca, cubos flotantes, órbitas, nodos, partículas, paneles HUD, luces y mapa de entorno generado.
- `src/scripts/three/isotipo-scene.js`: escena, materiales, geometría, animación, resize, pausa y liberación de recursos.
- `src/scripts/core/hero3d.js`: detección de WebGL y de render por software, carga diferida, reduced motion, pausa por viewport/visibilidad y fallback.
- Cuatro ilustraciones SVG propias para los servicios (software, web, diseño gráfico y PDF).
- Estilos de la capa 3D, transición al fallback y reglas de movimiento reducido.
- 5 pruebas E2E nuevas: inicialización 3D/fallback, reduced motion, fallback sin WebGL, ilustraciones y móvil.
- `docs/PHASE_3_2_REPORT.md` y capturas comparativas en `docs/assets/phase-3-2/`.

### Changed
- `index.html`, `src/scripts/pages/home.js`, `src/styles/components/hero.css`, `src/styles/components/cards.css`.
- `tests/e2e/home.spec.cjs` (17 pruebas totales).
- Memoria, decisiones y créditos de activos.

### Not Added (intencional)
- Sin librerías nuevas, sin activos 3D/texturas externas, sin backend/BD/despliegue ni cambios en otras páginas.
