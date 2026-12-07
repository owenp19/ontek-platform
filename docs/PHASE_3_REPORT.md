# PHASE_3_REPORT.md — Página principal ONTEK

**Fecha:** 2026-12-05
**Fase:** FASE 3 — Home profesional
**Estado:** Completada y validada localmente
**Stack:** HTML5 + CSS3 + JavaScript ES Modules + Vite 8.4.1

## 1. Alcance entregado

- Página principal única en `index.html`, en español, con estructura semántica.
- Cabecera fija con logotipo horizontal oficial, navegación, CTA y menú móvil accesible.
- Hero de dos columnas con copy aprobado y composición geométrica/orbital propia (sin WebGL).
- Presentación de ONTEK.
- Cuatro tarjetas de servicio: software, web, diseño gráfico, folletos/portafolios PDF.
- Propuesta de valor con tres aspectos.
- Proceso en cuatro pasos.
- CTA final y pie de página con año dinámico.
- Portafolio tratado como teaser honesto ("Casos reales, en preparación"), sin proyectos inventados.
- Sin clientes, testimonios, certificaciones, métricas, precios, direcciones, teléfonos ni redes sociales inventadas.

## 2. Archivos principales creados

- `index.html`
- `vite.config.js`
- `eslint.config.js`
- `stylelint.config.cjs`
- `.htmlvalidate.json`
- `src/styles/main.css` y módulos en `src/styles/{tokens,base,layout,components,utilities}/`
- `src/scripts/pages/home.js`, `src/scripts/core/header.js`, `src/scripts/core/footer.js`
- `tests/e2e/home.spec.cjs`
- `public/assets/fonts/poppins/` (WOFF2 + OFL)
- `public/assets/brand/web/` (derivados optimizados)
- `docs/ASSET_CREDITS.md`

## 3. Decisiones técnicas relevantes

- **Iconografía:** se usan 9 símbolos SVG inline con los trazos oficiales de Remix Icon 4.9.1. Se descartó cargar la fuente completa porque añadía ~150 kB de CSS y hasta ~3 MB de fuentes sin usar.
- **Animación:** el hero usa CSS/SVG original; no se usaron Spline ni LottieFiles. Se respeta `prefers-reduced-motion`.
- **Contenido visible:** se eliminó el patrón de ocultar secciones hasta el scroll para garantizar que el contenido sea visible sin JavaScript, en capturas completas y en impresión.
- **Menú móvil:** overlay a pantalla completa; logotipo y botón de cierre quedan por encima del panel (corregido tras revisión visual).
- **E2E:** Playwright se ejecuta contra `vite preview` sobre el build de producción, no contra el servidor de desarrollo.

## 4. Validación ejecutada

| Comando | Resultado |
|---|---|
| `pnpm run build` | OK — 7 módulos transformados |
| `pnpm run lint` | OK — ESLint + Stylelint + html-validate sin errores |
| `pnpm run test:e2e` | OK — 7/7 pruebas aprobadas |

### Artefactos del build

| Archivo | Tamaño | Gzip |
|---|---|---|
| `dist/index.html` | 21.74 kB | 5.52 kB |
| `dist/assets/index-*.css` | 18.80 kB | 4.71 kB |
| `dist/assets/index-*.js` | 1.77 kB | 0.83 kB |

No se generan fuentes de iconos ni imágenes pesadas adicionales en el bundle.

### Pruebas E2E (`tests/e2e/home.spec.cjs`)

1. Metadatos, H1 y logotipo correctos.
2. Navegación principal y CTA funcionales.
3. Menú móvil abre, enfoca, cierra con `Escape` y actualiza `aria-expanded`.
4. Sin desbordamiento horizontal en 375, 768 y 1440 px.
5. Imágenes con `alt` y sin errores de consola.
6. Axe sin violaciones WCAG 2.x A/AA.
7. Smoke test existente de Playwright preservado.

### Revisión visual

- Capturas full-page verificadas en 1440, 768 y 375 px.
- Menú móvil verificado tras la transición de apertura.
- Sin solapamientos ni secciones vacías.

## 5. Accesibilidad y SEO

- Un solo `H1`; jerarquía `H2`/`H3` coherente.
- Enlace "Saltar al contenido", foco visible, navegación por teclado y `aria-*` en el menú.
- Textos alternativos descriptivos; elementos decorativos con `aria-hidden`.
- `lang="es"`, título y descripción en español, Open Graph y Twitter Card.
- Favicon oficial con la ruta solicitada.
- Enlaces internos verificados; no hay enlaces rotos ni destinos inventados.
- No se añadieron datos estructurados ni datos de negocio no confirmados.

## 6. Rendimiento

- Objetivos declarados: Lighthouse ≥ 90 en rendimiento y ≥ 95 en accesibilidad, buenas prácticas y SEO.
- **No se ejecutó Lighthouse en esta sesión**, por lo que no se afirman puntuaciones.
- Medidas reales disponibles: build ligero, sin fuentes de iconos, sin video/WebGL, imágenes optimizadas y CSS/JS mínimos.

## 7. Limitaciones y pendientes

- No existe repositorio Git en el proyecto; no se hicieron commits.
- MySQL 8.4.9 y el entorno de backend siguen pendientes según el estado previo; no se tocaron en esta fase.
- El formulario de contacto y los canales oficiales quedan marcados como "próximamente".
- `robots.txt` y `sitemap.xml` conservan el dominio de ejemplo; falta el dominio real.
- No se iniciaron otras páginas ni fases; se requiere autorización del propietario.
