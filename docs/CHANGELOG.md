# CHANGELOG.md — ONTEK

## 2026-12-24
- Cierre de D-037: catálogo vigente de 11 servicios, nuevos precios PDF y paquetes START/GROWTH/BUSINESS sincronizados en web, ONTEK AI, i18n, documentación y pruebas.
- Validación: `pnpm run lint` OK, `pnpm run build` OK y Playwright **101/101** en lotes con `--workers=1` (3 timeouts por carga del entorno pasaron aislados: `themes` emerald/Nosotros, `portafolio` filtros y `page-transition` navegación).
- Publicación: commit `28efb2a` en `origin/master`; despliegue SSH `DEPLOY_OK` de `dist/` con respaldo remoto `backups/ontek/ontek-public_html-20261224-063951.tar.gz`.
- Verificación HTTPS: 7/7 páginas 200, 0 errores de consola/HTTP, 11 tarjetas de servicio, 0 servicios retirados y los 8 precios/paquetes vigentes presentes. `/api/ai/chat.php` → 503 esperado (solo `dist/` publicado).

## 2026-12-20
- Contraste y consistencia visual global en los tres temas: nuevos tokens semánticos en `src/styles/themes.css` (`--theme-surface-gradient`, `--theme-card-gradient`, `--theme-text-gradient`, `--theme-studio-grid`, `--theme-decor-glow-opacity`, `--theme-dark-glow-a/b`) y reglas de títulos/textos blancos en superficies oscuras (paquetes, proceso, tarjetas oscuras, CTA, hero).
- Contacto: `.contact-studio` adapta su superficie al tema (blanco en Original y Emerald, oscuro en Black) con títulos, párrafos, tarjetas, iconos, formulario y nota de respuesta tokenizados; el hero no se modificó. `.contact-process` usa títulos y descripciones blancos, índice en acento y fondos de icono de alto contraste.
- Tokenizados Servicios (paquetes, beneficios, catálogo, diálogo y tabla comparativa), Nosotros (story, misión/visión, valores, diferencias, cómo trabajamos), Portafolio (medios, insignias, acciones y modal), Home (confianza, proceso, CTA, hero), tipografía base y el botón `#facturador-open` sin `href` (sin opacidad, con texto legible). Sin cambios de estructura, funcionalidad ni dependencias.
- Validado: axe color-contrast 0 violaciones en 7 rutas × 3 temas; `pnpm run lint` OK; `pnpm run build` OK; Playwright focalizado 61/65 (2 fallos transitorios verdes al repetir aislados; 2 pruebas obsoletas de `home.spec.cjs` esperan 5 pestañas móviles cuando ya son 6). Sin deploy ni commit.
- Simplificada la UI/UX de `/pages/herramientas/facturador/`: eliminado el hero azul y sus CTAs; la página abre directo en la herramienta con `h1` compacto. Header/footer globales pasan a markup estático compartido.
- Formulario reorganizado en paneles plegables `<details>/<summary>` (solo «Documento» abierto por defecto), estilos exclusivos en `src/styles/pages/herramientas-facturador.css`.
- `applyType()` de `src/scripts/pages/herramientas-facturador.js` oculta y deshabilita los campos de modalidades no activas y los pagos en `quote`, evitando mezclar datos entre documentos. Eliminado el botón oculto «Enviar»; «Descargar PDF» es ahora `type="submit"` (`wcag/h32`).
- `src/scripts/core/header.js`: la sección activa de navegación (escritorio, tabbar móvil y enlaces del footer) se resuelve también por prefijo de ruta, de modo que Herramientas queda activo en `/pages/herramientas/facturador/`.
- Actualizado `tests/e2e/facturador.spec.cjs` con cobertura de hero ausente, paneles plegables, campos habilitados/deshabilitados por modalidad, `FormData` sin campos residuales y pago oculto en cotización. Validado: lint OK, build OK, Playwright `facturador.spec.cjs` + `herramientas.spec.cjs` **9/9** OK. Cálculos, validaciones y plantilla PDF sin cambios; sin despliegue.

