# PHASE 4.1.2 - Corrección de integración 3D + escena exclusiva de Servicios

- **Fecha:** 2026-12-06
- **Alcance:** corrección de carga 3D y mejora de la escena de `/servicios/`. Sin nuevas páginas.

## Error corregido
- **Causa raíz:** `src/scripts/core/hero3d.js` leía `mount.dataset.hero3d` (camelCase), pero el atributo HTML es `data-hero-3d` (kebab-case). Eso hacía frágil/incorrecta la identificación de escena.
- **Fix:** lectura con `mount.getAttribute('data-hero-3d')` (trim/lowercase, default `isotipo`).
- **Carga exclusiva:** mapeo explícito `SCENE_LOADERS` (`isotipo -> createIsotipoScene` / `servicios -> createServiciosScene`). No hay fallback silencioso a isotipo: escena desconocida => `markFallback(...,'unknown-scene')` + warning; error de carga => fallback local (`error`) + limpieza de canvas.
- **Diagnóstico:** `data-scene-requested`, `data-scene-loaded` (`none` en fallback), `data-scene-status` (`boot/loading/<mode>/software-renderer/unknown-scene/error`), además de `data-mode` y `data-running`.

## Escena 3D de Servicios (implementada)
- **Base reutilizada:** GLB existentes `public/assets/models/laptop.glb`, `tablet.glb`, `smartphone.glb` (sin modelos nuevos).
- **Composición:** laptop protagonista central (rotada, pantalla con UI/código de marca); tablet y smartphone secundarios con profundidad/escala independientes; 3 paneles holográficos (Código/UI-Web/PDF-Brand) con texturas canvas; marcos glass/metal; anillos de datos, nodos/cubos y partículas.
- **Identidad ONTEK:** paleta navy/electric/cyan/turquoise/mint, iluminación + environment map canvas, materiales metálicos/cristal, reflejos controlados. El isotipo NO es objeto central de Servicios.
- **Animación:** flotación y rotación independiente por pieza, movimiento de paneles/anillos, parallax de puntero (mouse), entrada suave (fade-in). Sin exageración.
- **Rendimiento (8 GB):** un solo renderer, DPR limitado (<=1.5), geometrías/materiales reutilizados donde aplica, pausa fuera de viewport (`IntersectionObserver`) y al ocultar pestaña, dispose completo en `pagehide`, carga diferida (idle). Sin dependencias nuevas.
- **Reduced motion / fallback:** `prefers-reduced-motion` => modo `static` (render único). Sin WebGL/software renderer => fallback local propio de Servicios (SVG tecnológico existente), sin isotipo.

## Secciones inferiores (Servicios)
- Se conservaron las 4 ilustraciones SVG existentes; ya tenían capas con `data-depth`, parallax/hover/reveal progresivo (`initArtMotion` + CSS). No se convirtieron a WebGL.

## Header / responsive
- El estado activo de Servicios ya estaba implementado en header (`is-active` + `aria-current="page"` + línea cyan). Se verificó por E2E (atributo, clase, línea visible) y navegación Inicio↔Servicios. Layout responsive existente validado (sin overflow ni encabezados recortados en 1440/768/428/375).

## Archivos modificados
- `src/scripts/core/hero3d.js` (fix lectura `data-hero-3d`, carga exclusiva, diagnóstico, fallback sin isotipo).
- `src/scripts/three/servicios-scene.js` (nueva composición/animación de escena Servicios, reutilizando GLB).
- `tests/e2e/servicios.spec.cjs` (valida escena solicitada/cargada real, no solo canvas; fallback sin isotipo; reduced motion; encoding de strings corregido).
- `tests/e2e/home.spec.cjs` (valida que Home carga `isotipo` y no `servicios`; ajuste de expectativa de navegación acorde al enlace real a `/servicios/`; encoding corregido).
- `src/styles/components/buttons.css` (ajuste menor de contraste `.btn-primary` a royal blue para cumplir WCAG AA en CTA; detectado por axe).
- Docs de fase/memoria: `docs/PHASE_4_1_REPORT.md`, `docs/CURRENT_STATE.md`, `docs/SESSION_HANDOFF.md`, `docs/CHANGELOG.md`.
- Capturas: `docs/assets/phase-4-1-home-desktop.png`, `docs/assets/phase-4-1-servicios-desktop.png`, `docs/assets/phase-4-1-servicios-mobile.png`.

## Pruebas (reales)
- `pnpm run lint` ✅ (ESLint + Stylelint + html-validate).
- `pnpm run build` ✅ (Vite). Chunks: `isotipo-scene` ~8.7 kB gzip 3.8 kB; `servicios-scene` ~59 kB gzip 18.4 kB; `RoundedBoxGeometry` compartido ~605 kB gzip 151 kB (warning de tamaño Three.js esperado).
- `pnpm run test:e2e` ✅ **26/26 aprobadas** (Playwright). Incluye: escena Inicio=isotipo / Servicios=servicios por indicadores, fallback propio sin isotipo, reduced motion, WebGL-off, responsive 1440/768/428/375, axe sin violaciones, sin errores de consola.

## Comparación visual Inicio vs Servicios
- **Inicio:** hero con `data-hero-3d` (isotipo) y composición/fallback propios de Home.
- **Servicios:** hero con `data-hero-3d="servicios"` y composición orientada a servicios digitales (laptop + tablet/smartphone + paneles código/UI/brand). Fallback propio (SVG tecnológico), nunca isotipo.
- En este entorno headless el renderer cae a `software-renderer` (fallback en ambas), pero los indicadores confirmaron identificación correcta: Home `requested=isotipo, loaded=none, status=software-renderer`; Servicios `requested=servicios, loaded=none, status=software-renderer`. Las capturas muestran el fallback correcto por página.

## Rendimiento / problemas pendientes
- Warning de chunk grande por Three.js (`RoundedBoxGeometry`) esperado; carga es diferida (idle) y no bloquea render inicial.
- Validación visual de la escena 3D animada en GPU real queda recomendada (aquí solo se verificó lógica/diagnóstico/fallback). `prefers-reduced-motion` y WebGL-off cubiertos por E2E.
- MySQL 8.4.9 (3307) sigue pendiente (no requerido para esta fase).
- No se iniciaron nuevas páginas.
