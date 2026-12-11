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
- Dependencia dev: 
emixicon@4.9.1 (pnpm) para iconografía oficial.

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


## [PORTAFOLIO] - 2026-12-06
### Added
- `portafolio/index.html`: página independiente de Portafolio con SEO (`CollectionPage`), Open Graph, migas de pan, introducción, filtros por categoría, 8 demostraciones/proyectos conceptuales con SVG propios, modal `<dialog>` individual, CTA y footer compartido.
- `src/scripts/three/portafolio-scene.js`: escena Three.js exclusiva de Portafolio (Galería Digital 3D con paneles web, folleto desplegable, composición gráfica, panel software, anillos expositores y partículas).
- `src/data/portafolio-projects.js`, `src/scripts/pages/portafolio.js`, `src/styles/pages/portafolio.css`.
- `tests/e2e/portafolio.spec.cjs`: 7 pruebas E2E (SEO, navegación activa, selección de escena 3D sin afectar Inicio/Servicios, filtros + modal individual, reduced motion/fallback WebGL, responsive `1440`/`768`/`428`/`375` px, consola y axe WCAG 2.2 AA).
- `docs/PHASE_PORTFOLIO_REPORT.md`.

### Changed
- `src/scripts/core/hero3d.js`: registro de `portafolio` en `SCENE_LOADERS`.
- `src/scripts/core/motion.js`: grupos de revelado `.intro-pillar` y `.project-card`.
- `src/styles/main.css`: importación de `./pages/portafolio.css`.
- `vite.config.js`, `package.json` (`lint`), `public/sitemap.xml`, `index.html` y `servicios/index.html` (enlace de navegación/footer «Portafolio» hacia `/portafolio/`).
- `servicios/index.html`, `src/styles/pages/servicios.css`: contraste WCAG AA en eyebrows (`eyebrow-dark`) y `.service-feature-note` (`--color-text-muted`).

### Not Added (intencional)
- Sin clientes, empresas, testimonios ni cifras inventadas; todas las piezas se identifican como «Proyecto conceptual» o «Demostración».
- Sin dependencias externas nuevas, sin backend, MySQL, XAMPP ni despliegue.

## [LIMPIEZA Y OPTIMIZACIÓN] - 2026-12-09
### Removed
- `package.json.bak-20261205-083429` (backup duplicado de package.json, ya en .gitignore como *.bak).
- `playwright-smoke.spec.cjs` (test suelto fuera del suite Playwright; testDir es ./tests/e2e).
- `scripts/generate-servicios-models.mjs` (script generador de GLB ya ejecutado; salida ya en public/assets/models/).
### Validation
- `pnpm install --frozen-lockfile` OK.
- `pnpm run lint` OK (ESLint + Stylelint + html-validate).
- `pnpm run build` OK (32 módulos; dist/ generado sin errores).
- `pnpm run test:e2e` OK (49/49 pruebas aprobadas).
- Respaldo de seguridad de los 3 archivos eliminados en TEMP/opencode/ontek-cleanup-backup/.

## [REORGANIZACIÓN DE ESTRUCTURA] - 2026-12-09
### Moved
- `contacto/` → `pages/contacto/`
- `nosotros/` → `pages/nosotros/`
- `portafolio/` → `pages/portafolio/`
- `servicios/` → `pages/servicios/`
### Changed
- `vite.config.js`: rutas de entrada actualizadas a `pages/<pagina>/index.html`.
- `index.html` (raíz): enlaces de navegación y footer actualizados a `/pages/<pagina>/`.
- Todas las páginas dentro de `pages/`: enlaces de navegación, footer y CTA actualizados a `/pages/<pagina>/`.
- `public/sitemap.xml`: URLs de servicios, portafolio, contacto y nosotros actualizadas a `/pages/<pagina>/`.
### Validation
- `pnpm run lint` OK.
- `pnpm run build` OK (5 páginas generadas en `dist/pages/`).
- `pnpm run test:e2e` en ejecución (resultado pendiente).

## [DEPLOY SSH SETUP] - 2026-12-10
### Added
- scripts/deploy-check.ps1, scripts/deploy-hostinger.ps1, scripts/rollback-hostinger.ps1 (deploy seguro por SSH/SCP, backup remoto previo, sin --delete, sin secretos).
- .deploy.local.ps1.example (plantilla sin secretos). .deploy.local.ps1 ignorado por git.
- docs/DEPLOY_HOSTINGER_SSH.md.
- package.json: scripts deploy:check, deploy:hostinger, deploy:rollback.
- AGENTS.md: regla permanente de despliegue automático al finalizar tarea autorizada.