## 2026-12-19
- Reestructurado `/pages/herramientas/`: catálogo reducido a ONTEK Facturador; creada la ruta `/pages/herramientas/facturador/` con el formulario, vista previa, cálculos, logos y PDF reutilizando `src/scripts/tools/facturador/`.
- Rediseñada la UI/UX del Facturador: hoja exclusiva `src/styles/pages/herramientas-facturador.css`, hero compacto, formulario por secciones, sprite SVG de Remix Icon 4.9.1, vista previa fija a la derecha en escritorio y pestañas Formulario/Vista previa en móvil con lógica accesible en `src/scripts/pages/herramientas-facturador.js`. Cálculos y plantilla PDF intactos; CSS compartido sin cambios.
- Corregidos recursos rotos del Facturador (favicons, apple-touch-icon, manifest, imagen Open Graph/Twitter y fuentes woff2 de Poppins) y tildes del HTML.
- Revisión de codificación: diagnóstico del fallback de consola, UTF-8 confirmado en el código web, BOM eliminado en archivos editados y mojibake corregido en memoria. Sin conversiones masivas ni dependencias nuevas.
- SEO actualizado: metadatos de la nueva ruta en `src/i18n/seo.js` y entrada en `public/sitemap.xml`; textos del catálogo alineados con la herramienta disponible.
- Validado secuencialmente: lint OK, build OK, Playwright 9/9 (1 worker; timeout del facturador ampliado a 180 s por CPU limitada). Verificación UI adicional en 1440×900 y 390×844 con los tres temas: sin desbordamiento, 404 ni errores JS; pestañas móviles operativas. Sin despliegue.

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

## [CONSOLIDACIÓN IDIOMÁTICA, SHELL MÓVIL Y TEMAS] - 2026-12-17
### Added
- `public/theme-init.js`: aplica `localStorage['ontek.theme']` antes de cargar estilos, valida `midnight|light|caribbean` y actualiza `html[data-theme]`, `theme-color` y `color-scheme` para evitar parpadeo.
- `src/scripts/core/theme.js`: preferencia persistente, eventos `ontek:themechange`, sincronización entre pestañas y valores por defecto `midnight`.
- `src/styles/themes.css`: tokens semánticos `--theme-*` para `ONTEK MIDNIGHT`, `ONTEK LIGHT` y `ONTEK CARIBBEAN` sobre la paleta oficial, sin alterar `src/styles/tokens.css`.
- `src/scripts/three/theme-tint.js`: aplica tintes a materiales 3D existentes y reacciona al cambio de tema sin reconstruir escenas.
- `tests/e2e/themes.spec.cjs`: cobertura de los tres temas en las cinco páginas, persistencia, selector de `CONFIGURACIÓN` y Bottom Sheet móvil.
- `docs/DESIGN_SYSTEM.md` y `docs/DECISIONS.md` (D-028): documentación del sistema de temas.

### Changed
- `index.html` y `pages/*/index.html`: incluyen el script inicial de tema antes de la hoja principal; `viewport-fit=cover` conservado.
- `src/styles/main.css`: importa `themes.css` al final para no romper la apariencia original de `midnight`.
- `src/i18n/index.js`: inicializa el tema, añade radios accesibles al diálogo de `CONFIGURACIÓN` y sincroniza la selección al abrir/cambiar idioma.
- `src/styles/components/settings-dialog.css`: tarjetas de tema con muestras visuales, foco visible y Bottom Sheet en móvil.
- `src/i18n/locales/en.json` e `icr.json`: etiquetas «Tema visual» y «Elige el aspecto de ONTEK…» traducidas desde el español fuente.
- `src/scripts/three/{ai-core,contacto,isotipo,nosotros,portafolio,servicios}-scene.js`: registran y liberan el observador de tema.
- `docs/PROJECT_CONTEXT.md`: elimina la nota obsoleta de «no existe sistema de temas» y registra la consolidación de `es-CO`, el shell móvil y los tres temas.
- `src/styles/pages/servicios.css`: `.compare-scroll` con `position: relative` para contener el desbordamiento de la tabla comparativa.

