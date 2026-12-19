# DESIGN_SYSTEM.md - Sistema de diseño ONTEK (FASE 2)

## Fuente de verdad
- `docs/brand/VISUAL_IDENTITY_SYSTEM.md` (definición completa).
- `docs/brand/BRAND_GUIDELINES.md` (uso de marca).

## Identidad
- Nombre: **ONTEK**. Logotipo original intacto; isotipo reemplaza la "O" cuando corresponda.
- Activos: `public/assets/brand/`.

## Paleta oficial (tokens)
- Marca: `#03153D #052A7F #0D52E2 #0A6CF4 #00AFE1 #07CCBA #24E9AF #049999`.
- Neutros: `#FFFFFF #F5F8FC #E7EEF5 #64748B #17243B`.
- Gradientes: institucional `120deg #0A6CF4->#00AFE1->#07CCBA`; oscuro `135deg #03153D->#052A7F`.

## Tipografía
- Poppins 400/500/600/700/800. WOFF2 local + `font-display: swap`. Fallback sistema.

## Iconografía
- Remix Icon (`remixicon`, devDependency). Line por defecto; Fill activo. Sin mezclar librerías.

## Tokens base (futura implementación CSS)
- Colores semánticos, spacing 4px, radios, sombras, contenedor 1200px, transición 180ms, focus visible.

## Componentes base (especificados)
- Botones, links, inputs/labels/errores, cards, header/nav, footer, secciones/CTA. Estados: hover/focus-visible/active/disabled/loading.

## Responsive / accesibilidad
- Mobile-first (480/768/1024/1280). WCAG 2.2 AA, teclado, 44px targets, reduced-motion.

## Experiencia móvil tipo app (2026-12-15)
- Breakpoint `<=900px`: barra superior compacta con logotipo, chip de la sección actual y engranaje de Configuración; navegación inferior fija con cinco destinos e indicador activo deslizante; transiciones suaves de página respetando `prefers-reduced-motion`.
- Configuración, detalle de servicio y ficha de proyecto se presentan como bottom sheets con cierre por Escape/foco gestionado; los controles táctiles mantienen objetivos de al menos 44px y las áreas seguras usan `env(safe-area-inset-*)`.
- ONTEK AI se eleva por encima de la navegación inferior (panel inferior en pantallas `<=640px` y flotante sobre la barra en tablet) sin tapar las pestañas.
- Escritorio intacto; se conservan Poppins, Remix Icon en SVG inline (trazos line), la paleta oficial y las composiciones 3D aprobadas. Detalle de la decisión en `docs/DECISIONS.md` (D-027).

## Sistema global de temas (refactorizado 2026-12-18)
- Temas exclusivos: `ONTEK Original` (`original`, identidad corporativa y predeterminado), `Emerald` (`emerald`, verde esmeralda) y `Black` (`black`, negro profundo con acentos tecnológicos). Sustituyen a `midnight|light|caribbean`.
- La paleta oficial permanece intacta en `src/styles/tokens.css`; `src/styles/themes.css` es la única fuente de tokens semánticos (`--theme-*`) para fondos, superficies, títulos, párrafos, iconos, bordes, enlaces, botones, formularios, validación, contadores, estados interactivos, header, footer, navegación móvil, diálogos, preloaders y chatbot. Los colores rígidos que interferían (fondos claros, textos navy/muted, botones secundarios, estados de error y foco) se sustituyeron por tokens.
- Contraste verificado con axe WCAG 2.2 AA (4.5:1 texto normal, 3:1 texto grande) en las cinco páginas y los tres temas; las superficies y sus textos usan tokens vinculados.
- `public/theme-init.js` aplica la preferencia guardada antes de cargar CSS (`original|emerald|black`); `src/scripts/core/theme.js` persiste `localStorage['ontek.theme']`, actualiza `html[data-theme]`, `theme-color`/`color-scheme` y emite `ontek:themechange`.
- `CONFIGURACIÓN` es el único punto de acceso: modal en escritorio y Bottom Sheet en móvil, con tres radios accesibles, vistas previas de la paleta de cada tema y etiquetas traducidas desde el español fuente.
- Las escenas Three.js se tintan con `src/scripts/three/theme-tint.js` sobre los materiales existentes; no se reconstruyen composiciones ni se modifican assets de marca. Detalle de la decisión en `docs/DECISIONS.md` (D-030).

## Transición global entre páginas (2026-12-18)
- `src/scripts/core/page-transition.js` inyecta un único overlay para las cinco rutas internas; no sustituye al preloader de escenas Three.js (`scene-preloader.js`).
- `src/styles/components/page-transition.css` usa los tokens `--theme-*` para fondo y acentos, isotipo original de ONTEK, anillo cian/turquesa y texto «Cargando página...» sin porcentajes simulados.
- El overlay se muestra antes de abandonar la página y se retira en `pageshow`; no intercepta externos, WhatsApp, `mailto:`, `tel:`, descargas, anclas ni clics modificados, y desactiva animaciones con `prefers-reduced-motion`. Detalle de la decisión en `docs/DECISIONS.md` (D-029).

## Pendientes (propietario/fase UI)
- Archivos WOFF2 Poppins locales. Favicon/app icons derivados del isotipo. Implementación de `src/styles/tokens/` cuando se autorice UI.