### Changed
- package.json lint html-validate: de carpetas raíz antiguas a pages/**/*.html.
- src/scripts/core/ai-assistant.js: reconoce rutas /pages/<seccion>/ y CTA a /pages/contacto/.
- Tests E2E actualizados a rutas /pages/* (ai-assistant/contacto/nosotros/portafolio) para reflejar la reorganización.

### Validation
- SSH conexión/permiso/docroot verificados (solo lectura + mkdir backups/ontek).
- powershell -File scripts/deploy-hostinger.ps1 -SkipChecks -DryRun OK (sin modificar producción).
- pnpm run lint OK. pnpm run build OK.
- E2E completa: pendiente de cierre en esta sesión (reinicio servidor); deploy:check la bloquea si falla.

## [AVATAR ROBOT 3D + DEPLOY] - 2026-12-10
### Added
- Avatar robot 3D procedural en `src/scripts/three/ai-core-scene.js` (cabeza, ojos digitales, torso, brazos articulados, manos, base, materiales metálicos/cristalinos, luces cyan/turquesa). Sin GLB ni dependencias nuevas.
- Estados reales `idle`, `greeting`, `listening`, `thinking`, `responding`, `error` con transiciones suaves y seguimiento moderado del cursor.
- Fallback SVG del mismo robot (sin WebGL y reduced motion) y lanzador con cabeza robótica.
- `docs/AI_AVATAR_ROBOT.md` (diseño, estados, rendimiento, validación).

### Changed
- `src/scripts/core/ai-assistant.js`: saludo al abrir, escucha temporal al escribir, robot en el panel y lanzador sin esfera.
- `src/styles/components/ai-assistant.css`: eliminadas esfera y anillo orbital; nuevos keyframes `ai-float`/`ai-blink`; lanzador tipo pod.
- `docs/AI_CHATBOT_ARCHITECTURE.md` (4.4) y `docs/DECISIONS.md` (D-024) actualizados.
- `package.json`: eliminado BOM que impedía ejecutar ESLint.

### Validation
- `pnpm run lint` OK. `pnpm run build` OK (`ai-core-scene-*.js` 8.76 kB). `pnpm run test:e2e` **49/49** OK.
- Producción: deploy SSH OK con backup `backups/ontek/ontek-public_html-20261210-071030.tar.gz`; páginas 200, robot/fallback visible, sin desbordes móviles; `chat.php` responde 503 hasta configurar el proveedor.

## [PRELOADER 3D CENTRALIZADO] - 2026-12-10
### Added
- `src/scripts/core/scene-preloader.js`: preloader reutilizable inyectado en el hero visual; estados `boot` → `loading` → `ready` | `error` comunicados con `data-hero-state`.
- `src/styles/components/scene-preloader.css`: indicador circular turquesa/cian, texto «Cargando escena 3D…», entrada/salida suave, estado de error ámbar, versión móvil y `prefers-reduced-motion`.
- `tests/e2e/scene-preloader.spec.cjs`: cobertura de las cinco páginas, error real con fallback y reduced motion.
- `docs/SCENE_PRELOADER.md`: comportamiento, accesibilidad y validación.

### Changed
- `src/scripts/core/hero3d.js`: crea el preloader tras comprobar WebGL, marca `loading`, confirma `ready` tras el primer fotograma renderizado y muestra `error` en fallos reales; fallback inmediato con renderizador software.
- `src/styles/main.css`: importa el nuevo componente.
- `index.html` y `pages/*/index.html`: el hero visual inicia en `data-hero-state="boot"`; la ilustración estática queda oculta mientras carga (visible sin JavaScript y en error).
- `tests/e2e/ai-assistant.spec.cjs` y `tests/e2e/contacto.spec.cjs`: presupuestos de tiempo ajustados al render por software; el test de formulario no carga la escena 3D.
- `docs/DECISIONS.md`: D-025.

### Validation
- `pnpm run lint` OK. `pnpm run build` OK. `pnpm run test:e2e` **56/56** OK (49 previas + 7 del preloader).
- Despliegue SSH OK con backup `backups/ontek/ontek-public_html-20261210-190207.tar.gz`; 5 páginas de producción 200, `data-hero-state="boot"` y CSS del preloader publicados; `/api/ai/chat.php?status=1` responde 503 esperado.