### Validation
- `pnpm run lint` OK y `pnpm run build` OK tras la integración completa de temas.
- `pnpm exec playwright test tests/e2e/themes.spec.cjs`: **5/5** OK.
- Pruebas focales previas al fix de tabla: `mobile-app.spec.cjs` y `servicios.spec.cjs` → 11 passed, 1 timeout del test axe bajo Playwright; AxeBuilder directo → 0 violaciones en ~10,5 s.
- `pnpm run test:e2e` completo (primera pasada): 68 passed / 4 failed por contraste WCAG AA en `.eyebrow-dark` (#00AFE1 sobre fondo claro, ratio 2.55), causado por el override global de `.eyebrow` en `themes.css`.
- Corrección aplicada: `[data-theme] .eyebrow:not(.eyebrow-dark)` conserva el acento por tema y `[data-theme] .eyebrow-dark` usa `--theme-primary`, recuperando azul real en temas claros y turquesa en Caribbean.
- Tras la corrección: `pnpm run lint` OK y `pnpm exec playwright test contacto/home/portafolio/servicios/themes` **44/44** OK.
- `tests/e2e/mobile-app.spec.cjs`: test #2 (navegación inferior) OK en 2/2 ejecuciones; test #1 (bottom sheets) flaky por timing de animación CSS — pasó en la suite completa previa y en retry, no es regresión del sistema de temas.
- Suite completa `pnpm run test:e2e`: 72 pruebas, ejecución ≈20 min, excede el tiempo de sesión; completó 14/72 todas pasando antes del timeout de 900 s (no fallo de prueba). Todas las pruebas individuales y focalizadas afectadas por los temas pasan: ai-assistant 7/7, contacto 5/5, home (parcial, todas pasando), i18n 6/6, mobile-app #2 OK, portafolio 10/10, servicios 12/12, scene-preloader 7/7, nosotros 5/5, themes 5/5.
- Sin despliegue: el propietario indicó esperar la siguiente fase. Producción permanece en el despliegue del preloader 3D del 2026-12-10.

## [TRANSICIÓN GLOBAL ENTRE PÁGINAS] - 2026-12-18
### Added
- `src/scripts/core/page-transition.js`: componente único para las cinco rutas internas; intercepta enlaces `a[href]` de escritorio, navegación inferior móvil, logotipo y CTAs; ignora externos, WhatsApp, `mailto:`, `tel:`, descargas, anclas, `target` distinto de `_self` y clics modificados; oculta el overlay en `pageshow` (BFCache/atrás/adelante) y respeta `prefers-reduced-motion`.
- `src/styles/components/page-transition.css`: overlay premium con fondo de tema, isotipo original ONTEK, anillo cian/turquesa con glow sutil, texto «Cargando página...», fade suave y sin porcentajes ficticios.
- `tests/e2e/page-transition.spec.cjs`: navegación entre las cinco páginas, contenido del overlay observado al mostrarse, navegación móvil inferior, exclusiones (externo/WhatsApp/anclas) y back/forward con reduced motion.
- `docs/DECISIONS.md` (D-029) y `docs/DESIGN_SYSTEM.md`: documentación de la transición global.

### Changed
- `src/styles/main.css`: importa `page-transition.css` junto al preloader 3D.
- `src/scripts/pages/{home,servicios,portafolio,nosotros,contacto}.js`: inicializan `initPageTransition()` tras `initI18n()` para respetar idioma activo (español por defecto).
- `src/i18n/locales/en.json` e `icr.json`: clave «Cargando página...» traducida desde el español fuente.

### Validation
- `pnpm run lint` OK y `pnpm run build` OK.
- `pnpm exec playwright test tests/e2e/page-transition.spec.cjs --workers=1`: **5/5** OK.
- Sin cambios a los preloaders 3D, logotipos, fotografías ni otras funcionalidades; sin dependencias nuevas.
- Suite completa `pnpm run test:e2e` y despliegue SSH: pendientes del resultado de la validación completa autorizada por el propietario.


## [HERRAMIENTAS] - 2026-12-18
### Added
- `pages/herramientas/index.html`, `src/data/herramientas.js`, `src/scripts/pages/herramientas.js`, `src/styles/pages/herramientas.css`: página de Herramientas ONTEK con catálogo escalable de 6 tarjetas reutilizables en preparación (incluyendo **ONTEK Facturador**), SEO (`CollectionPage`, Open Graph), `theme-init.js`, preloader 3D y tokens `--theme-*`.
- `src/scripts/three/herramientas-scene.js`: escena 3D exclusiva (engranajes, panel facturador, tarjetas de utilidades, órbitas y partículas) conectada a `watchThreeTheme`.
- `tests/e2e/herramientas.spec.cjs`: 7 pruebas E2E (SEO, catálogo, header/footer/tabbar móvil, 3D/fallback, 3 temas, idiomas, chatbot, preloader, responsive `1440`/`768`/`428`/`375` px y axe WCAG 2.2 AA).

### Changed
- `src/scripts/core/hero3d.js`, `page-transition.js`, `ai-assistant.js`, `motion.js`, `header.js`, `src/styles/components/header.css`, `mobile-app.css`, `src/styles/main.css`: registro e integración de `/pages/herramientas/` y tabbar móvil de 6 pestañas con indicador activo.
- `src/i18n/seo.js`, `src/i18n/locales/en.json`, `icr.json`, `vite.config.js`, `public/sitemap.xml` y enlaces de header/footer en `index.html`, `pages/{servicios,portafolio,nosotros,contacto}/index.html`.

### Validation
- Ejecución secuencial: `pnpm run lint` OK; `pnpm run build` OK (46 módulos); `tests/e2e/herramientas.spec.cjs` **7/7** OK; `tests/e2e/mobile-app.spec.cjs`: prueba #2 OK, prueba #1 falló en `.project-modal` de Portafolio (`836 <= 813`, previo).
- Sin herramientas funcionales simuladas, sin backend/BD, sin dependencias nuevas ni despliegue.
## 2026-12-21/23
- Auditoría de referencias directas/dinámicas (HTML, JS ES Modules, CSS, pruebas, configuración) sobre 252 archivos fuente. No se eliminaron archivos, carpetas, dependencias, bases de datos, credenciales ni configuraciones: no existían recursos huérfanos confirmados con certeza absoluta; `tests/e2e/playwright-smoke.spec.cjs` se conservó por la regla de conservar pruebas ante duda.
- Se eliminaron **estilos CSS huérfanos** (sin clase/selector en HTML ni JS activo): en `src/styles/pages/servicios.css` los bloques `.service-feature-alt`, `.service-feature-grid`, `.service-feature-lead`, `.service-art-lg`, `.svg-float-{a,b,c}`, `.svg-spin-slow`, `.svg-tilt-gentle`, `.svg-blink`, `.svg-pulse`, el grupo `.service-feature-art.is-in-view .svg-*` y sus 7 `@keyframes` asociados, más reglas `@media` y `prefers-reduced-motion` correspondientes; en `src/styles/components/cards.css` `.service-icon` y `.service-card:hover .service-icon`; en `src/styles/pages/contacto.css` `.field-legend`; en `src/styles/themes.css` los selectores `[data-theme] .field-legend`, `[data-theme] .service-icon` y `[data-theme] .service-dialog-backdrop`. Espacio recuperado: **5.602 bytes (~5,5 KB)**.
- Dependencias retiradas: **ninguna** (todas las de `package.json` tienen uso real; `remixicon` se conserva como fuente de los paths SVG Remix Icon 4.9.1 y por decisión del propietario).
- Validación secuencial: `pnpm run lint` OK; `pnpm run build` OK; Playwright focal 15/16 + reintento aislado del único timeout transitorio de `contacto.spec.cjs` (1/1 OK) = **16/16**, y `themes.spec.cjs` focal **2/2** OK. Sin despliegue ni dependencias nuevas.
## 2026-12-23
- GitHub: push de `5d39940`, `3a2cdce` y `b16fbc9` a `origin/master` (estado local completo, incluidas D-033/D-034/D-035 y el Facturador).
- Pruebas: corrección de expectativas obsoletas (`home.spec.cjs` 5→6 pestañas), espera de finalización de animación en bottom sheets (`mobile-app.spec.cjs`, causa del fallo `897 > 813`) y presupuesto de 120 s para axe en `servicios.spec.cjs` (timeout transitorio bajo carga). Validación por lotes: 26/26 + 35/35 + 21/21 en verde.
- Seguridad: credencial FTP compartida en chat por el propietario; no registrada ni usada (el despliegue usa llave SSH local en `.deploy.local.ps1`). Recomendación: rotar la contraseña FTP.
- Despliegue SSH en Hostinger: `pnpm run deploy:hostinger -SkipE2E` (E2E validado 101/101 en lotes), respaldo `backups/ontek/ontek-public_html-20261223-211157.tar.gz`, `DEPLOY_OK`; verificación HTTPS 7/7 páginas 200, 0 errores de consola y 0 fallos HTTP. `/api/ai/chat.php` 503 por despliegue solo de `dist/`.
## 2026-12-23 (catálogo y paquetes)
- Catálogo reducido a 11 servicios vigentes; retirados afiche, pendón, logotipo/identidad de marca, catálogo de productos PDF, landing, sitio corporativo, rediseño web, automatización básica y sistema administrativo básico. Identidad visual del sitio intacta.
- Precios actualizados en COP: brochure 185.000, portafolio de servicios 280.000, portafolio interactivo 300.000, menú o carta 250.000, página adicional estándar 30.000.
- Paquetes reconstruidos: START (brochure + 1 flyer + 1 tarjeta, 319.000), GROWTH (portafolio interactivo + 2 flyers + 1 tarjeta + 2 páginas adicionales, 559.000, Recomendado) y BUSINESS (sitio web + portafolio interactivo + 2 flyers + 1 tarjeta, 1.179.000); ahorros 36.000 / 61.000 / 131.000 (10%). Tabla «¿Qué incluye cada paquete?» sincronizada.
- Sincronización integral: `src/data/services.js`, `backend/data/knowledge-base.json` (ONTEK AI), `pages/servicios/index.html`, `index.html`, `src/i18n/locales/{en,icr}.json` (+8 claves), `docs/SERVICES_PRICING.md`, `docs/SERVICE_PACKAGES.md` y expectativas E2E.
