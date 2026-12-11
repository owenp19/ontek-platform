# PHASE_PORTFOLIO_REPORT.md — Página Portafolio ONTEK

**Fecha:** 2026-12-06  
**Alcance:** Construcción de la página `/portafolio/` con escena 3D exclusiva, galería filtrable, presentación individual y validación completa.  
**Estado:** Completada y validada localmente.

## 1. Arquitectura y archivos creados/modificados

- **Página y datos:**
  - `portafolio/index.html` — estructura semántica completa: header compartido con `Portafolio` activo (`aria-current="page"`), hero con `data-hero-3d="portafolio"` y fallback SVG exclusivo, introducción con transparencia comercial, barra de filtros interactivos, galería de 8 demostraciones/proyectos conceptuales con ilustraciones SVG diferenciadas, modal `<dialog>` de presentación individual, CTA final y footer compartido.
  - `src/data/portafolio-projects.js` — catálogo estructurado de los 8 proyectos conceptuales/demostraciones con alcance y entregables.
- **Escena 3D exclusiva:**
  - `src/scripts/three/portafolio-scene.js` — escena Three.js «Galería Digital 3D» con expositor central, panel web, folleto digital desplegable de dos páginas, composición gráfica, panel software, marcos flotantes, órbitas y partículas; texturas generadas en canvas ligero y liberación completa en `pagehide`.
  - `src/scripts/core/hero3d.js` — registro explícito de `portafolio` en `SCENE_LOADERS` sin alterar `isotipo` ni `servicios`.
- **Interactividad y estilos:**
  - `src/scripts/pages/portafolio.js` — filtros reales por categoría (`all`, `software`, `web`, `grafico`, `pdf`) con región `aria-live`, profundidad hover 3D moderada en tarjetas y controlador accesible del modal `<dialog>`.
  - `src/styles/pages/portafolio.css` + `src/styles/main.css` + `src/scripts/core/motion.js` — estilos, transiciones de filtro, responsive mobile-first y revelado progresivo respetando `prefers-reduced-motion`.
- **Integración multipágina y SEO:**
  - `vite.config.js`, `package.json` (`lint`), `public/sitemap.xml`, `index.html` y `servicios/index.html` (enlace de menú/footer hacia `/portafolio/` sin alterar el diseño ni escenas de Inicio y Servicios).
  - Ajuste de contraste WCAG AA en `servicios/index.html` y `src/styles/pages/servicios.css` (`eyebrow-dark` y `--color-text-muted`).
- **Pruebas:**
  - `tests/e2e/portafolio.spec.cjs` — 7 pruebas E2E dedicadas.

## 2. Transparencia comercial

No se inventaron clientes, empresas contratantes, testimonios ni métricas de rendimiento. Cada tarjeta y ficha individual indica explícitamente **Proyecto conceptual** o **Demostración**.

## 3. Validación ejecutada

| Comando / Prueba | Resultado | Detalle |
|---|---|---|
| `pnpm run lint` | OK | ESLint + Stylelint + html-validate sin errores (`index.html`, `servicios/`, `portafolio/`). |
| `pnpm run build` | OK | 24 módulos transformados; `dist/portafolio/index.html` 47.38 kB (10.75 kB gzip); chunk `portafolio-scene` lazy 9.47 kB (3.81 kB gzip). |
| `pnpm run test:e2e` | **33/33 OK** | 16 Home + 1 smoke + 9 Servicios + 7 Portafolio. |
| Selección 3D por página | OK | `portafolio` solicita `portafolio`; `index.html` solicita `isotipo`; `servicios` solicita `servicios`. En headless Chromium actúa el fallback `software-renderer`. |
| Filtros y modal individual | OK | 8 tarjetas totales → 2 por cada una de las 4 categorías; apertura y cierre por `Escape` del `<dialog>`. |
| Responsive y revisión visual | OK | Verificado a `1440`, `768`, `428` y `375` px: 0 desbordamiento horizontal, 0 encabezados recortados, 1 columna en móviles. |
| Accesibilidad y consola | OK | `@axe-core/playwright` (`wcag2a/aa`, `wcag21a/aa`, `wcag22aa`) sin violaciones; 0 errores de consola/`pageerror`. |
